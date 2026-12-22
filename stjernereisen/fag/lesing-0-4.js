/* ============================================================
   Stjernereisen: lesing, førskole til 4. trinn
   Alle tekstene er skrevet for denne siden. Se OPPSKRIFT.md.
   Trinn 1 og 2 er de rikeste: der er barna som nettopp har knekt koden.
   ============================================================ */
{
/* ---------- Hjelpere ---------- */
// Utsnitt av en liste som er ordnet fra lett til vanskelig
const vindu = (l, n, b = .4) => l.slice(Math.floor((n - 1) * (1 - b) / 4 * l.length), Math.max(4, Math.ceil(((n - 1) * (1 - b) / 4 + b) * l.length)));
const em = (e, s = 62) => F.svg(92, 84, `<text x="46" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: 120 });
const bi = (e, t) => t ? { f: em(e), t } : { f: em(e) };
// En hel setning med fargede ord på én linje: setn(["Er is ", ["varm", "rod"], "?"])
const setn = (d, s = 30) => { const l = d.map(x => Array.isArray(x) ? x : [x]), b = Math.max(180, l.map(x => x[0]).join("").length * s * .58 + 20); return F.svg(b, s * 1.5, `<text x="${rd(b / 2)}" y="${rd(s * 1.05)}" font-size="${s}" font-weight="800" text-anchor="middle" style="white-space:pre">${l.map(([t, f]) => `<tspan fill="${f ? FARGE[f] : "var(--ink)"}">${escT(t)}</tspan>`).join("")}</text>`, { maks: b }); };
const storT = (t, s = 30) => `<div style="font-size:${s}px;font-weight:800;line-height:1.35;text-align:center;max-width:480px">${T(t)}</div>`;
const eller = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " eller " + l[l.length - 1];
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
const SK = (sp, svar, losning, hint = HT) => ({ type: "tekst", sp, svar: deler(svar), losning, hint });
const RK = (sp, l, losning, hint = "Hva må ha skjedd før det andre kunne skje?") => ({ type: "rekke", sp, svar: deler(l), losning, hint });
const MK = (sp, l, svar, losning, hint = "Les én setning om gangen, og spør: Passer den?") => ({ type: "merk", sp, biter: deler(l), svar: [].concat(svar), losning, hint });
const FL = (sp, rette, feil, losning, hint = "Det er flere enn ett riktig svar.") => ({ type: "flervalg", sp, riktige: deler(rette), feil: deler(feil), losning, hint });
const SO = (sp, kurver, ting, losning, hint = "Ta ett kort om gangen, og let i teksten.") => ({ type: "sorter", sp, kurver: deler(kurver), ting: ting.split("||").flatMap((k, i) => deler(k).map(t => [t, i])), losning, hint });
const PA = (sp, l, losning, hint = "Begynn med det paret du er sikker på.") => ({ type: "par", sp, par: deler(l).map(p => p.split("=")), losning, hint });
const FY = (sp, tekst, losning, hint = "Les setningen med hvert av ordene. Hva stemmer med teksten?") => ({ type: "fyll", sp, tekst, losning, hint });
// Velger en tekst som passer nivået. Høyst «maks» spørsmål, i samme rekkefølge som teksten.
const lesT = (l, n, r, maks = 4, b = .5) => { const t = r.av(vindu(l, n, b)), nr = r.trekk(t.sp.map((_, i) => i), maks); return { passasje: { tittel: t.t, tekst: t.x, fig: t.f ? t.f() : t.e ? em(t.e) : undefined }, deler: t.sp.filter((_, i) => nr.includes(i)) }; };

/* ============================================================
   FØRSKOLE
   ============================================================ */
// ordet delt i stavelser, bilde, første lyd, siste lyd («-»: lyden og bokstaven stemmer ikke, brukes ikke der), gruppe
const ORD0 = `katt 🐱 k t d|hund 🐶 h - d|ku 🐄 k u d|gris 🐷 g s d|hest 🐴 h t d|sau 🐑 s - d|mus 🐭 m s d|ka·nin 🐰 k n d|bjørn 🐻 b - d|rev 🦊 r v d|ulv 🐺 u v d|lø·ve 🦁 l e d|ti·ger 🐯 t r d|e·le·fant 🐘 e t d|a·pe 🐵 a e d|fisk 🐟 f k d|fugl 🐦 f l d|frosk 🐸 f k d|slan·ge 🐍 s - d|som·mer·fugl 🦋 s l d|bi·e 🐝 b e d|ed·der·kopp 🕷️ e p d|snegl 🐌 s l d|kro·ko·dil·le 🐊 k e d|skil·pad·de 🐢 - e d|and 🦆 a - d|ha·ne 🐓 h e d|ug·le 🦉 u e d|ping·vin 🐧 p n d|del·fin 🐬 d n d|hval 🐳 - l d|hai 🦈 h - d|krab·be 🦀 k e d|blekk·sprut 🐙 b t d|pa·pe·gøy·e 🦜 p e d|sva·ne 🦢 s e d|ka·mel 🐫 k l d|sji·raff 🦒 - f d|se·bra 🦓 s a d|pan·da 🐼 p a d|ko·a·la 🐨 k a d|nes·horn 🦏 n - d|flod·hest 🦛 f t d|geit 🐐 - t d|e·korn 🐿️ e - d|di·no·saur 🦕 d r d|dra·ge 🐉 d e d|en·hjør·ning 🦄 e - d|maur 🐜 m r d|flu·e 🪰 f e d|hø·ne 🐔 h e d|pinn·svin 🦔 p n d|flag·ger·mus 🦇 f s d|is·bjørn 🐻‍❄️ i - d|lar·ve 🐛 l e d|re·ke 🦐 r e d|ma·ri·hø·ne 🐞 m e d|ep·le 🍎 e e m|ba·nan 🍌 b n m|pæ·re 🍐 p e m|ap·pel·sin 🍊 a n m|si·tron 🍋 s n m|jord·bær 🍓 j r m|dru·er 🍇 d r m|a·na·nas 🍍 a s m|to·mat 🍅 t t m|gul·rot 🥕 g t m|po·tet 🥔 p t m|a·gurk 🥒 a k m|brok·ko·li 🥦 b i m|løk 🧅 l k m|sopp 🍄 s p n|brød 🍞 b - m|ost 🧀 o t m|egg 🥚 e g m|pøl·se 🌭 p e m|piz·za 🍕 p a m|ham·bur·ger 🍔 h r m|is 🍦 i s m|ka·ke 🍰 k e m|sjo·ko·la·de 🍫 - e m|vaf·fel 🧇 v l m|melk 🥛 m k m|hon·ning 🍯 h - m|pan·ne·ka·ker 🥞 p r m|bil 🚗 b l k|buss 🚌 b s k|tog 🚂 t g k|fly ✈️ f y k|båt ⛵ b t k|syk·kel 🚲 s l k|trak·tor 🚜 t r k|ra·kett 🚀 r t k|he·li·kop·ter 🚁 h r k|am·bu·lan·se 🚑 a e k|brann·bil 🚒 b l k|bal·long 🎈 b - t|ball ⚽ b l t|hus 🏠 h s t|telt ⛺ t t t|seng 🛏️ s - t|stol 🪑 s l t|dør 🚪 d r t|nøk·kel 🔑 n l t|klok·ke ⏰ k e t|bok 📕 b k t|bly·ant ✏️ b t t|saks ✂️ s s t|pa·ra·ply ☂️ p y t|hatt 🎩 h t t|sko 👟 s o t|sok·ker 🧦 s r t|buk·se 👖 b e t|kjo·le 👗 - e t|kro·ne 👑 k e t|bril·ler 👓 b r t|ring 💍 r - t|gi·tar 🎸 g r t|trom·pet 🎺 t t t|trom·me 🥁 t e t|fi·o·lin 🎻 f n t|ro·bot 🤖 r t t|bam·se 🧸 b e t|ga·ve 🎁 g e t|lys 🕯️ l s t|ham·mer 🔨 h r t|sag 🪚 s g t|kost 🧹 k t t|kopp ☕ k p t|ka·me·ra 📷 k a t|kof·fert 🧳 k t t|sol ☀️ s l n|må·ne 🌙 m e n|stjer·ne ⭐ - e n|regn·bu·e 🌈 r e n|blomst 🌼 b t n|ro·se 🌹 r e n|tre 🌳 t e n|kak·tus 🌵 k s n|snø·mann ⛄ s n n|vul·kan 🌋 v n n|øy·e 👁️ ø e f|ø·re 👂 ø e f|ne·se 👃 n e f|munn 👄 m n f|hånd ✋ h - f|fot 🦶 f t f|tann 🦷 t n f|ba·by 👶 b - f|spø·kel·se 👻 s e f|heks 🧙‍♀️ h s f|nis·se 🎅 n e f`
  .split("|").map(s => { const [d, e, forst, sist, gr] = s.split(" "), st = d.split("·"); return { o: st.join(""), st, e, forst, sist, gr }; });
const O0 = {}; ORD0.forEach(x => { O0[x.o] = x; });
const bildeAv = o => O0[o].e;

// Bilder som kan forveksles: en rose er også en blomst, og en brannbil er også en bil. De står aldri i samme oppgave.
const FORV0 = "fugl and hane ugle pingvin svane papegøye høne|hane høne|bil brannbil ambulanse|bjørn isbjørn bamse|fisk hai|hval delfin|hest enhjørning|blomst rose|flue bie|dinosaur drage".split("|").map(s => s.split(" "));
const forveksles = (a, b) => FORV0.some(l => l.includes(a.o) && l.includes(b.o));
const TVIL0 = { dm: "fisk reke krabbe blekksprut", dt: "bamse", mt: "kopp" };   // kan høre til i begge gruppene
const GR0 = { d: ["dyr", "🐾 Dyr"], m: ["mat", "🍽️ Mat"], k: ["noe du kan reise med", "🛣️ Reise med"], t: ["ting", "🧰 Ting"] };
ferdighet({
  id: "l0-navn", fag: "lesing", trinn: 0, kap: "Lytt og lek", navn: "Hva heter det?", ikon: "🔎", om: "Finn bildet som passer til ordet du hører.",
  forklar: () => [
    { t: "Alt rundt oss har et **navn**.", f: kort([["🐱", "katt"], ["🍎", "eple"], ["🚗", "bil"]]) },
    { t: "Hør godt på ordet. Se på **alle** bildene. Pek på det som passer.", f: snakk([["🧒", "Finn en ape!"]]) + kort([["🐟"], ["🐵"], ["🍌"]], { d: 1 }) },
    { t: "Noen ting hører sammen. Katt, ku og fisk er alle **dyr**.", f: kort([["🐱", "katt"], ["🐄", "ku"], ["🐟", "fisk"]]) },
    { t: "Eple og ost er **mat**. Det er noe vi kan spise. En bil er ikke mat. Au, tennene!", f: kort([["🍎", [["eple", "gronn"]]], ["🧀", [["ost", "gronn"]]], ["🚗", [["bil", "rod"]]]]) }
  ],
  oppgave(n, r) {
    const x = r.av(ORD0), type = n === 1 ? 0 : r.hel(0, n < 3 ? 1 : 3);
    if (type === 0) { const f = andre(r, ORD0.filter(y => n < 3 ? y.gr !== x.gr : y.gr === x.gr), n === 1 ? 2 : 3, y => y === x || forveksles(x, y)); return { type: "valg", sp: `Finn: **${x.o}**`, svar: bi(x.e), feil: f.map(y => bi(y.e)), hint: "Si navnet på hvert bilde. Hvilket er likt ordet du hørte?", losning: { t: `Dette er **${x.o}**.`, f: kort([[x.e, x.o]]) } }; }
    const g = r.av(type === 3 ? ["d", "m", "k"] : ["d", "m"]), h = r.av(["d", "m", "k", "t"].filter(q => q !== g && !(g === "t" || (g === "k" && q === "t")))), tvil = (TVIL0[g + h] || TVIL0[h + g] || "").split(" "), A1 = andre(r, ORD0.filter(y => y.gr === g), 3, y => tvil.includes(y.o)), B = andre(r, ORD0.filter(y => y.gr === h), 3, y => tvil.includes(y.o));
    if (type === 1) return { type: "valg", sp: `Hvilket bilde er **${GR0[g][0]}**?`, svar: bi(A1[0].e), feil: B.slice(0, n < 4 ? 2 : 3).map(y => bi(y.e)), hint: "Si hva du ser på hvert bilde.", losning: { t: `**${stor1(A1[0].o)}** er ${GR0[g][0]}. Det er ikke ${og(B.slice(0, 2).map(y => y.o))}.`, f: kort([[A1[0].e, [[A1[0].o, "gronn"]]]]) } };
    if (type === 2) return { type: "valg", sp: "Hvilket bilde passer **ikke** sammen med de andre?", svar: bi(B[0].e), feil: A1.map(y => bi(y.e)), hint: "Tre av bildene hører sammen. Hva er de?", losning: { t: `${stor1(og(A1.map(y => y.o)))} er ${GR0[g][0]}. Men **${B[0].o}** er noe annet.`, f: kort([...A1.map(y => [y.e, y.o]), [B[0].e, [[B[0].o, "rod"]]]], { s: 22 }) } };
    return { type: "sorter", sp: `Legg bildene der de hører hjemme: ${GR0[g][0]} eller ${GR0[h][0]}?`, kurver: [GR0[g][1], GR0[h][1]], ting: [...A1.map(y => [bi(y.e), 0]), ...B.map(y => [bi(y.e), 1])], hint: "Ta ett bilde om gangen. Hva er det?", losning: `${stor1(og(A1.map(y => y.o)))} er ${GR0[g][0]}. ${stor1(og(B.map(y => y.o)))} er ${GR0[h][0]}.` };
  }
});

// Ord som rimer (samme uttale på slutten), med bilde
const RIM0 = `hus 🏠 mus 🐭|katt 🐱 hatt 🎩|sol ☀️ stol 🪑|bok 📕 krok 🪝|kokk 👨‍🍳 sokk 🧦|is 🍦 gris 🐷 ris 🍚|fly ✈️ sky ☁️|ost 🧀 kost 🧹|tre 🌳 te 🍵|sko 👟 to 2️⃣|ku 🐄 sju 7️⃣|rev 🦊 brev ✉️|hane 🐓 svane 🦢|bål 🔥 skål 🥣 nål 🪡|sopp 🍄 kopp ☕|tann 🦷 mann 👨|hund 🐶 munn 👄|sau 🐑 tau 🪢|bjørn 🐻 ørn 🦅|egg 🥚 skjegg 🧔|ski 🎿 ti 🔟|kjole 👗 skole 🏫|kanin 🐰 delfin 🐬 pingvin 🐧|rose 🌹 pose 🛍️|stein 🪨 bein 🦴|hest 🐴 vest 🦺|sitron 🍋 melon 🍉|bil 🚗 pil ➡️`
  .split("|").map(s => { const q = s.split(" "), ut = []; for (let i = 0; i < q.length; i += 2) ut.push({ o: q[i], e: q[i + 1] }); return ut; });
const rimSlutt = l => { let k = 0; while (l.every(x => x.o.length > k && x.o[x.o.length - 1 - k] === l[0].o[l[0].o.length - 1 - k])) k++; return k; };   // hvor mange bokstaver som er like
const naerRim = (g, q) => [g, q].every(x => /^(fly|ski)$/.test(x[0].o));   // i og y er vanskelige å skille, så «ski» er aldri feil svar til «sky»
const rimOrd = (x, k) => { const i = k ? x.o.length - k : x.o.search(/[aeiouyæøå]/); return [x.o.slice(0, i), [x.o.slice(i), "rod"]]; };
ferdighet({
  id: "l0-rim", fag: "lesing", trinn: 0, kap: "Lytt og lek", navn: "Rim", ikon: "🎵", om: "Finn ordene som høres like ut på slutten.",
  forklar: () => [
    { t: "Ord som **rimer**, høres like ut på slutten.", f: kort([["🏠", "hus"], ["🐭", "mus"]]) },
    { t: "Hør: h-**us**, m-**us**. Slutten er lik!", les: "Hør: hus, mus. Slutten er lik!", f: kort([["🏠", ["h", ["us", "rod"]]], ["🐭", ["m", ["us", "rod"]]]]) },
    { t: "Hus og bil rimer ikke. Slutten er ikke lik.", f: kort([["🏠", ["h", ["us", "rod"]]], ["🚗", ["b", ["il", "bla"]]]]) },
    { t: "Triks: Lag et tulledikt. «Det satt en **katt** i en stor **hatt**.» Da hører du rimet.", f: kort([["🐱", ["k", ["att", "rod"]]], ["🎩", ["h", ["att", "rod"]]]]) },
    { t: "Pass på! Mus og måne **begynner** likt. Men de rimer ikke. Det er slutten som teller.", f: kort([["🐭", [["m", "bla"], "us"]], ["🌙", [["m", "bla"], "åne"]]]) }
  ],
  oppgave(n, r) {
    const g = r.av(RIM0), [a, b] = r.trekk(g, 2), k = rimSlutt([a, b]), los = { t: `**${stor1(a.o)}** og **${b.o}** rimer. Hør på slutten: ${a.o}, ${b.o}.`, f: kort([[a.e, rimOrd(a, k)], [b.e, rimOrd(b, k)]]) }, hint = "Si ordene høyt, og hør på slutten av dem.";
    const feil = andre(r, RIM0.filter(q => q !== g && !naerRim(g, q)).map(q => r.av(q)), n < 3 ? 2 : 3), samme = ORD0.filter(x => x.forst === a.o[0] && x.o !== a.o && x.o !== b.o && !g.some(q => q.o === x.o) && x.o.slice(-k) !== a.o.slice(-k));
    if (n >= 3 && samme.length && r.sjanse(.7)) feil[0] = r.av(samme); const fe = feil.filter((x, i) => feil.findIndex(y => y.e === x.e) === i);
    if (n >= 4 && r.sjanse(.4)) { const f = r.av(fe), l = r.bland([a, b, f]); return { type: "valg", sp: "Hvilket ord rimer **ikke** på de andre?", les: `${stor1(og(l.map(x => x.o)))}. Hvilket ord rimer ikke på de andre?`, svar: bi(f.e), feil: [bi(a.e), bi(b.e)], hint, losning: los }; }
    if (n >= 3 && r.sjanse(.35)) { const uten = r.av(["fly", "ski"]), gr = r.trekk(RIM0.filter(q => q[0].o !== uten), 3).map(q => r.trekk(q, 2)); return { type: "par", sp: "Finn parene som rimer.", les: `Finn parene som rimer. ${stor1(og(gr.map(q => q[0].o)))}. ${stor1(og(r.bland(gr).map(q => q[1].o)))}.`, par: gr.map(q => q.map(x => bi(x.e))), hint, losning: { t: gr.map(q => `${stor1(q[0].o)} rimer på ${q[1].o}.`).join(" "), f: kort(gr[0].map(x => [x.e, rimOrd(x, rimSlutt(gr[0]))])) } }; }
    const l = r.bland([b, ...fe]); return { type: "valg", sp: `Hva rimer på **${a.o}**?`, les: `Hva rimer på ${a.o}? Er det ${eller(l.map(x => x.o))}?`, fig: em(a.e), svar: bi(b.e), feil: fe.map(x => bi(x.e)), hint, losning: los };
  },
  rask: r => { const g = r.av(RIM0), [a, b] = r.trekk(g, 2); return { q: bi(a.e, a.o), svar: bi(b.e), feil: andre(r, RIM0.filter(q => q !== g && !naerRim(g, q)), 3).map(q => bi(r.av(q).e)), lyd: a.o }; }
});

const klapp = k => "👏".repeat(k), STAV0 = ORD0.filter(x => x.st.length < 5);
const stavFig = x => F.brikker(x.st, { s: x.st.length > 3 ? 24 : 30 });
ferdighet({
  id: "l0-stavelser", fag: "lesing", trinn: 0, kap: "Lytt og lek", navn: "Klapp ordet", ikon: "👏", om: "Klapp stavelsene, og finn ut hvor lange ordene er.",
  forklar: () => [
    { t: "Vi kan dele ord i biter. Bitene heter **stavelser**. Vi klapper én gang for hver bit.", f: kort([["🍌", [["ba", "rod"], ["nan", "bla"]]]]) },
    { t: "Ba - nan. **To** klapp!", les: "Ba, nan. To klapp!", f: F.brikker(["ba", "nan"]) },
    { t: "E - le - fant. **Tre** klapp!", les: "E, le, fant. Tre klapp!", f: F.brikker(["e", "le", "fant"]) },
    { t: "Sol. Bare **ett** klapp. Sol er et kort ord.", f: kort([["☀️", "sol"], ["👏"]]) },
    { t: "Triks: Hold hånda under haka og si ordet. Haka dulter i hånda for hver stavelse!", f: snakk([["🧒", "Kro-ko-dil-le!"]]) + F.brikker(["kro", "ko", "dil", "le"], { s: 26 }) },
    { t: "Pass på: Et stort dyr kan ha et kort navn. Hval er ett klapp. Edderkopp er tre!", f: kort([["🐳", "hval"], ["🕷️", "ed-der-kopp"]], { s: 22 }) }
  ],
  oppgave(n, r) {
    const l = STAV0.filter(x => n > 2 || x.st.length < 4), k = r.hel(1, n > 2 ? 4 : 3), x = r.av(l.filter(q => q.st.length === k)), hint = "Si ordet sakte, og klapp for hver bit.";
    const los = x => ({ t: `${stor1(x.st.join(" - "))}. Det er **${x.st.length}** klapp.`, les: `${x.st.join(", ")}. Det er ${tallord(x.st.length)} klapp.`, f: stavFig(x) });
    if (n >= 2 && r.sjanse(.35)) { const m = r.trekk(n > 2 ? [1, 2, 3, 4] : [1, 2, 3], 3), v = m.map(q => r.av(STAV0.filter(y => y.st.length === q))), maks = v[m.indexOf(Math.max(...m))]; return { type: "valg", sp: "Hvilket ord har **flest** klapp?", les: `Hvilket ord har flest klapp? ${stor1(v[0].o)}, ${v[1].o} eller ${v[2].o}?`, svar: bi(maks.e), feil: v.filter(y => y !== maks).map(y => bi(y.e)), hint: "Klapp alle ordene, ett om gangen.", losning: los(maks) }; }
    if (n >= 3 && r.sjanse(.4)) { const v = [1, 2, 3].flatMap(q => r.trekk(STAV0.filter(y => y.st.length === q), 2)); return { type: "sorter", sp: "Klapp ordene. Ett, to eller tre klapp?", kurver: ["👏", "👏👏", "👏👏👏"], ting: v.map(y => [bi(y.e, y.o), y.st.length - 1]), hint, losning: v.map(y => `${y.st.join("-")}: ${y.st.length}`).join("\n") }; }
    return { type: "valg", sp: `Klapp ordet **${x.o}**. Hvor mange klapp?`, fig: em(x.e), valg: (n > 2 ? [1, 2, 3, 4] : [1, 2, 3]).map(klapp), svar: klapp(x.st.length), hint, losning: los(x) };
  }
});

const FORST0 = ORD0.filter(x => x.forst !== "-"), SIST0 = ORD0.filter(x => x.sist !== "-");
const ORDTIL = {}; "s sol|m mus|k katt|b bil|h hus|f fisk|r rev|l løve|t tog|g gris|p pizza|n nese|e elefant|a ape|d drage|i is|u ugle|v vaffel|ø øre|o ost|j jordbær".split("|").forEach(s => { const [b, o] = s.split(" "); ORDTIL[b] = o; });
const lydFig = (x, hvor) => { const o = x.o, i = hvor === "forst" ? 1 : o.length - 1; return [x.e, hvor === "forst" ? [[o.slice(0, 1), "rod"], o.slice(1)] : [o.slice(0, i), [o.slice(i), "rod"]]]; };
// Felles oppgaver for første og siste lyd
const lydOppgave = (hvor, L) => (n, r) => {
  const ordet = hvor === "forst" ? "begynner" : "slutter", grupper = {}; L.forEach(x => (grupper[x[hvor]] = grupper[x[hvor]] || []).push(x)); const store = Object.keys(grupper).filter(k => grupper[k].length >= 3 && (hvor === "forst" || k !== "e"));
  const b = r.av(store), [a, c, d] = r.trekk(grupper[b], 3), feil = andre(r, L, n < 3 ? 2 : 3, x => x[hvor] === b || (n < 3 && x.o.includes(b))), hint = hvor === "forst" ? "Si ordene sakte. Hva gjør munnen aller først?" : "Si ordene sakte. Hvilken lyd er igjen i munnen til slutt?";
  const los = { t: `**${stor1(a.o)}** og **${c.o}** ${ordet} med samme lyd. Det er lyden til bokstaven {rod:${b.toUpperCase()}}.`, f: kort([lydFig(a, hvor), lydFig(c, hvor)]) };
  if (n >= 3 && r.sjanse(.35)) { const b2 = r.av(store.filter(q => q !== b)), g2 = r.trekk(grupper[b2], 3), m1 = r.trekk(grupper[b], 3); return { type: "sorter", sp: `Hør på ${hvor === "forst" ? "den første" : "den siste"} lyden. Er den som i **${m1[0].o}** eller som i **${g2[0].o}**?`, kurver: [m1[0].e + " " + m1[0].o, g2[0].e + " " + g2[0].o], ting: r.bland([...m1.slice(1).map(x => [bi(x.e, x.o), 0]), ...g2.slice(1).map(x => [bi(x.e, x.o), 1])]), hint, losning: { t: `${stor1(og(m1.map(x => x.o)))} ${ordet} likt. ${stor1(og(g2.map(x => x.o)))} ${ordet} likt.`, f: kort([lydFig(m1[1], hvor), lydFig(g2[1], hvor)]) } }; }
  if (n >= 2 && r.sjanse(.4)) return { type: "flervalg", sp: `Trykk på alt som ${ordet} med samme lyd som **${a.o}**.`, les: `Trykk på alt som ${ordet} med samme lyd som ${a.o}. Du ser ${og(r.bland([c, d, ...feil]).map(x => x.o))}.`, fig: em(a.e), riktige: [bi(c.e), bi(d.e)], feil: feil.map(x => bi(x.e)), hint, losning: { t: `**${stor1(c.o)}** og **${d.o}** ${ordet} som ${a.o}.`, f: kort([lydFig(a, hvor), lydFig(c, hvor), lydFig(d, hvor)]) } };
  const l = r.bland([c, ...feil]); return { type: "valg", sp: `Hva ${ordet} med samme lyd som **${a.o}**?`, les: `Hva ${ordet} med samme lyd som ${a.o}? Er det ${eller(l.map(x => x.o))}?`, fig: em(a.e), svar: bi(c.e), feil: feil.map(x => bi(x.e)), hint, losning: los };
};
ferdighet({
  id: "l0-forste-lyd", fag: "lesing", trinn: 0, kap: "Lytt og lek", navn: "Den første lyden", ikon: "👂", om: "Hør hva ordet begynner med.",
  forklar: () => [
    { t: "Hvert ord er laget av små **lyder**. Den første lyden kommer aller først ut av munnen.", f: snakk([["🧒", "Sssssol!"]]) },
    { t: "{rod:S}ol og {rod:s}au. De begynner med samme lyd.", f: kort([["☀️", [["s", "rod"], "ol"]], ["🐑", [["s", "rod"], "au"]]]) },
    { t: "Triks: Dra ut starten av ordet. Mmmmmus! Da er det lett å høre den første lyden.", les: "Triks: Dra ut starten av ordet, som om du sier det i sakte film. Mus! Da er det lett å høre den første lyden.", f: snakk([["🧒", "Mmmmmmus!"]]) + kort([["🐭", [["m", "rod"], "us"]]], { d: 1.2 }) },
    { t: "Noen lyder kan du ikke dra ut. Da kan du si dem mange ganger: b, b, b, bil!", les: "Noen lyder kan du ikke dra ut. Da kan du si starten mange ganger, før du sier hele ordet: bil!", f: snakk([["🧒", "B-b-b-bil!"]]) },
    { t: "Pass på: Hør på **starten**. Mus og hus er like på slutten, men de begynner ikke likt.", f: kort([["🐭", [["m", "rod"], "us"]], ["🏠", [["h", "bla"], "us"]]]) }
  ],
  oppgave: lydOppgave("forst", FORST0)
});
ferdighet({
  id: "l0-siste-lyd", fag: "lesing", trinn: 0, kap: "Lytt og lek", navn: "Den siste lyden", ikon: "🔚", om: "Hør hva ordet slutter med.",
  forklar: () => [
    { t: "Den **siste** lyden er den du hører til slutt i ordet.", f: snakk([["🧒", "Hussssss!"]]) },
    { t: "Hu{rod:s} og i{rod:s}. De slutter med samme lyd.", les: "Hus og is. De slutter med samme lyd.", f: kort([["🏠", ["hu", ["s", "rod"]]], ["🍦", ["i", ["s", "rod"]]]]) },
    { t: "Triks: Si ordet, og bli stående på slutten. Kjenn etter hva tunga og leppene gjør.", f: snakk([["🧒", "Solllll!"], ["🐻", "Tunga er bak tennene!"]]) },
    { t: "Ka{rod:tt} og bå{rod:t} slutter likt. Kat{graa:t} og {bla:k}u begynner likt, men slutter ikke likt.", les: "Katt og båt slutter likt. Katt og ku begynner likt, men de slutter ikke likt.", f: kort([["🐱", ["kat", ["t", "rod"]]], ["⛵", ["bå", ["t", "rod"]]], ["🐄", ["k", ["u", "bla"]]]]) }
  ],
  oppgave: lydOppgave("sist", SIST0)
});

/* ---------- Bokstaver ---------- */
const KORT0 = ORD0.map(x => x.o).filter(o => o.length < 6);
const ALFA = [..."abcdefghijklmnopqrstuvwxyzæøå"], BREKKE = [..."solaeimrbktnhfugpådvjøyæ"], NIV0 = [[..."solaeimr"], [..."solaeimrbktn"], [..."solaeimrbktnhfugpåd"], BREKKE, ALFA.filter(b => !"qwxzc".includes(b)).concat(["c", "z", "x", "w", "q"])];
const LIKE = { b: "dph", d: "bqp", p: "bqg", q: "pgd", m: "nwh", n: "mhu", h: "nbk", u: "nvy", v: "yuw", w: "vmy", y: "vjg", a: "oåe", o: "aøc", ø: "oæå", å: "aoæ", æ: "eaø", e: "caæ", c: "oeg", i: "jlt", j: "igl", l: "itk", t: "lfi", f: "tkl", k: "hxl", r: "nst", s: "zca", z: "sxn", x: "kzv", g: "yqj" };
const LIKES = { E: "FBH", F: "EPT", B: "PRD", P: "BRF", R: "PBK", D: "OPB", O: "QDC", Q: "OGC", C: "OGQ", G: "CQO", I: "LTJ", L: "ITE", T: "ILF", J: "LUI", U: "VOJ", V: "UAY", A: "HVÅ", Å: "AHØ", Ø: "OQÅ", Æ: "AEF", M: "NWH", N: "MHZ", H: "NAM", W: "MVN", K: "XHR", X: "KYZ", Y: "XVT", Z: "NSX", S: "ZCB" };
const likBokstav = (r, b, n, k, liten) => { const S = liten ? LIKE[b] : LIKES[b.toUpperCase()].toLowerCase(), l = NIV0[n - 1], v = r.bland(n > 2 ? [...S] : l.filter(x => x !== b && !S.includes(x))); const ut = v.slice(0, k); r.bland(l).forEach(x => { if (ut.length < k && x !== b && !ut.includes(x)) ut.push(x); }); return ut; };
const somI = b => ORDTIL[b] ? `${b.toUpperCase()} som i ${ORDTIL[b]}` : `Bokstaven ${b.toUpperCase()}`, somFig = (b, l) => ORDTIL[b] ? kort([[l, ""], [bildeAv(ORDTIL[b]), [[ORDTIL[b][0], "rod"], ORDTIL[b].slice(1)]]]) : kort([[l, ""]]);
const bokstavFerd = (id, navn, ikon, liten, om, forklar) => ferdighet({
  id, fag: "lesing", trinn: 0, kap: "Bokstaver", navn, ikon, om, forklar,
  oppgave(n, r) {
    const s = x => liten ? x : x.toUpperCase(), b = r.av(NIV0[n - 1]), B = b.toUpperCase(), hint = "Se på formen. Har den bue, strek eller prikk?", los = { t: `Dette er **${s(b)}**. ${somI(b)}.`, f: somFig(b, s(b)) };
    // Finn bokstaven inni ord
    const med = r.trekk(KORT0.filter(o => o.includes(b)), n < 4 ? 2 : 3); if (n >= 2 && med.length > 1 && r.sjanse(.4)) return { type: "flervalg", sp: `Trykk på alle ordene som har **${s(b)}** i seg.`, les: `Trykk på alle ordene som har bokstaven ${B} i seg.`, riktige: med.map(s), feil: r.trekk(KORT0.filter(o => !o.includes(b)), n < 4 ? 2 : 3).map(s), hint: "Se på én og én bokstav i hvert ord.", losning: { t: `**${s(b)}** står i ${og(med.map(s))}.`, f: med.map(o => F.brikker([...s(o)], { s: 24, farger: [...o].map(q => q === b ? "rod" : "graa") })).join("") } };
    return { type: "valg", sp: "Hvilken bokstav hører du?", lyd: B, svar: s(b), feil: likBokstav(r, b, n, n === 1 ? 2 : 3, liten).map(s), hint, losning: los };
  }
});
bokstavFerd("l0-store", "Store bokstaver", "ABC", false, "Kjenn igjen de store bokstavene.", () => [
  { t: "Bokstaver er små tegninger som betyr en lyd. Hver bokstav har et **navn**.", f: F.brikker(["A", "B", "C"]) },
  { t: "Dette er {rod:S}. Den er krokete som en slange. S som i sol.", f: kort([["S", ""], ["🐍"], ["☀️", [["s", "rod"], "ol"]]]) },
  { t: "Dette er {rod:O}. Den er rund som en ball.", f: kort([["O", ""], ["⚽"]]) },
  { t: "Triks: Tegn bokstaven i lufta med fingeren. Da husker kroppen den også.", f: F.svg(150, 130, A.tegn(`<path d="M30 110L75 18l45 92M48 76h54" fill="none" stroke="${FARGE.rod}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`, .3, 2) + A.vis(`<text x="128" y="124" font-size="34">☝️</text>`, 2)) },
  { t: "Pass på! E og F ligner. E har {rod:tre} streker bortover. F har bare {bla:to}.", f: F.brikker(["E", "F"]) }
]);
bokstavFerd("l0-smaa", "Små bokstaver", "abc", true, "Kjenn igjen de små bokstavene. Det er dem det er mest av i bøker.", () => [
  { t: "I bøker er det mest **små** bokstaver. De heter det samme som de store.", f: F.brikker(["A", "a"]) },
  { t: "Noen små bokstaver har en strek som stikker **opp**. Andre har en strek som henger **ned**.", f: F.brikker(["b", "h", "p", "g"], { farger: ["rod", "rod", "bla", "bla"] }) },
  { t: "Pass på b og d! De ligner. **b** har magen foran, og **d** har rumpa bak.", f: kort([["b", "mage"], ["d", "rumpe"]]) },
  { t: "Triks: Lag tommel opp med begge hender. Venstre hånd ser ut som **b**, og høyre hånd ser ut som **d**.", f: kort([["b", "👍 venstre"], ["d", "👍 høyre"]], { s: 19 }) },
  { t: "m har {rod:to} buer. n har bare {bla:én} bue.", f: F.brikker(["m", "n"]) }
]);

ferdighet({
  id: "l0-stor-liten", fag: "lesing", trinn: 0, kap: "Bokstaver", navn: "Stor og liten", ikon: "Aa", om: "Finn den lille og den store bokstaven som hører sammen.",
  forklar: () => [
    { t: "Alle bokstaver finnes som **stor** og **liten**. De er som en forelder og et barn med samme navn.", f: F.brikker(["A", "a"], { s: 44 }) },
    { t: "Noen er helt like, bare i ulik størrelse: S og s, O og o.", f: F.brikker(["S", "s", "O", "o"], { farger: ["rod", "rod", "bla", "bla"] }) },
    { t: "Andre ser ganske ulike ut: G og g, R og r. Dem må vi øve litt ekstra på.", f: F.brikker(["G", "g", "R", "r"], { farger: ["gronn", "gronn", "oransje", "oransje"] }) },
    { t: "Triks: Si navnet høyt når du ser bokstaven. Stor {rod:D} og liten {rod:d} heter begge D.", f: snakk([["🧒", "D og d!"]]) }
  ],
  oppgave(n, r) {
    const l = NIV0[n - 1], ulik = l.filter(b => !"soiukpvxzycwø".includes(b)), b = r.av(n > 1 && r.sjanse(.6) ? ulik : l), B = b.toUpperCase(), hint = "Si navnet på bokstaven. Let etter den andre som heter det samme.", los = { t: `Stor **${B}** og liten **${b}** hører sammen. ${somI(b)}.`, f: F.brikker([B, b], { s: 44 }) };
    if (r.sjanse(.4)) { const v = r.trekk(l, n < 3 ? 3 : n < 5 ? 4 : 5); return { type: "par", sp: "Finn stor og liten bokstav som hører sammen.", par: v.map(x => [x.toUpperCase(), x]), hint, losning: { t: `${v.map(x => x.toUpperCase() + " og " + x).join(", ")} hører sammen.`, f: F.brikker(v.slice(0, 3).flatMap(x => [x.toUpperCase(), x]), { farger: ["rod", "rod", "bla", "bla", "gronn", "gronn"], s: 28 }) } }; }
    if (r.sjanse(.4)) return { type: "valg", sp: "Finn den **store** bokstaven som hører til.", fig: F.brikker([b], { s: 46 }), svar: B, feil: likBokstav(r, b, n, 3, false).map(x => x.toUpperCase()), hint, losning: los };
    return { type: "valg", sp: "Finn den **lille** bokstaven som hører til.", fig: F.brikker([B], { s: 46 }), svar: b, feil: likBokstav(r, b, n, 3, true), hint, losning: los };
  },
  rask: (r, n) => { const b = r.av(NIV0[Math.max(1, n - 1)]), s = r.sjanse(.6); return s ? { q: b.toUpperCase(), svar: b, feil: likBokstav(r, b, 3, 3, true) } : { q: b, svar: b.toUpperCase(), feil: likBokstav(r, b, 3, 3, false).map(x => x.toUpperCase()) }; }
});

