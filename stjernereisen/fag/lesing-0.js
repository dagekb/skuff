/* Stjernereisen: lesing, førskole. Formatet står i OPPSKRIFT.md, og planen i plan/lesing-0.js. */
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
// Deler en tekst i linjer
const bryt = (t, m) => { const ut = [""]; String(t).split(" ").forEach(o => { const l = ut[ut.length - 1]; if (l && (l + " " + o).length > m) ut.push(o); else ut[ut.length - 1] = l ? l + " " + o : o; }); return ut; };
const JANEI = ["👍 ja", "👎 nei"];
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

/* ============================================================
   FØRSKOLE
   ============================================================ */
// ordet delt i stavelser, bilde, første lyd, siste lyd («-»: lyden og bokstaven stemmer ikke, brukes ikke der), gruppe
const ORD0 = `katt 🐱 k t d|hund 🐶 h - d|ku 🐄 k u d|gris 🐷 g s d|hest 🐴 h t d|sau 🐑 s - d|mus 🐭 m s d|ka·nin 🐰 k n d|bjørn 🐻 b - d|rev 🦊 r v d|ulv 🐺 u v d|lø·ve 🦁 l e d|ti·ger 🐯 t r d|e·le·fant 🐘 e t d|a·pe 🐵 a e d|fisk 🐟 f k d|fugl 🐦 f l d|frosk 🐸 f k d|slan·ge 🐍 - - d|som·mer·fugl 🦋 s l d|bi·e 🐝 b e d|ed·der·kopp 🕷️ e p d|snegl 🐌 s l d|kro·ko·dil·le 🐊 k e d|skil·pad·de 🐢 - e d|and 🦆 a - d|ha·ne 🐓 h e d|ug·le 🦉 u e d|ping·vin 🐧 p n d|del·fin 🐬 d n d|hval 🐳 - l d|hai 🦈 h - d|krab·be 🦀 k e d|blekk·sprut 🐙 b t d|pa·pe·gøy·e 🦜 p e d|sva·ne 🦢 s e d|ka·mel 🐫 k l d|sji·raff 🦒 - f d|se·bra 🦓 s a d|pan·da 🐼 p a d|ko·a·la 🐨 k a d|nes·horn 🦏 n - d|flod·hest 🦛 f t d|geit 🐐 - t d|e·korn 🐿️ e - d|di·no·saur 🦕 d r d|dra·ge 🐉 d e d|en·hjør·ning 🦄 e - d|maur 🐜 m r d|flu·e 🪰 f e d|hø·ne 🐔 h e d|pinn·svin 🦔 p n d|flag·ger·mus 🦇 f s d|is·bjørn 🐻‍❄️ i - d|lar·ve 🐛 l e d|re·ke 🦐 r e d|ma·ri·hø·ne 🐞 m e d|ep·le 🍎 e e m|ba·nan 🍌 b n m|pæ·re 🍐 p e m|ap·pel·sin 🍊 a n m|si·tron 🍋 s n m|jord·bær 🍓 j r m|dru·er 🍇 d r m|a·na·nas 🍍 a s m|to·mat 🍅 t t m|gul·rot 🥕 g t m|po·tet 🥔 p t m|a·gurk 🥒 a k m|brok·ko·li 🥦 b i m|løk 🧅 l k m|sopp 🍄 s p n|brød 🍞 b - m|ost 🧀 o t m|egg 🥚 e g m|pøl·se 🌭 p e m|piz·za 🍕 p a m|ham·bur·ger 🍔 h r m|is 🍦 i s m|ka·ke 🍰 k e m|sjo·ko·la·de 🍫 - e m|vaf·fel 🧇 v l m|melk 🥛 m k m|hon·ning 🍯 h - m|pan·ne·ka·ker 🥞 p r m|bil 🚗 b l k|buss 🚌 b s k|tog 🚂 t g k|fly ✈️ f y k|båt ⛵ b t k|syk·kel 🚲 s l k|trak·tor 🚜 t r k|ra·kett 🚀 r t k|he·li·kop·ter 🚁 h r k|am·bu·lan·se 🚑 a e k|brann·bil 🚒 b l k|bal·long 🎈 b - t|ball ⚽ b l t|hus 🏠 h s t|telt ⛺ t t t|seng 🛏️ s - t|stol 🪑 s l t|dør 🚪 d r t|nøk·kel 🔑 n l t|klok·ke ⏰ k e t|bok 📕 b k t|bly·ant ✏️ b t t|saks ✂️ s s t|pa·ra·ply ☂️ p y t|hatt 🎩 h t t|sko 👟 s o t|sok·ker 🧦 s r t|buk·se 👖 b e t|kjo·le 👗 - e t|kro·ne 👑 k e t|bril·ler 👓 b r t|ring 💍 r - t|gi·tar 🎸 g r t|trom·pet 🎺 t t t|trom·me 🥁 t e t|fi·o·lin 🎻 f n t|ro·bot 🤖 r t t|bam·se 🧸 b e t|ga·ve 🎁 g e t|lys 🕯️ l s t|ham·mer 🔨 h r t|sag 🪚 s g t|kost 🧹 k t t|kopp ☕ k p t|ka·me·ra 📷 k a t|kof·fert 🧳 k t t|sol ☀️ s l n|må·ne 🌙 m e n|stjer·ne ⭐ - e n|regn·bu·e 🌈 r e n|blomst 🌼 b t n|ro·se 🌹 r e n|tre 🌳 t e n|kak·tus 🌵 k s n|snø·mann ⛄ s n n|vul·kan 🌋 v n n|øy·e 👁️ ø e f|ø·re 👂 ø e f|ne·se 👃 n e f|munn 👄 m n f|hånd ✋ h - f|fot 🦶 f t f|tann 🦷 t n f|ba·by 👶 b - f|spø·kel·se 👻 s e f|heks 🧙‍♀️ h s f|nis·se 🎅 n e f`
  .split("|").map(s => { const [d, e, forst, sist, gr] = s.split(" "), st = d.split("·"); return { o: st.join(""), st, e, forst, sist, gr }; });
const O0 = {}; ORD0.forEach(x => { O0[x.o] = x; });
const bildeAv = o => O0[o].e;

