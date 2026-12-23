/* Stjernereisen: naturfag, 1. trinn, del 2 (ting og stoffer, året, været og himmelen, og å finne opp og ta vare på). Hjelperne er de samme som i natur-1.js. */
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
  skyve: ["skyvdra", [4, 4, 194, 146]], dra: ["skyvdra", [202, 4, 194, 146]], lofte: ["skyvdra", [4, 160, 194, 146]], vri: ["skyvdra", [202, 160, 194, 146]],
  skraplan: ["enkelmaskiner", [2, 4, 130, 146]], kile: ["enkelmaskiner", [134, 4, 132, 146]], skrue: ["enkelmaskiner", [268, 4, 130, 146]], vektstang: ["enkelmaskiner", [2, 170, 130, 146]], trinse: ["enkelmaskiner", [134, 170, 132, 146]], hjul: ["enkelmaskiner", [268, 170, 130, 146]],
  lage: ["sirkeloko", [165, 122, 70, 70]], bruke: ["sirkeloko", [267, 201, 70, 70]], reparere: ["sirkeloko", [227, 287, 70, 70]], ombruk: ["sirkeloko", [103, 287, 70, 70]], gjenvinne: ["sirkeloko", [63, 201, 70, 70]]
};
// En kongle ekornet har spist av: bare stilken, noen fliser og litt av toppen er igjen
const gnagd = b => F.svg(120, 200, `<g stroke="#5b3a1e" stroke-width="2.5" stroke-linejoin="round">${Array.from({ length: 11 }, (_, i) => { const y = 34 + i * 11.5, l = 9 + (i * 7) % 6; return `<path d="M56 ${y} l-${l} -6 l${l - 3} -3z M64 ${y + 5} l${l} -6 l-${l - 3} -3z" fill="#b98250"/>`; }).join("")}<path d="M55 16 C52 60 52 110 54 156 L66 156 C68 110 68 60 65 16 Q60 8 55 16z" fill="#c99a63"/><path d="M60 194 C44 186 38 170 44 152 L76 152 C82 170 76 186 60 194z" fill="#9a6236"/><path d="M44 153 Q50 168 60 154 Q70 168 76 153 M42 168 Q51 182 60 169 Q69 182 78 168" fill="none"/></g>`, { maks: b, alt: "En kongle som er gnagd nesten ren" });
const BI = {
  d: (k, b) => F.dyr(k, { b }), m: (k, b) => F.matvare(k, { b }), t: (k, b) => F.ting(k, { b }), x: (k, b) => F.materiale(k, { b }), k: (k, b) => F.dunk(k, { b }), h: (k, b) => F.hverdagsstoff(k, { b }), v: (k, b) => F.vaersymbol(k, { maks: b }),
  p: (k, b) => { const [id, v] = k.split("/"); return F.plante(id, { b, alt: "Tegning av en plante", ...(!v ? {} : /^(var|sommer|host|vinter)$/.test(v) ? { tid: v } : { del: v }) }); },
  i: (k, b) => F.vaermaaler("termometer", +k, { min: -20, maks: 30, maks_b: b }), n: (k, b) => F.manefase(+k, { b }), b: (k, b) => F.bilde(k, { maks: b > 200 ? 400 : b, alt: "Tegning", anim: b > 200 }), u: (k, b) => { const [id, v] = UT[k]; return F.svg(v[2], v[3], F.bilde(id, { utsnitt: v, anim: false }).replace(/^<svg viewBox="[^"]+"[^>]*>/, `<svg x="0" y="0" width="${v[2]}" height="${v[3]}" viewBox="${v.join(" ")}">`), { maks: b, alt: "Tegning" }); },   // svg i svg klipper, så det utenfor utsnittet ikke synes
  g: (k, b) => gnagd(b)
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
const FL = (r, sp, ja, nei, losning, hint, mer = {}) => { const a = ja.map(bit), b = nei.map(bit); return { type: "flervalg", sp, riktige: a, feil: b, les: lest(sp, r.bland([...a, ...b])), losning, hint, ...mer }; };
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
   Hva er tingene laget av?
   ============================================================ */
const uten = x => x.slice(x.indexOf(" ") + 1), feste = x => x.split(" ")[0];
{
const EG = {   // [de som er det, de motsatte, hint, forklaring]
  mykt: [["🧸 bamse", "🧶 garn", "🧣 skjerf", "🧦 sokker", "🧽 svamp", "🧤 votter"], ["🪨 stein", "🔨 hammer", "🔑 nøkkel", "🧱 murstein", "🥄 skje", "t:glasskule glasskule"], "Hva kan du klemme på?", "Myke ting gir etter når du klemmer på dem."],
  hardt: [["🪨 stein", "🔨 hammer", "🔑 nøkkel", "🧱 murstein", "🥄 skje", "t:glasskule glasskule"], ["🧸 bamse", "🧶 garn", "🧣 skjerf", "🧦 sokker", "🧽 svamp", "🧤 votter"], "Hva gir ikke etter når du klemmer?", "Harde ting gir ikke etter når du klemmer på dem."],
  glatt: [["🧊 isbit", "t:glasskule glasskule", "🍽️ tallerken", "🪞 speil", "🥄 skje"], ["🧱 murstein", "🍍 ananas", "🥥 kokosnøtt", "p:gran/frukt kongle", "🪵 trestokk"], "Hva glir lett under fingeren?", "Når noe er glatt, glir fingeren lett. Er det ru, kjenner du små topper."],
  ru: [["🧱 murstein", "🍍 ananas", "🥥 kokosnøtt", "p:gran/frukt kongle", "🪵 trestokk"], ["🧊 isbit", "t:glasskule glasskule", "🍽️ tallerken", "🪞 speil", "🥄 skje"], "Hvor kjenner du små topper med fingeren?", "Når noe er ru, kjenner du små topper. Er det glatt, glir fingeren lett."],
  gjennomsiktig: [["🪟 vindu", "🧊 isbit", "💧 vanndråpe", "👓 brilleglass", "x:glass glass"], ["🪨 stein", "📕 bok", "🧱 murstein", "🧸 bamse", "🥄 skje", "🪵 trestokk"], "Hva kan du se tvers gjennom?", "Lyset går rett gjennom det som er gjennomsiktig. Derfor kan vi se det som er bak."],
  lett: [["🪶 fjær", "🎈 ballong", "🍂 blad", "🧦 sokk", "🎫 billett"], ["🚗 bil", "🧱 murstein", "🚲 sykkel", "🛋️ sofa", "🚪 dør"], "Hva kan du løfte med én finger?", "Lette ting kan du løfte med én finger."],
  tungt: [["🚗 bil", "🧱 murstein", "🚲 sykkel", "🛋️ sofa", "🚪 dør"], ["🪶 fjær", "🎈 ballong", "🍂 blad", "🧦 sokk", "🎫 billett"], "Hva må du ta i for å løfte?", "Tunge ting må vi ta i for å løfte."]
};
const KURV = [["mykt", "Mykt", "Hardt"], ["glatt", "Glatt", "Ru"], ["gjennomsiktig", "Ser gjennom", "Ser ikke gjennom"], ["lett", "Lett", "Tungt"]];
// Materialene i de to store bildene: [bestemt form, gåte, forklaring]
const M1 = { tre: ["treet", "Det kommer fra skogen.", "Tre kommer fra trær. Det er lett og sterkt."], metall: ["metallet", "Det er blankt og sterkt og kan bli til nøkler.", "Metall er sterkt og blankt."], plast: ["plasten", "Det er lett, tåler vann og finnes i alle farger.", "Plast er lett og tåler vann."], glass: ["glasset", "Vi kan se gjennom det, og det kan knuse.", "Glass er hardt og gjennomsiktig. Det knuser lett."], ull: ["ulla", "Det kommer fra sauen.", "Ull kommer fra sauer. Den er myk og varm."], stein: ["steinen", "Det er hardt og tungt og finnes i fjellet.", "Stein er hard og tung."] };
const M2 = { papir: ["papiret", "Vi kan tegne på det og rive det i biter.", "Papir er tynt og lages av trær."], gummi: ["gummien", "Vi kan strekke det, og så blir det kort igjen.", "Gummi kan strekkes. Den slipper ikke inn vann."], bomull: ["bomullen", "Det kommer fra en plante og blir til T-skjorter.", "Bomull kommer fra bomullsplanten. Det er mykt."], kork: ["korken", "Det er bark fra et tre, og det flyter godt.", "Kork er bark. Den er full av luft og flyter."] };
// Ting og hva de er laget av
const AV = [["🪟", "vinduet", "glass", "Vi må kunne se gjennom vinduet."], ["🥄", "skjea", "metall", "Skjea må være sterk og tåle varm suppe."], ["🔑", "nøkkelen", "metall", "Nøkkelen må være sterk, så den ikke brekker."], ["🧶", "garnet", "ull", "Ull kan bli til garn. Den kommer fra sauen."], ["📰", "avisen", "papir", "Papir er tynt og lett å trykke bokstaver på."], ["🎈", "ballongen", "gummi", "Gummi kan strekke seg når vi blåser."], ["👕", "T-skjorta", "bomull", "Bomull er mykt og godt mot huden."], ["🪵", "stokken", "tre", "Stokken er en del av et tre."], ["🔨", "hammerhodet", "metall", "Hammerhodet må være hardt og tungt."], ["📦", "esken", "papir", "Esken er av papp. Papp er tykt papir."], ["🪆", "tredukka", "tre", "Dukka er skåret ut av tre."]];
const MAT = ["glass", "metall", "ull", "papir", "gummi", "bomull", "tre", "stein", "plast"], ulikM = { ull: ["bomull"], bomull: ["ull"], papir: ["tre"], tre: ["papir"] };
const PASS = [   // hva passer best, og hvorfor
  ["støvler til regnvær", "gummi", ["papir", "ull", "bomull"], "Gummi slipper ikke inn vann. Papir og stoff blir vått."],
  ["et vindu", "glass", ["tre", "metall", "stein"], "Glass er gjennomsiktig. Da kommer lyset inn."],
  ["en varm lue", "ull", ["papir", "metall", "glass"], "Ull er myk og holder på varmen."],
  ["en hammer", "metall", ["ull", "papir", "gummi"], "Metall er hardt og sterkt."],
  ["en bukse til å leke i", "bomull", ["glass", "stein", "metall"], "Bomull er mykt og kan bøyes når du beveger deg."],
  ["ei bøtte til stranda", "plast", ["papir", "ull", "bomull"], "Plast er lett og tåler vann."],
  ["et ark å tegne på", "papir", ["stein", "ull", "glass"], "Papir er tynt, lett og godt å tegne på."],
  ["en strikk", "gummi", ["glass", "papir", "tre"], "Gummi kan strekkes og blir kort igjen."],
  ["en mur ute", "stein", ["papir", "ull", "bomull"], "Stein er hard og tåler regn, vind og snø."]
];
const TO_EG = [   // to egenskaper på en gang
  ["hardt og rundt", ["t:glasskule glasskule", "🪙 mynt", "🍽️ tallerken"], ["🧶 garnnøste", "🔑 nøkkel", "🧸 bamse", "📕 bok"], "Garnnøstet er rundt, men mykt. Nøkkelen er hard, men ikke rund."],
  ["mykt og varmt å ha på", ["🧣 skjerf", "🧤 votter", "🧦 ullsokker"], ["🧽 svamp", "🪨 stein", "👓 briller", "⌚ klokke"], "Svampen er myk, men vi har den ikke på oss."],
  ["hardt og gjennomsiktig", ["🪟 vindu", "t:glasskule glasskule", "🧊 isbit"], ["💧 vanndråpe", "🪨 stein", "🧸 bamse", "🧱 murstein"], "Vanndråpen er gjennomsiktig, men ikke hard. Steinen er hard, men ikke gjennomsiktig."],
  ["lett og mykt", ["🪶 fjær", "🧦 sokk", "🧶 garn"], ["🛋️ sofa", "🪙 mynt", "🧱 murstein", "🔨 hammer"], "Sofaen er myk, men tung. Mynten er lett, men hard."],
  ["langt og hardt", ["📏 linjal", "✏️ blyant", "🥄 skje"], ["🧣 skjerf", "🪙 mynt", "🧸 bamse", "t:glasskule glasskule"], "Skjerfet er langt, men mykt. Mynten er hard, men ikke lang."]
];
const FLYT = ["badeand", "korkpropp", "trepinne"], SYNK = ["stein", "spiker", "glasskule", "nokkel", "binders"];
const L = Q(`
1 # 🧸 # Hvordan kjennes bamsen? # myk # hard / våt / glatt # Vi kan klemme på bamsen. Den er myk.
1 # 🪨 # Hvordan kjennes steinen? # hard # myk / varm som ull / lett som en fjær # Steinen gir ikke etter når vi klemmer.
1 # 🧊 # Hvordan kjennes isen? # kald og glatt # varm og myk / tørr og ru # Is er vann som har frosset.
1 # # Hva må vi være forsiktige med fordi det kan knuse? # x:glass glass # x:ull ull / x:gummi gummi # Glass er hardt, men det knuser lett. Er noe knust, henter du en voksen.
12 # d:sau # Hva får vi fra sauen som blir til gensere? # x:ull ull # x:plast plast / x:metall metall / x:glass glass # Sauen blir klippet, og ulla blir til garn. Det gjør ikke vondt når det gjøres riktig.
2 # # Hva skjer når du strekker en strikk og slipper den? # Den blir kort igjen. # Den blir lang for alltid. / Den blir til papir. / Den skifter farge. # Strikken er av gummi. Vi sier at den er elastisk.
2 # # Hva kan vi rive i biter med hendene? # x:papir papir # x:metall metall / x:stein stein / x:glass glass # Papir er tynt og lett å rive.
2 # # Vi søler vann på bordet. Hva suger opp vannet best? # 🧽 en svamp # 🥄 ei skje / 🧱 en murstein / 🔑 en nøkkel # Svampen har mange små hull. Vannet går inn i hullene.
23 # # {N} vil ha noe som holder seg tørt i regnet. Hva er lurt? # 🌂 en paraply # 🧻 dopapir / 🧶 garn / 📰 en avis # Paraplyen slipper ikke gjennom vann. Papir og garn blir vått.
3 # # Hvorfor er ikke støvler laget av papir? # Papir blir vått og går i stykker. # Papir er altfor tungt å gå med. / Papir er for varmt om sommeren. / Papir lager for mye lyd. # Papir suger opp vann. Da blir det mykt og ryker.
3 # # Hvorfor har kjelen ofte håndtak av tre eller plast? # Da brenner vi oss ikke så lett. # Da blir maten fortere ferdig. / Da ser vi maten bedre. / Da blir kjelen mye lettere. # Metallet blir fort varmt. Tre og plast blir ikke varme så fort.
3 # # Hvorfor er ruta i bilen laget av glass? # Da kan sjåføren se ut. # Da kjører bilen fortere. / Da blir bilen varmere å ta på. / Da blir bilen myk å sitte i. # Glass er gjennomsiktig, og det stopper vind og regn.
3 # # Dette kommer fra naturen: Vi feller det i skogen og lager stoler og papir av det. Hva er det? # 🌲 trær # 🪨 steiner / 💧 vann / 🐑 sauer # Både stoler og papir kan lages av trær.
4 # # {N} drypper vann på en plastpose og på dopapir. Hva skjer? # Vannet ligger på plasten og suges opp av papiret. # Vannet suges opp av plasten og ligger på papiret. / Vannet forsvinner begge steder med en gang. / Vannet blir til is på plasten. # Plasten er tett. Papiret har mange små hull som suger opp vannet. Prøv selv!
4 # # En bitteliten spiker synker. Hva gjør en stor, tung trestokk i vannet? # Den flyter. # Den synker rett til bunnen. ~ Stokken er tung, men tre flyter likevel. / Den går i oppløsning. / Den blir til en båt. # Det er ikke bare hvor tungt noe er som teller. Tre er lett for størrelsen sin.
4 # # Benken i parken har en del av metall og en del av tre. Begge har stått ute i kulda. Hva kjennes kaldest ut? # delen av metall # delen av tre / begge kjennes like varme / ingen av dem # Metall tar varmen fort fra hånda di. Derfor kjennes det kaldere ut, selv om begge er like kalde.
4 # # {N} skal lage et tak til en lekehytte. Hva er viktigst at taket er? # at det er tett mot regn # at det er mykt å ta på / at det er gjennomsiktig / at det er tynt som papir # Først tenker vi på hva tingen skal brukes til. Så velger vi materiale.
5 # # To isbiter ligger på bordet. Den ene er pakket inn i en ullvott. Hvilken smelter først? # den uten vott # den i votten ~ Votten varmer ikke. Den stopper varmen fra rommet. / begge akkurat samtidig / ingen av dem smelter # Ull stopper varmen, både inn og ut. Derfor holder isen i votten seg lenger. Prøv selv!
5 # # {N} vil finne ut hvilket papir som suger best. Hva må være likt i forsøket? # like mye vann på alle # like mange farger på alle / at alle papirene er våte først / at {N} har på seg votter # Hvis alt annet er likt, vet vi at det er papiret som er grunnen.
5 # # {N} har tre poser: én av papir, én av plast og én av bomull. {N} skal bære noe tungt i regnvær. Hva er dårligst? # x:papir papirposen # x:plast plastposen / x:bomull bomullsposen # Når papir blir vått, ryker det. Da faller alt ut.
5 # # {N} gjetter at alle ting av plast flyter. Hva bør {N} gjøre? # prøve mange ulike ting av plast # prøve én ting og si at det alltid er slik / spørre badeanda / la være å prøve # Noe plast flyter, og noe synker. En regel må prøves flere ganger.
5 # # Fuglen bygger reir. Hva er lurt å legge innerst, der ungene ligger? # 🪶 fjær # 🪨 stein / 🪵 kvister / 🧊 is # Fjær er myke og holder på varmen.
`);
const G = [
  [[1, 2, 3], 5, (r, n) => { const k = r.av(n === 1 ? ["mykt", "hardt", "lett", "tungt"] : Object.keys(EG)), [ja, nei, hint, los] = EG[k], s = r.av(ja); return V(r, `Hva er **${k}**?`, s, r.trekk(nei, n === 1 ? 2 : 3), { t: los, f: bildet(feste(s), 200) }, hint); }],
  [[1, 2, 3], 4, (r, n) => { const [k, a, b] = r.av(n === 1 ? [KURV[0], KURV[3]] : KURV), [ja, nei, hint, los] = EG[k]; return TO(r, "Hvordan er tingene? Legg i riktig kurv.", [a, b], ja, nei, n + 3, los, hint); }],
  [[1, 2], 4, (r, n) => { const en = r.sjanse(.6), D = en ? M1 : M2, k = r.av(Object.keys(D)); return TR(`Trykk på **${D[k][0]}**.`, en ? "materialer" : "materialer2", k, { t: D[k][2], f: F.bilde(en ? "materialer" : "materialer2", { navn: [k] }) }, D[k][1]); }],
  [[3, 4], 4, (r, n) => { const en = r.sjanse(.6), D = en ? M1 : M2, k = r.av(Object.keys(D)); return TR(`${D[k][1]} Trykk på det.`, en ? "materialer" : "materialer2", k, { t: D[k][2], f: F.bilde(en ? "materialer" : "materialer2", { navn: [k] }) }, "Tenk på noe du har hjemme som er slik."); }],
  [[2, 3], 4, (r, n) => { const [e, hva, m, los] = r.av(AV); return V(r, `Hva er **${hva}** laget av?`, `x:${m} ${m}`, r.trekk(MAT.filter(x => x !== m && !(ulikM[m] || []).includes(x)), n === 2 ? 2 : 3).map(x => `x:${x} ${x}`), { t: los, f: rad([e, "→", `x:${m}`]) }, "Tenk på hvordan tingen kjennes.", { fig: bildet(e) }); }],
  [[2, 3, 4], 3, (r, n) => { const l = []; r.bland(AV).forEach(a => { if (l.length < 3 && !l.some(b => b[2] === a[2] || (ulikM[a[2]] || []).includes(b[2]))) l.push(a); }); return PA("Hva er tingene laget av? Finn dem som hører sammen.", l.map(a => [`${a[0]} ${a[1]}`, `x:${a[2]} ${a[2]}`]), { t: l.map(a => `${stor1(a[1])} er av ${a[2]}.`).join(" "), f: rad(l.flatMap(a => [a[0], `x:${a[2]}`])) }, "Begynn med den du er helt sikker på."); }],
  [[3, 4, 5], 5, (r, n) => { const [hva, m, feil, los] = r.av(PASS); return V(r, `Hva passer best til **${hva}**?`, `x:${m} ${m}`, feil.map(x => `x:${x} ${x}`), { t: los, f: bildet(`x:${m}`, 170) }, "Hva må den tåle? Tenk på hva den skal brukes til."); }],
  [[4, 5], 4, (r, n) => { const [hva, ja, nei, los] = r.av(TO_EG); return FL(r, `Finn alt som er **${hva}**.`, r.trekk(ja, 2 + (r.sjanse(.5) ? 1 : 0)), r.trekk(nei, n === 4 ? 2 : 3), los, "Begge ordene må passe på tingen."); }],
  [[2, 3, 4, 5], 3, (r, n) => { const fly = r.sjanse(.5), start = r.av(fly ? SYNK : FLYT), ting = r.av(fly ? FLYT : SYNK); return { type: "sim", sim: "materialtest", start: { test: "vann", ting: start }, sp: `Bytt ting til du finner en som **${fly ? "flyter" : "synker"}**.`, maal: { flyter: [fly ? 1 : 0, fly ? 1 : 0] }, riktige: { test: "vann", ting }, vis: ["ting"], losning: `For eksempel ${F.ting.navn[ting]}. Den ${fly ? "flyter" : "synker"}.`, hint: fly ? "Prøv noe av tre eller noe som er fullt av luft." : "Prøv noe av metall, glass eller stein." }; }]
];
ferdighet({
  id: "nf1-egenskaper", fag: "natur", trinn: 1, kap: "Ting og stoffer", navn: "Hva er det laget av?", ikon: "🧸", om: "Hardt, mykt, glatt eller gjennomsiktig? Kjenn og finn ut.",
  forklar: () => [
    { t: "Ta på noe som ligger nær deg. Er det **hardt** eller **mykt**? **Glatt** eller **ru**?", f: rad(["🪨 hardt", "🧸 mykt", "🧊 glatt", "🍍 ru"]) },
    { t: "Alle ting er laget av noe. Det heter et **materiale**. Trykk på materialene og hør hva de er.", f: F.bilde("materialer", { utforsk: true }) },
    { t: "Noen materialer kommer fra dyr og planter. Ull kommer fra sauen. Papir kommer fra trær.", f: rad(["d:sau sau", "→", "x:ull ull", "🌲 tre", "→", "x:papir papir"]) },
    { t: "Glass er **gjennomsiktig**. Det betyr at vi kan se gjennom det. Vi kan ikke se gjennom stein.", f: rad(["🪟 ser gjennom", "🧱 ser ikke gjennom"]) },
    { t: "Vi velger materialet som passer. Støvler er av gummi, for gummi slipper ikke inn vann.", f: rad(["x:gummi gummi", "→", "🌧️ tåler regn"]) },
    { t: "Vil du vite om noe flyter? Da må vi prøve! Velg en ting. Gjett først, og se hva som skjer.", f: F.sim("materialtest", { test: "vann", ting: "trepinne" }, { vis: ["ting"] }) },
    { t: "Husk: Se, kjenn og prøv. Da finner du ut hvordan en ting er.", f: rad(["👀 se", "✋ kjenn", "💧 prøv"]) },
    { t: "**Prøv selv:** Drypp litt vann på en plastpose, på dopapir og på en ullsokk. Hva skjer med dråpene?", f: rad(["x:plast plast", "x:papir papir", "x:ull ull", "💧 vann"]) }
  ],
  oppgave: blanding(L, G, "Se for deg at du holder tingen i hånda.", .3)
});
}

/* ============================================================
   Sortere ting
   ============================================================ */
{
// Knapper: [farge, form, størrelse, hull]
const KF = { "rød": FARGE.rod, "blå": FARGE.bla, gul: FARGE.gul, "grønn": FARGE.gronn }, FO = ["rund", "firkantet", "trekantet"], ST = ["stor", "liten"], HU = [2, 4];
const knapp = ([f, fo, st, hu], x = 50, y = 50, k = 1) => { const s = (st === "stor" ? 1 : .6) * k, h = hu === 2 ? [[-9, 0], [9, 0]] : [[-9, -8], [9, -8], [-9, 8], [9, 8]], ned = fo === "trekantet" ? 8 : 0; return `<g transform="translate(${rd(x)} ${rd(y)}) scale(${rd(s)})"><g fill="${KF[f]}" stroke="#2b2250" stroke-width="3.5" stroke-linejoin="round">${fo === "rund" ? '<circle r="38"/><circle r="29" fill="none" stroke-width="1.6" opacity=".45"/>' : fo === "firkantet" ? '<rect x="-35" y="-35" width="70" height="70" rx="10"/><rect x="-26" y="-26" width="52" height="52" rx="6" fill="none" stroke-width="1.6" opacity=".45"/>' : '<path d="M0 -40 Q4 -40 7 -35 L42 28 Q44 36 35 36 L-35 36 Q-44 36 -42 28 L-7 -35 Q-4 -40 0 -40z"/><path d="M0 -24 L29 28 L-29 28z" fill="none" stroke-width="1.6" opacity=".45"/>'}</g>${h.map(([a, b]) => `<circle cx="${a}" cy="${b * (ned ? .8 : 1) + ned * 1.3}" r="5" fill="#2b2250"/>`).join("")}</g>`; };
const beskriv = ([f, fo, st, hu]) => `${st} ${f} ${fo} knapp med ${hu === 2 ? "to" : "fire"} hull`, kb = k => ({ f: F.svg(100, 100, knapp(k), { maks: 88, alt: beskriv(k) }), ord: beskriv(k) }), sett = (l, a) => l.map(x => x[a]);
const alle = []; for (const f in KF) for (const fo of FO) for (const s of ST) for (const h of HU) alle.push([f, fo, s, h]);
const V_ = [Object.keys(KF), FO, ST, HU], FLERE = { "rød": "røde", "blå": "blå", gul: "gule", "grønn": "grønne", rund: "runde", firkantet: "firkantede", trekantet: "trekantede", stor: "store", liten: "små", 2: "to hull", 4: "fire hull" }, ETTER = ["farge", "form", "størrelse", "antall hull"];
// En haug med knapper i en ramme
const haug = (l, x, b, h, tekst) => { const kol = Math.max(2, Math.round(Math.sqrt(l.length * b / h))), rader = Math.ceil(l.length / kol), dx = b / kol, dy = h / rader, k = Math.min(dx, dy) / 92; return `<rect x="${x}" y="4" width="${b}" height="${h + (tekst ? 30 : 0)}" rx="16" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2"/>` + l.map((z, i) => knapp(z, x + dx * (i % kol + .5), 4 + dy * (Math.floor(i / kol) + .5), k)).join("") + (tekst ? F.tx(x + b / 2, h + 24, tekst, { s: 20, v: 800 }) : ""); };
const toHauger = (A, B, ta = "A", tb = "B") => F.svg(380, 190, haug(A, 4, 182, 150, ta) + haug(B, 194, 182, 150, tb), { maks: 400, alt: "To grupper med knapper" }), enHaug = l => F.svg(380, 190, haug(l, 4, 372, 182), { maks: 400, alt: "En haug med knapper" });
// To grupper som bare skilles av egenskap nummer a
const grupper = (r, a, ant) => { for (;;) { const [x, y] = r.trekk(V_[a], 2), A = r.trekk(alle.filter(k => k[a] === x), ant), B = r.trekk(alle.filter(k => k[a] === y), ant); if ([0, 1, 2, 3].every(i => i === a || (new Set(sett(A, i)).size > 1 && new Set(sett(B, i)).size > 1))) return [x, y, A, B]; } };
// Virkelige ting i to kurver
const KURVER = [
  ["Lever", "Lever ikke", ["d:katt katt", "p:lovetann løvetann", "d:maur maur", "🌳 tre", "d:laks laks", "p:gress gress"], ["🪨 stein", "🚗 bil", "🧸 bamse", "🥄 skje", "☁️ sky", "🔑 nøkkel"], "Dyr og planter lever. De trenger næring, og de vokser.", "Kan den vokse og bli større av seg selv?", [1, 2, 3, 4]],
  ["Dyr", "Planter", ["d:rev rev", "d:marihone marihøne", "d:frosk frosk", "d:torsk torsk", "d:snegle snegle"], ["p:bjork bjørk", "p:lovetann løvetann", "p:gress gress", "p:blaklokke blåklokke", "p:gran gran"], "Dyr spiser mat. Planter lager maten sin selv med lys fra sola.", "Har den røtter i jorda?", [1, 2]],
  ["Til å spise", "Ikke til å spise", ["m:eple eple", "m:brod brød", "m:gulrot gulrot", "m:ost ost", "m:egg egg"], ["🧼 såpe", "🖍️ fargestift", "🪨 stein", "t:viskelaer viskelær", "🔑 nøkkel"], "Vi spiser bare det vi er sikre på er mat.", "Ville du funnet den på matbordet?", [1, 2]],
  ["Har hjul", "Har ikke hjul", ["🚗 bil", "🚲 sykkel", "🛴 sparkesykkel", "🚌 buss", "🛹 rullebrett"], ["⛵ båt", "🛷 kjelke", "🎿 ski", "🪑 stol", "🛶 kano"], "Hjul gjør at ting ruller lett på bakken.", "Ruller den?", [1, 2]],
  ["Magnetisk", "Ikke magnetisk", ["t:spiker spiker", "t:binders binders"], ["t:trepinne trepinne", "t:viskelaer viskelær", "t:stein stein", "t:korkpropp kork", "t:kobbertrad kobbertråd", "t:nokkel messingnøkkel"], "Magneten trekker på jern og stål. Spikeren og bindersen er av stål.", "Tenk på hva som henger fast på magneten.", [3, 4, 5]],
  ["Flyter", "Synker", ["t:badeand badeand", "t:korkpropp kork", "t:trepinne trepinne", "m:eple eple"], ["t:stein stein", "t:spiker spiker", "t:glasskule glasskule", "t:binders binders", "t:nokkel nøkkel"], "Tre, kork, epler og badeender flyter. Stein, glass og metall synker.", "Tenk på hva som skjer når du slipper den i badekaret.", [2, 3, 4, 5]],
  ["Fra naturen", "Laget av folk", ["🪨 stein", "🍂 blad", "p:gran/frukt kongle", "🪶 fjær", "🐚 skjell"], ["🥄 skje", "📕 bok", "🧸 bamse", "🚲 sykkel", "🔑 nøkkel"], "Steiner, blader og kongler finner vi ute. Skjeer og bøker har noen laget.", "Kan du finne den i skogen eller på stranda?", [3, 4, 5]]
];
const FLYT = ["badeand", "korkpropp", "trepinne", "eple"], SYNK = ["stein", "spiker", "glasskule", "nokkel"], navnT = k => k === "eple" ? "eplet" : { badeand: "badeanda", korkpropp: "korken", trepinne: "trepinnen", stein: "steinen", spiker: "spikeren", glasskule: "glasskula", nokkel: "nøkkelen" }[k];
const L = Q(`
12 # # Hva betyr det å **sortere**? # å legge ting som er like, sammen # å kaste alt i en stor haug / å gjemme alle tingene / å telle til ti # Vi sorterer sokker, leker og søppel. Da er det lett å finne igjen ting.
2 # # {N} rydder rommet. Hvor bør klossene ligge? # sammen med de andre klossene # sammen med sokkene / spredt over hele gulvet / oppi vasken # Når like ting ligger sammen, finner vi dem lett.
2 # # Hvor legger vi en ren gaffel på kjøkkenet? # 🍴 med de andre gaflene # 🧦 med sokkene / 🧸 med bamsene / 📕 med bøkene # Vi sorterer hjemme hver dag: gafler for seg og skjeer for seg.
3 # # Hvorfor sorterer vi søppelet? # Da kan det bli til nye ting. # Da blir søppelet mye tyngre. / Da lukter det av hele huset. / Da kan vi kaste enda mer. # Papir kan bli til nytt papir. Glass kan bli til nytt glass.
3 # # {N} har sortert steiner i to hauger: lyse og mørke. Hva har {N} sett på? # fargen # hvor tunge de er / hvor de kommer fra / hvor glatte de er # Lys og mørk sier noe om fargen.
4 # # En rev, en gulrot og en maur skal sorteres i «dyr» og «planter». Hvor mange dyr er det? # to # én / tre / ingen # Reven og mauren er dyr. Gulrota er en plante.
4 # # {N} vil sortere sokkene så det blir lett å finne to like. Hva er lurest å se på? # farge og størrelse # hvem som har strikket dem / hvor lenge de har ligget der / hvor mange de er # To like sokker har samme farge og samme størrelse.
4 # # Hvor hører flaggermusa hjemme: blant fuglene eller blant pattedyrene? # hos pattedyrene # hos fuglene, for den flyr ~ Flaggermusa flyr, men den har pels og ikke fjær. / hos fiskene / hos insektene # Flaggermusa har pels, og ungene drikker melk. Derfor er den et pattedyr.
4 # d:edderkopp # Insekter har seks bein. Er edderkoppen et insekt? # Nei, den har åtte bein. # Ja, den har seks bein. / Ja, for den er liten. / Nei, den har fire bein. # Tell beina på bildet: Det er åtte. Edderkoppen er i en egen gruppe.
5 # # {N} og en venn sorterer de samme knappene. De får ulike hauger. Hva kan ha skjedd? # De har sett på hver sin egenskap. # Én av dem må ha gjort feil. ~ Begge kan ha rett. Det finnes mange måter å sortere på. / Knappene har byttet farge. / Noen av knappene er borte. # Den ene så kanskje på farge og den andre på form. Begge måtene er riktige.
5 # # {N} har en haug med «ting som ruller». Hva er den beste måten å finne ut hvor en ny ting hører til? # prøve om den ruller # se om den er blå / spørre hvor gammel den er / kaste den opp i lufta # Vi prøver det som regelen handler om.
5 # # Hvor kan du legge en blå, rund knapp hvis haugene heter «blå» og «runde»? # den passer i begge # bare i haugen med blå / bare i haugen med runde / ingen av stedene # Knappen er både blå og rund. Da må vi lage en ny regel, eller la haugene overlappe.
5 # # {N} sorterer dyr i «har pels» og «har ikke pels». Hvilke havner i haugen uten pels? # d:frosk frosk + d:laks laks + d:snegle snegle # d:rev rev / d:mus mus / d:hare hare # Reven, musa og haren er pattedyr med pels. Frosken, laksen og snegla har ikke pels.
`);
const G = [
  [[1, 2], 5, (r, n) => { const a = n === 1 ? r.av([0, 1]) : r.av([1, 2, 3]), [x, y] = r.trekk(V_[a], 2), fast = r.av(alle), lik = k => n === 2 || (a === 0 ? k[2] === fast[2] && k[3] === fast[3] : k[0] === fast[0] && k[3] === fast[3]), A = r.trekk(alle.filter(k => k[a] === x && lik(k)), n === 1 ? 2 : 3), B = r.trekk(alle.filter(k => k[a] === y && lik(k)), n === 1 ? 2 : 3); return SO(r, `Sorter knappene etter **${ETTER[a]}**.`, [stor1(String(FLERE[x])), stor1(String(FLERE[y]))], r.bland([...A.map(k => [kb(k), 0]), ...B.map(k => [kb(k), 1])]), { t: `Nå har du sortert etter ${ETTER[a]}. ${a === 3 ? "Den ene gruppa har to hull, og den andre har fire." : `I den ene gruppa er alle ${FLERE[x]}. I den andre er alle ${FLERE[y]}.`}`, f: toHauger(A, B, stor1(String(FLERE[x])), stor1(String(FLERE[y]))) }, `Se bare på ${["fargen", "formen", "størrelsen", "hullene"][a]}.`); }],
  [[1, 2, 3], 4, (r, n) => { for (;;) { const a = r.av(n === 1 ? [0, 1] : [0, 1, 2, 3]), u = r.av(alle), v = r.av(V_[a].filter(x => x !== u[a])), tre = n === 1 ? null : r.trekk(alle.filter(k => k[a] === v), 3), like = n === 1 ? [0, 1, 2].map(() => { const k = [...u]; k[a] = v; return k; }) : tre; if (n === 1) { const b = [0, 1, 2, 3].filter(i => i !== a && i !== (a === 0 ? 1 : 0)); like.forEach((k, i) => { k[b[0]] = V_[b[0]][i % 2]; k[b[1]] = V_[b[1]][i < 2 ? 0 : 1]; }); } const fire = [...like, u]; if (![0, 1, 2, 3].every(i => i === a || fire.every(k => fire.filter(z => z[i] === k[i]).length !== 3) )) continue; if (new Set(fire.map(String)).size < 4) continue; return V(r, "Hvilken knapp passer **ikke** sammen med de andre?", kb(u), like.map(kb), { t: a === 3 ? `De tre andre har ${FLERE[v]}. Denne har ${FLERE[u[3]]}.` : `De tre andre er ${FLERE[v]}. Denne er ${u[a]}.`, f: toHauger(like, [u], "like", "passer ikke") }, `Se på ${["fargen", "formen", "størrelsen", "hullene"][a]}.`, { les: "Hvilken knapp passer ikke sammen med de andre?" }); } }],
  [[2, 3, 4], 5, (r, n) => { const a = r.hel(0, 3), [x, y, A, B] = grupper(r, a, n === 2 ? 3 : 4); return V(r, "Hvordan er knappene sortert?", `etter ${ETTER[a]}`, ETTER.filter((_, i) => i !== a).map(z => `etter ${z}`), { t: a === 3 ? `Alle i A har ${FLERE[x]}. Alle i B har ${FLERE[y]}.` : `Alle i A er ${FLERE[x]}. Alle i B er ${FLERE[y]}.`, f: toHauger(A, B) }, "Se på gruppe A først. Hva er likt for alle?", { fig: toHauger(A, B) }); }],
  [[4, 5], 4, (r, n) => { const a = r.hel(0, 3), [x, y, A, B] = grupper(r, a, 4), brukt = new Set([...A, ...B].map(String)), ny = r.av(alle.filter(k => (k[a] === x || k[a] === y) && !brukt.has(String(k)))), g = ny[a] === x ? "A" : "B"; return V(r, "Finn regelen. Hvilken gruppe passer den nye knappen i?", `gruppe ${g}`, [`gruppe ${g === "A" ? "B" : "A"}`, "begge gruppene", "ingen av dem"], { t: `Knappene er sortert etter ${ETTER[a]}. Den nye ${a === 3 ? "har " + FLERE[ny[3]] : "er " + ny[a]}, så den passer i gruppe ${g}.`, f: toHauger(g === "A" ? [...A, ny] : A, g === "B" ? [...B, ny] : B) }, "Hva er likt for alle i gruppe A? Og i gruppe B?", { fig: F.svg(380, 290, haug(A, 4, 182, 150, "A") + haug(B, 194, 182, 150, "B") + `<g transform="translate(140 194)"><rect width="100" height="92" rx="16" fill="var(--kort)" stroke="${FARGE.ink}" stroke-width="3" stroke-dasharray="7 6"/>${knapp(ny, 50, 46, .95)}</g>`, { maks: 400, alt: "To grupper med knapper og en ny knapp under" }) }); }],
  [[3, 4, 5], 4, (r, n) => { const [a, b] = r.trekk([0, 1, 2, 3], 2).sort(), m = r.av(alle), ja = r.trekk(alle.filter(k => k[a] === m[a] && k[b] === m[b]), n === 3 ? 2 : 3), en = r.trekk(alle.filter(k => k[a] === m[a] && k[b] !== m[b]), n === 5 ? 2 : 1), to = r.trekk(alle.filter(k => k[a] !== m[a] && k[b] === m[b]), n === 3 ? 1 : 2), ord = i => i === 3 ? `har ${FLERE[m[3]]}` : `er ${FLERE[m[i]]}`; return FL(r, `Finn alle knappene som **${ord(a)} og ${b === 3 ? ord(b) : FLERE[m[b]]}**.`, ja.map(kb), [...en, ...to].map(kb), { t: "Begge delene må stemme på en gang.", f: enHaug(ja) }, `Finn først alle som ${ord(a)}. Så ser du på resten.`, { les: `Finn alle knappene som ${ord(a)} og ${b === 3 ? ord(b) : FLERE[m[b]]}.` }); }],
  [[1, 2, 3, 4, 5], 5, (r, n) => { const [ka, kb2, A, B, los, hint] = r.av(KURVER.filter(k => k[6].includes(n))); return TO(r, "Legg i riktig kurv.", [ka, kb2], A, B, Math.min(4 + n, 7), los, hint); }],
  [[2, 3], 3, (r, n) => { const fly = r.sjanse(.5), S = fly ? FLYT : SYNK; if (n === 2) { const k = r.av(S); return TR(`Hvor er **${navnT(k)}**? Trykk på den. Ser du om den flyter eller synker?`, "flytsynk", k, { t: `${stor1(navnT(k))} ${fly ? "flyter. Den ligger øverst i vannet" : "synker. Den ligger på bunnen"}.`, f: F.bilde("flytsynk", { navn: [k] }) }, "Det som flyter, er øverst. Det som synker, er på bunnen."); } return TR(`Trykk på **alle** tingene som **${fly ? "flyter" : "synker"}**.`, "flytsynk", S, { t: `${stor1(og(S.map(navnT)))} ${fly ? "flyter" : "synker"}.`, f: F.bilde("flytsynk", { navn: S }) }, fly ? "De som flyter, ligger øverst i vannet." : "De som synker, ligger på bunnen.", { o: { demp: false } }); }],
  [[3, 4, 5], 3, (r, n) => { const M = ["spiker", "binders"], I = ["nokkel", "kobbertrad", "trepinne", "korkpropp", "stein", "glasskule", "viskelaer"], ja = r.sjanse(.6), ting = r.av(ja ? M : I); return { type: "sim", sim: "materialtest", start: { test: "magnet", ting: r.av(ja ? I : M) }, sp: ja ? "Bytt ting til du finner en som **henger på magneten**." : "Bytt ting til du finner en som **ikke** henger på magneten.", maal: { magnetisk: [ja ? 1 : 0, ja ? 1 : 0] }, riktige: { test: "magnet", ting }, vis: ["ting"], losning: ja ? "Spikeren og bindersen henger fast. De er av stål." : `For eksempel ${F.ting.navn[ting]}. Magneten trekker bare på jern og stål.`, hint: "Magneten trekker på jern og stål." }; }],
  [[3, 4, 5], 3, (r, n) => { const a = r.hel(0, 3), l = r.trekk(alle, n + 5), x = r.av(sett(l, a)), s = l.filter(k => k[a] === x).length; return { type: "tall", sp: a === 3 ? `Hvor mange knapper har **${FLERE[x]}**?` : `Hvor mange knapper er **${FLERE[x]}**?`, fig: enHaug(l), svar: s, losning: { t: `Det er ${s === 1 ? "én knapp" : tallord(s) + " knapper"} som ${a === 3 ? "har" : "er"} ${s === 1 && a < 3 ? x : FLERE[x]}.`, f: toHauger(l.filter(k => k[a] === x), l.filter(k => k[a] !== x).length ? l.filter(k => k[a] !== x) : [], "disse", "ikke disse") }, hint: "Pek på én knapp om gangen og tell." }; }]
];
ferdighet({
  id: "nf1-sortere", fag: "natur", trinn: 1, kap: "Ting og stoffer", navn: "Sortere ting", ikon: "🗂️", om: "Finn det som er likt, og lag dine egne grupper.",
  forklar: () => { const S = [["rød", "rund", "stor", 2], ["rød", "firkantet", "liten", 4], ["rød", "trekantet", "stor", 4], ["blå", "rund", "liten", 4], ["blå", "firkantet", "stor", 2], ["blå", "trekantet", "liten", 2]], ta = (a, v) => S.filter(k => k[a] === v); return [
    { t: "Her er en haug med knapper. Hva er likt? Hva er ulikt?", f: enHaug([S[0], S[4], S[2], S[3], S[1], S[5]]) },
    { t: "Vi kan **sortere** dem etter **farge**. Røde for seg og blå for seg.", f: toHauger(ta(0, "rød"), ta(0, "blå"), "Røde", "Blå") },
    { t: "Vi kan også sortere etter **størrelse**. De samme knappene får nye grupper!", f: toHauger(ta(2, "stor"), ta(2, "liten"), "Store", "Små") },
    { t: "Det finnes ikke bare én riktig måte. Men alle i gruppa må ha noe som er **likt**.", f: rad(["🎨 farge", "🔺 form", "📏 størrelse"]) },
    { t: "Vi kan sortere ting etter hva de gjør i vann. Trykk på tingene og hør om de flyter eller synker.", f: F.bilde("flytsynk", { utforsk: true }) },
    { t: "Hva henger på magneten? Det gjør ting av jern og stål. Andre ting henger ikke fast.", f: F.bilde("magnettest", { navn: ["spiker", "binders"] }) },
    { t: "Forskere sorterer dyr og planter også. Da er det lettere å bli kjent med dem.", f: rad(["d:kraake fugl", "d:rev pattedyr", "d:laks fisk", "p:bjork plante"]) },
    { t: "**Prøv selv:** Finn ti småting hjemme eller ute. Lag to grupper. Klarer noen andre å gjette regelen din?", f: rad(["🔑", "🧦", "🪨", "🍂", "→", "❓ regelen"]) }
  ]; },
  oppgave: blanding(L, G, "Se på én ting om gangen. Hva er likt?", .22)
});
}
}