ferdighet({
  id: "l0-lyd-bokstav", fag: "lesing", trinn: 0, kap: "Bokstaver", navn: "Fra lyd til bokstav", ikon: "🔤", om: "Hvilken bokstav begynner ordet med?",
  forklar: () => [
    { t: "Bokstaver er tegn for **lyder**. Når du hører en lyd, kan du finne bokstaven.", f: kort([["🐟", "fisk"], "→", ["F", ""]]) },
    { t: "Si ordet sakte: {rod:F}isk. Hva hører du først? Lyden til bokstaven {rod:F}.", f: kort([["🐟", [["f", "rod"], "isk"]]]) },
    { t: "Mus begynner med {rod:M}. Leppene er lukket når du starter. Prøv!", f: snakk([["🧒", "Mmmmmmus!"]]) + F.brikker(["M", "m"]) },
    { t: "Triks: Tenk på noen du kjenner som har et navn med samme start. Mus og Mina begynner likt.", f: kort([["🐭", [["m", "rod"], "us"]], ["👧", [["M", "rod"], "ina"]]]) }
  ],
  oppgave(n, r) {
    const alle = FORST0.filter(x => n > 2 || "solmkbafirt".includes(x.forst)), x = r.av(alle), b = x.forst, st = q => n < 4 ? q.toUpperCase() : q, hint = `Si «${x.o}» sakte. Hvordan er munnen når du starter?`;
    const los = { t: `**${stor1(x.o)}** begynner med {rod:${b.toUpperCase()}}.`, f: kort([lydFig(x, "forst")]) + F.brikker([b.toUpperCase(), b]) };
    if (n >= 2 && r.sjanse(.35)) { const f = andre(r, alle, n < 4 ? 2 : 3, y => y.forst === b); return { type: "valg", sp: `Hvilket bilde begynner med **${st(b)}**?`, les: `Hvilket bilde begynner med ${b.toUpperCase()}? Er det ${eller(r.bland([x, ...f]).map(y => y.o))}?`, svar: bi(x.e), feil: f.map(y => bi(y.e)), hint: `Si navnet på bildene. ${somI(b)}.`, losning: los }; }
    if (n >= 3 && r.sjanse(.4)) { const v = []; r.bland(alle).forEach(y => { if (v.length < (n > 3 ? 4 : 3) && !v.some(z => z.forst === y.forst)) v.push(y); }); return { type: "par", sp: "Hvilken bokstav begynner ordet med?", les: `Hvilken bokstav begynner ordet med? Du ser ${og(v.map(y => y.o))}.`, par: v.map(y => [bi(y.e), st(y.forst)]), hint: "Si ordene sakte, ett om gangen.", losning: { t: v.map(y => `${stor1(y.o)} begynner med ${y.forst.toUpperCase()}.`).join(" "), f: kort(v.slice(0, 3).map(y => lydFig(y, "forst"))) } }; }
    const fe = likBokstav(r, b, Math.min(n, 4), n === 1 ? 2 : 3, n >= 4).filter(q => q !== b); return { type: "valg", sp: `Hvilken bokstav begynner **${n < 3 ? x.o.replace(/^./, "_") : "ordet"}** med?`, les: `Hvilken bokstav begynner ordet ${x.o} med?`, fig: em(x.e), svar: st(b), feil: fe.map(st), hint, losning: los };
  },
  rask: r => { const x = r.av(FORST0), f = []; r.bland(FORST0).forEach(y => { if (f.length < 3 && y.forst !== x.forst && !f.includes(y.forst.toUpperCase())) f.push(y.forst.toUpperCase()); }); return { q: bi(x.e), svar: x.forst.toUpperCase(), feil: f, lyd: x.o }; }
});

// Ord som ligner hverandre, så man må se på hver bokstav
const LIK0 = "SOL SOK LOS SAL|IS SI IL AS|MUS MUR SUM MAS|BIL BIT LIB BILE|HUS HUD SUH HUSK|KATT KAT TAKK KART|BÅT TÅB BÅS BIT|OST SOT OS OSTE|MOR ROM MOT MORO|FAR RAF FAT FART|FISK FIKS FISKE RISK|LØVE LØPE LØV VELØ|TOG TO GOT TOK|APE PEA AP APER|BOK KOB BOR BOKS|REV VER REN REVE|NESE SENE NISE NES|HEST HES TEST HESTE|KAKE KAKA EKAK TAKE|BALL BAL FALL BALLE".split("|").map(s => s.split(" "));
ferdighet({
  id: "l0-likt-ord", fag: "lesing", trinn: 0, kap: "Bokstaver", navn: "Finn samme ord", ikon: "👀", om: "Se nøye på bokstavene, og finn ordet som er helt likt.",
  forklar: () => [
    { t: "Et **ord** er bokstaver på rad. Vi leser fra {rod:venstre} mot {bla:høyre}.", f: F.brikker(["S", "O", "L"], { farger: ["rod", "oransje", "bla"] }) },
    { t: "To ord er like når de har de **samme** bokstavene i **samme** rekkefølge.", f: setn([["SOL", "gronn"], "  ", ["SOL", "gronn"]], 48) },
    { t: "SOL og LOS har de samme bokstavene. Men rekkefølgen er en annen. Da er det et annet ord!", f: setn([["S", "rod"], ["O", "gronn"], ["L", "bla"], "  ", ["L", "bla"], ["O", "gronn"], ["S", "rod"]], 48) },
    { t: "Triks: Sett fingeren på den første bokstaven. Er den lik? Gå videre til den neste.", f: F.brikker(["☝️", "S", "O", "L"], { farger: ["gul"] }) }
  ],
  oppgave(n, r) {
    const g = r.av(LIK0), f = x => n < 4 ? x : x.toLowerCase(), v = [g[0], ...r.trekk(g.slice(1), n === 1 ? 2 : 3)], s = f(v[0]), los = { t: `Ordet er **${s}**. Se på én og én bokstav: ${[...s].join(", ")}.`, f: F.brikker([...s], { s: 30 }) }, hint = "Pek på bokstavene, én om gangen, fra venstre.";
    if (n >= 3 && r.sjanse(.4)) { const k = r.hel(2, 3); return { type: "merk", sp: "Trykk på ordene som er helt like dette:", fig: storT(s, 38), tekst: r.bland([...Array(k).fill(`[${s}]`), ...v.slice(1).map(f), f(r.av(v.slice(1)))]).join("   "), hint, losning: los }; }
    return { type: "valg", sp: "Finn ordet som er helt likt.", fig: storT(s, 38), svar: s, feil: v.slice(1).map(f), hint, losning: los };
  },
  rask: r => { const g = r.av(LIK0); return { q: g[0], svar: g[0], feil: g.slice(1) }; }
});

/* ---------- Bilder og fortelling ---------- */
const HIST0 = `🥚 🐣 🐔|Først er det et egg.|Så kommer kyllingen ut.|Til slutt er den blitt en stor høne.
🌱 🌿 🌳|Først er det en liten spire.|Så vokser den.|Til slutt er det et stort tre.
👶 🧒 🧓|Først er man baby.|Så blir man et barn.|Til slutt er man gammel.
🥚 🐛 🦋|Først ligger det et egg på et blad.|Så kryper en larve ut.|Til slutt blir larven en sommerfugl.
🌨️ ⛄ 💧|Først snør det.|Så lager vi en snømann.|Til slutt smelter den og blir til vann.
🎣 🔥 🍽️|Først fisker vi.|Så griller vi fisken på bålet.|Til slutt spiser vi den.
🐄 🥛 🧀|Først gir kua melk.|Så har vi melk i et glass.|Til slutt lager vi ost av melka.
🌳 🪵 🔥|Først står det et tre i skogen.|Så hogger vi det til ved.|Til slutt brenner vi veden på bålet.
🎒 🥾 ⛰️|Først pakker vi sekken.|Så går vi på tur.|Til slutt er vi på toppen.
🧳 ✈️ 🏖️|Først pakker vi kofferten.|Så flyr vi.|Til slutt er vi på stranda.
🪥 🛏️ 😴|Først pusser vi tennene.|Så legger vi oss i senga.|Til slutt sover vi.
🥚 🥣 🎂|Først trenger vi egg.|Så rører vi alt sammen i en bolle.|Til slutt er kaka ferdig.
🌼 🐝 🍯|Først vokser det en blomst.|Så kommer bia til blomsten.|Til slutt lager bia honning.
🐑 🧶 🧦|Først er ulla på sauen.|Så lager vi garn av ulla.|Til slutt strikker vi sokker.
⚽ 🥅 🏆|Først sparker vi ballen.|Så går den i mål.|Til slutt får vi pokal.
🚲 🤕 🩹|Først sykler vi.|Så faller vi og slår oss.|Til slutt får vi plaster.
🎈 💥 😢|Først har vi en fin ballong.|Så sprekker den. Pang!|Til slutt er vi lei oss.
🚽 🧼 🍽️|Først går vi på do.|Så vasker vi hendene.|Til slutt spiser vi.
🔔 🚪 🤗|Først ringer vi på.|Så åpner noen døra.|Til slutt får vi en klem.
🧱 🏗️ 🏠|Først har vi bare murstein.|Så bygger vi.|Til slutt er huset ferdig.
😴 ⏰ 🥣|Først sover vi.|Så ringer klokka.|Til slutt spiser vi frokost.
🌧️ ☂️ 🌈|Først begynner det å regne.|Så slår vi opp paraplyen.|Til slutt kommer regnbuen.
✏️ ✉️ 📮|Først skriver vi.|Så legger vi brevet i en konvolutt.|Til slutt putter vi det i postkassa.
🧑‍🚀 🚀 🌕|Først tar astronauten på seg drakten.|Så reiser raketten.|Til slutt er vi på månen.
🌽 🔥 🍿|Først har vi mais.|Så blir maisen varm.|Til slutt er det popkorn. Popp!
🌰 🌱 🌿 🌳|Først ligger det en nøtt i jorda.|Så kommer det en spire.|Så får den blader.|Til slutt er det et tre.
🛒 🔪 🍲 😋|Først handler vi mat.|Så kutter vi grønnsakene.|Så koker vi suppe.|Til slutt smaker vi. Nam!
🎁 🧸 🤗 😴|Først får vi en gave.|Så ser vi at det er en bamse.|Så får bamsen en klem.|Til slutt sover vi med bamsen.
👟 ⚽ 🚿 🛏️|Først tar vi på oss sko.|Så spiller vi fotball.|Så dusjer vi.|Til slutt legger vi oss.
🌾 🥣 🍞 🥪|Først vokser kornet på jordet.|Så lager vi deig.|Så steker vi brødet.|Til slutt blir det brødskive med pålegg.`
  .split("\n").map(s => { const [b, ...t] = s.split("|"); return { b: b.split(" "), t }; });
ferdighet({
  id: "l0-historie", fag: "lesing", trinn: 0, kap: "Bilder og fortelling", navn: "Hva skjer først?", ikon: "🎬", om: "Sett bildene i riktig rekkefølge, så de blir en fortelling.",
  forklar: () => [
    { t: "En fortelling har en **start**, en **midte** og en **slutt**.", f: kort([["🥚", "start"], "→", ["🐣", "midte"], "→", ["🐔", "slutt"]], { s: 20 }) },
    { t: "Først er det et egg. Så kommer kyllingen ut. Til slutt er det en høne.", f: kort([["🥚"], "→", ["🐣"], "→", ["🐔"]], { p: 1 }) },
    { t: "Triks: Spør deg selv: «Hva må skje **før** det andre kan skje?» Ballongen må være hel før den kan sprekke!", f: kort([["🎈"], "→", ["💥"]], { p: 1 }) },
    { t: "Fortell med **først**, **så** og **til slutt**. Da blir det lett å huske.", f: snakk([["🧒", "Først ... så ... til slutt!"]]) }
  ],
  oppgave(n, r) {
    const h = r.av(n < 4 ? HIST0.slice(0, 25) : r.sjanse(.6) ? HIST0.slice(25) : HIST0), los = { t: h.t.join(" "), f: kort(h.b.flatMap((b, i) => i ? ["→", [b]] : [[b]]), { p: .8 }) }, hint = "Fortell det høyt: Først ... så ... til slutt ...";
    if (n < 3 ? r.sjanse(.5) : r.sjanse(.2)) { const s = r.sjanse(.5), i = s ? 0 : h.b.length - 1; return { type: "valg", sp: s ? "Hva skjer aller **først**?" : "Hva skjer til **slutt**?", svar: bi(h.b[i]), feil: h.b.filter((_, j) => j !== i).map(b => bi(b)), hint, losning: los }; }
    return { type: "rekke", sp: "Trykk på bildene i riktig rekkefølge. Hva skjer først?", svar: h.b.map(b => bi(b)), liggende: true, hint, losning: los };
  }
});

// fortelling | spørsmål | svar | feil … | forklaring
const HOR0 = `Pelle har en ball. Ballen ruller inn under senga.|Hvor er ballen?|🛏️|🪑 🚗|Ballen rullet inn under senga.
Katten er sulten. Den får fisk til middag.|Hva spiser katten?|🐟|🍌 🍰|Katten fikk fisk.
Det regner. Mina tar med seg en paraply.|Hva tar Mina med?|☂️|🎩 🎒|Mina tok med paraplyen, fordi det regnet.
Bamsen til Omar er borte. Han leter overalt. Den ligger i en sko!|Hvor er bamsen?|👟|📕 🛏️|Bamsen lå i en sko.
Mormor strikker. Hun lager varme sokker til bestefar.|Hva lager mormor?|🧦|🎩 🎂|Mormor strikker sokker.
Hunden bjeffer på postbudet. Så bjeffer den på en katt. Katten klatrer opp i et tre.|Hvor er katten til slutt?|🌳|🏠 🚗|Katten klatret opp i treet.
Lea vil ha is. Butikken er tom for is. Hun får en banan i stedet.|Hva får Lea?|🍌|🍦 🍎|Butikken var tom for is, så hun fikk en banan.
Emil har bursdag. Han ønsker seg en sykkel. I pakken ligger en tromme!|Hva fikk Emil?|🥁|🚲 🎸|Emil ønsket seg sykkel, men i pakken lå en tromme.
Apen har på seg hatt. Elefanten har på seg briller.|Hva har elefanten på seg?|👓|🎩 👗|Apen har hatt. Elefanten har briller.
Reven gjemmer seg bak et tre. Bjørnen gjemmer seg i et telt.|Hvor er bjørnen?|⛺|🌳 🏠|Reven er bak treet. Bjørnen er i teltet.
Far skal lage kake. Han åpner kjøleskapet. Oi! Det er ingen egg.|Hva mangler far?|🥚|🥛 🍎|Det var ingen egg i kjøleskapet.
Noah er på stranda. Han bygger et slott i sanda. En stor bølge kommer. Splæsj!|Hva ødela slottet?|🌊|🐶 🚲|Det kom en stor bølge.
Edderkoppen spinner et nett. En flue flyr forbi. Den flyr aldri inn i nettet. Edderkoppen må spise suppe.|Hva spiste edderkoppen?|🍲|🪰 🍕|Fluen slapp unna, så det ble suppe.
Det er natt. Alle sover. Nesten alle. Ugla er våken!|Hvem er våken?|🦉|🐻 🐱|Ugla er våken om natta.
Amina har fire sokker. En sokk er rød med prikker. Den har hunden tatt!|Hvem tok sokken?|🐶|🐱 🐭|Det var hunden som tok sokken.
Traktoren er grønn. Bilen er rød. Bussen er gul. Bonden kjører den som er grønn.|Hva kjører bonden?|🚜|🚗 🚌|Den grønne var traktoren.
Musa vil ha ost. Katta passer på osten. Musa løper hjem og spiser et eple.|Hva spiste musa?|🍎|🧀 🍞|Musa kom ikke til osten. Den spiste et eple hjemme.
Bestemor har mistet brillene sine. Hun leter i sofaen og i senga. Så ler hun. De sitter på nesa!|Hvor var brillene?|👃|🛏️ 🛋️|Brillene satt på nesa hele tida.
Først malte Jon en sol. Så malte han et hus. Til slutt malte han en katt på taket.|Hva malte Jon til slutt?|🐱|☀️ 🏠|Til slutt malte han katten.
Kua sier mø. Sauen sier bæ. En dag sier kua kykeliky! Da blir hanen sur.|Hvem ble sur?|🐓|🐑 🐄|Hanen ble sur, fordi kua tok lyden hans.
Tuva skal på tur. Hun tar på støvler, for det har regnet. Hun hopper i den største dammen.|Hva har Tuva på føttene?|🥾|👟 🩴|Hun tok på støvler.
Ella er syk. Hun kan ikke gå på skolen. Hun ligger i senga og leser en bok om drager.|Hva handler boka om?|🐉|🐴 🚗|Boka handlet om drager.
Snømannen har en gulrot som nese. En sulten hare kommer forbi. Nå har snømannen ingen nese.|Hva spiste haren?|🥕|🍎 🎩|Nesa var en gulrot, og den spiste haren.
Kaptein Krabbe seiler på havet. Han vil finne en øy. Han ser en rygg som stikker opp. Det er ikke en øy, det er en hval!|Hva så han?|🐳|🏝️ 🚢|Ryggen var en hval.
Musa, katten og hunden løper om kapp. Hunden stopper for å snuse. Katten legger seg i sola. Musa løper i mål.|Hvem vant?|🐭|🐱 🐶|Musa var den eneste som løp hele veien.
Sara la eplet i sekken, bananen i lomma og pæra på bordet. Så gikk hun hjemmefra. På bussen satte hun seg på lomma si.|Hva ble most?|🍌|🍎 🍐|Bananen lå i lomma, så det var den hun satte seg på.
Storebror er redd for edderkopper. Lillesøster er redd for torden. Pappa er redd for å gå tom for kaffe.|Hva er pappa redd for?|☕|🕷️ ⛈️|Pappa var redd for at det ikke var mer kaffe.
Roboten vasker gulvet. Den vasker veggen. Den vasker katten også! Da rømmer katten ut av vinduet.|Hvem rømte?|🐱|🤖 🐶|Katten ville ikke bli vasket.`
  .split("\n").map(s => s.split("|"));
ferdighet({
  id: "l0-hor", fag: "lesing", trinn: 0, kap: "Bilder og fortelling", navn: "Hør en fortelling", ikon: "📣", om: "Hør en liten fortelling, og svar på et spørsmål.",
  forklar: () => [
    { t: "Når noen leser for deg, kan du lage **bilder i hodet**.", f: snakk([["👵", "Det var en gang en katt i et tre ..."], ["🧒", "Jeg ser den for meg!"]]) },
    { t: "Hør på **hvem** det handler om, **hvor** de er, og **hva** som skjer.", f: kort([["🐱", "hvem"], ["🌳", "hvor"], ["😿", "hva"]], { p: .9 }) },
    { t: "Fortellingen kan lure deg! Noen ønsker seg is, men får en banan. Hør helt til slutten.", f: kort([["🍦"], "→", ["🍌"]], { p: 1.2 }) },
    { t: "Glemte du noe? Trykk på **Hør**, og hør en gang til. Det er helt lov.", f: em("🔊") }
  ],
  oppgave(n, r) {
    const [t, sp, sv, fe, los] = r.av(vindu(HOR0, n, .5)); return { type: "valg", sp: "Hør på fortellingen, og finn svaret.", lyd: t + " " + sp, svar: bi(sv), feil: fe.split(" ").map(e => bi(e)), hint: "Hør en gang til. Lukk øynene, og se det for deg.", losning: { t: los, f: em(sv) } };
  }
});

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

/* ============================================================
   3. TRINN
   ============================================================ */
/* ---------- Les med flyt ---------- */
const FLYT3 = linjer(`Katten sover i sofaen.|Katten sover på sofaen.|Kattene sover i sofaen.
Vi skal på tur i morgen.|Vi skal på tur om morgenen.|Vi skulle på tur i morgen.
Bestemor har tre hunder.|Bestemor har tre hender.|Bestefar har tre hunder.
Bussen kommer om ti minutter.|Bussen kom om ti minutter.|Bussene kommer om to minutter.
Jeg glemte lua på skolen.|Jeg glemte luka på skolen.|Jeg gjemte lua på skolen.
Hun spiste is på stranda.|Han spiste is på stranda.|Hun spiser is på stranda.
Læreren leste en morsom bok.|Læreren leste en morsom sak.|Læreren leser en morsom bok.
Ugla satt stille i treet.|Uglene satt stille i treet.|Ugla satt stille ved treet.
Månen lyste over fjellet.|Månen lyser over fjellet.|Månen lyste under fjellet.
Noen hadde spist opp grøten min.|Ingen hadde spist opp grøten min.|Noen hadde spist opp grøten din.
Det bor en rev bak låven.|Det bor en rev ved låven.|Det bodde en rev bak låven.
Skoene mine er fulle av sand.|Skoene mine er fulle av vann.|Skoen min er full av sand.
Isen smeltet før jeg fikk smake.|Isen smelter før jeg får smake.|Isen smeltet før jeg fikk snakke.
Vi fant en gammel nøkkel på loftet.|Vi fant en gammel knokkel på loftet.|Vi fant en gammel nøkkel i loftet.
Tante Rosa synger høyt i dusjen.|Tante Rosa sang høyt i dusjen.|Tante Rosa synger høyt i bussen.
Hvem har lagt en frosk i senga mi?|Hvem har lagt en frosk i sekken min?|Hvem har laget en frosk i senga mi?
Hesten galopperte over den grønne enga.|Hesten galopperte over den grønne elva.|Hestene galopperte over den grønne enga.
Klokka ringte midt i den beste drømmen.|Klokka ringer midt i den beste drømmen.|Klokka ringte midt i den beste timen.`);
const TONE3 = linjer(`Hysj! Babyen har endelig sovnet.|Lavt, nesten hviskende|Høyt og sint|Gråtende
Heia, heia! Løp! Du klarer det!|Høyt og ivrig|Trøtt og sakte|Hviskende
Kan du ... kan du høre det? Det er noe bak døra ...|Lavt og litt redd|Høyt og lattermildt|Sint
Hvem har tegnet på bilen min?!|Sint|Søvnig|Glad
Gjesp. Jeg tror jeg legger meg nå.|Trøtt og sakte|Raskt og ivrig|Høyt og sint
Hurra! Det er snø ute! Skynd deg!|Raskt og glad|Trist og sakte|Hviskende
Hamsteren min døde i går.|Stille og trist|Glad og sprudlende|Som en kommentator på en fotballkamp
Ta-da! Her er kaka!|Stolt og høyt|Redd og lavt|Trist
Nå. Går. Du. Og. Rydder.|Strengt, med pause mellom ordene|Fort og utydelig|Syngende
Ha-ha, du har ketsjup på nesa!|Leende|Strengt|Gråtende
Mine damer og herrer! Velkommen til sirkus!|Høyt og flott|Hviskende|Sutrende
Må vi gå heeeele veien?|Sutrende|Stolt|Redd`);
const PAUSE3 = linjer(`Da vi kom fram, / var det helt mørkt.|Da vi / kom fram, var / det helt mørkt.|Da vi kom / fram, var det / helt mørkt.
Den lille hunden / løp etter ballen.|Den lille / hunden løp / etter ballen.|Den / lille hunden løp / etter ballen.
Mormor lo, / og hele båten gynget.|Mormor lo, og hele / båten gynget.|Mormor / lo, og hele båten / gynget.
Hvis det regner, / blir vi hjemme.|Hvis det / regner, blir / vi hjemme.|Hvis / det regner, blir vi / hjemme.
«Kom hit!» / ropte læreren.|«Kom / hit!» ropte læreren.|«Kom hit!» ropte / læreren.
Langt inne i skogen / bodde det en gammel ulv.|Langt inne / i skogen bodde / det en gammel ulv.|Langt inne i / skogen bodde det en / gammel ulv.
Jeg liker epler, / men pærer er best.|Jeg liker / epler, men / pærer er best.|Jeg liker epler, men pærer / er best.
Når klokka ringer, / løper alle ut.|Når klokka / ringer, løper / alle ut.|Når / klokka ringer, løper alle / ut.
Amina tok fram nøkkelen / og låste opp døra.|Amina tok / fram nøkkelen og / låste opp døra.|Amina tok fram / nøkkelen og låste / opp døra.
Under senga / lå det en tøffel og et eple.|Under / senga lå det / en tøffel og et eple.|Under senga lå / det en tøffel / og et eple.`);
ferdighet({
  id: "l3-flyt", fag: "lesing", trinn: 3, kap: "Les med flyt", navn: "Les så det høres fint ut", ikon: "🎙️", om: "Pauser, tonefall og ord som henger sammen. Slik blir lesingen levende.",
  forklar: () => [
    { t: "Å lese med **flyt** er å lese slik vi snakker. Ikke ett og ett ord, som en robot.", f: snakk([["🤖", "Jeg. Vil. Ha. Pizza."], ["🧒", "Jeg vil ha pizza!"]]) },
    { t: "Les ord som hører sammen, i ett drag. Ta en liten pause mellom gruppene.", f: F.svg(330, 84, A.inn(`<rect x="8" y="8" width="150" height="34" rx="9" fill="${FARGE.bla}" opacity=".25"/>` + F.tx(83, 32, "Da vi kom fram,", { s: 18 }), .2) + A.inn(`<rect x="172" y="42" width="150" height="34" rx="9" fill="${FARGE.gronn}" opacity=".25"/>` + F.tx(247, 66, "var det mørkt.", { s: 18 }), 1.3)) },
    { t: "Tegnene forteller hvor du skal puste. **Komma** er en liten pause. **Punktum** er en lengre pause.", f: F.brikker([",", ".", "?", "!"], { s: 34 }) },
    { t: "Hva **sier** teksten? La stemmen passe til. «Hysj, babyen sover!» kan du ikke rope!", f: snakk([["😠", "HYSJ! BABYEN SOVER!"], ["👶", "Uææææ!"]]) },
    { t: "Triks: Les den samme teksten **tre ganger**. Første gang leser du riktig, andre gang fort, tredje gang flott.", f: F.brikker(["riktig", "fort", "flott"], { s: 22 }) }
  ],
  oppgave(n, r) {
    const t = r.av([[0, 0, 1], [0, 1, 2], [0, 1, 2], [0, 1, 2], [0, 2, 2]][n - 1]);
    if (t === 0) { const [s, a, b] = r.av(vindu(FLYT3, n, .5)); return { type: "valg", sp: "Mellomrommene er borte! Hva står det?", fig: storT(s.toLowerCase().replace(/[ .!?]/g, ""), 23), svar: s, feil: [a, b], hint: "Finn det første ordet. Hvor begynner det neste? Les hver bokstav nøye.", losning: `Det står: **${s}** De andre er nesten like, men noen bokstaver er byttet ut.` }; }
    if (t === 1) { const [s, a, b, c] = r.av(TONE3); return { type: "valg", sp: "Hvordan bør du lese dette høyt?", fig: storT(s, 23), svar: a, feil: [b, c], hint: "Se for deg hvem som snakker, og hvorfor.", losning: `**${a}** passer best til det som blir sagt.` }; }
    const [a, b, c] = r.av(PAUSE3); return { type: "valg", sp: "Hvor er det best å ta en liten **pause** når du leser høyt? Pausen er vist med /.", svar: a, feil: [b, c], hint: "Hvilke ord hører sammen? Se også etter komma.", losning: `**${a}** Her får ordene som hører sammen, være i fred.` };
  }
});

const DIAL3 = [
  { t: "Ved frokostbordet", b: [["🧒", "Pappa, hva er det motsatte av å glemme?"], ["👨", "Å huske. Hvorfor lurer du på det?"], ["🧒", "Fordi vi har tur i dag. Jeg skulle ha med nybakte boller til hele klassen."], ["👨", "Har du ... Hva er klokka?!"], ["🧒", "Kvart på åtte."]], sp: [V("Hva har barnet glemt?", "Å si fra om bollene", "Å spise frokost|At det er lørdag", "Barnet skulle ha med boller, men har ikke sagt det før nå."), V("Hvordan har pappa det til slutt?", "Han er stresset", "Han kjeder seg|Han er stolt", "Han avbryter seg selv og roper: «Hva er klokka?!»", "Se på tegnene i den nest siste boblen."), JN("Har de god tid?", false, "Nei. Klokka er kvart på åtte, og bollene er ikke bakt.")] },
  { t: "Hos dyrlegen", b: [["👩‍⚕️", "Hva feiler det papegøyen din?"], ["👴", "Den gjentar alt jeg sier."], ["🦜", "Alt jeg sier!"], ["👩‍⚕️", "Det er jo helt vanlig."], ["👴", "Ja, men nå har den begynt å snorke også."], ["🦜", "Snork!"]], sp: [V("Hvor er de?", "Hos dyrlegen", "På skolen|I en dyrehage", "Det står i tittelen, og legen spør hva som feiler papegøyen."), V("Hvorfor snorker papegøyen?", "Den hermer etter mannen", "Den er syk|Den sover", "Papegøyen gjentar alt mannen gjør. Da er det nok mannen som snorker!", "Hvem snorker egentlig hjemme?"), V("Hva synes dyrlegen om at papegøyen gjentar ting?", "Det er vanlig", "Det er farlig|Det er umulig", "Hun sier: «Det er jo helt vanlig.»")] },
  { t: "Den nye i klassen", b: [["👧", "Hei! Er det ledig her?"], ["👦", "Ja da. Er du ny?"], ["👧", "Ja. Jeg heter Zahra. Vi flyttet hit på søndag."], ["👦", "Jeg heter Mikkel. Kan du spille bordtennis?"], ["👧", "Jeg vant alltid på den gamle skolen min."], ["👦", "Det skal vi se på!"]], sp: [V("Hva heter den nye i klassen?", "Zahra", "Mikkel|Det står ikke", "Hun sier: «Jeg heter Zahra.»"), V("Når flyttet hun?", "På søndag", "På fredag|I sommer", "Hun sier: «Vi flyttet hit på søndag.»"), V("Hva mener Mikkel med «Det skal vi se på»?", "Han vil spille mot henne", "Han vil se på TV|Han er sint på henne", "Han utfordrer henne. Han tror kanskje at han selv kan vinne!", "Hva snakket de om rett før?"), JN("Tror du at Zahra er god i bordtennis?", true, "Ja. Hun vant alltid på den gamle skolen.")] },
  { t: "Isen", b: [["🧒", "En kule sjokoladeis, takk!"], ["👩‍🍳", "Vi er dessverre tomme for sjokolade."], ["🧒", "Å. Da tar jeg en kule sjokolade i kjeks i stedet."], ["👩‍🍳", "Vi har ikke sjokolade i kjeks heller."], ["🧒", "I beger, da?"], ["👩‍🍳", "Hva med litt vanilje?"]], sp: [V("Hva er problemet?", "Det er tomt for sjokoladeis", "Det er tomt for kjeks|Butikken er stengt", "Den voksne sier: «Vi er dessverre tomme for sjokolade.»"), V("Hva har ikke barnet forstått?", "At det ikke hjelper å bytte til kjeks eller beger", "At is er kald|At is koster penger", "Sjokoladeisen er like tom uansett hva den ligger i.", "Hva er likt i alt barnet spør om?"), V("Hva foreslår den voksne til slutt?", "Vaniljeis", "Jordbæris|Sjokolade i beger", "Hun sier: «Hva med litt vanilje?»")] },
  { t: "Telefonen til mormor", b: [["👵", "Hallo? Hvem er det?"], ["🧒", "Hei, mormor! Det er Oskar."], ["👵", "Jeg ser bare helt svart. Er det natt hos deg?"], ["🧒", "Nei. Du holder telefonen mot øret. Det er en videosamtale!"], ["👵", "Å! Hei! Der er du jo. Så lang du er blitt!"]], sp: [V("Hvorfor ser Oskar nok bare øret til mormor?", "Hun holder telefonen mot øret", "Det er natt|Telefonen er ødelagt", "Oskar sier: «Du holder telefonen mot øret.»"), V("Hva slags samtale er det?", "En videosamtale", "Et brev|En tale på skolen", "Oskar sier at det er en videosamtale."), JN("Får mormor til slutt se Oskar?", true, "Ja. Hun sier: «Der er du jo.»")] },
  { t: "To snegler", b: [["🐌", "Skal vi gå på kino på lørdag?"], ["🐌", "Hvor er kinoen?"], ["🐌", "På den andre siden av veien."], ["🐌", "Da må vi gå nå."], ["🐌", "Men det er jo bare mandag!"], ["🐌", "Som jeg sa: Vi må gå nå."]], sp: [V("Hvor er kinoen?", "Over veien", "I en annen by|Oppe i et tre", "Den er på den andre siden av veien."), V("Hvorfor må de gå med en gang?", "Snegler går veldig sakte", "Filmen har alt begynt|Det regner snart", "Det tar flere dager for sneglene å krysse veien!", "Hvor fort går en snegle?"), V("Hvilken dag er det når de snakker sammen?", "Mandag", "Lørdag|Fredag", "Den ene sneglen sier: «Men det er jo bare mandag!»")] },
  { t: "På tur", b: [["👩", "Er alle klare? Har dere mat, vann og regntøy?"], ["👦", "Ja!"], ["👧", "Ja! Og jeg har med en stein."], ["👩", "En stein? Hvorfor har du med en stein på fjelltur?"], ["👧", "Så den kan få hilse på familien sin."]], sp: [V("Hvor skal de?", "På fjelltur", "På stranda|På museum", "Den voksne sier «på fjelltur»."), V("Hvorfor har jenta med en stein?", "Den skal møte de andre steinene", "Hun skal kaste den|Hun er sterk", "Hun sier at den skal hilse på familien sin. Fjellet er jo fullt av stein!"), FL("Hva skulle alle ha med?", "Mat|Vann|Regntøy", "Stein|Telt", "Den voksne spør om de har mat, vann og regntøy.")] },
  { t: "Leksene", b: [["👨‍🏫", "Hvor er leksene dine, Jonathan?"], ["👦", "Hunden min spiste dem."], ["👨‍🏫", "Du har jo ikke hund."], ["👦", "Nei, det er sant. Det var naboens hund."], ["👨‍🏫", "Naboen din er min søster. Hun har en gullfisk."], ["👦", "Den var veldig sulten."]], sp: [V("Hva har egentlig skjedd med leksene?", "Jonathan har nok ikke gjort dem", "En hund spiste dem|Fisken spiste dem", "Han finner på nye unnskyldninger hele tida.", "Tror læreren på Jonathan?"), V("Hvordan vet læreren hva naboen har?", "Naboen er søsteren hans", "Han har sett hunden|Jonathan har fortalt det", "Han sier: «Naboen din er min søster.»"), V("Hva er det morsomme på slutten?", "En gullfisk kan ikke spise lekser", "Læreren ler|Hunden er stor", "Jonathan gir seg ikke, selv når det blir helt umulig.")] }
];
ferdighet({
  id: "l3-dialog", fag: "lesing", trinn: 3, kap: "Les med flyt", navn: "Tegneserier", ikon: "💬", om: "Les snakkeboblene i riktig rekkefølge, og forstå hva de mener.", faa: 8, antall: 6,
  forklar: () => [
    { t: "I en **tegneserie** står det folk sier, i **snakkebobler**. Spissen peker på den som snakker.", f: snakk([["🐸", "Det er jeg som sier dette!"]]) },
    { t: "Les ovenfra og ned, og fra venstre mot høyre. Først den ene, så svaret.", f: snakk([["1️⃣", "Hei! Hvordan går det?"], ["2️⃣", "Bra! Og med deg?"]]) },
    { t: "Bruk ulike stemmer når du leser. En mus og en bjørn snakker ikke likt!", f: snakk([["🐭", "Piiip! Hjelp!"], ["🐻", "BRØØØL! Hva er det nå?"]]) },
    { t: "Pass på: Folk sier ikke alltid akkurat det de **mener**. Da må du se på hele samtalen.", f: snakk([["🧒", "Hunden spiste leksene."], ["👩‍🏫", "Jaså. Du har jo ikke hund."]]) }
  ],
  oppgave: (n, r) => lesT(DIAL3.map(d => ({ t: d.t, x: "Les samtalen i boblene. Begynn øverst.", f: () => snakk(d.b, { p: .35, m: 30 }), sp: d.sp })), n, r, 4, .75)
});