// Bilder som kan forveksles: en rose er også en blomst, og en brannbil er også en bil. De står aldri i samme oppgave.
const FORV0 = "fugl and hane ugle pingvin svane papegøye høne|hane høne|bil brannbil ambulanse|hund ulv|bjørn isbjørn bamse panda koala|fisk hai hval delfin|hest enhjørning sebra|kake pannekaker|blomst rose|flue bie|dinosaur drage".split("|").map(s => s.split(" "));
const forveksles = (a, b) => FORV0.some(l => l.includes(a.o) && l.includes(b.o));
const TVIL0 = { dm: "fisk reke krabbe blekksprut", dt: "bamse", mt: "kopp", dk: "hest kamel elefant enhjørning drage" };   // kan høre til i begge gruppene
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
    if (type === 1) return { type: "valg", sp: `Hvilket bilde viser **${GR0[g][0]}**?`, svar: bi(A1[0].e), feil: B.slice(0, n < 4 ? 2 : 3).map(y => bi(y.e)), hint: "Si hva du ser på hvert bilde.", losning: { t: `**${stor1(A1[0].o)}** er ${g === "d" ? "et dyr" : GR0[g][0]}. ${stor1(og(B.slice(0, 2).map(y => y.o)))} er noe annet.`, f: kort([[A1[0].e, [[A1[0].o, "gronn"]]]]) } };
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
    const feil = andre(r, RIM0.filter(q => q !== g && !naerRim(g, q)).map(q => r.av(q)), n < 3 ? 2 : 3), samme = ORD0.filter(x => x.forst === a.o[0] && x.o !== a.o && x.o !== b.o && !g.some(q => q.o === x.o) && x.o.slice(-k) !== a.o.slice(-k) && x.e !== a.e && x.e !== b.e);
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
    { t: "Ka{rod:tt} og bå{rod:t} slutter likt. {bla:K}att og {bla:k}u begynner likt, men de slutter ikke likt.", les: "Katt og båt slutter likt. Katt og ku begynner likt, men de slutter ikke likt.", f: kort([["🐱", ["kat", ["t", "rod"]]], ["⛵", ["bå", ["t", "rod"]]], ["🐄", [["k", "bla"], "u"]]]) }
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
    const a = likBokstav(r, b, n, 3, liten).map(s), t = r.tall();
    if (t < .35) { const rad = r.bland([...Array(r.hel(2, n < 3 ? 2 : 3)).fill(`[${s(b)}]`), ...a.slice(0, n < 3 ? 2 : 3), ...(n > 3 ? a.slice(0, 2) : [])]); return { type: "merk", sp: `Trykk på alle **${s(b)}**.`, les: `Trykk på alle bokstavene som er ${B}.`, tekst: rad.join("   "), hint: "Se på én bokstav om gangen, fra venstre.", losning: los }; }
    if (t < .5 && ORDTIL[b]) return { type: "valg", sp: `Finn bokstaven som **${ORDTIL[b]}** begynner med.`, fig: em(bildeAv(ORDTIL[b])), svar: s(b), feil: a.slice(0, n < 2 ? 2 : 3), hint: `Si «${ORDTIL[b]}» sakte. Hva hører du først?`, losning: los };
    return { type: "valg", sp: "Hvilken bokstav hører du?", lyd: B, lydtekst: `Finn ${liten ? B : b}` + (ORDTIL[b] ? ` (som i ${ORDTIL[b]})` : ""), svar: s(b), feil: a.slice(0, n === 1 ? 2 : 3), hint, losning: los };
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
const LIK0 = "SOL SOK LOS SAL|IS SI IL AS|MUS MUR SUM MAS|BIL BIT LIB BILE|HUS HUD SUH HUSK|KATT KAT TAKK KART|BÅT TÅB BÅS BIT|OST SOT OS OSTE|MOR ROM MOT MORO|FAR RAF FAT FART|FISK FIKS FISKE RISK|LØVE LØPE LØV VELØ|TOG TO GOT TOK|APE PEA AP APER|BOK KOB BOR BOKS|REV VER REN REVE|NESE SENE NISE NES|HEST HES TEST HESTE|KAKE KAKA EKAK TAKE|BALL BAL FALL BALLE|SKO SKI SOK KOS|SKI SIK SKIP SKO|TRE TRO RET TREN|LYS SYL LYST LAS|PIL LIP PILE PIP|RIS SIR RISP REIS|KU UK KUL KO|ELG LEG EGG ELGE|SAG GAS SAGN SAU|MÅNE MÅLE MÅNED NÅME|STOL SOLT STOLT LOTS|HATT HAT TATT HETT|KOPP KOP TOPP KROPP|SOPP SOP POSS KOPP|BUSS BUS BUKS BUSK|DØR RØD DØRE DØM|TANN TAN VANN TANNE|HANE HANG HØNE ENAH|ROSE ROS RISE ROSER|FLY FLYT YLF FLO".split("|").map(s => s.split(" "));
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
    if (r.sjanse(.3)) { const ja = r.sjanse(.5), t = ja ? s : f(v[1]); return { type: "valg", sp: "Er de to ordene helt like?", fig: storT(`${s}     ${t}`, 38), valg: JANEI, svar: JANEI[ja ? 0 : 1], hint: "Se på én bokstav om gangen i begge ordene.", losning: ja ? los : { t: `**${s}** og **${t}** er ikke like. Se på bokstavene, én og én.`, les: "Ordene er ikke like. Se på bokstavene, én og én.", f: F.brikker([...s], { s: 30 }) + F.brikker([...t], { s: 30, farger: [...t].map((c, i) => c === s[i] ? "graa" : "rod") }) } }; }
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
🎣 🍳 🍽️|Først fisker vi.|Så steker vi fisken i panna.|Til slutt spiser vi den.
🐄 🥛 🧀|Først gir kua melk.|Så har vi melk i et glass.|Til slutt lager vi ost av melka.
🌳 🪵 🔥|Først står det et tre i skogen.|Så hogger vi det til ved.|Til slutt brenner vi veden på bålet.
👟 🚶 ⛰️|Først tar vi på oss sko.|Så går vi på tur.|Til slutt er vi på toppen.
🧳 ✈️ 🏖️|Først pakker vi kofferten.|Så flyr vi.|Til slutt er vi på stranda.
🪥 🛏️ 😴|Først pusser vi tennene.|Så legger vi oss i senga.|Til slutt sover vi.
🥚 🥣 🎂|Først trenger vi egg.|Så rører vi alt sammen i en bolle.|Til slutt er kaka ferdig.
🌼 🐝 🍯|Først vokser det en blomst.|Så kommer bia til blomsten.|Til slutt lager bia honning.
🐑 🧶 🧦|Først er ulla på sauen.|Så lager vi garn av ulla.|Til slutt strikker vi sokker.
⚽ 🥅 🏆|Først sparker vi ballen.|Så går den i mål.|Til slutt får vi pokal.
🚲 🤕 🩹|Først sykler vi.|Så faller vi og slår oss.|Til slutt får vi plaster.
🎈 💥 😢|Først har vi en fin ballong.|Så sprekker den. Pang!|Til slutt er vi lei oss.
🍎 🔪 🥧|Først har vi et eple.|Så kutter far det i biter.|Til slutt er det en eplepai.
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
Roboten vasker gulvet. Den vasker veggen. Den vasker katten også! Da rømmer katten ut av vinduet.|Hvem rømte?|🐱|🤖 🐶|Katten ville ikke bli vasket.
Sofie har to votter. Den ene er rød, og den andre er blå. Nå er den røde borte.|Hvilken farge har votten som er borte?|🔴|🔵 🟢|Det var den røde votten som var borte.
Ali bygger et tårn. Først legger han en stein. Så legger han en bok. Aller øverst setter han en and.|Hva står øverst?|🦆|🪨 📕|Anda ble satt på til slutt, så den er øverst.
Bestefar kjører traktor. Bestemor flyr fly. Hva gjør katten? Den sover i traktoren.|Hvor sover katten?|🚜|✈️ 🛏️|Katten sover i traktoren til bestefar.
Mari har en hemmelighet. Under lua har hun en liten mus!|Hvor er musa?|👒|👟 🎒|Musa satt under lua.
Frosken vil synge. Kua vil danse. Grisen vil bare sove.|Hvem vil sove?|🐷|🐸 🐄|Det var grisen som ville sove.
Pappa har kjøpt melk, brød og ost. På vei hjem mister han brødet. Fuglene blir glade!|Hva spiser fuglene?|🍞|🥛 🧀|Pappa mistet brødet, så fuglene spiste det.
Hesten har vondt i foten. Dyrlegen kommer. Hun finner en stein under hoven.|Hva var under hoven?|🪨|🥕 🔑|Det satt en stein fast under hoven.
Nils og Aya leker butikk. Aya selger epler. Nils vil heller ha en banan. Det har ikke Aya.|Hva selger Aya?|🍎|🍌 🍐|Aya selger epler.
Det er vinter. Bjørnen sover i hiet sitt. Haren hopper rundt i snøen.|Hvem hopper i snøen?|🐰|🐻 🐸|Bjørnen sov, men haren hoppet rundt.
Lykke skal sove hos mamma i natt. I morgen skal hun til pappa. Bamsen skal være med begge steder.|Hva skal være med begge steder?|🧸|🛏️ 🚲|Bamsen er med både hos mamma og hos pappa.
En gutt planter et frø. Han vanner det hver dag. Etter lang tid kommer det en gul blomst.|Hva kom opp av jorda?|🌼|🌳 🥕|Frøet ble til en gul blomst.
Toget kjører gjennom en mørk tunnel. Alle barna roper hu! På den andre siden skinner sola.|Hva så barna etter tunnelen?|☀️|🌙 🌧️|Da toget kom ut igjen, skinte sola.
Hassan teller sauene. En, to, tre! Men det skal være fire. Den siste står bak huset og spiser gress.|Hvor er den siste sauen?|🏠|🌳 🚜|Den fjerde sauen sto bak huset.
Selma pynter kaka. Hun legger på jordbær. Lillebror legger på en sokk!|Hva la lillebror på kaka?|🧦|🍓 🕯️|Selma la på jordbær, men lillebror la på en sokk.
Bussen er full. En mann reiser seg, og en gammel dame får sitte. Hun sier takk og gir ham et eple.|Hva fikk mannen?|🍎|🪑 🚌|Damen ga ham et eple som takk.
Piraten har et kart. Han graver ved det store treet. Der finner han en kiste. Oppi den ligger det bare en nøkkel.|Hva lå i kista?|🔑|🥇 🗺️|Det lå bare en nøkkel i kista.
Det er kveld. Vi hører noe på taket. Er det en katt? Er det en fugl? Nei, det er bare regnet.|Hva var på taket?|🌧️|🐱 🐦|Det var regnet som tromlet på taket.
Ida leter etter den andre skoen. Ikke i gangen. Ikke på badet. Så ser hun på hunden. Den tygger på noe!|Hva tygger hunden på?|👟|🦴 🧦|Hunden hadde tatt skoen til Ida.
Reven sier at osten er månen. Kråka vet bedre. Hun spiser den opp.|Hva spiste kråka?|🧀|🌙 🍞|Det var osten. Månen er fremdeles på himmelen.
Teo skal tegne en hest. Han tegner fire bein og en hale. Til slutt tegner han en lang snabel. Nå er det ikke en hest lenger.|Hva ble det?|🐘|🐴 🐭|Et dyr med snabel er en elefant.
Vi er på fjellet. Mamma har kakao. Jeg har boller. Lillesøster har bare spist snø.|Hvem har noe varmt å drikke?|👩|👧 👶|Det var mamma som hadde kakao.
Månen spør sola: Vil du leke? Sola sier: Jeg må sove når du er våken. Da leker månen med stjernene.|Hvem leker månen med?|⭐|☀️ ☁️|Sola sov, så månen lekte med stjernene.`
  .split("\n").map(s => s.split("|")), HOR0L = [...HOR0].sort((a, b) => a[0].length - b[0].length);   // de korteste først
ferdighet({
  id: "l0-hor", fag: "lesing", trinn: 0, kap: "Bilder og fortelling", navn: "Hør en fortelling", ikon: "📣", om: "Hør en liten fortelling, og svar på et spørsmål.",
  forklar: () => [
    { t: "Når noen leser for deg, kan du lage **bilder i hodet**.", f: snakk([["👵", "Det var en gang en katt i et tre ..."], ["🧒", "Jeg ser den for meg!"]]) },
    { t: "Hør på **hvem** det handler om, **hvor** de er, og **hva** som skjer.", f: kort([["🐱", "hvem"], ["🌳", "hvor"], ["😿", "hva"]], { p: .9 }) },
    { t: "Fortellingen kan lure deg! Noen ønsker seg is, men får en banan. Hør helt til slutten.", f: kort([["🍦"], "→", ["🍌"]], { p: 1.2 }) },
    { t: "Glemte du noe? Trykk på **Hør**, og hør en gang til. Det er helt lov.", f: em("🔊") }
  ],
  oppgave(n, r) {
    const [t, sp, sv, fe, los] = r.av(vindu(HOR0L, n, .55)), feil = fe.split(" "); return { type: "valg", sp, lyd: t + " " + sp, lydtekst: t, svar: bi(sv), feil: (n < 2 ? r.trekk(feil, 1) : feil).map(e => bi(e)), hint: "Hør en gang til. Lukk øynene, og se det for deg.", losning: { t: los, f: em(sv) } };
  }
});

/* ---------- Mer lytting: regler, biter, to ord i ett, lyden i midten ---------- */
// vers med hull (…) | svar bilde | ordet det rimer på, og bildet (eller bare ordet) | et ord som passer i setningen, men ikke rimer
const VERS0 = `En liten mus bor i et …|hus 🏠|mus 🐭|tre
En gammel katt fikk ny, fin …|hatt 🎩|katt 🐱|genser
Se, en stor gris! Den vil ha …|is 🍦|gris 🐷|kake
Ute i sol står en blå …|stol 🪑|sol ☀️|bil
En brun liten ku kan telle til …|sju 7️⃣|ku 🐄|fem
En travel kokk mistet en …|sokk 🧦|kokk 👨‍🍳|sko
En liten rev fikk et langt …|brev ✉️|rev 🦊|skjerf
Jeg fisket med krok. Da fikk jeg en …|bok 📕|krok 🪝|sko
Jeg lånte en vest av en snill …|hest 🐴|vest 🦺|hund
Høyt oppe i sky suser et …|fly ✈️|sky ☁️|tog
Et lite egg hadde langt …|skjegg 🧔|egg 🥚|hår
En rød liten sopp sto i en …|kopp ☕|sopp 🍄|bil
En gammel mann hadde bare én …|tann 🦷|mann 👨|sko
En sint liten sau spiste et …|tau 🪢|sau 🐑|eple
Én sko er ikke nok. Du må ha …|to 2️⃣|sko 👟|fem
En stolt liten hane danset med en …|svane 🦢|hane 🐓|bjørn
En modig kanin svømte som en …|delfin 🐬|kanin 🐰|hai
Jeg la en rose oppi en …|pose 🛍️|rose 🌹|hatt
Under en stein fant hunden et …|bein 🦴|stein 🪨|egg
En bit med ost lå under en …|kost 🧹|ost 🧀|stol
En søvnig bjørn vinket til en …|ørn 🦅|bjørn 🐻|ape
En rød liten bil fulgte en …|pil ➡️|bil 🚗|buss
Under et tre drakk vi litt …|te 🍵|tre 🌳|vann
Suppe i skål. Vi sitter ved et …|bål 🔥|skål 🥣|hus
En gul sitron så på en …|melon 🍉|sitron 🍋|banan
Lea tok på seg kjole og gikk til sin …|skole 🏫|kjole 👗|venn
Nå teller vi til ti. Så går vi på …|ski 🎿|ti 🔟|kino
En veldig glad hund har pinne i sin …|munn 👄|hund 🐶|sekk
Nå er det natt. Nå sover min …|katt 🐱|natt 🌙|bamse
Hopp, hopp, hopp! Vi går til fjellets …|topp ⛰️|hopp|fot
Tikk, takk, tokke! Det sier en …|klokke ⏰|tokke|mus
Snipp, snapp, snute! Hodet hviler på en …|pute 🛏️|snute|sofa
Natta er lang. Ugla synger en …|sang 🎵|lang|vise
Vi går en tur. Vi klatrer over en …|mur 🧱|tur|stein
Suppa er varm. Den sølte jeg på min …|arm 💪|varm|bukse
Kua sa mø. Den hadde aldri sett …|snø ❄️|mø|regn
Bamsen min, Bo, mistet sin ene …|sko 👟|Bo|vott
En bolle med ris fikk en sulten …|gris 🐷|ris 🍚|hund
Vi ror i en båt. Nå er buksa mi …|våt 💦|båt ⛵|skitten
En stor, snill hai spiste en …|pai 🥧|hai 🦈|kake
Opp fløy en rakett. Ned kom en …|bukett 💐|rakett 🚀|ball
Vi lette etter ei nål bak et …|mål 🥅|nål 🪡|hus`.split("\n").map(s => { const [t, a, b, g] = s.split("|"), [o, e] = a.split(" "), [p, q] = b.split(" "); return { t, o, e, p, pe: q, g }; });
const versHelt = (v, o = v.o) => v.t.replace("…", o + "."), versFig = v => v.pe ? kort([[v.pe, v.p], [v.e, [[v.o, "rod"]]]]) : kort([[v.e, [[v.o, "rod"]]]]);
ferdighet({
  id: "l0-vers", fag: "lesing", trinn: 0, kap: "Lytt og lek", navn: "Gjør ferdig verset", ikon: "🎶", om: "Finn ordet som rimer, så verset blir ferdig.",
  forklar: () => [
    { t: "Et **vers** er en liten sang uten musikk. Ordene på slutten rimer.", f: snakk([["🧒", "En liten mus bor i et hus!"]]) },
    { t: "En liten **mus** bor i et … Hva passer? Det må rime på mus!", f: kort([["🐭", ["m", ["us", "rod"]]], "→", ["❓", "…us"]]) },
    { t: "**Hus!** Mus og hus rimer. Verset er ferdig.", f: kort([["🐭", ["m", ["us", "rod"]]], ["🏠", ["h", ["us", "rod"]]]]) },
    { t: "Triks: Klapp mens du sier verset. Da hører du takten, og rimet kommer nesten av seg selv.", f: snakk([["👏", "En li-ten mus"], ["👏", "bor i et hus!"]]) },
    { t: "Pass på! En mus kan bo i et **tre** også. Men mus og tre rimer ikke. Da blir det ikke et vers.", f: kort([["🐭", ["m", ["us", "rod"]]], ["🌳", ["tr", ["e", "bla"]]]]) }
  ],
  oppgave(n, r) {
    const v = r.av(n < 3 ? VERS0.slice(0, 28) : VERS0), hint = "Si verset høyt. Hør på slutten av ordene.", los = { t: `${versHelt(v)} **${stor1(v.p)}** og **${v.o}** rimer.`, f: versFig(v) };
    const f = andre(r, VERS0, 6, y => y.o === v.o || y.o.slice(-2) === v.o.slice(-2) || y.p.slice(-2) === v.o.slice(-2) || y.e === v.pe || naerRim([v], [y])).filter((x, i, a) => a.findIndex(y => y.e === x.e) === i).slice(0, n < 3 ? 2 : 3);
    if (v.pe && r.sjanse(n < 2 ? .15 : .3)) return { type: "flervalg", sp: "Hvilke to ord rimer i verset?", lyd: versHelt(v), lydtekst: versHelt(v), riktige: [bi(v.pe), bi(v.e)], feil: f.slice(0, n < 4 ? 1 : 2).map(x => bi(x.e)), hint, losning: los };
    if (r.sjanse(n < 2 ? .15 : .3)) { const ja = r.sjanse(.5); return { type: "valg", sp: "Rimer verset?", lyd: versHelt(v, ja ? v.o : v.g), lydtekst: versHelt(v, ja ? v.o : v.g), valg: JANEI, svar: JANEI[ja ? 0 : 1], hint, losning: ja ? los : { t: `**${stor1(v.p)}** og **${v.g}** rimer ikke. Med **${v.o}** blir det rim: ${versHelt(v)}`, f: versFig(v) } }; }
    return { type: "valg", sp: "Hvilket ord gjør verset ferdig?", lyd: v.t.replace(" …", " …?"), lydtekst: v.t, svar: bi(v.e), feil: f.map(x => bi(x.e)), hint: `Hva rimer på «${v.p}»?`, losning: los };
  }
});

const ROB0 = [2, 3, 4].map(k => ORD0.filter(x => x.st.length === k));
ferdighet({
  id: "l0-robot", fag: "lesing", trinn: 0, kap: "Lytt og lek", navn: "Robotspråk", ikon: "🤖", om: "Roboten snakker i biter. Sett bitene sammen til et ord.",
  forklar: () => [
    { t: "Roboten kan ikke si hele ord. Den sier dem i **biter**: Ba. Nan.", les: "Roboten kan ikke si hele ord. Den sier dem i biter. Ba, nan.", f: snakk([["🤖", "Ba … nan …"]]) },
    { t: "Du kan hjelpe! Si bitene fort etter hverandre, så blir de til ett ord: **banan**.", f: kort([["🤖", [["ba", "rod"], " ", ["nan", "bla"]]], "→", ["🍌", [["ba", "rod"], ["nan", "bla"]]]]) },
    { t: "E – le – fant. Hva er det?", les: "E, le, fant. Hva er det?", f: F.brikker(["e", "le", "fant"]) + kort([["🐘", "elefant"]], { d: 2 }) },
    { t: "Triks: Si bitene først sakte, så litt fortere, så helt fort. Til slutt sier du et helt ord!", f: snakk([["🧒", "Tra … tor …"], ["🧒", "Tra-tor."], ["🧒", "Traktor!"]]) },
    { t: "Hvorfor øver vi på dette? Fordi det er slik vi leser! Vi setter små biter sammen til ord.", f: F.brikker(["l", "e", "s", "e"]) }
  ],
  oppgave(n, r) {
    const x = r.av(n < 2 ? ROB0[0] : n < 3 ? [...ROB0[0], ...ROB0[1]] : n < 5 ? [...ROB0[1], ...ROB0[2]] : [...ROB0[1], ...ROB0[2], ...ROB0[2]]), si = y => y.st.join(", "), hint = "Si bitene fort etter hverandre.", los = { t: `${stor1(x.st.join(" – "))}. Det blir **${x.o}**!`, les: `${si(x)}. Det blir ${x.o}!`, f: stavFig(x) + kort([[x.e, x.o]], { d: 1.2 }) };
    const naer = ORD0.filter(y => y !== x && !forveksles(x, y) && (n < 3 ? y.o[0] !== x.o[0] : y.st.length > 1)), f = (n > 2 ? [...r.bland(naer.filter(y => y.o[0] === x.o[0])).slice(0, 1), ...r.bland(naer.filter(y => y.o[0] !== x.o[0]))] : r.bland(naer)).slice(0, n < 3 ? 2 : 3);
    const s = r.tall();
    if (n < 4 && s < .25) { const g = f.filter(y => !y.o.startsWith(x.st[0])); if (x.st[0].length > 1 && g.length > 1) return { type: "valg", sp: "Roboten gikk tom for strøm! Hvilket ord begynte den på?", les: `Roboten gikk tom for strøm! Den sa bare: ${x.st[0]}. Hvilket ord begynte den på?`, fig: snakk([["🤖", stor1(x.st[0]) + " …"]]), svar: bi(x.e), feil: g.map(y => bi(y.e)), hint: "Si navnet på hvert bilde. Hvordan begynner det?", losning: { t: `**${stor1(x.o)}** begynner med **${x.st[0]}**.`, f: stavFig(x) } }; }
    if (n >= 3 && s > .8) return { type: "bygg", sp: "Sett bitene i riktig rekkefølge.", les: `Sett bitene i riktig rekkefølge. Ordet er ${x.o}.`, lyd: x.o, fig: em(x.e), svar: x.st, ekstra: n > 4 ? [r.av(["ko", "ta", "mi", "bu"].filter(q => !x.st.includes(q)))] : [], hint: "Si ordet sakte, og klapp for hver bit.", losning: los };
    if (n >= 3 && s > .62) { const i = r.hel(0, x.st.length - 1), andreB = r.bland([...new Set(ORD0.flatMap(y => y.st))].filter(b => b.length > 1 && b.length < 5 && !x.st.includes(b))).slice(0, 2); return { type: "valg", sp: "Hvilken bit mangler?", les: `Ordet er ${x.o}. Hvilken bit mangler?`, lyd: x.o, fig: em(x.e) + F.brikker(x.st.map((b, j) => j === i ? "?" : b), { farger: x.st.map((_, j) => j === i ? "graa" : FREK[j]) }), svar: x.st[i], feil: andreB, hint: "Si hele ordet i biter. Hvilken bit står ikke der?", losning: los }; }
    if (n >= 2 && s > .45 && s <= .62) { const v = [x, ...f.slice(0, 2)].filter(y => y.st.length > 1); if (v.length > 2) return { type: "par", sp: "Hva sier roboten? Finn bildet som passer.", les: `Hva sier roboten? ${v.map(y => si(y)).join(". ")}.`, par: v.map(y => [y.st.join(" – "), bi(y.e)]), hint, losning: { t: v.map(y => `${stor1(y.st.join(" – "))} er **${y.o}**.`).join(" "), les: v.map(y => y.o).join(", "), f: kort(v.map(y => [y.e, y.o]), { s: 22 }) } }; }
    return { type: "valg", sp: "Hva sier roboten?", les: `Hva sier roboten? ${si(x)}.`, lyd: si(x), fig: snakk([["🤖", x.st.map((b, i) => i ? b : stor1(b)).join(" … ") + " …"]]), svar: bi(x.e), feil: f.map(y => bi(y.e)), hint, losning: los };
  }
});

// to ord som blir ett, med bilde av alt sammen: snø ❄️ mann 👨 snømann ⛄
const SATT0 = "snø ❄️ mann 👨 snømann ⛄|is 🧊 bjørn 🐻 isbjørn 🐻‍❄️|sommer 🏖️ fugl 🐦 sommerfugl 🦋|regn 🌧️ bue 🏹 regnbue 🌈|sol ☀️ briller 👓 solbriller 🕶️|brann 🔥 bil 🚗 brannbil 🚒|fot 🦶 ball 🏐 fotball ⚽|vann 💧 melon 🍈 vannmelon 🍉|jord 🌍 bær 🫐 jordbær 🍓|dør 🚪 klokke ⏰ dørklokke 🛎️|løve 🦁 tann 🦷 løvetann 🌼|panne 🍳 kake 🎂 pannekake 🥞|hånd ✋ ball 🏐 håndball 🤾".split("|").map(s => s.split(" "));
// sammensatte ord der begge delene har bilde (– hvis delen ikke har bilde)
const DEL0 = "hunde+hus hund 🐶 hus 🏠|fugle+hus fugl 🐦 hus 🏠|tre+hus tre 🌳 hus 🏠|eple+kake eple 🍎 kake 🎂|oste+kake ost 🧀 kake 🎂|båt+hus båt ⛵ hus 🏠|løve+tann løve 🦁 tann 🦷|stol+bein stol 🪑 bein 🦴|is+bil is 🍦 bil 🚗|egge+kopp egg 🥚 kopp ☕|te+kopp te 🍵 kopp ☕|heste+sko hest 🐴 sko 👟|nøkkel+ring nøkkel 🔑 ring 💍|prinsesse+kjole prinsesse 👸 kjole 👗|robot+hund robot 🤖 hund 🐶|fiske+båt fisk 🐟 båt ⛵|sykkel+lås sykkel 🚲 lås 🔒|måne+rakett måne 🌙 rakett 🚀|gulrot+kake gulrot 🥕 kake 🎂|sokke+dukke sokk 🧦 dukke 🪆|blomster+kjole blomst 🌼 kjole 👗|dør+nøkkel dør 🚪 nøkkel 🔑|sjokolade+egg sjokolade 🍫 egg 🥚|leke+bil lek - bil 🚗|katte+mat katt 🐱 mat -|muse+felle mus 🐭 felle -|bok+hylle bok 📕 hylle -|banan+skall banan 🍌 skall -|sykkel+hjelm sykkel 🚲 hjelm -|melke+glass melk 🥛 glass -|bursdags+kake bursdag - kake 🎂|gave+papir gave 🎁 papir -|bade+ball bad - ball ⚽|tog+tur tog 🚂 tur -|hage+stol hage - stol 🪑|traktor+hjul traktor 🚜 hjul -|gris+unge gris 🐷 unge -|vinter+sko vinter - sko 👟|bade+and bad - and 🦆|nisse+lue nisse 🎅 lue -|vindus+post vindu 🪟 post -|robot+arm robot 🤖 arm -|rakett+drivstoff rakett 🚀 drivstoff -|jule+gave jul - gave 🎁|brann+stige brann - stige 🪜|regn+sky regn - sky ☁️"
  .split("|").map(s => { const [w, a, ae, b, be] = s.split(" "); return { o: w.replace("+", ""), d: w.split("+"), a, ae: ae === "-" ? "" : ae, b, be: be === "-" ? "" : be }; });
ferdighet({
  id: "l0-toord", fag: "lesing", trinn: 0, kap: "Lytt og lek", navn: "To ord i ett", ikon: "⛄", om: "Snø og mann blir snømann. Hør hvilke ord som gjemmer seg!",
  forklar: () => [
    { t: "Noen ord er laget av **to ord**. Snø og mann blir **snømann**!", f: kort([["❄️", [["snø", "bla"]]], ["👨", [["mann", "rod"]]], "→", ["⛄", [["snø", "bla"], ["mann", "rod"]]]], { s: 22 }) },
    { t: "Si **eplekake**. Hører du de to ordene? Eple og kake.", f: kort([["🍎", [["eple", "gronn"]]], ["🎂", [["kake", "oransje"]]]]) },
    { t: "Vi kan ta bort en del. Si **hundehus**. Ta bort **hus**. Da er det bare hunden igjen!", f: kort([["🐶", [["hunde", "gronn"]]], ["🏠", [["hus", "graa"]]]]) },
    { t: "Triks: Klapp én gang for hvert ord. Eple – kake. To klapp, to ord.", f: snakk([["👏", "eple"], ["👏", "kake"]]) },
    { t: "Rart, ikke sant? En **løvetann** er verken en løve eller en tann. Det er en gul blomst!", f: kort([["🦁", "løve"], ["🦷", "tann"], "→", ["🌼", "løvetann"]], { s: 20 }) }
  ],
  oppgave(n, r) {
    const s = r.tall(), hint = "Si ordet sakte. Hører du to ord?";
    if (s < (n < 3 ? .4 : .2)) { const [a, ae, b, be, o, e] = r.av(SATT0), f = andre(r, SATT0, n < 3 ? 2 : 3, x => x[4] === o); return { type: "valg", sp: `**${stor1(a)}** og **${b}** blir ett ord. Hva får vi?`, fig: kort([[ae, a], [be, b]], { s: 22 }), svar: bi(e), feil: f.map(x => bi(x[5])), hint: "Si de to ordene fort etter hverandre.", losning: { t: `${stor1(a)} og ${b} blir **${o}**.`, f: kort([[ae, a], [be, b], "→", [e, o]], { s: 18 }) } }; }
    const x = r.av(DEL0), beggeE = x.ae && x.be, los = { t: `${stor1(x.o)}: først **${x.d[0]}**, så **${x.d[1]}**.`, f: kort([...(x.ae ? [[x.ae, x.a]] : []), ...(x.be ? [[x.be, x.b]] : [])]) }, feil = (k) => andre(r, DEL0.flatMap(y => [[y.a, y.ae], [y.b, y.be]]).filter(y => y[1] && y[0] !== x.a && y[0] !== x.b), 20).filter((y, i, l) => l.findIndex(z => z[1] === y[1]) === i && y[1] !== x.ae && y[1] !== x.be).slice(0, k);
    if (beggeE && s < .5) return { type: "flervalg", sp: `Hvilke to ord hører du i **${x.o}**?`, riktige: [bi(x.ae), bi(x.be)], feil: feil(n < 3 ? 1 : n < 5 ? 2 : 3).map(y => bi(y[1])), hint, losning: los };
    if (beggeE && n > 2 && s < .68 && x.o !== "tekopp") { const forst = r.sjanse(.5); return { type: "valg", sp: `Hvilket ord kommer **${forst ? "først" : "sist"}** i **${x.o}**?`, svar: bi(forst ? x.ae : x.be), feil: [bi(forst ? x.be : x.ae), ...feil(n > 3 ? 1 : 0).map(y => bi(y[1]))], hint: "Si ordet sakte. Hva sier du først?", losning: los }; }
    const bort = x.be && (!x.ae || r.sjanse(.5)) ? 0 : 1, igjen = bort ? [x.a, x.ae] : [x.b, x.be]; return { type: "valg", sp: `Si **${x.o}**. Ta bort **${x.d[bort]}**. Hva er igjen?`, svar: bi(igjen[1]), feil: feil(n < 3 ? 2 : 3).map(y => bi(y[1])), hint: `${stor1(x.o)}. Hva hører du i tillegg til «${x.d[bort]}»?`, losning: { t: `${stor1(x.o)} uten **${x.d[bort]}** blir **${igjen[0]}**.`, f: kort([[igjen[1], [[igjen[0], "rod"]]]]) } };
  }
});

// Ord med én vokal, der lyden og bokstaven stemmer
const MIDT0 = "sol ☀️|stol 🪑|bok 📕|fot 🦶|krok 🪝|mus 🐭|hus 🏠|mur 🧱|buss 🚌|bil 🚗|pil ➡️|ris 🍚|gris 🐷|fisk 🐟|båt ⛵|nål 🪡|lås 🔒|mål 🥅|bål 🔥|skål 🥣|rev 🦊|hest 🐴|telt ⛺|vest 🦺|løk 🧅|dør 🚪|brød 🍞|bjørn 🐻|sag 🪚|katt 🐱|hatt 🎩|ball ⚽|saks ✂️|mann 👨|tann 🦷|hval 🐳|lys 🕯️".split("|").map(s => { const [o, e] = s.split(" "), i = o.search(/[aeiouyæøå]/); return { o, e, i, v: o[i] }; });
const midtFig = x => [x.e, [x.o.slice(0, x.i), [x.v, "rod"], x.o.slice(x.i + 1)]], VOK0 = [..."aeiouyøå"], NAERV = { a: "åe", e: "iæ", i: "ye", o: "uå", u: "oy", y: "iu", ø: "oy", å: "ao" };
ferdighet({
  id: "l0-midt", fag: "lesing", trinn: 0, kap: "Lytt og lek", navn: "Lyden i midten", ikon: "🎯", om: "Hør hvilken lyd som gjemmer seg midt inni ordet.",
  forklar: () => [
    { t: "Du kan høre den første lyden og den siste lyden. Men inni ordet er det en lyd til!", f: kort([["☀️", ["s", ["o", "rod"], "l"]]]) },
    { t: "Lyden i midten er ofte en du kan **synge** på. En slik lyd heter **vokal**.", f: F.brikker(["a", "e", "i", "o", "u"], { s: 32 }) },
    { t: "Dra ut ordet som en tyggis: bååååååt. Der er den!", les: "Dra ut ordet som en tyggis: båt. Der er den!", f: snakk([["🧒", "Båååååååt!"]]) + kort([["⛵", ["b", ["å", "rod"], "t"]]], { d: 1 }) },
    { t: "Bil og gris har samme lyd i midten. Hør: b{rod:i}l, gr{rod:i}s.", les: "Bil og gris har samme lyd i midten. Hør: bil, gris.", f: kort([["🚗", ["b", ["i", "rod"], "l"]], ["🐷", ["gr", ["i", "rod"], "s"]]]) },
    { t: "Pass på! Mus og mål **begynner** likt. Men i midten er de ulike.", f: kort([["🐭", ["m", ["u", "rod"], "s"]], ["🥅", ["m", ["å", "bla"], "l"]]]) }
  ],
  oppgave(n, r) {
    const L0 = n < 3 ? MIDT0.filter(x => "oiåua".includes(x.v)) : MIDT0, x = r.av(L0), lik = r.bland(MIDT0.filter(y => y.v === x.v && y !== x && !(x.o.slice(x.i) === y.o.slice(y.i) && n > 3))), S = c => n < 4 ? c.toUpperCase() : c, hint = "Dra ut ordet så lenge du kan. Hvilken lyd er det du synger på?", los = { t: `**${stor1(x.o)}** har {rod:${x.v.toUpperCase()}} i midten.`, f: kort([midtFig(x)]) + F.brikker([x.v.toUpperCase(), x.v]) };
    const s = r.tall(), fv0 = [...r.trekk(n < 3 ? VOK0.filter(v => v !== x.v && !NAERV[x.v].includes(v)) : [...NAERV[x.v], ...VOK0.filter(v => v !== x.v && !NAERV[x.v].includes(v) && v !== "e")].slice(0, 5).filter(v => v !== "æ"), n < 3 ? 2 : 3)];
    if (lik.length && s < .35) { const f = andre(r, MIDT0, n < 3 ? 2 : 3, y => y.v === x.v || (NAERV[x.v].includes(y.v) && n < 5)), l = r.bland([lik[0], ...f]); return { type: "valg", sp: `Hva har samme lyd i midten som **${x.o}**?`, les: `Hva har samme lyd i midten som ${x.o}? Er det ${eller(l.map(y => y.o))}?`, fig: em(x.e), svar: bi(lik[0].e), feil: f.map(y => bi(y.e)), hint, losning: { t: `**${stor1(x.o)}** og **${lik[0].o}** har {rod:${x.v.toUpperCase()}} i midten.`, f: kort([midtFig(x), midtFig(lik[0])]) } }; }
    if (n > 1 && s < .55) { const fe = fv0.slice(0, 2); return { type: "fyll", sp: "Hvilken bokstav mangler i midten?", les: `Ordet er ${x.o}. Hvilken bokstav mangler i midten?`, lyd: x.o, fig: em(x.e), tekst: `${S(x.o.slice(0, x.i))}[${S(x.v)}|${fe.map(S).join("|")}]${S(x.o.slice(x.i + 1))}`, svar: x.o, hint, losning: los }; }
    if (n > 2 && s < .7) { const [v1, v2] = r.trekk(["o", "u", "i", "å", "a"], 2), a = r.trekk(MIDT0.filter(y => y.v === v1), 2), b = r.trekk(MIDT0.filter(y => y.v === v2), 2); return { type: "sorter", sp: `Hvilken lyd er i midten: **${v1.toUpperCase()}** eller **${v2.toUpperCase()}**?`, les: `Hvilken lyd er i midten: ${v1.toUpperCase()} eller ${v2.toUpperCase()}? Du ser ${og(r.bland([...a, ...b]).map(y => y.o))}.`, kurver: [v1.toUpperCase(), v2.toUpperCase()], ting: [...a.map(y => [bi(y.e), 0]), ...b.map(y => [bi(y.e), 1])], hint, losning: { t: `${stor1(og(a.map(y => y.o)))} har **${v1.toUpperCase()}**. ${stor1(og(b.map(y => y.o)))} har **${v2.toUpperCase()}**.`, f: kort([...a, ...b].map(midtFig), { s: 22 }) } }; }
    return { type: "valg", sp: `Hvilken lyd er i midten av **${n < 3 ? x.o.slice(0, x.i) + "_" + x.o.slice(x.i + 1) : "ordet"}**?`, les: `Hvilken lyd er i midten av ${x.o}?`, fig: em(x.e), svar: S(x.v), feil: fv0.map(S), hint, losning: los };
  }
});

/* ---------- De første ordene ---------- */
const LES2A = "is 🍦|ku 🐄|to 2️⃣|te 🍵|do 🚽|tå 🦶|ni 9️⃣|ti 🔟|le 😂|gå 🚶|ro 🚣|se 👀|sy 🧵|by 🏙️|ri 🏇|ja 👍".split("|").map(s => s.split(" "));
const TVIL2 = { le: "lo", se: "så", ja: "jo" };   // passer også til bildet, så de er aldri feil svar
const lyder0 = (o, e) => F.svg(o.length * 74 + (e ? 104 : 10), 92, [...o].map((c, i) => A.flytt(`<rect x="${6 + i * 74}" y="16" width="58" height="58" rx="12" fill="var(--felt)" stroke="${FARGE[FREK[i]]}" stroke-width="3"/>` + F.tx(35 + i * 74, 60, c, { s: 40, f: FREK[i] }), { fra: [i * 26, 0], d: .3 + i * .5, v: .7 })).join("") + (e ? A.inn(`<text x="${o.length * 74 + 50}" y="66" font-size="54" text-anchor="middle">${e}</text>`, .6 + o.length * .5) : ""), { alt: [...o].join(" "), maks: (o.length * 74 + (e ? 104 : 10)) * 1.15 });
const ordFig = o => storT(o, 44), LESBILDE = "Les ordet. Hvilket bilde passer?";
// Ord som er like lange og nesten like: så må man se på hver bokstav
const nesten = (o, l) => l.filter(q => q !== o && Math.abs(q.length - o.length) < 2).map(q => [q, [...q].reduce((s, c, i) => s + (c === o[i] ? 2 : o.includes(c) ? 1 : 0), 0)]).sort((a, b) => b[1] - a[1]).map(q => q[0]);
ferdighet({
  id: "l0-les2", fag: "lesing", trinn: 0, kap: "De første ordene", navn: "Les ord med to lyder", ikon: "IS", om: "To bokstaver, to lyder, ett ord. Nå leser du!",
  forklar: () => [
    { t: "Nå skal du lese! Et ord kan ha bare **to** bokstaver.", f: F.brikker(["I", "S"], { s: 44 }) },
    { t: "Si lyden til den første bokstaven. Hold på den, og gli over i den neste: **Iiiisss**.", les: "Si lyden til den første bokstaven. Hold på den, og gli over i den neste.", f: lyder0("IS") },
    { t: "**IS**! Du leste et ord.", f: lyder0("IS", "🍦") },
    { t: "Hvorfor glir vi? Hvis du stopper mellom lydene, blir det vanskelig å høre ordet. Lydene må holde hverandre i hånda.", f: snakk([["🧒", "I … s?"], ["🧒", "Iiiss! Is!"]]) },
    { t: "Pass på: Begynn alltid til **venstre**. **IS** er noe du spiser. **SI** er noe du gjør med munnen!", f: kort([["🍦", [["I", "rod"], ["S", "bla"]]], ["💬", [["S", "bla"], ["I", "rod"]]]]) }
  ],
  oppgave(n, r) {
    const S = o => n < 4 ? o.toUpperCase() : o, [o, e] = r.av(LES2A), s = r.tall(), hint = "Begynn til venstre. Hold på den første lyden, og gli over i den neste.", los = { t: `${[...S(o)].join(" + ")} blir **${S(o)}**.`, les: `Det står ${o}.`, f: lyder0(S(o), e) }, f = andre(r, LES2A, n < 2 ? 1 : n < 4 ? 2 : 3, x => x[0] === o || /^(gå|tå)$/.test(o) && /^(gå|tå)$/.test(x[0]) || /^(to|ni|ti)$/.test(o) && n < 3 && /^(to|ni|ti)$/.test(x[0]));
    if (s < .34) return { type: "valg", sp: LESBILDE, fig: ordFig(S(o)), svar: bi(e), feil: f.map(x => bi(x[1])), hint, losning: los };
    if (s < .52) { const v = [[...o].reverse().join(""), ...r.bland([..."aeiouå"].flatMap(c => [o.replace(/[aeiouyå]/, c)])), ...f.map(x => x[0])].filter((x, i, a) => x !== o && x !== TVIL2[o] && a.indexOf(x) === i); return { type: "valg", sp: "Hvilket ord passer til bildet?", les: `Bildet viser: ${o}. Hvilket ord passer?`, fig: em(e), svar: S(o), feil: r.bland(v.slice(0, 5)).slice(0, n < 2 ? 1 : n < 4 ? 2 : 3).map(S), hint: "Les hvert ord sakte.", losning: los }; }
    if (s < .66 && n > 1) { const v = r.trekk(LES2A, n < 4 ? 3 : 4); return { type: "par", sp: "Les ordene. Finn bildene.", par: v.map(x => [S(x[0]), bi(x[1])]), hint, losning: { t: v.map(x => `**${S(x[0])}**: ${x[1]}`).join("  ") } }; }
    if (s < .78 && n > 1) { const i = r.hel(0, 1), c = o[i], bok = i === o.search(/[aeiouyå]/) ? [..."aeiouy"] : [..."smlkrtbnd"], fe = r.bland(bok.filter(q => q !== c && o.slice(0, i) + q + o.slice(i + 1) !== TVIL2[o] && !LES2A.some(x => x[0] === o.slice(0, i) + q + o.slice(i + 1)))).slice(0, 2); return { type: "fyll", sp: "Hvilken bokstav mangler?", les: `Ordet er ${o}. Hvilken bokstav mangler?`, lyd: o, fig: em(e), tekst: `${S(o.slice(0, i))}[${S(c)}|${fe.map(S).join("|")}]${S(o.slice(i + 1))}`, svar: o, hint: "Si ordet sakte. Hvilken lyd ser du ikke?", losning: los }; }
    // Stavelser uten bilde: gli fra den ene lyden til den andre
    const k = r.av([...(n < 3 ? "smlrnf" : "smlrnfvbkthg")]), v = r.av([...(n < 3 ? "aoiu" : "aeiouåø")]), bak = n > 2 && r.sjanse(.35), st = bak ? v + k : k + v, kf = r.trekk([..."smlrnfvbk"].filter(q => q !== k), 2), vf = r.trekk([..."aoiuåø"].filter(q => q !== v && !("oåu".includes(v) && "oåu".includes(q))), 2), fe = (bak ? [k + v, v + kf[0], vf[0] + k] : [v + k, k + vf[0], kf[0] + v]).slice(n < 2 ? 1 : 0).slice(0, n < 2 ? 2 : 3);
    return { type: "valg", sp: "Hør. Hva står det?", lyd: st, lydtekst: `Finn «${n < 4 ? st : st.toUpperCase()}».`, svar: S(st), feil: fe.map(S), hint: "Hvilken lyd hørte du først?", losning: { t: `${S(st[0])} + ${S(st[1])} blir **${S(st)}**.`, les: `Det står ${st}.`, f: lyder0(S(st)) } };
  }
});

// «Ski» og «sky» er ikke med her, for sj-lyden kommer først på 2. trinn. Tre lyder. Gruppe 1: lyder du kan holde på. 2: alle slags. 3: to konsonanter foran. 4: fire lyder
const LES3 = [
  "sol ☀️|mus 🐭|løk 🧅|rev 🦊|ris 🍚|nål 🪡|lås 🔒|mål 🥅|mur 🧱|sag 🪚|fot 🦶|lys 🕯️|syk 🤒|fem 5️⃣",
  "hus 🏠|bil 🚗|båt ⛵|bok 📕|tog 🚂|dør 🚪|pil ➡️|bål 🔥|kål 🥬|gul 🟡|ape 🐵|øre 👂|ost 🧀|ulv 🐺|ark 📄|arm 💪",
  "sko 👟|fly ✈️|tre 🌳|snø ❄️|bro 🌉|frø 🌱|blå 🔵",
  "fisk 🐟|hest 🐴|gris 🐷|melk 🥛|saks ✂️|stol 🪑|kost 🧹|måne 🌙|rose 🌹|kake 🎂|ball ⚽|katt 🐱|løve 🦁|nese 👃|pose 🛍️|buss 🚌|telt ⛺|vest 🦺|krok 🪝|skål 🥣|hatt 🎩|sokk 🧦|sopp 🍄|bein 🦴"
].map(l => l.split("|").map(s => s.split(" ")));
const L3 = n => n < 2 ? LES3[0] : n < 3 ? [...LES3[0], ...LES3[1]] : n < 4 ? [...LES3[0], ...LES3[1], ...LES3[2]] : n < 5 ? [...LES3[1], ...LES3[2], ...LES3[2], ...LES3[3]] : [...LES3[2], ...LES3[3], ...LES3[3]];
const FORV3 = (a, b) => ["sol gul", "hest løve", "gul sol måne", "snø ski", "syk", "ape", "arm", "mål ball", "båt fisk", "bok ark", "frø tre", "bro", "sky", "sopp"].some(l => l.split(" ").includes(a) && l.split(" ").includes(b)) && a !== b;
const LIK3 = "sol sal sul los|mus mas mos sum|løk lak lek køl|rev rav ver rov|ris ras is sir|nål nal mål lån|lås les los sål|mål mal nål lam|mur mor mar rum|sag seg sog gas|fot fat tof fat|lys les los syl|syk søk sak kys|fem fam mef fom|hus has his suh|bil bal bål lib|båt bat tåb bit|bok bak båk kob|tog tag tig got|dør dyr der rød|pil pål pel lip|bål bol bil låb|kål kul køl lok|gul gal gol lug|ape ope epa ale|øre ere åre ære|ost øst ist tos|ulv elv alv vul|ark erk ork kar|arm orm erm mar|sko ski skå kso|ski sko sky kis|fly flå fli lyf|tre tro tri ret|snø sno sni øns|bro bra bri rob|sky ski sko kys|frø fri fra ørf|blå bla blø låb|fisk fiks fesk fikk|hest hast rest hist|gris gres grus rigs|melk malk mulk kelm|saks suks seks taks|stol stul stal slot|kost kast rost stok|måne mane mene måle|rose rase rise sore|kake koke keke eka|ball bill bøll fall|katt kutt kott takk|løve leve låve løpe|nese nise nase sene|pose pøse puse poke|buss boss biss suss|telt talt tult felt|vest vist vast rest|krok krak krøk rok|skål skal skil sål|hatt hett hutt matt|sokk sukk sakk kokk|sopp supp sipp topp|bein bain bin bien".split("|").map(s => s.split(" ")).reduce((a, [o, ...f]) => { a[o] = [...new Set(f)].filter(x => x !== o); return a; }, {});
ferdighet({
  id: "l0-les3", fag: "lesing", trinn: 0, kap: "De første ordene", navn: "Les ord med tre lyder", ikon: "SOL", om: "Les ekte ord, som sol, bil og rev.",
  forklar: () => [
    { t: "Kan du lese to bokstaver, kan du lese **tre**. Du holder bare på litt til!", f: lyder0("SOL") },
    { t: "Start med S. Gli over i O. Gli over i L. **SOL**!", les: "Start med den første lyden. Gli over i den neste, og så i den siste. Sol!", f: lyder0("SOL", "☀️") },
    { t: "Sett fingeren under bokstavene, og flytt den mens du leser. Da hopper du ikke over noen.", f: F.svg(236, 116, "SOL".split("").map((c, i) => F.tx(50 + i * 68, 62, c, { s: 54, f: FREK[i] })).join("") + A.flytt(`<text x="50" y="108" font-size="34" text-anchor="middle">☝️</text>`, { fra: [0, 0], til: [136, 0], d: .4, v: 2.4 }), { alt: "SOL med en finger under", maks: 280 }) },
    { t: "Ble det bare en rar lyd? Prøv en gang til, litt fortere. Plutselig hører du ordet!", f: snakk([["🧒", "Buuuiiilll?"], ["🧒", "Biiil. Bil!"]]) },
    { t: "Pass på! **MUS** og **HUS** er nesten like. Se nøye på den første bokstaven.", f: kort([["🐭", [["M", "rod"], "US"]], ["🏠", [["H", "bla"], "US"]]]) }
  ],
  oppgave(n, r) {
    const S = o => n < 3 ? o.toUpperCase() : o, L = L3(n), [o, e] = r.av(L), hint = "Gli fra bokstav til bokstav. Pek med fingeren.", los = { t: `${[...S(o)].join(" – ")}. Det står **${S(o)}**.`, les: `Det står ${o}.`, f: lyder0(S(o), e) };
    const ut = [...LES3[0], ...LES3[1], ...LES3[2], ...(n > 3 ? LES3[3] : [])].filter(x => x[0] !== o && !FORV3(x[0], o)), nr = nesten(o, ut.map(x => x[0])).slice(0, 7), f = n < 3 ? andre(r, ut.filter(x => x[0][0] !== o[0]), 2) : r.bland(nr).slice(0, n < 4 ? 2 : 3).map(q => ut.find(x => x[0] === q)), s = r.tall();
    if (s < .3) return { type: "valg", sp: LESBILDE, fig: ordFig(S(o)), svar: bi(e), feil: f.map(x => bi(x[1])), hint, losning: los };
    if (s < .55) return { type: "valg", sp: "Hvilket ord passer til bildet?", les: `Bildet viser: ${o}. Hvilket ord passer?`, fig: em(e), svar: S(o), feil: (n < 3 ? f.map(x => x[0]) : r.trekk(LIK3[o], Math.min(LIK3[o].length, n < 4 ? 2 : 3))).map(S), hint: "Les hvert ord helt til siste bokstav.", losning: los };
    if (s < .7) { const v = r.trekk(L, n < 3 ? 3 : n < 5 ? 4 : 5).filter((x, i, a) => !a.slice(0, i).some(y => y[0] === x[0] || FORV3(x[0], y[0]))); if (v.length > 2) return { type: "par", sp: "Les ordene. Finn bildene.", par: v.map(x => [S(x[0]), bi(x[1])]), hint, losning: { t: v.map(x => `**${S(x[0])}**: ${x[1]}`).join("  ") } }; }
    if (s < .85) { const ja = r.sjanse(.5), w = ja ? o : n < 3 ? f[0][0] : r.av(nr); return { type: "valg", sp: "Er det riktig ord til bildet?", fig: em(e) + storT(S(w), 38), valg: JANEI, svar: JANEI[ja ? 0 : 1], hint: "Les ordet først. Se på bildet etterpå.", losning: ja ? los : { t: `Det står **${S(w)}**. Bildet viser **${S(o)}**.`, les: `Det står ${w}. Bildet viser ${o}.`, f: lyder0(S(o), e) } }; }
    const dyr = L.filter(x => /^(mus|rev|ape|ulv|fisk|hest|gris|katt|løve)$/.test(x[0])), ting = L.filter(x => /^(sol|lås|mål|mur|sag|hus|bil|båt|bok|tog|dør|sko|ski|fly|saks|stol|kost|ball|buss|telt|hatt|sokk)$/.test(x[0]));
    if (dyr.length > 1) { const a = r.trekk(dyr, Math.min(dyr.length, n < 4 ? 2 : 3)).filter((x, i, q) => q.findIndex(y => y[0] === x[0]) === i), b = r.trekk(ting, n < 4 ? 2 : 3).filter((x, i, q) => q.findIndex(y => y[0] === x[0]) === i); return { type: "flervalg", sp: "Les ordene. Trykk på alle **dyrene**.", riktige: a.map(x => S(x[0])), feil: b.map(x => S(x[0])), hint, losning: { t: `Dyrene er **${og(a.map(x => S(x[0])))}**.`, f: kort(a.map(x => [x[1], S(x[0])])) } }; }
    return { type: "valg", sp: LESBILDE, fig: ordFig(S(o)), svar: bi(e), feil: f.map(x => bi(x[1])), hint, losning: los };
  }
});

// Par der bare én bokstav er ulik. Tallet er plassen til bokstaven som byttes
const BYTT0 = "mus 🐭 hus 🏠|bil 🚗 pil ➡️|mål 🥅 bål 🔥|nål 🪡 mål 🥅|kål 🥬 nål 🪡|bål 🔥 kål 🥬|hest 🐴 vest 🦺|tann 🦷 mann 👨|sokk 🧦 kokk 👨‍🍳|katt 🐱 hatt 🎩|rose 🌹 pose 🛍️|kopp ☕ sopp 🍄|sopp 🍄 topp ⛰️|bil 🚗 bål 🔥|ark 📄 arm 💪|arm 💪 orm 🪱|to 2️⃣ tå 🦶|te 🍵 to 2️⃣|ti 🔟 ni 9️⃣|ti 🔟 te 🍵|ro 🚣 to 2️⃣|sy 🧵 by 🏙️|le 😂 se 👀|ri 🏇 ro 🚣|lys 🕯️ lås 🔒"
  .split("|").map(s => s.split(" ")).flatMap(([a, ae, b, be]) => [[a, ae, b, be], [b, be, a, ae]]).map(([a, ae, b, be]) => ({ a, ae, b, be, i: [...a].findIndex((c, i) => c !== b[i]) }));
const byttFig = x => { const w = 58, B = x.a.length * w; return F.svg(B * 2 + 150, 124, [...x.a].map((c, i) => F.tx(30 + i * w, 66, c.toUpperCase(), { s: 46, f: i === x.i ? "bla" : "ink" })).join("") + A.vis(F.tx(B + 40, 62, "→", { s: 36, f: "graa" }), .9) + [...x.b].map((c, i) => i === x.i ? A.flytt(A.vis(F.tx(B + 96 + i * w, 66, c.toUpperCase(), { s: 46, f: "rod" }), 1.2, .2), { fra: [0, -46], d: 1.2, v: .6 }) : A.vis(F.tx(B + 96 + i * w, 66, c.toUpperCase(), { s: 46 }), 1)).join("") + `<text x="${B / 2}" y="112" font-size="34" text-anchor="middle">${x.ae}</text>` + A.inn(`<text x="${B * 1.5 + 66}" y="112" font-size="34" text-anchor="middle">${x.be}</text>`, 1.9), { alt: `${x.a} blir ${x.b}`, maks: Math.min(480, B * 2 + 150) }); };
ferdighet({
  id: "l0-bytt", fag: "lesing", trinn: 0, kap: "De første ordene", navn: "Bytt én bokstav", ikon: "🔁", om: "Én ny bokstav, og vips: musa blir et hus!",
  forklar: () => [
    { t: "Ett ord kan bli til et annet. Du bytter bare **én** bokstav!", f: byttFig(BYTT0[0]) },
    { t: "**M**US har M først. Bytter vi M med **H**, blir det **H**US.", les: "Mus begynner med M. Bytter vi den ut med H, blir det hus.", f: kort([["🐭", [["M", "bla"], "US"]], "→", ["🏠", [["H", "rod"], "US"]]]) },
    { t: "Noen ganger er det en bokstav lenger inn som byttes. T**O** og T**Å**. Les helt til slutten!", les: "Noen ganger er det en bokstav lenger inn som byttes. To og tå. Les helt til slutten!", f: byttFig(BYTT0.find(x => x.a === "to" && x.b === "tå")) },
    { t: "Triks: Si resten av ordet først: **US**. Så setter du den nye lyden foran.", les: "Triks: Si resten av ordet først. Så setter du den nye lyden foran.", f: F.brikker(["M", "H", "US"], { farger: ["bla", "rod", "gronn"] }) }
  ],
  oppgave(n, r) {
    const S = o => n < 4 ? o.toUpperCase() : o, B = n < 2 ? BYTT0.filter(x => x.i === 0) : BYTT0, x = r.av(B), i = x.i, C = S(x.b[i]), G = S(x.a[i]), s = r.tall(), hint = "Les hele ordet på nytt, helt til siste bokstav.", los = { t: `**${S(x.a)}** blir **${S(x.b)}** når ${G} byttes med ${C}.`, f: byttFig(x) };
    const f = andre(r, BYTT0, 6, y => y.b === x.b || y.b === x.a).filter((y, j, l) => l.findIndex(z => z.b === y.b) === j);
    if (s < .4) return { type: "valg", sp: `Bytt **${G}** med **${C}**. Hvilket bilde passer nå?`, fig: F.brikker([...S(x.a)], { s: 34, farger: [...x.a].map((_, j) => j === i ? "rod" : "graa") }), svar: bi(x.be), feil: [bi(x.ae), ...f.slice(0, n < 3 ? 1 : 2).map(y => bi(y.be))], hint, losning: los };
    if (s < .65) { const fe = r.bland([..."smlkbtrnphf"].filter(c => S(c) !== C && c !== x.a[i] && !BYTT0.some(y => y.b === x.b.slice(0, i) + c + x.b.slice(i + 1)))), vok = /[aeiouyøå]/.test(x.b[i]) ? r.bland([..."aeiouy"].filter(c => c !== x.b[i] && c !== x.a[i])) : fe; return { type: "fyll", sp: "Hvilken bokstav mangler nå?", les: `Først sto det ${x.a}. Nå skal det bli ${x.b}. Hvilken bokstav mangler?`, lyd: x.b, fig: kort([[x.ae, S(x.a)], "→", [x.be]]), tekst: `${S(x.b.slice(0, i))}[${C}|${[G, ...vok.slice(0, n < 3 ? 1 : 2).map(S)].join("|")}]${S(x.b.slice(i + 1))}`, svar: x.a + x.b, hint: `Si «${x.b}» sakte.`, losning: los }; }
    if (s < .8 && n > 1) { const y = r.av(BYTT0.filter(y => ![x.a, x.b].includes(y.a) && ![x.a, x.b].includes(y.b))), v = [[x.a, x.ae], [x.b, x.be], [y.a, y.ae], ...(n > 3 ? [[y.b, y.be]] : [])]; return { type: "par", sp: "Ordene er nesten like. Finn riktig bilde.", par: v.map(q => [S(q[0]), bi(q[1])]), hint, losning: { t: v.map(q => `**${S(q[0])}**: ${q[1]}`).join("  ") } }; }
    return { type: "valg", sp: "Les nøye! Hvilket bilde passer til ordet?", fig: ordFig(S(x.b)), svar: bi(x.be), feil: [bi(x.ae), ...f.slice(0, n < 5 ? 1 : 2).map(y => bi(y.be))], hint, losning: { t: `Det står **${S(x.b)}**. Det er nesten likt **${S(x.a)}**, men én bokstav er ulik.`, les: `Det står ${x.b}. Det er nesten likt ${x.a}, men én bokstav er ulik.`, f: kort([[x.be, [S(x.b.slice(0, i)), [C, "rod"], S(x.b.slice(i + 1))]], [x.ae, [S(x.a.slice(0, i)), [G, "bla"], S(x.a.slice(i + 1))]]]) } };
  }
});

// To ting sammen i ett bilde: og (ved siden av), på (oppå), under
const smaa2 = (a, rel, b) => rel === "og" ? F.svg(150, 92, `<text x="42" y="66" font-size="54" text-anchor="middle">${a}</text><text x="110" y="66" font-size="54" text-anchor="middle">${b}</text>`, { maks: 170 }) : rel === "på" ? F.svg(120, 118, `<text x="60" y="108" font-size="62" text-anchor="middle">${b}</text><text x="60" y="48" font-size="42" text-anchor="middle">${a}</text>`, { maks: 130 }) : F.svg(120, 118, `<text x="60" y="58" font-size="62" text-anchor="middle">${b}</text><text x="60" y="108" font-size="42" text-anchor="middle">${a}</text>`, { maks: 130 });
const HVEM0 = "mus 🐭|rev 🦊|ku 🐄|ulv 🐺|katt 🐱|gris 🐷|ape 🐵".split("|").map(s => s.split(" ")), HVA0 = "is 🍦|sol ☀️|bok 📕|ost 🧀|løk 🧅|sko 👟|bil 🚗|ball ⚽|te 🍵|fisk 🐟".split("|").map(s => s.split(" ")), STED0 = "bil 🚗|hus 🏠|båt ⛵|tog 🚂|fly ✈️|stol 🪑|do 🚽|buss 🚌|bok 📕|ball ⚽".split("|").map(s => s.split(" "));
ferdighet({
  id: "l0-lesto", fag: "lesing", trinn: 0, kap: "De første ordene", navn: "Les flere ord sammen", ikon: "🐄🚗", om: "Les små setninger med ku, bil og sol.", krever: ["l0-les3"],
  forklar: () => [
    { t: "Når du kan lese ett ord, kan du lese to og tre på rad.", f: setn([["KU", "rod"], " OG ", ["SOL", "bla"]], 40) },
    { t: "Mellom ordene er det et lite **mellomrom**. Der kan du puste.", f: F.svg(300, 84, F.tx(62, 50, "KU", { s: 40, f: "rod" }) + F.tx(150, 50, "OG", { s: 40 }) + F.tx(242, 50, "SOL", { s: 40, f: "bla" }) + A.inn(F.tx(107, 78, "↑", { s: 24, f: "gronn" }) + F.tx(192, 78, "↑", { s: 24, f: "gronn" }), .8), { alt: "KU OG SOL med piler til mellomrommene", maks: 340 }) },
    { t: "**OG** betyr at begge er med: en ku og en sol.", f: smaa2("🐄", "og", "☀️") },
    { t: "**PÅ** betyr at noe er oppå. En ku på en bil? Oi!", f: smaa2("🐄", "på", "🚗") },
    { t: "Les alle ordene før du svarer. MUS OG IS og MUS OG OST begynner helt likt!", f: kort([["🐭"], ["🍦"]]) + kort([["🐭"], ["🧀"]], { d: 1 }) }
  ],
  oppgave(n, r) {
    const S = t => n < 4 ? t.toUpperCase() : t, rel = n < 2 ? "og" : n < 4 ? r.av(["og", "på"]) : r.av(["og", "på", "under"]), A0 = HVEM0.slice(0, n < 3 ? 4 : 7), Bl = (rel === "og" ? HVA0.slice(0, n < 3 ? 7 : 10) : STED0), a = r.av(A0), b = r.av(Bl), tekst = `${a[0]} ${rel} ${b[0]}`, hint = "Les ett ord om gangen. Hva så du først?", lag = (x, q, y) => ({ f: smaa2(x[1], q, y[1]) });
    const a2 = r.av(A0.filter(x => x !== a)), b2 = r.av(Bl.filter(x => x !== b)), los = { t: `Det står **${S(tekst)}**.`, les: `Det står: ${tekst}.`, f: smaa2(a[1], rel, b[1]) }, fe = n < 2 ? [lag(a2, rel, b2), lag(a2, rel, b)] : [lag(a2, rel, b), lag(a, rel, b2), ...(n > 3 ? [rel === "og" ? lag(a2, rel, b2) : lag(a, rel === "på" ? "under" : "på", b)] : [])], s = r.tall();
    if (s < .45) return { type: "valg", sp: "Les. Hvilket bilde passer?", fig: storT(S(tekst), 36), svar: lag(a, rel, b), feil: fe, hint, losning: los };
    if (s < .75) return { type: "valg", sp: "Hva står det om bildet?", fig: smaa2(a[1], rel, b[1]), svar: S(tekst), feil: [`${a2[0]} ${rel} ${b[0]}`, `${a[0]} ${rel} ${b2[0]}`, ...(n > 3 ? [rel === "og" ? `${a2[0]} og ${b2[0]}` : `${a[0]} ${rel === "på" ? "under" : "på"} ${b[0]}`] : [])].map(S), hint: "Se hvem som er med på bildet. Les så linjene.", losning: los };
    if (s < .88 && n > 2) { const v = r.trekk(A0, 3), w = r.trekk(Bl, 3); return { type: "par", sp: "Les. Finn bildene som passer.", par: v.map((x, i) => [S(`${x[0]} ${rel} ${w[i][0]}`), lag(x, rel, w[i])]), hint, losning: { t: v.map((x, i) => `**${S(`${x[0]} ${rel} ${w[i][0]}`)}**: ${x[1]}${w[i][1]}`).join("\n") } }; }
    return { type: "bygg", sp: "Legg ordene så de passer til bildet.", les: `Legg ordene så de passer til bildet: ${tekst}.`, fig: smaa2(a[1], rel, b[1]), svar: [a[0], rel, b[0]].map(S), skille: " ", ...(rel === "og" ? { ogsaa: [S(`${b[0]} og ${a[0]}`)] } : {}), ekstra: n > 2 ? [S(b2[0])] : [], hint: "Hvem er med? Hvor er de?", losning: los };
  }
});

/* ---------- Ord og mening ---------- */
// ord, bilde, motsatt ord, bilde
const MOT0 = "stor 🐘 liten 🐜|varm 🔥 kald ❄️|dag ☀️ natt 🌙|glad 😀 trist 😢|våken 👀 trøtt 😴|opp ⬆️ ned ⬇️|tung 🪨 lett 🪶|rask 🐆 treg 🐌|hard 🧱 myk 🧸|gammel 👵 ung 👶|våt 💦 tørr 🏜️|søt 🍯 sur 🍋|åpen 🔓 låst 🔒|lang 🐍 kort 🐛|høyt ⛰️ lavt 🍄|ja 👍 nei 👎|sint 😠 blid 😊|frisk 💪 syk 🤒|sommer 🏖️ vinter ⛄".split("|").map(s => s.split(" "));
// Hva er mest …? Bildene står fra minst til mest, og forskjellen er stor
const MEST0 = "størst|🐜 🐱 🐘;minst|🐘 🐱 🐜;størst|🐝 🐰 🐳;minst|🐳 🐶 🐞;tyngst|🪶 🍎 🚗;lettest|🚗 📕 🪶;raskest|🐌 🚲 🚀;tregest|🚀 🐴 🐌;varmest|❄️ 🍵 🔥;kaldest|🔥 🍞 🧊;høyest|🍄 🚪 ⛰️;lavest|⛰️ 🏠 🌼;eldst|👶 👦 👴;yngst|👵 👨 👶;mykest|🪨 🍎 🧸;hardest|🧸 🍞 🪨;surest|🍯 🍞 🍋;lengst unna|👟 🏠 🌙;høyest i lufta|🐟 🐱 ✈️;dypest nede|✈️ 🌳 🐟;minst|🚌 🐴 🐭;størst|🍓 ⚽ 🏠;raskest|🐢 🚲 ✈️;tregest|🚗 🐰 🐢;lettest|🐘 🪑 🎈;tyngst|🎈 🧸 🐘;kaldest|☀️ 🍌 ❄️;varmest|🍦 🍞 ☀️".split(";").map(s => { const [q, b] = s.split("|"); return [q, b.split(" ")]; });
const plass0 = (e, hvor) => F.svg(130, 130, (hvor === "bak" ? `<text x="92" y="64" font-size="46" text-anchor="middle">${e}</text>` : "") + `<rect x="36" y="${hvor === "under" ? 14 : 58}" width="58" height="${hvor === "under" ? 50 : 58}" rx="7" fill="${FARGE.oransje}" stroke="var(--ink)" stroke-width="3"/><path d="M36 ${hvor === "under" ? 30 : 76}h58" stroke="var(--ink)" stroke-width="3"/>` + (hvor === "bak" ? "" : `<text x="${{ over: 65, under: 65, foran: 65, ved: 112 }[hvor]}" y="${{ over: 52, under: 116, foran: 122, ved: 112 }[hvor]}" font-size="${hvor === "ved" ? 34 : 42}" text-anchor="middle">${e}</text>`), { maks: 140 });
const PLASSORD = { over: "oppå", under: "under", bak: "bak", foran: "foran", ved: "ved siden av" };
ferdighet({
  id: "l0-motsatt", fag: "lesing", trinn: 0, kap: "Ord og mening", navn: "Stor, liten, over, under", ikon: "🐘🐜", om: "Finn det motsatte, og ord for hvor ting er.",
  forklar: () => [
    { t: "Noen ord er helt **motsatt** av hverandre. En elefant er stor. En maur er liten.", f: kort([["🐘", [["stor", "rod"]]], ["🐜", [["liten", "bla"]]]]) },
    { t: "Ild er varm. Snø er kald. **Varm** og **kald** er motsatt.", f: kort([["🔥", [["varm", "rod"]]], ["❄️", [["kald", "bla"]]]]) },
    { t: "Noen ord forteller **hvor** ting er. Katten er **oppå** esken. Nå er den **under**!", f: plass0("🐱", "over") + plass0("🐱", "under") },
    { t: "Triks: Lek det med kroppen! Strekk deg **høyt**. Bøy deg **lavt**. Gå **sakte**. Løp **fort**.", f: snakk([["🧍", "Høyt oppe!"], ["🧎", "Lavt nede!"]]) },
    { t: "Pass på! Varm og sol er ikke motsatt. De hører sammen. Motsatt betyr **helt annerledes**.", f: kort([["☀️", [["varm", "rod"]]], ["⛄", [["kald", "bla"]]]]) }
  ],
  oppgave(n, r) {
    const s = r.tall();
    if (s < .4) { const m = r.av(n < 2 ? MOT0.slice(0, 9) : MOT0), snu = r.sjanse(.5), [a, ae, b, be] = snu ? [m[2], m[3], m[0], m[1]] : m, f = andre(r, MOT0.filter(x => x !== m).flatMap(x => [[x[0], x[1]], [x[2], x[3]]]), 30, x => /^(blid|trist|glad|sint|trøtt|våken|frisk|syk|ja|nei|opp|ned)$/.test(x[0]) || x[1] === ae || (/(varm|kald|sommer|vinter|dag|natt|våt|tørr)/.test(a) && /(varm|kald|sommer|vinter|dag|natt|våt|tørr)/.test(x[0])) || (/^(stor|liten|høyt|lavt|lang|kort|gammel|ung|tung|lett|rask|treg|hard|myk)$/.test(a) && /^(stor|liten|høyt|lavt|lang|kort|gammel|ung|tung|lett|rask|treg|hard|myk)$/.test(x[0]))).filter((x, i, l) => l.findIndex(y => y[1] === x[1]) === i);
      const reserve = [["", "🍌"], ["", "🚲"], ["", "🎸"], ["", "✉️"]]; return { type: "valg", sp: `Hva er det motsatte av **${a}**?`, fig: em(ae), svar: bi(be), feil: [...f, ...r.bland(reserve)].slice(0, n < 3 ? 2 : 3).map(x => bi(x[1])), hint: `Si «ikke ${a}, men …»`, losning: { t: `**${stor1(a)}** og **${b}** er motsatt.`, f: kort([[ae, [[a, "rod"]]], [be, [[b, "bla"]]]]) } }; }
    if (s < .7) { const [q, l] = r.av(MEST0), v = n < 2 ? [l[0], l[2]] : l; return { type: "valg", sp: `Hva er **${q}** i virkeligheten?`, svar: bi(l[2]), feil: v.slice(0, -1).map(e => bi(e)), hint: "Bildene er like store. Tenk på hvordan det er på ordentlig!", losning: { t: `Dette er ${q} på ordentlig.`, f: kort([[l[2]]]) } }; }
    const H = n < 3 ? ["over", "under", "ved"] : ["over", "under", "ved", "bak", "foran"], h = r.av(H), dyr = r.av([["Katten", "🐱"], ["Musa", "🐭"], ["Kyllingen", "🐥"], ["Bamsen", "🧸"], ["Frosken", "🐸"], ["Kaninen", "🐰"]]), los = { t: `${dyr[0]} er **${PLASSORD[h]}** esken.`, f: plass0(dyr[1], h) }, fe = r.trekk(H.filter(x => x !== h), n < 3 ? 1 : n < 5 ? 2 : 3);
    if (n > 3 && s > .9) { const [a, b, c] = r.trekk(["🐱", "🐭", "🐸", "🐰", "🐶", "🐷"], 3), [p, q, u] = r.bland(H).slice(0, 3); return { type: "par", sp: "Hvor er dyrene?", les: `Hvor er dyrene? Oppå, under, bak, foran eller ved siden av esken?`, par: [[{ f: plass0(a, p) }, PLASSORD[p]], [{ f: plass0(b, q) }, PLASSORD[q]], [{ f: plass0(c, u) }, PLASSORD[u]]], hint: "Se på esken. Hvor er dyret?", losning: `${stor1(PLASSORD[p])}, ${PLASSORD[q]} og ${PLASSORD[u]}.` }; }
    return { type: "valg", sp: `${dyr[0]} er **${PLASSORD[h]}** esken. Hvilket bilde er riktig?`, svar: { f: plass0(dyr[1], h) }, feil: fe.map(x => ({ f: plass0(dyr[1], x) })), hint: "Finn esken først. Hvor er dyret?", losning: los };
  }
});

// følelse, ansikt, ord
const FOL0 = { glad: "😀", lei: "😢", sint: "😠", redd: "😨", "trøtt": "😴", overrasket: "😮", syk: "🤒" };
const FOLORD = { glad: "glad", lei: "lei seg", sint: "sint", redd: "redd", "trøtt": "trøtt", overrasket: "overrasket", syk: "syk" };
// fortelling | navn | følelse | ansikter som er helt feil
const FOLH0 = `Omar har mistet bamsen sin. Han leter, men finner den ikke.|Omar|lei|glad trøtt
Mina har bursdag. Alle synger for Mina!|Mina|glad|lei redd
Det er sent på kvelden. Jonas gjesper og gjesper.|Jonas|trøtt|sint overrasket
Det tordner høyt. Lea gjemmer seg under dyna.|Lea|redd|glad syk
Lillebror river ned tårnet til Emil. Med vilje! Emil tramper i gulvet.|Emil|sint|glad trøtt
Noor har feber og vondt i halsen.|Noor|syk|glad sint
Ali åpner døra. Der står alle vennene og roper: Hurra!|Ali|overrasket|syk trøtt
Bestemor er kommet på besøk. Ida løper og gir en klem.|Ida|glad|sint syk
Isen til Sami falt på bakken. Nå har Sami ingen is.|Sami|lei|glad trøtt
Tuva hører en rar lyd i mørket. Hjertet banker fort.|Tuva|redd|glad trøtt
Yusuf har gått langt i dag. Øynene faller nesten igjen.|Yusuf|trøtt|sint redd
Noen tok ballen fra Ella uten å spørre. Ella roper: Det er min!|Ella|sint|glad trøtt
Adam får en valp. Det har han ønsket seg så lenge!|Adam|glad|sint syk
Det hoppet en frosk ut av støvelen til Sofie!|Sofie|overrasket|syk lei
Bestevennen til Leon skal flytte langt bort.|Leon|lei|glad overrasket
Fatima er kvalm og har vondt i magen. Hun må ligge i senga.|Fatima|syk|glad sint
Per skal hoppe fra den høye steinen. Beina skjelver.|Per|redd|syk trøtt
Laget til Hana vant! Hana danser rundt.|Hana|glad|lei redd
Noah våknet midt på natta. Nå er det morgen, og han vil bare sove mer.|Noah|trøtt|glad overrasket
Storesøster sa noe stygt til Ada. Ada gråter litt.|Ada|lei|glad trøtt
Nora har bygd ferdig den store hytta. Den står!|Nora|glad|lei sint
En stor hund løper mot Linh og bjeffer.|Linh|redd|glad trøtt
Ola trekker en kanin opp av hatten. Den hadde ikke Amir ventet!|Amir|overrasket|sint syk
Zara fikk ikke være med å leke. Zara går alene hjem.|Zara|lei|glad overrasket
Broren til Mikkel ler av tegningen hans. Mikkel blir varm i hodet og knytter nevene.|Mikkel|sint|glad trøtt
Kim har fått en ny venn på lekeplassen.|Kim|glad|sint syk`.split("\n").map(s => { const [t, navn, f, x] = s.split("|"); return { t, navn, f, x: x.split(" ") }; });
// Hva kan hjelpe? | bilde som hjelper | bilder som ikke hjelper | forklaring
const HJELP0 = `Omar er lei seg.|🤗|🧱 🧹|En klem kan være god når man er lei seg.
Mina har falt og fått et sår på kneet.|🩹|🎩 🍌|Et plaster beskytter såret.
Jonas er redd for mørket.|🔦|🧹 🍎|Med lykta kan han se at alt er som det skal.
Lea er veldig trøtt.|🛏️|⚽ 🥁|Når vi er trøtte, trenger vi å sove.
Emil er tørst.|💧|🧦 🧸|Vann hjelper når vi er tørste.
Noor fryser på hendene.|🧤|🍦 🕶️|Votter eller hansker varmer hendene.
Ali er sulten.|🍞|⚽ ☂️|Mat hjelper når vi er sultne.
Ida mistet melkeglasset på gulvet.|🧽|🎈 🎸|En svamp eller klut tørker opp. Søl kan skje alle!
Sami er våt etter regnet og vil bli tørr og varm.|🧥|🧊 🍉|Tørre klær varmer.
Tuva har ingen å leke med.|👋|🧱 🪨|Vi kan vinke og spørre: Vil du være med?`.split("\n").map(s => { const [t, e, x, l] = s.split("|"); return { t, e, x: x.split(" "), l }; });
ferdighet({
  id: "l0-folelser", fag: "lesing", trinn: 0, kap: "Ord og mening", navn: "Hvordan har de det?", ikon: "😀😢", om: "Glad, sint, redd eller lei seg? Finn ansiktet som passer.",
  forklar: () => [
    { t: "Alle har **følelser**. Vi kan se dem i ansiktet.", f: kort([["😀", "glad"], ["😢", "lei seg"], ["😠", "sint"]], { s: 22 }) },
    { t: "Alle følelsene er lov. Det er lov å være sint, og det er lov å være redd.", f: kort([["😨", "redd"], ["😮", "overrasket"], ["😴", "trøtt"]], { s: 20 }) },
    { t: "Når vi hører en fortelling, kan vi tenke: Hvordan hadde **jeg** hatt det?", f: snakk([["👵", "Bamsen er borte."], ["🧒", "Da blir jeg lei meg."]]) },
    { t: "Hvorfor har vi ord for følelser? Da kan vi si hvordan vi har det, og andre kan hjelpe.", f: snakk([["🧒", "Jeg er redd."], ["🧑", "Kom, så holder vi hender!"]]) }
  ],
  oppgave(n, r) {
    const s = r.tall(), h = r.av(n < 3 ? FOLH0.slice(0, 20) : FOLH0), hint = "Tenk: Hvordan hadde du hatt det?", los = { t: `${h.navn} er **${FOLORD[h.f]}**.`, f: kort([[FOL0[h.f], FOLORD[h.f]]], { s: 22 }) };
    if (s < .15 && n < 4) { const f = r.av(Object.keys(FOL0)), l = r.trekk(Object.keys(FOL0).filter(x => x !== f), n + 1); return { type: "valg", sp: `Hvem er **${FOLORD[f]}**?`, svar: bi(FOL0[f]), feil: l.map(x => bi(FOL0[x])), hint: "Se på øynene og munnen.", losning: { t: `Her ser du en som er **${FOLORD[f]}**.`, f: kort([[FOL0[f], FOLORD[f]]], { s: 22 }) } }; }
    if (s < .35 && n > 1) { const q = r.av(HJELP0); return { type: "valg", sp: "Hva kan hjelpe?", lyd: q.t, lydtekst: q.t, svar: bi(q.e), feil: q.x.map(e => bi(e)), hint: "Hva hadde du trengt?", losning: { t: q.l, f: em(q.e) } }; }
    if (s < .5 && n > 2) { const v = r.trekk(Object.keys(FOL0), n < 5 ? 3 : 4); return { type: "par", sp: "Hvilket ord passer til ansiktet?", les: `Hvilket ord passer til ansiktet? ${stor1(og(v.map(x => FOLORD[x])))}.`, par: v.map(x => [bi(FOL0[x]), FOLORD[x]]), hint: "Se på øynene og munnen. Les så ordene.", losning: { t: v.map(x => `${FOL0[x]} ${FOLORD[x]}`).join("  ") } }; }
    if (s < .68 && n > 2) { const l = FOLH0.filter(x => x.f !== h.f && !h.x.includes("") && x.t.length < 90), a = r.av(l.filter(x => h.x.includes(x.f)).concat(l.slice(0, 1))); const p = r.bland([h, a]), v = p.map((x, i) => bi(["1️⃣", "2️⃣"][i], x.navn)), t = `Nummer 1: ${p[0].t} Nummer 2: ${p[1].t}`; return { type: "valg", sp: `Hvem er **${FOLORD[h.f]}**, nummer 1 eller nummer 2?`, lyd: t, lydtekst: t, valg: v, svar: v[p.indexOf(h)], hint: "Hør en gang til. Hva skjedde med hver av dem?", losning: los }; }
    return { type: "valg", sp: `Hvordan har **${h.navn}** det?`, lyd: h.t, lydtekst: h.t, svar: bi(FOL0[h.f]), feil: (n < 2 ? h.x.slice(0, 1) : h.x).map(x => bi(FOL0[x])), hint, losning: los };
  }
});

const GAATE0 = `Jeg er gul og varm. Jeg skinner om dagen.|☀️|⭐ 🍌|sola
Jeg har fire bein. Jeg sier voff.|🐶|🐱 🐟|en hund
Jeg har hjul og ratt. Du kan kjøre meg.|🚗|⛵ 🪑|en bil
Jeg er rund. Du kan sparke meg.|⚽|📕 🍌|en ball
Jeg har snabel og store ører.|🐘|🦒 🐭|en elefant
Jeg er kald og søt. Jeg smelter i sola.|🍦|🍞 🧀|en is
Jeg har blader, men ikke bokstaver. Fugler bor i meg.|🌳|📕 🏠|et tre
Du sover i meg om natta.|🛏️|🪑 🛁|ei seng
Jeg hopper og sier kvekk.|🐸|🐰 🐟|en frosk
Jeg har mange sider. Du kan lese i meg.|📕|🚪 🥁|ei bok
Du tar meg på hodet når du sykler.|⛑️|🧦 👓|en hjelm
Jeg er lang og har ingen bein. Jeg sier ssss.|🐍|🐱 🐛|en slange
Jeg har vinger og motor. Jeg flyr høyt.|✈️|🐦 🚗|et fly
Jeg har vinger og nebb. Jeg synger om morgenen.|🐦|✈️ 🐝|en fugl
Jeg er oransje. Kaniner liker meg. Jeg vokser i jorda.|🥕|🍊 🍌|ei gulrot
Du bruker meg når det regner.|☂️|🕶️ 🎩|en paraply
Jeg har mange tenner, men biter ikke. Jeg sager ved.|🪚|🐊 ✂️|ei sag
Jeg har to visere. Jeg vekker deg om morgenen.|⏰|🔔 🧸|ei vekkerklokke
Jeg har hus på ryggen og går sakte.|🐌|🐰 🏠|en snegl
Jeg er laget av snø og har gulrot til nese.|⛄|🥕 🧊|en snømann
Du ser meg om natta. Noen ganger er jeg rund, og noen ganger smal.|🌙|☀️ 🎈|månen
Jeg har åtte bein og lager nett.|🕷️|🐜 🐙|en edderkopp
Jeg kan åpne låsen.|🔑|🚪 🔨|en nøkkel
Du ser med meg.|👁️|👂 👃|et øye
Du hører med meg.|👂|👁️ ✋|et øre
Jeg summer og lager honning.|🐝|🦋 🍯|ei bie
Jeg har striper, men er ikke en sebra. Jeg er et stort kattedyr.|🐯|🦓 🐱|en tiger
Jeg har lang hals og spiser blader høyt oppe.|🦒|🦢 🐴|en sjiraff
Jeg er hvit. Du kan drikke meg.|🥛|❄️ 🍊|melk
Jeg går på skinner og sier tut.|🚂|🚌 🐄|et tog
Jeg er rød og har stige. Jeg kommer når det brenner.|🚒|🍎 🚜|en brannbil
Jeg har mange farger. Jeg kommer når det er både sol og regn.|🌈|🎨 ☁️|en regnbue
Jeg er våken om natta og sier hu-hu.|🦉|🐓 🦇|ei ugle
Du blåser meg opp. Jeg kan sprekke!|🎈|🌙 🥁|en ballong
Jeg har to blader og klipper papir.|✂️|🔪 🌳|ei saks
Jeg er gul. Aper liker meg. Du må ta av skallet.|🍌|🍋 🧀|en banan
Jeg er alltid våt og har mange fisker i meg.|🌊|🏜️ 🚿|havet
Jeg bærer bøkene dine til skolen.|🎒|📕 🚲|en sekk
Du tenner meg på kaka. Jeg er liten og varm.|🕯️|🔥 🎂|et lys
Jeg vaskes med såpe og har fem fingre.|✋|🦶 🧼|ei hånd`.split("\n").map(s => { const [t, e, f, o] = s.split("|"); return { t, e, f: f.split(" "), o }; });
// ting som passer | ting som ikke passer
const KAN0 = { "kan fly": ["🐦 🦅 🦋 🐝 ✈️ 🚁 🦉 🚀", "🐱 🚗 🐟 🐘 🚲 🐢 🏠"], "bor i vann": ["🐟 🐙 🐳 🐬 🦀 🦈", "🐱 🐴 🦁 🐔 🐿️ 🐐"], "har hjul": ["🚗 🚲 🚌 🚜 🚒 🚑", "⛵ 🏠 🐴 🪑 🚀 🎩"], "kan spises": ["🍎 🍌 🍞 🧀 🥕 🍕 🥚", "⚽ 👟 🔑 📕 🪨 🧦 ✂️"], "er kaldt": ["❄️ 🧊 ⛄ 🍦", "🔥 ☀️ 🍵 🌋"], "er dyr": ["🐱 🐶 🐴 🐘 🐸 🐷 🐑", "🚗 🌳 🍎 🏠 ⚽ 📕 👟"], "har på oss": ["👟 🧦 👖 👗 🎩 🧤 🧣", "🍌 🚗 🐟 🌳 🔑 🍞 🥁"], "lager musikk": ["🎸 🥁 🎺 🎻", "🧀 👟 🪑 🌳 🍎 📕"], "har fire bein": ["🐱 🐶 🐴 🐘 🐷 🐄 🐸", "🐦 🐟 🐍 🐓 🦋 🐌"], "er rundt": ["⚽ 🏀 🌕 🍊 🍪", "✏️ 🔑 📕 🪜 ✂️ 🥕"] };
const GLIK0 = (a, b) => ["🚗 🚒", "⚽ 🎈", "🐦 🦉", "☀️ 🕯️"].some(l => l.split(" ").includes(a.e) && l.split(" ").includes(b.e));   // gåten til den ene passer nesten til den andre
const KANTEKST = { "har på oss": "Hva kan vi **ha på oss**?", "er dyr": "Hva er **dyr**?" };
ferdighet({
  id: "l0-gaate", fag: "lesing", trinn: 0, kap: "Ord og mening", navn: "Gåter", ikon: "❓", om: "Hva er jeg? Hør godt etter, og gjett!",
  forklar: () => [
    { t: "En **gåte** forteller om en ting uten å si hva det er. Du må gjette!", f: snakk([["❓", "Jeg er gul og varm. Jeg skinner om dagen."]]) },
    { t: "Hør på **alle** ordene. Gul? Det kan være en banan. Skinner om dagen? Da må det være sola!", f: kort([["🍌", "gul"], ["☀️", [["gul og skinner", "gronn"]]]], { s: 19 }) },
    { t: "Noen ord er ekstra viktige. Prøv å huske to ting fra gåten.", f: kort([["🐘", "snabel"], ["👂", "store ører"]], { s: 20 }) },
    { t: "Triks: Lukk øynene, og se det for deg. Så ser du på bildene.", f: snakk([["🧒", "Hopper … sier kvekk … en frosk!"]]) }
  ],
  oppgave(n, r) {
    if (r.sjanse(n < 2 ? .25 : .4)) { const k = r.av(Object.keys(KAN0)), [ja, nei] = KAN0[k].map(l => l.split(" ")), a = r.trekk(ja, n < 3 ? 2 : 3), b = r.trekk(nei, n < 3 ? 2 : 3); return { type: "flervalg", sp: KANTEKST[k] ? KANTEKST[k] + " Finn alle." : `Hva **${k}**? Finn alle.`, riktige: a.map(e => bi(e)), feil: b.map(e => bi(e)), hint: "Ta ett bilde om gangen.", losning: { t: "Disse passer:", f: kort(a.map(e => [e])) } }; }
    const g = r.av(GAATE0.slice(0, n < 3 ? 24 : 40)), los = { t: `Det er **${g.o}**!`, f: em(g.e) }, hint = "Hør en gang til. Passer hele gåten til bildet?";
    if (n > 2 && r.sjanse(.4)) { const h = r.av(GAATE0.filter(x => x !== g && !GLIK0(x, g) && !g.f.includes(x.e) && !x.f.includes(g.e))), ja = r.sjanse(.5); return { type: "valg", sp: "Passer gåten til bildet?", lyd: g.t, lydtekst: g.t, fig: em(ja ? g.e : n < 5 ? h.e : g.f[0]), valg: JANEI, svar: JANEI[ja ? 0 : 1], hint, losning: los }; }
    const mer = r.trekk(GAATE0.filter(x => x !== g && !GLIK0(x, g) && !g.f.includes(x.e) && x.e !== g.e), 1).map(x => x.e); return { type: "valg", sp: "Hva er jeg?", lyd: g.t + " Hva er jeg?", lydtekst: g.t, svar: bi(g.e), feil: (n < 2 ? [g.f[1], ...mer] : n < 4 ? g.f : [...g.f, ...mer]).map(e => bi(e)), hint, losning: los };
  }
});

const GJ0 = "katten 🐱|bilen 🚗|sola ☀️|bamsen 🧸|fisken 🐟|huset 🏠|eplet 🍎|ballen ⚽|treet 🌳|hunden 🐶|bananen 🍌|båten ⛵|boka 📕|månen 🌙|osten 🧀|hatten 🎩|frosken 🐸|sykkelen 🚲|blomsten 🌼|skoen 👟".split("|").map(s => s.split(" "));
ferdighet({
  id: "l0-gjor", fag: "lesing", trinn: 0, kap: "Ord og mening", navn: "Gjør det du hører", ikon: "👉", om: "Hør på beskjeden, og trykk på det riktige.",
  forklar: () => [
    { t: "Noen ganger får vi en **beskjed**. Da må vi høre helt til slutten.", f: snakk([["🧑", "Ta på skoen, og så hatten!"]]) },
    { t: "«Trykk på katten, og så på bilen.» Da er katten **først**, og bilen er **etterpå**.", f: kort([["🐱", "1"], "→", ["🚗", "2"]]) },
    { t: "Triks: Si beskjeden til deg selv før du begynner. Tell på fingrene: katten, bilen.", f: snakk([["🧒", "Katten … bilen …"]]) },
    { t: "Pass på det lille ordet **ikke**! «Trykk på et dyr, men ikke på katten.» Hva kan du trykke på da?", f: kort([["🐱", [["ikke", "rod"]]], ["🐶", [["ja!", "gronn"]]]]) }
  ],
  oppgave(n, r) {
    const s = r.tall(), hint = "Hør beskjeden en gang til. Si den til deg selv.";
    if (s < .4) { const k = n < 2 ? 3 : n < 4 ? r.hel(3, 4) : 5, l = r.trekk(GJ0, k), ord = l.map((x, i) => i === 0 ? `først på **${x[0]}**` : i === l.length - 1 ? `til slutt på **${x[0]}**` : `så på **${x[0]}**`); return { type: "rekke", sp: `Trykk ${ord.slice(0, -1).join(", ")} og ${ord[ord.length - 1]}.`, liggende: true, svar: l.map(x => bi(x[1])), hint, losning: { t: "Riktig rekkefølge:", les: `Riktig rekkefølge: ${l.map(x => x[0]).join(", ")}.`, f: kort(l.flatMap((x, i) => i ? ["→", [x[1]]] : [[x[1]]])) } }; }
    if (s < .6) { const l = r.trekk(GJ0, n < 3 ? 4 : 6), a = l.slice(0, n < 3 ? 2 : 3), b = l.slice(n < 3 ? 2 : 3); return { type: "flervalg", sp: `Trykk på ${og(a.map(x => `**${x[0]}**`))}.`, riktige: a.map(x => bi(x[1])), feil: b.map(x => bi(x[1])), hint, losning: { t: `${stor1(og(a.map(x => x[0])))}.`, f: kort(a.map(x => [x[1]])) } }; }
    const rad = r.trekk(GJ0, n < 3 ? 3 : 5), fig = F.svg(rad.length * 66 + 48, 78, `<path d="M6 38h26M21 27l11 11-11 11" fill="none" stroke="${FARGE.gronn}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` + rad.map((x, i) => `<rect x="${44 + i * 66}" y="6" width="60" height="64" rx="12" fill="var(--felt)" stroke="var(--kant)" stroke-width="2"/><text x="${74 + i * 66}" y="54" font-size="42" text-anchor="middle">${x[1]}</text>`).join(""), { alt: rad.map(x => x[0]).join(", "), maks: rad.length * 76 + 46 });
    if (s < .82) { const m = (rad.length - 1) / 2, i = r.hel(1, rad.length - 1), [sp, q] = r.av([["Hva er **først** i rekka? Vi begynner ved pilen.", 0], ["Hva er **sist** i rekka?", rad.length - 1], ["Hva er midt i rekka?", m], ...(n > 2 ? [[`Hva kommer rett **etter** ${rad[i - 1][0]}?`, i], [`Hva kommer rett **foran** ${rad[i][0]}? Vi begynner ved pilen.`, i - 1]] : [])]); return { type: "valg", sp, fig, svar: bi(rad[q][1]), feil: r.trekk(rad.filter((_, j) => j !== q), n < 3 ? 2 : 3).map(x => bi(x[1])), hint: "Begynn ved pilen, og pek på ett bilde om gangen.", losning: { t: `Det er ${rad[q][0]}.`, f: kort(rad.map((x, j) => [x[1], j === q ? [["her", "rod"]] : ""]), { s: 20 }) } }; }
    const dyr = GJ0.filter(x => /[🐱🐟🐶🐸]/u.test(x[1])), mat = GJ0.filter(x => /[🍎🍌🧀]/u.test(x[1])), [hva, L] = r.av([["et dyr", dyr], ["noe vi kan spise", mat]]), [ikke, svar] = r.trekk(L, 2), f = r.trekk(GJ0.filter(x => !dyr.includes(x) && !mat.includes(x)), n < 3 ? 1 : 2);
    return { type: "valg", sp: `Trykk på ${hva}, men **ikke** på ${ikke[0]}.`, svar: bi(svar[1]), feil: [bi(ikke[1]), ...f.map(x => bi(x[1]))], hint: "Hør etter det lille ordet «ikke».", losning: { t: `${stor1(svar[0])} er riktig. ${stor1(ikke[0])} skulle vi la være.`, f: kort([[svar[1], [["ja", "gronn"]]], [ikke[1], [["ikke", "rod"]]]]) } };
  }
});
}
