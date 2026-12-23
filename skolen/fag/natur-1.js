/* Stjernereisen: naturfag, 1. trinn, del 1 (kroppen og sansene, og ute i naturen). Formatet står i OPPSKRIFT.md, og planen i plan/natur-1.js.
   Mange på 1. trinn leser bare enkle ord. Derfor har nesten alle svar et bilde, og «les» leser både spørsmålet og svarene høyt. */
{
/* ---------- Hjelpere (de samme står i natur-1.js og natur-1b.js) ----------
   Bilder skrives som «slag:navn»: d:rev (dyr), p:bjork eller p:bjork/host eller p:rogn/frukt (planter), m:eple (mat), t:spiker (ting), x:glass (materiale), k:papir (dunk),
   v:regn (vær), h:sape (hverdagsstoff), g:kongle (gnagd kongle), i:20 (termometer), n:15 (månen, dager etter nymåne), b:skog (et helt bilde) og u:vask (utsnitt fra UT). Emojier skrives som de er.
   Et svar er «bilde ord», bare «ord» eller bare «bilde» (da står det ingen tekst, og ordet leses når barnet trykker).
   Q  grader # bilde over svaret («!» foran: bare i løsningen) # spørsmål # svar (flere: «a + b») # feil / feil ~ kommentar til den feilen # forklaring # hint      {N} blir et navn */
const NAVN = ["Ali", "Mia", "Noor", "Emil", "Sara", "Jonas", "Amina", "Leo", "Ella", "Omar", "Nils", "Maja", "Áilu", "Elle", "Kim", "Linh", "Adam", "Ida", "Tiril", "Yusuf", "Olav", "Zara", "Mikkel", "Hanna"];
const UT = {
  draaper: ["smitte", [3, 4, 192, 146]], beroring: ["smitte", [205, 4, 192, 146]], vask: ["smitte", [3, 196, 192, 146]], albue: ["smitte", [205, 196, 192, 146]],
  frisk: ["karies", [14, 26, 76, 146]], hull: ["karies", [212, 26, 76, 146]], betent: ["karies", [310, 26, 76, 146]],
  vinter: ["arstider", [4, 4, 183, 137]], vaar: ["arstider", [194, 4, 183, 137]], sommer: ["arstider", [4, 150, 183, 137]], host: ["arstider", [194, 150, 183, 137]],
  harespor: ["spor", [4, 8, 64, 128]], revspor: ["spor", [68, 8, 64, 128]], elgspor: ["spor", [132, 8, 64, 128]], ekornspor: ["spor", [196, 8, 64, 128]], gaupespor: ["spor", [260, 8, 64, 128]], rypespor: ["spor", [324, 8, 62, 128]],
  ornenebb: ["nebb", [6, 24, 123, 129]], dompapnebb: ["nebb", [133, 24, 123, 129]], andenebb: ["nebb", [260, 24, 123, 129]], spovenebb: ["nebb", [6, 160, 123, 129]], spettnebb: ["nebb", [133, 160, 123, 129]], hegrenebb: ["nebb", [260, 160, 123, 129]],
  skyve: ["skyvdra", [2, 2, 197, 158]], dra: ["skyvdra", [201, 2, 197, 158]], lofte: ["skyvdra", [2, 164, 197, 158]], vri: ["skyvdra", [201, 164, 197, 158]],
  skraplan: ["enkelmaskiner", [1, 1, 131, 163]], kile: ["enkelmaskiner", [134, 1, 132, 163]], skrue: ["enkelmaskiner", [268, 1, 131, 163]], vektstang: ["enkelmaskiner", [1, 168, 131, 163]], trinse: ["enkelmaskiner", [134, 168, 132, 163]], hjul: ["enkelmaskiner", [268, 168, 131, 163]],
  kikkert: ["feltarbeid", [64, 86, 64, 62]], haav: ["feltarbeid", [196, 134, 104, 68]], lupe: ["feltarbeid", [238, 228, 62, 60]], balje: ["feltarbeid", [176, 276, 94, 64]], bok: ["feltarbeid", [296, 276, 88, 64]], term: ["feltarbeid", [328, 166, 44, 72]],
  lage: ["sirkeloko", [165, 122, 70, 70]], bruke: ["sirkeloko", [267, 201, 70, 70]], reparere: ["sirkeloko", [227, 287, 70, 70]], ombruk: ["sirkeloko", [103, 287, 70, 70]], gjenvinne: ["sirkeloko", [63, 201, 70, 70]]
};
// En kongle ekornet har spist av: bare stilken, noen fliser og litt av toppen er igjen
const gnagd = b => F.svg(120, 200, `<g stroke="#5b3a1e" stroke-width="2.5" stroke-linejoin="round">${Array.from({ length: 11 }, (_, i) => { const y = 34 + i * 11.5, l = 9 + (i * 7) % 6; return `<path d="M56 ${y} l-${l} -6 l${l - 3} -3z M64 ${y + 5} l${l} -6 l-${l - 3} -3z" fill="#b98250"/>`; }).join("")}<path d="M55 16 C52 60 52 110 54 156 L66 156 C68 110 68 60 65 16 Q60 8 55 16z" fill="#c99a63"/><path d="M60 194 C44 186 38 170 44 152 L76 152 C82 170 76 186 60 194z" fill="#9a6236"/><path d="M44 153 Q50 168 60 154 Q70 168 76 153 M42 168 Q51 182 60 169 Q69 182 78 168" fill="none"/></g>`, { maks: b, alt: "En kongle som er gnagd nesten ren" });
const EGNE = { kongle: gnagd };
const BI = {
  d: (k, b) => F.dyr(k, { b }), m: (k, b) => F.matvare(k, { b }), t: (k, b) => F.ting(k, { b }), x: (k, b) => F.materiale(k, { b }), k: (k, b) => F.dunk(k, { b }), h: (k, b) => F.hverdagsstoff(k, { b }), v: (k, b) => F.vaersymbol(k, { maks: b }),
  p: (k, b) => { const [id, v] = k.split("/"); return F.plante(id, { b, alt: "Tegning fra naturen", ...(!v ? {} : /^(var|sommer|host|vinter)$/.test(v) ? { tid: v } : { del: v }) }); },
  i: (k, b) => F.vaermaaler("termometer", +k, { min: -20, maks: 30, maks_b: b }), n: (k, b) => F.manefase(+k, { b }), b: (k, b) => F.bilde(k, { maks: b > 200 ? 400 : b, alt: "Tegning", anim: b > 200 }), u: (k, b) => { const [id, v] = UT[k]; return F.svg(v[2], v[3], F.bilde(id, { utsnitt: v, anim: false }).replace(/^<svg viewBox="[^"]+"[^>]*>/, `<svg x="0" y="0" width="${v[2]}" height="${v[3]}" viewBox="${v.join(" ")}">`), { maks: b, alt: "Tegning" }); },   // svg i svg klipper, så det utenfor utsnittet ikke synes
  g: (k, b) => EGNE[k](b)
};
const TOK = /^([a-z]):([\wæøå/.-]+)$/i, erBilde = t => TOK.test(t) || /\p{Extended_Pictographic}/u.test(t) && !/[a-zæøå]/i.test(t);
const em = (e, s = 62) => F.svg(92, 84, `<text x="46" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: 120 });
const bildet = (t, b = 150) => { const m = TOK.exec(t); return m ? BI[m[1]](m[2], b) : em(t); };
const ordFor = t => { const m = TOK.exec(t); if (!m) return ""; const [, s, k] = m; return s === "d" ? `${F.dyrinfo[k].art} ${F.dyrinfo[k].navn}` : s === "p" ? String(F.plante.navn(k.split("/")[0])).toLowerCase() : s === "t" ? F.ting.navn[k] : s === "m" ? F.matvare.navn[k] : ""; };
const bit = s => { if (typeof s !== "string") return s; const i = s.indexOf(" "), a = i < 0 ? s : s.slice(0, i), t = i < 0 ? "" : s.slice(i + 1).trim(); if (!erBilde(a)) return s; const f = bildet(a), o = ordFor(a); return t ? { f, t } : o ? { f, ord: o } : { f }; };
const ordet = x => typeof x === "string" ? x : x.t || "";
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const bredde = t => [...t].reduce((s, c) => s + (/[mwæMW]/.test(c) ? 1.5 : /[ijlt.,!' ]/.test(c) ? .6 : 1), 0);
// Bilder på rad med ord under: rad(["d:rev reven", "→", "u:revspor sporet"]). Uten ord blir kortene uten tekst.
const rad = (l, { b = 104, h = 92, s = 20, p = .35, d = .1, anim = true } = {}) => {
  let x = 4, ut = ""; const tekst = l.some(k => / /.test(k));
  l.forEach((k, i) => {
    const m = k.indexOf(" "), a = m < 0 ? k : k.slice(0, m), t = m < 0 ? "" : k.slice(m + 1), inn = g => anim ? A.inn(g, d + i * p) : g;
    if (!erBilde(a)) { ut += inn(F.tx(x + 15, 4 + h / 2 + 12, k, { s: 32 })); x += 32; return; }
    const w = Math.max(b, bredde(t) * s * .58 + 18), pad = 6;
    const g = TOK.test(a) ? bildet(a, 100).replace(/^<svg viewBox="([^"]+)"[^>]*>/, (_, v) => { const [, , vb, vh] = v.split(" ").map(Number), m = Math.min((w - 2 * pad) / vb, (h - 2 * pad) / vh); return `<svg x="${rd(x + w / 2 - vb * m / 2)}" y="${rd(4 + h / 2 - vh * m / 2)}" width="${rd(vb * m)}" height="${rd(vh * m)}" viewBox="${v}">`; }) : `<text x="${rd(x + w / 2)}" y="${rd(4 + h / 2 + 20)}" font-size="56" text-anchor="middle">${a}</text>`;
    ut += inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="${h + (tekst ? 30 : 0)}" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2"/>${g}${t ? F.tx(x + w / 2, h + 24, t, { s, v: 800 }) : ""}`); x += w + 8;
  });
  return F.svg(x - 4, h + (tekst ? 38 : 8), ut, { maks: Math.min(560, x * 1.25) });
};
const figuren = e => { const l = e.split(" "); return l.length > 1 ? rad(l, { anim: false }) : bildet(l[0], /spor$/.test(l[0]) ? 130 : 230); };
// «les» leser både spørsmålet og svarene, for dem som ikke leser ennå
const lest = (sp, l) => [String(sp).replace(/\*\*/g, ""), ...l.map(ordet).filter(Boolean).map(x => /[.!?»]$/.test(x) ? x : x + ".")].join(" ");
const nokk = x => typeof x === "object" ? JSON.stringify(x) : String(x);
const V = (r, sp, svar, feil, losning, hint, mer = {}) => { const hvis = {}, s = bit(svar), f = feil.map(x => { if (typeof x !== "string") return x; const [a, k] = x.split(" ~ "), b = bit(a.trim()); if (k) hvis[nokk(b)] = k.trim(); return b; }), l = r.bland([s, ...f]); return { type: "valg", sp, valg: l, svar: s, les: lest(mer.les || sp, l), losning, hint, ...(Object.keys(hvis).length ? { hvis } : {}), ...mer, ...(mer.les ? { les: lest(mer.les, l) } : {}) }; };
// Høyst fire svar å velge mellom, og minst ett av dem er galt
const FL = (r, sp, ja, nei, losning, hint, mer = {}) => { const a = ja.slice(0, 3).map(bit), b = nei.slice(0, Math.max(1, 4 - a.length)).map(bit); return { type: "flervalg", sp, riktige: a, feil: b, les: lest(sp, r.bland([...a, ...b])), losning, hint, ...mer }; };
const SO = (r, sp, kurver, ting, losning, hint, mer = {}) => { const t = ting.map(([x, k]) => [bit(x), k]); return { type: "sorter", sp, kurver, ting: t, les: lest(sp, [...kurver, ...t.map(x => x[0])]), losning, hint, ...mer }; };
const abc = l => l.map(ordet).filter(Boolean).sort((a, b) => a.localeCompare(b, "nb"));   // så lesingen ikke røper rekkefølgen
const RE = (sp, svar, losning, hint, mer = {}) => { const s = svar.map(bit); return { type: "rekke", sp, svar: s, les: lest(sp, abc(s)), losning, hint, ...mer }; };
const PA = (sp, par, losning, hint, mer = {}) => { const p = par.map(q => q.map(bit)); return { type: "par", sp, par: p, les: lest(sp, abc(p.map(q => q[1]))), losning, hint, ...mer }; };
const TR = (sp, bilde, svar, losning, hint, mer = {}) => ({ type: "trykk", sp, bilde, svar, losning, hint, ...mer });
// To kurver fylt fra to lister. Hver ting er «bilde ord» eller [«bilde ord», hvorfor]
const TO = (r, sp, kurver, A1, B1, antall, losning, hint, mer) => { const na = Math.max(1, Math.min(antall - 1, r.hel(Math.floor(antall / 2), Math.ceil(antall / 2)))), a = r.trekk(A1, Math.min(na, A1.length)), b = r.trekk(B1, Math.min(antall - na, B1.length)); return SO(r, sp, kurver, r.bland([...a.map(x => [x, 0]), ...b.map(x => [x, 1])]), typeof losning === "function" ? losning(a, b) : losning, hint, mer); };
const Q = s => s.trim().split("\n").map(l => { const [g, e, sp, a, b, los, hint] = l.split("#").map(x => x.trim()); if (!los) throw new Error("Linjen mangler noe: " + l); return { g, e, sp, a, b: b.split(" / "), los, hint }; });
const spor1 = (r, q, hint) => {
  const N = r.av(NAVN), S = x => String(x || "").replace(/\{N\}/g, N), bare = q.e.startsWith("!"), e = q.e.replace(/^!/, ""), fig = e && !bare ? figuren(e) : undefined, ja = S(q.a).split(" + ");
  const s0 = bit(ja[0]), losning = { t: S(q.los), f: e ? (fig || figuren(e)) : s0.f && ja.length < 2 ? s0.f : undefined }; if (!losning.f) delete losning.f;
  const h = S(q.hint) || hint, mer = fig ? { fig } : {};
  return ja.length > 1 ? FL(r, S(q.sp), ja, q.b.map(S), losning, h, mer) : V(r, S(q.sp), ja[0], q.b.map(S), losning, h, mer);
};
// Blander linjene (L) med oppgaver som lages (G: [[grader, vekt, (r, n) => oppgave], …]). «p» er andelen fra linjene.
const blanding = (L, G, hint, p = .5) => (n, r) => {
  const l = L.filter(q => q.g.includes(n)), g = G.filter(x => x[0].includes(n)); if (l.length && (!g.length || r.tall() < p)) return spor1(r, r.av(l), hint);
  let t = r.tall() * g.reduce((a, x) => a + x[1], 0); for (const x of g) if ((t -= x[1]) < 0) return x[2](r, n); return g[g.length - 1][2](r, n);
};
/* ============================================================
   Sansene
   ============================================================ */
{
// [bilde og ord, sansen, hvorfor]. Formulert som det man merker, ikke som tinga selv, så bare én sans passer.
const MERKE = {
  se: ["🌈 fargene i regnbuen", "⭐ stjernene", "🚦 at lyset er grønt", "🖼️ bildet på veggen", "🌙 månen", "🎨 at malingen er blå", "🗺️ kartet", "☁️ skyene"],
  høre: ["🎵 en sang", "🔔 at det ringer", "📢 at noen roper", "🥁 trommeslag", "🐦 at fuglen synger", "⛈️ at det tordner", "🐕 at hunden bjeffer", "🚑 en sirene"],
  lukte: ["🌹 duften av en rose", "🧦 at sokkene lukter surt", "🥐 duften av ferske boller", "🔥 lukten av bål", "💩 at noe stinker", "🧄 lukten av hvitløk"],
  smake: ["🍋 at sitronen er sur", "🍯 at honningen er søt", "🧂 at maten er salt", "🍓 at bæret er søtt", "🥨 at kringla er salt", "🍇 at druene er søte"],
  føle: ["❄️ at snøen er kald", "🐈 at pelsen er myk", "🌵 at det stikker", "☕ at koppen er varm", "🪨 at steinen er hard", "🛁 at badevannet er varmt"]
};
const SANS = Object.keys(MERKE), DEL = { se: "👁️ øynene", høre: "👂 ørene", lukte: "👃 nesen", smake: "👅 tunga", føle: "✋ huden" }, KEY = { se: "syn", høre: "horsel", lukte: "lukt", smake: "smak", føle: "foles" };
const uten = t => t.slice(t.indexOf(" ") + 1), vb = { se: "ser", høre: "hører", lukte: "lukter", smake: "smaker", føle: "føler" };
const FELLES = [   // [ting, sanser man kan bruke, sanser som ikke passer, forklaring]
  ["m:eple et eple", ["se", "lukte", "smake", "føle"], [], "Du kan bruke mange sanser på et eple. Du kan til og med høre det knase."],
  ["⭐ en stjerne", ["se"], ["høre", "lukte", "smake", "føle"], "Stjernene er så langt borte at vi bare kan se dem."],
  ["🎵 musikk på radioen", ["høre"], ["lukte", "smake", "se"], "Musikk er lyd. Lyd hører vi med ørene."],
  ["🌧️ regn", ["se", "høre", "føle"], [], "Du ser dråpene, du hører dem mot taket, og du kjenner at du blir våt."],
  ["🐈 en katt", ["se", "høre", "føle"], ["smake"], "Du ser katten, du hører den male, og du kjenner den myke pelsen. Vi smaker ikke på katter!"],
  ["🌹 en rose", ["se", "lukte", "føle"], ["høre"], "Du ser fargen, lukter duften og kjenner bladene. En rose lager ingen lyd."],
  ["🌙 månen", ["se"], ["høre", "lukte", "smake", "føle"], "Månen er langt borte. Vi kan bare se den."],
  ["🥁 en tromme", ["se", "høre", "føle"], ["lukte", "smake"], "Du ser tromma, du hører den, og du kjenner at den rister når du slår."],
  ["🐕 en hund", ["se", "høre", "føle"], ["smake"], "Du ser hunden, du hører den bjeffe, og du kjenner den varme pelsen."],
  ["🔥 et bål", ["se", "høre", "lukte"], ["smake"], "Du ser flammene, du hører det knitre, og du lukter røyken. Du kjenner også varmen. Hold god avstand!"]
];
const L = Q(`
12 # !b:sanser # Hva ser du med? # 👁️ øynene # 👂 ørene / 👃 nesen / ✋ hendene # Vi ser med øynene. Vi trenger også lys for å se.
12 # !b:sanser # Hva hører du med? # 👂 ørene # 👁️ øynene / 👃 nesen / 🦶 føttene # Vi hører med ørene.
12 # !b:sanser # Hva lukter du med? # 👃 nesen # 👂 ørene / 👁️ øynene / ✋ hendene # Vi lukter med nesen.
1 # !b:sanser # Hva smaker du med? # 👅 tunga # 👂 ørene / 👁️ øynene / 🦶 føttene # Vi smaker med tunga.
12 # !b:sanser # Hvor mange sanser snakker vi oftest om? # fem # tre / ti / to # Syn, hørsel, lukt, smak og følelse. Det er fem sanser. # Tell på fingrene: se, høre, lukte, smake, føle.
2 # m:sitron # Hvordan smaker en sitron? # surt # søtt / salt / ingenting # Sitron er sur. Da får vi ofte lyst til å knipe øynene sammen. # Husker du ansiktet folk lager når de smaker på sitron?
2 # m:jordbaer # Hvordan smaker et modent jordbær? # søtt # salt / bittert / sterkt # Modne jordbær har sukker i seg. Derfor er de søte.
2 # m:saltboesse # Hva smaker maten når du drysser på av denne? # mer salt # mer sur / mer søt / mer bitter # Det er en saltbøsse. Salt gjør maten mer salt.
23 # m:kaffe # Voksne liker ofte kaffe. Hvordan smaker den uten sukker? # bittert # søtt / surt / salt # Kaffe er bitter. Mange barn synes det er vondt.
2 # ✋ # Hva kjenner du med huden? # 🔥 at noe er varmt # 🔴 at noe er rødt / 🍬 at noe er søtt / 📢 at noe bråker # Huden kjenner varmt og kaldt, mykt og hardt. Farger må vi se.
23 # 🤓 # Hva hjelper briller med? # 👁️ å se bedre # 👂 å høre bedre / 👃 å lukte bedre / 👅 å smake bedre # Noen øyne ser litt uklart. Med briller blir det klart.
23 # !b:sanser # Hva hjelper et høreapparat med? # 👂 å høre bedre # 👁️ å se bedre / 👅 å smake bedre / 🏃 å løpe fortere # Et høreapparat gjør lydene sterkere, så det blir lettere å høre.
3 # # {N} er blind. Hvordan kan {N} lese en bok? # ✋ med fingrene # 👃 med nesen / 👅 med tunga / 🦶 med tærne # I noen bøker er bokstavene små prikker man kan kjenne. Det heter punktskrift. # Prikkene i boka stikker litt opp fra arket.
3 # # {N} er døv og hører ikke. Hva kan {N} bruke for å snakke med andre? # ✋ tegnspråk # 📻 en radio / 🔔 en bjelle / 🥁 en tromme # Med tegnspråk snakker vi med hendene og ansiktet. Da må vi se på hverandre.
3 # 🌫️ # Det er helt mørkt i rommet. Hvilken sans virker dårligst? # 👁️ synet # 👂 hørselen / 👃 luktesansen / ✋ følesansen # Øynene trenger lys. I mørket må vi høre og kjenne oss fram.
3 # 🚗 # Du skal gå over veien. Hvilke to sanser hjelper deg mest? # 👁️ synet + 👂 hørselen # 👅 smaken / 👃 lukten # Se til begge sider, og hør etter om det kommer biler.
3 # # Hva kan advare deg om at melka er gammel? # 👃 at den lukter surt # 👂 at den lager lyd / 👁️ at glasset er rundt / ✋ at glasset er glatt # Nesen passer på oss. Lukter maten rart, spør vi en voksen før vi smaker.
34 # 🤧 # {N} er tett i nesen. Hvorfor smaker maten lite? # 👃 Nesen hjelper oss å smake. # 📅 Maten er for gammel. / 😴 Tunga sover. / 🏃 Vi spiser for fort. # Mye av det vi kaller smak, er egentlig lukt. Er nesen tett, kjenner vi mindre smak. # Prøv å holde for nesen neste gang du spiser et eple.
4 # ☕ # {N} vil vite om kakaoen er for varm. Hva er lurt? # ✋ kjenne på koppen # 😋 drikke alt med en gang / 👂 lytte til kakaoen / 👀 se på fargen på koppen ~ Fargen sier ikke om den er varm. # Hånda kjenner om koppen er varm. Da brenner du ikke tunga.
4 # 🎧 # Hvorfor er det lurt å skru ned høy musikk? # 👂 Høy lyd kan skade ørene. # 🎵 Lav musikk er finere. / 🥶 Høy musikk gjør oss kalde. / 📻 Radioen blir trøtt. # Ørene tåler ikke veldig høy lyd lenge. Passer vi på dem, hører vi godt hele livet.
4 # ☀️ # Hvorfor skal vi aldri se rett på sola? # 👁️ Det kan skade øynene. # 🔥 Sola blir varmere da. / 🔍 Sola er for liten. / 🟤 Øynene blir brune. # Lyset fra sola er så sterkt at det kan skade øynene for alltid.
4 # 🐕 # Hunden snuser på alt. Hva finner den ut med nesen? # 🐾 hvem som har vært der # 🕐 hva klokka er / 🎨 hvilken farge ting har / 💭 hva du tenker på # Hunder lukter mye bedre enn oss. De kjenner igjen folk og dyr på lukten.
45 # # {N} har bind for øynene og skal finne ut om det er sitron eller banan. Hva kan {N} gjøre? # 👃 lukte på frukten + ✋ kjenne på formen # 👁️ se på fargen # Når vi ikke ser, kan vi lukte og kjenne. En banan er lang, og en sitron er rund.
5 # # To kopper har like klart vann. I den ene er det en skje sukker. Hvordan kan du finne den, når en voksen sier det er trygt? # 👅 smake # 👁️ se / 👂 høre / ✋ kjenne på koppen # Sukkeret løser seg opp, så vi ser det ikke. Men tunga kjenner at det er søtt. Smak bare når en voksen sier det er trygt.
5 # # {N} holder den ene hånda i kaldt vann og den andre i varmt vann. Så putter {N} begge i lunkent vann. Hva kjenner {N}? # 🤔 Vannet kjennes ulikt. # 🧊 Vannet blir til is. / 👥 Vannet kjennes helt likt. / 🚫 Hendene kjenner ingenting. # Hånda som var kald, synes vannet er varmt. Hånda som var varm, synes det er kaldt. Huden sammenlikner. # Prøv selv hjemme. Vannet skal være godt og varmt, ikke hett.
5 # # Du hører en lyd bak deg i skogen, men ser ingen. Hvordan vet du hvor lyden kom fra? # 👂 Jeg har to ører. # 👀 Alle lyder kommer forfra. / 👃 Jeg lukter lyden. / 👉 Nesen peker mot lyden. # Du har ett øre på hver side. Lyden når det ene øret litt før det andre. Da skjønner hjernen hvor den kom fra.
5 # # {N} vil undersøke hvem som hører best i klassen. Hva må være likt for alle? # 🔊 hvor høy lyden er + 📏 hvor langt unna de står # 👕 hvilken genser de har # Da blir det rettferdig. Genseren har ingenting å si for hørselen.
5 # # Hva i kroppen setter sammen alt sansene merker? # 🧠 hjernen # 🦶 føttene / 🦷 tennene / 💪 musklene # Øynene, ørene, nesen, tunga og huden sender beskjed til hjernen. Den skjønner hva det er.
`);
const G = [
  [[1, 2], 3, r => { const s = r.av(SANS), t = r.av(MERKE[s]); return V(r, `Hvilken del av kroppen merker **${uten(t)}**?`, DEL[s], r.trekk(SANS.filter(x => x !== s && !(s === "smake" && x === "lukte")), 2).map(x => DEL[x]), { t: `Vi ${vb[s]} ${uten(t)}. Det gjør vi med ${uten(DEL[s])}.`, f: rad([t.split(" ")[0], "→", DEL[s].split(" ")[0]]) }, "Tenk på hva du gjør: ser, hører, lukter, smaker eller føler?", { fig: em(t.split(" ")[0]) }); }],
  [[1, 2], 2, r => { const s = r.av(SANS), k = KEY[s]; return TR({ se: "Trykk på det barnet **ser** med.", høre: "Trykk på det barnet **hører** med.", lukte: "Trykk på det barnet **lukter** med.", smake: "Trykk på det barnet **smaker** med.", føle: "Trykk på det barnet **kjenner** katten med." }[s], "sanser", k, { t: `Vi ${vb[s]} med ${uten(DEL[s])}.`, f: F.bilde("sanser", { navn: [k] }) }, "Pek på ditt eget ansikt først."); }],
  [[1, 2, 3], 2, (r, n) => { const l = r.trekk(SANS, n + 1), t = l.map(s => r.av(MERKE[s])); return PA("Hvilken del av kroppen passer til?", t.map((x, i) => [x, DEL[l[i]]]), { t: l.map(s => `Vi ${vb[s]} med ${uten(DEL[s])}.`).join(" "), f: F.bilde("sanser") }, "Ta den du er sikrest på først."); }],
  [[2, 3, 4], 2, (r, n) => { const [a, b] = r.trekk(SANS.filter(x => x !== "lukte" || n > 2), 2); return TO(r, "Hvilken sans bruker du? Legg i riktig kurv.", [stor1(a), stor1(b)], MERKE[a], MERKE[b], n + 2, { t: `Her er det noe vi ${vb[a]}, og noe vi ${vb[b]}.`, f: rad([DEL[a], DEL[b]]) }, "Si det høyt: Jeg ser … Jeg hører … Jeg lukter … Jeg smaker … Jeg føler …"); }],
  [[3, 4], 2, r => { const [t, ja, nei, los] = r.av(FELLES.filter(x => x[1].length < 2)), s = ja[0]; return V(r, `Hvordan kan du merke **${uten(t)}**?`, `${DEL[s].split(" ")[0]} ${s}`, r.trekk(nei, 2).map(x => `${DEL[x].split(" ")[0]} ${x}`), los, "Hvilken sans rekker så langt?", { fig: bildet(t.split(" ")[0]) }); }],
  [[3, 4, 5], 2, r => { const [t, ja, nei, los] = r.av(FELLES.filter(x => x[1].length > 2 && x[2].length)), v = x => `${DEL[x].split(" ")[0]} ${x}`; return FL(r, `Hvilke sanser kan du bruke på **${uten(t)}**?`, ja.map(v), nei.map(v), los, "Det er flere enn én.", { fig: bildet(t.split(" ")[0]) }); }],
  [[4, 5], 3, r => { const G5 = [["gul, lang og myk", "m:banan en banan", ["m:sitron en sitron", "m:tomat en tomat", "m:eple et eple"], "ser at den er gul, og kjenner at den er lang og myk"], ["gul, rund og sur", "m:sitron en sitron", ["m:banan en banan", "m:eple et eple", "m:ost en ost"], "ser at den er gul, og smaker at den er sur"], ["oransje, lang og hard", "m:gulrot en gulrot", ["m:banan en banan", "m:tomat en tomat", "m:agurk en agurk"], "ser at den er oransje, og kjenner at den er hard"], ["rødt, lite og søtt", "m:jordbaer et jordbær", ["m:tomat en tomat", "m:sitron en sitron", "m:brokkoli en brokkoli"], "ser at det er rødt, og smaker at det er søtt"], ["grønn, lang og full av vann", "m:agurk en agurk", ["m:brokkoli en brokkoli", "m:gulrot en gulrot", "m:banan en banan"], "ser at den er grønn og lang, og smaker at den er full av vann"], ["hvit, våt og god å drikke", "m:melk melk", ["m:kaffe kaffe", "m:vann vann", "m:ost en ost"], "ser at den er hvit, og kjenner at den er våt"]], [k, a, b, los] = r.av(G5), N = r.av(NAVN); return V(r, `${N} har noe som er **${k}**. Hva er det?`, a, b, { t: `Vi ${los}. Det må være ${uten(a)}.`, f: bildet(a.split(" ")[0]) }, "Tenk på alle ledetrådene samtidig."); }],
  [[4, 5], 2, (r, n) => { const N = r.av(NAVN), a = ["🎒 Legg tre ting i en pose.", "🙈 Lukk øynene.", "✋ Kjenn på en ting i posen.", "💭 Gjett hva det er.", "👀 Se om du gjettet riktig."], l = n === 4 ? [a[0], a[1], a[2], a[3]] : a; return RE(`${N} vil gjøre et forsøk med følesansen. Hva kommer først? Legg i rekkefølge.`, l, "Først gjør vi klart. Så kjenner vi og gjetter. Til slutt ser vi etter.", "Du må ha noe i posen før du kan kjenne på det."); }]
];
ferdighet({
  id: "nf1-sanser", fag: "natur", trinn: 1, kap: "Kroppen og sansene", navn: "Sansene mine", ikon: "👀", om: "Se, høre, lukte, smake og føle.",
  forklar: () => [
    { t: "Vi pleier å si at vi har **fem sanser**. Med dem merker vi det som skjer rundt oss.", f: F.bilde("sanser") },
    { t: "Trykk på øyet, øret, nesen, munnen og hånda på tegningen. Hva gjør de?", f: F.bilde("sanser", { utforsk: true }) },
    { t: "Øynene **ser** farger og former. Ørene **hører** lyder.", f: rad(["👁️ se", "🌈 farger", "👂 høre", "🎵 lyder"]) },
    { t: "Nesen **lukter**, og tunga **smaker**. Noe er søtt. Noe er surt, salt eller bittert.", f: rad(["m:jordbaer søtt", "m:sitron surt", "m:saltboesse salt", "m:kaffe bittert"]) },
    { t: "Huden **føler**. Den kjenner om noe er varmt eller kaldt, mykt eller hardt.", f: rad(["☕ varmt", "❄️ kaldt", "🐈 mykt", "🪨 hardt"]) },
    { t: "Ofte bruker vi mange sanser samtidig. Tenk på et eple. Du ser det, lukter det, kjenner det, hører det knase og smaker det.", f: rad(["m:eple", "👁️ se", "👃 lukte", "✋ føle", "👂 høre", "👅 smake"]) },
    { t: "Vi sanser litt ulikt. Noen bruker briller eller høreapparat. Noen leser med fingrene. Noen snakker med hendene.", f: rad(["🤓 briller", "🦻 høreapparat", "✋ tegnspråk"]) },
    { t: "**Prøv selv:** Legg tre ting i en pose. Lukk øynene og kjenn på én av dem. Klarer du å gjette hva det er?", f: rad(["🎒 pose", "🙈 lukk øynene", "✋ kjenn", "💭 gjett"]) }
  ],
  oppgave: blanding(L, G, "Prøv å gjøre det selv, og kjenn etter hva i kroppen du bruker.", .45),
  rask: (r, n) => { const s = r.av(SANS), t = r.av(MERKE[s]); return { q: { f: em(t.split(" ")[0]), t: uten(t) }, svar: vb[s], feil: r.trekk(SANS.filter(x => x !== s && !(s === "smake" && x === "lukte")), 3).map(x => vb[x]) }; }
});
}
/* ============================================================
   Kroppen min
   ============================================================ */
{
const NAVNK = { haar: "håret", oye: "øyet", nese: "nesen", munn: "munnen", skulder: "skulderen", arm: "armen", mage: "magen", laar: "låret", kne: "kneet", ta: "en tå", ore: "øret", hals: "halsen", finger: "en finger", haand: "hånda", albue: "albuen", bein: "beinet", fot: "foten" };
const LETT = ["oye", "nese", "munn", "ore", "haar", "mage", "arm", "kne", "haand", "fot"], VANSK = ["skulder", "laar", "ta", "hals", "finger", "albue"];
const BRUK = { oye: "se", nese: "lukte", munn: "snakke", ore: "høre", haand: "gripe", fot: "stå" };
const LEDD = [["kneet", "midt på beinet"], ["albuen", "midt på armen"], ["skulderen", "der armen er festet til kroppen"]];
const uten = t => t.slice(t.indexOf(" ") + 1);
const INNI = [   // [bilde, navn, jobb, gale jobber, forklaring]
  ["b:hjerne", "hjernen", "💭 tenker og husker", ["🩸 pumper blod", "💨 tar inn luft", "🍳 lager mat"], "Hjernen ligger trygt inni hodet. Den styrer hele kroppen."],
  ["b:hjerte", "hjertet", "🩸 pumper blod", ["💨 tar inn luft", "💭 tenker og husker", "👂 hører lyder"], "Hjertet slår hele tiden, også når du sover."],
  ["b:lunger", "lungene", "💨 tar inn luft", ["🩸 pumper blod", "💭 tenker og husker", "👂 hører lyder"], "Lungene fylles når du puster inn. Da blir brystet større."],
  ["b:skjelett", "skjelettet", "🧍 holder kroppen oppe", ["💭 tenker og husker", "💨 tar inn luft", "👃 lukter på ting"], "Uten bein inni kroppen ville vi vært myke som en meitemark."],
  ["b:muskler", "musklene", "🏃 gjør at vi beveger oss", ["💭 tenker og husker", "👂 hører lyder", "👃 lukter på ting"], "De er festet til skjelettet. Når de trekker, beveger vi oss."]
];
const GODT = ["💤 sove nok", "🏃 leke og løpe", "m:gulrot spise grønnsaker", "m:vann drikke vann", "🦷 pusse tennene", "🧼 vaske hendene", "🤗 få en god klem", "🧢 ha på lue når det er kaldt"], IKKE = ["🌃 være våken hele natta", "🛋️ sitte stille hele dagen", "🧤 leke i snøen uten varme klær"];
const L = Q(`
12 # !b:kroppsdeler # Hvor mange fingrer har de fleste på én hånd? # fem # to / tre / ti # De fleste har fem fingrer på hver hånd. Noen har flere eller færre, og det er helt greit. # Tell på din egen hånd.
12 # !b:kroppsdeler # Hvor mange tær er det på en fot, for de fleste? # fem # to / fire / ti # De fleste har fem tær på hver fot. På to føtter blir det ti.
1 # !b:kroppsdeler # Hva står du på? # 🦶 føttene # 👂 ørene / ✋ hendene / 👃 nesen # Vi står og går på føttene.
1 # !b:kroppsdeler # Hva griper du med? # ✋ hendene # 👂 ørene / 🦶 føttene / 👁️ øynene # Tommelen og fingrene gjør at vi kan holde fast i ting.
12 # 💤 # Hvorfor trenger vi å sove? # 😴 Kroppen får hvile. # 😮 Vi slutter å puste. ~ Vi puster hele natta. / ⏸️ Hjertet tar pause. ~ Hjertet slår hele natta, bare litt saktere. / 🙈 Hjernen glemmer alt. # Når du sover, hviler kroppen. Du vokser, og hjernen rydder i alt du har lært.
12 # 🏃 # {N} løper fort. Hva skjer med hjertet? # ⏩ Det slår fortere. # ⏹️ Det stopper. / 🚫 Det blir borte. / 🐌 Det slår saktere. # Musklene trenger mer når vi løper. Da må hjertet pumpe fortere. # Kjenn på brystet ditt etter at du har hoppet.
2 # 😅 # Hvorfor svetter vi når vi løper? # 🧊 Svetten kjøler oss ned. # 🎨 Svetten gir huden farge. / 😴 Huden er lei av å løpe. / 🌧️ Det regner inni klærne. # Når svetten tørker, blir huden kaldere. Slik passer kroppen på at vi ikke blir for varme.
2 # 🥶 # {N} fryser og skjelver. Hvorfor skjelver kroppen? # 🔥 for å lage varme # 😴 for å sove bedre / 📏 for å bli høyere / 💇 for å få lengre hår # Når musklene rister, lager de varme.
2 # !b:skjelett # Hva er inni armen din, som gjør at den ikke er helt myk? # 🦴 bein # 🪵 tre / 🧲 metall / 🪨 stein # Inni kroppen har vi et skjelett av bein. Det gjør oss sterke.
23 # b:skjelett # Hva heter alle beina i kroppen til sammen? # 🦴 skjelettet # 🧠 hjernen / 💪 musklene / ✋ huden # Alle beina til sammen er skjelettet. Det holder oss oppe.
23 # !b:skjelett # Hva passer skallen på? # 🧠 hjernen # 🦶 foten / ✋ hånda / 👅 tunga # Skallen er hard og ligger rundt hjernen som en hjelm. Likevel trenger vi hjelm når vi sykler.
23 # !b:lunger # Hvor går lufta når du puster inn? # b:lunger ned i lungene # ✋ ut i fingrene / 💇 opp i håret / 🦵 ned i knærne # Lufta går gjennom nesen eller munnen og ned i lungene.
3 # !b:skjelett # Hvorfor har vi ledd, som kneet og albuen? # 🦵 så vi kan bøye oss # 👂 så vi hører bedre / 👅 så vi kan smake / 🥶 så vi ikke fryser # Der to bein møtes, er det et ledd. Der kan vi bøye. # Prøv å gå uten å bøye knærne.
3 # !b:saar # {N} faller og får et skrubbsår. Etter en stund kommer det en skorpe. Hva gjør skorpa? # 🩹 passer på såret # 🩸 lager mer blod / 😣 gjør såret større / ✋ lager flere fingrer # Under skorpa lager kroppen ny hud. Derfor er det best å la skorpa være i fred.
3 # 👶 # Hva skjer med kroppen fra du er baby til du er voksen? # 📏 Den vokser. # 🤏 Den krymper. / 👥 Den blir lik alle andre. / 🔄 Den bytter hode. # Kroppen vokser i mange år. Noen vokser fort, og noen vokser sakte. Alt er normalt.
3 # !b:lunger # Hold hånda på brystet og pust dypt inn. Hva kjenner du? # 🎈 Brystet blir større. # 🚫 Brystet blir borte. / 🧊 Brystet blir iskaldt. / 🟦 Brystet blir firkantet. # Lungene fylles med luft, som to ballonger. Da blir brystet større.
4 # !b:muskler # Hvor sitter musklene? # 💪 under huden # 👕 utenpå huden / 🦴 inni skjelettet / 🧠 bare i hodet ~ Du har muskler i hele kroppen. # Musklene ligger under huden. De er festet til skjelettet. Du har muskler i hele kroppen, også i ansiktet.
4 # 🏃 # {N} vil finne ut om hjertet slår fortere når {N} hopper. Hva må {N} gjøre? # ✋ kjenne på hjertet før og etter # 🏁 bare kjenne etterpå / 🧢 hoppe med lue på / 🐈 spørre en katt # Vi må kjenne både før og etter. Ellers kan vi ikke sammenlikne.
4 # !b:fordoyelse # Hvor går maten etter at du har svelget den? # ⬇️ ned i magen # 🧠 opp i hjernen / 💪 ut i armene / b:lunger ned i lungene # Maten går gjennom et langt rør ned til magen. Der blir den til grøt. Så går den videre til tarmen.
4 # # Alle kropper er litt ulike. Hva er sant? # ❤️ Alle kropper er bra. # 📏 Bare høye kropper er bra. / 👥 Alle må se like ut. / 🧑 Bare voksne har bra kropp. # Noen er høye, og noen er lave. Noen har rullestol, briller eller fregner. Alle kropper er bra.
45 # # Når du er trøtt, gjesper du. Når du er tørst, har du lyst på vann. Hva gjør kroppen da? # 📣 Den gir deg beskjed. # 😠 Den er slem mot deg. / 🔧 Den er ødelagt. / 🤪 Den tuller med deg. # Kroppen sier fra når den trenger noe. Det er lurt å lytte til den.
5 # !b:muskler # Hvorfor blir du varm når du løper? # 💪 Musklene lager varme. # 👕 Klærne lager varme. / ☀️ Vi kommer nærmere sola. / 💨 Lufta blir varmere. ~ Lufta er like kald. Det er kroppen som lager varmen. # Når musklene jobber, blir de varme. Det er derfor vi kan løpe oss varme om vinteren.
5 # # Hvis vi ikke hadde bein i kroppen, hva ville skjedd? # ⬇️ Vi ville sunket sammen. # ⬆️ Vi ville blitt høyere. / 🏃 Vi ville løpt fortere. / 👂 Vi ville hørt bedre. # Skjelettet holder oss oppe, omtrent som stengene i et telt.
5 # # {N} har brukket armen og får gips. Hvorfor må armen være stille? # 🦴 så beinet inni armen kan gro # 📏 så armen blir kortere / ⚪ så huden blir hvit / 😴 så fingrene får sove # Beina i kroppen lever og kan gro. Gipsen holder dem på plass til de er hele igjen.
5 # # Hva er lurest hvis du har veldig vondt et sted? # 💬 si det til en trygg voksen # 🤫 holde det hemmelig / 📅 vente i mange uker / 🙈 late som ingenting # En voksen kan hjelpe deg. Du kan også snakke med helsesykepleieren på skolen.
5 # # {N} holder pusten en liten stund. Så må {N} puste igjen. Hvorfor? # 💨 Kroppen trenger luft. # 🌑 Lungene er redde for mørket. / 🍽️ Magen vil ha mat. / 👃 Nesen er for tung. # Kroppen trenger oksygen fra lufta hele tiden. Derfor puster vi også når vi sover.
`);
const SIER = { haar: "Det varmer hodet.", oye: "Du ser med øynene.", nese: "Du lukter og puster med nesen.", munn: "Du snakker, spiser og smaker med munnen.", skulder: "Der er armen festet til kroppen.", arm: "Den går fra skulderen til hånda.", mage: "Dit kommer maten når du har svelget.", laar: "Det er den øverste delen av beinet.", kne: "Der kan du bøye beinet.", ta: "De fleste har ti tær til sammen.", ore: "Du hører med ørene.", hals: "Den holder hodet oppe.", finger: "De fleste har fem fingrer på hver hånd.", haand: "Med hånda kan du gripe og kjenne.", albue: "Der kan du bøye armen.", bein: "Du går, løper og hopper med beina.", fot: "Du står på føttene." };
const trykk = (r, k) => TR(`Trykk på **${NAVNK[k]}**.`, "kroppsdeler", k, { t: `Her er ${NAVNK[k]}. ${SIER[k]}`, f: F.bilde("kroppsdeler", { navn: [k] }) }, "Ta på din egen kropp først. Så finner du det samme på tegningen.");
const G = [
  [[1], 5, r => trykk(r, r.av(LETT))],
  [[2], 5, r => trykk(r, r.av([...VANSK, ...LETT]))],
  [[1, 2, 3], 3, (r, n) => { const k = r.av(n === 1 ? LETT : [...LETT, ...VANSK]), v = x => NAVNK[x], naer = { oye: ["ore"], ore: ["oye"] }; return V(r, "Hva peker spørsmålstegnet på?", v(k), r.trekk(Object.keys(NAVNK).filter(x => x !== k && !["bein"].includes(x) && !(k === "haand" && x === "finger") && !(k === "finger" && x === "haand") && !(k === "ta" && x === "fot") && !(k === "fot" && x === "ta")), 3).map(v), { t: `Det er ${v(k)}.`, f: F.bilde("kroppsdeler", { navn: [k] }) }, "Finn det samme stedet på deg selv.", { fig: F.bilde("kroppsdeler", { spor: k, maks: 300 }) }); }],
  [[1, 2], 2, (r, n) => { const l = r.trekk(Object.keys(BRUK), n + 1); return PA("Hva bruker vi det til? Finn dem som hører sammen.", l.map(k => [NAVNK[k], BRUK[k]]), { t: l.map(k => `Vi bruker ${NAVNK[k]} til å ${BRUK[k]}.`).join(" "), f: F.bilde("kroppsdeler", { navn: l }) }, "Prøv: Hva gjør du med akkurat den delen?"); }],
  [[2, 3, 4], 3, (r, n) => { const [b, navn, jobb, gale, los] = r.av(INNI), N = n > 2; return N ? V(r, `Hva gjør **${navn}**?`, jobb, gale, { t: `${stor1(navn)} ${uten(jobb)}. ${los}`, f: figuren(b) }, "Kjenn etter på din egen kropp.", { fig: figuren(b) }) : V(r, `Hva i kroppen er det som **${uten(jobb)}**?`, `${b} ${navn}`, r.trekk(INNI.filter(x => x[1] !== navn), 2).map(x => `${x[0]} ${x[1]}`), los, "Se på bildene. Hvem har den jobben?"); }],
  [[4, 5], 3, (r, n) => { const l = r.trekk(INNI, n - 1); return PA("Hva gjør de forskjellige delene?", l.map(x => [`${x[0]} ${x[1]}`, x[2]]), { t: l.map(x => `${stor1(x[1])} ${uten(x[2])}.`).join(" "), f: rad(l.map(x => `${x[0]} ${x[1]}`)) }, "Begynn med hjernen, hvis den er med."); }],
  [[3, 4, 5], 3, (r, n) => { const ned = [["haar", "oye", "nese", "munn", "hals"], ["hals", "mage", "laar", "kne", "fot"], ["oye", "munn", "hals", "mage", "kne"], ["skulder", "mage", "laar", "kne", "ta"], ["nese", "munn", "hals", "mage", "laar"]], l0 = r.av(ned), ant = n === 3 ? 3 : n === 4 ? 4 : 5, i = r.hel(0, 5 - ant), l = l0.slice(i, i + ant), opp = n > 3 && r.sjanse(.5); return RE(opp ? "Legg i rekkefølge **nedenfra og opp**." : "Legg i rekkefølge **ovenfra og ned**.", (opp ? l.slice().reverse() : l).map(k => NAVNK[k]), { t: `Riktig rekkefølge er ${og((opp ? l.slice().reverse() : l).map(k => NAVNK[k]))}.`, f: F.bilde("kroppsdeler", { navn: l }) }, opp ? "Begynn med det som er nærmest gulvet." : "Begynn med det som er nærmest taket."); }],
  [[3, 4, 5], 2, (r, n) => FL(r, "Hva er godt for kroppen?", r.trekk(GODT, n), r.trekk(IKKE, n === 3 ? 1 : 2), "Kroppen har det bra når vi sover, leker, spiser god mat og holder oss varme.", "Hva ville en voksen sagt var lurt?")],
  [[3, 4], 2, r => { const a = r.trekk(["🦵 kneet", "💪 albuen", "✋ fingrene", "🦶 tærne"], 2 + r.hel(0, 1)), b = r.trekk(["🦷 tannen", "💇 håret", "👁️ øyet", "💅 neglen"], 2); return SO(r, "Hvor er det ledd? Legg i riktig kurv.", ["Ledd", "Ikke ledd"], r.bland([...a.map(x => [x, 0]), ...b.map(x => [x, 1])]), { t: "Der to bein møtes, er det et ledd. Der kan vi bøye. Tenner, hår, øyne og negler har ikke ledd.", f: F.bilde("skjelett") }, "Prøv å bøye deg der. Går det?"); }],
  [[4, 5], 2, r => TR(r.av(["Kroppen har et sted der armen bøyes på midten. Trykk der.", "Trykk på leddet midt på armen."]), "kroppsdeler", "albue", { t: "Det er albuen. Den er leddet midt på armen.", f: F.bilde("kroppsdeler", { navn: ["albue"] }) }, "Bøy armen din. Hvor blir det en knekk?")],
  [[4, 5], 2, r => TR(r.av(["Beinet bøyes på midten. Trykk der.", "Trykk på leddet midt på beinet."]), "kroppsdeler", "kne", { t: "Det er kneet. Uten knær måtte vi gått som pinner.", f: F.bilde("kroppsdeler", { navn: ["kne"] }) }, "Sett deg ned. Hvor bøyes beinet?")],
  [[5], 2, r => { const p = [["Reis deg opp fra stolen.", "Kjenn på hjertet når du er rolig.", "Hopp tjue ganger.", "Kjenn på hjertet en gang til.", "Fortell hva som ble annerledes."]][0], v = r.hel(0, 1), l = v ? p.slice(1) : p.slice(1, 4); return RE("Du skal undersøke hjertet ditt. Legg i riktig rekkefølge.", l, "Først kjenner vi når vi er rolige. Så hopper vi. Så kjenner vi igjen. Da slår hjertet fortere.", "Du må vite hvordan hjertet slår før du hopper."); }]
];
ferdighet({
  id: "nf1-kroppen", fag: "natur", trinn: 1, kap: "Kroppen og sansene", navn: "Kroppen min", ikon: "🧍", om: "Kroppsdeler, og det som er inni kroppen.",
  forklar: () => [
    { t: "Kroppen din er fantastisk! Den kan løpe, le, tenke og sove. Alle kropper er litt ulike, og alle er bra.", f: F.bilde("kroppsdeler") },
    { t: "Trykk på kroppen og hør hva delene heter. Ta på det samme stedet på deg selv.", f: F.bilde("kroppsdeler", { utforsk: Object.fromEntries(Object.keys(NAVNK).map(k => [k, [NAVNK[k], SIER[k]]])) }) },
    { t: "Inni deg er **skjelettet**. Det er alle beina i kroppen. De holder deg oppe.", f: F.bilde("skjelett") },
    { t: "Der to bein møtes, er det et **ledd**. Kneet og albuen er ledd. Der kan du bøye.", f: F.bilde("kroppsdeler", { navn: ["kne", "albue", "skulder"] }) },
    { t: "**Musklene** er festet til skjelettet. Når de trekker, beveger du deg. Da blir du også varm.", f: F.bilde("muskler") },
    { t: "**Hjertet** pumper blod. Det slår fortere når du løper. **Lungene** tar inn luft. **Hjernen** tenker og husker.", f: rad(["b:hjerte hjertet", "b:lunger lungene", "b:hjerne hjernen"], { b: 120, h: 110 }) },
    { t: "Kroppen trenger søvn, mat, vann, lek og varme klær når det er kaldt.", f: rad(["💤 søvn", "m:gulrot mat", "m:vann vann", "🏃 lek"]) },
    { t: "**Prøv selv:** Kjenn på hjertet når du sitter rolig. Hopp tjue ganger. Kjenn igjen. Hva er annerledes?", f: rad(["✋ kjenn", "→", "🏃 hopp", "→", "✋ kjenn igjen"]) }
  ],
  oppgave: blanding(L, G, "Kjenn etter på din egen kropp.", .42)
});
}