const DIKT3 = [
  { t: "Hatten til Peder Berg", e: "🌬️", x: "Det blåste kraftig, og Peder Berg\nmåtte slippe hatten.\nDen fløy av sted til et digert tre\nog hang der hele natten.\n\nNå bor det to små fugler der,\nog egg har de fått, åtte.\nSå Peder går med kjele på.\nHan syntes at han måtte.", sp: [V("Hvordan mistet Peder hatten?", "Vinden tok den", "En fugl stjal den|Han ga den bort", "Det blåste kraftig, og hatten fløy av sted."), V("Hva er hatten blitt til?", "Et rede for fugler", "En kjele|En båt", "To fugler bor der nå, og de har åtte egg."), V("Hva har Peder på hodet nå?", "En kjele", "Ingenting|En ny hatt", "Det står: «Så Peder går med kjele på.»"), V("Hvilket ord rimer på **åtte** i diktet?", "måtte", "natten|hatten", "Åtte og måtte slutter likt.")] },
  { t: "Sauen som ikke fikk sove", e: "🐑", x: "En sau lå våken klokka to\nog fikk så visst ikke ro.\nDa telte den barn som hoppet i kø\nover et gjerde. Bø! Bø! Bø!\n\nVed nittini sov sauen godt\nog drømte om et grønnkålslott.\nMen barna, de var trøtte, de,\nog sovnet under et tre.", sp: [V("Hva teller sauen?", "Barn", "Sauer|Stjerner", "Det står: «Da telte den barn som hoppet i kø.»"), V("Hvorfor teller den?", "For å få sove", "Fordi den er lærer|For å vinne en konkurranse", "Den lå våken midt på natta. Mange teller når de ikke får sove."), { type: "tall", sp: "Hvilket tall var sauen kommet til da den sovnet?", svar: 99, hint: "Les den første linja i det andre verset.", losning: "«Ved nittini sov sauen godt.» Nittini er 99." }, V("Hva er **snudd på hodet** i dette diktet?", "Det er barn som pleier å telle sauer", "Sauer pleier å bo i slott|Barn pleier å spise grønnkål", "Når vi ikke får sove, sier vi at vi skal telle sauer. Her teller sauen oss!", "Hva sier folk at du skal telle når du ikke får sove?")] },
  { t: "I lomma mi", e: "👖", x: "I lomma mi har jeg en snor,\nen stein så rund som vår egen jord,\nen gammel knapp og en tyggisbit\nog Bille Bille. Han flyttet hit.\n\nMor skulle vaske buksa mi.\nHun åpnet lomma. Da hoppet han fri\nog ropte: «Hallo! Kan du lukke igjen?\nJeg fryser på alle beina, min venn!»", sp: [V("Hvem er Bille Bille?", "En bille", "En bror|En knapp", "Bille Bille er et dyr som bor i lomma og har mange bein."), V("Hva skulle mor gjøre?", "Vaske buksa", "Sy i en knapp|Lete etter tyggis", "Det står: «Mor skulle vaske buksa mi.»"), V("Hva sammenlignes steinen med?", "Jorda", "Et eple|En knapp", "Steinen er «så rund som vår egen jord»."), FL("Hva er det i lomma?", "Snor|Stein|Tyggis", "Nøkkel|Mynt", "Det er snor, stein, knapp, tyggis og en bille der."), V("Hvorfor ville billen at mor skulle lukke lomma?", "Den frøs", "Den var redd for vann|Den ville sove", "Billen ropte: «Jeg fryser på alle beina!»")] },
  { t: "Høst", e: "🍂", x: "Treet har kledd av seg kjolen sin.\nDen ligger på bakken som teppe.\nVinden banker og vil slippe inn,\nog eplet har rød liten leppe.\n\nMørket kommer og setter seg ned\nfør middagen er på bordet.\nMen suppa er varm, og vi har nok ved,\nog bestefar har alltid ordet.", sp: [V("Hva er **kjolen** til treet?", "Bladene", "Barken|Snøen", "Om høsten mister treet bladene. Det ser ut som om det kler av seg.", "Hva faller av treet om høsten?"), V("Når blir det mørkt?", "Før middag", "Midt på natta|Aldri", "Mørket kommer «før middagen er på bordet»."), V("Hvordan er det inne?", "Varmt og koselig", "Kaldt og tomt|Skummelt", "Suppa er varm, det er nok ved, og bestefar forteller."), V("Hva betyr det at bestefar «alltid har ordet»?", "Han prater mye", "Han kan et hemmelig ord|Han leser i ei ordbok", "Å ha ordet betyr at det er du som snakker.")] },
  { t: "Dråpen som ikke ville", e: "💧", x: "En dråpe på en sky sa: «Nei!\nI dag så hopper ikke jeg!\nJeg hoppet i går, og jeg ble så våt.\nNå vil jeg heller seile båt.»\n\nMen skyen nøs et kjempenys,\nog dråpen fikk et voldsomt gys.\nDen falt og falt og landet, plopp,\nmidt i min varme kakaokopp!", sp: [V("Hvorfor ville ikke dråpen hoppe?", "Den ble så våt sist", "Den var for ung|Den var redd for båter", "Den sa: «Jeg hoppet i går, og jeg ble så våt.»"), V("Hvorfor falt dråpen likevel?", "Skyen nøs", "Sola skinte|Den snublet i en fugl", "Det står: «Men skyen nøs et kjempenys.»"), V("Hvor landet den?", "I en kopp", "I sjøen|I en båt", "Den landet «midt i min varme kakaokopp»."), V("Hva er morsomt med at dråpen ikke vil bli våt?", "Den er jo laget av vann", "Den har paraply|Den liker kakao", "En vanndråpe er vått vann hele tida!", "Hva er en dråpe laget av?")] },
  { t: "Min bror er en drage", e: "🐲", x: "Min bror er en drage når klokka er sju.\nHan freser og brøler: «Gå bort! Ikke du!»\nHan spruter med røyk, og han spyr litt med ild\nhver gang noen sier: «Stå opp, er du snill!»\n\nMen gi ham litt frokost, med ost og med te,\nså krymper han sakte. Det er rart å se.\nOg plutselig sitter han der på en stol:\nen helt vanlig bror, like blid som ei sol.", sp: [V("Når er broren en drage?", "Tidlig om morgenen", "Etter middag|Midt på natta", "Klokka er sju, og han skal stå opp."), V("Er broren en ekte drage?", "Nei, han er bare sur når han må stå opp", "Ja, han har vinger|Ja, men bare om vinteren", "Diktet overdriver for å vise hvor sur han er.", "Hvordan er mange når de blir vekket?"), V("Hva hjelper?", "Å gi ham frokost", "Å rope tilbake|Å sprute vann på ham", "Når han får ost og te, krymper dragen."), V("Hva betyr **blid som ei sol**?", "Veldig glad", "Veldig varm|Helt gul", "Vi sier det om noen som smiler og er i godt humør.")] },
  { t: "Stjerneskudd", e: "🌠", x: "Jeg så et lys på himmelen.\nDet falt så fort, så stille.\nJeg rakk å ønske meg en hund,\nen katt og en krokodille.\n\nDa la det seg en varm, god arm\nom skuldrene mine to.\n«Hva ønsket du?» sa farfar lavt.\nJeg hvisket det, og han lo.\n\nDet kom visst ingen krokodille\nden kvelden, ikke én.\nMen vi satt tett, og stjernene\nsto over hver en gren.", sp: [V("Hva var det som falt?", "Et stjerneskudd", "Et fly|En lampe", "Tittelen er «Stjerneskudd», og lyset falt på himmelen."), FL("Hva ønsket barnet seg?", "En hund|En katt|En krokodille", "En sykkel|En bror", "Alt står i det første verset."), V("Hvem la armen rundt barnet?", "Farfar", "Mamma|En venn", "Det var farfar som spurte: «Hva ønsket du?»"), V("Hvilken stemning er det i det siste verset?", "Rolig og god", "Skummel|Sint", "De sitter tett sammen under stjernene. Da gjør det ikke noe at krokodillen ikke kom.", "Hvordan tror du barnet har det der under stjernene?")] },
  { t: "Verdens minste elefant", e: "🐘", x: "I sukkerskåla bor det en\nså bitte liten elefant.\nHan svømmer i en dråpe te\nog hviler på en tekoppkant.\n\nHan drømmer om å være svær\nog trampe så det dundrer.\nMen når han tramper alt han kan,\ner det bare en maur som undrer:\n\n«Var det en lyd? Et lite pip?»\nDa roper elefanten: «JA!\nDET ER MEG!» Og mauren svarer: «Å!\nSå stor du er! Så bra!»", sp: [V("Hvor bor elefanten?", "I sukkerskåla", "I tekoppen|I maurtua", "Det står: «I sukkerskåla bor det en så bitte liten elefant.»"), V("Hva drømmer han om?", "Å være stor", "Å være maur|Å få mer sukker", "Det står: «Han drømmer om å være svær.»"), V("Hvem hører at han tramper?", "En maur", "Et menneske|Ingen", "Det er bare mauren som undrer på lyden."), V("Hvorfor synes mauren at elefanten er stor?", "Mauren er selv veldig liten", "Mauren trenger briller|Elefanten har vokst", "Hva som er stort, kommer an på hvem som ser!", "Hvor stor er mauren selv?")] }
];
ferdighet({
  id: "l3-dikt", fag: "lesing", trinn: 3, kap: "Les med flyt", navn: "Dikt og rim", ikon: "🎵", om: "Les dikt høyt, hør på rimene, og finn ut hva de egentlig forteller.", faa: 8, antall: 8,
  forklar: () => [
    { t: "Et **dikt** er skrevet i korte linjer. Noen linjer sammen kalles et **vers**.", f: side(["En dråpe på en sky sa: «Nei!", "I dag så hopper ikke jeg!»"], { tittel: "Ett vers", m: 40 }) },
    { t: "Mange dikt har **rim**. Da slutter linjene likt: våt og båt, plopp og kopp.", f: setn(["v", ["åt", "rod"], "  –  b", ["åt", "rod"]], 40) + setn(["pl", ["opp", "bla"], "  –  k", ["opp", "bla"]], 40) },
    { t: "Et dikt sier ofte ting på en **ny måte**. «Treet har kledd av seg kjolen.» Hva er kjolen? Det er bladene!", f: kort([["👗", "kjole"], "=", ["🍂", "blader"]]) },
    { t: "Triks: Les diktet **høyt** to ganger. Første gang hører du på lyden. Andre gang tenker du på hva det betyr.", f: snakk([["🧒", "Plopp! Midt i koppen!"], ["💧", "Akkurat!"]]) }
  ],
  oppgave: (n, r) => lesT(DIKT3, n, r, 4, .75)
});

/* ---------- Finn og forstå ---------- */
const FAKTA3 = [
  { t: "Blekkspruten", e: "🐙", x: "Blekkspruten bor i havet. Noen blekkspruter har ti armer, men denne har **åtte armer** med mange sugekopper på. Med sugekoppene kan den både holde fast og smake på ting!\n\nInni kroppen har den tre hjerter, og blodet er blått. Den har ingen bein i kroppen, slik vi har. Derfor kan en stor blekksprut presse seg gjennom et hull på størrelse med en sitron.\n\nBlekkspruten er flink til å gjemme seg. Den kan skifte farge på et øyeblikk, så den ser ut som en stein. Hvis en fiende kommer for nær, spruter den ut en mørk sky av blekk. Så stikker den av mens fienden ikke ser noe. Mister den en arm, vokser det ut en ny.", sp: [{ type: "tall", sp: "Hvor mange hjerter har blekkspruten?", svar: 3, maks: 1, hint: HT, losning: "Det står: «Inni kroppen har den **tre** hjerter.»" }, V("Hvorfor kan den komme gjennom små hull?", "Den har ikke bein i kroppen", "Den har åtte armer|Den har blått blod", "Uten skjelett er kroppen myk hele veien.", "Let etter ordet «hull» i teksten."), V("Hva bruker den blekket til?", "Å gjemme seg for fiender", "Å skrive på steiner|Å fange fisk", "Fienden ser ingenting i den mørke skyen, og blekkspruten stikker av."), FL("Hva kan sugekoppene brukes til?", "Holde fast|Smake", "Høre|Lage blekk", "Det står: «Med sugekoppene kan den både holde fast og smake på ting!»"), V("Hva skjer hvis den mister en arm?", "Det vokser ut en ny", "Den dør|Den skifter farge", "Det står i den siste setningen.")] },
  { t: "Nordlyset", e: "🌌", x: "Om vinteren kan himmelen begynne å danse. Grønne bånd bølger fram og tilbake. Det er **nordlyset**!\n\nNordlyset begynner på sola. Sola sender ut bittesmå biter, som suser gjennom verdensrommet. Når de treffer lufta høyt over jorda, begynner lufta å lyse. Det skjer omtrent hundre kilometer over bakken. Det er mye høyere enn fly kan komme.\n\nNordlyset er ofte grønt, men det kan også være rødt eller lilla. Du ser det best i Nord-Norge når det er mørkt og ingen skyer. Om sommeren er det for lyst til å se det.\n\nI gamle dager trodde noen at man ikke måtte vinke til nordlyset. Da kunne det komme og ta deg!", sp: [V("Hvor begynner nordlyset?", "På sola", "På månen|I Nord-Norge", "Det står: «Nordlyset begynner på sola.»"), V("Hvilken farge har nordlyset oftest?", "Grønt", "Rødt|Hvitt", "Det står: «Nordlyset er ofte grønt.»"), V("Hvorfor ser vi ikke nordlyset om sommeren?", "Det er for lyst", "Det er for varmt|Sola er borte", "Det står: «Om sommeren er det for lyst til å se det.»"), V("Hva trodde noen i gamle dager?", "At det var farlig å vinke til nordlyset", "At nordlyset var et fly|At nordlyset ga lykke", "De trodde at nordlyset kunne komme og ta deg."), FL("Når ser du nordlyset best?", "Når det er mørkt|Når det er skyfritt", "Når det regner|Når det er lyst", "Det må være mørkt og ingen skyer.")] },
  { t: "Pinnsvinet", e: "🦔", x: "Pinnsvinet er lite og rundt og har flere tusen pigger på ryggen. Når det blir redd, ruller det seg sammen til en ball. Da er det bare pigger å se, og de fleste dyr gir opp.\n\nPinnsvinet er våkent om natta. Da går det rundt i hagen og leter etter biller, snegler og meitemark. Det ser dårlig, men har veldig god nese.\n\nOm høsten spiser pinnsvinet seg tykt. Så finner det en haug med løv og går i **dvale**. Da sover det tungt i mange måneder, og hjertet slår mye saktere enn ellers.\n\nMange tror at pinnsvin skal ha melk. Det må du ikke gi dem! De får vondt i magen. Gi heller en skål med vann.", sp: [V("Hva gjør pinnsvinet når det blir redd?", "Ruller seg sammen", "Løper fort|Biter", "Det står: «Når det blir redd, ruller det seg sammen til en ball.»"), V("Hvordan finner pinnsvinet mat i mørket?", "Det lukter seg fram", "Det ser veldig godt|Det lytter etter ekko", "Det ser dårlig, men har veldig god nese."), V("Hva betyr **dvale**?", "En lang, dyp vintersøvn", "En haug med løv|En tykk mage", "Det sover tungt i mange måneder, og hjertet slår sakte.", "Les setningen rett etter ordet dvale."), V("Hvorfor spiser det seg tykt om høsten?", "Det skal sove lenge uten å spise", "Det er redd for piggene|Det liker løv", "Når det sover i mange måneder, kan det ikke spise. Da lever det av fettet.", "Hva skal pinnsvinet gjøre om vinteren?"), V("Hva kan du gi et pinnsvin?", "Vann", "Melk|Sjokolade", "Melk gir pinnsvinet vondt i magen. Vann er best.")] },
  { t: "Skjelettet ditt", e: "🦴", x: "Uten skjelettet ville du ligget på gulvet som en våt sokk! Knoklene holder kroppen oppe og passer på det som er mykt inni deg. Hodeskallen beskytter hjernen, og ribbeina beskytter hjertet og lungene.\n\nEn baby har omtrent 300 knokler. En voksen har bare 206. Hvor blir det av resten? De forsvinner ikke. Noen av de små knoklene vokser sammen til større knokler.\n\nDen lengste knokkelen er lårbeinet. Den minste sitter inne i øret og er like liten som et riskorn.\n\nHvis du brekker armen, klarer kroppen å lage ny knokkel, så bruddet gror igjen. Gipsen holder bare armen i ro så lenge.", sp: [V("Hvilken del av skjelettet beskytter hjernen?", "Hodeskallen", "Ribbeina|Lårbeinet", "Det står: «Hodeskallen beskytter hjernen.»"), V("Hvem har flest knokler?", "En baby", "En voksen|De har like mange", "En baby har omtrent 300, og en voksen har 206."), V("Hvorfor har voksne færre knokler?", "Noen vokser sammen", "Noen faller ut|Noen brekker", "Det står: «Noen av de små knoklene vokser sammen til større knokler.»"), V("Hvor sitter den minste knokkelen?", "I øret", "I lilletåa|I nesa", "Det står: «Den minste sitter inne i øret.»"), V("Hva er det som får bruddet til å gro?", "Kroppen selv", "Gipsen|Legen", "Kroppen lager ny knokkel. Gipsen holder bare armen i ro.", "Hva gjør gipsen, og hva gjør kroppen?")] },
  { t: "Vulkaner", e: "🌋", x: "Langt under føttene dine er det så varmt at stein smelter. Den smeltede steinen heter **magma**. Noen steder finner den en vei opp gjennom jorda. Da får vi en **vulkan**.\n\nNår magmaen kommer ut, kaller vi den **lava**. Lavaen kan være over tusen grader varm. Den lyser rødt og renner nedover fjellet. Når den blir kald, blir den til hard, svart stein.\n\nIsland har mange vulkaner. Norge har én som er aktiv. Den heter Beerenberg og ligger på øya Jan Mayen, langt ute i havet. Den hadde utbrudd sist i 1985.\n\nVulkaner er farlige, men de gjør også noe bra. Jorda rundt en gammel vulkan er ofte god å dyrke mat i.", sp: [V("Hva heter smeltet stein når den er **under** jorda?", "Magma", "Lava|Beerenberg", "Under jorda heter den magma. Når den kommer ut, heter den lava."), V("Hva blir lava til når den blir kald?", "Hard, svart stein", "Vann|Rød sand", "Det står: «Når den blir kald, blir den til hard, svart stein.»"), V("Hvor er den aktive vulkanen i Norge?", "På Jan Mayen", "På Island|I Oslo", "Den heter Beerenberg og ligger på øya Jan Mayen."), V("Hva er bra med vulkaner?", "Jorda blir god å dyrke mat i", "De varmer opp havet|De lyser opp om natta", "Det står i den siste setningen."), JN("Har Norge flere aktive vulkaner enn Island?", false, "Nei. Island har mange, og Norge har én.")] },
  { t: "Honningbiene", e: "🐝", x: "I en bikube kan det bo femti tusen bier om sommeren. Alle har en jobb.\n\n**Dronninga** legger egg. Noen dager legger hun over tusen! **Arbeiderne** er hunner. De vasker, passer på de små, bygger voksrom og henter mat.\n\nNår en bie har funnet mange blomster, flyr hun hjem og danser. Dansen viser de andre hvilken vei de skal fly, og hvor langt det er. Det er som et levende kart!\n\nBiene suger en søt saft som heter nektar, og lager honning av den. En bie lager mindre enn én teskje honning i hele sitt liv. Tenk på det neste gang du har honning på brødskiva!\n\nMens biene flyr fra blomst til blomst, hjelper de også plantene med å lage frø og frukt.", sp: [V("Hva er jobben til dronninga?", "Å legge egg", "Å hente mat|Å bygge voksrom", "Det står: «**Dronninga** legger egg.»"), V("Hvorfor danser biene?", "For å vise hvor blomstene er", "For å holde varmen|For å feire", "Dansen viser hvilken vei de skal fly, og hvor langt det er."), V("Hvor mye honning lager én bie i løpet av livet?", "Mindre enn en teskje", "Et helt glass|En kopp hver dag", "Det står: «mindre enn én teskje honning i hele sitt liv»."), FL("Hva gjør arbeiderne?", "Vasker|Passer på de små|Henter mat", "Legger egg|Sover hele dagen", "Arbeiderne vasker, passer på de små, bygger og henter mat."), V("Hva lager biene honning av?", "Nektar fra blomster", "Voks|Frukt", "De suger nektar fra blomstene.")] },
  { t: "Isbjørnen", e: "🐻‍❄️", x: "Isbjørnen er det største rovdyret på land. En stor hann kan veie over fem hundre kilo, like mye som sju voksne mennesker.\n\nIsbjørnen ser hvit ut. Men under pelsen er huden **svart**! Pelsen er tett og varm, og under huden er det et tykt lag med fett. Derfor fryser den ikke, selv om det er iskaldt.\n\nIsbjørner spiser mest sel. Selen må opp til et hull i isen for å puste. Der kan isbjørnen sitte helt stille i timevis og vente.\n\nUngene blir født i et hi av snø midt på vinteren. Da veier de bare rundt en halv kilo. De blir hos mora i omtrent to år.\n\nPå Svalbard lever det isbjørner. Der må folk alltid passe godt på når de går ut av byen.", sp: [V("Hvilken farge har huden til isbjørnen?", "Svart", "Hvit|Rosa", "Pelsen ser hvit ut, men huden under er svart."), V("Hvorfor venter isbjørnen ved hullet i isen?", "Selen må opp dit for å puste", "Den vil bade|Den er tørst", "Selen må puste. Da er isbjørnen klar."), FL("Hva gjør at isbjørnen ikke fryser?", "Tett pels|Tykt fettlag", "Svarte klør|Varmt vann", "Pelsen er tett og varm, og under huden er det et tykt lag med fett."), V("Hvor lenge er ungene hos mora?", "Omtrent to år", "Noen uker|Hele livet", "Det står: «De blir hos mora i omtrent to år.»"), V("Hvorfor må folk på Svalbard passe på?", "Isbjørner kan være farlige", "Isbjørnene er sjenerte|Isen er pen", "Isbjørnen er et stort rovdyr. Det kan være farlig å møte den.", "Hva slags dyr er isbjørnen?")] },
  { t: "Fra tre til sjokolade", e: "🍫", x: "Sjokolade vokser på trær! Nesten, i hvert fall. **Kakaotreet** har store frukter som henger rett ut fra stammen. Inni hver frukt ligger det omtrent førti bønner.\n\nFørst blir bønnene lagt i en haug i flere dager. Da får de mer smak. Så blir de tørket i sola. På fabrikken blir de ristet og malt til en tykk, brun masse. Den smaker veldig bittert, så man blander i sukker og ofte melk.\n\nFor mange hundre år siden drakk folk i Mellom-Amerika kakao uten sukker. De hadde i sterk chili i stedet!\n\nI dag vokser det meste av kakaoen i Vest-Afrika. Der er det varmt og regner mye. Trærne ville aldri klart seg ute i Norge.", sp: [V("Hvor på kakaotreet henger frukten?", "Rett ut fra stammen", "Ytterst på greinene|Nede i jorda", "Det står: «store frukter som henger rett ut fra stammen»."), RK("Hva skjer med bønnene? Sett det i rekkefølge.", "De ligger i en haug|De tørkes i sola|De ristes og males|Det blandes i sukker", "Først haugen, så sola, så fabrikken. Sukkeret kommer til slutt."), V("Hvorfor blander man i sukker?", "Kakaoen er bitter", "Kakaoen er for søt|Da blir den brun", "Massen «smaker veldig bittert»."), V("Hva hadde folk i kakaoen før?", "Chili", "Sukker|Melk", "De drakk den uten sukker, men med sterk chili."), V("Hvorfor vokser ikke kakaotrær ute i Norge?", "Det er for kaldt", "Vi liker ikke sjokolade|Det er for mye sol", "De trenger varme og mye regn, slik det er i Vest-Afrika.", "Hvordan er været der trærne vokser?")] }
];
ferdighet({
  id: "l3-finn", fag: "lesing", trinn: 3, kap: "Finn og forstå", navn: "Finn svaret i faktateksten", ikon: "🔎", om: "Les om dyr, vulkaner og nordlys, og finn fram til svarene.", faa: 8, antall: 8,
  forklar: () => [
    { t: "En **faktatekst** forteller om noe som er sant. Du leser den for å lære noe.", f: side(["Pinnsvinet er våkent om natta.", "Da leter det etter biller,", "snegler og meitemark."], { tittel: "Pinnsvinet" }) },
    { t: "Hvert **avsnitt** handler gjerne om sin ting. Spør deg selv etterpå: Hva handlet dette avsnittet om?", f: F.svg(300, 130, ["utseende", "mat", "vinteren"].map((t, i) => A.inn(`<rect x="10" y="${6 + i * 42}" width="150" height="34" rx="8" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/><path d="M22 ${17 + i * 42}h120M22 ${28 + i * 42}h90" stroke="${FARGE[FREK[i]]}" stroke-width="4" stroke-linecap="round"/>` + F.tx(175, 30 + i * 42, t, { s: 20, a: "start", f: FREK[i] }), .2 + i * .5)).join("")) },
    { t: "Får du et spørsmål, finner du det viktigste ordet i det. **Hva spiser pinnsvinet?** Da leter du etter mat i teksten.", f: side(["Pinnsvinet er våkent om natta.", ["Da leter det etter biller,"], ["snegler og meitemark."]], { d: 1 }) },
    { t: "Skum over teksten med øynene, som en ugle på jakt. Du trenger ikke lese **alt** en gang til.", f: em("🦉") },
    { t: "Pass på! Svaret skal stå i **teksten**. Det holder ikke at du tror det.", f: snakk([["🧒", "Pinnsvin elsker melk!"], ["🦔", "Au, magen! Les en gang til."]]) }
  ],
  oppgave: (n, r) => lesT(FAKTA3, n, r, 4, .75)
});

const FORT3 = [
  { t: "Trollet som mistet stemmen", e: "🧌", x: "Trollet Brumle hadde den kraftigste stemmen i hele Storfjellet. Når han ropte «god morgen», raste det steiner ned i dalen.\n\nEn dag var stemmen borte. Brumle åpnet munnen, men det kom bare et lite pip. Nå ble det stille i fjellet. Og da skjedde det noe rart. Et ekorn kom fram. Så en rev. Så to barn med hver sin ryggsekk.\n\n«Er det du som bor her?» spurte barna. «Vi har aldri turt å komme opp før. Det bråket så fælt.»\n\nBrumle ville svare, men kunne ikke. I stedet lagde han te til alle sammen.\n\nEtter en uke kom stemmen tilbake. Nå bruker Brumle den bare på lørdager. Resten av uken hvisker han. Han vil jo gjerne høre når noen banker på.", sp: [V("Hva skjedde når trollet ropte før?", "Det raste steiner", "Det ble stille|Dyrene kom fram", "Det står: «... raste det steiner ned i dalen.»"), V("Hvorfor kom barna først nå?", "De hadde vært redde for bråket", "De hadde vært syke|De fant ikke veien", "De sier: «Vi har aldri turt å komme opp før. Det bråket så fælt.»"), RK("Hvem kom fram først?", "Et ekorn|En rev|To barn", "Det står i det andre avsnittet."), V("Hvorfor hvisker Brumle nå?", "Han vil ha besøk", "Han har vondt i halsen|Han har mistet stemmen", "Han har lært at det er hyggelig med besøk, og han vil høre når noen banker på.", "Les de to siste setningene."), V("Hva har trollet lært?", "Er du litt stille, tør andre å komme nærmere", "Te er sunt|Man må rope høyere", "Da det ble stille, fikk han venner.", "Hva forandret seg da stemmen ble borte?")] },
  { t: "Nattbussen", e: "🚌", x: "Klokka tolv om natta stoppet det en blå buss utenfor vinduet til Aisha. Den svevde i lufta. Sjåføren var en ugle med skyggelue.\n\n«Siste avgang til Månen», sa ugla. «Har du billett?»\n\nAisha lette i lommene på pysjen. Hun fant bare en halvspist kjeks.\n\n«Perfekt», sa ugla. «Kjeks er den vanligste billetten.»\n\nBussen fór av sted mellom stjernene. På Månen fikk Aisha hoppe så høyt hun ville. Hun hoppet over tre kratere på én gang. Men så begynte hun å gjespe.\n\nDa Aisha våknet, lå hun i sin egen seng. «For en drøm!» tenkte hun. Så satte hun føttene på gulvet. Det knaste. Tøflene var fulle av grå, fin sand.", sp: [V("Hvem kjørte bussen?", "En ugle", "Aisha|En astronaut", "Det står: «Sjåføren var en ugle med skyggelue.»"), V("Hva brukte Aisha som billett?", "En kjeks", "Penger|En tøffel", "Ugla sier: «Kjeks er den vanligste billetten.»"), V("Hva gjorde Aisha på Månen?", "Hun hoppet høyt", "Hun sov|Hun samlet stein", "Hun hoppet over tre kratere på én gang."), V("Hvor kom sanden i tøflene fra?", "Månen", "Stranda|Sandkassa", "Det er forfatterens lille hint om at turen kanskje var ekte likevel!", "Hvor hadde Aisha vært?"), V("Hva trodde Aisha da hun våknet?", "At det var en drøm", "At hun var syk|At hun var på Månen", "Hun tenkte: «For en drøm!»")] },
  { t: "Verdens dårligste pirat", e: "🏴‍☠️", x: "Kaptein Rødskjegg var redd for vann. Det er litt upraktisk når man er pirat. Han ble sjøsyk, han kunne ikke svømme, og han syntes papegøyer var skumle.\n\n«Kaptein, vi ser et skip!» ropte mannskapet. «Skal vi angripe?»\n\n«Kan vi ikke heller invitere dem på kaffe?» sa Rødskjegg.\n\nDe andre piratene stirret på ham. Men de var sultne, så de sa ja. Rødskjegg bakte kanelboller, for det var han virkelig god til. Snart satt femti sjøfolk fra to skip og spiste så smulene fløy.\n\n«Dette er bedre enn gull», sa den ene.\n\nNå har Rødskjegg solgt skipet. Han har åpnet bakeri ved havna. Over døra henger et svart flagg med en hodeskalle. Hodeskallen har kokkelue.", sp: [FL("Hva likte ikke Rødskjegg?", "Vann|Papegøyer", "Kanelboller|Kaffe", "Han var redd for vann, og han syntes papegøyer var skumle."), V("Hva var han god til?", "Å bake", "Å svømme|Å seile", "Det står: «Rødskjegg bakte kanelboller, for det var han virkelig god til.»"), V("Hva ville han gjøre i stedet for å angripe?", "Be de andre på kaffe", "Rømme|Gjemme seg", "Han sa: «Kan vi ikke heller invitere dem på kaffe?»"), V("Hva slags flagg har bakeriet?", "En hodeskalle med kokkelue", "En bolle med øyne|En papegøye", "Det står i de to siste setningene."), V("Hva passer best om Rødskjegg?", "Han fant ut hva han var god til", "Han ble en modig pirat|Han ble rik på gull", "Han var en dårlig pirat, men en god baker.", "Hvordan hadde han det før, og hvordan har han det nå?")] },
  { t: "Telt i hagen", e: "⛺", x: "«I natt sover vi ute», sa Mathias. «Helt alene!»\n\nLillebror Elias nikket. De satte opp teltet midt på plenen. De hadde lommelykt, saft og ni brødskiver.\n\nKlokka ni var det fortsatt lyst. Klokka ti spiste de den siste brødskiva. Klokka elleve hørte de noe. Snøft. Snøft, snøft.\n\n«En bjørn», hvisket Elias.\n\n«Det er ikke bjørner i hagen», sa Mathias. Men han dro soveposen opp til nesa.\n\nTeltduken bulte innover. Noe stort og mørkt sto rett utenfor. Glidelåsen gikk sakte opp ...\n\n«Hei», sa pappa. «Jeg får ikke sove. Er det plass til én til?» Han hadde med pute og en pose boller.\n\n«Ja!» ropte begge to. Kanskje litt for fort.", sp: [V("Hvor satte de opp teltet?", "I hagen", "I skogen|På fjellet", "Tittelen sier det, og teltet står «midt på plenen»."), V("Hvem var det som snøftet?", "Pappa", "En bjørn|En hund", "Det var pappa som sto utenfor teltet."), V("Hvordan ser vi at også Mathias var redd?", "Han dro soveposen opp til nesa", "Han lo høyt|Han spiste ei brødskive", "Han later som han er tøff, men gjemmer seg i soveposen.", "Hva gjør Mathias etter at han har sagt at det ikke er bjørner der?"), V("Hvorfor svarte guttene så fort ja?", "De var glade for å få selskap", "De var sultne på middag|De ville hjem", "De hadde vært redde, og da er det godt at pappa kommer.", "Hvordan hadde de det rett før pappa kom?"), V("Hva er «litt for fort» et hint om?", "At de prøver å skjule at de var redde", "At de har dårlig tid|At pappa løp", "De ville være tøffe og sove «helt alene».", "Hva sa Mathias helt i starten?")] },
  { t: "Kongen som aldri sov", e: "👑", x: "Kong Karl var så travel at han hadde sluttet å sove. «Søvn er bortkastet tid», sa han. I stedet jobbet han hele natta.\n\nDen første uka gikk det fint. Den andre uka tok han på seg krona opp ned. Den tredje uka ga han hesten sin en medalje og hoppet opp på ministeren.\n\n«Majestet», sa den lille kokkejenta Liv, «kan jeg få lese noe for Dem? Det er en viktig rapport om sauer.»\n\nKongen satte seg. Liv leste med rolig stemme: «Den første sauen gikk over broen. Så gikk den andre sauen over broen. Så den tredje ...»\n\nVed sau nummer tolv snorket kongen. Han sov i fire dager. Da han våknet, lagde han en ny lov: Ingen i hele landet får jobbe etter leggetid. Ikke engang konger.", sp: [V("Hvorfor sluttet kongen å sove?", "Han syntes det var bortkastet tid", "Han var redd for mørket|Senga var hard", "Kongen sa: «Søvn er bortkastet tid.»"), V("Hva gikk galt den tredje uka?", "Han blandet hesten og ministeren", "Han mistet krona|Han ble sint på kokken", "Hesten fikk medaljen, og ministeren ble hoppet opp på. Han var altfor trøtt!", "Hvem skulle fått medaljen? Hvem pleier man å ri på?"), V("Var rapporten egentlig viktig?", "Nei, den skulle få kongen til å sovne", "Ja, sauene var borte|Ja, broen var ødelagt", "Liv lurte ham til å telle sauer!", "Hva gjør folk når de ikke får sove?"), V("Hva sier den nye loven?", "Ingen får jobbe etter leggetid", "Alle må telle sauer|Hester får medalje", "Det står i de siste setningene."), V("Hvilket ord passer best om Liv?", "Lur", "Lat|Sint", "Hun fant en klok måte å hjelpe kongen på.")] },
  { t: "Matpakketyven", e: "🥪", x: "Tre dager på rad manglet det en matpakke i klasse 3B. På mandag var det Emmas. På tirsdag var det Alis. På onsdag var det lærerens.\n\n«Vi må ha en plan», sa Emma. Hun smurte en brødskive med ekstra mye makrell i tomat og la den på hylla. Så strødde de mel på gulvet.\n\nEtter friminuttet var brødskiva borte. Men i melet var det spor. Små, runde poter gikk fra hylla, under vasken og bort til skapet med regntøy.\n\nAli åpnet skapet forsiktig. Der lå vaktmesterens katt på en haug med votter. Hun hadde tomat på nesa. Og inntil magen hennes lå det fire bittesmå kattunger.\n\n«Hun spiste jo for fem», hvisket Emma.", sp: [V("Hvem mistet matpakka si på tirsdag?", "Ali", "Emma|Læreren", "Det står: «På tirsdag var det Alis.»"), V("Hva brukte de melet til?", "Å se spor etter tyven", "Å bake brød|Å lokke en mus", "I melet på gulvet ble det spor etter poter.", "Hva så de i melet etterpå?"), V("Hvem var tyven?", "En katt", "Vaktmesteren|En rev", "Vaktmesterens katt lå i skapet med tomat på nesa."), V("Hva mente Emma med at katten «spiste for fem»?", "Hun trengte mat for å gi melk til ungene", "Hun var fem år|Hun hadde stjålet fem matpakker", "Katten og fire kattunger er fem. Mora må spise godt for å lage melk.", "Hvor mange lå det i skapet?"), { type: "tall", sp: "Hvor mange kattunger var det?", svar: 4, maks: 1, hint: HT, losning: "Det står: «fire bittesmå kattunger»." }] },
  { t: "Farmors gamle sko", e: "👞", x: "På loftet fant Ingrid et par brune sko. De var slitte og altfor store. «Hvem sine er disse?» spurte hun.\n\nFarmor ble stille en stund. «Det er skoene jeg gikk til Norge i», sa hun. «Jeg var åtte år, akkurat som du er nå. Det var krig der vi bodde. Skoene tilhørte broren min. Jeg stappet avispapir i tærne så de skulle passe.»\n\nIngrid stakk hånda ned i den ene skoen. Papiret var der ennå, hardt og gult.\n\n«Var du redd?» spurte hun.\n\n«Ja», sa farmor. «Men broren min sang hele veien. Så hørte vi ikke hvor stille det var.»\n\nDen kvelden tok Ingrid på seg skoene og gikk rundt bordet. Farmor nynnet. Det var en sang Ingrid aldri hadde hørt før.", sp: [V("Hvor gammel var farmor da hun kom til Norge?", "Åtte år", "Fire år|Atten år", "Hun sier: «Jeg var åtte år, akkurat som du er nå.»"), V("Hvorfor måtte familien reise?", "Det var krig", "De ville på ferie|De trengte nye sko", "Farmor sier: «Det var krig der vi bodde.»"), V("Hvorfor var det papir i skoene?", "De var for store", "De var våte|Det var et hemmelig brev", "Skoene var brorens, så farmor stappet papir i tærne for at de skulle passe."), V("Hvorfor sang broren hele veien?", "For at de skulle være mindre redde", "Fordi han øvde til en konsert|For å vekke folk", "Sangen gjorde at de ikke hørte den skumle stillheten.", "Hva sier farmor om stillheten?"), V("Hvilken sang nynnet nok farmor på?", "Den broren hennes sang", "En sang fra radioen|En bursdagssang", "Det står ikke rett ut, men hun tenkte på turen og broren.", "Hva hadde de to snakket om den dagen?")] },
  { t: "Oppfinneren i 3A", e: "⚙️", x: "Jonas elsket å finne opp ting. På mandag lagde han en maskin som skulle smøre brødskiver. Den smurte syltetøy på taket. På tirsdag lagde han en paraply til hunden. Hunden spiste den.\n\n«Kanskje du skal gi deg?» sa storesøster.\n\n«Nei», sa Jonas. «Nå vet jeg to måter det **ikke** virker på.»\n\nPå onsdag regnet det inn i klasserommet. Vannet dryppet rett ned på pulten til læreren. Jonas hentet en tom flaske, en slange og litt teip. Ti minutter senere rant vannet fra taket, gjennom slangen og rett ut i blomsterpottene.\n\n«Jonas!» sa læreren. «Dette virker jo!»\n\nJonas ble rød i ansiktet. «Ja», sa han forundret. «Det gjorde visst det.»", sp: [V("Hva gikk galt med den første maskinen?", "Den smurte syltetøy på taket", "Den spiste brødet|Den ble for varm", "Det står i det første avsnittet."), V("Hva mener Jonas med «nå vet jeg to måter det ikke virker på»?", "At man lærer av å mislykkes", "At han vil gi opp|At hunden er dum", "Han ser på feilene som noe nyttig, og fortsetter å prøve.", "Er Jonas lei seg over at det gikk galt?"), V("Hvor havnet regnvannet til slutt?", "I blomsterpottene", "På pulten|I en bøtte", "Vannet rant gjennom slangen og ut i blomsterpottene."), FL("Hva brukte han på onsdag?", "Flaske|Slange|Teip", "Paraply|Syltetøy", "Det står: «en tom flaske, en slange og litt teip»."), V("Hvordan følte Jonas seg til slutt?", "Overrasket og litt sjenert", "Sint|Skuffet", "Han ble rød i ansiktet og svarte forundret.")] }
];
ferdighet({
  id: "l3-fortelling", fag: "lesing", trinn: 3, kap: "Finn og forstå", navn: "Fortellinger", ikon: "📖", om: "Les om troll, pirater og en hemmelig matpakketyv.", faa: 8, antall: 8, lang: true,
  forklar: () => [
    { t: "En fortelling har en **start**, en **midte** og en **slutt**. I midten er det ofte noe som går galt!", f: F.svg(330, 100, A.tegn(`<path d="M10 80h70L165 16l85 64h70" fill="none" stroke="${FARGE.rod}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, .2, 1.8) + A.inn(F.tx(42, 70, "start", { s: 17 }), .4) + A.inn(F.tx(165, 74, "noe skjer!", { s: 17 }), 1.1) + A.inn(F.tx(290, 70, "slutt", { s: 17 }), 1.8)) },
    { t: "Lag **film i hodet** mens du leser. Hvordan ser det ut? Hvilke lyder hører du?", f: kort([["📖"], "→", ["🧠"], "→", ["🎬"]]) },
    { t: "Stopp av og til og spør: Hva tror jeg skjer **nå**? Det er lov å ta feil!", f: snakk([["🧒", "Er det en bjørn?"], ["👨", "Nei, det er bare meg!"]]) },
    { t: "Se på hva folk **gjør**, ikke bare hva de sier. «Det er ikke bjørner her», sier Mathias, og drar soveposen opp til nesa.", f: side(["«Det er ikke bjørner her», sa han.", ["Men han dro soveposen opp til nesa."]], { d: 1 }) },
    { t: "Husker du ikke et svar? Gå **tilbake** i teksten. Gode lesere gjør det hele tida.", f: em("🔙") }
  ],
  oppgave: (n, r) => lesT(FORT3, n, r, 4, .75)
});

const MELLOM3 = linjer(`Lise ristet snøen av lua og blåste på fingrene sine.|Hvilken årstid er det?|Vinter|Sommer|Vår
Alle hadde små, spisse hatter på. Elise blåste ut åtte lys på én gang.|Hva feirer de?|Bursdag|Jul|17. mai
Magen til Ola rumlet så høyt at læreren så opp.|Hvordan har Ola det?|Han er sulten|Han er sint|Han fryser
Da Amir kom opp av vannet, hadde han tang i håret og sand mellom tærne.|Hvor er Amir?|På stranda|I badekaret|På kino
Kasper gikk rundt huset med båndet i hånda og ropte: «Tassen! Tassen!»|Hva leter Kasper etter?|Hunden sin|Skoene sine|Broren sin
«Gap opp», sa damen i den hvite frakken. «Oi, her var det fint og rent!»|Hvem er damen?|En tannlege|En lærer|En baker
Det var mørkt i salen. Det store lerretet lyste opp, og det luktet popkorn.|Hvor er de?|På kino|På skolen|På fjellet
Henrik gjespet så det knakk i kjeven, og klappet på puta.|Hva skal Henrik?|Sove|Spise|Bade
Bilen satte på blålys og sirene. Alle andre kjørte til side.|Hva slags bil er det?|En ambulanse|En isbil|En søppelbil
Bladene på treet var røde og gule. Mina trampet i en stor haug av dem.|Hvilken årstid er det?|Høst|Vinter|Sommer
Toget var borte da Erik kom løpende inn på stasjonen. Han så på klokka og sukket.|Hva har skjedd?|Erik kom for sent|Toget er ødelagt|Erik har mistet klokka
Far snudde fiskepinnene og så på klokka. «Nå kommer de snart», mumlet han.|Hva gjør far?|Lager middag|Fisker|Vasker opp
Katten satt under bordet og slikket seg om munnen. Fatet med fisk var tomt.|Hvem har nok spist fisken?|Katten|Bestemor|Ingen
Bilen hadde stått ute. Om morgenen måtte mamma skrape vinduene før hun kunne kjøre.|Hvordan hadde natta vært?|Kald|Varm|Kort
Vaskebøtta sto midt på stuegulvet. Dråpe etter dråpe falt ned i den fra taket.|Hva er galt?|Taket lekker|Bøtta er sprukket|Noen vasker gulvet
Selma så på røntgenbildet. «Da blir det gips på deg i fem uker», sa hun.|Hva jobber Selma som?|Lege|Frisør|Politi
Isbilen spilte sangen sin. Jon løp inn og ristet sparegrisen.|Hvorfor løp han inn?|Han trengte penger til is|Han ville spille musikk|Han var redd for isbilen
Pappa lette i alle lommene mens han sto på trappa. Til slutt ringte han på sin egen dør.|Hva hadde pappa mistet?|Nøkkelen|Telefonen|Skoene
Kofferten gikk ikke igjen. Lukas satte seg oppå den.|Hva er galt med kofferten?|Den er for full|Den er tom|Den er våt
Noor gjemte tegningen bak ryggen. «Ikke se, mamma! Det er først i morgen.»|Hvorfor gjemmer Noor tegningen?|Den er en gave|Den er stygg|Den er stjålet
Elin tok av seg skoene og listet seg opp trappa. Klokka var over elleve om kvelden.|Hvorfor lister hun seg?|Hun vil ikke vekke noen|Hun har vondt i føttene|Trappa er glatt
Erle pakket kofferten for tredje gang. «Bare to netter til!» sang hun.|Hva gleder Erle seg til?|En reise|En prøve|Middagen
Alle reiste seg og klappet. Mariam bukket så dypt at fiolinen nesten falt.|Hva har Mariam nettopp gjort?|Spilt konsert|Vunnet et løp|Laget mat
Stolen til Ahmed var tom i dag også. «Vi skriver God bedring på kortet», sa læreren.|Hvorfor er Ahmed borte?|Han er syk|Han har flyttet|Han er på ferie
Sirin la øret mot døra og holdt pusten.|Hva gjør Sirin?|Hun tyvlytter|Hun sover|Hun banker på
«Nei da, jeg er ikke redd», sa Jakob. Men han holdt pappa hardt i hånda.|Hvordan har Jakob det egentlig?|Han er redd|Han er sint|Han kjeder seg
«Du kan godt få den siste kakebiten», sa Filip. Han så lenge etter den.|Hva hadde Filip egentlig lyst til?|Å spise den selv|Å kaste den|Å gå hjem
«Så ... fargerik den er», sa Iben om genseren fra bestemor. Hun smilte litt stivt.|Hva synes Iben egentlig?|At genseren er litt stygg|At genseren er nydelig|At genseren er dyr
Oda smilte ikke da Vetle vant. «Jeg lot deg vinne», sa hun og gikk.|Hva føler Oda?|Hun er skuffet|Hun er stolt av Vetle|Hun er trøtt
Da læreren sa at prøven var flyttet, jublet Adam så høyt at blyanten falt på gulvet.|Hva har nok Adam glemt?|Å øve til prøven|Å spise frokost|Å spisse blyanten
Mor så på de små, våte sporene som gikk fra badet til kjøleskapet. «Theo!» ropte hun.|Hva har Theo nok gjort?|Gått rett fra badet for å finne mat|Vasket gulvet|Glemt å lukke vinduet
Etter besøket hos frisøren hadde Sander lue på hele uka, enda det var midt på sommeren.|Hva synes Sander om håret?|Han er ikke fornøyd|Han er veldig fornøyd|Han bryr seg ikke`);
ferdighet({
  id: "l3-mellom", fag: "lesing", trinn: 3, kap: "Finn og forstå", navn: "Les mellom linjene", ikon: "🕵️", om: "Det viktigste står ikke alltid rett ut. Bruk sporene i teksten!",
  forklar: () => [
    { t: "Forfattere forteller ikke alt. De legger ut **spor**, og så må du tenke selv.", f: side(["Lise ristet snøen av lua", "og blåste på fingrene sine."]) },
    { t: "Hvilken årstid er det? Det står ikke! Men se på sporene: **snøen**, **lua**, kalde **fingre**.", f: kort([["❄️", "snø"], "+", ["🧤", "kalde fingre"], "→", ["⛄", [["vinter!", "rod"]]]], { s: 20 }) },
    { t: "Slik gjør du: **Det som står** + **det du vet fra før** = svaret.", f: kort([["📖", "står der"], "+", ["🧠", "vet jeg"], "→", ["💡", [["aha!", "rod"]]]], { s: 21 }) },
    { t: "Pass på: Du må kunne peke på et spor. Ikke bare gjett vilt!", f: snakk([["🧒", "Lise er på Mars!"], ["🕵️", "Hvor er sporet?"], ["🧒", "Øh ..."]]) }
  ],
  oppgave(n, r) {
    const [t, q, s, a, b] = r.av(vindu(MELLOM3, n, .5)); return { type: "valg", sp: q, fig: storT(t, 21), svar: s, feil: [a, b], hint: "Hvilke spor finner du? Hva vet du fra før?", losning: `**${s}** passer til sporene i teksten. Det står ikke rett ut, men du kan tenke deg til det.` };
  }
});

/* ---------- Ordlageret ---------- */
const ORDF3 = linjer(`Suppa var **glovarm**. Eva måtte blåse på hver eneste skje.|veldig varm|veldig salt|litt kald
Etter den lange fjellturen var Omar **utmattet**. Han sovnet på dørmatta.|veldig sliten|veldig sulten|veldig glad
Huset var **forlatt**. Ingen hadde bodd der på mange år.|tomt for folk|nymalt|fullt av folk
Valpen var så **leken** at den jaget sin egen hale hele dagen.|glad i å leke|trøtt|sint
Far ble **rasende** da noen hadde tegnet på bilen hans.|veldig sint|veldig stolt|veldig trøtt
Stien var så **smal** at vi måtte gå én og én.|ikke bred|veldig lang|full av snø
Bussen var **overfylt**. Mange måtte stå hele veien.|altfor full|helt tom|veldig rask
Ugla er **nattaktiv**. Den jakter når vi sover.|våken om natta|redd for mørket|glad i sola
Det var **stummende mørkt** i grotta. Vi så ikke hendene våre en gang.|helt mørkt|litt mørkt|ganske lyst
Anna **nølte** litt før hun hoppet fra stupebrettet.|ventet fordi hun var usikker|løp så fort hun kunne|lo høyt
Kista var så **solid** at den tålte å falle ned hele trappa.|sterk|gammel|liten
Det var **umulig** å løfte steinen. Selv ti voksne klarte det ikke.|noe som ikke går an|noe som er lett|noe som er forbudt
Kjeksen hadde **smuldret**. Det var bare smått igjen i posen.|gått i mange små biter|blitt myk|blitt grønn
Trollmannen **forvandlet** frosken til en prins.|gjorde den om|kjøpte den|jaget den bort
Vi **nærmet oss** byen. Nå kunne vi se lysene.|kom tettere på|reiste bort fra|gikk oss bort i
Hunden **adlyder** Karim. Når han sier «sitt», setter den seg.|gjør som han sier|er redd for ham|leker med ham
Vi må **spare på** vannet, for det er bare én flaske igjen.|bruke lite av|drikke opp|helle ut
Fjellveggen er **stupbratt**, så klatrerne må bruke tau.|går nesten rett opp|er helt flat|er veldig lav
Etter regnet var elva **stri**. En stor stokk suste forbi.|full av sterk strøm|helt stille|full av fisk
Broren min er så **kresen** at han bare vil spise pasta uten noe på.|liker svært få ting|er alltid sulten|er flink til å lage mat
Kampen endte **uavgjort**, to–to.|med like mange mål|uten noen mål|med en vinner
Klokka mi er ikke **nøyaktig**. Den går ti minutter for fort.|helt riktig|dyr|ny
Høna **ruget** på eggene i tre uker, så kyllingene ikke skulle fryse.|lå på eggene og varmet dem|spiste eggene|gjemte eggene
«Jeg tok bare én kake», **påsto** Linus. Men han hadde smuler i hele ansiktet.|sa at det var sant|spurte|sang
Linda **lot som** hun sov, men hun kikket gjennom øyevippene.|prøvde å lure noen til å tro det|sov veldig tungt|hadde nettopp våknet
Sofie er **beskjeden**. Hun skryter aldri, selv om hun er best i klassen.|snakker ikke stort om seg selv|er sint på alle|er dårlig på skolen
Kong Ole var **gjerrig**. Han ga aldri bort så mye som en rosin.|ville ikke dele med andre|var veldig snill|var allergisk mot rosiner
Katten er **smidig**. Den kan smette gjennom et lite hull og lander alltid på beina.|myk og rask i bevegelsene|stor og tung|sint og farlig
Slottet lå **øde** til, langt fra folk og veier.|der ingen andre bor|midt i byen|rett ved skolen
Været **slo om**. Først var det sol, og så haglet det.|forandret seg|ble bedre|sto stille
Skatten var **verdiløs**. Kista var full av gamle knapper.|ikke verdt noe|veldig dyr|veldig tung
Dronningen var **barmhjertig** og lot den sultne tyven gå fri.|snill mot en som hadde det vondt|streng mot alle|veldig rik
Det er et **mysterium** hvem som spiste brunosten. Ingen aner noe!|noe ingen forstår|en lang bok|en slags ost
Fuglene **trekker** til varme land om høsten og kommer tilbake om våren.|reiser langt av gårde|drar noe tungt|gjemmer seg`);
ferdighet({
  id: "l3-ord", fag: "lesing", trinn: 3, kap: "Ordlageret", navn: "Hva betyr ordet?", ikon: "💎", om: "Finn ut hva et vanskelig ord betyr ved å se på det som står rundt.",
  forklar: () => [
    { t: "Møter du et ord du ikke kan? **Ikke få panikk.** Setningen hjelper deg.", f: snakk([["🧒", "Hva betyr «utmattet»?"], ["🦉", "Les hele setningen!"]]) },
    { t: "«Etter den **lange fjellturen** var Omar utmattet. Han **sovnet på dørmatta**.» Hvordan har han det, tror du?", f: side([["Etter den lange fjellturen"], "var Omar utmattet.", ["Han sovnet på dørmatta."]], { d: .8 }) },
    { t: "Lang tur + sovner med en gang = **veldig sliten**. Der har du det!", f: kort([["🥾", "lang tur"], "+", ["😴", "sovner"], "→", ["🥵", [["sliten!", "rod"]]]], { s: 20 }) },
    { t: "Triks: Bytt ut det vanskelige ordet med svaret ditt. Gir setningen fortsatt mening? Da har du nok rett.", f: setn(["... var Omar ", ["veldig sliten", "gronn"], "."], 25) },
    { t: "Noen ganger ligger svaret **inni** ordet: **overfylt** er **for fullt**, og **verdiløs** er **uten verdi**.", f: F.brikker(["over", "fylt"], { s: 26 }) + F.brikker(["verdi", "løs"], { s: 26 }) }
  ],
  oppgave(n, r) {
    const l = vindu(ORDF3, n, .5), [t, s, a, b] = r.av(l), ord = /\*\*(.+?)\*\*/.exec(t)[1], hint = "Hva skjer i setningen rundt ordet? Bytt ordet ut med svarene.";
    if (n >= 3 && r.sjanse(.25)) { const v = r.trekk(l, 3); return { type: "par", sp: "Hvilken forklaring hører til hvilket ord?", par: v.map(x => [/\*\*(.+?)\*\*/.exec(x[0])[1], x[1]]), hint: "Begynn med et ord du har hørt før.", losning: v.map(x => `**${/\*\*(.+?)\*\*/.exec(x[0])[1]}**: ${x[1]}`).join("\n") }; }
    return { type: "valg", sp: `Hva betyr det uthevede ordet her?`, fig: storT(t.replace(/\*\*(.+?)\*\*/, "{rod:$1}"), 21), svar: s, feil: [a, b], hint, losning: `**${stor1(ord)}** betyr her: ${s}. Resten av setningen viser det.` };
  }
});

const OVER3 = Object.fromEntries(`frukt:eple,pære,banan,appelsin,plomme|møbler:stol,bord,sofa,seng,hylle|klær:genser,bukse,jakke,skjørt,sokker|grønnsaker:gulrot,brokkoli,kål,spinat,løk|fugler:ørn,ugle,spurv,måke,svane|farger:rød,blå,grønn,gul,lilla|ukedager:mandag,tirsdag,onsdag,fredag,søndag|verktøy:hammer,sag,skrutrekker,tang,drill|musikkinstrumenter:piano,gitar,fiolin,tromme,trompet|fisker:torsk,laks,sei,makrell,hyse|insekter:flue,maur,bie,mygg,bille|kjøretøy:bil,buss,traktor,lastebil,motorsykkel|måneder:mai,juni,oktober,april,august|blomster:rose,tulipan,løvetann,hvitveis,solsikke|trær:bjørk,gran,furu,eik,osp|kroppsdeler:arm,kne,nese,hake,fot|yrker:lege,lærer,snekker,pilot,frisør|idretter:fotball,håndball,svømming,judo,langrenn|drikker:melk,vann,saft,te,kakao|følelser:glad,sint,redd,trist,stolt|land:Norge,Sverige,Spania,India,Kenya|former:sirkel,trekant,kvadrat,rektangel,oval|familie:onkel,tante,søster,bestemor,fetter|planeter:Neptun,Venus,Jupiter,Saturn,Merkur|skrivesaker:blyant,penn,tusj,fargestift,kritt`.split("|").map(s => { const [a, b] = s.split(":"); return [a, b.split(",")]; })), OVK3 = Object.keys(OVER3);
ferdighet({
  id: "l3-overbegrep", fag: "lesing", trinn: 3, kap: "Ordlageret", navn: "Hva er de alle sammen?", ikon: "🧺", om: "Eple, pære og banan er alle frukt. Finn ordet som samler dem.",
  forklar: () => [
    { t: "Eple, pære og banan er ulike ting. Men vi har ett ord som passer på alle: **frukt**.", f: kort([["🍎", "eple"], ["🍐", "pære"], ["🍌", "banan"]]) + setn([["frukt", "rod"]], 34) },
    { t: "Det ordet kalles et **overbegrep**. Tenk på det som en kurv med et navn på.", f: em("🧺") },
    { t: "Hvorfor er det lurt? Når du leser «vi trenger **verktøy**», vet du at det kan være hammer, sag og mye annet.", f: kort([["🔨", "hammer"], ["🪚", "sag"], ["🔧", "nøkkel"]]) },
    { t: "Triks: Sett inn i setningen «En ... er en slags ...». **En spurv er en slags fugl.** Det stemmer!", f: snakk([["🐦", "Jeg er en slags fugl."], ["🍌", "Jeg er en slags fugl!"], ["🐦", "Nei, du er ikke det."]]) }
  ],
  oppgave(n, r) {
    const l = vindu(OVK3, n, .6), k = r.av(l), t = r.av([[0, 0, 1], [0, 1, 1], [0, 1, 2], [1, 2, 3], [1, 2, 3]][n - 1]), hint = "Si: «En ... er en slags ...»";
    if (t === 0) { const v = r.trekk(OVER3[k], 3); return { type: "valg", sp: `**${stor1(v.join(", "))}** er alle ...`, svar: k, feil: r.trekk(OVK3.filter(x => x !== k), 3), hint, losning: `${stor1(og(v))} er alle **${k}**.` }; }
    if (t === 1) { const v = r.trekk(OVER3[k], 3), a = r.av(OVK3.filter(x => x !== k)), s = r.av(OVER3[a]); return { type: "valg", sp: "Hvilket ord hører **ikke** med?", svar: s, feil: v, hint: "Finn ett ord som passer på tre av dem.", losning: `${stor1(og(v))} er ${k}. **${stor1(s)}** hører til i kurven med ${a}.` }; }
    if (t === 2) { const K = r.trekk(l, n > 4 ? 3 : 2), v = K.flatMap((q, i) => r.trekk(OVER3[q], n > 4 ? 2 : 3).map(x => [x, i])); return { type: "sorter", sp: "Legg ordene i riktig kurv.", kurver: K.map(stor1), ting: r.bland(v), hint, losning: K.map((q, i) => `**${stor1(q)}**: ${v.filter(x => x[1] === i).map(x => x[0]).join(", ")}`).join("\n") }; }
    const v = r.trekk(OVER3[k], 3), fe = r.trekk(OVK3.filter(x => x !== k), 3).map(q => r.av(OVER3[q])); return { type: "flervalg", sp: `Trykk på alle som er **${k}**.`, riktige: v, feil: fe, hint, losning: `${stor1(og(v))} er ${k}.` };
  },
  rask(r, n) { const K = OVK3.filter(x => x.length < 13), k = r.av(vindu(K, n, .7)), v = r.trekk(OVER3[k], n > 3 ? 2 : 3); while (v.join(", ").length > 25) v.pop(); return { q: v.join(", "), svar: k, feil: r.trekk(K.filter(x => x !== k), 3) }; }
});

// ordet, setning 1, setning 2, feil, feil
const TVE3 = linjer(`tre|Fuglen sitter i et ….|To pluss én er ….|fire|hus
ball|Vi sparker en ….|Prinsessen danset på et stort ….|stein|fest
blad|Et gult … falt fra treet.|Tante leser et … om hunder.|eple|brev
mus|Katten jaktet på ei ….|Datamaskinen har tastatur og ….|flue|skjerm
får|Bonden har kuer og ….|Jeg … ofte brev fra farmor.|griser|sender
krone|Dronningen har en … av gull.|Den brukte ballen kostet bare én ….|hatt|kjole
kort|Vi spiller … på hytta.|Håret mitt er ….|gitar|langt
rev|En … stjal høna.|Hun … arket i to biter.|ulv|kastet
dyr|Elgen er et stort ….|Den nye sykkelen er veldig ….|hus|fin
bær|Vi plukker … i skogen.|«… sekken din selv!» sa pappa.|sopp|Finn
nett|Edderkoppen spinner et ….|Bestemor handler klær på ….|hull|butikken
plate|Kjelen står på ei varm ….|Farfar spiller ei gammel … med musikk.|bok|sang
gang|Skoene står i en … ved ytterdøra.|Det var en … en konge.|boks|dag
så|Jeg … en ørn i går.|Om våren skal bonden … korn.|fant|spise
mål|Ballen gikk i …!|Bruk målebåndet og ta … av bordet.|vann|bilde
tak|Det ligger snø på husets ….|Nå må alle ta et … og rydde!|vegg|bilde
lås|Døra har en ny ….|«… døra når du går!» sa mor.|farge|Åpne
rett|Svaret ditt er helt …!|Pizza er en … mange liker.|feil|kake
stige|Far klatret opp på taket med en ….|Vannet begynner å … når det regner.|bil|falle
maler|Sofie … et bilde av katten.|Onkel jobber som ….|finner|lege
løper|Hunden … etter ballen.|Nora trener hver dag. Hun er en god ….|går|spiller
rot|Det er mye … på rommet mitt.|Gulrota er en … som vokser i jorda.|støv|plante
gift|Søsteren min er … med Amir.|Den røde soppen er full av ….|venn|vann
skjære|Den svarte og hvite fuglen er ei ….|Kan du … opp brødet?|måke|spise
bar|Hylla var helt …, for alt var solgt.|Far … den tunge kassa inn.|full|løftet
drage|En … kan sprute ild i eventyrene.|Vi fløy med … på stranda.|heks|fly
vask|Vannet renner ned i en ….|«… hendene!» ropte bestemor.|bøtte|Tørk
dekk|Sykkelen trenger nytt ….|Kapteinen sto på skipets ….|sete|ror
tenner|Haien har skarpe ….|Far … lysene på kaka.|finner|slukker
stryker|Mor … skjorta med et strykejern.|Jenta … katten over ryggen.|vasker|klapper`);
ferdighet({
  id: "l3-tvetydig", fag: "lesing", trinn: 3, kap: "Ordlageret", navn: "Ett ord, to betydninger", ikon: "🎭", om: "Et blad kan falle fra et tre eller ligge på bordet. Finn ordet som passer begge steder.",
  forklar: () => [
    { t: "Noen ord har **to betydninger**. De ser helt like ut!", f: kort([["🌳", [["tre", "rod"]]], ["3️⃣", [["tre", "rod"]]]]) },
    { t: "Hvordan vet du hvilken det er? Se på **resten av setningen**.", f: side(["Fuglen sitter i et tre.", "Jeg spiste tre boller."]) },
    { t: "Fuglen kan ikke sitte i et tall. Og du kan ikke spise ... jo, vel, ikke **den** slags tre!", f: snakk([["🧒", "Jeg spiste tre boller."], ["🌳", "Spiste du MEG?!"]]) },
    { t: "Mange **vitser** lever av slike ord. Hvorfor tok dama med seg stige i butikken? Prisene hadde begynt å **stige**!", f: em("🪜") },
    { t: "Triks: Prøv ordet i **begge** setningene. Passer det bare i den ene? Let videre.", f: F.brikker(["setning 1 ✓", "setning 2 ✓"], { s: 18, farger: ["gronn", "gronn"] }) }
  ],
  oppgave(n, r) {
    const l = vindu(TVE3, n, .5), [o, a, b, f1, f2] = r.av(l), fyll = (s, x) => s.replace(/…/, x), hint = "Prøv ordet i begge setningene.", los = { t: `**${stor1(o)}** passer begge steder:\n${fyll(a, `**${o}**`)}\n${fyll(b, `**${/^«…/.test(b) ? stor1(o) : o}**`)}` };
    const andreOrd = andre(r, TVE3, 2, x => x[0] === o).map(x => x[0]);
    if (n >= 3 && r.sjanse(.4)) return { type: "tekst", sp: "Hvilket ord passer i **begge** setningene?", fig: storT(`${fyll(a, "_____")}\n${fyll(b, "_____")}`, 21), svar: [o], hint: `Ordet har ${o.length} bokstaver og begynner på **${o[0]}**.`, losning: los };
    return { type: "valg", sp: "Hvilket ord passer i **begge** setningene?", fig: storT(`${fyll(a, "_____")}\n${fyll(b, "_____")}`, 21), svar: o, feil: [f1.toLowerCase(), f2.toLowerCase(), ...andreOrd].filter((x, i, q) => x !== o && q.indexOf(x) === i).slice(0, 3), hint, losning: los };
  }
});

/* ---------- Tekster i hverdagen ---------- */
const OPPS3 = [
  { t: "Fruktspyd til fire", e: "🍓", x: "**Du trenger:**\n8 jordbær\n2 bananer\n1 liten melon\n4 grillspyd\n\n**Slik gjør du:**\n1. Vask hendene og jordbærene.\n2. Del melonen og bananene i biter. Få hjelp av en voksen.\n3. Tre på ett jordbær, en melonbit og en bananbit.\n4. Gjør det samme en gang til på hvert spyd.\n5. La spydene ligge i kjøleskapet i en halv time.\n\n**Tips:** Lager du dem lenge før festen, blir bananen brun. Drypp litt sitron på, så holder den seg fin.", sp: [V("Hva gjør du aller først?", "Vasker hendene", "Deler melonen|Trer på jordbær", "Det er punkt 1."), { type: "tall", sp: "Hvor mange jordbær blir det på hvert spyd?", svar: 2, maks: 1, hint: "Det er 8 jordbær og 4 spyd. Eller tell i punkt 3 og 4.", losning: "Du trer på ett jordbær, og så gjør du det samme en gang til. Det blir **2**." }, V("Når trenger du en voksen?", "Når frukten skal deles", "Når du vasker hendene|Når du spiser", "Det står i punkt 2."), V("Hvorfor er det lurt med sitron?", "Bananen holder seg fin", "Melonen blir søtere|Spydene blir varme", "Det står under tips.")] },
  { t: "Karse i eggeskall", e: "🌱", x: "**Du trenger:**\ntomme eggeskall\nbomull\nkarsefrø\nvann og tusj\n\n**Slik gjør du:**\n1. Skyll eggeskallene, og la dem tørke.\n2. Tegn morsomme ansikter på dem med tusj.\n3. Legg våt bomull inni skallene.\n4. Strø karsefrø på bomullen.\n5. Sett eggene i vinduet. Vann litt hver dag.\n\nEtter omtrent en uke har eggehodene fått langt, grønt hår! Klipp håret med saks, og legg det på brødskiva.", sp: [V("Hva er «håret» til eggehodene?", "Karsen", "Bomullen|Eggeskallet", "Karsen vokser opp av skallet og ser ut som grønt hår."), RK("Sett det i rekkefølge.", "Skyll skallene|Tegn ansikter|Legg i våt bomull|Strø på frø", "Se på tallene foran hvert punkt."), V("Hva må du gjøre hver dag?", "Vanne", "Klippe|Tegne", "Det står i punkt 5: «Vann litt hver dag.»"), V("Hvor lenge må du vente?", "Omtrent en uke", "En time|Et halvt år", "Det står: «Etter omtrent en uke ...»")] },
  { t: "Papirfly som flyr langt", e: "✈️", x: "**Du trenger:** ett A4-ark\n\n1. Brett arket i to på langs. Brett det ut igjen.\n2. Brett de to øverste hjørnene inn til midtstreken. Nå har du en spiss.\n3. Brett de skrå kantene inn til midten en gang til.\n4. Brett hele flyet sammen langs midtstreken.\n5. Brett ned en vinge på hver side.\n\n**Flyr det dårlig?**\nStuper det rett ned: Bøy bakkanten av vingene litt opp.\nSvinger det: Sjekk at vingene er like store.", sp: [V("Hva må du ha?", "Et ark", "Saks og lim|To pinner", "Det står: «Du trenger: ett A4-ark»."), V("Hva har du laget etter punkt 2?", "En spiss", "En vinge|En hale", "Det står: «Nå har du en spiss.»"), V("Flyet stuper rett ned. Hva gjør du?", "Bøyer bakkanten av vingene opp", "Klipper av vingene|Kaster hardere", "Det står under «Flyr det dårlig?»."), V("Hvorfor må du brette ut arket igjen i punkt 1?", "Du trenger bare en strek i midten", "Arket er feil|Flyet skal være flatt", "Bretten blir til en midtstrek som du bretter mot etterpå.", "Hva blir brukt i punkt 2 og 4?")] },
  { t: "Pinnebrød på bål", e: "🔥", x: "**Til seks brød:**\n5 dl mel\n2 ts bakepulver\nen klype salt\n2 dl vann\n\n1. Bland alt det tørre i en pose hjemme.\n2. Finn en lang pinne, og ta av barken ytterst.\n3. Hell vannet i posen, og elt til deigen er jevn.\n4. Lag en pølse av deigen, og surr den rundt pinnen.\n5. Stek over **glørne**, ikke midt i flammene. Snu ofte.\n6. Brødet er ferdig når det løsner lett fra pinnen.\n\nFyll hullet med syltetøy. En voksen må alltid passe på bålet.", sp: [V("Hva kan du gjøre ferdig hjemme?", "Blande det tørre", "Steke brødet|Helle i vannet", "Det står i punkt 1."), V("Hvor skal du steke brødet?", "Over glørne", "Midt i flammene|I sekken", "Det står i punkt 5. I flammene blir det svart utenpå og rått inni."), V("Hvordan vet du at brødet er ferdig?", "Det løsner fra pinnen", "Det er helt svart|Det faller av i bålet", "Det står i punkt 6."), V("Hvor mange brød får du?", "Seks", "To|Fem", "Det står øverst: «Til seks brød».")] },
  { t: "Hemmelig skrift", e: "🍋", x: "Vil du sende et brev som bare en venn kan lese? Bruk sitronsaft som blekk!\n\n**Du trenger:** en halv sitron, en skål, en bomullspinne, hvitt papir og ei lampe som blir varm.\n\n1. Press sitronen ned i skåla.\n2. Dypp bomullspinnen i saften, og skriv på arket.\n3. La arket tørke helt. Nå er skriften **usynlig**.\n4. Gi arket til vennen din.\n5. Vennen holder arket nær den varme lampa. Skriften blir brun!\n\nDet virker fordi saften blir brun av varme før papiret gjør det. Pass på fingrene, og ha en voksen i nærheten.", sp: [V("Hva brukes som blekk?", "Sitronsaft", "Melk|Brun maling", "Det står: «Bruk sitronsaft som blekk!»"), V("Hva betyr **usynlig**?", "At du ikke kan se det", "At det er brunt|At det er vått", "Når saften er tørr, kan ingen se skriften.", "Hva skjer med skriften når arket tørker?"), V("Hva får skriften til å vises?", "Varme", "Vann|Mer sitron", "Saften blir brun når den blir varm."), V("Hvem trenger lampa?", "Den som skal lese brevet", "Den som skriver brevet|Den som presser sitronen", "Vennen holder arket nær lampa i punkt 5.", "I hvilket punkt blir lampa brukt? Hvem har arket da?")] },
  { t: "Leken «Haien kommer»", e: "🦈", x: "**Antall:** minst fem\n**Sted:** et stort gulv eller en plen\n\nEn av dere er **haien**. Resten er fisker. Legg ut noen matter eller jakker. Det er øyene.\n\n1. Fiskene svømmer rundt på gulvet.\n2. Når haien roper «Middag!», må alle fiskene opp på en øy.\n3. Den som blir tatt før det, blir også hai.\n4. Ta bort én øy for hver runde.\n5. Den siste fisken vinner og får være hai neste gang.\n\n**Husk:** Det er ikke lov å dytte noen ned fra en øy.", sp: [V("Hvor er fiskene trygge?", "På øyene", "Hos haien|På gulvet", "Når haien roper, må fiskene opp på en øy."), V("Hva skjer hvis haien tar deg?", "Du blir også hai", "Du er ute av leken|Du vinner", "Det står i punkt 3."), V("Hvorfor blir leken vanskeligere etter hvert?", "Det blir færre øyer og flere haier", "Fiskene blir trøtte|Haien blir blind", "Det tas bort en øy hver runde, og de som blir tatt, blir haier.", "Hva skjer med øyene? Og med dem som blir tatt?"), V("Hva er ikke lov?", "Å dytte noen ned", "Å rope|Å stå på en jakke", "Det står nederst, etter **Husk**.")] },
  { t: "Mat til småfuglene", e: "🐦", x: "Om vinteren er det vanskelig for fuglene å finne mat. Slik kan du hjelpe:\n\n**Du trenger:** en tom melkekartong, hyssing og solsikkefrø uten salt.\n\n1. Vask kartongen godt.\n2. Klipp et stort vindu på to av sidene.\n3. Stikk en pinne gjennom under vinduet. Der kan fuglene sitte.\n4. Lag hull på toppen, og fest hyssingen.\n5. Hell frø i bunnen, og heng kartongen høyt, så katten ikke når den.\n\nFyll på ofte. Begynner du å mate fuglene, bør du fortsette til våren.", sp: [V("Hva er pinnen til?", "Fuglene kan sitte på den", "Den holder taket oppe|Katten kan leke med den", "Det står i punkt 3."), V("Hvorfor skal kartongen henge høyt?", "Så katten ikke når den", "Så frøene blir varme|Så den ikke lukter", "Det står i punkt 5."), V("Når på året trenger fuglene mest hjelp?", "Om vinteren", "Om sommeren|Hele tida like mye", "Det står i den første setningen."), V("Hva slags frø skal du bruke?", "Solsikkefrø uten salt", "Saltede peanøtter|Karsefrø", "Det står under «Du trenger». Salt er ikke bra for fugler.")] },
  { t: "Lag en snortelefon", e: "📞", x: "Lenge før mobilen fantes, lekte barn med denne telefonen.\n\n**Du trenger:** to pappbegre, en spiss blyant og fem meter hyssing.\n\n1. Stikk et lite hull i bunnen av hvert beger.\n2. Tre hyssingen gjennom, og lag en knute på innsiden.\n3. Gå fra hverandre til snora er **helt stram**.\n4. Den ene snakker inn i begeret. Den andre holder begeret mot øret.\n\n**Hvorfor virker det?** Stemmen får bunnen i begeret til å riste. Ristingen går gjennom snora til det andre begeret. Henger snora slapp, stopper lyden.", sp: [V("Hva må du passe på når dere snakker?", "At snora er stram", "At begrene er fulle|At det er mørkt", "Det står i punkt 3. Er snora slapp, stopper lyden."), V("Hvor skal knuten være?", "Inni begeret", "Midt på snora|Utenpå begeret", "Det står: «lag en knute på innsiden»."), V("Hva er det som fører lyden fra det ene begeret til det andre?", "Risting i snora", "Strøm|Vind", "Ristingen går gjennom snora."), V("Hvor langt fra hverandre kan dere stå?", "Nesten fem meter", "Én meter|Hundre meter", "Snora er fem meter lang.", "Hvor lang er hyssingen?")] }
];
ferdighet({
  id: "l3-oppskrift", fag: "lesing", trinn: 3, kap: "Tekster i hverdagen", navn: "Oppskrifter og regler", ikon: "📋", om: "Les hva du skal gjøre, i riktig rekkefølge.", faa: 8, antall: 8, lang: true,
  forklar: () => [
    { t: "En **oppskrift** forteller hvordan du gjør noe. Først står det du **trenger**. Så kommer **stegene**.", f: kort([["🛒", "trenger"], "→", ["1️⃣", "gjør"], "→", ["2️⃣", "gjør"], "→", ["🎉", "ferdig"]], { s: 19 }) },
    { t: "Les **hele** oppskriften før du begynner. Ellers kan du få en overraskelse!", f: snakk([["🧒", "Sett kaka i ovnen. Ferdig!"], ["👵", "Leste du «ta av plasten først»?"]]) },
    { t: "Tallene er viktige. Steg 1 må gjøres før steg 2. Du kan ikke tre frukten på spydet før du har delt den.", f: F.brikker(["1", "2", "3"], { s: 34 }) },
    { t: "Legg merke til ordene som sier **hvor mye** og **hvor lenge**: 2 dl, en klype, en halv time.", f: kort([["🥛", "2 dl"], ["🤏", "en klype"], ["⏲️", "30 min"]], { s: 21 }) },
    { t: "Får du et spørsmål? Finn tallet på steget som svarer. Da kan du peke på svaret.", f: side(["4. Stek over glørne.", ["5. Ferdig når det løsner lett."]], { d: .8 }) }
  ],
  oppgave: (n, r) => lesT(OPPS3, n, r, 4, .75)
});

// Oppslag: lager en tabell og en liste med spørsmål [spørsmål, svar, [feil], løsning]
const kl = t => `${Math.floor(t / 2)}.${t % 2 ? "30" : "00"}`;
const TINGD = { "rød sykkel": "den røde sykkelen", ishockeykølle: "ishockeykølla", bamse: "bamsen", puslespill: "puslespillet", rulleskøyter: "rulleskøytene", lampe: "lampa", skateboard: "skateboardet", fotball: "fotballen", tegneserie: "tegneserien", ryggsekk: "ryggsekken" };
const TAB3 = [
  (n, r) => { const D = deler("Mandag|Tirsdag|Onsdag|Torsdag|Fredag|Lørdag|Søndag"), st = r.av([0, 1, 2]), hv = r.av(["Svømmehallen", "Biblioteket", "Leketøysbutikken", "Klatreparken"]), fra = D.map((_, i) => 2 * (i > 4 ? r.av([10, 11, 12]) : r.av([8, 9, 10])) + r.hel(0, 1)), til = D.map((_, i) => 2 * (i > 4 ? r.av([14, 15, 16]) : r.av([18, 19, 20])) + r.hel(0, 1)), i = r.av([0, 1, 2, 3, 4, 5, 6].filter(x => x !== st)), sen = D.map((_, k) => k).filter(k => k !== st), mx = Math.max(...sen.map(k => til[k])), lengst = sen.filter(k => til[k] === mx);
    const q = [[`Når **åpner** ${hv.toLowerCase()} på ${D[i].toLowerCase()}?`, kl(fra[i]), [kl(til[i]), kl(fra[i] + 1), kl(fra[i] - 1)], `Finn raden for ${D[i].toLowerCase()}, og se i kolonnen «Åpner».`], [`Når **stenger** ${hv.toLowerCase()} på ${D[i].toLowerCase()}?`, kl(til[i]), [kl(fra[i]), kl(til[i] + 1), kl(til[i] - 1)], `Finn raden for ${D[i].toLowerCase()}, og se i kolonnen «Stenger».`], ["Hvilken dag er det **stengt hele dagen**?", D[st], r.trekk(D.filter((_, k) => k !== st), 3), `Det står «stengt» på raden for ${D[st].toLowerCase()}.`]];
    if (lengst.length === 1 && n > 2) q.push(["Hvilken dag er det åpent **lengst utover kvelden**?", D[lengst[0]], r.trekk(D.filter((_, k) => k !== lengst[0] && k !== st), 3), `Se nedover i kolonnen «Stenger». Klokka ${kl(mx)} er det seneste.`]);
    if (n > 3) { const tid = kl(fra[i] - 2); q.push([`Du kommer på ${D[i].toLowerCase()} klokka ${tid}. Hvor lenge må du **vente** til det åpner?`, "En time", ["En halv time", "To timer", "Det er åpent"], `Det åpner ${kl(fra[i])}. Fra ${tid} til ${kl(fra[i])} er det en time.`]); }
    return { t: hv, rad: [["Dag", "Åpner", "Stenger"], ...D.map((d, k) => k === st ? [d, "stengt", "stengt"] : [d, kl(fra[k]), kl(til[k])])], q }; },
  (n, r) => { const F1 = r.trekk(deler("Trollets hemmelighet|Ninjakatten|Tomatkrigen|Robotfabrikken|Den siste dragen|Pinnsvin på rømmen|Spøkelsestimen|Kaptein Kjeks"), 4), T1 = r.trekk([32, 33, 34, 35, 36, 37, 38, 39], 4).sort((a, b) => a - b), S = r.bland(["1", "2", "3", "4"]), A1 = r.bland(["alle", "6 år", "9 år", "12 år"].map(x => x.replace(" ", "\u00a0"))), i = r.hel(0, 3), a12 = A1.findIndex(x => /^12/.test(x));
    const q = [[`Når begynner **${F1[i]}**?`, kl(T1[i]), T1.filter((_, k) => k !== i).map(kl), `Finn filmen, og følg raden bort til klokkeslettet.`], [`I hvilken sal vises **${F1[i]}**?`, S[i], S.filter((_, k) => k !== i), "Finn filmen, og følg raden bort til «Sal»."], [`Hvilken film begynner klokka **${kl(T1[i])}**?`, F1[i], F1.filter((_, k) => k !== i), "Let i kolonnen «Tid», og følg raden tilbake til filmen."], ["Hvilken film begynner **først**?", F1[0], F1.slice(1), `${kl(T1[0])} er det tidligste klokkeslettet.`]];
    if (n > 2) q.push(["Du er ti år. Hvilken film er **ikke** for deg?", F1[a12], F1.filter((_, k) => k !== a12), "Du må være 12 år for å se den. De andre har lavere grense."]);
    return { t: "Kino på lørdag", rad: r.bland([0, 1, 2, 3]).map(k => [F1[k], kl(T1[k]), S[k], A1[k]]), topp: ["Film", "Tid", "Sal", "Alder"], q }; },
  (n, r) => { const V1 = r.trekk(deler("rød sykkel|ishockeykølle|bamse|puslespill|rulleskøyter|lampe|skateboard|fotball|tegneserie|ryggsekk"), 5), P1 = r.trekk([10, 20, 30, 40, 50, 60, 80, 90, 120, 150], 5), i = r.hel(0, 4), mx = P1.indexOf(Math.max(...P1)), mi = P1.indexOf(Math.min(...P1)), sel = r.trekk(["Ali", "Emma", "Jakob", "Maja", "Yusuf"], 5), k2 = r.av([0, 1, 2, 3, 4].filter(x => x !== i));
    const q = [[`Hva koster **${TINGD[V1[i]]}**?`, `${P1[i]} kr`, r.trekk(P1.filter((_, k) => k !== i), 3).map(x => x + " kr"), "Finn tingen, og følg raden bort til prisen."], [`Hvem selger **${TINGD[V1[i]]}**?`, sel[i], r.trekk(sel.filter((_, k) => k !== i), 3), "Finn tingen, og følg raden bort til «Selger»."], ["Hva er **dyrest**?", stor1(V1[mx]), r.trekk(V1.filter((_, k) => k !== mx), 3).map(stor1), `${P1[mx]} kr er den høyeste prisen.`], ["Hva er **billigst**?", stor1(V1[mi]), r.trekk(V1.filter((_, k) => k !== mi), 3).map(stor1), `${P1[mi]} kr er den laveste prisen.`]];
    if (n > 3) q.push([`Hva koster **${TINGD[V1[i]]}** og **${TINGD[V1[k2]]}** til sammen?`, `${P1[i] + P1[k2]} kr`, [P1[i] + P1[k2] + 10, P1[i] + P1[k2] - 10, P1[i] + P1[k2] + 20].map(x => x + " kr"), `${P1[i]} + ${P1[k2]} = ${P1[i] + P1[k2]}.`]);
    return { t: "Loppemarked", rad: [["Ting", "Pris", "Selger"], ...V1.map((v, k) => [stor1(v), P1[k] + "\u00a0kr", sel[k]])], q }; }
];
const PLAK3 = [
  { l: ["Svart katt med hvit hale.", "Hun heter Sokk og er redd", "for støvsugere. Sist sett ved", "lekeplassen på mandag.", ["Finnerlønn: en stor kake!"], "Ring Ida på 555 01 23."], t: "HAR DU SETT KATTEN MIN?", q: [["Hva får du hvis du finner katten?", "En kake", ["Penger", "En støvsuger"], "Finnerlønn er det du får i belønning."], ["Hvor ble katten sett sist?", "Ved lekeplassen", ["Hos Ida", "På skolen"], "Det står: «Sist sett ved lekeplassen på mandag.»"], ["Hva er katten redd for?", "Støvsugere", ["Hunder", "Kaker"], "Det står: «redd for støvsugere»."]] },
  { l: ["Fredag klokka 18 i gymsalen.", "Ta med: tøfler og godt humør.", ["Gratis inngang!"], "Du kan kjøpe pølser og saft.", "Overskuddet går til klasseturen."], t: "DISKO FOR 3. OG 4. TRINN", q: [["Hvem kan komme?", "3. og 4. trinn", ["Hele skolen", "Bare voksne"], "Det står i overskriften."], ["Hva koster det å komme inn?", "Ingenting", ["18 kroner", "En pølse"], "Gratis inngang betyr at du ikke betaler for å komme inn."], ["Hva skal du ta med?", "Tøfler", ["Pølser", "En venn på 5. trinn"], "Det står: «Ta med: tøfler og godt humør.»"], ["Hva skal pengene brukes til?", "Klasseturen", ["Ny gymsal", "Mer saft"], "Det som blir til overs av pengene, går til klasseturen."]] },
  { l: ["Isen er tynn ved elva.", ["Hold deg på den merkede stien!"], "Hund skal være i bånd.", "Ta med søppelet hjem."], t: "VELKOMMEN TIL SKOGSTJERN", q: [["Hvorfor bør du holde deg på stien?", "Isen er tynn ved elva", ["Stien er kortest", "Det er mye søppel"], "Går du ut på tynn is, kan du falle gjennom."], ["Hva gjelder for hunder?", "De må være i bånd", ["De har ikke lov til å komme", "De kan løpe fritt"], "Det står: «Hund skal være i bånd.»"], ["Hva gjør du med søppel?", "Tar det med hjem", ["Kaster det i elva", "Graver det ned"], "Det står nederst på skiltet."]] },
  { l: ["Lørdag kl. 11–15 på torget.", "Bilen må ha minst tre hjul", "og være bygd av barn.", ["Motor er ikke lov!"], "Hjelm er påbudt.", "Meld deg på før torsdag."], t: "DET STORE OLABILLØPET", q: [["Hva er **ikke** lov?", "Å ha motor", ["Å ha tre hjul", "Å bruke hjelm"], "Det står: «Motor er ikke lov!»"], ["Hva betyr det at hjelm er **påbudt**?", "Alle må bruke hjelm", ["Hjelm er forbudt", "Du kan velge selv"], "Påbudt betyr at du må. Forbudt betyr at du ikke har lov."], ["Når må du ha meldt deg på?", "Før torsdag", ["På lørdag", "Klokka 11"], "Det står nederst på plakaten."], ["Hvem skal ha bygd bilen?", "Barn", ["Voksne", "Et verksted"], "Bilen må «være bygd av barn»."]] },
  { l: ["I dag:", "Tomatsuppe med egg", ["Allergi? Spør kokken."], "I morgen:", "Fiskekaker med gulrot", "Fredag: Overraskelse!"], t: "SKOLEKANTINA", q: [["Hva er det til lunsj i morgen?", "Fiskekaker", ["Tomatsuppe", "En overraskelse"], "Se under «I morgen»."], ["Hva gjør du hvis du er allergisk?", "Spør kokken", ["Går hjem", "Spiser suppa likevel"], "Det står: «Allergi? Spør kokken.»"], ["Hvilken dag vet vi ikke hva vi får?", "Fredag", ["I dag", "I morgen"], "Det står: «Fredag: Overraskelse!»"]] },
  { l: ["Tirsdager kl. 16 på musikkrommet.", "Du trenger ikke kunne noe fra før.", "Vi låner ut trommer.", ["Ta med ørepropper", "til foreldrene dine!"]], t: "LÆR Å SPILLE TROMMER", q: [["Må du ha tromme selv?", "Nei, du får låne", ["Ja, det må du", "Du må kjøpe en der"], "Det står: «Vi låner ut trommer.»"], ["Hvem passer kurset for?", "Alle, også de som aldri har spilt", ["Bare de flinkeste", "Bare foreldre"], "Det står: «Du trenger ikke kunne noe fra før.»"], ["Hva er spøken på plakaten?", "At foreldrene trenger ørepropper", ["At musikkrommet er lite", "At det er på en tirsdag"], "Trommer bråker mye når du øver hjemme!"]] }
];
ferdighet({
  id: "l3-tabell", fag: "lesing", trinn: 3, kap: "Tekster i hverdagen", navn: "Tabeller og plakater", ikon: "📊", om: "Finn klokkeslett, priser og beskjeder uten å lese alt.",
  forklar: () => [
    { t: "En **tabell** er tekst i ruter. **Rader** går bortover, og **kolonner** går nedover.", f: F.tabell([["Film", "Tid"], ["Ninjakatten", "17.00"], ["Tomatkrigen", "18.30"]]) },
    { t: "Les alltid den **øverste** raden først. Den sier hva som står i hver kolonne.", f: F.tabell([["👇 Film", "👇 Tid"], ["Ninjakatten", "17.00"]]) },
    { t: "Når begynner Tomatkrigen? Finn filmen. Følg raden **bortover** med fingeren. 18.30!", f: F.tabell([["Film", "Tid"], ["Ninjakatten", "17.00"], ["{bla:Tomatkrigen} 👉", "{rod:18.30}"]]) },
    { t: "På en **plakat** er det viktigste størst. Let etter **hva**, **hvor** og **når**.", f: side(["Fredag klokka 18", "i gymsalen.", ["Gratis inngang!"]], { tittel: "DISKO!" }) }
  ],
  oppgave(n, r) {
    if (r.sjanse(.3)) { const p = r.av(PLAK3), [q, s, f, l] = r.av(p.q); return { type: "valg", sp: q, fig: side(p.l, { tittel: p.t, d: 0, p: 0, m: 40 }), svar: s, feil: f, hint: "Hva er det viktigste ordet i spørsmålet? Let etter det på plakaten.", losning: l }; }
    const d = r.av(TAB3)(n, r), [q, s, f, l] = r.av(d.q); return { type: "valg", sp: q, fig: `<div>${storT(d.t, 21)}${F.tabell(d.topp ? [d.topp, ...d.rad] : d.rad)}</div>`, svar: s, feil: f.slice(0, 3), hint: "Finn riktig rad først. Følg den bortover til riktig kolonne.", losning: l };
  }
});

/* ============================================================
   4. TRINN
   ============================================================ */
/* ---------- Fortellinger ---------- */
const FORT4 = [
  { t: "Heisen som gikk sidelengs", e: "🛗", x: "I blokka der Leila bor, er det åtte etasjer og én heis. Leila kan knappene i søvne. Derfor stoppet hun brått den tirsdagen. Nederst satt det en ny knapp. Den var liten og grønn, og det sto ingenting på den.\n\nMan bør ikke trykke på ukjente knapper. Det visste Leila godt. Hun trykket.\n\nHeisen ristet. Så gikk den verken opp eller ned, men **sidelengs**. Det suste og knirket. Da døra gled opp, så hun rett inn på et kjøkken hun aldri hadde sett. Ved bordet satt en gammel mann med to kopper foran seg.\n\n«Endelig», sa han. «Jeg har dekket til to hver dag i tre år. Liker du kakao?»\n\nMannen het Arvid og bodde i naboblokka. Han fortalte om skipet han hadde jobbet på, og om apen som stjal kapteinens briller. Leila lo så hun fikk hikke.\n\nNeste dag var knappen borte. Leila sto lenge og så på det tomme stedet. Så tok hun trappa ned, gikk over gårdsplassen og ringte på hos Arvid. På døra. Helt vanlig.\n\nTo kopper sto klare på bordet.", sp: [V("Hva var spesielt med knappen?", "Det sto ingenting på den", "Den var ødelagt|Den var rød og stor", "Det står: «Den var liten og grønn, og det sto ingenting på den.»"), V("Hvorfor tror du Arvid dekket til to?", "Han håpet på besøk", "Han var veldig tørst|Han ventet på kapteinen", "Han hadde ventet i tre år. Han savnet noen å snakke med.", "Hvorfor sier han «endelig»?"), V("Hvordan kom Leila seg til Arvid den neste dagen?", "Hun gikk over gårdsplassen", "Hun tok heisen|Hun ringte på telefonen", "Hun tok trappa ned og gikk over gårdsplassen."), V("Hva betyr det å kunne noe **i søvne**?", "Å kunne det veldig godt", "Å drømme om det|Å ha glemt det", "Hun har tatt heisen så mange ganger at hun ikke trenger å tenke."), V("Hva lærte Leila?", "Man trenger ikke magi for å besøke noen", "Man skal aldri ta heisen|Gamle folk liker ikke besøk", "Knappen var borte, men hun kunne bare ringe på døra. «Helt vanlig.»", "Hvorfor tror du det står «Helt vanlig» til slutt?")] },
  { t: "Keeperen", e: "🧤", x: "Yusuf ville helst spille angrep. Alle ville det. Derfor sto han nå i mål, for han hadde tapt i stein, saks, papir.\n\nDet hemmelige var at Yusuf var redd for ballen. Han lukket øynene hver gang den kom. Den første ballen gikk rett inn. Den andre også. «Bra forsøk!» ropte Ingrid, men hun så ned i gresset da hun sa det.\n\nI pausen satte treneren seg ved siden av ham. «Vet du hva jeg gjorde da jeg sto i mål?» spurte hun. «Jeg lukket øynene.»\n\nYusuf så opp.\n\n«Så fant jeg et triks», sa hun. «Jeg prøvde å lese hva det sto **på** ballen. Da måtte jeg jo se på den.»\n\nI andre omgang kom ballen susende. Yusuf stirret. Det sto «STØRRELSE 4» i blå bokstaver. Han rakk å tenke at fire er et fint tall. Så smalt det i hanskene.\n\nHelt stille. Så brølte hele laget.\n\nDe tapte 3–2. Men da de skulle velge keeper til neste kamp, var det en som rakte opp hånda før de fikk begynt med stein, saks, papir.", sp: [V("Hvorfor sto Yusuf i mål?", "Han hadde tapt i stein, saks, papir", "Han var den beste keeperen|Treneren bestemte det", "Det står i det første avsnittet."), V("Hvorfor så Ingrid ned i gresset?", "Hun mente det egentlig ikke", "Hun hadde mistet noe|Hun var redd for ballen", "Hun sa «bra forsøk» for å være snill, men torde ikke se på ham.", "Var det egentlig et bra forsøk?"), V("Hvorfor virket trikset til treneren?", "Han måtte holde øynene åpne", "Ballen gikk saktere|Bokstavene var magiske", "For å lese på ballen må du se på den hele veien."), { type: "tall", sp: "Hvor mange mål slapp laget til Yusuf inn til sammen?", svar: 3, maks: 1, hint: "Hva ble resultatet? Hvem tapte?", losning: "De tapte 3–2. Da fikk motstanderne 3 mål." }, V("Hvem rakte opp hånda til slutt?", "Yusuf", "Ingrid|Treneren", "Det står ikke rett ut, men nå har Yusuf lyst til å stå i mål.", "Hvem har forandret mening i løpet av kampen?")] },
  { t: "Brevet i veggen", e: "✉️", x: "Da mamma rev ned den gamle tapeten på Linneas rom, datt det ut en konvolutt. Den var gul og sprø som et høstblad. Utenpå sto det: **Til den som bor her etter meg.**\n\nLinnea åpnet den forsiktig.\n\n«Hei! Jeg heter Birger og er ni år. I dag er det 3. mars 1958. Jeg har gjemt en ting under den femte gulvplanken fra vinduet. Du kan få låne den. Men du må legge den tilbake sammen med noe nytt, slik at den neste også får noe å finne. Hilsen Birger.»\n\nHjertet til Linnea hamret mens hun telte planker. Den femte var løs. Under den lå en blikkboks. I boksen lå det ei klinkekule av glass med en blå spiral inni, så fin at hun glemte å puste.\n\nHun hadde kula i lomma i én uke. Hun viste den til alle hun kjente.\n\nSå skrev hun et nytt brev. Hun la det i boksen sammen med kula, et bilde av klassen og en rosa sløyfe. Mamma skrudde planken fast, men bare med én skrue.\n\n«Tror du noen finner den?» spurte Linnea.\n\n«Birger lurte nok på akkurat det samme», sa mamma.", sp: [V("Hvor fant de brevet?", "Bak tapeten", "Under gulvet|I en blikkboks", "Brevet datt ut da mamma rev ned tapeten. Boksen lå under gulvet."), V("Hva ba Birger om?", "At boksen skulle legges tilbake med noe nytt", "At Linnea skulle sende kula til ham|At ingen fikk vite om den", "Det står i brevet hans."), V("Hvorfor brukte mamma bare én skrue?", "Så planken skal være lett å åpne", "Hun hadde ikke flere skruer|Hun var sint", "Den neste som bor der, skal kunne finne boksen.", "Hva håper de at noen skal gjøre en gang?"), FL("Hva la Linnea i boksen?", "Kula|Et brev|Et bilde|En sløyfe", "En skrue|Tapet", "Hun la i brevet sammen med kula, et bilde av klassen og en rosa sløyfe."), V("«Gul og sprø som et høstblad.» Hva forteller det om brevet?", "At det var gammelt", "At det var høst|At det luktet vondt", "Gammelt papir blir gult og sprøtt.")] },
  { t: "Roboten som ville ha fri", e: "🤖", x: "Familien Berg hadde en robot som het Bipp. Bipp vasket, lagde mat og bar søppel. En mandag satte roboten seg ned i sofaen.\n\n«Jeg tar fri», sa Bipp.\n\n«Roboter tar ikke fri», sa pappa.\n\n«Har dere spurt dem?» sa Bipp.\n\nDet hadde de ikke.\n\nTil middag ble det knekkebrød. På tirsdag var alle sokkene skitne. På onsdag prøvde storebror å bruke vaskemaskinen, og hele badet ble fullt av skum. Lillesøster lagde en skumkanin.\n\n«Hva gjør du egentlig når du har fri?» spurte hun Bipp.\n\n«Jeg ser på skyene», sa roboten. «Den der ligner en brødrister.»\n\nHun satte seg ved siden av. Etter en stund kom storebror også. Så kom pappa med kald kakao, for han fikk ikke til komfyren. De satt der alle sammen til det ble mørkt.\n\nPå torsdag reiste Bipp seg. «Nå har jeg lyst til å lage lapskaus», sa roboten.\n\n«Jeg kan skrelle potetene», sa storebror.\n\nSiden den gangen er det slik hos familien Berg: Alle jobber litt, og på mandager er det ingen som gjør noe som helst. Da ser de på skyer.", sp: [V("Hva mente Bipp med spørsmålet «Har dere spurt dem?»?", "At ingen hadde tenkt på hva roboter vil", "At pappa skulle ringe noen|At det finnes mange roboter", "Pappa bare trodde at roboter ikke tar fri. Han hadde aldri spurt."), RK("Hva skjedde først?", "De spiste knekkebrød|Badet ble fullt av skum|De så på skyer sammen|Bipp lagde lapskaus", "Knekkebrød på mandag, skum på onsdag, så skyer, og lapskaus på torsdag."), V("Hvorfor ble det knekkebrød til middag?", "Bipp lagde ikke mat", "De elsket knekkebrød|Komfyren var solgt", "Det var Bipp som pleide å lage maten."), V("Hva forandret seg i familien?", "Alle hjelper til", "Bipp jobber mer enn før|De kjøpte en ny robot", "Storebror skreller poteter, og «alle jobber litt».", "Les det siste avsnittet."), V("Hva forteller den kalde kakaoen om pappa?", "Han var ikke vant til å lage mat selv", "Han likte ikke kakao|Han var sint på Bipp", "Han fikk ikke til komfyren, for det var Bipp som pleide å bruke den.")] },
  { t: "Lyset på Skarvholmen", e: "🌊", x: "Far var fyrvokter på Skarvholmen. Hver kveld gikk han opp de 74 trinnene og tente lyset, slik at skipene ikke skulle gå på skjærene.\n\nDen kvelden stormen kom, var far på land for å hente mel og parafin. «Jeg er hjemme før det mørkner», hadde han sagt til Marta. Men bølgene ble høye som hus. Ingen båt kunne krysse sundet nå.\n\nDet ble mørkt. Marta var ti år. Hun så opp på tårnet. Lyset var svart.\n\nHun hadde aldri fått lov til å røre lampa. Men hun hadde sett far gjøre det tusen ganger. Trinn for trinn klatret hun, mens vinden ulte som en flokk ulver. Fyrstikkene var fuktige. Den første ble bare til røyk. Den andre knakk. Den tredje flammet opp.\n\nHele natta satt hun våken og passet lyset. Hun sang alle sangene hun kunne, og så sang hun dem en gang til.\n\nI grålysningen banket det på. Der sto far, og bak ham ti våte fiskere.\n\n«Vi så ingenting», sa den eldste av dem. «Og så så vi lyset.»\n\nFar sa ikke noe. Han hengte fyrvokterlua si på hodet til Marta. Den var altfor stor. Den passet helt perfekt.", sp: [V("Hvorfor var ikke far hjemme?", "Stormen stoppet båten", "Han sov på land hver natt|Han hadde glemt Marta", "Bølgene var så høye at ingen båt kunne krysse sundet."), V("Hva kunne ha skjedd hvis lyset ikke ble tent?", "Båter kunne gått på skjærene", "Far ville blitt sulten|Tårnet ville falt ned", "Lyset er der for at skipene ikke skal gå på skjærene.", "Hvorfor tente far lyset hver kveld?"), { type: "tall", sp: "Hvor mange fyrstikker brukte hun?", svar: 3, maks: 1, hint: HT, losning: "Den første ble til røyk, den andre knakk, og den tredje flammet opp. Det er **3**." }, V("«Vinden ulte som en flokk ulver.» Hva er det forfatteren vil vise?", "At vinden var skummel og høy", "At det var ulver på øya|At vinden var myk", "Det er en sammenligning. Lyden minnet om ulver som uler."), V("Lua var altfor stor, men «passet helt perfekt». Hva betyr det?", "Marta hadde fortjent den", "Lua krympet|Marta hadde stort hode", "Hun hadde gjort jobben til en fyrvokter. Lua passet til **henne**, ikke til hodet.", "Hvorfor ga far henne lua?")] },
  { t: "Bestefar glemmer", e: "🧶", x: "Bestefar har begynt å glemme. Først var det brillene. Så var det hvilken dag det var. Nå glemmer han av og til hva jeg heter. Da sier han «du der, vennen», og smiler.\n\nMamma sier at bestefar har en sykdom som heter demens. Den gjør at minnene forsvinner, litt etter litt. Ingen kan gjøre ham frisk igjen. Jeg ble sint da hun sa det, men jeg visste ikke hvem jeg var sint på.\n\nMen hendene til bestefar husker! Gir du ham garn og pinner, begynner de å gå av seg selv. Klikk, klikk, klikk. Han trenger ikke se en gang.\n\nI går strikket han en genser til meg. Den fikk tre ermer.\n\n«Oi», sa jeg.\n\nBestefar så på genseren. Så så han på meg. Så begynte han å le, og da måtte jeg le også, helt til vi hadde vondt i magen.\n\n«Den siste er til en venn», sa han.\n\nJeg har den på nå. Den tredje armen henger foran på magen. Når jeg savner bestefar slik han var før, stikker jeg hånda inn der. Det er varmt, og det er nesten som å holde ham i hånda.", sp: [V("Hva er **demens**?", "En sykdom der minnene forsvinner", "En slags strikking|At man trenger briller", "Mamma forklarer det i det andre avsnittet."), V("Hva er det bestefar fortsatt kan?", "Strikke", "Alle navnene|Hvilken dag det er", "«Hendene til bestefar husker!»"), V("Hva var rart med genseren?", "Den hadde tre ermer", "Den var for liten|Den hadde ingen farge", "Det står: «Den fikk tre ermer.»"), V("Hva slags følelser er det i denne teksten?", "Både trist og varmt", "Bare morsomt|Mest skummelt", "Det er trist at bestefar glemmer, men de er glade i hverandre og ler sammen.", "Hva kjenner du når du leser slutten?"), V("Hva bruker barnet den tredje armen til?", "Å kjenne at bestefar er nær", "Å gjemme godteri|Å låne den bort til en venn", "«Det er nesten som å holde ham i hånda.»")] },
  { t: "Verdens korteste tale", e: "🎤", x: "Sindre skulle holde foredrag om edderkopper. Han hadde øvd foran speilet, foran katten og foran en litt lei storesøster. Han kunne alt om åtte bein og silketråd.\n\nMen da han sto foran klassen, var hodet tomt. Tretti øyne så på ham. Tunga var tørr som sagflis. Klokka på veggen tikket.\n\n«Edderkopper», sa Sindre. «De ... har bein.»\n\nNoen fniste. Sindre kjente at det brant bak øynene.\n\nDa kom det noe ned fra taket. Sakte. I en tynn, blank tråd. En liten, brun edderkopp landet midt på papiret hans.\n\nFrida på første rad skrek. To gutter hoppet opp på stolene. Men Sindre bøyde seg fram. «Det er en husedderkopp», sa han. «Dere kan være helt rolige. Hun er mye reddere for oss. Se her! Tråden kommer ut bak på kroppen. Den er sterkere enn en ståltråd som veier like mye.»\n\nDa det ringte ut, hadde han snakket i tjue minutter.\n\n«Var du nervøs?» spurte læreren.\n\n«Ja», sa Sindre. «Men så fikk jeg hjelp av en ekspert.» Han bar papiret forsiktig bort til vinduet og slapp eksperten ut.", sp: [V("Hva var problemet da Sindre skulle begynne?", "Han var så nervøs at han glemte alt", "Han hadde ikke øvd|Han var redd for edderkopper", "Han hadde øvd mye, men «hodet var tomt»."), V("Hva betyr «det brant bak øynene»?", "Han holdt på å gråte", "Han hadde feber|Han var trøtt", "Det er en vanlig måte å si at tårene er på vei."), V("Hvorfor klarte han å snakke til slutt?", "Han tenkte på edderkoppen, ikke på seg selv", "Klassen gikk ut|Læreren leste for ham", "Da han fikk vise fram noe han kunne, glemte han å være nervøs.", "Hva så Sindre på da han begynte å snakke?"), V("Hvem var **eksperten**?", "Edderkoppen", "Læreren|Storesøsteren", "Han slapp eksperten ut av vinduet. Det var edderkoppen!"), { type: "tall", sp: "Hvor mange var det som så på Sindre?", svar: 15, maks: 3, hint: "Det står hvor mange øyne det var. Hvor mange øyne har hver person?", losning: "Det var tretti øyne, og hver har to. 30 : 2 = **15**." }] },
  { t: "Vaffelkrigen", e: "🧇", x: "Hvert år på sommerfesten solgte familien Lund vafler. Hvert år solgte de alene. Men i år hadde familien Rahman satt opp et bord tvers overfor. På skiltet sto det **Samosa**.\n\n«Det er **vår** plass», hvisket Tiril Lund. Hun skrudde opp prisen på servietter.\n\n«De stirrer på oss», hvisket Bilal Rahman. Han flyttet bordet én meter nærmere.\n\nSå begynte det. Tiril ropte: «Ferske vafler!» Bilal ropte høyere: «Sprø samosa!» Tiril hang opp ballonger. Bilal satte på musikk. Ingen hadde tid til å selge noe, og køen gikk bort til pølsene.\n\nDa kom regnet. Det kom så plutselig at Tirils telt klappet sammen som en paraply. Røre og syltetøy fløt utover.\n\nBilal så på henne. Så løftet han på duken sin. «Kom inn, da!» ropte han.\n\nUnder bordet var det trangt og tørt. Tiril hadde reddet fire vafler. Bilal hadde fem samosaer. De byttet. Så la Bilal en samosa **inni** en vaffel, mest for å tulle. De tok en bit hver. De så på hverandre.\n\nNeste år var det bare ett bord. Køen gikk helt ned til brygga.", sp: [V("Hva var det de to kranglet om, uten å si det?", "Hvem som skulle selge mest", "Hvem som hadde finest navn|Hvem som eide brygga", "De prøvde å overgå hverandre med rop, ballonger og musikk."), V("Hvem tjente på krangelen?", "De som solgte pølser", "Tiril|Bilal", "Det står: «køen gikk bort til pølsene»."), V("Hvorfor sluttet de å krangle?", "Regnet gjorde at de måtte hjelpe hverandre", "Foreldrene kjeftet|Det ble mørkt", "Tirils telt falt sammen, og Bilal lot henne komme inn under bordet."), V("Hvorfor var det bare ett bord neste år?", "De solgte mat sammen", "Den ene familien flyttet|Regnet hadde tatt det andre", "Samosaen inni vaffelen var så god at de slo seg sammen.", "Hva skjedde da de smakte?"), RK("Sett det i rekkefølge.", "Bilal setter opp bord|De roper om kapp|Teltet klapper sammen|De bytter mat", "Først kom bordet, så ropingen, så regnet, og så byttet de.")] }
];
ferdighet({
  id: "l4-fortelling", fag: "lesing", trinn: 4, kap: "Fortellinger", navn: "Lengre fortellinger", ikon: "📖", om: "Les om en heis som gikk sidelengs, og jenta som tente fyret.", faa: 8, antall: 8, lang: true,
  forklar: () => [
    { t: "Lange tekster leser du best i **biter**. Stopp etter hvert avsnitt og spør: Hva skjedde nå?", f: F.svg(300, 130, [0, 1, 2].map(i => A.inn(`<rect x="20" y="${6 + i * 42}" width="170" height="32" rx="8" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/><path d="M32 ${16 + i * 42}h140M32 ${27 + i * 42}h100" stroke="${FARGE[FREK[i]]}" stroke-width="4" stroke-linecap="round"/><text x="230" y="${32 + i * 42}" font-size="28" text-anchor="middle">🤔</text>`, .2 + i * .6)).join("")) },
    { t: "Noen svar står **i teksten**. Andre står **mellom linjene**. Da må du bruke spor.", f: kort([["👀", "står der"], ["🕵️", "spor"], ["🧠", "tenk selv"]], { s: 21 }) },
    { t: "Eksempel: «Bra forsøk!» ropte Ingrid, men hun **så ned i gresset**. Da skjønner du at hun ikke helt mente det.", f: side(["«Bra forsøk!» ropte Ingrid,", ["men hun så ned i gresset."]], { d: .9 }) },
    { t: "Legg merke til **sammenligninger**. «Vinden ulte som en flokk ulver.» Det er ingen ulver der, men du **hører** vinden.", f: kort([["🌬️", "vind"], "=", ["🐺", "uling"]]) },
    { t: "Slutten er ofte viktigst. Spør: Hvem har **forandret seg**, og hvorfor?", f: snakk([["😨", "Ikke sett meg i mål!"], ["😎", "Kan jeg stå i mål?"]]) }
  ],
  oppgave: (n, r) => lesT(FORT4, n, r, 4, .75)
});

const FAB4 = [
  { t: "Skilpadda som sa ja", e: "🐢", x: "Skilpadda var så snill at hun aldri sa nei. «Kan du passe egget mitt?» spurte trosten. «Ja», sa skilpadda. «Kan du bære nøttene mine?» spurte ekornet. «Ja da.» Snart hadde hun et egg, elleve nøtter, en paraply og tre sovende mus på ryggen.\n\nSå begynte det å regne. Skilpadda ville trekke seg inn i skallet, men det var fullt av andres ting.\n\n«Nei», sa hun prøvende. Det var et rart ord. Hun sa det en gang til, litt høyere. «NEI. Nå må dere hente tingene deres.»\n\nDyrene kom. Ingen var sinte. «Du kunne jo bare ha sagt fra», sa ekornet.", m: "Det er lov å si nei", mf: "Man skal aldri hjelpe andre|Skilpadder er late", sp: [V("Hvorfor fikk ikke skilpadda plass i skallet?", "Det var fullt av andres ting", "Hun hadde vokst|Musene hadde låst det", "Hun hadde sagt ja til å passe på alt mulig."), V("Hvordan reagerte de andre dyrene?", "De var ikke sinte", "De ble rasende|De begynte å gråte", "Det står: «Ingen var sinte.»")] },
  { t: "Påfuglen og gjerdesmetten", e: "🦚", x: "Påfuglen bredte ut halen. «Se på meg!» sa han. «Jeg har hundre øyne av gull og blått. Du, lille gjerdesmett, er brun som jord.»\n\n«Det stemmer», sa gjerdesmetten og fortsatte å plukke lus av et blad.\n\nDa kom reven. Gjerdesmetten satt helt stille. Hun så ut som en liten jordklump, og reven gikk rett forbi. Men påfuglen lyste som en lykt. Han måtte løpe for livet, og reven satt igjen med munnen full av halefjær.\n\nOm kvelden kom påfuglen haltende hjem. «Lille venn», sa han, «hvor kan man få kjøpt brunt?»", m: "Det som ser best ut, er ikke alltid best", mf: "Den som løper, taper|Alle bør ha lang hale", sp: [V("Hvorfor fant ikke reven gjerdesmetten?", "Hun lignet på jorda rundt seg", "Hun fløy bort|Hun gjemte seg bak påfuglen", "Hun satt stille og så ut som en jordklump."), V("Hva mente påfuglen med at han ville kjøpe brunt?", "Han ville heller være godt gjemt enn vakker", "Han skulle male huset|Han ville gi en gave", "Nå forsto han at det kan være lurt å ikke synes.")] },
  { t: "Kråka og de to nøttene", e: "🐦‍⬛", x: "Kråka hadde en nøtt i nebbet. Da fikk hun øye på en til, som lå og blinket på en stein.\n\n«To er bedre enn én», tenkte kråka. Hun åpnet nebbet for å ta den også. Plopp! Den første nøtta falt i elva.\n\n«Pytt», sa kråka og hoppet bort til steinen. Men det som blinket, var ingen nøtt. Det var en knapp.\n\nNå satt hun der uten mat. På en grein satt en meis og spiste på et lite frø. «God middag?» spurte kråka.\n\n«Liten», sa meisen. «Men den er i magen.»", m: "Er du for grådig, kan du miste det du har", mf: "Knapper er bedre enn mat|Man bør alltid ha to av alt", sp: [V("Hvorfor mistet kråka nøtta?", "Hun åpnet nebbet for å ta en til", "Meisen stjal den|Det blåste", "Hun kunne ikke holde på den ene og ta den andre samtidig."), V("Hva var det som blinket?", "En knapp", "En nøtt|Et frø", "Det var ikke mat i det hele tatt.")] },
  { t: "Bjørnen som visste alt", e: "🐻", x: "Bjørnen var størst i skogen, og derfor trodde han at han visste mest. «Isen er trygg», sa han en dag i mars og pekte på vannet.\n\n«Vent», sa ei lita mus. «Jeg bor her ved kanten. Jeg hører at isen synger om natta. Det betyr at den er tynn.»\n\n«Hva vet vel ei mus om is?» lo bjørnen og gikk utpå.\n\nKnak.\n\nDyrene måtte bruke resten av dagen på å dra ham opp. Bjørnen satt i flere timer og skalv under et teppe. «Du», sa han til slutt til musa. «Hva mer er det isen synger?»", m: "Hør på dem som har greie på det, selv om de er små", mf: "Store dyr kan ikke gå på is|Man skal ikke stole på mus", sp: [V("Hvordan visste musa at isen var tynn?", "Hun hørte lydene i isen", "Hun hadde gått på den|Hun leste det på et skilt", "Hun bodde ved kanten og hørte isen «synge»."), V("Hva hadde bjørnen lært til slutt?", "Å spørre og lytte", "Å svømme|Å synge", "Nå vil han vite hva mer musa kan fortelle.")] },
  { t: "Mauren og den store steinen", e: "🐜", x: "En stein hadde rullet ned på stien til maurtua. Mauren Tilla dyttet. Steinen sto stille. Hun dyttet til hun ble svimmel. «Jeg klarer det selv», pustet hun, da de andre spurte om de skulle hjelpe.\n\nDa kvelden kom, satt Tilla og gråt. En gammel maur slo seg ned ved siden av. «Vet du hvor sterk du er?» spurte han. «Du kan løfte mye mer enn du veier selv.»\n\n«Men ikke steinen», snufset Tilla.\n\n«Nei. For du har glemt å bruke **alle** kreftene dine», sa han. «De andre er også dine krefter.»\n\nNeste morgen dyttet tusen maur. Steinen trillet av sted som en ert.", m: "Sammen klarer vi mer", mf: "Den som gråter, får viljen sin|Steiner er lette", sp: [V("Hva sa Tilla da de andre tilbød hjelp?", "At hun klarte det selv", "Ja takk|At de var for små", "Det står i det første avsnittet."), V("Hva mente den gamle mauren med «alle kreftene dine»?", "At hun kunne be om hjelp", "At hun måtte trene mer|At hun ikke var sterk nok", "Han sier: «De andre er også dine krefter.»")] },
  { t: "Reven som sa i morgen", e: "🦊", x: "Reven lånte ti blåbær av haren. «Du får dem igjen i morgen», lovte han. Neste dag sa han: «I morgen.» Slik gikk det hele uka.\n\nSå lånte han kongler av ekornet og fisk av oteren. «I morgen», sa han til dem også.\n\nSå kom vinteren. Reven var sulten og banket på hos haren. «Kan jeg få låne en gulrot?»\n\n«Ja visst», sa haren vennlig. «Den skal du få.»\n\nReven rakte fram poten.\n\n«I morgen», sa haren og lukket døra.", m: "Holder du ikke det du lover, slutter folk å stole på deg", mf: "Man skal aldri låne bort noe|Harer har ikke gulrøtter", sp: [V("Hva gjorde reven galt?", "Han ga aldri noe tilbake", "Han stjal om natta|Han spiste for lite", "Han sa alltid «i morgen», men den dagen kom aldri."), V("Hvorfor svarte haren «i morgen»?", "Han ga reven det samme svaret som han selv hadde fått", "Han måtte handle først|Han hadde glemt hvor gulroten lå", "Haren brukte revens egne ord mot ham.")] },
  { t: "Musa og løvetannen", e: "🌼", x: "Musa plantet et løvetannfrø. Etter fem minutter gravde hun det opp for å se om det vokste. Det gjorde det ikke. Hun plantet det igjen.\n\nEtter fem minutter gravde hun det opp på nytt. Slik holdt hun på til hun var svart på nesa.\n\n«Frøet er ødelagt!» klagde hun til meitemarken.\n\n«Frøet er helt fint», sa meitemarken. «Men det blir jo aldri ferdig med å våkne når du vekker det hele tida.»\n\nMusa satte seg på potene sine. Det var fryktelig vanskelig. Hun talte skyer. Hun talte sauer. Hun sovnet.\n\nEn morgen kilte det henne under haka. Der sto det en grønn spire.", m: "Gode ting trenger tid", mf: "Man bør vekke frø ofte|Meitemark er dårlige hjelpere", sp: [V("Hvorfor vokste ikke frøet i begynnelsen?", "Musa gravde det opp hele tida", "Det var ødelagt|Det var for varmt", "Meitemarken forklarer det: Hun vekket det hele tida."), V("Hvorfor satte musa seg på potene sine?", "For å la være å grave", "For å bli varm|For å skjule at de var skitne", "Da kunne hun ikke bruke dem til å grave.")] },
  { t: "Løven som ikke turte", e: "🦁", x: "Hver natt var det en skummel lyd bak åsen. «Hu-hu-huuu!» Dyrene samlet seg hos løven. «Gå og se hva det er, du som er så modig!» sa de.\n\nLøven ble varm i ansiktet. «Jeg ... er redd for mørket», sa han lavt.\n\nDet ble helt stille. Så sa sebraen: «Jeg også.» «Og jeg», sa nesehornet. «Jeg har aldri turt å si det», sa elefanten.\n\nDa tok de hverandre i halene og gikk sammen, alle fire. Bak åsen satt en liten ugleunge som hadde mistet mora si. «Hu-hu», gråt den.\n\nDe satt hos den til mora kom. Og ingen av dem husket å være redde.", m: "Det er modig å si at man er redd", mf: "Løver er ikke redde for noe|Man skal ikke gå ut om natta", sp: [V("Hva var den skumle lyden?", "En ugleunge som gråt", "En ulv|Vinden", "Ungen hadde mistet mora si."), V("Hva skjedde da løven sa at han var redd?", "De andre torde å si det samme", "De lo av ham|De gikk hver til sitt", "Sebraen, nesehornet og elefanten sa at de også var redde.")] }
];
ferdighet({
  id: "l4-fabel", fag: "lesing", trinn: 4, kap: "Fortellinger", navn: "Fabler", ikon: "🦊", om: "Korte fortellinger om dyr som egentlig handler om oss mennesker.", faa: 8, antall: 8,
  forklar: () => [
    { t: "En **fabel** er en kort fortelling der **dyr snakker** og tenker som mennesker.", f: snakk([["🐢", "Jeg klarer aldri å si nei."], ["🐿️", "Du kunne jo bare sagt fra!"]]) },
    { t: "Dyrene har ofte **én** tydelig egenskap. Reven er lur, påfuglen skryter, og mauren jobber hardt.", f: kort([["🦊", "lur"], ["🦚", "skryter"], ["🐜", "flittig"]], { s: 22 }) },
    { t: "Fabelen vil lære oss noe. Det kaller vi **moralen**.", f: kort([["🐾", "fabel"], "→", ["💡", [["moral", "rod"]]]]) },
    { t: "Slik finner du moralen: Hva gjorde dyret galt? Hvordan gikk det? Hva bør **vi** gjøre i stedet?", f: F.brikker(["Hva var galt?"], { s: 22 }) + F.brikker(["Hvordan gikk det?"], { s: 22, farger: ["bla"] }) + F.brikker(["Hva lærer vi?"], { s: 22, farger: ["gronn"] }) },
    { t: "Pass på: Moralen handler ikke om dyret. «Kråker bør ikke spise nøtter» er feil. «Ikke vær for **grådig**» passer for alle.", f: side(["✗ Kråker bør ikke spise nøtter.", ["✓ Ikke vær for grådig."]]) }
  ],
  oppgave: (n, r) => { const f = r.av(FAB4); return { passasje: { tittel: f.t, tekst: f.x, fig: em(f.e) }, deler: [...f.sp, V("Hva er **moralen** i fabelen?", f.m, f.mf, `«${f.m}.» Det passer til det som skjedde, og det gjelder også for mennesker.`, "Hva gikk galt, og hva kan vi lære av det?")] }; }
});

// egenskap | tekst som viser den | to egenskaper som ikke passer
const PERS4 = linjer(`modig|Alle lo av den nye gutten. Nora gikk rett bort, stilte seg ved siden av ham og sa: «Nå er det nok!»|feig|lat
raus|Det var bare én bolle igjen. Omar delte den i fem og tok den minste biten selv.|gjerrig|frekk
sjenert|Da læreren sa navnet hennes, ble Emilie rød i ansiktet og så ned i pulten.|skrytete|sint
nysgjerrig|Sigve kikket under steinen, bak steinen og til slutt inni hulla ved siden av steinen.|trøtt|gjerrig
tålmodig|Lillesøster knyttet skoene. Det tok elleve minutter. Selma smilte og ventet.|hissig|redd
hissig|Brikken falt. Jonas slo i bordet så hele spillet spratt, og smelte igjen døra.|rolig|sjenert
glemsom|Tante Rut lette etter brillene i en halv time. De satt på nesa hennes.|nøyaktig|streng
hjelpsom|Før bestemor fikk reist seg, hadde Amina båret inn alle posene.|egoistisk|glemsom
ærlig|Ingen hadde sett det. Likevel gikk Leo til naboen og sa: «Det var jeg som knuste ruta.»|falsk|lat
skrytete|«Jeg er best i alt», sa Kevin. «Egentlig burde jeg ha en statue.»|beskjeden|redd
lat|Katten måtte mates. Didrik ropte på mamma fra sofaen. Matskåla sto en halv meter unna.|flittig|modig
sta|«Nei», sa Ylva. Regnet hølja ned. «Jeg trenger **ikke** jakke», sa hun, mens vannet rant ned i skoene.|føyelig|raus
høflig|Matti holdt døra åpen for tre fremmede, sa «vær så god» og ventet på tur.|frekk|glemsom
omsorgsfull|Fuglungen skalv. Hanna varmet den mellom hendene og våket over den hele natta.|kald|skrytete
sjalu|Alle ville se på den nye babyen. Mathilde satte seg mellom dem og sa høyt: «Jeg kan også gråte!»|tålmodig|modig
kreativ|Iver fant en ødelagt paraply, to skruer og en sokk. Etter en time var det blitt en flaggermus.|kjedelig|sint
forsiktig|Johanne stakk først én tå i vannet. Så gikk hun ut igjen og leste skiltet en gang til.|vågal|frekk
vågal|Mens de andre så på hvor høyt det var, hadde Kasper alt hoppet.|forsiktig|sjenert
rettferdig|«Alle skal få like lang tid», sa Zofia og stilte klokka før de begynte.|urettferdig|lat
pålitelig|«Jeg kommer klokka sju», sa Ibrahim. Ett minutt på sju ringte det på døra. Slik var det alltid.|upålitelig|sjalu
flittig|Mens de andre badet, øvde Synne på gangetabellen. Da de kom tilbake, holdt hun fortsatt på.|lat|glemsom
optimistisk|Båten lakk, og det regnet. «Så fint!» sa onkel. «Da får vi både badet og dusjet!»|pessimistisk|sjalu
pessimistisk|«Det blir sikkert regn», sa Ulrik og så opp på den helt blå himmelen.|optimistisk|vågal
egoistisk|Det var én drikkeflaske igjen på turen. Vetle drakk den opp og sa ingenting til de andre.|raus|sjenert
hovmodig|«Jeg snakker ikke med vanlige folk», sa kongen til kokken som hadde laget maten hans.|ydmyk|hjelpsom
lur|Alle lette etter nøkkelen. Mina spurte heller: «Hvem brukte den sist?»|dum|hissig`);
const PGR4 = {}; Object.entries({ a: "raus|hjelpsom|høflig|omsorgsfull|rettferdig|tålmodig|pålitelig|flittig", m: "modig|vågal", c: "sjenert|forsiktig|pessimistisk", d: "hissig|skrytete|lat|sta|sjalu|egoistisk|hovmodig", e: "glemsom", f: "kreativ|lur|nysgjerrig", o: "optimistisk" }).forEach(([g, l]) => deler(l).forEach(x => { PGR4[x] = g; }));
ferdighet({
  id: "l4-person", fag: "lesing", trinn: 4, kap: "Fortellinger", navn: "Hvordan er personen?", ikon: "🎭", om: "Forfattere viser hvordan folk er, uten å si det rett ut.",
  forklar: () => [
    { t: "En forfatter kan skrive: «Omar var **snill**.» Men det er mye finere å **vise** det.", f: side(["Omar delte bollen i fem", ["og tok den minste biten selv."]], { d: .9 }) },
    { t: "Se på hva personen **gjør**, hva personen **sier**, og hvordan de andre **reagerer**.", f: kort([["🏃", "gjør"], ["💬", "sier"], ["👀", "de andre"]], { s: 23 }) },
    { t: "Så finner du et ord som passer. Han ga bort mest og tok minst selv. Da er han **raus**.", f: kort([["🥯", "deler"], "→", ["🎁", [["raus", "rod"]]]]) },
    { t: "Her er noen gode ord å kunne. Kjenner du en som er **sta**?", f: F.tabell([["raus", "gir gjerne til andre"], ["sta", "gir seg ikke"], ["sjenert", "litt redd for å bli sett"], ["hissig", "blir fort sint"], ["beskjeden", "skryter ikke"]]) },
    { t: "Pass på: Folk kan **si** én ting og **gjøre** noe annet. Stol mest på det de gjør!", f: snakk([["😬", "Jeg er ikke redd!"], ["🫣", "(gjemmer seg bak pappa)"]]) }
  ],
  oppgave(n, r) {
    const l = vindu(PERS4, n, .5), v = r.av(l), [o, t, a, b] = v, hint = "Hva gjør personen? Hvordan ville du beskrevet en som gjør slik?";
    const g = PGR4[o]; // feilsvarene er tekster fra grupper som ikke kan forveksles med denne
    if (n >= 3 && g && r.sjanse(.4)) { const f = []; r.bland(PERS4).forEach(x => { const h = PGR4[x[0]]; if (h && f.length < 2 && h !== g && !f.some(y => PGR4[y[0]] === h) && !/^(am|ma)$/.test(g + h)) f.push(x); }); return { type: "valg", sp: `Hvilken tekst viser en person som er **${o}**?`, svar: t, feil: f.map(x => x[1]), hint: "Les én tekst om gangen. Hva gjør personen der?", losning: `Den riktige teksten viser at personen er **${o}**. De andre viser noen som er ${f.map(x => x[0]).join(" og ")}.` }; }
    return { type: "valg", sp: "Hvilket ord passer på personen?", fig: storT(t, 21), svar: o, feil: [a, b], hint, losning: `Se på det personen gjør. Det passer til ordet **${o}**.` };
  }
});

/* ---------- Fakta og nyheter ---------- */
const FAG4 = [
  { t: "Vannets lange reise", e: "💧", x: "Vannet du drakk i dag, kan en gang ha vært i magen til en dinosaur. Vannet på jorda blir nemlig brukt om igjen og om igjen. Det kaller vi **vannets kretsløp**.\n\nReisen starter ofte i havet. Sola varmer opp vannet, og noe av det blir til usynlig **vanndamp** som stiger til værs. Vi sier at vannet **fordamper**. Det samme skjer med en våt genser på tørkesnora.\n\nHøyt oppe er det kaldt. Der blir dampen til bitte små dråper igjen, og dråpene samler seg i skyer. Når dråpene blir store og tunge nok, faller de ned som regn, snø eller hagl. Dette heter **nedbør**.\n\nNoe av vannet renner i bekker og elver tilbake til havet. Noe siver ned i jorda, der røttene til trær og planter suger det opp. Og noe havner i drikkevannet vårt.\n\nMesteparten av vannet på jorda er salt havvann, som vi ikke kan drikke. Bare en liten del er ferskvann, og mye av det er frosset til is. Derfor er det lurt å ta godt vare på det rene vannet vi har.", sp: [V("Hva får vannet til å fordampe?", "Varmen fra sola", "Saltet i havet|Kulda i lufta", "Det står: «Sola varmer opp vannet, og noe av det blir til usynlig vanndamp.»"), RK("Hva skjer i vannets kretsløp?", "Vannet fordamper|Dampen blir til skyer|Det regner|Vannet renner til havet", "Først varmer sola vannet, så blir det skyer, så regner det, og så renner vannet til havet igjen."), V("Hva er **nedbør**?", "Regn, snø og hagl", "Bekker og elver|Vanndamp", "Det står i det tredje avsnittet."), V("Hvorfor kan vannet ha vært hos en dinosaur?", "Det samme vannet brukes om igjen", "Dinosaurene laget vannet|Vann blir aldri gammelt i flaske", "Vannet går i ring: hav, luft, sky, regn og hav igjen."), V("Hvorfor må vi ta vare på ferskvannet?", "Det finnes bare litt av det", "Det er farlig|Det er for kaldt", "Mesteparten av vannet er salt, og mye av resten er is.")] },
  { t: "Blåhvalen", e: "🐋", x: "Blåhvalen er det største dyret som noen gang har levd, så vidt vi vet. Den er større enn alle dinosaurene vi kjenner. Den kan bli rundt tretti meter lang. Det er like mye som to lange busser etter hverandre!\n\nSelv om den lever i havet, er ikke hvalen en fisk. Den er et **pattedyr**, akkurat som deg. Den føder levende unger, gir dem melk og må opp til overflaten for å puste. Når den puster ut, står det en høy søyle av damp opp fra toppen av hodet.\n\nDet største dyret spiser noe av det minste. Maten heter **krill** og ligner bittesmå reker. Blåhvalen har ingen tenner. I stedet har den **barder**, som henger ned som en børste i munnen. Den fyller munnen med vann og presser det ut gjennom bardene. Krillen blir igjen. På én dag kan den spise flere tusen kilo.\n\nBlåhvalen lager svært dype lyder. Lydene kan høres mange mil unna under vann.\n\nFør i tida ble det fanget så mange blåhvaler at de nesten forsvant. I dag er de fredet. Det blir sakte flere av dem, men de er fortsatt sjeldne.", sp: [V("Hvorfor er ikke blåhvalen en fisk?", "Den puster luft og gir ungene melk", "Den er for stor|Den spiser krill", "Den er et pattedyr. Det føder levende unger, gir dem melk og puster luft."), V("Hva bruker den bardene til?", "Å sile krill ut av vannet", "Å tygge maten|Å svømme fortere", "Vannet presses ut gjennom bardene, og krillen blir igjen."), V("Hva betyr det at blåhvalene er **fredet**?", "Det er forbudt å fange dem", "De bor i en dyrehage|De er rolige og snille", "Det ble fanget så mange at de nesten forsvant. Nå er det ikke lov lenger."), V("Hva er det som er rart med maten til blåhvalen?", "Det største dyret spiser noe av det minste", "Den spiser bare én gang i året|Den spiser fugler", "Krill ligner bittesmå reker."), JN("Finnes det mange blåhvaler i dag?", false, "Nei. De blir flere, men de er fortsatt sjeldne.")] },
  { t: "Månen, naboen vår", e: "🌕", x: "Månen er den nærmeste naboen vår i verdensrommet. Likevel er det omtrent 384 000 kilometer dit. Skulle du kjørt dit i hundre kilometer i timen, dag og natt uten stopp, ville turen tatt mer enn fem måneder.\n\nMånen lyser ikke selv. Lyset du ser, kommer fra sola og treffer månen, omtrent som en lommelykt som lyser på en ball. Mens månen går rundt jorda, ser vi ulike deler av den lyse siden. Derfor ser den noen ganger ut som en rund ost og andre ganger som en tynn negl.\n\nPå månen er det ingen luft, ingen vind og ikke noe vær. Fotspor i støvet kan bli liggende i millioner av år. Der er også **tyngdekraften** svakere. Kan du hoppe en halv meter her hjemme, kan du hoppe rundt tre meter på månen!\n\nI juli 1969 gikk mennesker på månen for aller første gang. Til sammen har tolv personer gått der oppe. De tok med seg flere hundre kilo stein hjem, slik at forskere kunne finne ut hvordan månen ble til.", sp: [V("Hvor kommer lyset fra månen egentlig fra?", "Sola", "Månen selv|Stjernene", "Det står: «Månen lyser ikke selv.» Lyset kommer fra sola."), V("Hvorfor blir fotspor liggende så lenge?", "Det er ingen vind eller regn", "Støvet er av lim|Noen passer på dem", "Det er ingen luft, ingen vind og ikke noe vær."), V("Hvorfor kan du hoppe høyere på månen?", "Tyngdekraften er svakere", "Bakken er myk|Romdrakten har motor", "Månen drar mindre på deg enn jorda gjør."), { type: "tall", sp: "Hvor mange mennesker har gått på månen?", svar: 12, maks: 2, hint: HT, losning: "Det står: «Til sammen har **tolv** personer gått der oppe.»" }, V("Hvorfor tok de med stein hjem?", "Forskere ville lære om månen", "Den var av gull|De skulle bygge hus", "De ville finne ut hvordan månen ble til.")] },
  { t: "Vikingskipene", e: "🛶", x: "For over tusen år siden kunne ingen i Europa seile som vikingene. Hemmeligheten var skipene.\n\nSkipene ble bygd av lange planker som lå litt over hverandre, som taksteiner. Plankene ble naglet sammen med jern. Det gjorde skroget både lett og bøyelig, så det kunne gli over bølgene i stedet for å bli knust. For å gjøre båten tett stappet de inn ull med tjære på.\n\nSkipene var også **grunne**. De stakk ikke dypt ned i vannet. Derfor kunne de seile over havet den ene dagen og opp ei smal elv den neste. De kunne dras rett opp på ei strand. Var det vind, brukte de seil. Var det stille, rodde de.\n\nVikingene brukte skipene til å handle, til å plyndre og til å finne nytt land. De kom til Island, Grønland og helt til Nord-Amerika.\n\nMektige folk kunne bli begravet i skipene sine. I 1904 gravde man ut **Osebergskipet** ved Tønsberg. I graven lå to kvinner, sammen med senger, sleder, ei vogn og mye annet. Leira hadde passet så godt på skipet at vi kan se det i dag.", sp: [V("Hva gjorde at skipene tålte store bølger?", "De var lette og bøyelige", "De var tunge og stive|De var laget av jern", "Skroget kunne gli over bølgene i stedet for å bli knust."), V("Hvorfor var det en fordel at skipene var **grunne**?", "De kunne seile opp elver", "De kunne dykke|De ble varmere", "De stakk ikke dypt, så de gikk ikke på grunn i smale elver."), FL("Hva brukte vikingene skipene til?", "Å handle|Å plyndre|Å finne nytt land", "Å fiske etter blåhval|Å kjøre om kapp", "Det står i det fjerde avsnittet."), V("Hvem lå i Osebergskipet?", "To kvinner", "En konge|Tretti roere", "Det står: «I graven lå to kvinner.»"), V("Hva gjorde de når det ikke blåste?", "De rodde", "De svømte|De ventet i flere uker", "Det står: «Var det stille, rodde de.»")] },
  { t: "Slik blir strømmen til", e: "💡", x: "Du trykker på bryteren, og lyset kommer på. Men hvor kommer strømmen fra?\n\nI Norge kommer det meste av strømmen fra **vann**. Høyt oppe i fjellet samler regn og smeltet snø seg i store innsjøer. Mange av dem er demmet opp med en høy mur, slik at vannet ikke renner ut med en gang. Et slikt vann kalles et **magasin**.\n\nFra magasinet går vannet i et rør ned gjennom fjellet. Jo lenger det faller, jo større fart får det. Nederst treffer vannet et stort hjul som heter **turbin**. Hjulet snurrer rundt, og det driver en maskin som lager strøm. Den heter **generator**. Den virker litt som en sykkeldynamo: Når noe snurrer, blir det lys.\n\nEtterpå renner vannet videre til havet. Ingenting er brukt opp. Vannet er like rent som før.\n\nStrømmen reiser i tykke ledninger gjennom landet, helt fram til stikkontakten din. Vi får også strøm fra vind og sol. Vannkraft har likevel en stor fordel: Vi kan spare vannet bak muren til en kald vinterdag, når alle vil ha det varmt samtidig.", sp: [V("Hva heter hjulet som vannet treffer?", "Turbin", "Generator|Magasin", "Det står: «... et stort hjul som heter **turbin**»."), RK("Hvilken vei går det?", "Regn samler seg i fjellet|Vannet faller i et rør|Turbinen snurrer|Strøm går i ledninger", "Vannet samles, faller, snurrer hjulet, og så kommer strømmen."), V("Hvorfor bygger man en mur foran innsjøen?", "For å spare vannet til senere", "For å holde fisken inne|For å gjøre vannet rent", "Da renner ikke vannet ut med en gang."), V("Hva skjer med vannet når strømmen er laget?", "Det renner videre", "Det blir borte|Det blir til damp", "Det står: «Etterpå renner vannet videre til havet.»"), V("Hvorfor er det lurt å spare vann til vinteren?", "Da bruker folk mest strøm", "Da regner det mest|Da er vannet varmt", "Når det er kaldt, vil alle ha det varmt samtidig.")] },
  { t: "Hjernen, kroppens sjef", e: "🧠", x: "Hjernen din veier litt over ett kilo og kjennes ut som myk gelé. Likevel er den sjefen over alt du gjør.\n\nInni hjernen er det milliarder av **nerveceller**. De sender beskjeder til hverandre med små støt av strøm. Kommer det en ball mot deg, går det beskjed fra øynene til hjernen og videre til musklene på under et sekund: Ta imot!\n\nHjernen er delt i to halvdeler. Den venstre halvdelen styrer stort sett høyre side av kroppen, og den høyre styrer venstre side.\n\nNår du øver på noe nytt, lager nervecellene nye stier mellom seg. Tenk på en sti i høyt gress. Første gang er den vanskelig å gå. Men jo oftere du går der, jo lettere blir den. Derfor hjelper det å øve litt hver dag.\n\nHjernen bruker mye energi, omtrent en femdel av det du spiser. Den trenger også søvn. Om natta rydder den opp og lagrer det viktigste du har lært. Så hvis noen sier at du må legge deg, kan du svare: «Ja, hjernen min skal på jobb!»", sp: [V("Hvordan sender nervecellene beskjeder?", "Med små støt av strøm", "Med lyd|Gjennom maten", "Det står i det andre avsnittet."), V("Du løfter **høyre** hånd. Hvilken del av hjernen styrer det?", "Venstre halvdel", "Høyre halvdel|Ingen av dem", "Den venstre halvdelen styrer stort sett høyre side av kroppen."), V("Hva skal stien i gresset forklare?", "At øving gjør ting lettere", "At hjernen er grønn|At man må gå tur", "Når du går stien ofte, blir den lett. Slik er det med det du øver på også."), V("Hva gjør hjernen om natta?", "Rydder og lagrer det du har lært", "Slår seg helt av|Vokser til dobbelt størrelse", "Det står i det siste avsnittet."), V("Hvorfor er slutten av teksten morsom?", "Det høres ut som man går på jobb når man sover", "Hjernen er en ekte sjef med slips|Man skal ikke legge seg", "Hjernen jobber faktisk mens vi sover.")] },
  { t: "Kappløpet til Sydpolen", e: "🐧", x: "For litt over hundre år siden hadde ingen mennesker vært på Sydpolen. To menn bestemte seg for å bli den første. Den ene var nordmannen **Roald Amundsen**. Den andre var engelskmannen **Robert Scott**.\n\nDe valgte helt ulike måter å reise på. Amundsen hadde lært av inuittene i nord. Han brukte klær av skinn, ski og hundesleder. Folkene hans la ut mat langs ruta på forhånd, og de merket stedene godt med flagg.\n\nScott hadde med hester og motorsleder. Men motorene sluttet å virke i kulda, og hestene sank ned i snøen. Til slutt måtte mennene dra de tunge sledene selv.\n\nDen 14. desember 1911 satte Amundsen og fire andre det norske flagget på Sydpolen. Da Scott kom fram fem uker senere, sto det et norsk telt der. Inni lå det et brev.\n\nAmundsen kom trygt hjem. Scott og de fire han hadde med seg, døde av kulde og sult på vei tilbake.\n\nFolk snakker om turen ennå. Den viser hvor viktig det er å **planlegge**, og å lære av dem som kjenner naturen best.", sp: [V("Hvem kom først til Sydpolen?", "Amundsen", "Scott|Inuittene", "Han kom fram den 14. desember 1911."), SO("Hvem brukte hva?", "Amundsen|Scott", "Hunder|Ski og skinnklær||Hester|Motorsleder", "Amundsen brukte det han hadde lært av inuittene. Scott hadde hester og motorsleder."), V("Hva gikk galt med motorsledene?", "De tålte ikke kulda", "De gikk for fort|Hundene ødela dem", "Det står: «Motorene sluttet å virke i kulda.»"), V("Hva fant Scott på Sydpolen?", "Et norsk telt med brev", "Ingenting|Ei hytte med varm mat", "Amundsen hadde vært der fem uker før."), V("Hva mener forfatteren at vi kan lære?", "God planlegging er viktig", "Hester liker snø|Man må ha dyrt utstyr", "Det står i det siste avsnittet.")] },
  { t: "Bilder i stein", e: "🦌", x: "I Alta, langt nord i Norge, er det tusenvis av bilder hogd inn i fjellet. Noen av dem er rundt sju tusen år gamle. De kalles **helleristninger**.\n\nFolkene som laget dem, hadde ikke jern. De brukte harde steiner og hogg, prikk for prikk. Vi ser rein, elg, bjørn, fisk, båter og mennesker på jakt. Noen av menneskene ser ut til å danse.\n\nDen gangen sto havet høyere enn i dag. Folk hogg bildene nede ved stranda. Siden har landet hevet seg, og nå ligger de eldste bildene høyest oppe. Slik kan forskerne finne ut omtrent hvor gamle bildene er.\n\nMen hvorfor laget de bildene? Det vet ingen helt sikkert. Kanskje fortalte de om jakt og reiser. Kanskje var de en del av religionen. Kanskje ville noen bare vise hvem de var.\n\nBildene lå lenge gjemt under mose og jord. På 1970-tallet ble de funnet igjen. I dag kommer det folk fra hele verden for å se dem. Det er ikke lov å tråkke på dem eller riste inn sitt eget navn. Så gamle hilsener må vi passe godt på.", sp: [V("Hva er **helleristninger**?", "Bilder hogd i stein", "Malerier på papir|Gamle båter", "Det står i det første avsnittet."), V("Hvor finner man de eldste bildene i Alta?", "Høyest oppe", "Under vann|Nede ved stranda", "Landet har hevet seg, så de eldste bildene ligger høyest."), V("Hva er forskerne **usikre** på?", "Hvorfor bildene ble laget", "Hvor bildene er|Hva slags dyr det er", "Det står: «Det vet ingen helt sikkert.»"), V("Hvilket ord viser at forfatteren gjetter?", "Kanskje", "Tusenvis|Derfor", "Tre setninger begynner med «Kanskje». Da vet vi at det ikke er sikkert."), V("Hvem er det som sender «gamle hilsener»?", "Folk som levde for tusener av år siden", "Turistene|Forskerne", "Bildene er som en hilsen fra dem som laget dem.")] }
];
ferdighet({
  id: "l4-fagtekst", fag: "lesing", trinn: 4, kap: "Fakta og nyheter", navn: "Fagtekster", ikon: "🔬", om: "Les om blåhvalen, hjernen og kappløpet til Sydpolen.", faa: 8, antall: 8, lang: true,
  forklar: () => [
    { t: "En **fagtekst** lærer deg noe. Før du leser: Se på tittelen og bildet. Hva **vet** du alt?", f: snakk([["🧒", "Hvaler er digre!"], ["🐋", "Ja! Og hva mer?"]]) },
    { t: "Ord med **tykk skrift** er viktige. Som regel blir de forklart rett etterpå.", f: side(["Maten heter krill", ["og ligner bittesmå reker."]], { d: .8 }) },
    { t: "Lag et **tankekart** mens du leser: tema i midten, og én gren for hvert avsnitt.", f: F.svg(320, 170, [[60, 34, "mat"], [260, 34, "kroppen"], [60, 142, "lyder"], [260, 142, "fredet"]].map(([x, y, t], i) => A.tegn(`<path d="M160 88L${x} ${y}" stroke="${FARGE[FREK[i]]}" stroke-width="5" stroke-linecap="round"/>`, .5 + i * .6, .5) + A.inn(`<rect x="${x - 50}" y="${y - 18}" width="100" height="36" rx="12" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + F.tx(x, y + 7, t, { s: 19 }), .8 + i * .6)).join("") + `<ellipse cx="160" cy="88" rx="62" ry="26" fill="${FARGE.gul}" stroke="${FARGE.ink}" stroke-width="2.5"/>` + F.tx(160, 95, "blåhval", { s: 21, f: "#1d1a2f" })) },
    { t: "Et fagord du ikke kan? Se etter **som heter**, **det betyr** eller **kalles** i nærheten.", f: F.brikker(["som heter", "kalles", "det betyr"], { s: 20 }) },
    { t: "Til slutt: Fortell høyt **tre ting** du lærte. Klarer du det, har du forstått teksten.", f: kort([["1️⃣"], ["2️⃣"], ["3️⃣"]]) }
  ],
  oppgave: (n, r) => lesT(FAG4, n, r, 4, .75)
});