/* ============================================================
   Tennene
   ============================================================ */
{
const BRA = ["m:vann vann", "m:gulrot gulrot", "m:ost ost", "m:agurk agurk", "m:brod grovt brød", "m:eple eple", "m:melk melk", "m:egg egg", "m:notter nøtter"], SUKKER = ["m:godteri godteri", "m:brus brus", "🍭 kjærlighet på pinne", "🍪 kjeks med sukker", "🍩 smultring", "🧃 søt saft"];
const PUSS = ["🧴 Ta litt tannkrem på børsten.", "🦷 Puss alle tennene.", "💦 Spytt ut skummet.", "🚰 Skyll børsten."];
const DEL = { fortenner: ["fortennene", "biter av maten", "De sitter midt foran. De er tynne og skarpe som en kniv."], hjornetann: ["en hjørnetann", "river i seig mat", "Den er spiss og sitter ved siden av fortennene."], jeksler: ["jekslene", "tygger og knuser maten", "De sitter bakerst. De er brede og har små topper."] };
const L = Q(`
1 # u:frisk # Er denne tannen frisk? # 😀 Ja, den er hel. # 😟 Nei, den har et stort hull. / 😟 Nei, den er helt svart. # Tannen er hvit og hel utenpå. Den er frisk.
1 # u:hull # Hva har skjedd med denne tannen? # 🕳️ Den har fått et hull. # 🎩 Den har fått en hatt. / 😀 Den er helt frisk. / 🎨 Den er malt. # Det brune er et hull. Bakterier og sukker har laget det.
12 # !b:tenner # Hvor ofte bør vi pusse tennene? # 🌅 morgen og kveld # 🎂 bare på bursdager / 📅 en gang i uka / 🚫 aldri # Vi pusser to ganger hver dag: om morgenen og om kvelden.
12 # 🦷 # Hva bruker vi når vi pusser tennene? # 🪥 tannbørste og tannkrem # 🧽 svamp og såpe / 💇 hårbørste og vann / 🍬 en klut og sukker # Vi bruker en myk tannbørste og tannkrem med fluor.
1 # 🦷 # Hvem kan hjelpe deg å pusse tennene? # 👩 en voksen # 🐕 hunden / 🧸 bamsen / ⛄ en snømann # Det er vanskelig å komme til overalt. En voksen bør hjelpe til helt til du er omtrent ti år.
12 # !b:tenner # {N} er seks år, og en tann er løs. Hva skjer? # 🦷 Den faller ut, og en ny kommer. # 🔒 Den vokser fast igjen. / 🧴 Den må limes fast. / 🚫 Det kommer aldri en ny. # Melketennene løsner fra vi er omtrent seks år. Under dem venter de voksne tennene.
2 # b:tenner # Hva kalles de første tennene våre? # melketenner # vanntenner / stortenner / ulvetenner # De første tennene heter melketenner. De fleste får 20.
2 # !b:tenner # Hvor er den nye tannen før vi kan se den? # 👇 under melketannen # 👅 under tunga / 👃 inni nesen / 🏥 hos tannlegen # Den nye tannen ligger klar nede i kjeven. Når melketannen har falt ut, vokser den nye fram. # Hvor er det en åpning når melketannen har falt ut?
23 # u:betent # Tannen har et stort hull helt inn til nerven. Hvordan kjennes det? # 😣 Det gjør vondt. # 😄 Det kiler. / 😌 Det er deilig. / 🍓 Det smaker jordbær. # Når hullet når nerven, gjør det vondt. Da må tannlegen hjelpe oss.
23 # m:godteri # Hva spiser bakteriene i munnen aller helst? # 🍬 sukker # m:vann vann / m:saltboesse salt / 💨 luft # Bakteriene spiser sukker og lager syre. Syren kan lage hull i tennene.
23 # m:brus # Hvorfor er det ikke lurt å drikke brus hver dag? # 🦷 Tennene kan få hull. # 🔵 Tennene blir blå. / 🤏 Tennene krymper. / 💪 Tennene blir for sterke. # Sukkeret og syra i brusen kan skade tennene. Det er godt på en fest. Men til vanlig er vann best.
23 # !m:vann # Hva er best å drikke når du er tørst? # m:vann vann # m:brus brus / 🧃 søt saft / 🍯 honning # Vann slukker tørsten, og det har ikke sukker. Tennene liker vann!
3 # !b:tenner # Hvilke tenner bruker du når du tygger brød? # jekslene bakerst # fortennene foran / bare hjørnetennene / ingen av dem # Jekslene er brede og flate. De knuser maten til grøt.
3 # !b:tenner # Hvilke tenner bruker du når du biter av et eple? # fortennene foran # jekslene bakerst / bare én hjørnetann / tannkjøttet # Fortennene er skarpe og biter av en bit.
3 # 🧑‍⚕️ # Hvorfor går vi til tannlegen selv om det ikke gjør vondt? # 🔍 for å finne hull mens de er små # 🔄 for å bytte alle tennene / 🎨 for å få malt tennene / 🏃 for å tygge fortere # Tannlegen ser små hull før vi kjenner dem. Det er gratis for barn i Norge.
3 # # Når på dagen er det aller viktigst å pusse tennene? # 🌙 før du legger deg # 🏫 midt i timen / 🍬 rett før godteriet / 🚲 når du sykler # Om natta er det lite spytt i munnen. Da passer ikke spyttet så godt på tennene. Derfor må de være rene.
34 # u:hull # Hva lager hull i tennene? # 🦠 bakterier som spiser sukker # m:vann for mye vann / 🐛 mark i tennene ~ Det finnes ingen mark i tennene. Bakteriene er mye mindre. / 💨 kald luft # Bakteriene er bittesmå. De spiser sukker og lager syre, og syren lager hull.
34 # # {N} pusser bare foran, der det synes. Hva er feil? # 🦠 Det blir skittent bak. # ✨ Tennene blir for hvite. / 🧴 Tannkremen går tom. / 😮 Tennene løsner. # Vi må pusse foran, bak og oppå tyggeflatene.
4 # # Hvorfor er det best å spise godteri på en bestemt dag, og ikke litt hele tiden? # 💤 Tennene får hvile fra sukkeret. # 🧊 Godteriet blir kaldere. / 🐘 Godteriet blir større. / 💭 Tennene glemmer sukkeret. # Hver gang vi spiser sukker, lager bakteriene syre. Får tennene pause, klarer de seg bedre.
4 # # Tannen din blir slått ut når du faller. Hva er lurt? # 🧑 finne en voksen med en gang # 🗑️ kaste den / 🤫 ikke si noe / 📅 vente til neste uke # En voksen kan ringe tannlegen. Noen ganger kan en voksentann settes inn igjen hvis det går fort.
4 # !b:tann # Hva er det harde, hvite laget utenpå tannen? # emalje # hud / hår / maling # Emaljen er det hardeste stoffet i kroppen. Men syre kan lage hull i den.
4 # !b:tann # Tannen har noe som holder den fast i kjeven. Hva heter det? # roten # greina / stammen / hatten # Tannen har en rot nede i kjeven, akkurat som et tre har røtter i jorda.
5 # !b:dyretenner # Kua og sauen spiser gress. Hva slags tenner trenger de mest? # brede tenner som maler # lange, spisse tenner / ingen tenner / bare én tann # Gress er seigt. Med brede jeksler maler de gresset fint.
5 # !b:dyretenner # Reven har lange, spisse hjørnetenner. Hva bruker den dem til? # 🐭 å gripe byttet # 🕳️ å grave i jorda / 🌿 å male gress / 🎵 å synge # Rovdyr må holde fast det de fanger. Da trengs det spisse tenner.
5 # # {N} legger et kokt egg i vann og et annet i brun brus. Etter en dag er egget i brusen brunt. Hva kan {N} lære? # 🟤 Brus kan farge tennene. # 🥚 Alle egg blir brune. ~ Egget i vannet ble ikke brunt. / m:vann Vann er verre enn brus. / 🐘 Egg blir større av brus. # Eggeskallet er hardt og hvitt, litt som tennene. Forsøket viser hva brun brus kan gjøre. # Hva likner eggeskallet på?
5 # # To barn spiser like mye godteri. Det ene pusser tennene. Det andre gjør det ikke. Hvem får lettest hull? # 🚫 den som ikke pusser # 🪥 den som pusser / ✌️ begge like lett / 🤷 ingen av dem # Når vi pusser, fjerner vi bakteriene. Fluor i tannkremen gjør også tennene sterkere.
5 # !b:tenner # Hvorfor har voksne flere tenner enn små barn? # 📏 Kjeven har vokst. # 🍎 De har spist flere epler. / 🧽 De har pusset for lite. / 🎁 De har lånt tenner. # En liten munn har plass til 20 melketenner. I en voksen munn er det plass til omtrent 32 tenner.
`);
const G = [
  [[1, 2, 3], 3, (r, n) => { const k = r.av(Object.keys(DEL)), [navn, , los] = DEL[k]; return TR(n === 1 ? { fortenner: "Trykk på en tann **midt foran**, hos den voksne.", jeksler: "Trykk på en tann **bakerst**, hos den voksne.", hjornetann: "Trykk på en **spiss** hjørnetann, hos den voksne." }[k] : `Trykk på **${navn}** hos den voksne.`, "tenner", k, { t: `Der er ${navn}. ${los}`, f: F.bilde("tenner", { navn: [k] }) }, "Den store munnen er den voksne. Fortenner foran, jeksler bakerst.", { blant: ["fortenner", "hjornetann", "jeksler"] }); }],
  [[1, 2, 3], 2, (r, n) => { const k = r.av(Object.keys(DEL)), [navn, jobb, los] = DEL[k]; return V(r, "Hva heter tennene som lyser?", { fortenner: "fortenner", hjornetann: "hjørnetenner", jeksler: "jeksler" }[k], ["fortenner", "hjørnetenner", "jeksler", "melketenner"].filter(x => x !== { fortenner: "fortenner", hjornetann: "hjørnetenner", jeksler: "jeksler" }[k]).slice(0, n === 1 ? 2 : 3), { t: los, f: F.bilde("tenner", { navn: [k] }) }, "Foran sitter fortennene. Bakerst sitter jekslene. Hjørnetennene er spisse.", { fig: F.bilde("tenner", { lys: [k], maks: 320, alt: "To munner. Noen av tennene hos den voksne lyser." }) }); }],
  [[1, 2, 3, 4], 4, (r, n) => TO(r, "Hva er bra for tennene? Legg i riktig kurv.", ["Bra til vanlig", "Mye sukker"], BRA, SUKKER, Math.min(6, n + 3), { t: "Mat med mye sukker gir bakteriene mat. Da kan det bli hull. Det er greit å kose seg av og til, og så pusser vi.", f: rad(["m:vann", "m:gulrot", "m:ost", "u:frisk"]) }, "Er det noe vi koser oss med av og til?")],
  [[1, 2], 2, r => { const a = r.av(BRA), b = r.trekk(SUKKER, 2); return V(r, r.av(["Hva er best for tennene?", "Hva liker tennene best?"]), a, b, "Bakteriene i munnen lager hull når de får mye sukker. Velg det som har minst sukker.", "Hva har minst sukker?"); }],
  [[2, 3, 4], 2, (r, n) => { const l = Object.keys(DEL), x = r.bland(l); return PA("Hva gjør tennene?", x.slice(0, 3).map(k => [{ fortenner: "fortennene", hjornetann: "hjørnetennene", jeksler: "jekslene" }[k], { fortenner: "biter av maten", hjornetann: "river i seig mat", jeksler: "knuser maten" }[k]]), { t: "Fortennene biter av. Hjørnetennene river. Jekslene tygger og knuser.", f: F.bilde("tenner", { navn: l }) }, "Kjenn på tennene dine med tunga."); }],
  [[2, 3], 2, (r, n) => RE(r.av(["Slik pusser vi tennene. Hva kommer først?", "Tid for tannpuss! Legg i rekkefølge.", "Hvordan pusser vi tennene? Legg i rekkefølge."]), n === 2 ? PUSS.slice(0, 3) : PUSS, "Først tannkrem, så pusser vi alle tennene, og så spytter vi ut. Til slutt gjør vi børsten ren.", "Hva må være på børsten før du begynner?")],
  [[3, 4, 5], 3, (r, n) => { const a = [["u:frisk tannen er frisk"], ["u:hull tannen får et hull"], ["u:betent hullet når nerven"]].map(x => x[0]); return n < 5 ? RE(r.av(["Hva skjer hvis vi ikke pusser tennene? Legg i rekkefølge.", "Slik blir et hull til. Hva kommer først?", "En tann blir ikke pusset på lenge. Legg bildene i rekkefølge."]), a, { t: "Først er tannen hel. Så blir det et hull. Til slutt når hullet nerven, og da gjør det vondt.", f: F.bilde("karies") }, "Se på hvor stort det brune hullet er.") : RE(r.av(["Hvordan blir det hull? Legg i rekkefølge.", "Slik lager bakterier hull. Hva kommer først?"]), ["Vi spiser sukker.", "Bakteriene spiser sukkeret.", "Bakteriene lager syre.", "Syren lager hull."], { t: "Sukkeret er mat for bakteriene. De lager syre, og syren løser opp emaljen.", f: F.bilde("karies") }, "Bakteriene må få mat først."); }],
  [[4, 5], 3, (r, n) => { const T = [["pusser morgen og kveld", 1], ["bruker tannkrem med fluor", 1], ["drikker vann når de er tørste", 1], ["går til tannlegen", 1], ["får hjelp av en voksen", 1], ["spiser godteri i senga", 0], ["glemmer kveldspussen", 0], ["drikker brus hele dagen", 0], ["biter i harde ting, som en stein", 0]], a = r.trekk(T.filter(x => x[1]), n - 1), b = r.trekk(T.filter(x => !x[1]), 2); return FL(r, "Hvem passer godt på tennene? De som …", a.map(x => x[0]), b.map(x => x[0]), "Vi pusser to ganger om dagen, drikker vann og går til tannlegen. Da holder tennene seg friske.", "Hva ville tannlegen likt?"); }],
  [[4, 5], 3, (r, n) => { const D = [["sau", "brede tenner som maler gress", "Sauen spiser gress. Gress må males lenge."], ["rev", "spisse tenner som griper", "Reven er et rovdyr. Den må holde fast byttet."], ["bever", "lange fortenner som gnager", "Beveren gnager ned trær. Fortennene vokser hele livet."]], [k, t, los] = r.av(D), ut = { sau: [201, 26, 187, 124], rev: [3, 26, 187, 124], bever: [3, 202, 187, 124] }[k], navn = { sau: "sauen", rev: "reven", bever: "beveren" }[k], f = F.bilde("dyretenner", { utsnitt: ut, maks: 300, alt: "Hodeskalle med tenner", anim: false }).replace("fig fbilde", "fig fbilde flate"); return r.sjanse(.5) ? V(r, `Dette er tennene til **${navn}**. Hva slags tenner er det?`, t, D.filter(x => x[0] !== k).map(x => x[1]), { t: los, f }, "Se på formen på tennene.", { fig: f }) : V(r, "Se på tennene. Hvilket dyr passer de til?", `d:${k} ${navn}`, ["d:sau sauen", "d:rev reven", "d:bever beveren"].filter(x => !x.endsWith(navn)), { t: `${stor1(navn)} har ${t}. ${los}`, f }, "Hva tror du dette dyret spiser?", { fig: f }); }]
];
ferdighet({
  id: "nf1-tenner", fag: "natur", trinn: 1, kap: "Kroppen og sansene", navn: "Tennene mine", ikon: "🦷", om: "Melketenner, tannpuss og hvorfor det blir hull.",
  forklar: () => [
    { t: "Små barn har 20 **melketenner**. De løsner når du er omtrent seks år. Så kommer de voksne tennene.", f: F.bilde("tenner", { navn: ["melk", "voksen"] }) },
    { t: "Trykk på tennene. **Fortennene** biter. **Hjørnetennene** river. **Jekslene** tygger.", f: F.bilde("tenner", { utforsk: { melk: ["melketennene", "De første tennene dine. De løsner når du er omtrent seks år."], voksen: ["voksentennene", "De nye tennene. De skal vare hele livet."], ...Object.fromEntries(Object.entries(DEL).map(([k, x]) => [k, [x[0], x[2]]])) } }) },
    { t: "Kjenn på tennene dine med tunga. De bakerste er brede og ru. De foran er tynne og skarpe.", f: F.bilde("tenner", { lys: ["jeksler", "fortenner"] }) },
    { t: "I munnen bor det **bakterier**. De er så små at du ikke kan se dem. De spiser sukker og lager syre. Syren kan lage hull.", f: rad(["m:godteri sukker", "→", "🦠 bakterier", "→", "u:hull hull"]) },
    { t: "Først er hullet lite. Så blir det større. Når det når nerven, gjør det vondt.", f: F.bilde("karies") },
    { t: "Puss **morgen og kveld** med tannkrem. Puss foran, bak og oppå. En voksen hjelper til.", f: rad(["🌅 morgen", "🌙 kveld", "👩 hjelp av en voksen"]) },
    { t: "Vann er best når du er tørst. Godteri kan vi kose oss med av og til.", f: rad(["m:vann til vanlig", "m:gulrot til vanlig", "m:godteri av og til"]) },
    { t: "**Prøv selv:** Se på tennene dine i et speil. Tell dem. Er noen løse? Har det kommet noen nye?", f: rad(["🔍 se", "🔢 tell", "✏️ tegn"]) }
  ],
  oppgave: blanding(L, G, "Tenk på hva tennene liker og ikke liker.", .42)
});
}
/* ============================================================
   Smitte og håndvask
   ============================================================ */
{
const VASKFOR = ["🍽️ før du spiser", "🚽 etter at du har vært på do", "🤧 etter at du har nyst i hendene", "🐕 etter at du har klappet dyr", "⚽ når du kommer inn", "🍳 før du lager mat"], IKKEVASK = ["🛌 mens du sover", "📖 før du blar om i boka", "🎶 før du synger"];
const STEG = ["🚰 Gjør hendene våte.", "🧼 Ta såpe.", "🙌 Gni hendene lenge, også mellom fingrene.", "💧 Skyll av såpa.", "🧻 Tørk hendene."];
const SMITTER = ["🤧 forkjølelse", "🤮 omgangssyke", "🤒 influensa", "🔴 vannkopper"], SMITTERIKKE = ["🦴 et brukket bein", "🩹 et skrubbsår", "🥜 nøtteallergi", "🦷 en løs tann"];
const BRA = ["💪 hoste i albuen", "🧼 vaske hendene", "🧻 kaste papiret etter at du har snytt deg", "🛌 være hjemme når du er syk", "🥤 bruke ditt eget glass"], DARLIG = ["🤧 nyse rett på noen", "🥤 drikke av samme flaske", "✋ hoste i hånda og så ta på alt", "🪥 låne tannbørsten til en annen"];
const BILD = { draaper: ["dråper", "Når noen hoster eller nyser, flyr det små dråper ut i lufta."], beroring: ["hånd på døra", "Virus på hånda kan bli igjen på døra. Så tar en annen på den."], vask: ["vaske hendene", "Såpe og vann tar bort skitt, bakterier og virus."], albue: ["hoste i albuen", "Da kommer ikke dråpene på hendene eller på andre."] };
const L = Q(`
1 # u:vask # Hva gjør barnet på bildet? # 🧼 vasker hendene # 🎨 maler et bilde / 🍞 baker brød / 🦷 pusser tennene # Hendene er fulle av såpe. Slik blir vi kvitt bakterier og virus.
1 # u:albue # Hvor hoster barnet på bildet? # 💪 i albuen # ✋ i hånda / 💨 rett ut i lufta / 🍽️ i maten # Når vi hoster i albuen, kommer ikke dråpene på hendene eller på andre.
12 # u:draaper # Hva kommer ut når noen nyser? # 💧 bittesmå dråper # 🏖️ sand / 🔥 røyk / 🍂 blader # Det flyr små dråper ut av nesen og munnen. I dråpene kan det være virus.
12 # u:beroring # Hånda tar på et dørhåndtak. Hva kan sitte igjen der? # 🦠 bittesmå virus # 🐘 en elefant / 🍓 et jordbær / ⭐ en stjerne # De røde kulene på bildet er virus. De er så små at vi ikke ser dem i virkeligheten.
12 # !u:vask # Hva må vi ha når vi vasker hendene? # 🧼 vann og såpe # 🏖️ vann og sand / 🧻 bare papir / m:melk vann og melk # Såpa løser opp skitt og tar med seg bakterier og virus.
12 # !u:vask # Hvor lenge bør vi gni hendene med såpe? # 🎵 så lenge som en liten sang # ⚡ bare helt fort / 🔴 til hendene er røde / ⏰ en hel time # Såpa trenger litt tid. Syng en liten sang, omtrent et halvt minutt, mens du gnir.
2 # 🤒 # {N} har feber og føler seg syk. Hva er lurt? # 🛌 være hjemme og hvile # 🎂 gå i bursdag / 🏊 gå i svømmehallen / ⚽ spille fotballkamp # Når vi er syke, trenger kroppen hvile. Da smitter vi heller ikke andre.
2 # 🤧 # Du har snytt deg i et papir. Hva gjør du etterpå? # 🗑️ Kaster papiret og vasker hendene. # 📥 Legger papiret på bordet. / 👖 Putter papiret i lomma. ~ Da blir viruset med videre. / 🍽️ Kaster papiret og spiser. # I papiret er det slim med virus. Det skal rett i søpla.
23 # # Hva betyr det at en sykdom **smitter**? # 👥 Den går fra en til en annen. # ⏳ Den varer hele livet. / 😣 Den gjør alltid vondt. / 🧒 Bare barn kan få den. # Forkjølelse smitter. Bakterier eller virus går fra ett menneske til et annet.
23 # # Hvorfor kan vi ikke se virus og bakterier? # 🔬 De er altfor små. # 👻 De er spøkelser. / 🚪 De gjemmer seg bak døra. / 🌙 De kommer bare om natta. # De er så små at vi trenger et mikroskop for å se dem.
3 # !u:draaper # {N} nyser i klasserommet. Hvordan kan en annen bli smittet? # 💧 Det kommer dråper i nesen. # 👂 Lyden går inn i øret. ~ Lyd smitter ikke. / 🥶 Lufta blir kald. / 👀 Den andre ser på nyset. # Dråpene flyr gjennom lufta. Hvis noen puster dem inn, kan de bli syke.
3 # !b:smitte # {N} hoster i hånda og åpner døra. Så åpner en annen døra og tar seg i munnen. Hva kan skje? # 🤒 Den andre kan bli smittet. # 🚫 Ingenting skjer. ~ Virus kan sitte på dørhåndtak en god stund. / 🚪 Døra blir syk. / 😀 {N} blir frisk med en gang. # Viruset går fra hånda til dørhåndtaket og videre til neste hånd.
3 # # {N} har vannkopper og klør. Hva betyr det at {N} er **smittsom**? # 👥 Andre kan få det samme. # 😴 {N} kan ikke sove. / 🍽️ {N} har spist for mye. / 🩹 {N} må ha gips. # Vannkopper smitter lett. Derfor er det lurt å være hjemme en stund.
3 # !b:forsvar # Kroppen har en vakt som stopper mye av det som gjør oss syke. Hva er det? # ✋ huden # 💇 håret / 💅 neglene / 👕 klærne # Huden er en tett mur. Er det hull i den, som et sår, vasker vi såret rent.
34 # 🩹 # {N} har fått et lite sår på kneet. Hva gjør vi først? # 🚰 vasker såret med rent vann # 🏖️ tar sand på det / 🗑️ tar på et skittent plaster / ✋ gnir på såret # Rent vann skyller bort skitt og bakterier. Så kan vi ta på et plaster.
34 # 🤒 # Hvorfor får vi feber? # 💪 Kroppen kjemper mot sykdommen. # 🧥 Vi har for mye klær på. / 🍲 Vi har spist varm mat. / ☀️ Sola har skint på oss. # Når kroppen blir varmere, får virus det vanskeligere. Feber er kroppens måte å kjempe på.
34 # b:vaksinering # Hvorfor får barn vaksine? # 🛡️ for ikke å bli alvorlig syke # 📏 for å bli høyere / 🏆 for å få en premie / 📖 for å lese bedre # Vaksinen lærer kroppen å kjenne igjen en sykdom. Da kan kroppen stoppe den fort.
4 # !b:forsvar # Er alle bakterier farlige? # 😀 Nei, mange hjelper oss. # 🤒 Ja, alle gjør oss syke. / ❄️ Ja, men bare om vinteren. / 🚫 Nei, det finnes ingen bakterier. # I magen bor det mange gode bakterier. De hjelper oss med maten.
4 # # {N} vasker hendene bare med kaldt vann, helt fort. Hva er det beste rådet? # 🧼 Bruk såpe og god tid. # ✋ Vask bare den ene hånda. / 🧊 Bruk kaldere vann. / 👖 Tørk hendene på buksa. # Såpa løsner skitt og virus. Da må vi gni en stund, også mellom fingrene.
4 # # Når er det greit å gå på skolen igjen etter omgangssyke? # 😀 når du har vært frisk en stund # 🤮 mens du kaster opp / ⏰ så fort du våkner / 🍦 når du får lyst på is # Omgangssyke smitter også litt etter at du er blitt bra. Spør en voksen hvor lenge du bør vente.
5 # # {N} har mel på hendene og hilser på fire venner. Etterpå har alle mel på hendene. Hva viser forsøket? # 🤝 hvordan smitte går videre # ✨ at mel er bra for huden / ✋ at hendene er like store / 🤒 at venner alltid blir syke # Melet er liksom-virus. Slik ser vi hvor lett smitte flytter seg. # Tenk at melet er noe vi vanligvis ikke kan se.
5 # # {N} drysser pepper i en skål med vann og stikker en finger med såpe i midten. Hva skjer? # 💨 Pepperet spretter vekk. # 👆 Pepperet kommer til fingeren. / ⬇️ Pepperet synker. / ♨️ Vannet koker. # Vannet trekker seg vekk fra såpa og tar med seg pepperet. Det er et fint forsøk å gjøre hjemme.
5 # # Klassen vasker hendene før maten hver dag. Etter en måned er færre syke. Hva kan det komme av? # 🦠 Færre virus kom i munnen. # 🧤 Barna fikk varmere hender. / 😋 Maten smakte bedre. / 💪 Vannet gjorde barna sterke. # Når hendene er rene, følger det færre virus med maten.
5 # # {N} vil finne ut om såpe virker bedre enn bare vann. Hva må {N} gjøre? # ⏳ vaske like lenge med og uten såpe # 🧼 bare vaske med såpe / 📅 vaske lenge én dag og kort neste / 👀 se på såpa # Alt må være likt, bortsett fra såpa. Da er det såpa som gjør forskjellen.
5 # # Noen er lei seg fordi de er syke og alene hjemme. Hva kan du gjøre uten å bli smittet? # 💌 sende en hyggelig hilsen # 🥤 dele glass / 🤗 sitte helt inntil / 🪥 låne tannbørsten # En tegning eller en telefonsamtale gjør godt. Virus følger ikke med i telefonen.
`);
const G = [
  [[1, 2], 3, r => { const k = r.av(["vask", "albue"]), sp = { vask: ["Trykk på bildet der noen vasker hendene.", "Hvor blir vi kvitt virus på hendene? Trykk på bildet."], albue: ["Trykk på den som hoster i albuen.", "Trykk på den beste måten å hoste på."] }[k]; return TR(r.av(sp), "smitte", k, { t: BILD[k][1], f: bildet("u:" + k, 230) }, "Se godt på hvert bilde. Hva gjør de?"); }],
  [[1, 2], 2, r => { const k = r.av(["draaper", "beroring"]), sp = { draaper: ["Trykk på bildet der noen hoster rett på en annen.", "Trykk på bildet der det flyr dråper i lufta."], beroring: ["Trykk på bildet der viruset sitter på døra.", "Trykk på bildet av en hånd som tar på et dørhåndtak."] }[k]; return TR(r.av(sp), "smitte", k, { t: BILD[k][1], f: bildet("u:" + k, 230) }, "Se godt på hvert bilde. Hva gjør de?"); }],
  [[1, 2, 3], 3, (r, n) => { const a = r.av(VASKFOR), l = r.trekk(IKKEVASK, 2); return n < 3 ? V(r, "Når skal du vaske hendene?", a, l, { t: "Vask hendene før du spiser, etter do, når du har nyst, og når du kommer inn.", f: bildet("u:vask", 230) }, "Når kan det være skitt eller virus på hendene?") : FL(r, "Når skal du vaske hendene?", r.trekk(VASKFOR, 3), l, { t: "Vask hendene før mat, etter do, etter dyr og når du kommer inn.", f: bildet("u:vask", 230) }, "Når kan det være skitt eller virus på hendene?"); }],
  [[2, 3, 4], 3, (r, n) => { const i = n === 2 ? r.hel(0, 2) : n === 3 ? r.hel(0, 1) : 0, l = STEG.slice(i, i + n + 1); return RE(r.av(["Slik vasker vi hendene. Legg i rekkefølge.", "Hva kommer først når vi vasker hendene?", "Vis hvordan vi vasker hendene. Legg i rekkefølge."]), l, { t: "Vann, såpe, gni lenge, skyll og tørk. Da er hendene rene.", f: bildet("u:vask", 230) }, "Tenk deg at du står ved vasken nå."); }],
  [[2, 3, 4], 3, (r, n) => TO(r, "Hva stopper smitte, og hva sprer den?", ["Stopper smitte", "Sprer smitte"], BRA, DARLIG, n + 2, { t: "Virus går med dråper, hender og ting vi deler. Vask, host i albuen og bruk ditt eget.", f: F.bilde("smitte") }, "Kan viruset komme over til en annen da?")],
  [[3, 4, 5], 3, (r, n) => TO(r, "Hva kan smitte fra en til en annen?", ["Smitter", "Smitter ikke"], SMITTER, SMITTERIKKE, n + 1, "Det som kommer av bakterier og virus, kan smitte. Et brukket bein og en allergi kan ikke smitte.", "Kommer det av virus eller bakterier, eller har noen slått seg?")],
  [[4, 5], 3, (r, n) => { const N = r.av(NAVN), M = r.av(NAVN.filter(x => x !== N)), l = [`${N} nyser i hånda.`, `${N} tar på dørhåndtaket.`, `${M} tar på dørhåndtaket.`, `${M} tar seg i munnen.`, `${M} blir forkjølet.`]; return RE("Hvordan gikk smitten? Legg i rekkefølge.", n === 4 ? l.slice(0, 4) : l, { t: "Viruset gikk fra hånd til dør til hånd til munn. Håndvask stopper viruset på veien.", f: bildet("u:beroring", 230) }, "Hvem hadde viruset først?"); }],
  [[4, 5], 2, r => { const N = r.av(NAVN), M = r.av(NAVN.filter(x => x !== N)); return V(r, `${N} er forkjølet og nyser i hånda. ${M} skal hilse. Hva stopper smitten best?`, "🧼 vaske hendene", ["🧦 ta på sokker", "🙈 lukke øynene", "🎵 synge høyt"], { t: `Når ${N} vasker hendene, forsvinner viruset. Da kan de hilse. De kan også vinke!`, f: bildet("u:vask", 230) }, "Hvor sitter viruset nå?"); }]
];
ferdighet({
  id: "nf1-sykdom", fag: "natur", trinn: 1, kap: "Kroppen og sansene", navn: "Smitte og håndvask", ikon: "🧼", om: "Hvorfor vi blir syke, og hva som stopper smitte.",
  forklar: () => [
    { t: "Alle blir syke av og til. Da er det godt med en varm dyne og en god klem.", f: rad(["🤒 syk", "🛌 hvile", "😀 frisk"]) },
    { t: "Vi kan bli syke av **virus** og **bakterier**. De er så små at vi ikke kan se dem.", f: F.bilde("forsvar", { navn: ["mikrober"] }) },
    { t: "Når noen nyser eller hoster, flyr det små dråper gjennom lufta. Da kan andre bli smittet.", f: bildet("u:draaper", 300) },
    { t: "Virus kan også sitte på hender og dørhåndtak.", f: bildet("u:beroring", 300) },
    { t: "Trykk på bildene. To viser hvordan smitte sprer seg. To viser hvordan vi stopper den.", f: F.bilde("smitte", { utforsk: BILD }) },
    { t: "Vask hendene med **vann og såpe**. Gni lenge, også mellom fingrene. Skyll og tørk.", f: bildet("u:vask", 300) },
    { t: "Vask før du spiser, etter at du har vært på do, og når du kommer inn.", f: rad(["🍽️ før mat", "🚽 etter do", "🏠 når du kommer inn"]) },
    { t: "**Prøv selv:** Ta litt mel på hendene og hils på noen hjemme. Se hvor melet havner! Vask det så av med såpe.", f: rad(["🌾 mel", "🤝 hils", "🔍 se", "🧼 vask"]) }
  ],
  oppgave: blanding(L, G, "Tenk på hvor virusene er, og hvordan de flytter seg.", .42)
});
}
/* ============================================================
   Jeg lurer på
   ============================================================ */
{
// [bilde, spørsmål uten spørreordet, spørreordet, svaret, en setning som ikke er et spørsmål]
const LURER = `
d:rev|får reven ungene sine?|Hvor|i et hi|Reven er rød.
d:ekorn|gjemmer ekornet?|Hva|nøtter og kongler|Ekornet har en stor hale.
d:hone|legger høna?|Hva|egg|Høna er brun.
d:pinnsvin|har pinnsvinet pigger?|Hvorfor|for å passe på seg selv|Pinnsvinet er lite.
d:frosk|bor frosken?|Hvor|i og ved vann|Frosken hopper langt.
d:edderkopp|mange bein har edderkoppen?|Hvor|åtte|Edderkoppen lager nett.
d:bie|henter bia i blomsten?|Hva|nektar|Bia summer.
d:bjorn|våkner bjørnen?|Når|om våren|Bjørnen er stor.
d:meitemark|bor meitemarken?|Hvor|nede i jorda|Meitemarken er lang.
d:hare|er haren hvit om vinteren?|Hvorfor|så den er vanskelig å se i snøen|Haren hopper fort.
d:flaggermus|sover flaggermusa?|Når|om dagen|Flaggermusa er liten.
d:maur|bærer mauren på?|Hva|barnåler til tua|Mauren er sterk.
p:lovetann|farge har løvetannen?|Hvilken|gul|Løvetannen er fin.
p:bjork/host|faller bladene av treet?|Når|om høsten|Treet er høyt.
d:ku|spiser kua?|Hva|gress|Kua sier mø.
d:laks|puster laksen under vann?|Hvordan|med gjeller|Laksen svømmer fort.`.trim().split("\n").map(l => l.split("|"));
const ORD = ["Hva", "Hvor", "Når", "Hvorfor"];
// Slik kan vi finne det ut
const METODE = [["Flyter korken?", "🧪 prøve", "Legg korken i vann. Da ser du det med en gang."], ["Hvor langt hopper {N}?", "📏 måle lengden", "Bruk et målebånd. Da får du vite akkurat hvor langt det er."], ["Hvor mange maur er det på steinen?", "🔢 telle", "Tell maurene én etter én."], ["Hva het dinosaurene?", "📖 lese i en bok", "Dinosaurene er borte. Vi må lese om dem i en bok."], ["Hvilken farge har snegla?", "👀 se nøye etter", "Se på snegla. Da finner du svaret selv."], ["Hvor tungt er eplet?", "⚖️ veie", "En vekt viser hvor tungt noe er."], ["Hva lekte bestemor med da hun var liten?", "👵 spørre", "Bestemor vet det best selv."], ["Smelter isen fortest inne eller ute?", "🧪 prøve", "Legg en isbit inne og en ute. Så ser du hva som skjer."], ["Hvor mange ruter er det i vinduet?", "🔢 telle", "Tell rutene."], ["Hvor varmt er det ute?", "🌡️ måle varmen", "Termometeret måler hvor varmt det er."]];
const alleM = [...new Set(METODE.map(x => x[1]))];
const UTST = { lupe: ["lupa", "se på små ting", "Lupa gjør at små ting ser store ut."], haav: ["håven", "fange smådyr i vannet", "Vi fanger dyrene forsiktig og slipper dem ut igjen."], kikkert: ["kikkerten", "se på noe langt borte", "Med kikkert ser vi fugler uten å skremme dem."], bok: ["boka vi skriver i", "skrive ned det vi finner", "Skriver og tegner vi, husker vi det etterpå."], balje: ["den hvite balja", "se på dyr fra vannet", "I en hvit balje er det lett å se dyrene."], term: ["termometeret", "måle hvor varmt det er", "Termometeret viser varme og kulde."] };
const DYR3 = [["d:skjaere", "skjærer", "skjære"], ["d:marihone", "marihøner", "marihøne"], ["d:snegle", "snegler", "snegle"], ["d:meitemark", "meitemarker", "meitemark"], ["d:maur", "maur", "maur"], ["d:ekorn", "ekorn", "ekorn"], ["d:kjottmeis", "kjøttmeiser", "kjøttmeis"], ["d:humle", "humler", "humle"]];
// Et enkelt diagram: like store bilder på rad for hvert slag
const tellebilde = l => { const h = 46; let ut = ""; l.forEach(([b, a], i) => { ut += `<rect x="2" y="${4 + i * (h + 8)}" width="352" height="${h + 4}" rx="10" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="1.5"/>`; const g = bildet(b, 100), v = /viewBox="([^"]+)"/.exec(g)[1], [, , vb, vh] = v.split(" ").map(Number), m = Math.min(50 / vb, (h - 4) / vh); for (let j = 0; j < a; j++) ut += g.replace(/^<svg[^>]*>/, `<svg x="${rd(10 + j * 57 + 25 - vb * m / 2)}" y="${rd(6 + i * (h + 8) + h / 2 - vh * m / 2)}" width="${rd(vb * m)}" height="${rd(vh * m)}" viewBox="${v}">`); }); return F.svg(356, 4 + l.length * (h + 8), ut, { maks: 420, alt: "Dyrene er tegnet på hver sin rad" }); };
const L = Q(`
1 # d:ekorn # {N} ser et ekorn og lurer på noe. Hva sier {N}? # Hvor bor ekornet? # Hopp! / Ekornet er søtt. / Ha det bra! # Et spørsmål er noe vi vil ha svar på. Det slutter med spørsmålstegn.
12 # u:lupe # Hva bruker vi en lupe til? # 🐜 å se på små ting # 👂 å høre bedre / 🌡️ å måle varme / 🐟 å fange fisk # Lupa gjør at små ting ser store ut.
12 # d:marihone # Du vil vite hvor mange prikker marihøna har. Hva gjør du? # 🔢 teller prikkene # 👂 lytter til den / ⚖️ veier den / 🙈 lukker øynene # Når vi vil vite hvor mange, må vi telle.
12 # 📏 # Hva kan vi finne ut med et målebånd? # ↔️ hvor langt noe er # 🌡️ hvor varmt noe er / 🍬 hvor søtt noe er / 🕐 hva klokka er # Målebåndet måler lengde.
2 # # Hva gjør en forsker? # 🔍 lurer på ting og undersøker # 🧠 vet alt fra før / 💬 gjetter og slutter der / 😴 sover hele dagen # Forskere vet ikke alt. De lurer, prøver og finner ut nye ting. Det kan du også gjøre.
23 # 💭 # Hva kan vi si når vi gjetter hva som skal skje? # «Jeg tror at …» # «Jeg vil ikke.» / «Jeg er sulten.» / «Takk for sist.» # Når vi gjetter, sier vi hva vi tror. Så prøver vi, og ser om det stemte.
23 # # {N} trodde at korken ville synke. Den fløt! Var forsøket mislykket? # 💡 Nei, {N} lærte noe nytt. # 👎 Ja, {N} gjettet feil. / 🔨 Ja, korken er ødelagt. / ⬇️ Nei, korken sank. # Det er helt greit å gjette feil. Det er derfor vi prøver!
23 # # Hvorfor er det lurt å tegne det vi ser? # 💭 Da husker vi det. # 🙈 Da slipper vi å se nøye. ~ Tvert imot: Når vi tegner, ser vi ekstra nøye. / 🐘 Da blir dyret større. / ✅ Da har vi alltid rett. # Tegningen hjelper oss å huske. Vi kan også vise den til andre.
3 # d:frosk # Hva kan du finne ut ved å se på en frosk? # 🎨 hvilken farge den har # 👩 hva mammaen heter / 💭 hva den drømmer om / 🎂 når den ble født # Farge, størrelse og bein kan vi se. Navn og drømmer kan vi ikke se.
3 # d:meitemark # Hvilket spørsmål om meitemarken kan du undersøke selv? # 💡 Går den mot lys eller mørke? # 🎵 Liker den musikk? / 📛 Hva heter den til etternavn? / 👑 Hvem er sjefen? # Legg marken i en eske som er mørk i den ene enden. Se hvor den går. Slipp den ut igjen etterpå.
3 # p:lovetann # {N} spør: Hvor mange løvetenner er det i skolegården? Hvordan finner {N} svaret? # 🔢 går ut og teller dem # 🐈 spør en katt / 📅 venter til neste år / 👃 lukter på døra # Dette kan vi telle selv. Da får vi vite det helt sikkert.
34 # # {N} har funnet ut noe spennende om maur. Hvordan kan {N} fortelle det til klassen? # 🖍️ vise en tegning + 🗣️ fortelle høyt # 🤫 holde det hemmelig # Når vi forteller hva vi fant ut, lærer alle noe.
4 # # {N} har to potter med frø og vil vite om frø trenger vann. Hva må {N} gjøre? # 💧 vanne bare den ene potta # 🚰 vanne begge like mye ~ Da ser vi ikke hva som skjer uten vann. / 🏜️ la begge stå tørre / ♨️ bruke varmt vann # Bare vannet er ulikt. Spirer frøet bare der det er vann, vet vi hvorfor.
4 # # To frø står i lik jord og får like mye vann. Det ene står i et skap, det andre i vinduet. Hva undersøker vi? # ☀️ om planten trenger lys # 💧 om planten trenger vann / 🟤 om jorda er god / 🌸 om potta er pen # Det eneste som er ulikt, er lyset.
4 # # {N} hopper 1 meter. Neste gang hopper {N} litt lenger. Hvorfor er det lurt å prøve flere ganger? # 📊 Da ser vi hva som er vanlig. # 📏 Da blir målebåndet kortere. / 👥 Da blir det alltid likt. / 😴 Da slipper vi å måle. # Én prøve kan være flaks. Prøver vi flere ganger, blir vi sikrere.
4 # d:snegle # {N} fant fem snegler etter regn og ingen snegler i sola. Hva kan {N} tro? # 🌧️ Snegler liker det vått. # ☀️ Snegler liker sol best. / 🚫 Snegler finnes ikke. / 😱 Snegler er redde for {N}. # Snegler tørker lett ut. Derfor er de mest ute når det er vått.
5 # d:skjaere # {N} teller fugler på to steder: ved maten på fuglebrettet og på en tom benk. Hvor er det trolig flest fugler? # 🍞 ved fuglebrettet # 🪑 på benken / ✌️ like mange begge steder / 🚫 ingen steder # Fugler er der det er mat. Men vi må telle for å være sikre.
5 # # {N} vil finne ut hvilken ball som spretter høyest. Hva må være likt? # 📏 hvor høyt vi slipper dem + ⬛ gulvet vi bruker # 🎨 fargen på ballene # Da er forsøket rettferdig. Fargen har ingenting å si for sprettet.
5 # # Barna fikk ulikt svar på samme spørsmål. Hva er lurt å gjøre? # 🔁 prøve en gang til sammen # 📢 høre på den som roper høyest / 🤐 slutte å spørre / 😠 si at alle juger # Får vi ulikt svar, prøver vi igjen og ser nøye etter.
5 # # {N} sier: «Alle fugler kan fly.» Så ser {N} en pingvin. Hva må {N} gjøre nå? # 💡 tenke på nytt # 🙈 late som ingenting / 🐟 si at pingvinen er en fisk / 🙏 be pingvinen fly # Når vi lærer noe nytt, får vi lov til å skifte mening. Det gjør forskere hele tiden.
`);
const G = [
  [[1, 2], 3, (r, n) => { const [b, s, o, , u] = r.av(LURER), l = LURER.filter(x => x[0] !== b); return V(r, "Hvilken setning er et **spørsmål**?", `${o} ${s}`, [u, ...r.trekk([...l.map(x => x[4]), "Se på det store treet der borte!", "Vi går en lang tur i skogen.", "Jeg liker å se på dyr.", "Nå er det vår igjen."], n)], { t: "Et spørsmål er noe vi vil ha svar på. Det slutter med spørsmålstegn.", f: bildet(b, 200) }, "Se etter spørsmålstegnet: ?", { fig: bildet(b, 200) }); }],
  [[2, 3, 4], 4, (r, n) => { const [b, s, o, sv] = r.av(LURER.filter(x => ORD.includes(x[2]) && !/^mange/.test(x[1]))); return V(r, `Svaret er: **${stor1(sv)}.** Hva var spørsmålet?`, `${o} ${s}`, r.trekk(ORD.filter(x => x !== o), 2).map(x => `${x} ${s}`), { t: `${o} ${s} ${stor1(sv)}. ${{ Hva: "«Hva» spør om en ting.", Hvor: "«Hvor» spør om et sted.", Når: "«Når» spør om tid.", Hvorfor: "«Hvorfor» spør om en grunn." }[o]}`, f: bildet(b, 200) }, "Er svaret en ting, et sted, en tid eller en grunn?", { fig: bildet(b, 200) }); }],
  [[1, 2, 3], 3, (r, n) => { const [sp, m, los] = r.av(METODE), N = r.av(NAVN), S = x => x.replace("{N}", N); return V(r, `«${S(sp)}» Hva må vi gjøre for å finne det ut?`, m, r.trekk(alleM.filter(x => x !== m && !(m === "📖 lese i en bok" && /spørre/.test(x)) && !(m === "👵 spørre" && /lese/.test(x)) && !(m.includes("måle") && /prøve/.test(x)) && !(m === "👀 se nøye etter" && /spørre|prøve/.test(x)) && !(m === "🧪 prøve" && /se nøye/.test(x)) && !(m === "🔢 telle" && /se nøye/.test(x))), n === 1 ? 2 : 3), los, "Kan du se det, telle det, måle det eller prøve det?"); }],
  [[1, 2, 3], 3, (r, n) => { const k = r.av(Object.keys(UTST)), [navn, jobb, los] = UTST[k]; return TR(n === 1 ? `Trykk på **${navn}**.` : `Hva kan vi bruke for å **${jobb}**? Trykk på det.`, "feltarbeid", k, { t: los, f: F.bilde("feltarbeid", { navn: [k] }) }, `Vi leter etter ${navn}.`, { blant: Object.keys(UTST) }); }],
  [[2, 3], 2, (r, n) => { const l = r.trekk(Object.keys(UTST), 3); return PA("Hva bruker vi tingene til?", l.map(k => [`u:${k} ${UTST[k][0]}`, UTST[k][1]]), { t: l.map(k => UTST[k][2]).join(" "), f: F.bilde("feltarbeid", { navn: l }) }, "Ta den du kjenner best først."); }],
  [[2, 3, 4, 5], 5, (r, n) => {
    const l = r.trekk(DYR3, n < 4 ? 2 : 3), tall0 = r.trekk([1, 2, 3, 4, 5, 6], l.length), rader = l.map((d, i) => [d[0], tall0[i], d[1], d[2]]), fig = tellebilde(rader), N = r.av(NAVN), best = rader.reduce((a, b) => b[1] > a[1] ? b : a), minst = rader.reduce((a, b) => b[1] < a[1] ? b : a), form = r.hel(0, n === 2 ? 1 : n === 5 ? 3 : 2), f0 = n === 5 ? Math.max(1, form) : form, tekst = `${N} så ${og(rader.map(x => `${x[1] > 1 ? tallord(x[1]) : x[3] === "ekorn" ? "ett" : "én"} ${x[1] === 1 ? x[3] : x[2]}`))}.`;
    if (f0 === 0) return V(r, `${N} har tegnet dyrene ${N} så. Hva så ${N} **flest** av?`, `${best[0]} ${best[2]}`, rader.filter(x => x !== best).map(x => `${x[0]} ${x[2]}`), { t: tekst, f: fig }, "Hvilken rad er lengst?", { fig });
    if (f0 === 1) return V(r, `${N} har tegnet dyrene ${N} så. Hva så ${N} **færrest** av?`, `${minst[0]} ${minst[2]}`, rader.filter(x => x !== minst).map(x => `${x[0]} ${x[2]}`), { t: tekst, f: fig }, "Hvilken rad er kortest?", { fig });
    if (f0 === 2) { const x = r.av(rader); return { type: "tall", sp: `Tegningen viser dyrene ${N} så. Hvor mange **${x[2]}** så ${N}?`, svar: x[1], fig, losning: { t: tekst, f: fig }, hint: "Finn riktig rad. Tell bildene i den." }; }
    return { type: "tall", sp: `Tegningen viser dyrene ${N} så. Hvor mange **flere** ${best[2]} enn ${minst[2]} så ${N}?`, svar: best[1] - minst[1], fig, losning: { t: `${tekst} ${best[1]} − ${minst[1]} = ${best[1] - minst[1]}.`, f: fig }, hint: "Tell begge radene. Hvor mye lenger er den lengste?" };
  }],
  [[3, 4, 5], 3, (r, n) => { const H = [["Jeg lurer på om isen smelter i sola.", "Jeg tror den smelter.", "Jeg legger isen i sola.", "Jeg ser at isen smelter.", "Jeg forteller det til de andre."], ["Jeg lurer på om steinen flyter.", "Jeg tror den synker.", "Jeg legger steinen i vann.", "Jeg ser at steinen synker.", "Jeg forteller det til de andre."], ["Jeg lurer på hvem som hopper lengst.", "Jeg tror det er {N}.", "Vi hopper og måler.", "Vi ser på tallene.", "Vi forteller hva vi fant ut."], ["Jeg lurer på om frøet spirer i vann.", "Jeg tror det spirer.", "Jeg legger frøet i våt bomull.", "Jeg ser at det kommer en rot.", "Jeg tegner og viser det fram."]], N = r.av(NAVN), h = r.av(H).map(x => x.replace("{N}", N)), l = n === 3 ? h.slice(0, 3) : n === 4 ? h.slice(0, 4) : h; return RE("Slik gjør vi et forsøk. Hva kommer først?", l, "Først lurer vi. Så gjetter vi. Så prøver vi, ser hva som skjer, og forteller om det.", "Et forsøk begynner med at noen lurer på noe."); }],
  [[4, 5], 3, (r, n) => { const S = [["Hvor mange bein har den?", 0], ["Hvor fort går den?", 0], ["Hvor lang er den?", 0], ["Hvilken farge har den?", 0], ["Hvor mange er det av dem her?", 0], ["Er den lei seg i dag?", 1], ["Hva drømmer den om?", 1], ["Hvem er dens beste venn?", 1], ["Hva het den for hundre år siden?", 1], ["Hva synes den om meg?", 1]], a = r.trekk(S.filter(x => !x[1]), n - 1).map(x => x[0]), b = r.trekk(S.filter(x => x[1]), 2).map(x => x[0]); return FL(r, `Du finner ${r.av(["en maur", "en liten bille", "en snegle", "en meitemark", "en edderkopp", "en larve"])}. Hvilke spørsmål kan du finne svar på ved å se, telle, måle eller prøve?`, a, b, "Noe kan vi se, telle, måle eller prøve. Hva et dyr drømmer om, kan vi ikke måle.", "Tenk: Hva ville du gjort for å finne svaret?"); }]
];
ferdighet({
  id: "nf1-undre", fag: "natur", trinn: 1, kap: "Ute i naturen", navn: "Jeg lurer på", ikon: "🔍", om: "Stille spørsmål, gjette, prøve og fortelle.",
  forklar: () => [
    { t: "Lurer du på ting? Da tenker du som en **forsker**! Forskere spør, prøver og finner ut. Trykk på tingene de bruker ute.", f: F.bilde("feltarbeid", { utforsk: Object.fromEntries(Object.entries(UTST).map(([k, x]) => [k, [x[0], x[2]]])) }) },
    { t: "Gode spørsmål begynner ofte med **hva**, **hvor**, **når** eller **hvorfor**.", f: rad(["🐿️ Hva?", "🏠 Hvor?", "🕐 Når?", "💭 Hvorfor?"]) },
    { t: "Se på vannet! Trykk på noe du lurer på, og hør hva det er.", f: F.bilde("tjern", { utforsk: { and: ["anda", "Anda stikker hodet under vann og finner mat."], frosk: ["frosken", "Frosken legger egg i vannet."], rumpetroll: ["rumpetrollet", "Det er en frosk som er liten. Snart får den bein."], orret: ["ørreten", "Ørreten er en fisk. Den spiser insekter."], oyenstikker: ["øyenstikkeren", "Den har fire vinger og flyr fort."], nokkerose: ["nøkkerosen", "Bladene flyter på vannet."], damsnegl: ["snegla", "Denne snegla bor i vannet."] } }) },
    { t: "Først **lurer** vi. Så **gjetter** vi: «Jeg tror …» Det er lov å gjette feil!", f: rad(["🤔 lure", "→", "💭 gjette"]) },
    { t: "Så **undersøker** vi. Vi kan se nøye, telle, måle eller prøve.", f: rad(["🔍 se", "🔢 telle", "📏 måle", "🧪 prøve"]) },
    { t: "Vi kan tegne det vi finner. Her er det tegnet tre marihøner og én snegle. Hva var det flest av?", f: tellebilde([["d:marihone", 3], ["d:snegle", 1]]) },
    { t: "Til slutt **forteller** vi det til andre. Da lærer alle noe nytt.", f: rad(["🖍️ tegne", "🗣️ fortelle"]) },
    { t: "**Prøv selv:** Finn en liten rute på bakken, så stor som et ark. Se nøye. Hvor mange ulike ting finner du? Tegn dem!", f: rad(["d:maur", "p:gress", "d:meitemark", "✏️"]) }
  ],
  oppgave: blanding(L, G, "Hva ville du gjort for å finne det ut?", .4)
});
}
/* ============================================================
   Dyr og planter ute
   ============================================================ */
{
const DYR = {   // nivået de er med fra
  1: ["rev", "elg", "hare", "ekorn", "pinnsvin", "bjorn", "ku", "sau", "hest", "gris", "maur", "edderkopp", "marihone", "sommerfugl", "frosk", "snegle", "bie", "mus"],
  2: ["ulv", "rein", "gaupe", "sel", "skjaere", "kraake", "maake", "svane", "hone", "geit", "meitemark", "hoggorm", "krabbe", "humle", "torsk", "laks", "sjostjerne"],
  3: ["grevling", "bever", "oter", "flaggermus", "kjottmeis", "blameis", "dompap", "stokkand", "kongeorn", "hubro", "oyenstikker", "gresshoppe", "firfisle", "salamander", "manet", "gjedde", "rype"]
};
const LIK = [["maur", "edderkopp"], ["bie", "humle", "veps"], ["skjaere", "kraake"], ["torsk", "laks", "gjedde", "orret"], ["kjottmeis", "blameis"], ["elg", "rein", "hjort"], ["ulv", "rev"], ["bever", "oter", "sel"], ["hubro", "kongeorn"], ["mus", "lemen"]];
const lik = (a, b) => LIK.some(l => l.includes(a) && l.includes(b)), navnD = k => `${F.dyrinfo[k].art} ${F.dyrinfo[k].navn}`, best = { rev: "reven", elg: "elgen", hare: "haren", ekorn: "ekornet", pinnsvin: "pinnsvinet", bjorn: "bjørnen", ku: "kua", sau: "sauen", hest: "hesten", gris: "grisen", maur: "mauren", edderkopp: "edderkoppen", marihone: "marihøna", sommerfugl: "sommerfuglen", frosk: "frosken", snegle: "snegla", bie: "bia", mus: "musa", ulv: "ulven", rein: "reinen", gaupe: "gaupa", sel: "selen", skjaere: "skjæra", kraake: "kråka", maake: "måka", svane: "svana", hone: "høna", geit: "geita", meitemark: "meitemarken", hoggorm: "hoggormen", krabbe: "krabben", humle: "humla", torsk: "torsken", laks: "laksen", sjostjerne: "sjøstjerna", grevling: "grevlingen", bever: "beveren", oter: "oteren", flaggermus: "flaggermusa", kjottmeis: "kjøttmeisa", blameis: "blåmeisa", dompap: "dompapen", stokkand: "stokkanda", kongeorn: "kongeørna", hubro: "hubroen", oyenstikker: "øyenstikkeren", gresshoppe: "gresshoppa", firfisle: "firfisla", salamander: "salamanderen", manet: "maneten", gjedde: "gjedda", rype: "rypa", sild: "silda", lemen: "lemenet", fjellrev: "fjellreven", jerv: "jerven" };
const FAKTA = { rev: "Reven har busket hale og rød pels.", elg: "Elgen er skogens største dyr i Norge.", hare: "Haren har lange ører og hopper fort.", ekorn: "Ekornet har en stor, busket hale og klatrer i trær.", pinnsvin: "Pinnsvinet har pigger på ryggen.", bjorn: "Bjørnen sover i hi om vinteren.", ku: "Kua spiser gress og gir oss melk.", sau: "Sauen har tykk ull.", hest: "Hesten har hover og lang man.", gris: "Grisen har tryne og krøll på halen.", maur: "Mauren har seks bein og bor i en tue.", edderkopp: "Edderkoppen har åtte bein.", marihone: "Marihøna har ofte prikker på ryggen.", sommerfugl: "Sommerfuglen har fire vinger.", frosk: "Frosken har lange bakbein og hopper.", snegle: "Snegla kryper sakte på én fot.", bie: "Bia henter nektar i blomster.", mus: "Musa har lang hale og store ører." };
// Planter: [navn, kjennetegn]
const PLANTE = { bjork: ["bjørk", "Bjørka har hvit stamme."], gran: ["gran", "Grana er grønn hele året og har korte nåler."], furu: ["furu", "Furua har lange nåler og rødbrun stamme."], lovetann: ["løvetann", "Løvetannen er gul og blir til en hvit ball av frø."], hvitveis: ["hvitveis", "Hvitveisen er hvit og kommer om våren."], blaveis: ["blåveis", "Blåveisen er blå og kommer tidlig om våren."], prestekrage: ["prestekrage", "Prestekragen er hvit rundt og gul i midten."], blaklokke: ["blåklokke", "Blåklokka er blå og ser ut som ei klokke."], klover: ["rødkløver", "Rødkløveren er rund og rosa."], blabaer: ["blåbær", "Blåbær er blå og vokser på lyng i skogen."], tyttebaer: ["tyttebær", "Tyttebær er røde og litt sure."], bringebaer: ["bringebær", "Bringebær er røde og myke og vokser på høye busker."], brennesle: ["brennesle", "Brennesla svir hvis du tar på den."], fluesopp: ["rød fluesopp", "Den røde fluesoppen har hvite prikker og er giftig."], bregne: ["bregne", "Bregnen har store, takkete blader og ingen blomster."] };
const LETTP = ["bjork", "gran", "lovetann", "hvitveis", "blabaer", "fluesopp", "blaklokke", "prestekrage"], likP = (a, b) => [["gran", "furu"], ["blabaer", "tyttebaer", "bringebaer"], ["blaveis", "blaklokke"]].some(l => l.includes(a) && l.includes(b));
// Hvor de bor. Et sted til hvert dyr, og bare dyr som tydelig hører til der.
const BOR = { skogen: ["d:ekorn", "d:elg", "d:gaupe", "d:grevling", "d:bjorn"], havet: ["d:torsk", "d:krabbe", "d:sjostjerne", "d:sel", "d:sild"], "gården": ["d:ku", "d:sau", "d:gris", "d:hone", "d:hest"], fjellet: ["d:lemen", "d:fjellrev", "d:rype", "d:jerv"] };
const FUGL = ["d:skjaere", "d:kraake", "d:svane", "d:hone", "d:maake", "d:dompap", "d:kjottmeis", "d:stokkand"], PELS = ["d:rev", "d:hare", "d:ekorn", "d:bjorn", "d:mus", "d:katt", "d:elg", "d:gaupe"], INSEKT = ["d:maur", "d:bie", "d:marihone", "d:flue", "d:sommerfugl", "d:humle", "d:gresshoppe"], FISK = ["d:torsk", "d:laks", "d:gjedde", "d:abbor", "d:sild"];
const med = t => `${t} ${F.dyrinfo[t.slice(2)].navn}`;
const SC = {   // det vi kan be barnet trykke på i de store bildene
  skog: { gran: "grana", furu: "furua", bjork: "bjørka", flaggspett: "flaggspetten", elg: "elgen", ekorn: "ekornet", maurtue: "maurtua", rev: "reven", blabaer: "blåbærene", fluesopp: "den røde fluesoppen", bregne: "bregnen" },
  tjern: { and: "anda", frosk: "frosken", nokkerose: "nøkkerosen", oyenstikker: "øyenstikkeren", rumpetroll: "rumpetrollet", orret: "ørreten", damsnegl: "snegla" },
  eng: { sommerfugl: "sommerfuglen", humle: "humla", prestekrage: "prestekragen", blaklokke: "blåklokka", edderkopp: "edderkoppen", marihone: "marihøna", mus: "musa", gresshoppe: "gresshoppa" },
  fjaere: { krabbe: "krabben", sjostjerne: "sjøstjerna", blaaskjell: "blåskjellene", tjeld: "fuglen", kraakebolle: "kråkebollen" },
  fjell: { orn: "ørna", rein: "reinen", rype: "rypa", lemen: "lemenet", fjellrev: "fjellreven" }
};
const LETTS = { skog: ["elg", "ekorn", "rev", "gran", "bjork", "fluesopp", "maurtue"], eng: ["sommerfugl", "humle", "edderkopp", "marihone", "mus"], fjaere: ["krabbe", "sjostjerne", "tjeld"], tjern: ["and", "frosk", "orret"] };
const GAATE = [["skog", "flaggspett", "Jeg hakker hull i trær med nebbet."], ["skog", "ekorn", "Jeg har busket hale og samler nøtter."], ["skog", "maurtue", "Her bor tusenvis av maur."], ["skog", "bjork", "Jeg er et tre med hvit stamme."], ["skog", "fluesopp", "Jeg er rød med hvite prikker. Ikke spis meg!"], ["skog", "elg", "Jeg er størst i skogen."], ["tjern", "rumpetroll", "Jeg har hale nå. Snart blir jeg en frosk."], ["tjern", "nokkerose", "Bladene mine flyter på vannet."], ["tjern", "oyenstikker", "Jeg har fire vinger og jakter over vannet."], ["eng", "edderkopp", "Jeg har åtte bein og fanger insekter i nett."], ["eng", "humle", "Jeg er lodden, summer og liker blomster."], ["eng", "marihone", "Jeg er en liten bille som spiser bladlus."], ["fjaere", "krabbe", "Jeg går på bunnen og kan klype med klørne."], ["fjaere", "sjostjerne", "Jeg har fem armer, men er ingen stjerne på himmelen."], ["fjell", "rein", "Jeg har gevir og graver etter lav under snøen."], ["fjell", "orn", "Jeg er en stor rovfugl og flyr høyt over fjellet."]];
const TREDEL = { stamme: ["stammen", "Stammen holder treet oppe."], rot: ["røttene", "Røttene er nede i jorda. De holder treet fast og drikker vann."], krone: ["krona", "Krona er alle greinene og bladene øverst."], grein: ["en grein", "Greinene holder bladene opp i lyset."] };
const PLDEL = { blomst: ["blomsten", "I blomsten blir frøene laget."], stengel: ["stengelen", "Stengelen holder planten oppe."], blad: ["et blad", "Bladene fanger lyset fra sola."], hovedrot: ["rota", "Rota er nede i jorda. Den drikker vann og holder planten fast."] };
const L = Q(`
1 # d:maur # Hvor bor mauren? # 🟤 i en tue # 🌳 i et reir i treet / 🚗 i en garasje / 🌊 i havet # Skogsmauren bygger tue av barnåler. Tusenvis av maur bor sammen.
1 # p:gran # Hva har grana i stedet for vanlige blader? # nåler # fjær / hår / skjell # Grana har små, spisse nåler. De sitter på hele vinteren.
12 # p:fluesopp # Hva er riktig om denne soppen? # ⚠️ Den er giftig. # 🍕 Den er god på pizza. / 🍓 Den er et bær. / 🧸 Den er en leke. # Rød fluesopp er giftig. Du kan se på den, men ikke spise den.
12 # p:lovetann # Hvilken farge har løvetannen når den blomstrer? # 🟡 gul # 🔵 blå / ⚫ svart / 🟢 grønn # Først er løvetannen gul. Så blir den til en hvit ball med frø.
12 # d:edderkopp # Hvor mange bein har edderkoppen? # åtte # to / fire / tjue # Edderkoppen har åtte bein. Den er ikke et insekt, for insekter har seks. # Tell beina på tegningen.
12 # d:marihone # Hvor mange bein har marihøna? # seks # to / fire / åtte # Alle insekter har seks bein.
2 # # Du finner et reir med egg i. Hva gjør du? # 👀 ser og går stille videre # 🎒 tar med eggene hjem / 🌳 flytter reiret ~ Da finner ikke fuglemor det igjen. / ✋ klapper på eggene # Fuglemor kan bli redd og fly fra eggene. Vi ser, men rører ikke.
2 # # Du finner bær du ikke kjenner. Hva er lurt? # 👩 spørre en voksen før du smaker # 😋 smake på ett / 🎒 gi det til en venn / 👃 spise det som lukter godt # Noen bær er giftige. Spis bare det en voksen er helt sikker på.
2 # !p:bjork # Hva trenger en plante for å vokse? # ☀️ vann og lys # 🥤 brus og godteri / 🌑 mørke og kulde / 👟 sko og lue # Planter trenger vann, lys og luft. Fra jorda får de også næring.
23 # p:brennesle # Hva skjer hvis du tar på denne planten? # 🔥 Det svir på huden. # 🟢 Hånda blir grønn. / 💪 Du blir sterk. / 🎵 Den synger. # Brennesla har små hår som svir. Det gjør vondt en stund, men går over.
3 # d:pinnsvin # Hvorfor har pinnsvinet pigger? # 🛡️ for å passe på seg selv # ☂️ for å holde seg tørr / 🕳️ for å grave / 👂 for å høre bedre # Når noe er farlig, ruller pinnsvinet seg sammen som en ball med pigger.
3 # d:ekorn # Hva hjelper den store halen ekornet med? # 🤸 å holde balansen # 👂 å høre / 😋 å spise / 🕳️ å grave hull # Når ekornet hopper fra tre til tre, holder halen balansen. Den varmer også.
3 # d:stokkand # Hvorfor kan anda svømme så godt? # 🦶 Den har hud mellom tærne. # 🚫 Den har ingen bein. / 👢 Den har støvler på. / 🧴 Den er av plast. # Huden mellom tærne virker som en åre. Det heter svømmeføtter.
3 # d:laks # Hvordan kan fisken puste under vann? # 🐟 med gjeller # 🥤 med et rør / 💨 med lunger som oss / 😮 den puster ikke # Gjellene tar oksygen ut av vannet.
3 # b:tre # Hva gjør røttene til treet? # 💧 drikker vann og holder treet fast # 🍃 lager bladene / 🪰 fanger insekter / 🧣 holder treet varmt # Røttene går dypt og bredt ned i jorda. Uten dem ville treet falt.
3 # d:bie # Hvorfor er det bra at bia besøker blomstene? # 🌱 Da kan blomstene lage frø. # 🥶 Da blir blomstene kalde. / 🚫 Da forsvinner blomstene. / 🌵 Da får blomstene pigger. # Bia tar med seg pollen fra blomst til blomst. Da kan det bli frø og bær.
34 # d:hare # Haren blir hvit om vinteren. Hvorfor er det lurt? # ❄️ Da er den vanskelig å se. # 🔥 Da blir den varm som sola. / ⬆️ Da hopper den høyere. / d:rev Da liker reven den bedre. # Når haren er hvit som snøen, ser ikke reven den så lett.
34 # d:meitemark # Hva gjør meitemarken som er bra for jorda? # 🌱 lager god jord # 🌸 spiser blomstene / 💧 drikker alt vannet / 🪨 gjør jorda hard # Meitemarken spiser gamle blader og lager luftige ganger. Da vokser plantene bedre.
4 # d:bever # Beveren har lange, sterke fortenner. Hva bruker den dem til? # 🌳 å gnage ned trær # 🐟 å fange fisk / 🎵 å synge / 🧗 å klatre # Beveren feller trær og bygger demning og hytte av greinene.
4 # d:hubro # Ugla jakter om natta. Hva trenger den mest da? # 👀 store øyne og gode ører # 🎨 sterke farger / 🦶 store svømmeføtter / 〰️ en lang hale # Med store øyne og veldig god hørsel finner ugla musa i mørket.
4 # p:lovetann # Frøene til løvetannen har små fallskjermer. Hva er det bra for? # 💨 Vinden tar dem med langt av sted. # ⬇️ Da faller de rett ned. / 🐦 Da slipper de fuglene. / 🏊 Da kan de svømme. # Når frøene lander på nye steder, kan det vokse nye planter der. # Hva skjer når du blåser på den?
4 # d:marihone # Hvorfor liker bonden marihøna? # 🐛 Den spiser bladlus. # 🥛 Den gir melk. / 🐑 Den passer sauene. / 🚿 Den vanner åkeren. # Bladlus suger saft av plantene. Marihøna spiser mange bladlus hver dag.
4 # # {N} har fanget en bille i et glass for å se på den. Hva gjør {N} etterpå? # 🌿 slipper den ut der den ble funnet # 🏠 tar den med hjem / 🚰 slipper den i vasken / 📅 venter til i morgen # Billen bor der du fant den. Der har den mat og et hjem.
5 # # Et gammelt tre har falt i skogen. Hva skjer med det? # 🍄 Sopp og smådyr gjør det til jord. # 🌳 Det vokser fast igjen. / 🪨 Det blir til stein. / 🚫 Det blir aldri borte. # Døde trær er hjem og mat for mange. Det tar mange år før treet er blitt til jord.
5 # d:skjaere # {N} ser at skjæra bærer på kvister om våren. Hva gjør den nok? # 🏠 bygger reir # 🔥 lager bål / 🚜 samler ved til bonden / ⚔️ lager sverd # Skjæra bygger et stort reir med tak av kvister.
5 # d:frosk # Hvis tjernet tørker ut, hva skjer med froskene? # 🥚 De mister stedet for eggene. # 😀 De får det bedre. / 🐟 De blir til fisk. / 🌳 De legger egg i trærne. # Frosken legger egg i vann. Uten vann blir det ingen nye frosker.
5 # # {N} fant to planter. Den ene vokser i lys, den andre i dyp skygge. Den i skyggen har store blader. Hvorfor? # ☀️ for å fange mer lys # 🏋️ for å bli tyngre / 😱 for å skremme dyr / 💧 for å bli våt # Der det er lite lys, er det bra med store blader som fanger det som finnes.
5 # d:maur # Reven, ekornet og mauren bor i samme skog. Hva trenger alle tre? # 🏠 mat, vann og et sted å bo # ❄️ snø hele året / 🕳️ et hi i jorda ~ Ekornet bor i trær, og mauren bor i tue. / 🍓 mange bærbusker # Alle dyr trenger mat, vann og et trygt sted.
`);
const G = [
  [[1, 2, 3], 5, (r, n) => { const k = r.av(n === 1 ? DYR[1] : n === 2 ? [...DYR[1], ...DYR[2], ...DYR[2]] : [...DYR[2], ...DYR[3], ...DYR[3]]), pool = (n === 1 ? DYR[1] : [...DYR[1], ...DYR[2], ...(n > 2 ? DYR[3] : [])]).filter(x => x !== k && !(n < 3 && lik(x, k))); return V(r, "Hvem er dette?", navnD(k), r.trekk(pool, n === 1 ? 2 : 3).map(navnD), { t: `Det er ${navnD(k)}. ${FAKTA[k] || ""}`.trim(), f: F.dyr(k, { b: 220 }) }, "Se på kroppen, beina og fargen.", { fig: F.dyr(k, { b: 240 }) }); }],
  [[1, 2], 4, (r, n) => { const P = n === 1 ? DYR[1] : [...DYR[1], ...DYR[2]], k = r.av(P); return V(r, `Finn **${best[k]}**.`, { f: F.dyr(k, { b: 150 }) }, r.trekk(P.filter(x => x !== k && !lik(x, k)), 3).map(x => ({ f: F.dyr(x, { b: 150 }) })), { t: `Her er ${best[k]}. ${FAKTA[k] || ""}`.trim(), f: F.dyr(k, { b: 200 }) }, "Se nøye på alle bildene.", { stille: true }); }],
  [[1, 2, 3], 4, (r, n) => { const b = r.av(Object.keys(n === 1 ? LETTS : SC)), k = r.av(n === 1 ? LETTS[b] : Object.keys(SC[b])); return TR(`Trykk på **${SC[b][k]}**.`, b, k, { t: `Her er ${SC[b][k]}.`, f: F.bilde(b, { navn: [k] }) }, "Let både oppe, nede og på sidene."); }],
  [[3, 4, 5], 4, r => { const [b, k, t] = r.av(GAATE); return TR(`Hvem er jeg? «${t}» Trykk på svaret.`, b, k, { t: `Det er ${SC[b][k]}.`, f: F.bilde(b, { navn: [k] }) }, "Se på bildet og tenk på gåten én gang til."); }],
  [[1, 2, 3], 3, (r, n) => { const P = n === 1 ? LETTP : Object.keys(PLANTE), k = r.av(P), [navn, los] = PLANTE[k]; return n === 1 || r.sjanse(.4) ? V(r, `Finn **${navn}**.`, { f: BI.p(k, 150) }, r.trekk(P.filter(x => x !== k && !likP(x, k)), 3).map(x => ({ f: BI.p(x, 150) })), { t: los, f: BI.p(k, 180) }, los.replace(/ og er giftig/, ""), { stille: true }) : V(r, "Hva heter dette?", navn, r.trekk(P.filter(x => x !== k && !likP(x, k)), 3).map(x => PLANTE[x][0]), { t: los, f: BI.p(k, 180) }, "Se på fargen og formen.", { fig: BI.p(k, 190) }); }],
  [[1, 2, 3], 2, (r, n) => { const tre = r.sjanse(.5), D = tre ? TREDEL : PLDEL, k = r.av(Object.keys(D)), b = tre ? "tre" : "planten"; return TR(n === 3 ? { stamme: "Trykk på det som holder treet oppe.", rot: "Trykk på det som drikker vann fra jorda.", krone: "Trykk på krona, der alle bladene er.", grein: "Trykk på en grein.", blomst: "Trykk på delen som lager frø.", stengel: "Trykk på det som holder blomsten oppe.", blad: "Trykk på en del som fanger lyset fra sola.", hovedrot: "Trykk på det som drikker vann fra jorda." }[k] : `Trykk på **${D[k][0]}**.`, b, k, { t: D[k][1], f: F.bilde(b, { navn: [k] }) }, "Begynn nede i jorda og se oppover.", { blant: tre ? ["stamme", "rot", "krone", "grein"] : ["blomst", "stengel", "blad", "hovedrot"] }); }],
  [[1, 2, 3, 4], 3, (r, n) => { const K = r.av(n < 3 ? [[["Har fjær", "Har pels"], FUGL, PELS, "Fugler har fjær. Dyr som reven og katten har pels."], [["Dyr", "Planter"], [...FUGL, ...PELS], ["p:lovetann", "p:bjork", "p:blaklokke", "p:hvitveis", "p:gran"], "Dyr kan flytte seg og må spise. Planter står fast og bruker lyset fra sola."]] : [[["Fugl", "Insekt"], FUGL, INSEKT, "Fugler har fjær og to bein. Insekter har seks bein."], [["Fisk", "Pattedyr"], FISK, PELS, "Fisker har skjell og gjeller. Pattedyr har pels og gir ungene melk."], [["To bein", "Seks bein"], FUGL, INSEKT, "Fugler har to bein. Insekter har seks."]]); const v = x => x.startsWith("p:") ? `${x} ${PLANTE[x.slice(2)][0]}` : med(x); return TO(r, "Hvem hører sammen? Legg i riktig kurv.", K[0], K[1].map(v), K[2].map(v), n < 3 ? 4 : 5, K[3], "Se på kroppen til hver av dem."); }],
  [[2, 3, 4], 3, (r, n) => { const s = r.trekk(["skogen", "havet", "gården", "fjellet"], 2); return TO(r, "Hvor bor de? Legg i riktig kurv.", s.map(stor1), BOR[s[0]].map(med), BOR[s[1]].map(med), n + 2, (a, b) => `${stor1(og([...a].map(x => best[x.split(" ")[0].slice(2)])))} hører til ${s[0] === "gården" || s[0] === "fjellet" ? "på" : "i"} ${s[0]}. De andre hører til ${s[1] === "gården" || s[1] === "fjellet" ? "på" : "i"} ${s[1]}.`, "Hvor finner dyret mat?"); }],
  [[4, 5], 3, (r, n) => { const K = [[["p:blabaer blåbær", "d:mus mus", "d:rev rev"], "Musa spiser blåbær. Reven spiser musa.", "alle blåbærene", "Musa"], [["p:gress gress", "d:hare hare", "d:gaupe gaupe"], "Haren spiser gress. Gaupa tar haren.", "alle harene", "Gaupa"], [["p:lovetann løvetann", "d:snegle snegle", "d:pinnsvin pinnsvin"], "Snegla spiser løvetannen. Pinnsvinet spiser snegla.", "alle sneglene", "Pinnsvinet"], [["d:mygg mygg", "d:frosk frosk", "d:hoggorm hoggorm"], "Frosken spiser myggen. Hoggormen tar frosken.", "all myggen", "Frosken"], [["p:gress gress", "d:lemen lemen", "d:fjellrev fjellrev"], "Lemenet spiser gress. Fjellreven spiser lemenet.", "alle lemenene", "Fjellreven"]], [l, los, borte, hvem] = r.av(K), fig = anim => rad([l[0], "→", l[1], "→", l[2]], { s: 17, anim }); return n === 4 || r.sjanse(.5) ? RE("Hvem spiser hvem? Begynn med den som blir spist først.", l, { t: los, f: fig(true) }, "Hvem er nederst og spiser ingen av de andre?") : V(r, `Tenk deg at ${borte} blir borte. Hva skjer med **${hvem.toLowerCase()}**?`, `${hvem} får mindre mat.`, [`${hvem} får mer mat.`, `${hvem} merker ingenting.`], { t: `${los} Blir maten borte, må ${hvem.toLowerCase()} lete etter noe annet.`, f: fig(true) }, `Hva spiser ${hvem.toLowerCase()}?`, { fig: fig(false) }); }],
  [[3, 4, 5], 3, (r, n) => { const T = [["d:pinnsvin", "pigger", "beskytter seg"], ["d:stokkand", "svømmeføtter", "svømmer"], ["d:bever", "sterke fortenner", "feller trær"], ["d:hare", "store ører", "hører fienden"], ["d:flaggermus", "vinger", "flyr"], ["d:grevling", "lange klør", "graver hi"], ["d:sel", "tykt fettlag", "holder varmen i vannet"], ["d:frosk", "lange bakbein", "hopper"]], l = r.trekk(T, n === 3 ? 3 : 4); return PA("Hva bruker dyrene det til?", l.map(x => [`${x[0]} ${x[1]}`, x[2]]), l.map(x => `${stor1(best[x[0].slice(2)])} har ${x[1]} og ${x[2]}.`).join(" "), "Tenk på hva du ville brukt det til."); }],
  [[4, 5], 3, (r, n) => { const T = [["u:spettnebb", "hakker i tre", "Nebbet er rett og hardt som en meisel. Det hakker fram larver."], ["u:ornenebb", "river kjøtt", "Nebbet er krumt og skarpt. Det river kjøtt i biter."], ["u:andenebb", "siler mat fra vannet", "Nebbet er bredt og flatt. Det siler småplanter og smådyr fra vannet."], ["u:hegrenebb", "griper fisk", "Nebbet er langt og spisst. Det griper fisken fort."], ["u:dompapnebb", "knuser frø", "Nebbet er kort og tykt. Det knuser harde frø."]], x = r.av(T); return r.sjanse(.5) ? V(r, "Se på nebbet. Hva er det laget for?", x[1], r.trekk(T.filter(y => y !== x), 2 + (n > 4)).map(y => y[1]), { t: x[2], f: bildet(x[0], 230) }, "Er nebbet langt, kort, flatt eller krumt?", { fig: bildet(x[0], 230) }) : PA("Hva er nebbene laget for?", r.trekk(T, 3).map(y => [y[0], y[1]]), { t: "Nebbet passer til maten fuglen spiser.", f: F.bilde("nebb") }, "Se på formen: spisst, krumt, flatt eller tykt?"); }]
];
ferdighet({
  id: "nf1-naeromraadet", fag: "natur", trinn: 1, kap: "Ute i naturen", navn: "Dyr og planter ute", ikon: "🌳", om: "Hvem bor i skogen, på enga og i vannet?",
  forklar: () => [
    { t: "Rett utenfor døra bor det mange dyr og planter. Se på skogen! Trykk og bli kjent med dem.", f: F.bilde("skog", { utforsk: { gran: ["grana", "Grana har korte nåler. Den er grønn hele året."], furu: ["furua", "Furua har lange nåler og rødbrun stamme."], bjork: ["bjørka", "Bjørka har hvit stamme. Bladene faller av om høsten."], flaggspett: ["flaggspetten", "Den hakker hull i trær og finner larver."], elg: ["elgen", "Elgen er størst i skogen."], ekorn: ["ekornet", "Ekornet samler nøtter og kongler."], maurtue: ["maurtua", "Her bor tusenvis av maur."], rev: ["reven", "Reven har busket hale. Den spiser mus og bær."], blabaer: ["blåbærene", "De er søte og modne om sommeren."], fluesopp: ["den røde fluesoppen", "Den er giftig. Bare se på den!"], bregne: ["bregnen", "Den har store, takkete blader."] } }) },
    { t: "En plante har **rot**, **stengel** og **blader**. Mange har også **blomst**.", f: F.bilde("planten", { navn: ["hovedrot", "stengel", "blad", "blomst"] }) },
    { t: "Et tre er en stor plante. Det har **røtter**, **stamme** og **krone**.", f: F.bilde("tre", { navn: ["rot", "stamme", "krone"] }) },
    { t: "Fugler har **fjær**. Pattedyr har **pels**. Insekter har **seks bein**.", f: rad(["d:skjaere fjær", "d:rev pels", "d:maur seks bein"]) },
    { t: "Dyrene passer til stedet der de bor. Anda har svømmeføtter. Pinnsvinet har pigger. Beveren har sterke tenner.", f: rad(["d:stokkand svømmer", "d:pinnsvin pigger", "d:bever gnager"]) },
    { t: "Dyr og planter trenger hverandre. Musa spiser bær. Reven spiser mus.", f: rad(["p:blabaer bær", "→", "d:mus mus", "→", "d:rev rev"]) },
    { t: "Vær snill mot naturen. Se på dyrene, og la dem være i fred. Noen planter er giftige. Spør en voksen før du smaker på noe.", f: rad(["p:fluesopp giftig", "p:konvall giftig"]) },
    { t: "**Prøv selv:** Gå ut og finn tre ulike blader. Legg dem under et ark og fargelegg oppå. Da ser du bladet på arket!", f: rad(["p:bjork/blad bjørk", "p:lonn/blad lønn", "p:rogn/blad rogn"]) }
  ],
  oppgave: blanding(L, G, "Tenk på hva du har sett ute.", .32),
  rask: (r, n) => { const P = n < 3 ? DYR[1] : [...DYR[1], ...DYR[2]], k = r.av(P); return { q: { f: F.dyr(k, { b: 170 }) }, svar: navnD(k), feil: r.trekk(P.filter(x => x !== k && !lik(x, k)), 3).map(navnD) }; }
});
}
/* ============================================================
   Spor etter dyr
   ============================================================ */
{
const SPOR = {   // [dyret, bestemt form, kjennetegn, hvorfor det er dette dyret]
  hare: ["d:hare hare", "haren", "To store føtter foran og to små bak.", "Haren hopper. Da lander de store bakføttene foran."],
  rev: ["d:rev rev", "reven", "Små poter med klør, nesten på en rett linje.", "Reven setter føttene pent etter hverandre. Vi ser klørne."],
  elg: ["d:elg elg", "elgen", "To store klauver i hvert spor.", "Elgen har klauver, ikke poter. Sporet er stort og dypt."],
  ekorn: ["d:ekorn ekorn", "ekornet", "Fire små føtter samlet i en klynge.", "Ekornet hopper. Sporene går ofte fra tre til tre."],
  gaupe: ["d:gaupe gaupe", "gaupa", "Store, runde poter uten klør.", "Gaupa er en katt. Den trekker inn klørne når den går."],
  rype: ["d:rype rype", "rypa", "Tre tær som peker fram.", "Rypa er en fugl. Fugler har ofte tre tær foran."]
};
const ALLE = Object.keys(SPOR), ulikt = { hare: ["elg", "rype", "gaupe"], rev: ["elg", "rype", "hare"], elg: ["hare", "rype", "rev", "ekorn"], ekorn: ["elg", "rype"], gaupe: ["elg", "rype", "hare"], rype: ["elg", "hare", "rev", "gaupe"] };
const TEGN = [   // [bilde, det vi finner, hvem, gale, forklaring]
  ["🌲", "et rundt hull i en trestamme", "u:spettnebb en hakkespett", ["d:elg en elg", "d:frosk en frosk", "d:sau en sau"], "Hakkespetten hakker med nebbet. Noen hull er til reir, og noen er for å finne larver."],
  ["🌲", "en stor haug av barnåler med masse kryp på", "d:maur maur", ["d:hare en hare", "d:maake ei måke", "d:frosk en frosk"], "Skogsmauren bygger tue av barnåler."],
  ["g:kongle", "en kongle som er gnagd nesten helt ren", "d:ekorn et ekorn", ["d:frosk en frosk", "d:elg en elg", "d:edderkopp en edderkopp"], "Ekornet biter av skjellene på kongla for å få tak i frøene."],
  ["🕸️", "et nett mellom to greiner", "d:edderkopp en edderkopp", ["d:maur en maur", "d:mus ei mus", "d:snegle en snegle"], "Edderkoppen spinner nettet for å fange insekter."],
  ["🌳", "et tre som er gnagd over nær vannet", "d:bever en bever", ["d:rev en rev", "d:hare en hare", "d:sau en sau"], "Beveren feller trær med de sterke fortennene."],
  ["💧", "en blank stripe av slim på steinen", "d:snegle en snegle", ["d:maur en maur", "d:kjottmeis ei kjøttmeis", "d:mus ei mus"], "Snegla lager slim å krype på. Slimet blir igjen som en stripe."],
  ["🧶", "ull på et gjerde", "d:sau en sau", ["d:hoggorm en hoggorm", "d:gris en gris", "d:hone ei høne"], "Sauen har klødd seg mot gjerdet. Da ble det igjen litt ull."],
  ["🪶", "en stor, hvit og grå fjær på stranda", "d:maake ei måke", ["d:sel en sel", "d:krabbe en krabbe", "d:rev en rev"], "Bare fugler har fjær. Måka bor ved havet."]
];
const DYRETEGN = ["🐾 et fotspor", "🪶 ei fjær", "🕸️ et spindelvev", "🥚 et eggeskall", "🦴 et bein", "🐚 et sneglehus", "💩 dyrebæsj"], IKKETEGN = ["🪨 en stein", "☁️ en sky", "💧 en vanndam", "🥫 en boks", "🧤 en vott", "🍂 et blad som falt"];
const L = Q(`
1 # 🐾 # Hva kaller vi merkene etter føttene i snøen? # spor # hull / streker / prikker # Når noen går i snø, sand eller gjørme, blir det spor.
1 # # Hvor er det lettest å se spor? # ❄️ i ny snø # 🛣️ på asfalt / 🪨 på en stein / 🌊 i havet # Snøen er myk. Da blir det tydelige merker etter føttene.
12 # u:rypespor # Er dette spor etter en fugl eller et dyr med poter? # 🐦 en fugl # 🐾 et dyr med poter / 🧒 et barn # Sporet har tre lange tær som peker fram. Slik er fugleføtter.
12 # u:elgspor # Hva slags føtter har den som har gått her? # klauver # svømmeføtter / små poter / sko # Klauver er delt i to. Elg, rein, ku og sau har klauver.
2 # # {N} følger et spor. Sporet stopper ved et tre. Hvem gikk der? # d:ekorn et ekorn som klatret opp # d:elg en elg som gikk forbi / d:hare en hare som sovnet / d:laks en laks som svømte # Ekornet klatrer opp i treet. Derfor stopper sporet der.
2 # # Hva kan vi lære av et spor? # 🐾 hvem som har gått der # 📛 hva dyret heter til etternavn / 💭 hva dyret drømte / 🕐 hva klokka er # Sporet viser ofte hvilket dyr det var, og hvilken vei det gikk.
23 # # Det snødde i natt. I dag tidlig er det harespor oppå snøen. Når gikk haren der? # ☀️ etter at det sluttet å snø # 🌨️ mens det snødde mest / ⏪ rett før det snødde / 📅 for en uke siden # Hvis haren gikk før snøen kom, ville snøen dekket sporet.
23 # 💩 # Du finner bæsj fra et dyr i skogen. Hva gjør du? # 👀 ser på den, men rører den ikke # 🎒 tar den med hjem / ✋ tar på den / 🕳️ graver den ned med hendene # Bæsj kan fortelle hvem som har vært der. Men det kan være bakterier og parasitter i den.
23 # g:kongle # Under grana ligger det masse kongler som er gnagd rene. Hvem har spist der? # d:ekorn et ekorn # d:elg en elg / d:frosk en frosk / d:laks en laks # Ekornet sitter gjerne på samme sted og spiser mange kongler.
3 # u:harespor # Hvorfor er noen av harens spor store og noen små? # 🦶 Bakføttene er størst. # ✌️ To harer gikk der. / 🤏 Snøen krympet. / ⬆️ Haren vokste mens den gikk. # Haren har lange, store bakføtter. De er gode å hoppe med.
3 # u:gaupespor # Vi ser ingen klør i dette sporet. Hvem kan det være? # d:gaupe gaupe # d:rev rev / d:ulv ulv / d:hund hund # Gaupa er i kattefamilien. Katter trekker inn klørne når de går. Hunder, ulver og rever viser klør.
3 # # Sporet går rett fram, og så er det plutselig borte midt på jordet. Hvem var det? # d:kraake en fugl som fløy # d:elg en elg / d:gris en gris / d:sau en sau # En fugl kan lette fra bakken. Da blir det ikke flere spor.
3 # # {N} finner et hi. Det er mange ferske spor inn og ut. Hva er lurt? # 🤫 gå stille bort # 🕳️ krype inn i hiet / 🪨 legge en stein foran ~ Da kommer de ikke ut igjen! / 📢 rope inn i hiet # Det kan være unger der inne. Da trenger de fred.
4 # # Et spor er dypt i snøen. Et annet er bare så vidt synlig. Hva kan det dype sporet bety? # 🏋️ Dyret var tungt. # 👴 Dyret var gammelt. / 🎨 Sporet er malt. / 🔵 Dyret var blått. # Tunge dyr synker lenger ned i snøen.
4 # u:harespor # Rypa og haren har store føtter. Hva er det bra for om vinteren? # ❄️ De synker ikke så dypt. # 🌙 De ser bedre i mørket. / d:rev Reven ser dem lettere. / 🏊 De svømmer fortere. # Store føtter virker som truger. Tyngden blir spredt på mer snø.
4 # # {N} ser revespor og harespor. Harens spor er plutselig langt fra hverandre. Hva har kanskje skjedd? # 💨 Haren hoppet fort unna. # 💤 Haren hvilte. ~ Da ville sporene vært tett sammen. / 🐘 Haren ble mye større. / 🤝 De ble venner. # Når haren hopper fort, blir det langt mellom sporene.
4 # # Hvorfor tar vi et bilde av sporet og legger en vott ved siden av? # 📏 Da ser vi hvor stort det er. # 🔥 Da smelter sporet. / 🐾 Da kommer dyret tilbake. / 🎨 Da ser vi fargen på dyret. # Vi vet hvor stor votten er. Da kan vi sammenlikne.
5 # # Et harespor har vært ute i sola i flere dager. Hva har skjedd med sporet? # ☀️ Det er blitt større og utydelig. # 🤏 Det er blitt mindre og skarpere. / 🎨 Det har fått farge. / 👥 Det er helt likt. # Når snøen smelter, blir kantene runde og sporet større. Da er det lett å ta feil av dyret.
5 # # {N} går barføtt på våt sand. Først går {N}, så løper {N}. Hva blir annerledes? # ↔️ Det blir lengre mellom sporene. # ➕ Sporene får flere tær. / 🏜️ Sporene blir tørre. / 🤏 Det blir tettere mellom sporene. # Når vi løper, tar vi lengre skritt. Prøv det på stranda eller i snøen!
5 # # Elgen har spist på greinene i busken. Haren har også spist av den. Hvem spiste øverst? # d:elg elgen # d:hare haren / ✌️ begge like høyt # Elgen er høy og når langt opp. Haren er lav og spiser nær snøen.
5 # # {N} finner et spor og sier at det var en ulv. Hva bør {N} tenke på først? # 🐕 Det kan være en hund. # 🚫 Ulver finnes ikke. / 🐈 Det må være en katt. / ❄️ Snøen laget det selv. # Hunder og ulver har nesten like spor, og det er mange flere hunder enn ulver. Vi ser etter flere tegn før vi er sikre.
`);
const G = [
  [[1, 2, 3], 5, (r, n) => { const k = r.av(ALLE), [svar, best, kj, los] = SPOR[k], gal = n === 1 ? r.trekk(ulikt[k], 2) : r.trekk(ALLE.filter(x => x !== k), n === 2 ? 2 : 3); return V(r, n < 3 ? `${kj} Hvem har gått her?` : "Hvem har gått her?", svar, gal.map(x => SPOR[x][0]), { t: `Det er ${best}. ${los}`, f: rad([`u:${k}spor`, "→", svar.split(" ")[0]]) }, n < 3 ? "Se på føttene til dyrene." : kj, { fig: bildet(`u:${k}spor`, 130) }); }],
  [[1, 2, 3], 4, (r, n) => { const k = r.av(ALLE), [, best, kj, los] = SPOR[k]; return TR(n < 3 ? `${kj} Trykk på sporet til **${best}**.` : `Trykk på sporet til **${best}**.`, "spor", k, { t: los, f: F.bilde("spor", { navn: [k] }) }, `Se etter dette: ${kj}`); }],
  [[2, 3, 4], 3, (r, n) => { const l = r.trekk(ALLE, 3); return PA("Hvem eier sporet? Finn dem som hører sammen.", l.map(k => [`u:${k}spor`, SPOR[k][0]]), { t: l.map(k => `${stor1(SPOR[k][1])}: ${SPOR[k][2]}`).join(" "), f: rad(l.flatMap(k => [`u:${k}spor`, SPOR[k][0]].map(x => x.split(" ")[0]))) }, "Tenk på hva slags føtter dyret har: poter, klauver eller fugletær."); }],
  [[1, 2], 3, (r, n) => TO(r, "Hva kan være tegn på at et dyr har vært der?", ["Tegn etter dyr", "Ikke tegn etter dyr"], DYRETEGN, IKKETEGN, n + 3, "Fotspor, fjær, bæsj, nett og hus er tegn etter dyr. Steiner, skyer og votter er ikke det.", "Er det noe et dyr har laget eller mistet?")],
  [[1, 2, 3, 4], 5, (r, n) => { const [b, hva, hvem, gale, los] = r.av(TEGN); return V(r, `{N} finner **${hva}**. Hvem har vært der?`.replace("{N}", r.av(NAVN)), hvem, n === 1 ? r.trekk(gale, 2) : gale, { t: los, f: bildet(hvem.split(" ")[0], 200) }, "Hvilket dyr kan lage noe slikt?", b.startsWith("g:") || b === "🕸️" || b === "🪶" ? { fig: bildet(b, 170) } : {}); }],
  [[3, 4, 5], 3, (r, n) => { const S = [["d:mus mus", "d:rev rev", "d:elg elg"], ["d:mus mus", "d:ekorn ekorn", "d:rev rev", "d:bjorn bjørn"], ["d:kjottmeis kjøttmeis", "d:kraake kråke", "d:svane svane"], ["d:mus mus", "d:gaupe gaupe", "d:bjorn bjørn"], ["d:marihone marihøne", "d:mus mus", "d:rev rev", "d:elg elg"], ["d:ekorn ekorn", "d:rev rev", "d:bjorn bjørn"]], l = r.av(n === 3 ? S.filter(x => x.length === 3) : S); return RE("Hvem lager minst fotspor? Legg fra **minst** til **størst**.", l, `Store dyr har ofte store føtter. Rekkefølgen er ${og(l.map(x => x.slice(x.indexOf(" ") + 1)))}.`, "Tenk på hvor store dyrene er i virkeligheten."); }],
  [[4, 5], 3, (r, n) => { const k = r.av(ALLE), [svar, best, kj, los] = SPOR[k]; return V(r, `Hvilket spor er etter **${best}**?`, { f: bildet(`u:${k}spor`, 120) }, r.trekk(ALLE.filter(x => x !== k), 3).map(x => ({ f: bildet(`u:${x}spor`, 120) })), { t: `${kj} ${los}`, f: rad([`u:${k}spor`, "→", svar.split(" ")[0]]) }, "Tenk på hva slags føtter dyret har, og om det går eller hopper."); }],
  [[4, 5], 3, (r, n) => { const N = r.av(NAVN), a = r.av([[`${N} går ut i snøen.`, `${N} finner et spor.`, `${N} tegner sporet.`, `${N} finner et likt spor i boka.`, `${N} vet hvem som gikk der.`], ["Finn våt sand eller snø.", "Sett foten rett ned.", "Løft foten forsiktig opp.", "Se på sporet.", "Tegn sporet."], ["Reven er sulten.", "Reven får lukta av ei mus.", "Reven lister seg nærmere musa.", "Reven hopper og fanger musa.", "Vi finner sporene etterpå."]]); return RE("Hva kommer først? Legg i rekkefølge.", n === 4 ? a.slice(0, 4) : a, "Hør på setningene i rekkefølge. Da blir det en hel fortelling.", "Hva må skje før de andre tingene kan skje?"); }],
  [[4, 5], 3, (r, n) => { const T = [["fire tær og klør", ["d:rev rev", "d:hund hund", "d:ulv ulv"], ["d:elg elg", "d:hone høne", "d:sau sau", "d:gris gris"], "Rev, hund og ulv har poter med fire tær og klør som synes."], ["klauver", ["d:elg elg", "d:rein rein", "d:sau sau", "d:ku ku", "d:geit geit"], ["d:rev rev", "d:hare hare", "d:kraake kråke", "d:hest hest"], "Klauver er delt i to. Hesten har en hov som er hel."], ["tre tær som peker fram", ["d:kraake kråke", "d:rype rype", "d:hone høne", "d:skjaere skjære"], ["d:ekorn ekorn", "d:elg elg", "d:rev rev", "d:hare hare"], "Dette er fugler. De fleste fugler har tre tær fram og én bak."]], [hva, ja, nei, los] = r.av(T); return FL(r, `Sporet har **${hva}**. Hvem kan det være?`, r.trekk(ja, n === 4 ? 2 : 3), r.trekk(nei, 2), los, "Se på føttene til dyrene på bildene."); }]
];
ferdighet({
  id: "nf1-spor", fag: "natur", trinn: 1, kap: "Ute i naturen", navn: "Spor etter dyr", ikon: "🐾", om: "Bli en spordetektiv i snø, sand og skog.",
  forklar: () => [
    { t: "Dyrene i skogen er ofte sky. Men de legger igjen **spor**. Da kan vi være detektiver!", f: F.bilde("samhandling", { navn: ["spor"] }) },
    { t: "Her er seks spor i snøen. Trykk på dem og finn ut hvem som har gått der.", f: F.bilde("spor", { utforsk: Object.fromEntries(Object.entries(SPOR).map(([k, x]) => [k, [x[1], `${x[2]} ${x[3]}`]])) }) },
    { t: "Se på formen. Reven har **poter**. Elgen har **klauver**. Rypa har **fugletær**.", f: rad(["u:revspor poter", "u:elgspor klauver", "u:rypespor fugletær"], { b: 110, h: 130 }) },
    { t: "Haren hopper. De store bakføttene lander foran de små forføttene.", f: rad(["d:hare haren", "→", "u:harespor sporet"], { b: 120, h: 130 }) },
    { t: "Dyr legger igjen andre tegn også: gnagde kongler, fjær, reir, nett og bæsj.", f: rad(["g:kongle kongle", "🪶 fjær", "🕸️ nett", "💩 bæsj"]) },
    { t: "Er sporet dypt, var dyret tungt. Er det langt mellom sporene, løp dyret fort.", f: rad(["d:elg tung", "→", "u:elgspor dypt spor"], { b: 120, h: 110 }) },
    { t: "Vær stille. Finner du et reir eller et hi, går du forsiktig videre. Dyrene trenger fred.", f: rad(["🤫 vær stille", "👀 se", "🚶 gå videre"]) },
    { t: "**Prøv selv:** Lag ditt eget spor i snø, sand eller gjørme. Gå først, og løp etterpå. Hva blir ulikt?", f: rad(["🚶 gå", "👣", "🏃 løp", "👣"]) }
  ],
  oppgave: blanding(L, G, "Tenk som en detektiv: Hvem har slike føtter?", .32)
});
}
}