const AVIS4 = [
  { t: "Ku stoppet toget", e: "🐄", x: "**Fjordposten, tirsdag 4. juni**\n\n**Ei ku på vandring gjorde at 120 passasjerer kom for sent på jobb i går.**\n\nKua Dagros sto midt på skinnene da morgentoget kom kjørende ved Nedre Li klokka halv åtte. Togføreren fikk heldigvis bremset i tide.\n\n– Hun bare sto der og tygde, forteller togfører Samira Haugen. – Jeg tutet, men hun så på meg som om det var **jeg** som var i veien.\n\nBonde Per Li hadde glemt å lukke ei grind kvelden før. Det tok nesten en time før Dagros var tilbake på beitet. Bonden lokket henne av skinnene med ei bøtte epler.\n\n– Jeg er lei for det, sier Li. – I morgen kommer jeg til stasjonen med gratis melk til alle.\n\nIngen kom til skade.", sp: [V("Hvorfor stoppet toget?", "Det sto ei ku på skinnene", "Det var tomt for strøm|Togføreren var syk", "Det står i overskriften og i det første avsnittet."), V("Når på dagen skjedde det?", "Om morgenen", "Midt på dagen|Om natta", "Klokka var halv åtte, og det var morgentoget."), V("Hvorfor var kua ute?", "Grinda var ikke lukket", "Hun hoppet over gjerdet|Noen stjal henne", "Bonden hadde glemt å lukke ei grind."), V("Hva står først i en nyhet?", "Det aller viktigste", "Det som skjedde til slutt|Hva journalisten mener", "Ingressen, altså den tykke teksten øverst, sier det viktigste: hvem, hva og når."), V("Hvilken dag skjedde det?", "Mandag", "Tirsdag|Onsdag", "Avisa er fra tirsdag, og det skjedde «i går».", "Hvilken dag kom avisa? Hva betyr «i går» da?")] },
  { t: "Fant sverd på jordet", e: "⚔️", x: "**Dalbladet, 21. mai**\n\n**Emil (9) trodde han hadde funnet et gammelt rør. Det viste seg å være et sverd fra vikingtida.**\n\nEmil Nguyen hjalp bestefar med å plukke stein på jordet da han snublet i noe rustent.\n\n– Jeg skulle akkurat til å kaste det på steinhaugen, sier han. – Men så syntes jeg det lignet på et håndtak.\n\nBestefar ringte museet, og dagen etter kom arkeolog Ruth Olsen.\n\n– Sverdet er rundt tusen år gammelt, sier hun. – Emil gjorde helt riktig. Han lot det ligge og sa fra. Da kan vi se hva mer som finnes i jorda.\n\nNå skal sverdet renses. Det tar flere måneder. Etterpå blir det stilt ut på museet, med navnet til Emil på skiltet.\n\n– Jeg skal lete mer i morgen, sier finneren.", sp: [V("Hva trodde Emil først at det var?", "Et rør", "Et sverd|En stein", "Det står i den tykke teksten øverst."), V("Hva gjorde Emil riktig?", "Han lot det ligge og sa fra", "Han vasket det|Han tok det med på skolen", "Det sier arkeologen."), V("Hva gjør en **arkeolog**?", "Undersøker gamle ting i jorda", "Selger sverd|Dyrker poteter", "Ruth Olsen kom fra museet for å se på funnet.", "Hvorfor kom Ruth Olsen til jordet?"), V("Hvem er **finneren**?", "Emil", "Bestefar|Ruth Olsen", "Det var Emil som fant sverdet."), V("Når kan folk se sverdet?", "Om noen måneder", "I morgen|Aldri", "Først skal det renses, og det tar flere måneder.")] },
  { t: "Bygde hotell for bier", e: "🐝", x: "**Skoleavisa, mai**\n\n**Elevene i 4B har bygd et hotell med 300 rom. Men ingen mennesker får bo der.**\n\nHotellet står i skolehagen og er bygd av gamle planker, tomme bambusrør og kongler. Gjestene er **ville bier**, og de har alt begynt å flytte inn.\n\n– Mange tror at alle bier bor i en bikube, sier Jasmin i 4B. – Men de fleste biene i Norge bor alene. De trenger små hull å legge egg i.\n\nLærer Knut Moe forteller at det er blitt færre steder å bo for bier, fordi vi rydder bort døde trær og gammelt gress.\n\n– Uten bier får vi færre epler, bær og blomster, sier han.\n\nVil du hjelpe til? 4B har tre råd: La en liten del av plenen få gro. Plant blomster. Og **ikke** forstyrr gjestene mens de sover.", sp: [V("Hva slags hotell er det?", "Et sted der ville bier kan bo", "Et hotell for foreldre|Ei hytte for elevene", "Gjestene er ville bier."), V("Hva tror mange feil om bier?", "At alle bor i bikuber", "At de lager honning|At de liker blomster", "Jasmin sier at de fleste biene i Norge bor alene."), FL("Hva er hotellet bygd av?", "Planker|Bambusrør|Kongler", "Glass|Murstein", "Det står i det andre avsnittet."), V("Hvorfor er det blitt færre steder å bo?", "Vi rydder bort døde trær og gammelt gress", "Hotellene er fulle|Biene har flyttet til byen", "Det forteller læreren."), V("Hvilket av disse er et råd fra 4B?", "La litt av plenen få gro", "Klipp plenen ofte|Vekk biene om morgenen", "Rådene står helt til slutt.")] },
  { t: "Ny pannekakerekord", e: "🥞", x: "**Grendeposten, søndag 12. mars**\n\n**412 pannekaker ble stekt på fire timer da idrettslaget slo sin egen rekord i går.**\n\nMålet var 350. Det var antallet de klarte i fjor.\n\n– Vi var redde for at vi skulle gå tom for egg, sier leder Aud Vik. – Så kom naboen med ei trillebår full. Han har veldig mange høner.\n\nTolv voksne og tjue barn stekte, rørte og vasket opp. Det eneste uhellet skjedde da en pannekake ble hengende fast i taket.\n\n– Den henger der ennå, sier Malik (8). – Vi har kalt den Månen.\n\nPengene skal gå til nye ski som alle kan låne gratis. Idrettslaget fikk inn 8 240 kroner.\n\nNeste år vil de prøve å steke 500.", sp: [{ type: "tall", sp: "Hvor mange pannekaker var rekorden før?", svar: 350, maks: 3, hint: "Hvor mange klarte de i fjor?", losning: "Målet var 350, for det var antallet de klarte i fjor." }, V("Hva skal pengene brukes til?", "Ski til utlån", "Flere høner|Et nytt tak", "Det står: «Pengene skal gå til nye ski som alle kan låne gratis.»"), V("De var redde for å gå tom for egg. Hvem hjalp dem?", "En nabo med mange høner", "Malik|Lederen", "Naboen kom med ei trillebår full av egg.", "Hvem har mange høner?"), V("Hva er **Månen**?", "En pannekake i taket", "Ei høne|Ei lampe", "Pannekaken henger rundt og gul i taket."), V("Hvilken dag ble rekorden slått?", "Lørdag", "Søndag|Mandag", "Avisa er fra søndag, og det skjedde «i går».", "Hvilken dag kom avisa? Hva er «i går» da?")] },
  { t: "Intervju: Hun vasker haier", e: "🦈", x: "**Vi har møtt Rosa Lindgren (34), som er dykker på et akvarium.**\n\n**Hva gjør du på jobben?**\nJeg vasker glasset i den store tanken, fra innsiden. Så mater jeg dyrene og ser etter om noen er syke.\n\n**Er det haier der inne?**\nJa, fire stykker. De er mer interessert i fisken enn i meg.\n\n**Har du aldri vært redd?**\nJo, én gang. Men det var ikke haien sin skyld. En skilpadde bet meg i svømmeføttene. Den trodde nok det var salat.\n\n**Hva er det beste med jobben?**\nStillheten. Under vann ringer aldri telefonen.\n\n**Hva må man kunne for å bli som deg?**\nDu må ha dykkerkurs, og så må du være tålmodig. Dyra bestemmer farten.\n\n**Hva slags farge har svømmeføttene dine?**\nNå er de svarte. De grønne ga jeg bort.", sp: [V("Hvor vasker Rosa glasset fra?", "Fra innsiden", "Fra utsiden|Fra taket", "Hun sier: «Jeg vasker glasset i den store tanken, fra innsiden.»"), V("Hvilket dyr bet henne?", "Ei skilpadde", "En hai|En krabbe", "Skilpadda bet i svømmeføttene."), V("Hvorfor byttet hun til svarte svømmeføtter?", "De grønne lignet på salat", "Svart er finere|De grønne var for små", "Skilpadda trodde de grønne svømmeføttene var mat.", "Hva trodde skilpadda at svømmeføttene var?"), V("Hvordan ser du at dette er et **intervju**?", "Det er spørsmål og svar", "Det rimer|Det er en liste med ting du trenger", "Journalisten spør, og Rosa svarer."), V("Hva mener Rosa med at «dyra bestemmer farten»?", "At man ikke må stresse dyrene", "At haiene svømmer fort|At dyrene kjører bil", "Derfor må man være tålmodig.")] },
  { t: "Intervju: Forfatteren", e: "✍️", x: "**Tuva og Hassan i 4A har snakket med barnebokforfatter Bjørn Aas.**\n\n**Hvor får du ideene dine fra?**\nFra bussen! Jeg hører på hva folk sier, og så lurer jeg på hva som skjedde før og etterpå.\n\n**Hvor lang tid tar det å skrive ei bok?**\nDen korteste tok tre uker. Den lengste tok seks år.\n\n**Hva gjør du når du ikke kommer på noe?**\nDa skriver jeg «Jeg kommer ikke på noe» helt til det blir så kjedelig at hodet finner på noe annet.\n\n**Var du flink til å skrive på skolen?**\nNei! Jeg har dysleksi, så bokstavene hoppet rundt. Læreren min skrev ned historiene mens jeg fortalte. Det glemmer jeg aldri.\n\n**Hva er ditt beste råd?**\nLes mye. Og vis teksten din til noen som tør å si at noe er kjedelig.\n\n**Er dette intervjuet kjedelig?**\nIkke nå lenger.", sp: [V("Hvor får Bjørn ideer?", "På bussen", "På skolen|I drømme", "Det står i det første svaret."), V("Hvem hjalp ham da han var liten?", "Læreren", "Bussjåføren|Broren", "Læreren skrev ned historiene mens han fortalte."), V("Hva gjør han når han står fast?", "Skriver likevel", "Går og legger seg|Slutter med boka", "Han skriver «Jeg kommer ikke på noe» til hodet finner på noe annet."), V("Hva viser det at han har dysleksi og er forfatter?", "Man kan bli god selv om det er vanskelig", "At alle forfattere har dysleksi|At skriving er lett", "Han syntes bokstavene var vanskelige, men skriver bøker i dag."), V("Hvem stiller spørsmålene?", "Tuva og Hassan", "Bjørn Aas|Læreren", "Det står øverst.")] },
  { t: "Intervju: Hun som passer på snøen", e: "🏔️", x: "**Snøskred kan være livsfarlige. Elle Haugli (41) er med på å varsle når det er fare.**\n\n**Hvordan vet du om det kan gå et skred?**\nJeg graver et hull i snøen og ser på lagene. Det er som ei kake. Hvis det er et løst lag langt nede, kan hele toppen skli av.\n\n**Er det vanskelig å si om det blir skred?**\nJa. Vi kan ikke vite det helt sikkert. Men vi kan si om faren er stor eller liten.\n\n**Hva skal barn passe på?**\nIkke lek i eller under bratte bakker når det er mye ny snø. Hør på voksne som har sjekket varselet.\n\n**Hender det at folk ikke hører på deg?**\nDessverre. Noen sier: «Det har aldri gått skred her før.» Men snøen husker ikke hva den gjorde i fjor.\n\n**Liker du snø når du har fri?**\nJeg elsker det. Da bygger jeg snøhuler med tantebarna mine. På flat mark, langt fra bratte bakker!", sp: [V("Hva sammenligner hun snøen med?", "Ei kake", "Et teppe|Sukker", "Snøen har lag, akkurat som ei kake."), V("Hvilket lag gjør at det kan gå skred?", "Et løst lag langt nede", "Et hardt lag øverst|Et lag med is på toppen", "Er det løst nede, kan alt over skli av."), V("Hvorfor bygger hun snøhuler på **flat mark**?", "Der er det trygt for skred", "Der er det varmest|Der er snøen hvitest", "Skred går i bratte bakker.", "Hva sa hun om bratte bakker?"), V("Hva mener hun med at «snøen ikke husker»?", "Det kan gå skred selv om det ikke har gjort det før", "Snø er dum|Snøen smelter om våren", "Hun vil at folk skal se på faren **nå**."), JN("Kan hun vite helt sikkert at det blir skred?", false, "Nei. Hun sier at de bare kan si om faren er stor eller liten.")] },
  { t: "Intervju: Verdens tøffeste bestemor?", e: "🛹", x: "**Gerd Solberg (78) begynte med rullebrett i fjor. Nå er hun i parken tre ganger i uka.**\n\n**Hvorfor begynte du?**\nBarnebarnet mitt sa at jeg var for gammel. Da måtte jeg jo.\n\n**Hva sa familien?**\nSønnen min sa «mamma, nei!». Barnebarnet sa «bestemor, ja!». Jeg hørte på den yngste.\n\n**Har du slått deg?**\nJeg brakk lillefingeren i høst. Men det skjedde da jeg skrelte en kålrot og mistet den på hånda. Rullebrettet var uskyldig.\n\n**Hvilket utstyr bruker du?**\nHjelm, knebeskyttere, håndleddsbeskyttere og et par gode briller.\n\n**Hva vil du si til andre på din alder?**\nBegynn i det små. Jeg brukte to måneder på bare å stå stille på brettet.\n\n**Hva er det neste du vil lære?**\nTromme. Men ikke si det til naboen.", sp: [V("Hvorfor begynte Gerd med rullebrett?", "Barnebarnet sa hun var for gammel", "Legen sa det var sunt|Hun vant et brett", "Hun sier: «Da måtte jeg jo.»"), V("Hvordan brakk hun lillefingeren?", "Hun mistet en kålrot på den", "Hun falt av brettet|Hun kolliderte med naboen", "Hun sier at «rullebrettet var uskyldig»."), V("Hvem er **den yngste** som hun hørte på?", "Barnebarnet", "Sønnen|Naboen", "Det var barnebarnet som sa «bestemor, ja!»."), V("Hvorfor skal vi ikke si det til naboen?", "Trommer bråker", "Naboen vil låne brettet|Naboen er redd for kålrot", "Naboen blir kanskje ikke så glad for støyen.", "Hvordan er det å bo ved siden av en som øver på tromme?"), V("Hvilket ord passer på Gerd?", "Vågal", "Sjenert|Lat", "Hun prøver noe nytt og litt skummelt i en alder av 78 år.")] }
];
ferdighet({
  id: "l4-avis", fag: "lesing", trinn: 4, kap: "Fakta og nyheter", navn: "Nyheter og intervjuer", ikon: "📰", om: "Les avisa: ei ku på skinnene, et sverd på jordet og ei bestemor på rullebrett.", faa: 8, antall: 8, lang: true,
  forklar: () => [
    { t: "Avisa forteller om noe som har **skjedd**. Øverst står **overskriften**. Den skal gjøre deg nysgjerrig.", f: side(["120 passasjerer kom for sent ..."], { tittel: "Ku stoppet toget" }) },
    { t: "Under kommer **ingressen**, ofte med tykk skrift. Der står det aller viktigste.", f: side([["Ei ku på vandring gjorde at 120"], ["passasjerer kom for sent på jobb."]], { tittel: "Ku stoppet toget", d: .5 }) },
    { t: "En god nyhet svarer på fem spørsmål: **hvem, hva, hvor, når** og **hvorfor**.", f: F.brikker(["hvem", "hva", "hvor", "når", "hvorfor"], { s: 19 }) },
    { t: "En strek (–) foran setningen betyr at **noen snakker**. Etterpå står det hvem.", f: side([["– Hun bare sto der og tygde,"], "forteller togfører Samira Haugen."], { d: .7 }) },
    { t: "I et **intervju** stiller journalisten spørsmål, og en annen svarer.", f: snakk([["🎤", "Er du aldri redd?"], ["🤿", "Jo, for skilpadder!"]]) }
  ],
  oppgave: (n, r) => lesT(AVIS4, n, r, 4, .75)
});

const BRUK4 = [
  { t: "Robotstøvsugeren Støvball 3", e: "🤖", x: "**Før første gang**\nLad roboten i fire timer. Lampa lyser rødt mens den lader, og grønt når den er klar.\n\n**Slik starter du**\n1. Rydd bort leker, ledninger og sokker fra gulvet.\n2. Sett roboten midt på gulvet.\n3. Trykk én gang på PÅ. Trykk to ganger hvis du vil ha stille gang.\n4. Roboten finner selv tilbake til laderen.\n\n**Hvis noe er galt**\n**Roboten går i ring:** Det sitter hår i det venstre hjulet. Ta det ut.\n**Roboten piper tre ganger:** Støvbeholderen er full. Tøm den.\n**Roboten står stille og blinker blått:** Den sitter fast. Løft den opp og sett den ned et annet sted.\n\n**Advarsel:** Roboten tåler ikke vann. Den skal aldri brukes på badet eller ute.", sp: [V("Lampa lyser **rødt**. Hva betyr det?", "Den lader", "Den er klar|Den er full", "Det står: «Lampa lyser rødt mens den lader.»"), V("Roboten piper tre ganger. Hva gjør du?", "Tømmer støvbeholderen", "Setter den til lading|Vasker den med vann", "Tre pip betyr at støvbeholderen er full."), V("Babyen sover. Hvordan starter du roboten?", "Trykker to ganger på PÅ", "Trykker én gang på PÅ|Bærer den til badet", "To trykk gir **stille gang**.", "Hva trenger du når babyen sover?"), V("Hvor kan du **ikke** bruke den?", "På badet", "I stua|På soverommet", "Den tåler ikke vann."), V("Hvorfor må du rydde bort sokker først?", "Roboten kan sette seg fast i dem", "Roboten vasker dem|Sokker er dyre", "Leker, ledninger og sokker kan sette seg fast.")] },
  { t: "Hodelykta Lynx", e: "🔦", x: "**Bryteren har fire trinn:**\n1 trykk: svakt lys (varer 40 timer)\n2 trykk: sterkt lys (varer 5 timer)\n3 trykk: rødt lys, så du ikke blender andre\n4 trykk: av\n\n**Blinkende nødlys:** Hold knappen inne i tre sekunder.\n\n**Batteri:** Åpne lokket bak med en mynt. Legg i tre batterier. Pluss (+) skal peke mot lampa. Batteriene varer kortere i kulda. Ha derfor lykta innenfor jakka når du ikke bruker den om vinteren.\n\n**Viktig**\nSe aldri rett inn i det sterke lyset.\nLykta tåler regn, men den kan ikke være med under vann.\nGamle batterier skal **ikke** i søpla. Lever dem i butikken.", sp: [{ type: "tall", sp: "Hvor mange ganger trykker du for å få rødt lys?", svar: 3, maks: 1, hint: "Se i lista øverst.", losning: "3 trykk gir rødt lys." }, V("Du skal på en lang tur og vil spare batteriet. Hva velger du?", "Svakt lys", "Sterkt lys|Nødlys", "Svakt lys varer i 40 timer. Sterkt lys varer bare i 5."), V("Hva betyr det å **blende** noen?", "Å lyse dem i øynene så de ikke ser", "Å blande dem sammen|Å gi dem lykta", "Rødt lys er mildere for øynene."), V("Hvorfor skal lykta være innenfor jakka om vinteren?", "Batteriene varer lenger når de er varme", "Så du ikke mister den|Så den ikke blir våt", "Det står: «Batteriene varer kortere i kulda.»"), V("Hvor skal de gamle batteriene?", "Til butikken", "I søpla|I vannet", "Det står helt til slutt.")] },
  { t: "Slik setter du opp teltet", e: "⛺", x: "**I posen:** innertelt, yttertelt, to lange stenger, tolv plugger og fire snorer\n\n1. Finn et flatt sted. Fjern steiner og kongler. Ikke velg en grop, for der samler regnvannet seg.\n2. Bre ut innerteltet, og fest en plugg i hvert hjørne.\n3. Sett sammen stengene. **Skyv** dem gjennom kanalene. Drar du, går de fra hverandre.\n4. Reis teltet. Dette går lettest når dere er to.\n5. Legg ytterteltet over. Døra skal vende bort fra vinden.\n6. Stram snorene.\n\n**Når du pakker sammen:** Ryst teltet, og la det tørke. Et vått telt som ligger i posen, begynner å mugne.\n\n**Mangler det noe?** Send oss et bilde av det du har. Vi sender deg delene gratis de to første årene.", sp: [V("Hvorfor er en grop et dårlig sted?", "Regnvannet samler seg der", "Det er for mye vind|Det er for mange steiner", "Det står i punkt 1."), V("Hva skjer hvis du **drar** i stengene?", "De går fra hverandre", "Teltet blir større|De knekker alltid", "Du skal skyve dem gjennom kanalene."), V("Hvilken vei skal døra være?", "Bort fra vinden", "Mot vinden|Mot veien", "Det står i punkt 5. Da blåser det ikke rett inn."), { type: "tall", sp: "Du bruker fire plugger i punkt 2. Hvor mange er igjen?", svar: 8, maks: 2, hint: "Hvor mange plugger ligger det i posen?", losning: "Det er tolv plugger i posen. 12 − 4 = **8**." }, V("Hvorfor skal teltet tørke før du pakker det bort?", "Ellers mugner det", "Ellers krymper det|Ellers blir det for tungt å selge", "Det står under «Når du pakker sammen».")] },
  { t: "Regler: Reven og hønene", e: "🐔", x: "**Et spill for to. Tid:** cirka ti minutter\n\n**Du trenger:** et rutebrett med 8 x 8 ruter, én svart brikke (reven) og tolv hvite brikker (hønene).\n\n**Start:** Hønene stilles opp på de tolv svarte rutene nærmest den ene spilleren. Reven velger selv en svart rute på motsatt side.\n\n**Slik flytter dere**\nReven begynner. Alle brikker går på skrå, én rute om gangen.\nReven kan gå både fram og tilbake.\nHønene kan bare gå framover.\nReven kan hoppe over ei høne hvis ruta bak er tom. Da er høna tatt ut av spillet.\n\n**Hvem vinner?**\nReven vinner når det er færre enn fire høner igjen.\nHønene vinner når reven ikke kan flytte.\n\n**Tips til hønene:** Hold dere tett sammen!", sp: [V("Hvem begynner?", "Reven", "Hønene|Den yngste", "Det står: «Reven begynner.»"), V("Hva kan reven gjøre som hønene ikke kan?", "Gå bakover", "Gå på skrå|Gå én rute", "Reven kan gå både fram og tilbake. Hønene kan bare gå framover."), V("Det er **tre** høner igjen. Hvem har vunnet?", "Reven", "Hønene|Ingen ennå", "Tre er færre enn fire. Da vinner reven.", "Hva betyr «færre enn fire»?"), V("Hvorfor bør hønene holde seg tett sammen?", "Da er det ingen tom rute å hoppe til", "Da blir de varme|Da går de fortere", "Reven kan bare hoppe hvis ruta bak høna er tom."), V("Hvordan kan hønene vinne?", "Ved å stenge reven inne", "Ved å ta reven|Ved å nå fram til kanten", "Hønene vinner når reven ikke kan flytte.")] },
  { t: "Vekkerklokka Hanegal", e: "⏰", x: "**Stille klokka:** Hold KLOKKE inne til tallene blinker. Trykk på PLUSS eller MINUS. Trykk på KLOKKE en gang til når tida er riktig.\n\n**Stille vekking:** Hold VEKK inne til du ser ei lita bjelle. Velg tid med PLUSS og MINUS. Trykk på VEKK igjen.\n\n**Når klokka ringer**\nTrykk på hodet til hanen, så får du ti minutter til. Dette kan du gjøre tre ganger. Etter det må du trykke på **begge føttene samtidig** for å få den stille.\n\n**Bare på hverdager?** Trykk på VEKK to ganger. Da ringer den ikke lørdag og søndag.\n\n**Ofte stilte spørsmål**\n«Hanen galer midt på natta!» Du har trolig byttet om dag og natt. Sjekk at det står 07.00 og ikke 19.00.\n«Skjermen er svart.» Skift batteri. Klokka må stilles på nytt etterpå.", sp: [V("Hvilken knapp bruker du for å bestemme når du skal vekkes?", "VEKK", "KLOKKE|Hodet til hanen", "Det står under «Stille vekking»."), V("Du vil sove ti minutter til. Hva gjør du?", "Trykker på hodet til hanen", "Trykker på føttene|Tar ut batteriet", "Hodet gir ti minutter til."), V("Hva skjer hvis du trykker på VEKK to ganger?", "Den ringer ikke i helga", "Den ringer to ganger|Den slår seg av for alltid", "Da ringer den bare på hverdager."), V("Du har fått ti minutter ekstra tre ganger. Hva må du gjøre nå?", "Trykke på begge føttene", "Trykke på hodet igjen|Ringe butikken", "Hodet virker bare tre ganger."), V("Skjermen var svart, og du har skiftet batteri. Hva må du huske?", "Å stille klokka på nytt", "Å lade den|Å kjøpe ny hane", "Det står helt til slutt.")] },
  { t: "Lånekort på biblioteket", e: "📚", x: "**Slik får du lånekort**\nDu må ha fylt seks år. Ta med en voksen første gang, så lager vi kortet mens dere venter. Det er gratis.\n\n**Slik låner du**\n1. Legg kortet på den grønne plata.\n2. Legg alle bøkene i en bunke ved siden av. Maskinen ser hele bunken.\n3. Se på skjermen at antallet stemmer.\n4. Trykk FERDIG, og ta kvitteringen.\n\n**Hvor lenge?**\nBøker: fire uker\nFilmer og spill: én uke\nDu kan låne én gang til hvis ingen andre venter på boka.\n\n**Kom du for sent?** Barn betaler ikke gebyr. Men blir boka borte, må den erstattes.\n\n**Mistet kortet?** Si fra med en gang, så ingen andre kan låne på det.", sp: [V("Hva trenger du første gang?", "En voksen", "Penger|Ei bok", "Det står: «Ta med en voksen første gang.»"), V("Du låner et spill. Når må du levere det?", "Etter én uke", "Etter fire uker|Neste dag", "Filmer og spill kan du ha i én uke."), V("Når kan du **ikke** låne boka én gang til?", "Når noen andre venter på den", "Når det er lørdag|Når du er under tolv år", "Du kan låne den igjen «hvis ingen andre venter på boka»."), V("Hva betyr det at boka må **erstattes**?", "At du må betale eller skaffe en ny", "At den må leses på nytt|At den må lappes", "Er boka borte, må biblioteket få en ny."), V("Hvorfor bør du si fra med en gang hvis kortet er borte?", "Andre kan låne på det", "Det koster mye|Bøkene blir borte", "Det står helt til slutt.")] }
];
ferdighet({
  id: "l4-bruk", fag: "lesing", trinn: 4, kap: "Fakta og nyheter", navn: "Bruksanvisninger", ikon: "🛠️", om: "Hva gjør du når robotstøvsugeren går i ring? Finn svaret fort.", faa: 6, antall: 8, lang: true,
  forklar: () => [
    { t: "En **bruksanvisning** leser du ikke fra start til slutt. Du **slår opp** det du trenger.", f: kort([["❓", "problem"], "→", ["🔎", "let"], "→", ["✅", "gjør det"]], { s: 21 }) },
    { t: "Se på **overskriftene** først. De er som skilt på en vei.", f: F.brikker(["Slik starter du"], { s: 22, farger: ["gronn"] }) + F.brikker(["Hvis noe er galt"], { s: 22, farger: ["bla"] }) + F.brikker(["Advarsel"], { s: 22 }) },
    { t: "Eksempel: Roboten **piper tre ganger**. Da går du rett til «Hvis noe er galt» og leter etter ordet **piper**.", f: side(["Går i ring: Ta ut håret.", ["Piper tre ganger: Tøm beholderen."], "Blinker blått: Løft den opp."], { tittel: "Hvis noe er galt" }) },
    { t: "Legg merke til **hvis**, **når** og **aldri**. De små ordene er de viktigste!", f: F.brikker(["hvis", "når", "aldri"], { s: 26 }) },
    { t: "Pass på: Les hele punktet. «Trykk **to** ganger» er ikke det samme som «trykk **én** gang».", f: snakk([["🧒", "Jeg trykket fem ganger!"], ["🤖", "PIP PIP PIP PIP PIP"]]) }
  ],
  oppgave: (n, r) => lesT(BRUK4, n, r, 4, .8)
});

/* ---------- Tenk over teksten ---------- */
// avsnitt | hovedtanke | bare en detalj | ikke riktig
const HOVED4 = linjer(`Maur er sterke. En maur kan bære noe som er mange ganger tyngre enn den selv. Var du like sterk, kunne du løftet en bil!|Maur er svært sterke|Biler er tunge|Maur bor i skogen
Hunder snakker med hele kroppen. Logrer de, er de ofte glade. Legger de ørene bakover, kan de være redde. Viser de tenner, bør du holde avstand.|Hunder viser hva de føler med kroppen|Hunder har tenner|Alle hunder er farlige
Det er lurt å spise frokost. Da får du krefter til å lære og leke. Uten mat blir mange trøtte og sure før klokka er elleve.|Frokost gir deg krefter til dagen|Klokka er elleve|Barn liker ikke frokost
Bestefar har samlet på rare ting hele livet. Han har 40 klokker som ikke går, en støvel fra 1920 og en tann han påstår er fra en ulv.|Bestefar har en samling av rare ting|Støvelen er fra 1920|Bestefar reparerer klokker
Regnskogen er full av liv. Mer enn halvparten av alle slags dyr og planter på land bor der. Mange av dem har vi ikke funnet ennå.|Det finnes veldig mange arter i regnskogen|Det regner i skogen|Alle dyrene i regnskogen er funnet
Før måtte folk vaske klær for hånd i kaldt vann. Det tok en hel dag og ga såre hender. Vaskemaskinen ga folk mye mer fritid.|Vaskemaskinen gjorde livet lettere|Vannet var kaldt|Folk vasket aldri klær før
Refleks kan redde liv. Uten refleks ser bilføreren deg først når du er veldig nær. Med refleks synes du på lang avstand.|Refleks gjør deg synlig i mørket|Biler har lys|Det er farlig å kjøre bil
Mange tror at flaggermus er blinde. Det er de ikke. De ser ganske bra, men i mørket bruker de ørene for å finne fram.|Flaggermus er ikke blinde|Det er mørkt om natta|Flaggermus kan ikke høre
Tomta bak skolen var full av søppel. Så ryddet 5. trinn der hver fredag i ett år. Nå er det en park med benker, trær og en liten dam.|Elevene gjorde en søppeltomt om til en park|Det er en dam i parken|Skolen kaster søppel på tomta
Latter er smittsomt. Når noen ler, får vi lyst til å le selv. Det skjer til og med når vi ikke vet hva de ler av!|Vi ler lett når andre ler|Noen vet ikke hva de ler av|Man blir syk av å le
Kaktusen er bygd for ørkenen. Den tykke stammen lagrer vann. Piggene holder tørste dyr unna, og røttene suger opp selv det minste regnet.|Kaktusen er laget for å klare seg med lite vann|Kaktusen har pigger|Kaktusen trenger mye regn
Søsteren min sier at hun hater fotball. Men hun ser alle kampene, kan navnet på hver spiller og roper høyere enn pappa når det blir mål.|Søsteren min liker egentlig fotball|Pappa roper når det blir mål|Søsteren min spiller på et lag
Plast forsvinner ikke. En pose som havner i sjøen, blir revet i små biter. Bitene blir spist av fisk og fugler, som kan bli syke.|Plast i havet skader dyr|Poser kan rives i biter|Fisk liker plast
Å øve på noe er som å gå på tur. De første skrittene er tyngst. Men plutselig snur du deg og ser hvor langt du er kommet.|Å øve er tungt først, men du kommer framover|Man bør gå mange turer|Det er best å gi opp tidlig
Bier er viktigere enn mange tror. De tar med seg pollen fra blomst til blomst. Uten dem ville vi fått langt færre epler, bær og nøtter.|Vi trenger bier for å få mye av maten vår|Bier flyr mellom blomster|Bier spiser opp eplene våre
Det er ikke så lett å være eldst. Du må hjelpe til mest og si unnskyld først. Men du får også være lengst oppe om kvelden.|Å være eldst har både gode og dårlige sider|De eldste får alltid viljen sin|De yngste må hjelpe til mest
Før i tida brukte sjøfolk stjernene som kart. Nordstjerna står alltid i nord. Fant de den, visste de hvilken vei de skulle seile.|Stjernene hjalp sjøfolk å finne veien|Nordstjerna står i nord|Sjøfolk tegnet kart over byene
Naboen vår hilser aldri. Men da sykkelen min ble stjålet, lette hun etter den i tre timer. Man kan ikke alltid se hvem som er snill.|Noen er snillere enn de virker|Sykkelen ble stjålet|Naboen stjal sykkelen
Katter sover opptil 16 timer i døgnet. Det er ikke latskap. De sparer krefter, for i naturen må de være lynraske når de jakter.|Katter sover mye for å spare krefter|Katter er late dyr|Et døgn har 24 timer
Noen dyr hermer etter andre for å overleve. Blomsterflua har gule og svarte striper som en veps. Fuglene tør ikke spise den, enda den er helt ufarlig.|Noen dyr beskytter seg ved å ligne på farlige dyr|Vepsen er gul og svart|Blomsterflua stikker fugler
Alle på laget ville score. Ingen ville sentre. De tapte 0–9. Uken etter sentret de til hverandre hele kampen, og da vant de.|Laget ble bedre da de samarbeidet|De tapte 0–9|Man må score alle målene selv
Skolen har byttet ut lekser med lesekvart. Elevene velger bok selv. Læreren sier at de aldri har lånt så mange bøker på biblioteket før.|Elevene leser mer når de får velge selv|Biblioteket har mange bøker|Læreren vil ha mer lekser
Tenk deg at jorda var så stor som en fotball. Da ville lufta vi kan puste i, bare vært et lag på et par ark papir. Tenk så lite!|Laget med luft rundt jorda er tynt|En fotball er rund|Vi kan puste i papir
Mormor sier at hun ikke trenger mobil. Hun kjenner alle i gata, vet hvem som er syk og får de siste nyhetene i køen på butikken.|Mormor får vite det hun trenger av folk hun møter|Mormor står i kø|Mormor vil ha ny mobil`);
ferdighet({
  id: "l4-hovedtanke", fag: "lesing", trinn: 4, kap: "Tenk over teksten", navn: "Hva er det viktigste?", ikon: "🎯", om: "Finn hovedtanken i et avsnitt, og skill den fra detaljene.",
  forklar: () => [
    { t: "**Hovedtanken** er det viktigste forfatteren vil si. Alt det andre er **detaljer** som hjelper til.", f: F.svg(300, 150, `<path d="M20 60L150 14l130 46z" fill="${FARGE.rod}" stroke="${FARGE.ink}" stroke-width="3" stroke-linejoin="round"/>` + F.tx(150, 50, "hovedtanke", { s: 20, f: "#fff" }) + [50, 150, 250].map((x, i) => A.inn(`<rect x="${x - 34}" y="62" width="68" height="78" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + F.tx(x, 106, "detalj", { s: 18 }), .4 + i * .5)).join("")) },
    { t: "Tenk på et bord. **Plata** er hovedtanken. **Beina** er detaljene som holder den oppe.", f: F.svg(240, 120, `<rect x="20" y="24" width="200" height="24" rx="6" fill="${FARGE.brun}" stroke="${FARGE.ink}" stroke-width="3"/>` + [44, 184].map((x, i) => A.voks(`<rect x="${x}" y="48" width="14" height="62" fill="${FARGE.gul}" stroke="${FARGE.ink}" stroke-width="3"/>`, "ned", .5 + i * .5, .5)).join("")) },
    { t: "Eksempel: «**Maur er sterke.** En maur kan bære noe som er mange ganger tyngre enn den selv.» Den andre setningen **beviser** den første.", f: side([["Maur er sterke."], "En maur kan bære noe som er", "mange ganger tyngre enn den selv."], { d: .8 }) },
    { t: "Triks: Tenk at du skal fortelle avsnittet til en venn med **én** setning. Hva sier du?", f: snakk([["🧒", "Hva handlet det om?"], ["👧", "At maur er kjempesterke!"]]) },
    { t: "Pass på: Et svar kan være **sant** uten å være hovedtanken. «Biler er tunge» er sant, men det er ikke det teksten vil fortelle.", f: side([["✓ Maur er svært sterke."], "✗ Biler er tunge."]) }
  ],
  oppgave(n, r) {
    const l = vindu(HOVED4, n, .5), [t, h, d, f] = r.av(l), hint = "Hva handler **alle** setningene om?";
    if (n >= 2 && r.sjanse(.3)) return { type: "valg", sp: "Hvilken **overskrift** passer best?", fig: storT(t, 19), svar: h, feil: [f, r.av(HOVED4.filter(x => x[0] !== t))[1]], hint: "Overskriften skal passe til hele avsnittet.", losning: `**${h}** passer til hele avsnittet.` };
    return { type: "valg", sp: "Hva er **hovedtanken**?", fig: storT(t, 19), svar: h, feil: [d, f], hint, hvis: { [d]: `«${d}» er ikke det teksten vil fortelle. Hva handler **alle** setningene om?` }, losning: `**${h}.** Det er dette alle setningene handler om. «${d}» er ikke det viktigste, og «${f}» sier ikke teksten.` };
  }
});

// årsak | virkning | gal årsak | gal virkning
const ARS4 = linjer(`Det regnet hele uka.|Elva gikk over breddene.|Sola skinte hver dag.|Blomstene visnet av tørke.
Sykkelen fikk et spikerhull i dekket.|Vilde måtte trille hele veien hjem.|Sykkelen fikk ny ringeklokke.|Vilde kom hjem før alle andre.
Iver glemte brødet i ovnen.|Det luktet brent i hele huset.|Iver kjøpte et brød.|Brødet ble iskaldt.
Strømmen gikk.|Vi spiste middag med stearinlys.|Vi fikk ny lampe.|Alle lampene lyste.
Hunden åt opp leksene.|Lærer Ås ville nesten ikke tro på Tom.|Hunden sov hele dagen.|Tom fikk ekstra gode lekser.
Isen på vannet var for tynn.|Ingen fikk lov til å gå på skøyter.|Isen var tykk og blank.|Alle gikk på skøyter hele dagen.
Amina øvde på trompet hver dag.|Hun fikk spille solo på konserten.|Amina mistet trompeten.|Hun hadde glemt alle tonene.
Noen hadde latt porten stå åpen.|Sauene gikk rundt i sentrum.|Porten var låst.|Sauene ble stående på beitet.
Det var ingen vind.|Seilbåten lå helt stille.|Det blåste kraftig.|Seilbåten suste av gårde.
Kakefatet sto på kanten av bordet.|Det knuste da katten hoppet opp.|Kakefatet sto trygt i skapet.|Kaka ble større.
Bror min hadde på seg to ulike sko.|Alle på bussen lo.|Bror min gikk barbeint.|Bussen stoppet aldri.
Marius drakk ikke vann på hele turen.|Han fikk vondt i hodet.|Marius drakk fem flasker vann.|Han var aldri tørst.
Det hadde snødd en meter i løpet av natta.|Døra gikk ikke opp.|Det var varmt om natta.|Gresset måtte klippes.
Plantene fikk ikke vann på to uker.|Bladene ble brune og tørre.|Plantene fikk vann hver dag.|Plantene fikk nye, grønne skudd.
Fiolinen var stilt helt feil.|Katten gjemte seg under senga.|Fiolinen lå i kassa si.|Katten danset til den pene musikken.
Leo sa unnskyld og mente det.|De to ble venner igjen.|Leo snakket stygt om vennen.|De kranglet enda mer.
Biene fant ingen blomster.|Det ble lite honning det året.|Enga var full av blomster.|Kuben rant over av honning.
Romdrakten hadde et lite hull.|Astronauten måtte skynde seg inn igjen.|Romdrakten var helt ny og tett.|Astronauten ble ute hele dagen.
Heisen var ute av drift.|Vi måtte bære sofaen opp ni etasjer.|Heisen gikk som den skulle.|Vi var oppe på tjue sekunder.
Yasmin hadde lest boka tre ganger.|Hun kunne svare på alle spørsmålene.|Yasmin hadde aldri åpnet boka.|Hun visste ikke hva den handlet om.
Fuglene fikk ikke ro ved reiret.|De fløy bort og fant et nytt sted.|Det var helt stille rundt reiret.|De ble der og la flere egg.
Kaptein Lund så for lenge på papegøyen.|Skipet gikk på grunn.|Kapteinen så på kartet hele tida.|Skipet kom trygt i havn.
Det var salt i sukkerskåla.|Ingen ville ha mer av kaka.|Kaka var søt og god.|Alle ba om et stykke til.
Folk sluttet å kaste søppel i elva.|Fisken kom tilbake.|Folk kastet mer søppel enn før.|Vannet ble skittent.`);
const TULL4 = deler("Månen er rund.|Mormor liker kaffe.|Naboen heter Per.|Det var tirsdag.|En fisk har finner.|Ti er mer enn ni."); // har aldri noe med saken å gjøre
// setning med ord som binder sammen: riktig ord først
const BIND4 = linjer(`Vi gikk inn … det begynte å regne.|fordi|selv om|derfor
Det var glatt på veien. … kjørte vi sakte.|Derfor|Likevel|Fordi
Jeg er mett, … jeg har alltid plass til is.|men|fordi|derfor
Hun gikk ut uten jakke … det snødde.|selv om|fordi|derfor
Per var syk. … gikk han ikke på skolen.|Derfor|Selv om|Fordi
Du får låne boka … du lover å levere den tilbake.|hvis|derfor|ellers
Vi må skynde oss, … går bussen fra oss.|ellers|fordi|selv om
Katten freste … hunden kom for nær.|fordi|derfor|ellers
Alle var slitne. … gikk de helt til toppen.|Likevel|Fordi|Ellers
Han satte på hjelmen … han syklet av gårde.|før|derfor|ellers
Vi hvisker … babyen sover.|fordi|ellers|derfor
Ta på deg votter, … fryser du på hendene.|ellers|fordi|selv om
Maten var for sterk. … drakk vi mye vann.|Derfor|Fordi|Selv om
Jeg liker å bade … vannet er iskaldt.|selv om|derfor|ellers
Lyset var på, … ingen var hjemme.|men|hvis|derfor
Vi kan bake … det er nok mel igjen.|hvis|ellers|derfor`);
ferdighet({
  id: "l4-arsak", fag: "lesing", trinn: 4, kap: "Tenk over teksten", navn: "Årsak og virkning", ikon: "🎳", om: "Noe skjer fordi noe annet skjedde først. Finn sammenhengen!",
  forklar: () => [
    { t: "**Årsaken** er det som gjør at noe skjer. **Virkningen** er det som skjer etterpå.", f: kort([["🌧️", "årsak"], "→", ["🌊", "virkning"]]) },
    { t: "Tenk på dominobrikker. Den første velter, og **derfor** velter den neste.", f: F.svg(300, 110, `<path d="M10 100h280" stroke="${FARGE.ink}" stroke-width="3"/>` + [40, 90, 140, 190, 240].map((x, i) => { const q = v => `<rect x="${x}" y="40" width="14" height="60" rx="3" fill="${FARGE[FREK[i % FREK.length]]}" stroke="${FARGE.ink}" stroke-width="2.5" transform="rotate(${v} ${x + 14} 100)"/>`; return A.ut(q(0), 1.2 + i * .35, .15) + A.inn(q(i === 4 ? 84 : 48), 1.2 + i * .35, .15); }).join("")) },
    { t: "**Fordi** peker på årsaken: «Elva flommet **fordi** det regnet.» **Derfor** peker på virkningen: «Det regnet. **Derfor** flommet elva.»", f: setn(["Elva flommet ", ["fordi", "rod"], " det regnet."], 24) + setn(["Det regnet. ", ["Derfor", "bla"], " flommet elva."], 24) },
    { t: "Triks: Spør **hvorfor?** Da finner du årsaken. Spør **hva skjedde da?** Da finner du virkningen.", f: F.brikker(["Hvorfor?", "Hva skjedde da?"], { s: 22 }) },
    { t: "Pass på: At noe skjer **etterpå**, betyr ikke at det skjer **på grunn av** det. Hanen galer før sola står opp, men det er ikke hanen som får sola til å stige!", f: snakk([["🐓", "Se! Jeg vekket sola!"], ["☀️", "Eh ... nei."]]) }
  ],
  oppgave(n, r) {
    const l = vindu(ARS4, n, .5), [a, v, fa, fv] = r.av(l), t = r.av([[0, 1], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2, 2, 3]][n - 1]), los = { t: `Først: ${a}\nDerfor: ${v}` };
    if (t === 0) return { type: "valg", sp: "Hva kan være **årsaken**?", fig: storT(v, 22), svar: a, feil: [fa, r.av(TULL4)], hint: "Spør: Hvorfor skjedde dette?", losning: los };
    if (t === 1) return { type: "valg", sp: "Hva blir **virkningen**?", fig: storT(a, 22), svar: v, feil: [fv, r.av(TULL4)], hint: "Spør: Hva skjer da?", losning: los };
    if (t === 2) { const [s, o, f1, f2] = r.av(vindu(BIND4, n, .7)); return { type: "valg", sp: "Hvilket ord binder setningene riktig sammen?", fig: storT(s.replace("…", "_____"), 22), svar: o, feil: [f1, f2], hint: "**Fordi** gir en grunn. **Derfor** forteller hva som ble følgen. **Selv om** og **likevel** betyr at noe er overraskende.", losning: `${s.replace("…", `**${o}**`)}` }; }
    const p = r.trekk(ARS4, 3); return { type: "par", sp: "Hvilken virkning hører til hvilken årsak?", par: p.map(x => [x[0], x[1]]), hint: "Les en årsak, og spør: Hva skjer da?", losning: { t: p.map(x => `${x[0]} Derfor: ${x[1]}`).join("\n") } };
  }
});

// To tekster om samme tema. A og B er navnene på det som sammenlignes.
const SML4 = [
  { t: "Ulv og hund", e: "🐺", x: "**Ulven** er vill og lever i flokk med familien sin. Den jakter på elg og andre dyr. Ulven uler for å snakke med flokken, men bjeffer sjelden. Den holder seg helst unna mennesker.\n\n**Hunden** stammer fra ulven. For mange tusen år siden begynte ulver og mennesker å leve sammen. I dag får hunden maten i skål. Den bjeffer ofte, særlig når postbudet kommer. Akkurat som ulven har den veldig god luktesans og liker å høre til i en gruppe.", k: ["Ulven", "Hunden", "Begge"], g: [["Jakter på elg", "Lever vilt", "Unngår folk"], ["Får mat i skål", "Bjeffer ofte"], ["Har god luktesans", "Vil høre til i en gruppe"]], sp: [V("Hva er det viktigste som er **likt**?", "De er i slekt og liker å høre til i en gruppe", "De bjeffer like mye|De bor i hus", "Hunden stammer fra ulven, og begge vil høre til et sted.")] },
  { t: "Buss eller sykkel?", e: "🚌", x: "**Bussen** til skolen tar åtte minutter. Du sitter tørt og kan prate med venner. Men du må stå på holdeplassen til riktig tid, og bussen er ofte full.\n\n**Sykkelen** tar tolv minutter. Du kan dra når du vil, og du får frisk luft og sterke bein. Men når det høljer ned, blir du våt, og du må huske hjelm.\n\nBåde bussen og sykkelen er bedre for lufta i byen enn at alle blir kjørt i hver sin bil.", k: ["Bussen", "Sykkelen", "Begge"], g: [["Tar åtte minutter", "Er ofte full", "Går til faste tider"], ["Gir sterke bein", "Du kan dra når du vil"], ["Bedre for lufta enn bil"]], sp: [V("Du har glemt klokka og vet ikke hva den er. Hva passer best?", "Sykkelen", "Bussen", "Bussen går til bestemte tider. Sykkelen kan du ta når som helst.", "Hvilken av dem venter ikke på deg?"), { type: "tall", sp: "Hvor mange minutter lenger tar det å sykle?", svar: 4, maks: 1, hint: "Finn tida for begge.", losning: "12 − 8 = 4 minutter." }] },
  { t: "Skolen før og nå", e: "🏫", x: "**For hundre år siden** gikk mange barn på landet på skolen bare annenhver dag. De skrev på tavler av stein, og hele skolen kunne være ett rom. Mange gikk langt på ski om vinteren. Læreren var streng.\n\n**I dag** går barn på skolen fem dager i uka. Mange skriver på skjerm, og hver klasse har sitt eget rom. Noen blir kjørt med buss.\n\nMen noe er helt likt: Barna lærer å lese, skrive og regne, og friminuttet er fortsatt det beste.", k: ["Før", "Nå", "Både før og nå"], g: [["Tavler av stein", "Skole annenhver dag", "Hele skolen i ett rom"], ["Skriver på skjerm", "Fem dager i uka"], ["Lærer å lese", "Friminutt"]], sp: [V("Hva mener forfatteren er det beste med skolen?", "Friminuttet", "Skjermene|Steintavlene", "Det står: «friminuttet er fortsatt det beste».")] },
  { t: "To meninger om en film", e: "🎬", x: "**Oliver skriver:** «Den siste dragen» er den beste filmen jeg har sett! Dragen er nydelig tegnet, og jeg lo så jeg ramlet av stolen. Slutten var så spennende at jeg glemte popkornet. Seks stjerner av seks!\n\n**Fatima skriver:** «Den siste dragen» er pen å se på, for dragen er flott tegnet. Men historien er for lang, og jeg skjønte slutten etter ti minutter. Vitsene var for småbarn. To stjerner av seks.", k: ["Oliver", "Fatima", "Begge"], g: [["Lo masse", "Syntes slutten var spennende", "Ga seks stjerner"], ["Syntes filmen var for lang", "Gjettet slutten tidlig"], ["Likte tegningene"]], sp: [V("Hvem har rett?", "Begge kan ha rett, for det er meninger", "Bare Oliver|Bare Fatima", "Folk liker ulike ting. En mening om en film er ikke riktig eller gal."), V("Hva er de **enige** om?", "At dragen er fint tegnet", "At filmen er morsom|At slutten er god", "Oliver skriver «nydelig tegnet», og Fatima skriver «flott tegnet».")] },
  { t: "Nordpolen og Sydpolen", e: "🧊", x: "**Nordpolen** ligger midt i et hav. Under isen er det vann, flere tusen meter dypt. Rundt havet i nord lever isbjørnen. Folk har bodd i Arktis i tusenvis av år.\n\n**Sydpolen** ligger på land. Under isen er det fjell og stein. Området heter Antarktis, og der lever det pingviner langs kysten. Ingen har bodd der fast, men forskere er der i perioder. Sydpolen er mye kaldere enn Nordpolen.\n\nBegge stedene er det mørkt hele vinteren og lyst hele sommeren.", k: ["Nordpolen", "Sydpolen", "Begge"], g: [["Ligger i et hav", "Isbjørn i området"], ["Ligger på land", "Pingviner i området", "Er kaldest"], ["Mørkt hele vinteren"]], sp: [JN("Kan en isbjørn møte en pingvin i naturen?", false, "Nei. Isbjørnen lever i nord, og disse pingvinene lever helt i sør."), V("Hva er det under isen på Sydpolen?", "Fjell og stein", "Vann|Sand og palmer", "Sydpolen ligger på land.")] },
  { t: "Brev og melding", e: "💌", x: "**Kjære tante Rigmor!**\nTusen takk for den fine genseren du strikket til meg. Den er varm og god, og jeg har brukt den hver dag. Jeg håper at du snart kommer på besøk.\nHilsen Håkon\n\n**Håkon til Jo, kl. 15.02**\nhei!! fikk genser av tanta mi 😅 den klør sykt mye. skal vi spille fotball??", k: ["Brevet", "Meldingen", "Begge"], g: [["Har hilsen til slutt", "Er høflig", "Sier takk"], ["Bruker smilefjes", "Skriver kort og fort"], ["Nevner genseren"]], sp: [V("Hva synes Håkon **egentlig** om genseren?", "Den klør", "Den er den beste han har|Han har ikke sett den", "Til vennen skriver han det han mener. Til tanta er han høflig."), V("Hvorfor skriver han så ulikt?", "Han tenker på hvem som skal lese", "Han har glemt hva han skrev|Tanta kan ikke lese", "Vi skriver ikke på samme måte til alle.", "Hvem skal lese brevet? Hvem skal lese meldingen?")] },
  { t: "Gulrot og potet", e: "🥕", x: "**Gulrota** er en rot. Den vokser rett ned i jorda og er søt fordi den lagrer sukker. Du kan spise den rå. Før i tida var mange gulrøtter lilla!\n\n**Poteten** er ikke en rot, men en tykk del av stilken som vokser under jorda. Den lagrer stivelse og må kokes eller stekes. Den kom til Norge fra Sør-Amerika for omtrent 250 år siden.\n\nBåde gulrot og potet er plantens matpakke. Der sparer den på næring til neste år.", k: ["Gulrota", "Poteten", "Begge"], g: [["Kan spises rå", "Er en rot", "Kunne være lilla før"], ["Må kokes eller stekes", "Kom fra Sør-Amerika"], ["Vokser under jorda", "Lagrer næring"]], sp: [V("Hva menes med «plantens matpakke»?", "Et lager med næring", "En boks av plast|Mat til bonden", "Planten sparer på næring til neste år.", "Hva sparer planten på der nede?")] },
  { t: "To dager på hytta", e: "🏕️", x: "**Dagboka til Ella:** Endelig hytte! Ingen strøm, ingen nett, bare fjell. Vi fisket hele dagen og fikk én bitte liten ørret. Pappa brente pannekakene, men vi spiste dem likevel. Jeg vil aldri hjem.\n\n**Dagboka til storebror Noah:** Hytte. Ingen strøm. Ingen nett. Bare fjell. Vi satt i en båt i seks timer for å få én bitte liten ørret. Pannekakene var svarte. To dager igjen.", k: ["Ella", "Noah", "Begge"], g: [["Koser seg", "Vil bli lenger"], ["Kjeder seg", "Teller dagene til de skal hjem"], ["Fikk én liten fisk", "Var uten strøm", "Spiste brente pannekaker"]], sp: [V("Hva er forskjellen på de to tekstene?", "Hva de føler om det samme", "Hvor de var|Hvor mange fisk de fikk", "Det samme skjedde med begge, men de opplevde det ulikt."), V("Hvilket ord viser at Ella har gledet seg?", "Endelig", "Bare|Likevel", "«Endelig hytte!» sier vi når vi har ventet på noe fint.")] }
];
ferdighet({
  id: "l4-sammenlign", fag: "lesing", trinn: 4, kap: "Tenk over teksten", navn: "Sammenligne to tekster", ikon: "⚖️", om: "Hva er likt, og hva er ulikt? Sorter det du leser.", faa: 8, antall: 6, lang: true,
  forklar: () => [
    { t: "Å **sammenligne** er å finne ut hva som er **likt**, og hva som er **ulikt**.", f: kort([["🐺", "ulv"], "↔", ["🐶", "hund"]]) },
    { t: "Tegn to ringer som går litt inn i hverandre. Det som er likt, skriver du **i midten**.", f: F.svg(320, 170, A.inn(`<circle cx="115" cy="85" r="78" fill="${FARGE.bla}" opacity=".3" stroke="${FARGE.ink}" stroke-width="3"/>`, .1) + A.inn(`<circle cx="205" cy="85" r="78" fill="${FARGE.oransje}" opacity=".3" stroke="${FARGE.ink}" stroke-width="3"/>`, .5) + A.inn(F.tx(78, 78, "vill", { s: 20 }) + F.tx(78, 104, "uler", { s: 20 }), 1) + A.inn(F.tx(242, 78, "tam", { s: 20 }) + F.tx(242, 104, "bjeffer", { s: 20 }), 1.5) + A.inn(F.tx(160, 78, "god", { s: 18 }) + F.tx(160, 102, "nese", { s: 18 }), 2)) },
    { t: "Les **én** tekst om gangen, og spør om det samme i begge: Hva spiser den? Hvor bor den?", f: F.tabell([["", "Ulv", "Hund"], ["mat", "jakter", "skål"], ["bor", "i skogen", "hos folk"]]) },
    { t: "Legg merke til ord som **begge**, **akkurat som** og **både … og**. De viser det som er likt. **Men** viser ofte det som er ulikt.", f: F.brikker(["begge", "akkurat som", "men"], { s: 20 }) }
  ],
  oppgave(n, r) {
    const d = r.av(vindu(SML4, n, .75)), v = d.g.flatMap((g, i) => r.trekk(g, n < 3 ? 1 : 2).map(x => [x, i])), sorter = { type: "sorter", sp: "Hvem eller hva passer det til?", kurver: d.k, ting: r.bland(v), hint: "Let i den første teksten, og så i den andre.", losning: { t: d.k.map((k, i) => `**${k}**: ${v.filter(x => x[1] === i).map(x => x[0].toLowerCase()).join(", ")}`).join("\n") } };
    return { passasje: { tittel: d.t, tekst: d.x, fig: em(d.e) }, deler: [sorter, ...d.sp] };
  }
});

// Setning | f (fakta) eller m (mening)
const FM4 = linjer(`Oslo er hovedstaden i Norge.|f
Oslo er den fineste byen i Norge.|m
Hunder er bedre enn katter.|m
En hund har fire bein.|f
Vann fryser når det er null grader.|f
Vinteren er den beste årstida.|m
Februar er den korteste måneden i året.|f
Mandager er kjedelige.|m
Brokkoli smaker vondt.|m
Brokkoli er en grønnsak.|f
Fotball er den morsomste idretten.|m
Et fotballag har elleve spillere på banen.|f
Det bør være lov å tygge tyggis på skolen.|m
Galdhøpiggen er Norges høyeste fjell.|f
Alle burde lære å spille et instrument.|m
Et vanlig piano har 88 tangenter.|f
Edderkopper er ekle.|m
Edderkopper har åtte bein.|f
Barn burde få legge seg når de vil.|m
Lekser er bortkastet tid.|m
Sola er en stjerne.|f
Solnedgang er vakrere enn soloppgang.|m
Blåhvalen er det største dyret i verden.|f
Blåhvalen er det flotteste dyret i verden.|m
Rødt er en penere farge enn grønt.|m
Blander du blått og gult, får du grønt.|f
17. mai er Norges nasjonaldag.|f
17. mai er årets koseligste dag.|m
Det er for mange biler i byen.|m
En elbil går på strøm.|f
Bøker er bedre enn filmer.|m
Norge har grense mot Sverige.|f
Det er dumt å ha skolestart før klokka ni.|m
Et døgn har 24 timer.|f
Pannekaker skal spises med syltetøy, ikke sukker.|m
Pannekaker lages av blant annet mel, egg og melk.|f
Skoleuniform er en dårlig idé.|m
I mange land bruker elevene skoleuniform.|f
Den nye lekeplassen er for liten.|m
Månen går rundt jorda.|f
Folk burde sykle mer.|m
Elgen er større enn reven.|f
Det er frekt å snakke med mat i munnen.|m
Hjertet pumper blod rundt i kroppen.|f
Sjakk er for kjedelige folk.|m
Et sjakkbrett har 64 ruter.|f`);
const FMR4 = linjer(`Epler er frukt.|f
Epler er best!|m
Is er godt.|m
Is er frosset.|f
Regn er trist.|m
Regn er vann.|f
Katter er søte.|m
Katter har pels.|f
Matte er gøy.|m
2 + 2 er 4.|f
Uka har sju dager.|f
Fredag er best.|m
Bier kan fly.|f
Bier er skumle.|m
Ski er kjedelig.|m
Snø er kald.|f
Hai er en fisk.|f
Haier er kule.|m
Rosa er pent.|m
Gull er et metall.|f
Gull er stygt.|m
Jorda er rund.|f
Alle bør synge.|m
Ti er mer enn ni.|f
Er du sulten?|s
Hvor bor elgen?|s
Hva er klokka?|s
Liker du fisk?|s
Hvem vant?|s
Kan du svømme?|s
Når er det mat?|s
Hvorfor ler du?|s`);
ferdighet({
  id: "l4-fakta", fag: "lesing", trinn: 4, kap: "Tenk over teksten", navn: "Fakta eller mening?", ikon: "🤔", om: "Kan det sjekkes, eller er det noe noen synes?",
  forklar: () => [
    { t: "**Fakta** er noe vi kan **sjekke**. Vi kan telle, måle eller slå det opp. «En edderkopp har åtte bein.»", f: kort([["🕷️", "åtte bein"], "→", ["🔎", [["fakta", "bla"]]]], { s: 23 }) },
    { t: "**Mening** er noe en person **synes**. En annen kan synes noe helt annet. «Edderkopper er ekle.»", f: snakk([["😖", "Edderkopper er ekle!"], ["🤓", "Jeg synes de er nydelige."]]) },
    { t: "Triks: Se etter ord som **best**, **finest**, **kjedelig**, **bør** og **burde**. Da er det nesten alltid en mening.", f: F.brikker(["best", "kjedelig", "bør", "burde"], { s: 21 }) },
    { t: "Pass på! En mening kan være kledd ut som fakta: «Hunder **er** bedre enn katter.» Det står **er**, men det går ikke an å måle.", f: snakk([["🐶", "Hunder er best. Fakta!"], ["🐱", "Mjau! Mening!"]]) },
    { t: "Spør deg selv: **Kan alle bli enige ved å sjekke?** Ja: fakta. Nei: mening.", f: kort([["🔎", "ja: fakta"], ["💭", "nei: mening"]], { s: 22 }) }
  ],
  oppgave(n, r) {
    const l = vindu(FM4, n, .6), t = r.av([[0], [0, 1], [0, 1, 2], [1, 2], [1, 2, 3]][n - 1]), f = l.filter(x => x[1] === "f").map(x => x[0]), m = l.filter(x => x[1] === "m").map(x => x[0]), hint = "Kan du sjekke det ved å telle, måle eller slå det opp?";
    if (t === 1) { const a = r.trekk(f, 3), b = r.trekk(m, 3); return { type: "sorter", sp: "Er det fakta eller mening?", kurver: ["Fakta", "Mening"], ting: r.bland([...a.map(x => [x, 0]), ...b.map(x => [x, 1])]), hint, losning: { t: `**Fakta** kan sjekkes: ${a.join(" ")}\n**Mening** er det noen synes: ${b.join(" ")}` } }; }
    if (t === 2) { const ja = r.sjanse(.5), s = r.av(ja ? f : m), fe = r.trekk(ja ? m : f, 2); return { type: "valg", sp: `Hvilken setning er en **${ja ? "fakta" : "mening"}**?`.replace("en **fakta**", "**fakta**"), svar: s, feil: fe, hint, losning: ja ? `«${s}» kan vi sjekke. De andre er noe noen synes.` : `«${s}» er noe noen synes. De andre kan vi sjekke.` }; }
    if (t === 3) { const a = r.trekk(f, 2), b = r.trekk(m, 2), v = r.bland([...a, ...b]); return { type: "merk", sp: "Trykk på alle setningene som er **meninger**.", biter: v, svar: v.map((x, i) => b.includes(x) ? i : -1).filter(i => i >= 0), hint, losning: `${b.map(x => `«${x}»`).join(" og ")} er noe noen synes. De to andre kan sjekkes.` }; }
    const [s, k] = r.av(l); return { type: "valg", sp: "Fakta eller mening?", fig: storT(s, 23), valg: ["Fakta", "Mening"], svar: k === "f" ? "Fakta" : "Mening", hint, losning: k === "f" ? "Dette er **fakta**. Det kan vi sjekke." : "Dette er en **mening**. Andre kan synes noe annet, og vi kan ikke måle hvem som har rett." };
  },
  rask(r) { const [q, k] = r.av(FMR4), N = { f: "fakta", m: "mening", s: "spørsmål" }; return { q, svar: N[k], feil: Object.values(N).filter(x => x !== N[k]) }; }
});

// spørsmål | riktig | feil | feil | hvorfor
const KILDE4 = linjer(`Du skal finne ut hva pinnsvin spiser. Hvor leter du?|I et leksikon|I et eventyr om et pinnsvin|I en reklame for hansker|Et leksikon er skrevet for å gi riktige opplysninger. Eventyr er funnet på.
Du lurer på når biblioteket åpner i morgen. Hvor ser du?|På nettsida til biblioteket|I ei bok fra 1995|I en quiz på nettet|Biblioteket vet selv når det åpner, og nettsida blir oppdatert.
«Denne sjokoladen gjør deg glad hver dag!» Hvem har nok skrevet dette?|De som selger sjokoladen|En lege|En værmelder|Dette er reklame. Den er laget for at du skal kjøpe noe.
Hvem vet mest om hvordan det var å gå på skole i 1960?|En som gikk på skole da|En som er ti år nå|En som har sett en tegnefilm|En som var der selv, kan fortelle hvordan det var. Det kaller vi en **førstehåndskilde**.
Hvorfor er det lurt å sjekke **to** steder?|Den ene kan ha tatt feil|Da blir teksten lengre|Da slipper du å lese|Sier to gode kilder det samme, er det større sjanse for at det stemmer.
En nettside sier at katter kan snakke fransk. Hva gjør du?|Sjekker om andre kilder sier det samme|Forteller det til alle med en gang|Kjøper en fransk ordbok til katten|Høres noe rart ut, må du sjekke det før du sier det videre.
Du har brukt ei bok da du skrev om vulkaner. Hva bør du skrive nederst?|Hvem som skrev boka, og hva den heter|Hvor mye boka kostet|Hvor boka lå i sekken|Da kan andre finne boka og sjekke det du har skrevet.
Teksten du leser om planetene, er fra 1950. Hva bør du tenke på?|Vi vet mye mer i dag|Gamle tekster er alltid feil|Planetene fantes ikke da|Forskerne har funnet ut mye nytt siden da. Se etter en nyere tekst også.
«Jeg så med egne øyne at treet falt», sier Ada. «Jeg hørte det av en venn», sier Bo. Hvem er den beste kilden?|Ada|Bo|De er like gode|Ada var der selv. Bo har hørt det av noen andre, og da kan noe ha blitt feil på veien.
Hva betyr det å skrive av noen uten å si fra?|At du later som teksten er din|At du er flink til å skrive|At du har gitt dem en gave|Skriv heller med egne ord, og fortell hvor du fant det.
En fabrikk skriver at saften deres er den sunneste i verden. Hvorfor bør du være litt skeptisk?|Fabrikken tjener penger på at du tror det|Saft finnes ikke|Fabrikker kan ikke skrive|Spør alltid: Hvem har skrevet dette, og hva vil de?
Hva er best når du skal lære om brannvern?|Brannvesenets egne råd|En film om drager|En vits om brannbiler|Brannvesenet arbeider med dette hver dag og vet hva som er trygt.
Et bilde på nettet viser en hai i en svømmehall. Hva bør du tenke?|Bildet kan være laget på en datamaskin|Alle bilder er sanne|Haier liker klor|Det er lett å forandre bilder eller lage falske. Sjekk hvor bildet kommer fra.
Hvorfor står det ofte en **dato** på en nyhet?|Så vi ser om den er ny eller gammel|Så vi vet hvem som har bursdag|For at siden skal se penere ut|Noe som var riktig i fjor, kan være forandret i dag.
Hvem er **avsenderen** av en tekst?|Den som har skrevet eller sendt den|Den som leser den|Den som teksten handler om|Avsenderen er den teksten kommer fra.
Du skal finne ut hvor mange som bor i Norge **nå**. Hva passer best?|Ei side som ble oppdatert i år|Ei skolebok fra 1980|Det bestefar husker|Tallet forandrer seg hele tida, så du trenger en ny kilde.
Hva er best å gjøre når du finner et svar på nettet?|Se hvem som står bak siden|Tro på det som står øverst|Velge siden med finest farger|Det øverste treffet er ikke alltid det riktigste. Noen betaler for å stå øverst.
«Vi har målt temperaturen i vannet hver dag i ti år», skriver forskerne. Hvorfor er dette en god kilde?|De har undersøkt det selv, mange ganger|De skriver lange setninger|De liker å bade|De bygger på målinger, ikke på gjetting.
To aviser skriver ulikt om samme kamp. Den ene er lokalavisa til laget som tapte. Hva kan være grunnen?|De ser kampen fra hver sin side|Den ene så på en annen idrett|Aviser skriver alltid feil|Hvem som skriver, kan påvirke hva de legger vekt på.
Et dataprogram med kunstig intelligens gir deg et svar om dinosaurer. Hva bør du gjøre?|Sjekke svaret et annet sted også|Stole på det, for maskiner tar aldri feil|Slutte å lese om dinosaurer|Slike programmer kan ta feil, selv om svaret høres riktig ut.
Dagboka til en gutt fra 1890 ligger på museet. Hva kan den fortelle?|Hvordan én gutt opplevde dagene sine|Hva alle i verden mente i 1890|Hvordan skolen er i dag|En dagbok er en ekte kilde fra den tida, men den viser bare hva **én** person tenkte.
En venn sier: «Alle vet at man blir syk av å spise snø.» Hva er det beste spørsmålet?|«Hvor har du det fra?»|«Vil du smake på snøen?»|«Er snø hvitt?»|Spør om kilden. At «alle vet» noe, er ikke noe bevis.
Hva er forskjellen på ei fagbok og en roman?|Fagboka skal lære deg noe som er sant|Fagboka er alltid tynnere|Romanen har aldri bilder|En roman er diktet opp. Fagboka bygger på det vi vet.
Du leser: «Forskere sier at sjokolade er sunt.» Men det står ikke hvilke forskere. Hva er problemet?|Vi kan ikke sjekke om det er sant|Forskere spiser ikke sjokolade|Setningen er for kort|En god kilde forteller hvem som har funnet ut det, så du kan sjekke.`);
ferdighet({
  id: "l4-kilde", fag: "lesing", trinn: 4, kap: "Tenk over teksten", navn: "Hvem har skrevet dette?", ikon: "🧐", om: "Kan du stole på det du leser? Lær å sjekke kilden.",
  forklar: () => [
    { t: "En **kilde** er stedet du har fått vite noe fra: ei bok, ei nettside eller et menneske.", f: kort([["📚", "bok"], ["💻", "nettside"], ["👵", "bestemor"]], { s: 22 }) },
    { t: "Ikke alt som står skrevet, er sant. Still tre spørsmål: **Hvem** har skrevet det? **Hvorfor**? **Når**?", f: F.brikker(["Hvem?", "Hvorfor?", "Når?"], { s: 24 }) },
    { t: "Eksempel: «Denne saften er best i verden!» **Hvem?** Fabrikken. **Hvorfor?** De vil selge saft. Da er det **reklame**.", f: snakk([["🧃", "Jeg er best i verden!"], ["🧐", "Hvem sier det?"], ["🧃", "Eh ... jeg?"]]) },
    { t: "Sjekk gjerne **to** steder. Sier begge det samme, er det mer sannsynlig at det stemmer.", f: kort([["📘", "ja"], "+", ["📗", "ja"], "→", ["👍"]]) },
    { t: "Når du bruker en kilde, skal du **si fra** om det: hvem som skrev den, og hva den heter. Og du skriver med **egne ord**.", f: side(["Vulkaner er varme fjell ...", ["Kilde: «Under jorda» av Kari Dal"]], { d: 1 }) }
  ],
  oppgave(n, r) {
    const [q, s, a, b, l] = r.av(vindu(KILDE4, n, .55)); return { type: "valg", sp: q, svar: s, feil: [a, b], hint: "Tenk: Hvem har laget dette, hvorfor, og når?", losning: l };
  }
});

/* ---------- Ord og uttrykk ---------- */
// uttrykk | betydning | feil (bokstavelig) | feil
const ORDT4 = linjer(`Å ha is i magen|Å holde seg rolig og vente|Å ha spist for mye is|Å fryse
Å være på bærtur|Å ta helt feil|Å plukke bær|Å ha ferie
Å gå på en smell|Å mislykkes med noe|Å høre et brak|Å tråkke på noe
Å ha mange jern i ilden|Å holde på med mange ting|Å jobbe som smed|Å brenne seg
Å få blod på tann|Å få lyst på mer|Å gå til tannlegen|Å slå seg
Å snakke rett fra levra|Å si akkurat det man mener|Å ha vondt i magen|Å hviske
Å tråkke i salaten|Å dumme seg ut|Å gå i kjøkkenhagen|Å spise sunt
Å ha bein i nesa|Å være tøff og bestemt|Å ha stor nese|Å ha brukket nesa
Å slå to fluer i én smekk|Å få gjort to ting på én gang|Å jage insekter|Å være sint
Å kjøpe katta i sekken|Å kjøpe noe uten å sjekke det først|Å få et kjæledyr|Å bære noe tungt
Å stå på pinne for noen|Å gjøre alt noen ber om|Å balansere godt|Å vente på bussen
Å ta seg vann over hodet|Å begynne på noe som er for vanskelig|Å dusje|Å dykke dypt
Å være midt i smørøyet|Å være på det beste stedet|Å søle med mat|Å spise grøt
Å gå som katten rundt den varme grøten|Å ikke si det man egentlig vil si|Å være sulten|Å gå veldig stille
Å ha en høne å plukke med noen|Å ha noe å krangle om|Å lage middag sammen|Å bo på gård
Å miste munn og mæle|Å bli så overrasket at man ikke får sagt noe|Å miste en tann|Å være tørst
Å sove på det|Å vente til neste dag med å bestemme seg|Å ha en god madrass|Å glemme noe
Å feie noe under teppet|Å skjule et problem|Å gjøre rent|Å pynte stua
Borte bra, men hjemme best|Det er aller best å være hjemme|Man bør aldri reise bort|Det er kjedelig hjemme
Den som venter på noe godt, venter ikke forgjeves|Det lønner seg å være tålmodig|Man bør ikke vente på noen|Mat er best når den er kald
Mange bekker små gjør en stor å|Mye smått blir til noe stort|Det er farlig å bade|Det regner mye
Øvelse gjør mester|Du blir god hvis du øver|Bare mestere bør øve|Man må ha en lærer
Man skal ikke skue hunden på hårene|Ikke døm noen etter utseendet|Man skal klippe hunden|Hunder er farlige
Eplet faller ikke langt fra stammen|Barn ligner ofte på foreldrene sine|Man bør plukke epler tidlig|Trær er høye
Den som graver en grav for andre, faller selv i den|Den som vil andre vondt, får problemer selv|Det er farlig å grave|Man skal hjelpe til i hagen
Brent barn skyr ilden|Man passer seg når man har opplevd noe vondt|Barn skal ikke lage mat|Ild er varmt
Når katten er borte, danser musene på bordet|Noen gjør som de vil når sjefen er borte|Mus er flinke til å danse|Man bør ha katt
Rom ble ikke bygd på én dag|Store ting tar tid|Folk i Roma var late|Hus er lette å bygge
Det er ikke gull alt som glimrer|Noe kan se bedre ut enn det er|Gull er verdiløst|Man skal lete etter gull
Mange kokker, mye søl|Det blir rot når for mange skal bestemme|Kokker er skitne|Man trenger mange på kjøkkenet
Å skyte spurv med kanoner|Å bruke altfor mye på noe lite|Å gå på jakt|Å være veldig nøyaktig`);
// Uttrykk som ligner i betydning, vises aldri sammen
const GRU4 = u => [/is i magen|sove på|venter på|Rom ble|bekker|Øvelse/, /bærtur|smell|salaten|sekken|over hodet/, /mange jern|to fluer/, /hunden på|gull/, /under teppet|grøten/].findIndex(x => x.test(u)), ulike4 = (r, l, v, n) => { const ut = [v]; r.bland(l).forEach(x => { if (ut.length <= n && x !== v && !ut.some(y => GRU4(y[0]) >= 0 && GRU4(y[0]) === GRU4(x[0]))) ut.push(x); }); return ut.slice(1); };
// Til Meteorregn: uttrykk | kort betydning | gruppe (samme gruppe kan forveksles og vises aldri sammen)
const ORDR4 = linjer(`Å ha is i magen|vente rolig|a
Å være på bærtur|ta feil|b
Å sove på det|vente litt|a
Å tråkke i salaten|dumme seg ut|b
Å ha bein i nesa|være tøff|c
Å få blod på tann|få lyst på mer|d
Å gå på en smell|mislykkes|b
Feie det under teppet|skjule noe|e
Mange jern i ilden|gjøre mye|f
To fluer i én smekk|to på én gang|f
Rett fra levra|si det ærlig|g
Midt i smørøyet|beste stedet|h
Vann over hodet|for vanskelig|b
Kjøpe katta i sekken|bli lurt|b
Miste munn og mæle|bli målløs|i
En høne å plukke|krangle|j
Stå på pinne for noen|adlyde|k`);
ferdighet({
  id: "l4-ordtak", fag: "lesing", trinn: 4, kap: "Ord og uttrykk", navn: "Ordtak og faste uttrykk", ikon: "🧊", om: "Har du is i magen? Finn ut hva folk egentlig mener.",
  forklar: () => [
    { t: "Noen uttrykk betyr **noe annet** enn det ordene sier. «Hun har is i magen» handler ikke om is!", f: snakk([["👩", "Ha is i magen!"], ["🧒", "Ja takk! Sjokolade?"]]) },
    { t: "Å ha **is i magen** betyr å holde seg **rolig og vente**. Is er kald, og den som er «kald», lar seg ikke stresse.", f: kort([["🧊", "is"], "→", ["😌", [["rolig", "rod"]]]]) },
    { t: "Et **ordtak** er en hel setning med et råd som folk har brukt lenge. «Øvelse gjør mester.»", f: F.brikker(["Øvelse", "gjør", "mester"], { s: 24 }) },
    { t: "Triks: Lag bildet i hodet. **Mange bekker små gjør en stor å.** Små bekker renner sammen til en elv. Mye smått blir til noe stort!", f: F.svg(300, 130, [[20, 14], [20, 60], [20, 110]].map(([x, y], i) => A.tegn(`<path d="M${x} ${y}Q90 ${y} 150 64" fill="none" stroke="${FARGE.bla}" stroke-width="7" stroke-linecap="round"/>`, .2 + i * .4, .7)).join("") + A.tegn(`<path d="M150 64Q220 66 285 64" fill="none" stroke="${FARGE.bla}" stroke-width="24" stroke-linecap="round"/>`, 1.6, .8)) },
    { t: "Pass på: Tar du uttrykket **bokstavelig**, blir det bare tull. Spør: Når ville noen sagt dette?", f: em("🤪") }
  ],
  oppgave(n, r) {
    const l = vindu(ORDT4, n, .5), v = r.av(l), [u, s, a, b] = v, hint = "Lag bildet i hodet. Når ville noen ha sagt dette?", t = r.av([[0], [0, 0, 1], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3]][n - 1]);
    if (t === 1) return { type: "valg", sp: `Hvilket uttrykk betyr **${s[0].toLowerCase() + s.slice(1)}**?`, svar: u, feil: ulike4(r, l, v, 2).map(x => x[0]), hint: "Tenk på hva hvert uttrykk egentlig betyr.", losning: `«${u}» betyr: ${s}.` };
    if (t === 2) { const p = [v, ...ulike4(r, l, v, 2)]; return { type: "par", sp: "Hva betyr uttrykkene?", par: p.map(x => [x[0], x[1]]), hint: "Begynn med det du har hørt før.", losning: { t: p.map(x => `**${x[0]}**: ${x[1]}`).join("\n") } }; }
    if (t === 3) { const o = l.filter(x => !/^Å /.test(x[0]) && x[0].split(" ").length <= 9), x = r.av(o.length ? o : ORDT4.slice(20, 24)), w = x[0].replace(",", "").split(" "), d = []; const m = w.length > 5 ? 2 : 1; for (let i = 0; i < w.length; i += m) d.push(w.slice(i, i + m).join(" ")); if (new Set(d).size === d.length) return { type: "bygg", sp: "Sett sammen ordtaket.", svar: d, skille: " ", hint: `Det betyr: ${x[1][0].toLowerCase() + x[1].slice(1)}.`, losning: `**${x[0]}.** Det betyr: ${x[1][0].toLowerCase() + x[1].slice(1)}.` }; }
    return { type: "valg", sp: "Hva betyr dette?", fig: storT(u, 25), svar: s, feil: [a, b], hint, hvis: { [a]: /^Å /.test(u) ? "Nå tok du uttrykket bokstavelig. Hva mener folk egentlig?" : "Ikke helt. Når ville noen ha sagt dette til en venn?" }, losning: `«${u}» betyr: **${s}**.` };
  },
  rask(r, n) { const v = r.av(vindu(ORDR4, n, .7)); return { q: v[0], svar: v[1], feil: r.trekk(ORDR4.filter(x => x[2] !== v[2]).map(x => x[1]), 3) }; }
});
}
