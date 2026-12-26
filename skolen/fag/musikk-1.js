/* Læringsportalen Skolen: musikk, 1. trinn, del 1 (lytt og lag lyd, puls og rytme). Formatet står i OPPSKRIFT.md, og planen i plan/musikk-1.js.
   Mange på 1. trinn leser bare enkle ord. Derfor har nesten alle svar et bilde eller en lyd, og «les» leser både spørsmålet og svarene høyt. */
{
/* ---------- Hjelpere (de samme står i musikk-1.js og musikk-1b.js) ----------
   Bilder skrives som «slag:navn»: i:gitar (instrument), l:sterk (lydmerke: løve, mus, hare …), d:hopp (danser), k:klapp (kroppslyd), s:piano (en som spiller), y:ku (dyr) og g:baller/121 (tegnet her).
   Emojier skrives som de er. Et svar er «bilde ord», bare «ord» eller bare «bilde» (da leses navnet uten at det står der).
   Q  grader # bilde over svaret («!» foran: bare i løsningen) # spørsmål # svar (flere: «a + b») # feil / feil ~ kommentar til den feilen # forklaring # hint      {N} blir et navn
   hvem  hvert dyr har sin lyd, og barnet velger dyret. Derfor kan oppgavene løses uten å lese. */
const NAVN = ["Ali", "Mia", "Noor", "Emil", "Sara", "Jonas", "Amina", "Ella", "Nils", "Maja", "Áilu", "Elle", "Kim", "Linh", "Adam", "Ida", "Tiril", "Yusuf", "Olav", "Zara", "Mikkel", "Hanna", "Iben", "Samir"];
const DYR = { "🐻": "bjørnen", "🐰": "kaninen", "🦊": "reven", "🐨": "koalaen", "🐱": "katten", "🐶": "hunden", "🐷": "grisen", "🐼": "pandaen", "🐵": "apen", "🐯": "tigeren" };
const TIT = id => F.SANGER[id].t.replace(/ \([^)]*\)$/, ""), stor1 = s => s[0].toUpperCase() + s.slice(1), ganger = (s, n) => Array(n).fill(s).join(" ");
// Egne tegninger. baller/1210: ta er én stor ball, ti-ti er to små, 0 er stille. streker/LKK: lange og korte lyder. hoyde/hlm: lyse toner høyt oppe, mørke nede. vokse og tett: opp, ned eller likt
const EGNE = {
  baller: (k, b) => { const W = 58, l = [...k]; return F.svg(l.length * W + 4, 66, l.map((c, i) => { const x = 2 + i * W, m = x + W / 2; return `<rect x="${x + 2}" y="3" width="${W - 4}" height="60" rx="12" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2"/>` + (c === "1" ? `<circle cx="${m}" cy="33" r="20" fill="#1c62b8" stroke="#fff" stroke-width="1.5"/>` : c === "2" ? `<circle cx="${m - 13}" cy="33" r="11" fill="#d9480f" stroke="#fff" stroke-width="1.5"/><circle cx="${m + 13}" cy="33" r="11" fill="#d9480f" stroke="#fff" stroke-width="1.5"/>` : ""); }).join(""), { alt: "Rytme tegnet med baller", maks: Math.min(b * 1.5, l.length * 74) }); },
  streker: (k, b) => { let x = 8, s = ""; for (const c of k) { const w = c === "L" ? 74 : 20; s += `<rect x="${x}" y="16" width="${w}" height="20" rx="10" fill="${c === "L" ? "#1b7f3b" : "#d9480f"}"/>`; x += w + 16; } return F.svg(x - 8, 52, s, { alt: "Lyder tegnet med streker og prikker", maks: Math.min(b * 1.5, x) }); },
  hoyde: (k, b) => { const l = [...k], W = 46; return F.svg(l.length * W + 16, 118, `<rect x="2" y="2" width="${l.length * W + 12}" height="114" rx="12" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2"/><path d="M8 59h${l.length * W}" stroke="${FARGE.ink}" stroke-width="1.5" stroke-dasharray="4 6" opacity=".5"/>` + l.map((c, i) => `<circle cx="${8 + W * (i + .5)}" cy="${{ h: 24, m: 59, l: 94 }[c]}" r="15" fill="${{ h: "#f2b400", m: "#1b7f3b", l: "#3b3fa0" }[c]}" stroke="${FARGE.ink}" stroke-width="2"/>`).join(""), { alt: "Toner tegnet høyt og lavt", maks: Math.min(b * 1.4, l.length * 60 + 16) }); },
  vokse: (k, b) => { const R = { opp: [6, 11, 17, 24], ned: [24, 17, 11, 6], likt: [15, 15, 15, 15] }[k]; return F.svg(220, 60, R.map((q, i) => `<circle cx="${30 + i * 53}" cy="30" r="${q}" fill="#1c62b8" stroke="#fff" stroke-width="1.5"/>`).join(""), { alt: "Prikker", maks: b * 1.4 }); },
  rot: (l, b) => F.svg(130, 84, [...l].map((c, i) => c === "x" ? `<rect x="${7 + i * 15}" y="20" width="9" height="44" rx="4" fill="#d9480f"/>` : "").join(""), { alt: "Slag på rad", maks: b }),
  tett: (k, b) => { const X = { opp: [0, 58, 104, 138, 162, 180, 194, 206], ned: [0, 12, 26, 44, 68, 102, 148, 206], likt: [0, 29, 59, 88, 118, 147, 177, 206] }[k]; return F.svg(230, 44, X.map(x => `<rect x="${x + 7}" y="6" width="9" height="32" rx="4" fill="#d9480f"/>`).join(""), { alt: "Slag på rad", maks: b * 1.4 }); }
};
const BI = {
  i: (k, b) => F.instrument(k, { b }), l: (k, b) => F.lydmerke(k, { b, alt: "Tegning av en lyd" }), d: (k, b) => F.danser(k, { b, navn: false, anim: false }), k: (k, b) => F.kropp(k, { b, navn: false, anim: false }), s: (k, b) => F.spiller(k, { b, alt: "En som spiller" }), y: (k, b) => F.dyr(k, { b }),
  b: (k, b) => F.bilde(k, { maks: b > 200 ? 400 : b, alt: "Tegning", anim: b > 200 }), g: (k, b) => { const [a, q] = k.split("/"); return EGNE[a](q, b); }
};
const TOK = /^([a-z]):([\wæøå/.-]+)$/i, erBilde = t => TOK.test(t) || /^[\d#*]\uFE0F?\u20E3$/.test(t) || /\p{Extended_Pictographic}/u.test(t) && !/[a-zæøå]/i.test(t);
const em = (e, s = 62) => F.svg(92, 84, `<text x="46" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: 120 });
const bildet = (t, b = 130) => { const m = TOK.exec(t); return m ? BI[m[1]](m[2], b) : em(t); };
const INAVN = { altsaks: "en saksofon", floyte: "ei tverrfløyte", blokkfloyte: "ei blokkfløyte", piccolo: "ei piccolofløyte", harpe: "ei harpe", kubjelle: "ei kubjelle", skarptromme: "ei skarptromme", maracas: "maracas", claves: "to trepinner", bongotrommer: "bongotrommer", pauker: "pauker", rorklokker: "rørklokker", basstromme: "ei basstromme" };   // navnene vi bruker på 1. trinn
const inavn = k => INAVN[k] || (v => (v.art ? v.art + " " : "") + (v.vis || v.navn))(F.INSTRUMENTER[k]);
const ordFor = t => { const m = TOK.exec(t); if (!m) return ""; const [, s, k] = m; return s === "i" ? inavn(k) : s === "l" ? F.LYDMERKER[k] : s === "k" ? F.KROPPSLYDER[k] : s === "d" ? F.POSITURER[k][0] : s === "y" ? `${F.dyrinfo[k].art} ${F.dyrinfo[k].navn}` : ""; };
const bit = s => { if (typeof s !== "string") return s; const i = s.indexOf(" "), a = i < 0 ? s : s.slice(0, i), t = i < 0 ? "" : s.slice(i + 1).trim(); if (!erBilde(a)) return s; const f = bildet(a), o = ordFor(a); return t ? { f, t, ord: t } : o ? { f, ord: o } : { f }; };   // «ord» leses når barnet trykker på bildet
const ordet = x => typeof x === "string" ? x : x.t || x.ord || "";
const bredde = t => [...t].reduce((s, c) => s + (/[mwæMW]/.test(c) ? 1.5 : /[ijlt.,!' ]/.test(c) ? .6 : 1), 0);
// Bilder på rad med ord under: rad(["k:klapp klapp", "→", "k:tramp tramp"]). Uten ord blir kortene uten tekst. kol: så mange på hver linje
const rad = (l, { b = 104, h = 92, s = 20, p = .35, d = .1, anim = true, kol = 4 } = {}) => {
  const tekst = l.some(k => / /.test(k)), H = h + (tekst ? 38 : 8); let x = 4, y = 0, n = 0, ut = "", bred = 0;
  l.forEach((k, i) => {
    const m = k.indexOf(" "), a = m < 0 ? k : k.slice(0, m), t = m < 0 ? "" : k.slice(m + 1), inn = g => anim ? A.inn(g, d + i * p) : g;
    if (!erBilde(a)) { ut += inn(F.tx(x + 15, y + 4 + h / 2 + 12, k, { s: 32 })); x += 32; bred = Math.max(bred, x); return; }
    if (n === kol) { n = 0; x = 4; y += H + 4; } n++;
    const w = Math.max(b, bredde(t) * s * .58 + 18), pad = 6;
    const g = TOK.test(a) ? bildet(a, 100).replace(/^<svg viewBox="([^"]+)"[^>]*>/, (_, v) => { const [, , vb, vh] = v.split(" ").map(Number), m = Math.min((w - 2 * pad) / vb, (h - 2 * pad) / vh); return `<svg x="${rd(x + w / 2 - vb * m / 2)}" y="${rd(y + 4 + h / 2 - vh * m / 2)}" width="${rd(vb * m)}" height="${rd(vh * m)}" viewBox="${v}">`; }) : `<text x="${rd(x + w / 2)}" y="${rd(y + 4 + h / 2 + 20)}" font-size="56" text-anchor="middle">${a}</text>`;
    ut += inn(`<rect x="${rd(x)}" y="${rd(y + 4)}" width="${rd(w)}" height="${h + (tekst ? 30 : 0)}" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2"/>${g}${t ? F.tx(x + w / 2, y + h + 24, t, { s, v: 800 }) : ""}`); x += w + 8; bred = Math.max(bred, x);
  });
  return F.svg(bred - 4, y + H, ut, { maks: Math.min(560, bred * 1.25) });
};
const figuren = e => { const l = e.split(" "); return l.length > 1 ? rad(l, { anim: false }) : bildet(l[0], /^b:/.test(l[0]) ? 300 : 190); };
// «les» leser både spørsmålet og svarene, for dem som ikke leser ennå
const lest = (sp, l) => [String(sp).replace(/\*\*/g, ""), ...l.map(ordet).filter(Boolean).map(x => /[.!?»]$/.test(x) ? x : x + ".")].join(" ");
const nokk = x => typeof x === "object" ? JSON.stringify(x) : String(x);
const V = (r, sp, svar, feil, losning, hint, mer = {}) => { const hvis = {}, s = bit(svar), f = feil.map(x => { if (typeof x !== "string") return x; const [a, k] = x.split(" ~ "), b = bit(a.trim()); if (k) hvis[nokk(b)] = k.trim(); return b; }), l = r.bland([s, ...f]); return { type: "valg", sp, valg: l, svar: s, losning, hint, ...(Object.keys(hvis).length ? { hvis } : {}), ...mer, les: lest(mer.les || sp, mer.stum ? [] : l) }; };
const FL = (r, sp, ja, nei, losning, hint, mer = {}) => { const a = ja.slice(0, 3).map(bit), b = nei.slice(0, Math.max(1, 4 - a.length)).map(bit); return { type: "flervalg", sp, riktige: a, feil: b, losning, hint, ...mer, les: lest(mer.les || sp, r.bland([...a, ...b])) }; };
const SO = (r, sp, kurver, ting, losning, hint, mer = {}) => { const t = ting.map(([x, k]) => [bit(x), k]); return { type: "sorter", sp, kurver, ting: t, les: lest(sp, [...kurver.map(k => k.replace(/^\P{L}+/u, "")), ...t.map(x => x[0])]), losning, hint, ...mer }; };
const abc = l => l.map(ordet).filter(Boolean).sort((a, b) => a.localeCompare(b, "nb"));   // så lesingen ikke røper rekkefølgen
const RE = (sp, svar, losning, hint, mer = {}) => { const s = svar.map(bit); return { type: "rekke", sp, svar: s, losning, hint, ...mer, les: lest(mer.les || sp, abc(s)) }; };
const PA = (sp, par, losning, hint, mer = {}) => { const p = par.map(q => q.map(bit)); return { type: "par", sp, par: p, les: lest(sp, [...p.map(q => q[0]), ...abc(p.map(q => q[1]))]), losning, hint, ...mer }; };
const TA = (sp, svar, losning, hint, mer = {}) => ({ type: "tall", sp, svar, losning, hint, ...mer });
const SL = (sp, svar, bpm, losning, hint, mer = {}) => ({ type: "taktslag", sp, svar, takt: "4/4", bpm, tol: .18, skjul: true, baller: true, losning, hint, ...mer });   // trommeslag. Litt romslig, for det er seksåringer som slår, og høyst åtte slag. Rytmen vises med baller, for noter lærer de på 2. trinn
// To kurver fylt fra to lister. Hver ting er «bilde ord»
const TO = (r, sp, kurver, A1, B1, antall, losning, hint, mer) => { const na = Math.max(1, Math.min(antall - 1, r.hel(Math.floor(antall / 2), Math.ceil(antall / 2)))), a = r.trekk(A1, Math.min(na, A1.length)), b = r.trekk(B1, Math.min(antall - na, B1.length)); return SO(r, sp, kurver, r.bland([...a.map(x => [x, 0]), ...b.map(x => [x, 1])]), typeof losning === "function" ? losning(a, b) : losning, hint, mer); };
const Q = s => s.trim().split("\n").map(l => { const [g, e, sp, a, b, los, hint] = l.split("#").map(x => x.trim()); if (!los) throw new Error("Linjen mangler noe: " + l); return { g, e, sp, a, b: b.split(" / "), los, hint }; });
const spor1 = (r, q, hint) => {
  const N = r.av(NAVN), S = x => String(x || "").replace(/\{N\}/g, N), bare = q.e.startsWith("!"), e = q.e.replace(/^!/, ""), fig = e && !bare ? figuren(e) : undefined, ja = S(q.a).split(" + ");
  const s0 = bit(ja[0]), losning = { t: S(q.los), f: e ? (fig || figuren(e)) : s0.f && ja.length < 2 ? s0.f : undefined }; if (!losning.f) delete losning.f;
  const h = S(q.hint) || hint, mer = fig ? { fig } : {};
  return ja.length > 1 ? FL(r, S(q.sp), ja, q.b.map(S), losning, h, mer) : V(r, S(q.sp), ja[0], q.b.map(S), losning, h, mer);
};
// Blander linjene (L) med oppgaver som lages (G: [[grader, vekt, (r, n) => oppgave], …]). «p» er andelen fra linjene.
const blanding = (L, G, hint, p = .4) => (n, r) => {
  const l = L.filter(q => q.g.includes(n)), g = G.filter(x => x[0].includes(n)); if (l.length && (!g.length || r.tall() < p)) return spor1(r, r.av(l), hint);
  let t = r.tall() * g.reduce((a, x) => a + x[1], 0); for (const x of g) if ((t -= x[1]) < 0) return x[2](r, n); return g[g.length - 1][2](r, n);
};
/* ---------- Musikk ----------
   lyder: [[stykke, hortekst], …]. Hvert dyr får sin lyd i tilfeldig rekkefølge. {S} i løsningen blir dyret som er svaret. */
const dyrene = (r, lyder) => { const d = r.trekk(Object.keys(DYR), lyder.length), k = r.bland(lyder.map((_, i) => i)); return { d, dyr: i => d[k.indexOf(i)], hor: k.map(i => lyder[i][0]), hortekst: k.map((i, j) => `${d[j]} ${lyder[i][1]}`).join("  ") }; };
const hvem = (r, sp, lyder, losning, hint, mer = {}) => { const D = dyrene(r, lyder), s = D.dyr(0), S = x => x.replace(/\{S\}/g, stor1(DYR[s])), v = D.d.map(e => ({ f: em(e), t: DYR[e], ord: DYR[e] })); return { type: "valg", sp, hor: D.hor, hornavn: D.d, hortekst: D.hortekst, valg: v, svar: v[D.d.indexOf(s)], les: lest(sp, []), losning: { t: S(losning), f: F.lyder(D.hor, { navn: D.d }) }, hint, ...mer }; };
// Dyrene i rekkefølge: den første lyden i lista skal først
const paaRekke = (r, sp, lyder, losning, hint, mer = {}) => { const D = dyrene(r, lyder), sv = lyder.map((_, i) => D.dyr(i)); return { type: "rekke", sp, hor: D.hor, hornavn: D.d, hortekst: D.hortekst, svar: sv.map(e => ({ f: em(e), t: DYR[e], ord: DYR[e] })), les: lest(sp, []), losning: { t: losning.replace(/\{R\}/g, sv.map(e => DYR[e]).join(", ")), f: F.lyder(lyder.map(x => x[0]), { navn: sv }) }, hint, ...mer }; };
const aatte = p => [...p].map(c => c + ".").join("");   // åttedeler («x.xx») til sekstendeler
const kl = p => [...p].map(c => c === "." ? "–" : "👏").join(" ");   // klapp som tekst, for den som ikke kan høre
const vis2 = (f, s) => f + s;   // tegning og lydknapp i samme steg
const SANG = (id, v = {}) => { const s = F.sangstykke(id, { takter: [1, 4], komp: false, ...v }); if (v.s) s.spor = s.spor.map(x => ({ ...x, s: v.s })); return s; };
const hvite = (a, b) => { const l = []; for (let m = F.mus.midi(a); m <= F.mus.midi(b); m++) { const t = F.mus.tone(m); if (!t.includes("#")) l.push(t); } return l; };
// Lyder rundt oss, etterlignet med instrumenter. Alle varer åtte slag i tempo 120, så de kan settes etter hverandre. h: det man leser når man ikke kan høre. g: lyder i samme gruppe ligner for mye til å stå mot hverandre
const LY = {
  klokke: { e: "🕰️", t: "ei klokke som går", tr: { treblokkhoy: "x.......", treblokklav: "....x..." }, h: "Tikk, takk, tikk, takk.", med: "treblokker", g: "tre" },
  hest: { e: "🐎", t: "en hest som traver", tr: { treblokkhoy: "x...x...", treblokklav: "..x...x." }, h: "Klipp klopp klipp klopp klipp klopp!", med: "treblokker", g: "tre" },
  regn: { e: "🌧️", t: "regn", tr: { maracas: "oxooxoxo", treblokkhoy: "o..o..o.oo.o...o" }, h: "Dripp dripp, tss tss tss.", med: "maracas og treblokk", g: "regn" },
  torden: { e: "⛈️", t: "torden", tr: { basstromme: "X.xxxxxxooooo...", tamlav: "xx.xxx.xoxoo.o..", crash: "X..............." }, h: "BRAK! Bombombombom.", med: "basstromme og cymbal", g: "bom" },
  hjerte: { e: "❤️", t: "et hjerte som slår", tr: { basstromme: "x.o....." }, h: "Dunk-dunk … dunk-dunk …", med: "basstromme", g: "bom" },
  kirke: { e: "⛪", t: "kirkeklokker", n: "C5:2 G4:2 C5:2 G4:2", i: "rorklokker", h: "Diiing … dooong … diiing … dooong …", med: "rørklokker", g: "ding" },
  dor: { e: "🚪", t: "ei dørklokke", n: "E5:1.5 C5:2.5 E5:1.5 C5:2.5", i: "vibrafon", s: 1, h: "Ding-dong! … Ding-dong!", med: "vibrafon", g: "ding" },
  gjok: { e: "🌲", t: "en gjøk i skogen", n: "E5:.75 C5:1.75 E5:.75 C5:1.75 E5:.75 C5:2.25", i: "floyte", h: "Ko-ko … ko-ko … ko-ko …", med: "fløyte", g: "fugl" },
  fugl: { e: "🐤", t: "en fugl som kvitrer", n: "G6:.25 E6:.25 G6:.25 E6:.25 r:1 A6:.25 G6:.25 A6:.25 r:1.25 G6:.25 E6:.25 G6:.25 E6:.25 C6:.75 r:2.25", i: "piccolo", s: .6, h: "Pip-pip-pip-pip … pi-pi-pi …", med: "piccolofløyte", g: "fugl" },
  tog: { e: "🚂", t: "et tog som starter", n: "E4+G#4+B4:1 r:.5 E4+G#4+B4:1.5 r:5", i: "munnspill", s: .7, tr: { kabasa: "............X.....x....x...x..xx" }, h: "Tut tuuut! Tsjuk … tsjuk … tsjuk, tsjuk, tsjuktsjuk!", med: "munnspill og kabasa", g: "tut" },
  baat: { e: "🚢", t: "ei skipsfløyte", n: "F2:3 r:1 F2:3.5 r:.5", i: "tuba", s: 1, h: "TUUUUT! … TUUUUT!", med: "tuba", g: "tut" },
  sirene: { e: "🚒", t: "en sirene", n: ganger("A4:1 E4:1", 4), i: "trompet", s: .7, h: "Bæ-bu bæ-bu bæ-bu bæ-bu!", med: "trompet", g: "tut" },
  bie: { e: "🐝", t: "ei bie", n: ganger("E4:.25 F4:.25 F#4:.25 G4:.25 F#4:.25 F4:.25", 5) + " E4:.5", i: "fiolin", s: .6, h: "Bzzzzzz zzzzzz bzzzz.", med: "fiolin", g: "summ" },
  frosk: { e: "🐸", t: "en frosk", tr: { guiro: "x...x..........." }, h: "Kvekk kvekk … kvekk kvekk …", med: "guiro", g: "frosk" }
};
const etter = l => { const T = l.length * 32, tr = {}, spor = []; l.forEach((k, j) => { const q = LY[k]; for (const [t, m] of Object.entries(q.tr || {})) tr[t] = (tr[t] || ".".repeat(T)).slice(0, j * 32) + m.repeat(32 / m.length) + ".".repeat(T - (j + 1) * 32); if (q.n) spor.push({ n: (j ? `r:${j * 8} ` : "") + q.n + (j < l.length - 1 ? ` r:${(l.length - 1 - j) * 8}` : ""), i: q.i, s: q.s || .85 }); }); return { ...(spor.length ? { spor } : {}), ...(Object.keys(tr).length ? { tr } : {}), bpm: 120 }; };   // flere lyder etter hverandre
const lyS = k => etter([k]), lyBit = k => ({ f: em(LY[k].e), t: LY[k].t, ord: LY[k].t });
// n ulike lyder, aldri to fra samme gruppe. KLARE: de som er lettest å kjenne igjen, til grad 1
const KLARE = ["klokke", "hest", "regn", "torden", "kirke", "dor", "gjok", "fugl", "baat", "sirene", "bie"];
const lyder = (r, n, fra = Object.keys(LY)) => { const ut = [], g = new Set(); for (const k of r.bland(fra)) if (ut.length < n && !g.has(LY[k].g)) { ut.push(k); g.add(LY[k].g); } return ut; };
/* ============================================================
   Lydjakt: lyder rundt oss
   ============================================================ */
{
const L = Q(`
1 # # Hva hører vi med? # 👂 ørene # 👀 øynene / 👃 nesen / 👣 føttene # Vi hører med ørene. Lyden kommer gjennom lufta og inn i øret.
1 # 🐄 # Hvilken lyd lager kua? # mø # voff / kvekk / pip # Kua sier «mø».
1 # 🐸 # Hvilken lyd lager frosken? # kvekk # mjau / mø / bæ # Frosken sier «kvekk».
1 # 🐱 # Hvilken lyd lager katten? # mjau # voff / mø / kvekk # Katten sier «mjau».
1 # 🥁 # Hvilken lyd passer til en stor tromme? # bom # pling / pip / mjau # Den store tromma sier «bom».
12 # i:triangel # Hvilken lyd passer til et triangel? # pling # bom / kvekk / voff # Triangelet er laget av metall. Det sier «pling».
12 # # Hva sier «tikk-takk»? # 🕰️ ei klokke # 🐑 en sau / 🚗 en bil / 🌬️ vinden # Klokka sier «tikk-takk» mens den går.
12 # # Hva sier «nøff»? # 🐷 grisen # 🐴 hesten / 🐦 fuglen / 🐝 bia # Grisen sier «nøff».
12 # # Hva sier «plask»? # 💦 vann # 🍞 brød / 🌵 en kaktus / 🧦 en sokk # Når noe faller i vannet, sier det «plask».
12 # # Hva sier «bzzz»? # 🐝 ei bie # 🐢 ei skilpadde / 🐘 en elefant / 🐑 en sau # Bia slår med vingene så fort at det summer.
2 # 🤫 # Vi skal på lydjakt. Hva gjør vi først? # 🤫 er helt stille # 📣 roper høyt / 🥁 slår på tromma / 🏃 løper fort # Når vi er stille, hører vi alle de andre lydene. # Hva må til for å høre små lyder?
2 # # {N} lukker øynene på lydjakta. Hvorfor? # 👂 Da er det lettere å lytte. # 😴 Da blir det natt. / 🌧️ Da begynner det å regne. / 🍎 Da blir {N} mett. # Når vi ikke ser, legger vi bedre merke til lydene.
2 # # Hva lager ingen lyd? # 🌙 månen på himmelen # 🐕 en hund som bjeffer / 🚁 et helikopter / 🎺 en trompet # Månen er stille. De andre kan vi høre.
23 # # Hvilken lyd kommer fra naturen? # 🌊 bølger mot land # 🚗 en bil / ⏰ ei vekkerklokke / 🚜 en traktor # Bølgene lager lyd helt av seg selv. Bil, klokke og traktor er maskiner.
23 # # Hvilken lyd kommer fra en maskin? # 🚜 en traktor # 🐦 en fugl / 🌬️ vinden / 🐑 en sau # En traktor er en maskin. Fugler, vind og sauer er en del av naturen.
3 # # Vi vil lage lyden av regn. Hva passer best? # 🍚 riste ris i en boks # 📖 lukke ei bok / 🛏️ riste ei pute / 🥁 slå hardt på tromma # Risen treffer boksen mange, mange ganger. Det ligner på dråper. # Regn er mange små lyder.
3 # # Vi vil lage lyden av en hest som går. Hva passer? # 🥥 slå to kokosnøttskall sammen # 🎈 blåse opp en ballong / 🍚 riste ris i en boks / 📄 rive papir # «Klipp, klopp!» Harde skall ligner på hover mot veien.
3 # # Vi vil lage lyden av et hjerte. Hva passer? # ✊ dunke mykt på ei pute # 🔔 ringe med ei bjelle / 🍚 riste ris i en boks / 🥄 slå på et glass # Hjertet har en dyp, myk lyd: dunk-dunk.
34 # # Vi vil lage lyden av et bål som knitrer. Hva passer? # 📄 krølle sammen papir # 🥁 slå på ei tromme / 🎺 blåse i en trompet / 🔔 ringe med ei bjelle # Papir som krølles, knitrer nesten som ved som brenner.
34 # # Vi vil lage lyden av vind. Hva passer? # 🌬️ blåse sakte: «fffff» # 👏 klappe fort / 🥄 slå på et glass / ✊ banke i bordet # Når du blåser og sier «fffff», suser det som vinden.
34 # # Vi vil lage lyden av ei klokke som ringer. Hva passer? # 🥄 slå forsiktig på et glass # 🛏️ riste ei pute / 📄 krølle papir / 🧦 kaste en sokk # Glass og metall klinger. Pute, papir og sokker gjør ikke det.
4 # # {N} vil lage ei rasle. Hva må til? # 🍚 en boks med ris i # 📦 en tom boks / 🥛 en boks full av melk / 🧦 en boks med en sokk i # Risen må ha plass til å fly rundt og treffe veggene. Da rasler det. # Noe hardt må kunne bevege seg inni boksen.
4 # # {N} vil ta vare på lyden av bekken. Hva hjelper? # 📱 ta opp lyden med telefonen # 📷 ta et bilde / 🖍️ tegne bekken / 👋 vinke til bekken # Med et lydopptak kan vi høre bekken igjen senere. Spør en voksen om hjelp.
45 # # {N} hører en svak lyd langt borte. Hva kan {N} gjøre for å høre den bedre? # 🤫 stå stille og lytte # 👟 trampe rundt / 🎤 synge høyt / 🙉 holde seg for ørene # Når vi er stille, forsvinner lydene vi lager selv.
45 # # Er det alltid stille i skogen? # 🐦 Nei, vi hører fugler og vind. # 🌲 Ja, trær kan ikke lage lyd. / 🌙 Ja, bare byer har lyder. / 🐿️ Nei, for skogen synger julesanger. # Hvis du lytter godt, hører du vind i trærne, fugler og kanskje en bekk.
45 # # To bokser er like store. Den ene har ris, den andre har store steiner. Hva hører vi? # 👂 to ulike lyder # 🤫 ingen lyd / 🔁 to helt like lyder / 🎻 to fioliner # Små riskorn gir en lett, raslende lyd. Steiner gir en tung, skranglete lyd.
5 # # {N} har laget ei gummistrikkharpe av en eske og strikker. Hvordan lager den lyd? # 👉 {N} drar i strikken og slipper # 🌬️ {N} blåser i esken / 🍚 {N} fyller den med ris / 👀 {N} ser på den # Strikken svinger fram og tilbake. Da kommer det en tone.
5 # # Hvorfor lager vi lyder med ris og kokosnøtt på teater? # 🎭 Det høres ut som regn og hest. # 🍽️ Skuespillerne er sultne. / 🐎 Hester liker ris. / 💡 Da blir det lys på scenen. # Lydene hjelper oss å tro på historien, selv om det ikke er regn eller hest i rommet.
5 # # Du tar opp lyden av en bil og et tre som suser. Hvordan kan opptakene bli til musikk? # 🔁 Vi spiller dem om og om igjen i et mønster. # 🗑️ Vi sletter begge to. / 🤫 Vi hører på dem uten lyd. / 📷 Vi tar bilde av dem. # Alle lyder kan bli musikk når vi setter dem sammen.
`);
const NATUR = ["🌊 bølger", "⛈️ torden", "🐦 en fugl", "🌬️ vind", "🌧️ regn", "🐸 en frosk", "🐝 ei bie", "🐺 en ulv", "🐄 ei ku", "🐱 en katt"], MASKIN = ["🚗 en bil", "🚁 et helikopter", "🚜 en traktor", "⏰ ei vekkerklokke", "🚂 et tog", "🏍️ en motorsykkel", "✈️ et fly", "🚒 en brannbil", "🚢 en stor båt"];
const SIER = [["🐄", "mø"], ["🐱", "mjau"], ["🐶", "voff"], ["🐑", "bæ"], ["🐷", "nøff"], ["🐸", "kvekk"], ["🐝", "bzzz"], ["🕰️", "tikk-takk"], ["🔔", "ding-dong"], ["🥁", "bom"], ["🚒", "bæ-bu"], ["🐓", "kykkeliky"], ["🚂", "tut-tut"], ["💦", "plask"], ["🦉", "ho-ho"], ["🐍", "ssss"]];
ferdighet({ id: "mu1-lydjakt", fag: "musikk", trinn: 1, kap: "Lytt og lag lyd", navn: "Lydjakt", ikon: "👂", om: "Finn lydene rundt deg, og lag dem etter.",
  forklar: () => [
    { t: "**Hysj!** Lukk øynene og tell til ti. Hva hører du? Kanskje en stemme, vinden eller noe som tikker. Du er på lydjakt!", f: rad(["👂 ører", "🌬️ vind", "🕰️ klokke", "🐦 fugl"]) },
    { t: "Lyder ligner på noe. Trykk på bildene. Her er det instrumenter som **later som** de er noe annet.", f: F.lydbord(["regn", "klokke", "torden", "bie"].map(k => ({ navn: stor1(LY[k].t), s: lyS(k), ikon: LY[k].e }))) },
    { t: "Noen lyder kommer fra **naturen**. Andre kommer fra **maskiner**, og mange lager vi selv.", f: rad(["🌊 natur", "🚜 maskin", "👏 oss"]) },
    { t: "Du kan lage lydene etter. Ris i en boks blir til regn. To kokosnøttskall blir til en hest.", f: vis2(rad(["🍚 ris", "→", "🌧️ regn", "🥥 skall", "→", "🐎 hest"], { kol: 2 }), F.lyder([lyS("regn"), lyS("hest")], { navn: ["🌧️", "🐎"] })) },
    { t: "**Gå på lydjakt hjemme!** Finn én lyd du kan slå på, én du kan riste og én du kan krølle. Spill dem etter hverandre.", f: rad(["🥄 slå", "🍚 riste", "📄 krølle"]) }
  ],
  oppgave: blanding(L, [
    [[1, 2, 3], 5, (r, n) => { const l = lyder(r, n < 2 ? 2 : n + 1, n < 2 ? KLARE : undefined), k = l[0]; return V(r, "Instrumentene **later som** de er noe annet. Hva ligner lyden på?", lyBit(k), l.slice(1).map(lyBit), { t: `Vi brukte ${LY[k].med}. Det høres ut som ${LY[k].t}.`, f: vis2(em(LY[k].e, 70), F.lyd(lyS(k))) }, `Herm etter lyden med munnen: ${LY[k].h} Hva ligner det på?`, { hor: lyS(k), hortekst: LY[k].h }); }],
    [[2, 3, 4], 4, (r, n) => { const l = lyder(r, n < 4 ? 2 + (n > 2) : 4), k = l[0]; return hvem(r, `Dyrene spiller lyder. Hvem spiller **${LY[k].t}**?`, l.map(x => [lyS(x), LY[x].h]), `{S} brukte ${LY[k].med}. Det høres ut som ${LY[k].t}.`, "Tenk på hvordan det høres ut på ordentlig. Hør så på dyrene én og én.", { fig: em(LY[k].e, 74) }); }],
    [[2, 3], 2, (r, n) => TO(r, "Hvem lager lyden? Sorter.", ["🌲 Naturen", "⚙️ En maskin"], NATUR, MASKIN, n * 2, "Dyr, vann og vær hører til naturen. En maskin har noen laget.", "Har noen bygget den? Da er det en maskin.")],
    [[2, 3, 4], 3, (r, n) => { const l = r.trekk(SIER, n + 1); return PA("Finn lyden som passer.", l.map(x => [{ f: em(x[0]) }, `«${x[1]}»`]), "Vi har ord som ligner på lydene. De kalles lydord. Si dem høyt!", "Si lydordene høyt, og se på bildene."); }],
    [[4, 5], 4, (r, n) => { const l = lyder(r, 4), hort = l.slice(0, n - 2), sist = r.sjanse(.5), k = sist ? hort[hort.length - 1] : hort[0], st = etter(hort); return V(r, `Du hører ${n < 5 ? "to" : "tre"} lyder etter hverandre. Hva kom **${sist ? "sist" : "først"}**?`, lyBit(k), l.filter(x => x !== k).slice(0, n - 2).map(lyBit), { t: `Rekkefølgen var ${hort.map(x => LY[x].t).join(", så ")}.`, f: vis2(rad(hort.map(x => LY[x].e)), F.lyd(st)) }, "Rekk opp en finger for hver ny lyd. Hva hørte du på den fingeren?", { hor: st, hortekst: hort.map(x => LY[x].h).join(" Så: ") }); }],
    [[4, 5], 3, (r, n) => { const l = lyder(r, 4), par = [l[0], l[1]], hor = par.map(lyS); return { ...FL(r, "Du hører to lyder. Finn **begge**.", par.map(lyBit), l.slice(2).map(lyBit), { t: `Det var ${LY[par[0]].t} og ${LY[par[1]].t}.`, f: F.lyder(hor, { navn: par.map(x => LY[x].e) }) }, "Hør på den ene lyden først. Hva ligner den på?"), hor, hornavn: ["1", "2"], hortekst: `1: ${LY[par[0]].h}  2: ${LY[par[1]].h}` }; }]
  ], "Lukk øynene og tenk på lyden.", .42) });
}
/* ============================================================
   Stemmen
   ============================================================ */
{
const MAATER = { hvisk: "🤫 hviske", snakk: "🗣️ snakke", syng: "🎤 synge", rop: "📣 rope" };
// [grader, situasjonen, svaret, de andre som ikke passer, hvorfor]
const SIT = [
  [1, "Lillebroren til {N} sover. {N} vil si noe til mamma.", "hvisk", "rop syng", "Når noen sover, hvisker vi, så de ikke våkner."],
  [1, "{N} har bursdag. Alle står rundt kaka.", "syng", "hvisk rop", "Vi synger bursdagssangen sammen!"],
  [1, "En venn er langt borte på jordet. {N} vil si hei.", "rop", "hvisk", "Når noen er langt unna, må lyden gå langt. Da kan vi rope."],
  [1, "{N} forteller klassen om helga si.", "snakk", "rop hvisk", "Når vi forteller noe til en gruppe, bruker vi den vanlige stemmen."],
  [12, "{N} sitter på biblioteket ved siden av en venn.", "hvisk", "rop syng", "På biblioteket leser folk. Da hvisker vi."],
  [12, "Det brenner! {N} må si fra til alle.", "rop", "hvisk syng", "Når det er fare, må alle høre oss. Da roper vi."],
  [12, "Koret står på scenen. Musikken begynner.", "syng", "hvisk rop", "Et kor synger sammen."],
  [12, "{N} bestiller en is i kiosken.", "snakk", "rop hvisk", "Den som selger is, står rett foran oss. Da passer den vanlige stemmen."],
  [12, "{N} leker gjemsel og vil si noe til en venn rett ved siden av.", "hvisk", "rop syng", "Hemmeligheter hvisker vi. Ellers blir vi funnet!"],
  [23, "Det er 17. mai, og toget går forbi. Alle vil si hurra.", "rop", "hvisk", "Hurra roper vi, så det høres langt."],
  [23, "{N} skal legge en liten baby. Babyen liker melodier.", "syng", "rop", "En vuggesang er en rolig sang som hjelper babyen å sove."],
  [23, "{N} snakker i telefonen med bestefar.", "snakk", "rop hvisk", "Telefonen tar godt opp lyden. Vi kan snakke helt vanlig."],
  [23, "Teateret har begynt. {N} må på do.", "hvisk", "rop syng", "Da hvisker vi til en voksen, så de andre hører skuespillerne."],
  [23, "Hunden løper mot veien!", "rop", "hvisk syng", "Når det haster, roper vi, så hunden hører det."]
];
const L = Q(`
1 # # Hva bruker vi når vi synger? # 🗣️ stemmen # 👣 føttene / 👀 øynene / ✋ hånda # Stemmen er et instrument du alltid har med deg.
12 # 🎤 # Hvem kan synge? # 😄 alle # 👑 bare konger / 🐦 bare fugler / 🧔 bare voksne # Alle kan synge! Stemmene er ulike, og det er fint. Vi blir tryggere når vi øver.
2 # # Hvor lages stemmen din? # 🗣️ i halsen # 🦶 i foten / 👂 i øret / 💪 i armen # Inni halsen har du to små **stemmebånd**. De svinger når du synger. # Legg hånda foran på halsen og si «mmm».
2 # # Hva må du ha inni deg for å synge? # 🌬️ luft # 🧊 is / 🍬 sukker / 🪨 stein # Lufta fra lungene får stemmebåndene til å svinge. Derfor trekker vi pusten før vi synger. # Hva gjør du rett før du begynner?
2 # # {N} skal synge. Hva er lurt å gjøre først? # 🌬️ trekke pusten rolig # 📣 rope så høyt som mulig / 🙊 holde seg for munnen / 🏃 løpe til {N} er andpusten # Rolig pust gir stemmen luft å synge med.
3 # # Legg hånda på halsen og si «mmm». Hva kjenner du? # 〰️ det dirrer # 🧊 det blir iskaldt / 💧 det blir vått / 🪨 det blir hardt # Stemmebåndene svinger så fort at det dirrer. Prøv å hviske. Da dirrer det ikke!
3 # # Hva er bra å gjøre før vi synger lenge? # 🥱 gjespe og strekke oss # 📣 rope til vi blir hese / 🍪 fylle munnen med kjeks / 🤐 bite tennene sammen # Vi varmer opp stemmen, akkurat som vi varmer opp kroppen før vi løper.
3 # # {N} sier: «Jeg kan ikke synge.» Hva er fint å si? # 💛 «Alle kan synge. Bli med!» # 🤐 «Da må du være stille.» / 🙉 «Da holder vi oss for ørene.» / 👋 «Da kan du gå hjem.» # Alle har en stemme, og alle blir bedre av å øve. Vi synger sammen.
34 # # Hvilken lyd lages **ikke** med stemmen? # 👏 et klapp # 😂 en latter / 😭 gråt / 🎤 en sang # Klappet lager vi med hendene. Le, gråte og synge gjør vi med stemmen.
4 # # {N} er sår i halsen og hes. Hva hjelper? # 💧 drikke vann og hvile stemmen # 🤫 hviske hele dagen ~ Hvisking sliter også på stemmen. / 📣 rope litt mer / 🎤 synge ekstra sterkt # En sliten stemme trenger hvile og vann. # Hva gjør du når beina er slitne?
4 # # Hvorfor roper vi ikke rett inn i øret til noen? # 👂 Det kan skade øret. # 🧦 Da blir øret kaldt. / 😴 Da sovner de. / 🍎 Da blir de sultne. # Ørene tåler ikke veldig sterk lyd. Vi tar vare på hverandres ører.
4 # # Hva gjør munnen når vi synger «aaa»? # 😮 den er stor og åpen # 😐 den er helt lukket / 😬 tennene er bitt sammen / 😛 tunga henger ut # Når munnen er åpen, kommer lyden lett ut. Prøv foran speilet!
45 # # Læreren har mørk stemme, og {N} har lys stemme. Kan de synge samme sang? # 🎶 Ja, begge kan synge den. # 🙅 Nei, bare den lyse. / 🙅 Nei, bare den mørke. / 🤫 Ja, men bare uten lyd. # Lyse og mørke stemmer kan synge den samme sangen. Sammen blir klangen stor.
5 # # Vi synger lysere og lysere. Hva skjer med stemmebåndene? # 〰️ De strammes. # 💤 De sovner. / 🧊 De fryser. / 🔁 De bytter plass. # Et stramt stemmebånd svinger fortere. Da blir tonen lysere, akkurat som på en gitarstreng.
5 # # Hvorfor bør vi hvile stemmen etter en dag med mye roping? # 💛 Stemmebåndene er slitne. # 🎈 Vi har for mye luft i magen. / 🦷 Tennene er trøtte. / 👂 Ørene har sluttet å virke. # Roping er hardt for stemmebåndene. Etter litt hvile er de klare igjen.
5 # # Hele klassen synger, og ingen stemmer er like. Hva gjør det med sangen? # 🌈 Klangen blir rik og fin. # 🚫 Sangen går i stykker. / 🤫 Da blir det helt stille. / 🐌 Da må alle synge sakte. # Mange ulike stemmer blir til en stor klang. Slik er det i et kor også.
`);
const STEMME = ["🎤 synge", "😂 le", "😭 gråte", "📣 rope", "🗣️ snakke", "🐺 ule som en ulv", "🐑 si «bæ»", "😲 si «åååå»"], IKKE = ["👏 klappe", "k:tramp trampe", "k:knips knipse", "🎹 spille piano", "🥁 slå på tromma", "🚪 banke på døra", "🔔 ringe med ei bjelle", "🤧 snyte seg"];
const ROP = ["🏔️ til en på et fjell", "🆘 når det er fare", "⚽ når laget skårer mål ute", "🇳🇴 «hurra» på 17. mai", "🚣 til en båt langt ute"], HVISK = ["😴 når noen sover", "📚 på biblioteket", "🎭 midt i et teater", "🤝 en hemmelighet", "🦌 når vi ser et dyr i skogen"];
// Hvordan stemmen går: [toner, tegning, tekst]
const VEI = { opp: ["klatrer fra mørk til lys", ["C4 E4 G4 C5", "D4 F#4 A4 D5", "C4 D4 E4 F4 G4", "F4 A4 C5"]], ned: ["sklir fra lys til mørk", ["C5 G4 E4 C4", "D5 A4 F#4 D4", "G4 F4 E4 D4 C4", "C5 A4 F4"]], likt: ["blir på samme sted", ["G4 G4 G4 G4", "E4 E4 E4 E4", "A4 A4 A4 A4", "D4 D4 D4 D4"]], fjell: ["går opp og så ned", ["C4 E4 G4 E4 C4", "D4 F#4 A4 F#4 D4", "C4 F4 A4 F4 C4", "C4 G4 C5 G4 C4"]], dal: ["går ned og så opp", ["G4 E4 C4 E4 G4", "A4 F#4 D4 F#4 A4", "C5 G4 C4 G4 C5", "A4 F4 C4 F4 A4"]] };
const strek = n => F.kurve(n, { navn: false, akse: false, b: 180, h: 90, alt: "En strek som viser stemmen" }), sung = n => ({ n, i: "kor", bpm: 84, s: 1 });
ferdighet({ id: "mu1-stemmen", fag: "musikk", trinn: 1, kap: "Lytt og lag lyd", navn: "Stemmen min", ikon: "🎤", om: "Hviske, snakke, synge og rope, og ta vare på stemmen.",
  forklar: () => [
    { t: "Du har et instrument med deg hele tiden: **stemmen**! Den kan hviske, snakke, synge og rope.", f: rad(["🤫 hviske", "🗣️ snakke", "🎤 synge", "📣 rope"], { kol: 2 }) },
    { t: "Legg hånda på halsen og si «mmmm». Det dirrer! Der inne svinger **stemmebåndene** når lufta går forbi.", f: rad(["🌬️ luft", "→", "🗣️ hals", "→", "🎶 tone"]) },
    { t: "Hør på stemmene. Den ene går **opp**, den andre går **ned**. Følg med hånda di og syng «ååå».", f: vis2(`<div style="display:flex;gap:12px;justify-content:center">${strek("C4 E4 G4 C5")}${strek("C5 G4 E4 C4")}</div>`, F.lyder([sung("C4:1 E4:1 G4:1 C5:3"), sung("C5:1 G4:1 E4:1 C4:3")], { navn: ["opp", "ned"] })) },
    { t: "Ta vare på stemmen: varm opp, drikk vann, og hvil den når du er hes. **Alle** kan synge!", f: rad(["🥱 gjesp", "💧 drikk", "😴 hvil"]) },
    { t: "**Nå du!** Vær en sirene: Begynn mørkt, og la stemmen gli helt opp til det lyse og ned igjen. Si så navnet ditt på fire måter: hvisk, snakk, syng og rop.", f: vis2(strek("C4 E4 G4 C5 G4 E4 C4"), F.lyd(sung("C4:.5 E4:.5 G4:.5 C5:2 G4:.5 E4:.5 C4:2"), { t: "Hør sirenen" })) }
  ],
  oppgave: blanding(L, [
    [[1, 2, 3], 5, (r, n) => { const q = r.av(SIT.filter(x => String(x[0]).includes(n))), N = r.av(NAVN), S = x => x.replace(/\{N\}/g, N); return V(r, `${S(q[1])} Hva passer best?`, MAATER[q[2]], q[3].split(" ").map(k => MAATER[k]), { t: q[4], f: bildet(MAATER[q[2]].split(" ")[0]) }, "Hvem skal høre det? Er de nære eller langt borte?"); }],
    [[2, 3, 4], 3, (r, n) => { const mork = r.sjanse(.5), t = r.av(["C4 D4 E4 C4", "C4 E4 G4 E4", "C4 E4 D4 C4"]), l = n < 3 ? [0, 12] : n < 4 ? [-5, 7] : [-7, 0, 7]; const a = l.map(o => [{ n: t, i: "kor", bpm: 96, o, s: 1 }, o === Math.max(...l) ? "«lalala», som en baby" : o === Math.min(...l) ? "«lalala», som en kjempe" : "«lalala», som en voksen"]); if (!mork) a.reverse(); return hvem(r, `Dyrene synger samme sang. Hvem har den **${mork ? "mørkeste" : "lyseste"}** stemmen?`, a, `{S} synger ${mork ? "mørkest. Mørke toner kan vi også kalle dype" : "lysest. Lyse toner kan vi også kalle høye"}.`, mork ? "Tenk på ei stor bjørnestemme. Hvem ligner mest?" : "Tenk på en liten kylling. Hvem ligner mest?"); }],
    [[2, 3, 4, 5], 4, (r, n) => { const k = r.trekk(n < 3 ? ["opp", "ned", "likt"] : Object.keys(VEI), n < 3 ? 2 : n < 5 ? 3 : 4), s = k[0], i = r.hel(0, VEI[s][1].length - 1), t = VEI[s][1][i]; return V(r, "Hør på stemmen. Hvilken **strek** viser det den gjør?", { f: strek(t) }, k.slice(1).map(q => ({ f: strek(VEI[q][1][i % VEI[q][1].length]) })), { t: `Stemmen ${VEI[s][0]}. Følg streken med fingeren mens du lytter.`, f: vis2(strek(t), F.lyd(sung(t))) }, "Løft hånda når stemmen blir lysere, og senk den når stemmen blir mørkere.", { hor: sung(t), sakte: true, hortekst: `Stemmen ${VEI[s][0]}.` }); }],
    [[2, 3], 2, (r, n) => TO(r, "Skal vi rope eller hviske? Sorter.", ["📣 Rope", "🤫 Hviske"], ROP, HVISK, n + 2, "Vi roper når noen er langt borte eller det er fare. Vi hvisker når andre trenger ro.", "Er de som skal høre det, nære eller langt borte?")],
    [[1, 3, 4], 2, (r, n) => TO(r, "Bruker vi stemmen? Sorter.", ["🗣️ Med stemmen", "✋ Uten stemmen"], STEMME, IKKE, n < 2 ? 4 : n + 3, "Stemmen kommer fra halsen. De andre lydene lager vi med hender, føtter eller ting.", "Prøv selv! Dirrer det i halsen?")],
    [[4, 5], 2, (r, n) => { const l = ["🤐 tie helt stille", "🤫 hviske", "🗣️ snakke", "📣 rope"], ut = n < 5 ? l.slice(1) : l, N = r.av(NAVN), m = r.sjanse(.5), hv = r.av(["leker med stemmen", "øver til et skuespill", "varmer opp stemmen", "vil overraske en venn"]); return RE(`${N} ${hv}. Legg i rekkefølge fra ${m ? "**svakest til sterkest**" : "**sterkest til svakest**"}.`, m ? ut : ut.slice().reverse(), "Hvisking er svakere enn vanlig prat, og roping er sterkest.", "Prøv selv, og hør hvor sterk hver lyd blir."); }]
  ], "Tenk på hvordan du bruker din egen stemme.", .4) });
}
/* ============================================================
   Sterkt og svakt
   ============================================================ */
{
const TROM = ["basstromme", "tamlav", "skarptromme", "tammidt", "tamburin", "klapp", "congalav"], MEL = [["piano", 0], ["trompet", 0], ["kor", 0], ["trekkspill", 0], ["fiolin", 12], ["klarinett", 0], ["marimba", 0]], SANGER1 = ["lisa_gikk", "lille_lam", "bae_bae", "blinke_stjerne", "fader_jakob", "bjornen_sover", "gni_gni_gni", "bro_bro_brille"];
const NIV = [1, .32, .09], SKR = ["BOM! BOM! BOM! BOM!", "Bom, bom, bom, bom", "(bom, bom, bom, bom)"], SKR2 = ["LA! LA! LA! LA!", "La, la, la, la", "(la, la, la, la)"];
// n lyder i ulik styrke, den sterkeste først
const styrker = (r, n) => { const ni = n < 3 ? [0, 2] : [0, 1, 2]; if (r.sjanse(.5)) { const t = r.av(TROM), m = r.av(["X...X...X...X...", "X.X.X...X.X.X...", "X...X.X.X...X..."]), bpm = r.av([92, 104, 116]); return ni.map(i => [{ tr: { [t]: m }, bpm, trs: NIV[i], gj: 2 }, SKR[i]]); } const id = r.av(SANGER1), [i, o] = r.av(MEL); return ni.map(q => { const s = SANG(id, { i, takter: [1, 2] }); s.spor = s.spor.map(x => ({ ...x, s: NIV[q], o })); return [s, SKR2[q]]; }); };
const L = Q(`
1 # # Hva lager en **sterk** lyd? # 🚒 en brannbil med sirene # 🦋 en sommerfugl / ☁️ ei sky / 🐌 en snegle # Sirenen er sterk, så alle skal høre at brannbilen kommer.
1 # # Hva lager en **svak** lyd? # 🍂 blader som rasler # ⛈️ torden / 🚁 et helikopter / 🎆 fyrverkeri # Blader rasler så svakt at vi må lytte godt.
1 # l:sterk # Løva brøler! Er lyden sterk eller svak? # sterk # svak # Et løvebrøl er en sterk lyd. Det høres langt.
1 # l:svak # Musa pusler i halmen. Er lyden sterk eller svak? # svak # sterk # Musa er liten og forsiktig. Lyden er svak.
2 # 👶 # Babyen sover. Hvordan synger vi? # l:svak svakt # l:sterk sterkt # Vi synger svakt, så babyen får sove.
2 # 🏟️ # Hele byen skal høre korpset. Hvordan spiller de? # l:sterk sterkt # l:svak svakt # Ute må musikken være sterk for å høres langt.
2 # # Hvordan slår du på tromma for å få en **svak** lyd? # 🪶 forsiktig # 💪 hardt / 🏃 fort / 😡 sint # Et lite, mykt slag gir en svak lyd. Et hardt slag gir en sterk lyd. # Prøv på bordet!
2 # # Hvordan klapper du **sterkt**? # 👏 med hele hendene, hardt # ☝️ med én finger / 🧤 med tykke votter / 👋 uten å treffe hendene # Når hendene møtes hardt, blir lyden sterk.
3 # # Lyden er så sterk at det gjør vondt i ørene. Hva gjør du? # 🙉 holder for ørene og går unna # 👂 går nærmere / 📣 roper enda sterkere / 🤷 venter til øret blir vant til det ~ Ørene blir ikke vant til det. De kan bli skadet. # Sterk lyd kan skade ørene. Hold for dem, og gå bort.
3 # # {N} spiller piano. Hvordan blir tonen sterkere? # 🎹 trykke hardere på tangenten # 🪶 trykke mykere / 👀 se på tangenten / 🪑 flytte stolen # På et piano bestemmer fingeren hvor sterk tonen blir.
3 # # {N} går bort fra musikken. Hvordan høres den ut? # 🔉 svakere og svakere # 🔊 sterkere og sterkere / 🐢 langsommere og langsommere / 🐇 raskere og raskere # Jo lenger unna vi er, desto svakere hører vi lyden.
34 # # Korpset kommer gående mot deg. Hvordan høres musikken ut? # 🔊 sterkere og sterkere # 🔉 svakere og svakere / 🐢 langsommere og langsommere / 🤫 helt stille # Når lyden kommer nærmere, hører vi den sterkere.
4 # # Er en sterk lyd alltid rask? # 🐘 Nei, den kan være sterk og langsom. # 🐇 Ja, alltid. / 🐭 Ja, for svake lyder er langsomme. / 🤫 Nei, for sterke lyder finnes ikke. # Tenk på en elefant som tramper: BOM … BOM … Sterkt og langsomt!
4 # # {N} vil at alle skal bli overrasket i sangen. Hva virker best? # 🎁 synge svakt og så plutselig sterkt # 😴 synge likt hele tiden / 🤐 slutte før sangen begynner / 👀 se i taket # Når styrken skifter brått, våkner alle som lytter.
45 # # Hva passer til ordene «Stille som ei mus»? # l:svak å synge svakt # l:sterk å synge sterkt / l:hard å slå hardt på tromma # Når musikken passer til ordene, blir det lettere å se for seg musa.
45 # # Hvorfor bruker folk som jobber med bråkete maskiner, hørselsvern? # 👂 for å ta vare på ørene # 🧊 for å holde ørene varme / 🎧 for å høre bråket bedre / 🎉 for å pynte seg # Mye sterk lyd kan skade hørselen for alltid. Hørselsvern stopper mye av lyden.
5 # # Et orkester spiller svakere og svakere til slutt. Hva kan det ligne på? # 🌅 noen som går bort # 🚀 en rakett som letter / 💥 noe som sprekker / ⏰ ei klokke som ringer # Når lyden blir borte litt etter litt, er det som om noen går langt av sted.
5 # # Alle i bandet spiller så sterkt de kan. Hva skjer med den som synger svakt? # 🙉 Vi hører ikke sangen. # 🎤 Vi hører sangen best. / 🐢 Sangen blir langsom. / 🌈 Sangen bytter farge. # De som spiller, må lytte til hverandre. Da får alle plass i lydbildet.
`);
const STERK = ["🚒 en sirene", "⛈️ torden", "🚁 et helikopter", "🎆 fyrverkeri", "🦁 ei løve som brøler", "🎺 en trompet", "🚜 en traktor", "✈️ et fly som letter", "📣 et rop", "🥁 ei stor tromme"], SVAK = ["🐭 ei mus som pusler", "🍂 blader som rasler", "🦋 vingene til en sommerfugl", "❄️ snø som faller", "🤫 noen som hvisker", "🐱 en katt som maler", "🧦 føtter i ullsokker", "✏️ en blyant som skriver", "😴 noen som puster rolig", "🕰️ ei lita klokke som tikker"];
const VO = { opp: ["blir sterkere og sterkere", "bom, Bom, BOM, BOM!"], ned: ["blir svakere og svakere", "BOM! BOM, Bom, bom"], likt: ["er like sterk hele tiden", "Bom, bom, bom, bom"] };
const voks = (r, k) => { const t = r.av(["C4 E4 G4 E4", "G4 G4 E4 C4", "C4 D4 E4 C4", "E4 G4 E4 D4", "C5 G4 E4 G4"]), i = r.av(["trompet", "strykere", "trekkspill", "kor", "klarinett", "horn"]), hel = `${t} ${t} ${t} C4:4`; return { n: k === "opp" ? `pp cresc ${hel.replace("C4:4", "ff C4:4")}` : k === "ned" ? `ff dim ${hel.replace("C4:4", "pp C4:4")}` : `mf ${hel}`, i, bpm: r.av([110, 126, 140]), s: 1 }; };
ferdighet({ id: "mu1-sterksvak", fag: "musikk", trinn: 1, kap: "Lytt og lag lyd", navn: "Sterkt og svakt", ikon: "🔊", om: "Fra musepus til løvebrøl.",
  forklar: () => [
    { t: "Hør på to trommer. Den ene er **sterk**, som løva. Den andre er **svak**, som musa.", f: F.lydbord([{ navn: "Sterk", f: F.lydmerke("sterk", { b: 90 }), s: { tr: { basstromme: "X...X...X...X..." }, bpm: 90 } }, { navn: "Svak", f: F.lydmerke("svak", { b: 90 }), s: { tr: { basstromme: "X...X...X...X..." }, bpm: 90, trs: .1 } }]) },
    { t: "Slår du **hardt**, blir lyden sterk. Slår du **forsiktig**, blir lyden svak. Prøv på lårene dine!", f: rad(["💪 hardt", "🔊 sterk", "🪶 forsiktig", "🔈 svak"], { kol: 2 }) },
    { t: "Lyden kan også **vokse**. Først er den liten, så blir den større og større.", f: vis2(EGNE.vokse("opp", 220), F.lyder([{ n: "pp cresc C4 E4 G4 E4 C4 E4 G4 E4 ff C5:4", i: "trompet", bpm: 116, s: 1 }, { n: "ff dim C5 G4 E4 G4 C5 G4 E4 G4 pp C4:4", i: "trompet", bpm: 116, s: 1 }], { navn: ["vokser", "krymper"] })) },
    { t: "Ta vare på ørene! Er lyden så sterk at det gjør vondt, holder du for ørene og går bort.", f: rad(["🔊 au!", "→", "🙉 hold for", "→", "🚶 gå bort"]) },
    { t: "**Nå du!** Lag regn med fingrene på bordet: Begynn helt svakt. La regnet vokse til et uvær. La det så bli borte igjen.", f: rad(["🌦️ svakt", "⛈️ sterkt", "🌤️ svakt"]) }
  ],
  oppgave: blanding(L, [
    [[1, 2, 3], 5, (r, n) => { const l = styrker(r, n), sv = r.sjanse(.45); if (sv) l.reverse(); return hvem(r, `Hvem spiller **${sv ? "svakest" : "sterkest"}**?`, l, `{S} spiller ${sv ? "svakest, nesten som ei mus" : "sterkest, nesten som ei løve"}.`, "Hør på alle dyrene en gang til. Ikke skru på lyden mens du lytter."); }],
    [[3, 4, 5], 3, (r, n) => { const l = styrker(r, 3), op = r.sjanse(.5); if (op) l.reverse(); return paaRekke(r, `Legg dyrene i rekkefølge. ${op ? "Den **svakeste** først." : "Den **sterkeste** først."}`, l, "Rekkefølgen er {R}.", op ? "Finn den svakeste først. Hvem er sterkest av de to andre?" : "Finn den sterkeste først. Hvem er svakest av de to andre?"); }],
    [[2, 3, 4, 5], 4, (r, n) => { const k = r.trekk(Object.keys(VO), n < 4 ? 2 : 3), s = k[0], st = voks(r, s); return V(r, "Hva skjer med lyden?", { f: EGNE.vokse(s, 110), t: VO[s][0], ord: VO[s][0] }, k.slice(1).map(q => ({ f: EGNE.vokse(q, 110), t: VO[q][0], ord: VO[q][0] })), { t: `Lyden ${VO[s][0]}. Små prikker er svake lyder, store prikker er sterke.`, f: vis2(EGNE.vokse(s, 220), F.lyd(st)) }, "Hvordan er lyden i starten? Hvordan er den til slutt?", { hor: st, hortekst: VO[s][1] }); }],
    [[1, 2, 3], 2, (r, n) => TO(r, "Er lyden sterk eller svak? Sorter.", ["🦁 Sterk", "🐭 Svak"], STERK, SVAK, n * 2 + 1 + (n < 2), "Sterke lyder høres langt. Svake lyder må vi være stille for å høre.", "Tenk at du står rett ved siden av. Må du holde for ørene?")],
    [[3, 4, 5], 4, (r, n) => { const a = r.hel(n + 1, n + 3), k = r.hel(1, a), t = r.av(TROM.slice(0, 4)), p = Array.from({ length: a }, (_, i) => i + 1 === k ? "X..." : "o...").join("") + "...."; const st = { tr: { [t]: p }, bpm: r.av([84, 92, 100]) }; return TA(`Du hører ${["", "", "", "", "fire", "fem", "seks", "sju", "åtte"][a]} slag. **Ett** er sterkere enn de andre. Hvilket nummer er det?`, k, { t: `Slag nummer ${k} er sterkest.`, f: F.lyd(st) }, "Tell på fingrene mens du lytter. Stopp på den fingeren der det smeller.", { hor: st, sakte: true, hortekst: Array.from({ length: a }, (_, i) => i + 1 === k ? "BOM!" : "bom").join(" ") }); }],
    [[5], 3, (r) => { const m = r.av(["C4 E4 G4 E4 C4 E4 G4 E4", "G4 E4 C4 E4 G4 E4 C4 C4", "C4 D4 E4 D4 C4 D4 E4 C4"]), i = r.av(["trompet", "piano", "marimba", "klarinett"]), alle = [["sterkt og raskt", 1, 190, "LA! LA! LA! LA! uten pause"], ["sterkt og langsomt", 1, 70, "LA! … LA! … LA! …"], ["svakt og raskt", .1, 190, "(la-la-la-la-la-la)"], ["svakt og langsomt", .1, 70, "(la … la … la …)"]], v = r.bland(alle); return hvem(r, `Hvem spiller **${v[0][0]}**?`, v.map(x => [{ n: x[2] < 100 ? m.split(" ").slice(0, 5).join(" ") : `${m} ${m}`, i, bpm: x[2], s: x[1] }, x[3]]), `{S} spiller ${v[0][0]}. Styrke og fart er to forskjellige ting.`, "Finn først de to med riktig styrke. Hør så hvem av dem som har riktig fart."); }]
  ], "Tenk på løva og musa.", .36) });
}
/* ============================================================
   Lyse og mørke toner
   ============================================================ */
{
// Instrumenter der både det mørke og det lyse klinger godt: [laveste tone, høyeste tone] som halvtoner fra C4
const INS = { piano: [-24, 24], marimba: [-12, 24], harpe: [-24, 24], kor: [-12, 14], fiolin: [-3, 26], trompet: [-4, 14], orgel: [-24, 24], klarinett: [-8, 22], cello: [-22, 10], altsaks: [-10, 12] };
const TEKST = { lys: "piiip piiip, som en kylling", mork: "bøøøh bøøøh, som ei ku", midt: "daaa daaa, som et barn" };
// n toner fra mørk til lys med minst «steg» halvtoner mellom hver
const toner = (r, n, steg) => { const i = r.av(Object.keys(INS).filter(k => INS[k][1] - INS[k][0] >= (n - 1) * steg)), [a, b] = INS[i], lav = r.hel(a, b - (n - 1) * steg); return Array.from({ length: n }, (_, k) => [{ n: "C4:1 C4:1 C4:2", i, o: lav + k * steg, bpm: 108, s: 1 }, k === 0 ? TEKST.mork : k === n - 1 ? TEKST.lys : n < 4 ? TEKST.midt : k === 1 ? "døøø døøø (litt mørk)" : "deee deee (litt lys)"]); };
const L = Q(`
1 # # Hvem har **mørk** stemme? # 🐻 bjørnen # 🐥 kyllingen / 🐭 musa / 🦇 flaggermusa # En stor bjørn brummer mørkt: «Brrrrum!» # Prøv å si «brum» og «pip».
1 # # Hvem har **lys** stemme? # 🐥 kyllingen # 🐻 bjørnen / 🐄 kua / 🦁 løva # Kyllingen er liten og sier «pip-pip».
12 # # Hvilken lyd er lys? # 🐭 «pip» # ⛈️ «brrrombom» / 🐄 «mø» / 🚢 «TUUUT» # «Pip» er en lys lyd. Vi kan også si at den er høy.
12 # # Hvilken lyd er mørk? # ⛈️ torden # 🐥 en kylling / 🐭 ei mus / i:triangel et triangel # Tordenen rumler mørkt og dypt.
2 # # Vi har ei bitte lita bjelle og ei kjempestor kirkeklokke. Hvilken lyder **lysest**? # 🔔 den lille bjella # ⛪ den store kirkeklokka # Små ting lager ofte lyse lyder. Store ting lager ofte mørke lyder.
2 # # Hvilket instrument lyder **mørkest**? # i:tuba en tuba # i:piccolo ei piccolofløyte / i:triangel et triangel # Tubaen er et av de største blåseinstrumentene. Den lyder mørkt og dypt.
2 # # Hvilket instrument lyder **lysest**? # i:piccolo ei piccolofløyte # i:tuba en tuba / i:kontrabass en kontrabass # Piccolofløyta er bitte liten. Den lyder lyst, nesten som en fugl.
3 # # En lys tone har et navn til. Hva kaller vi den? # ⬆️ en høy tone # 🔊 en sterk tone ~ Sterk handler om hvor kraftig lyden er. / 🐇 en rask tone / 📏 en lang tone # Lyse toner kalles også **høye** toner. Mørke toner kalles **dype** eller lave.
3 # # Hvor på pianoet finner du de mørkeste tonene? # ⬅️ helt til venstre # ➡️ helt til høyre / 🎯 midt på / 🦶 under pianoet # Til venstre er tonene mørke. Jo lenger mot høyre du går, jo lysere blir de.
3 # # Hvor på pianoet finner du de lyseste tonene? # ➡️ helt til høyre # ⬅️ helt til venstre / 🎯 midt på / 🦶 under pianoet # Til høyre er tonene lyse, som små fugler.
4 # # En tone er lys. Er den sterk også? # 🐭 Det kan vi ikke vite. # 🦁 Ja, alltid. / 🤫 Nei, aldri. # En lys tone kan være sterk eller svak. Tenk på ei mus som piper svakt, og ei fløyte som piper sterkt.
4 # # Hvorfor lyder kontrabassen mørkere enn fiolinen? # 📏 Den er større og har lange strenger. # 🎨 Den har en mørkere farge. ~ Fargen har ingenting å si for tonen. / 👕 Den har på seg en jakke. / 🔊 Den spiller alltid sterkt. # Lange, tykke strenger svinger sakte. Da blir tonen mørk.
4 # i:xylofon # En xylofon har korte og lange staver. Hvilken stav lyder **mørkest**? # 📏 den lengste # 📎 den korteste / 🎯 den i midten # Den lengste staven gir den mørkeste tonen. Den korteste gir den lyseste.
45 # # Du får to papprør og blåser i dem. Hvilket rør gir den **lyseste** tonen? # 📎 det korte # 📏 det lange / 🔁 de blir helt like # Korte rør gir lyse toner. Lange rør gir mørke toner. # Tenk på piccolofløyta og tubaen.
5 # # {N} strammer en gitarstreng litt mer og klimprer på den. Hva skjer med tonen? # ⬆️ Den blir lysere. # ⬇️ Den blir mørkere. / 🤫 Den blir borte. / 🔁 Den blir helt lik. # Når noe strammes, svinger det fortere, og da blir tonen lysere. Slik stemmer vi en gitar.
5 # # Vi skal lage musikk til et eventyr med en kjempe og ei mus. Hvordan spiller vi? # 🐭 Lyst for musa, mørkt for kjempen. # 🐘 Lyst for kjempen, mørkt for musa. / 🔁 Helt likt for begge. / 🤐 Uten lyd for begge. # De som lytter, ser for seg musa og kjempen når tonene passer til dem.
`);
const LYS = ["🐥 en kylling", "🐭 ei mus", "🔔 ei lita bjelle", "i:triangel et triangel", "i:piccolo ei piccolofløyte", "i:klokkespill et klokkespill", "🐦 en liten fugl", "👶 en baby som ler"], MORK = ["🐻 en bjørn", "⛈️ torden", "🚢 ei skipsfløyte", "i:tuba en tuba", "i:kontrabass en kontrabass", "i:basstromme ei basstromme", "🐄 ei ku", "🚛 en lastebil"];
const FL2 = [["C4", "E4"], ["C4", "G4"], ["F4", "C5"], ["C4", "C5"], ["G3", "E4"], ["E4", "C5"], ["F3", "C4"], ["G4", "F5"], ["C3", "C4"], ["G3", "G4"], ["C5", "C6"], ["A3", "E4"], ["B3", "F4"], ["D4", "B4"], ["C3", "G3"]];
const stjerner = (fra, til, m) => F.klaver({ fra, til, merk: Object.fromEntries(m), navn: false }), H = { h: ["lys", 9], m: ["midt imellom", 0], l: ["mørk", -9] };
const hop = k => ({ n: [...k].map(c => ({ h: "A4", m: "C4", l: "E3" })[c] + ":1").join(" "), i: "marimba", bpm: 84, s: 1 });
ferdighet({ id: "mu1-lysmork", fag: "musikk", trinn: 1, kap: "Lytt og lag lyd", navn: "Lyse og mørke toner", ikon: "🐥", om: "Pip som kyllingen eller brum som bjørnen.",
  forklar: () => [
    { t: "Hør! Noen toner er **lyse**, som en liten fugl. Andre er **mørke**, som en stor bjørn.", f: F.lydbord([{ navn: "Lys", f: F.lydmerke("lys", { b: 90 }), s: { n: "C6 E6 C6 E6:2", i: "floyte", bpm: 120 } }, { navn: "Mørk", f: F.lydmerke("mork", { b: 90 }), s: { n: "C2 E2 C2 C2:2", i: "tuba", bpm: 100, s: 1 } }]) },
    { t: "På pianoet bor de **mørke** tonene til venstre og de **lyse** til høyre. Trykk og prøv!", f: vis2(F.klaver({ fra: "C3", til: "C5", navn: false, spill: true }), rad(["🐻 mørk", "→", "🐥 lys"], { h: 64, b: 90 })) },
    { t: "**Små** ting lager ofte lyse lyder. **Store** ting lager ofte mørke lyder.", f: F.lydbord([{ navn: "Liten", f: F.instrument("piccolo", { b: 90 }), s: { n: "G5 E5 G5 C6:2", i: "piccolo", bpm: 120, s: .7 } }, { navn: "Stor", f: F.instrument("tuba", { b: 90 }), s: { n: "G2 E2 G2 C2:2", i: "tuba", bpm: 100, s: 1 } }]) },
    { t: "Vi kan tegne tonene. De lyse står **høyt oppe**. De mørke står **langt nede**.", f: vis2(EGNE.hoyde("lhlh", 220), F.lyd(hop("lhlh"))) },
    { t: "**Nå du!** Si «pip» med den lyseste stemmen din, og stå på tå. Si «brum» med den mørkeste, og gå ned på huk. Bytt mange ganger!", f: rad(["d:hoy pip!", "d:lav brum!"]) }
  ],
  oppgave: blanding(L, [
    [[1, 2, 3, 4], 5, (r, n) => { const l = toner(r, n < 3 ? 2 : 3, [0, 17, 12, 9, 5][n]), m = r.sjanse(.5); if (!m) l.reverse(); return hvem(r, `Hvem spiller den **${m ? "mørkeste" : "lyseste"}** tonen?`, l, `{S} spiller ${m ? "mørkest" : "lysest"}.`, m ? "Syng tonene etter dyrene. Hvem får deg til å synge dypest?" : "Syng tonene etter dyrene. Hvem får deg til å synge høyest?"); }],
    [[3, 4, 5], 3, (r, n) => { const l = toner(r, n < 5 ? 3 : 4, n < 4 ? 9 : 5), m = r.sjanse(.6); if (!m) l.reverse(); return paaRekke(r, `Legg dyrene i rekkefølge. Den **${m ? "mørkeste" : "lyseste"}** tonen først.`, l, "Rekkefølgen er {R}.", `Finn den ${m ? "mørkeste" : "lyseste"} først. Finn så den ${m ? "lyseste" : "mørkeste"}.`); }],
    [[2, 3, 4, 5], 3, (r, n) => { const A1 = n < 4 ? "hl" : "hml", lag = () => Array.from({ length: n < 3 ? 3 : 4 }, () => r.av([...A1])).join(""), l = [], gang = k => [...k].map(a => [...k].map(c => Math.sign("lmh".indexOf(a) - "lmh".indexOf(c)))).join(); while (l.length < (n < 3 ? 2 : 3)) { const k = lag(); if (new Set(k).size > 1 && !l.some(x => gang(x) === gang(k))) l.push(k); } const t = hop(l[0]); return V(r, "Hvilken tegning passer til tonene?", { f: EGNE.hoyde(l[0], 120) }, l.slice(1).map(k => ({ f: EGNE.hoyde(k, 120) })), { t: "Høyt oppe er lys. Langt nede er mørk. Pek på prikkene mens du lytter.", f: vis2(EGNE.hoyde(l[0], 200), F.lyd(t, { sakte: true })) }, "Er den første tonen lys eller mørk? Se etter den på tegningene.", { hor: t, sakte: true, hortekst: [...l[0]].map(c => H[c][0]).join(", ") }); }],
    [[1, 2, 3], 3, (r, n) => { const [fra, til] = r.av(FL2), m = r.sjanse(.5); return { type: "klaviatur", sp: `Spill den **${m ? "mørkeste" : "lyseste"}** tonen her.${n < 2 ? ` Den bor helt til ${m ? "venstre" : "høyre"}.` : ""}`, svar: [m ? fra : til], fra, til, navn: false, losning: { t: `Den ${m ? "mørkeste" : "lyseste"} tonen er helt til ${m ? "venstre" : "høyre"}.`, f: stjerner(fra, til, [[m ? fra : til, "★"]]) }, hint: "Trykk på noen tangenter, og lytt. Hvilken vei blir det lysere?" }; }],
    [[3, 4], 3, (r, n) => { const [fra, til] = r.av(FL2.filter(x => hvite(...x).length > 4)), l = r.trekk(hvite(fra, til), n - 1).sort((a, b) => F.mus.midi(a) - F.mus.midi(b)), m = r.sjanse(.6); return { type: "klaviatur", sp: `Spill tonene med stjerne. Begynn med den **${m ? "mørkeste" : "lyseste"}**.`, svar: m ? l : l.slice().reverse(), fra, til, navn: false, fig: stjerner(fra, til, l.map(t => [t, "★"])), losning: { t: `De ${m ? "mørke tonene er til venstre. Gå mot høyre" : "lyse tonene er til høyre. Gå mot venstre"}.`, f: stjerner(fra, til, (m ? l : l.slice().reverse()).map((t, i) => [t, String(i + 1)])) }, hint: "Stjernene viser hvilke tangenter du skal bruke. Hvilken side er mørk?" }; }],
    [[4, 5], 3, (r, n) => { const [fra, til] = r.av([["C4", "C5"], ["G3", "G4"], ["F4", "F5"], ["C4", "A4"], ["A3", "A4"]]), w = hvite(fra, til), l = n < 5 ? [w[0], w[w.length - 1]] : [w[r.hel(0, 1)], w[3], w[w.length - 1 - r.hel(0, 1)]], s = r.av(l), i = l.indexOf(s), st = { n: `${s}:1 ${s}:1 ${s}:2`, bpm: 100, s: 1 }; return { type: "klaviatur", sp: "Du hører **én** av tonene med stjerne. Finn den på tangentene.", svar: [s], fra, til, navn: false, hor: st, hortekst: i === 0 ? "Du hører den mørkeste av stjernene." : i === l.length - 1 ? "Du hører den lyseste av stjernene." : "Du hører den stjernen som er midt imellom.", fig: stjerner(fra, til, l.map(t => [t, "★"])), losning: { t: "Der er den!", f: vis2(stjerner(fra, til, [[s, "★"]]), F.lyd(st)) }, hint: "Trykk på stjernene én etter én. Syng tonen du hørte, og sammenlign." }; }],
    [[1, 2, 3], 2, (r, n) => TO(r, "Lys eller mørk lyd? Sorter.", ["🐥 Lys", "🐻 Mørk"], LYS, MORK, n < 2 ? 4 : n * 2, "Små ting og små dyr lyder ofte lyst. Store ting og store dyr lyder ofte mørkt.", "Prøv å lage lyden selv. Blir stemmen din lys eller mørk?")]
  ], "Tenk på kyllingen og bjørnen.", .34) });
}
/* ============================================================
   Lange og korte lyder
   ============================================================ */
{
const HOLD = [["floyte", "G4", "C5", "E5"], ["fiolin", "G4", "D5", "A4"], ["trompet", "C4", "G4", "E4"], ["orgel", "C4", "E4", "G4"], ["trekkspill", "C4", "F4", "A4"], ["klarinett", "E4", "G4", "C5"], ["cello", "C3", "G3", "D3"], ["kor", "E4", "G4", "C4"], ["munnspill", "C5", "E5", "G4"], ["altsaks", "C4", "F4", "A3"]];
const LEN = [.35, 1.4, 4], TX = ["tut!", "tuuut", "tuuuuuuuuut"];
const lengder = (r, n) => { const [i, ...t] = r.av(HOLD), q = r.av(t), ni = n < 3 ? [0, 2] : [0, 1, 2]; return ni.map(k => [{ n: `${q}:${LEN[k]}`, i, bpm: 60, s: 1 }, TX[k]]); };
// «LKK» som musikk: en lang lyd varer to slag, en kort et halvt, med litt stille imellom
const spill = (k, i, t) => ({ n: [...k].map(c => c === "L" ? `${t}:2 r:.4` : `${t}:.35 r:.45`).join(" "), i, bpm: 96, s: 1 }), si = k => [...k].map(c => c === "L" ? "tuuuut" : "tut").join(" – ");
const monstre = (r, l, n) => { const s = new Set(); while (s.size < n) { const k = Array.from({ length: l }, () => r.av(["L", "K"])).join(""); if (new Set(k).size > 1) s.add(k); } return [...s]; };
const L = Q(`
1 # # Hvilken lyd er **kort**? # 👏 et klapp # 🚨 en sirene / 🌬️ vinden som suser / 🐺 en ulv som uler # Et klapp er ferdig med en gang. De andre lydene varer lenge.
1 # # Hvilken lyd er **lang**? # 🐄 «møøøøøø» # 👏 «klapp» / 🔨 «bank» / 🍿 «popp» # Kua holder lyden lenge: «møøøøø». # Si lydene selv. Hvilken varer lengst?
12 # l:kort # Kyllingen sier «pip!» Er lyden lang eller kort? # kort # lang # «Pip!» er over med en gang.
12 # l:lang # Kua sier «møøøø». Er lyden lang eller kort? # lang # kort # «Møøøø» varer lenge.
2 # # Hvordan synger du en **lang** tone? # 🌬️ holder den mens lufta går ut # 👏 klapper én gang / 🤐 lukker munnen / 🦘 hopper # Når vi synger en lang tone, bruker vi mye luft. Trekk pusten først! # Prøv: «Laaaaaaa».
2 # # Tromma sier «dunk!» Hvordan er lyden? # ⚡ kort # 🐍 lang # Et trommeslag er over på et øyeblikk.
3 # # Hvilket instrument kan holde en **lang** tone? # i:fiolin en fiolin # i:claves to trepinner / i:treblokk ei treblokk # Fiolinen klinger så lenge buen stryker. Trepinner og treblokk sier bare «tokk».
3 # # Hvilket instrument lager bare **korte** lyder? # i:treblokk ei treblokk # i:floyte ei fløyte / i:trekkspill et trekkspill / i:orgel et orgel # Treblokka sier «tokk», og så er det slutt. De andre kan holde tonen.
3 # i:blokkfloyte # {N} vil spille en **lang** tone på fløyta. Hva må til? # 🌬️ blåse lenge og rolig # 👀 se lenge på fløyta / 👏 klappe samtidig / 🥁 slå på fløyta # Fløyta lyder så lenge vi blåser.
4 # i:triangel # Triangelet klinger lenge. Hvordan gjør {N} lyden **kort**? # ✋ tar på det med hånda # 💪 slår hardere ~ Da blir lyden sterkere og varer enda lenger. / 👀 ser på det / 🎤 synger til det # Når hånda tar på metallet, slutter det å svinge. Da stopper lyden.
4 # # To toner begynner **samtidig**. Den ene er kort, den andre er lang. Hvilken slutter først? # ⚡ den korte # 🐍 den lange / 🤝 de slutter samtidig # Den korte er ferdig først. Den lange klinger alene til slutt.
4 # # En lang tone, er den alltid sterk? # 🐍 Nei, den kan være lang og svak. # 🦁 Ja, alltid. / ⚡ Ja, for korte toner er svake. # Lang handler om hvor lenge lyden varer. Sterk handler om hvor kraftig den er.
45 # # En snegle sklir bortover, og en fugl hakker i treet. Hvilke lyder passer? # 🐌 lange til sneglen, korte til fuglen # 🐦 korte til sneglen, lange til fuglen / 🤫 ingen lyd til noen av dem / 🔁 helt like lyder til begge # Å skli er jevnt og langt. Å hakke er kort: takk-takk-takk!
5 # # {N} går tom for luft midt i en lang tone. Hva kan hjelpe? # 🌬️ puste dypt inn før tonen # 📣 rope tonen i stedet / 🏃 løpe rundt først / 🤐 synge med lukket munn og uten luft # Mye luft inn og litt luft ut om gangen gir en lang tone.
5 # # I en vuggesang er mange av tonene lange. Hva gjør det med sangen? # 😴 Den blir rolig. # 🏃 Den blir rask. / 🔊 Den blir sterk. / 😱 Den blir skummel. # Lange toner gir god tid. Da kjennes sangen rolig.
`);
const LANG = ["🚨 en sirene", "🐺 en ulv som uler", "🌬️ vinden som suser", "🐄 «møøøø»", "🚢 ei skipsfløyte", "🚿 vannet i dusjen", "🥱 et stort gjesp", "🏍️ en motorsykkel som kjører", "🌊 en foss som bruser"], KORT = ["👏 et klapp", "🔨 et hammerslag", "🍿 ett popp", "🚪 et bank på døra", "🤧 et nys", "💧 et drypp", "🎈 en ballong som sprekker", "📷 et klikk", "🐥 et «pip»"];
ferdighet({ id: "mu1-langkort", fag: "musikk", trinn: 1, kap: "Lytt og lag lyd", navn: "Lange og korte lyder", ikon: "🐄", om: "Møøø er langt. Pip er kort.",
  forklar: () => [
    { t: "Hør! Den ene tonen varer **lenge**. Den andre er **kort**.", f: F.lydbord([{ navn: "Lang", f: F.lydmerke("lang", { b: 90 }), s: { n: "G4:4", i: "trompet", bpm: 66 } }, { navn: "Kort", f: F.lydmerke("kort", { b: 90 }), s: { n: "G4:.3", i: "trompet", bpm: 66 } }]) },
    { t: "Vi kan tegne lydene. En **lang** lyd er en strek. En **kort** lyd er en prikk. Følg med fingeren!", f: vis2(EGNE.streker("LKKL", 260), F.lyd(spill("LKKL", "klarinett", "C5"), { sakte: true })) },
    { t: "Noen instrumenter kan **holde** en tone lenge. Andre sier bare «tokk».", f: F.lydbord([{ navn: "Fiolin", f: F.instrument("fiolin", { b: 90 }), s: { n: "A4:4", i: "fiolin", bpm: 66 } }, { navn: "Treblokk", f: F.instrument("treblokk", { b: 90 }), s: { tr: { treblokkhoy: "x..............." }, bpm: 90 } }]) },
    { t: "**Nå du!** Pust dypt inn. Hvor lenge kan du holde «aaaa»? Tell på fingrene. Lag så fem korte «pip!».", f: vis2(EGNE.streker("LKKKKK", 280), F.lyd({ n: "G4:6 r:1 C5:.3 r:.7 C5:.3 r:.7 C5:.3 r:.7 C5:.3 r:.7 C5:.3 r:.7", i: "kor", bpm: 90, s: 1 }, { t: "Hør først" })) }
  ],
  oppgave: blanding(L, [
    [[1, 2, 3], 5, (r, n) => { const l = lengder(r, n), k = r.sjanse(.5); if (!k) l.reverse(); return hvem(r, `Hvem spiller den **${k ? "korteste" : "lengste"}** tonen?`, l, `{S} spiller den ${k ? "korteste" : "lengste"} tonen.`, "Tegn med fingeren i lufta så lenge du hører tonen. Hvor lang blir streken?"); }],
    [[3, 4, 5], 2, (r) => { const l = lengder(r, 3), k = r.sjanse(.5); if (!k) l.reverse(); return paaRekke(r, `Legg dyrene i rekkefølge. Den **${k ? "korteste" : "lengste"}** tonen først.`, l, "Rekkefølgen er {R}.", "Tell på fingrene mens du lytter til hver tone."); }],
    [[1, 2, 3, 4, 5], 5, (r, n) => { const m = monstre(r, [0, 2, 3, 3, 4, 5][n], [0, 2, 2, 3, 3, 4][n]), [i, ...t] = r.av(HOLD), st = spill(m[0], i, r.av(t)); return V(r, "Strek er lang lyd, prikk er kort lyd. Hvilken tegning passer til det du hører?", { f: EGNE.streker(m[0], 130) }, m.slice(1).map(k => ({ f: EGNE.streker(k, 130) })), { t: "Pek på tegningen mens du lytter.", f: vis2(EGNE.streker(m[0], 240), F.lyd(st, { sakte: true })) }, "Er den første lyden lang eller kort? Se på det første tegnet.", { hor: st, sakte: true, hortekst: si(m[0]) }); }],
    [[3, 4, 5], 4, (r, n) => { const m = monstre(r, n < 5 ? n : 4, n < 5 ? 2 + (n > 3) : 3), [i, ...t] = r.av(HOLD), q = r.av(t); return hvem(r, "Hvem spiller det du ser på tegningen?", m.map(k => [spill(k, i, q), si(k)]), "{S} spiller akkurat slik tegningen viser. Strek er lang, prikk er kort.", "Si det du ser: strek er «tuuuut», prikk er «tut». Hør så etter det samme.", { fig: EGNE.streker(m[0], 240) }); }],
    [[2, 3, 4], 3, (r, n) => { const m = monstre(r, n + 2, 1)[0], lang = r.sjanse(.5), a = [...m].filter(c => c === (lang ? "L" : "K")).length, [i, ...t] = r.av(HOLD), st = spill(m, i, r.av(t)); return TA(`Hvor mange **${lang ? "lange" : "korte"}** toner hører du?`, a, { t: `Det er ${a} ${a === 1 ? (lang ? "lang" : "kort") : lang ? "lange" : "korte"}.`, f: vis2(EGNE.streker(m, 260), F.lyd(st, { sakte: true })) }, `Rekk opp en finger for hver ${lang ? "lang" : "kort"} tone.`, { hor: st, sakte: true, hortekst: si(m) }); }],
    [[1, 2, 3], 2, (r, n) => TO(r, "Er lyden lang eller kort? Sorter.", ["🐄 Lang", "🐥 Kort"], LANG, KORT, n < 2 ? 4 : n * 2, "Korte lyder er over med en gang. Lange lyder holder på en stund.", "Lag lyden med munnen. Hvor lenge varer den?")],
    [[5], 3, (r) => { const m = monstre(r, 4, 1)[0], [i, ...t] = r.av(HOLD), st = spill(m, i, r.av(t)), nav = { L: "lang", K: "kort" }; return { type: "bygg", sp: "Hør godt etter. Legg lydene i riktig rekkefølge.", svar: [...m].map(c => nav[c]), ekstra: r.trekk(["lang", "kort"], 1), skille: " ", siBrikke: true, hor: st, sakte: true, hortekst: si(m), les: "Hør godt etter. Legg lydene i riktig rekkefølge. Brikkene er lang og kort.", losning: { t: `Det var: ${[...m].map(c => nav[c]).join(", ")}.`, f: vis2(EGNE.streker(m, 240), F.lyd(st, { sakte: true })) }, hint: "Trykk på «Sakte». Si «lang» eller «kort» for hver lyd." }; }]
  ], "Lag lyden selv, og kjenn hvor lenge den varer.", .3) });
}
/* ============================================================
   Pulsen
   ============================================================ */
{
const LYDER = ["klapp", "treblokkhoy", "tamburin", "basstromme", "tamhoy", "claves", "kubjelle"];
const UJEVN = ["xx...x.x", "x..xx..x", "x...xx.x", "xxx..x..", "x.xx...x", "xx..x..x", "x..x.xx.", "x...xxx."];   // ingen av dem er jevne, heller ikke når de går i ring
const puls1 = (t, bpm) => ({ tr: { [t]: "x..." }, gj: 1, bpm }), jevn = (t, bpm, gj = 2) => ({ tr: { [t]: "x...x...x...x..." }, bpm, gj });
// Sanger i to- eller firetakt uten opptakt, der noen av tonene er kortere enn pulsen
const PS = ["skjaere_havre", "klappe_kake", "naa_gaar_en", "fiskeskjaer", "petter_edderkopp", "hver_ting_har_sitt_hus", "rist_en_haand", "ride_ranke", "bae_bae"], rytmeAv = n => n.replace(/(^|\s)([A-H][#b]?\d)/g, "$1x");
const ordKlapp = n => { const u = []; for (const x of n.split(/[\s|]+/).filter(Boolean)) { if (u.length > 7) break; const d = Math.round(2 * (x.split(":")[1] || 1)); u.push(x[0] === "r" ? "–" : "👏", ...Array(d - 1).fill("–")); } return u.slice(0, 8).join(" "); };   // de fire første slagene av rytmen som tekst
const L = Q(`
1 # # Hva slår jevnt inni kroppen din? # ❤️ hjertet # 👃 nesen / 🦷 tennene / 👂 øret # Hjertet slår jevnt og trutt: bom, bom, bom. Det er pulsen din. # Legg hånda på brystet og kjenn etter.
1 # # Hva går helt **jevnt**? # 🕰️ ei klokke som tikker # 🍿 popcorn som popper / 🧱 klosser som ramler / 🐦 en fugl som kvitrer # Klokka tikker like fort hele tiden. Slik er pulsen også.
1 # k:klapp # Alle klapper pulsen til sangen. Hvordan klapper de? # 🤝 samtidig # 🔀 hulter til bulter / 🤫 uten hender # Når vi følger pulsen, kommer klappene samtidig.
12 # # Hva heter det jevne slaget i musikken? # ❤️ pulsen # 🎨 fargen / 📏 lengden / 🧥 jakka # Musikken har en **puls**, akkurat som hjertet ditt.
2 # # {N} vil vise pulsen med føttene. Hva gjør {N}? # k:tramp går på stedet, like fort hele tiden # 🧍 står helt stille / 🤸 slår hjul / 🛋️ sitter i sofaen # Å gå er en fin måte å vise pulsen på. Skrittene kommer jevnt.
2 # # Hva går **ikke** jevnt? # 🍿 popcorn som popper # 🕰️ ei klokke som tikker / ❤️ et hjerte som slår / 🥁 tromma i korpset # Popcorn popper når de vil. Vi vet aldri når neste popp kommer!
3 # # Hvor kan du kjenne pulsen din med to fingre? # ✋ på innsiden av håndleddet # 🦵 på kneet / 💇 i håret / 💅 på neglen # Under huden på håndleddet går det en blodåre. Der kjenner du hjerteslagene.
3 # # Musikken blir borte i to slag. Hva gjør pulsen? # ❤️ den går videre inni oss # 🛑 den slutter for alltid / 🔀 den blir rotete / 🐇 den blir dobbelt så rask # Pulsen går videre selv om det er stille. Tenk den inni deg, så er du klar når musikken kommer tilbake.
34 # # Korpset går i takt på 17. mai. Hva hjelper dem? # 🥁 tromma slår pulsen # 🚩 flaggene er røde / ☀️ sola skinner / 🍦 isen er god # Alle hører tromma. Da tar de skrittene samtidig.
4 # # I ringen klapper alle i hver sin puls. Hva skjer? # 🔀 Det blir rot. # 🤝 Det høres ut som ett klapp. / 🤫 Det blir stille. / 🎻 Det høres ut som en fiolin. # Når vi følger den samme pulsen, klinger det sammen.
4 # # {N} har mistet pulsen i sangen. Hva hjelper? # 👂 lytte til tromma og bli med igjen # 🏃 klappe så fort som mulig / 🙈 lukke ørene / 😠 bli sint og gå # Alle mister pulsen av og til. Lytt, og hopp inn igjen.
45 # # Vi synger «Bæ, bæ, lille lam». Kan vi klappe **både** pulsen og ordene? # 👏 Ja, vi deler oss i to lag. # 🙅 Nei, en sang har ingen puls. / 🙅 Nei, ord kan ikke klappes. / 🐑 Bare hvis vi har et lam. # Pulsen er jevn hele veien. Ordene er noen ganger raske og noen ganger langsomme. Ett lag klapper pulsen, og ett lag klapper ordene.
5 # # {N} klapper pulsen: jevnt hele veien. Hva klapper den som klapper **ordene**? # 🗣️ ett klapp på hver stavelse # ❤️ det samme jevne slaget / 🤫 ingenting / 🔊 bare de sterke ordene # «Bæ, bæ, lil-le lam» får fem klapp. Pulsen under får fire slag. Det er ikke det samme.
5 # # Hvorfor teller vi ofte «en, to, tre, fire» før vi spiller sammen? # 🤝 Da får alle den samme pulsen. # 🔢 Da øver vi på matte. / 😴 Da får alle hvile. / 🎻 Da blir instrumentene varme. # Tellingen viser hvor fort pulsen går. Så begynner alle samtidig.
`);
const JEVNT = ["🕰️ ei klokke som tikker", "❤️ et hjerte som slår", "🚶 rolige skritt", "🥁 tromma i korpset", "🚣 årer når noen ror", "🐎 en hest som traver", "i:metronom en metronom", "🚗 blinklyset på bilen"], ROT = ["🍿 popcorn som popper", "🐦 en fugl som kvitrer", "🧱 klosser som ramler", "🎆 fyrverkeri", "🍂 blader som rasler", "🚪 dører som smeller", "😂 noen som ler", "🌧️ dråper på ruta"];
const TUR = [["🐻", "Bjørnen går en tur"], ["🐘", "Elefanten går en tur"], ["🥁", "Korpset marsjerer"], ["🚣", "{N} ror båten"], ["🐎", "Hesten trasker hjem"], ["🔨", "{N} hamrer på en spiker"], ["🐫", "Kamelen går i sanden"], ["❤️", "Hjertet slår"], ["🕰️", "Klokka tikker"]];
ferdighet({ id: "mu1-puls", fag: "musikk", trinn: 1, kap: "Puls og rytme", navn: "Pulsen", ikon: "❤️", om: "Finn det jevne slaget, og klapp det.",
  forklar: () => [
    { t: "Legg hånda på brystet. Kjenner du hjertet? **Bom, bom, bom.** Det slår jevnt. Det er **pulsen** din.", f: vis2(em("❤️", 70), F.lyd({ tr: { basstromme: "x.o....." }, bpm: 100, gj: 8 }, { t: "Hør hjertet" })) },
    { t: "Musikk har også puls. Trykk på knappen, og klapp sammen med tromma!", f: vis2(rad(["k:klapp klapp", "k:klapp klapp", "k:klapp klapp", "k:klapp klapp"], { b: 78, h: 80 }), F.lyd({ ...SANG("fader_jakob", { takter: [1, 8], bpm: 100 }), tr: { basstromme: "X..." } }, { t: "Hør og klapp" })) },
    { t: "Pulsen er **jevn**: Det er like langt mellom alle slagene. Hør forskjellen.", f: F.lydbord([{ navn: "Jevnt", f: EGNE.rot("x.x.x.x.", 110), s: jevn("tamhoy", 100) }, { navn: "Rotete", f: EGNE.rot("xx...xxx", 110), s: { tr: { tamhoy: aatte("xx...x.xxx..x..x") }, bpm: 100 } }]) },
    { t: "Du kan vise pulsen på mange måter: klapp, tramp, slå på lårene, eller gå.", f: rad(["k:klapp klapp", "k:tramp tramp", "k:laar lår"]) },
    { t: "**Nå du!** Sett på musikken, og gå rundt i rommet. Ett skritt på hvert slag. Bytt til tramp når du hører den en gang til.", f: vis2(rad(["🚶 gå", "k:tramp tramp"]), F.lyd({ ...SANG("tyven_tyven", { takter: undefined }), tr: { basstromme: "X...x...", hihat: "x.x." } }, { t: "Hør og gå", sloyfe: true })) }
  ],
  oppgave: blanding(L, [
    [[1, 2, 3], 5, (r, n) => { const t = r.av(LYDER), bpm = r.av([88, 96, 104]), u = r.trekk(UJEVN, n < 3 ? 1 : 2); return hvem(r, `Hvem ${t === "klapp" ? "klapper" : "spiller"} **jevnt**?`, [[jevn(t, bpm), kl("x.x.x.x.")], ...u.map(p => [{ tr: { [t]: aatte(p) }, bpm, gj: 2 }, kl(p)])], "{S} holder en jevn puls. Det er like langt mellom alle slagene.", "Prøv å gå på stedet til hver lyd. Hvem er lettest å gå til?"); }],
    [[1, 2, 3], 4, (r, n) => { const a = r.hel([0, 2, 4, 6][n], [0, 5, 7, 9][n]), t = r.av(LYDER), st = { tr: { [t]: ganger("x...", a).replace(/ /g, "") }, bpm: r.av([76, 88, 100]) }; return TA("Tell slagene! Hvor mange hører du?", a, { t: `Det var ${a} slag. Tell høyt mens du lytter.`, f: F.lyd(st) }, "Rekk opp en finger for hvert slag.", { hor: st, hortekst: ganger("👏", a) }); }],
    [[1, 2, 3, 4, 5], 5, (r, n) => { const q = r.av(TUR), N = r.av(NAVN), a = [0, 4, 6, 8, 8, 8][n], bpm = r.av(n < 3 ? [72, 80, 88] : n < 5 ? [66, 80, 96, 108] : [60, 84, 100, 116]); return SL(`${q[1].replace("{N}", N)}. Slå **${a} jevne slag** på tromma.`, ganger("x", a), bpm, { t: `Du skulle slå ${a} slag med like langt mellomrom. Tenk «gå, gå, gå, gå».`, f: EGNE.tett("likt", 200) }, "Vent til tellingen er ferdig. Slå så i samme fart som den telte.", { fig: em(q[0], 74), hint: "Vent til tellingen er ferdig. Slå så i samme fart som den telte. Du kan høre slagene først." }); }],
    [[2, 3, 4], 2, (r, n) => TO(r, "Går det jevnt, eller er det rotete? Sorter.", ["❤️ Jevnt", "🍿 Rotete"], JEVNT, ROT, n * 2, "Det som går jevnt, har puls. Da vet vi når neste slag kommer.", "Kan du klappe med? Da er det jevnt.")],
    [[3, 4, 5], 5, (r, n) => { const id = r.av(PS), u = r.av(UJEVN), st = () => SANG(id, { i: r.av(["piano", "trekkspill", "marimba"]) }), a = st(), t = r.av(["klapp", "treblokkhoy"]), par = n < 5 ? [a.spor[0], { tr: aatte(u) }] : [a.spor[0], { n: rytmeAv(a.spor[0].n), i: "klapp", s: 1.2 }], feil = n < 5 ? { ...a, tr: { [t]: par[1].tr } } : { ...a, spor: [a.spor[0], par[1]] }; const riktig = { ...a, tr: { [n < 5 ? t : "klapp"]: "X..." } }; return hvem(r, `Dyrene klapper til «${TIT(id)}». Hvem klapper **pulsen**?`, [[riktig, "👏 – 👏 – 👏 – 👏 –"], [feil, n < 5 ? kl(u) : ordKlapp(a.spor[0].n)]], n < 5 ? "{S} klapper jevnt. Det er pulsen." : "{S} klapper jevnt. Det er pulsen. Den andre klapper ordene i sangen.", n < 5 ? "Hvem klapper like jevnt som ei klokke?" : "Pulsen er jevn hele veien. Ordene er noen ganger raskere."); }],
    [[4, 5], 4, (r, n) => { const a = n < 5 ? 6 : 8, k = r.hel(3, a - 1), t = r.av(["klapp", "tamhoy", "kubjelle"]), uten = { klapp: "klapp", tamhoy: "tromme", kubjelle: "bjelle" }[t], st = { tr: { hihat: ganger("x...", a).replace(/ /g, ""), [t]: Array.from({ length: a }, (_, i) => i + 1 === k ? "...." : "X...").join("") }, bpm: r.av([72, 80, 88]) }; return TA(`Du hører ${n < 5 ? "seks" : "åtte"} tikk. Hvilket tikk er **uten** ${uten}?`, k, { t: `Tikk nummer ${k} var uten ${uten}. Pulsen tikket videre likevel.`, f: F.lyd(st) }, "Tell hvert tikk høyt. Hvilket tall sier du når det bare tikker?", { hor: st, sakte: true, hortekst: Array.from({ length: a }, (_, i) => i + 1 === k ? "🤫" : "👏").join(" ") }); }]
  ], "Tenk på hjertet: bom, bom, bom.", .32) });
}
/* ============================================================
   Tempo: raskt og langsomt
   ============================================================ */
{
const MEL = ["lisa_gikk", "lille_lam", "bae_bae", "skjaere_havre", "blinke_stjerne", "fader_jakob", "bjornen_sover", "tyven_tyven", "lille_hans", "gni_gni_gni", "london_bridge"], INS = ["piano", "trekkspill", "marimba", "klarinett", "gitar", "trompet"];
const FART = { r: [1.75, "👏👏👏👏👏👏👏👏"], m: [1, "👏 – 👏 – 👏 – 👏 –"], l: [.52, "👏 – – – 👏 – – –"] };
const spill = (id, i, k) => { const b = F.SANGER[id].takt === "2/4" ? 92 : 104; const s = SANG(id, { i, bpm: Math.round(b * FART[k][0]), takter: F.SANGER[id].takt === "2/4" ? [1, 4] : [1, 2] }); return s; };
const farter = (r, n) => { const id = r.av(MEL), i = r.av(INS); return (n < 3 ? ["r", "l"] : ["r", "m", "l"]).map(k => [spill(id, i, k), FART[k][1]]); };
const L = Q(`
1 # # Hvilket dyr passer til **rask** musikk? # 🐇 haren # 🐌 sneglen / 🐢 skilpadda / 🐛 larven # Haren løper fort. Rask musikk går også fort.
1 # # Hvilket dyr passer til **langsom** musikk? # 🐢 skilpadda # 🐇 haren / 🐆 geparden / 🐝 bia # Skilpadda har god tid. Langsom musikk har også god tid.
1 # 👶 # Babyen skal sove. Hvordan synger vi? # l:langsom langsomt # l:rask raskt # En vuggesang går langsomt. Da blir babyen rolig.
2 # # Hva betyr ordet **tempo**? # 🏃 hvor fort musikken går # 🔊 hvor sterk musikken er / 🎨 hvilken farge den har / 🎻 hvem som spiller # Tempo er farten i musikken. Raskt tempo går fort. Langsomt tempo går sakte.
2 # 🏃 # Klassen skal løpe til musikk. Hvilket tempo hjelper? # l:rask raskt # l:langsom langsomt # Rask musikk gir oss lyst til å bevege oss fort.
2 # 🐘 # En trøtt elefant går hjem. Hvilken musikk passer? # l:langsom langsom # l:rask rask # Tunge, trøtte skritt går langsomt.
3 # # Vi synger «Lisa gikk til skolen» mye raskere enn i går. Hva er nytt? # 🏃 tempoet # 📖 ordene / 👧 navnet på jenta / 🎶 melodien # Det er den samme sangen. Bare farten er ny.
3 # # Toget kjører inn på stasjonen og skal stoppe. Hvordan blir musikken? # 🐢 langsommere og langsommere # 🐇 raskere og raskere / 🔁 like rask hele tiden # Toget bremser litt etter litt. Musikken kan gjøre det samme.
3 # # Raketten letter fra bakken. Hvordan blir musikken? # 🐇 raskere og raskere # 🐢 langsommere og langsommere / 😴 den sovner # Raketten får større og større fart.
34 # # Hvem viser tempoet til et helt orkester? # s:dirigent dirigenten # 🎟️ den som selger billetter / 👏 de som klapper / 💡 den som slår på lyset # Dirigenten beveger armene, så alle spiller like fort.
4 # # Er rask musikk alltid sterk? # 🐭 Nei, den kan være rask og svak. # 🦁 Ja, alltid. / 🐢 Ja, for langsom musikk er svak. / 🤫 Nei, rask musikk har ingen lyd. # Tenk på ei mus som løper: raskt, men veldig svakt!
4 # # To venner spiller samme sang, men i hvert sitt tempo. Hva skjer? # 🔀 De blir ikke ferdige samtidig. # 🤝 Det høres helt likt ut. / 🔇 Da kommer det ingen lyd. / 🎂 Da blir det bursdag. # Den som spiller raskt, blir ferdig først. Når vi spiller sammen, må vi ha samme tempo.
45 # # {N} synes sangen er vanskelig å spille. Hva er lurt? # 🐢 øve i langsomt tempo først # 🐇 spille så fort som mulig ~ Da kommer feilene fort også. / 🙈 lukke øynene og gjette / 🗑️ gi opp # Når vi øver langsomt, rekker fingrene å lære veien. Etterpå kan vi øke tempoet.
5 # # Vi lager musikk til ei skilpadde som plutselig ser en salat og løper. Hva gjør vi? # 🐢 langsomt først, så raskt # 🐇 raskt først, så langsomt / 🔁 likt hele tiden / 🤫 stille hele tiden # Når tempoet skifter, hører vi at noe hender i historien.
5 # # Pulsen i kroppen går fortere når du løper. Hva kan det ligne på i musikken? # 🏃 at tempoet øker # 🔊 at lyden blir svak / 🎻 at vi bytter instrument / 🤫 at det blir pause # Jo fortere pulsen går, jo raskere er tempoet. Det gjelder både i kroppen og i musikken.
5 # # Vi vil at en glad sang skal bli til en vuggesang. Hva gjør vi? # 😴 synger langsomt og svakt # 🔊 synger raskt og sterkt / 📖 bytter ut alle ordene / 🥁 slår hardt på tromma # Med nytt tempo og svakere lyd kan den samme melodien få en helt ny stemning.
`);
const RASK = ["🐆 en gepard", "🚀 en rakett", "🏎️ en racerbil", "⚡ et lyn", "🐇 en hare", "🐎 en hest i galopp", "🛷 en kjelke i bakken", "🐝 vingene til ei bie"], TREG = ["🐌 en snegle", "🐢 ei skilpadde", "🌱 ei plante som vokser", "☁️ ei sky som glir", "🧊 is som smelter", "🐛 en larve", "🌙 månen som står opp", "🐘 en trøtt elefant"];
const END = { opp: ["blir raskere og raskere", [72, 210], "👏 – – 👏 – 👏 👏👏👏👏"], ned: ["blir langsommere og langsommere", [210, 66], "👏👏👏👏 👏 – 👏 – – 👏"], likt: ["går like fort hele tiden", 120, "👏 – 👏 – 👏 – 👏 – 👏"] };
const RIFF = ["C4:.5 E4:.5 G4:.5 E4:.5", "G4:.5 G4:.5 E4:.5 C4:.5", "D4:.5 F#4:.5 A4:.5 F#4:.5", "E4:.5 G4:.5 E4:.5 D4:.5", "C4:.5 G4:.5 E4:.5 G4:.5", "A3:.5 C4:.5 E4:.5 C4:.5"];
ferdighet({ id: "mu1-tempo", fag: "musikk", trinn: 1, kap: "Puls og rytme", navn: "Raskt og langsomt", ikon: "🐇", om: "Tempo er farten i musikken.",
  forklar: () => [
    { t: "Hør på den samme melodien to ganger. Først går den **langsomt**, som skilpadda. Så går den **raskt**, som haren.", f: F.lydbord([{ navn: "Langsomt", f: F.lydmerke("langsom", { b: 90 }), s: spill("lisa_gikk", "piano", "l") }, { navn: "Raskt", f: F.lydmerke("rask", { b: 90 }), s: spill("lisa_gikk", "piano", "r") }]) },
    { t: "Farten i musikken heter **tempo**. Er slagene tett sammen, er tempoet raskt. Er det langt mellom dem, er det langsomt.", f: vis2(F.svg(260, 100, [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${i * 28 + 6}" y="6" width="9" height="32" rx="4" fill="#d9480f"/>`).join("") + [0, 1, 2, 3].map(i => `<rect x="${i * 74 + 6}" y="58" width="9" height="32" rx="4" fill="#1b7f3b"/>`).join(""), { alt: "Tette slag og slag med stort mellomrom" }), F.lyder([{ tr: { treblokkhoy: "x..." }, bpm: 190, gj: 12 }, { tr: { treblokkhoy: "x..." }, bpm: 66, gj: 4 }], { navn: ["raskt", "langsomt"] })) },
    { t: "Musikken kan også bli **raskere og raskere**, som et tog som starter. Dra armene rundt som hjulene!", f: vis2(em("🚂", 70), F.lyd({ tr: { kabasa: "X.xx", basstromme: "x..." }, bpm: [60, 230], gj: 24 }, { t: "Hør toget" })) },
    { t: "**Nå du!** Syng en sang du kan. Syng den som ei skilpadde. Syng den så som en hare. Hva er morsomst?", f: rad(["🐢 sakte", "🐇 fort"]) }
  ],
  oppgave: blanding(L, [
    [[1, 2], 4, (r) => { const id = r.av(MEL), k = r.av(["r", "l"]), st = spill(id, r.av(INS), k), N = { r: "rask", l: "langsom" }; return V(r, "Er musikken rask eller langsom?", `l:${N[k]} ${N[k]}`, [`l:${N[k === "r" ? "l" : "r"]} ${N[k === "r" ? "l" : "r"]}`], { t: k === "r" ? "Tonene kommer tett. Tempoet er raskt, som haren." : "Tonene har god tid. Tempoet er langsomt, som skilpadda.", f: F.lyd(st) }, "Gå på stedet til musikken. Må du løpe, eller kan du rusle?", { hor: st, hortekst: FART[k][1] }); }],
    [[1, 2, 3], 5, (r, n) => { const l = farter(r, n), ra = r.sjanse(.5); if (!ra) l.reverse(); return hvem(r, `Dyrene spiller samme sang. Hvem spiller **${ra ? "raskest" : "langsomst"}**?`, l, `{S} spiller ${ra ? "raskest" : "langsomst"}. Melodien er lik, men tempoet er forskjellig.`, "Trommel med fingrene til hver av dem. Hvem gir fingrene mest å gjøre?"); }],
    [[3, 4, 5], 3, (r) => { const l = farter(r, 3), ra = r.sjanse(.5); if (!ra) l.reverse(); return paaRekke(r, `Legg dyrene i rekkefølge. Den **${ra ? "raskeste" : "langsomste"}** først.`, l, "Rekkefølgen er {R}.", `Finn den ${ra ? "raskeste" : "langsomste"} først. Finn så den ${ra ? "langsomste" : "raskeste"}.`); }],
    [[3, 4, 5], 4, (r, n) => { const k = r.trekk(Object.keys(END), n < 4 ? 2 : 3), s = k[0], st = { spor: [{ n: (q => `${ganger(q, 6)} ${q.split(":")[0]}`)(r.av(RIFF)), i: r.av(["marimba", "piano", "gitar"]) }], tr: { [r.av(["klapp", "treblokkhoy", "tamburin"])]: "x..." }, bpm: END[s][1] }; return V(r, "Hva skjer med **tempoet**?", { f: EGNE.tett(s, 120), t: END[s][0], ord: END[s][0] }, k.slice(1).map(q => ({ f: EGNE.tett(q, 120), t: END[q][0], ord: END[q][0] })), { t: `Musikken ${END[s][0]}.`, f: vis2(EGNE.tett(s, 220), F.lyd(st)) }, "Klapp med fra starten. Må hendene skynde seg mer eller mindre til slutt?", { hor: st, hortekst: END[s][2] }); }],
    [[2, 3, 4, 5], 4, (r, n) => { const ra = r.sjanse(.5), a = ra ? 8 : n < 4 ? 4 : 6, bpm = ra ? r.av([120, 128, 136]) : r.av([60, 64, 70]), [e, h] = r.av(ra ? [["🐇", "Haren hopper"], ["🏃", "{N} løper"], ["🐕", "Hunden løper etter ballen"], ["🐎", "Hesten galopperer"]] : [["🐢", "Skilpadda går"], ["🐘", "Den trøtte elefanten går"], ["🐻", "Bjørnen rusler"], ["🐫", "Kamelen går i sanden"]]); return SL(`${h.replace("{N}", r.av(NAVN))}. Slå ${a} ${ra ? "**raske**" : "**langsomme**"}, jevne slag.`, ganger("x", a), bpm, { t: ra ? "Raskt og jevnt. Slagene kommer tett." : "Langsomt og jevnt. Tell rolig mellom slagene.", f: em(e, 74) }, "Hør på tellingen først. Den viser hvor fort du skal slå.", { fig: em(e, 74), tol: ra ? .15 : .22 }); }],
    [[2, 3, 4], 2, (r, n) => TO(r, "Hvilken musikk passer? Sorter.", ["🐇 Rask musikk", "🐢 Langsom musikk"], RASK, TREG, n * 2, "Det som farer av sted, passer til raskt tempo. Det som har god tid, passer til langsomt.", "Farer det av sted, eller har det god tid?")],
    [[4, 5], 4, (r, n) => { const id = r.av(MEL), i = r.av(["piano", "trompet", "marimba", "klarinett"]), alle = [["rask", "sterk"], ["rask", "svak"], ["langsom", "sterk"], ["langsom", "svak"]].map(([f, s]) => { const st = spill(id, i, f === "rask" ? "r" : "l"); st.spor = st.spor.map(x => ({ ...x, s: s === "sterk" ? 1 : .1 })); const l = s === "sterk" ? "LA!" : "la"; return [st, (f === "rask" ? ganger(l, 6) : `${l} … ${l} … ${l}`) + (s === "svak" ? " (svakt)" : ""), f, s]; }), v = r.bland(alle).slice(0, n); return hvem(r, `Hvem spiller musikk som er **${v[0][2]} og ${v[0][3]}**?`, v.map(x => [x[0], x[1]]), `{S} spiller ${v[0][2] === "rask" ? "raskt" : "langsomt"} og ${v[0][3]}t.`, "Finn først de som har riktig tempo. Hør så hvem av dem som har riktig styrke.", { fig: rad([`l:${v[0][2]} ${v[0][2]}`, `l:${v[0][3]} ${v[0][3]}`], { anim: false }) }); }]
  ], "Tenk på haren og skilpadda.", .32) });
}
/* ============================================================
   Ekko: herme rytmer med ta og ti-ti
   ============================================================ */
{
const RY = []; for (let i = 0; i < 16; i++) { const k = [0, 1, 2, 3].map(j => i >> j & 1 ? "2" : "1").join(""); if (new Set(k).size > 1) RY.push(k); }   // alle firere med både ta og ti-ti
const SLAGT = ["klapp", "treblokkhoy", "claves", "tamburin", "bongohoy", "skarptromme", "tamhoy", "kubjelle"], til = k => [...k].map(c => c === "1" ? "x..." : "x.x.").join(""), si = k => [...k].map(c => c === "1" ? "ta" : "ti-ti").join(" "), noter = k => [...k].map(c => c === "1" ? "x" : "x:.5 x:.5").join(" "), klapp = k => [...k].reduce((a, c) => a + +c, 0);
const lyd = (k, t = "klapp", bpm = 88) => ({ tr: { [t]: til(k) + "...." }, bpm });
const andre = (r, k, n) => r.trekk(RY.filter(x => x !== k && x.length === k.length), n);
// Bilder av ting etter hvor mange klapp (stavelser) ordet har
const ORD = { 1: ["☀️ sol", "🐱 katt", "🚗 bil", "👟 sko", "🏠 hus", "🐟 fisk", "🧀 ost", "🐶 hund", "📖 bok", "🌳 tre", "✋ hånd", "🐮 ku"], 2: ["🍎 eple", "🌸 blomster", "🚲 sykkel", "⭐ stjerne", "🌙 måne", "🥚 egget", "🍪 kjeksen", "🐔 høna", "🚌 bussen", "🥕 gulrot", "🐷 grisen", "🔑 nøkkel", "🧦 sokker"], 3: ["🐘 elefant", "🍊 appelsin", "🦋 sommerfugl", "🍍 ananas", "☂️ paraply", "🦖 dinosaur", "🍓 jordbæret"], 4: ["🐊 krokodille", "🍫 sjokolade", "🥞 pannekake", "🐞 marihøne", "🚁 helikopter"] };
const L = Q(`
1 # 🏔️ # Du roper «hei!» mot fjellet, og fjellet svarer «hei!». Hva heter det? # 🗣️ et ekko # 🎂 en kake / 🌧️ regn / 🥁 ei tromme # Et **ekko** er lyden som kommer tilbake. Vi kan være ekko for hverandre.
1 # 👏 # {N} klapper: klapp, klapp. Vi er ekkoet. Hva gjør vi? # 👏 klapper det samme # 😴 sovner / 🏃 løper bort / 🤫 er stille # Ekkoet gjør akkurat det samme, rett etterpå.
12 # g:baller/1 # Én stor ball er ett rolig klapp. Hva sier vi da? # ta # ti-ti # Ett klapp på ett slag heter **ta**.
12 # g:baller/2 # To små baller er to raske klapp. Hva sier vi da? # ti-ti # ta # To raske klapp på ett slag heter **ti-ti**.
2 # # Hva er viktigst når du skal være ekko? # 👂 lytte godt først # 📣 klappe sterkest / 🏃 klappe først / 👀 se en annen vei # Ekkoet må høre hele rytmen før det svarer.
23 # # Hvor mange raske «ti» får plass i ett «ta»? # g:baller/2 to # 5️⃣ fem / 8️⃣ åtte / 0️⃣ ingen # Ett slag kan være én **ta** eller to raske: **ti-ti**.
3 # ☀️ # Si «sol» og klapp. Passer det til ta eller ti-ti? # ta # ti-ti # «Sol» har ett klapp. Det er en ta.
3 # 🍎 # Si «ep-le» og klapp. Passer det til ta eller ti-ti? # ti-ti # ta # «Ep-le» har to klapp etter hverandre. Det er ti-ti.
4 # # {N} klapper «ta ta ti-ti ta». Hvor er de raske klappene? # 3️⃣ på det tredje slaget # 1️⃣ på det første slaget / 2️⃣ på det andre slaget / 4️⃣ på det siste slaget # Tell slagene: 1 ta, 2 ta, 3 **ti-ti**, 4 ta.
45 # # Går **pulsen** fortere når vi klapper ti-ti? # ❤️ Nei, den går like fort. # 🐇 Ja, dobbelt så fort. / 🐢 Den går saktere. / 🛑 Den stopper. # Pulsen er den samme. Vi legger bare to klapp inn i ett slag.
5 # # «Ti-ti ti-ti ti-ti ti-ti» og «ta ta ta ta». Hvilken varer lengst? # 🤝 De varer like lenge. # 🐇 ti-ti-rekka / 🐢 ta-rekka # Begge har fire slag. Ti-ti har bare flere klapp i hvert slag.
`);
ferdighet({ id: "mu1-ekko", fag: "musikk", trinn: 1, kap: "Puls og rytme", navn: "Rytme-ekko", ikon: "👏", om: "Herm etter rytmer med ta og ti-ti.",
  forklar: () => [
    { t: "Når du roper mot et fjell, svarer det det samme. Det er et **ekko**. Vi kan være ekko med hendene. Hør!", f: vis2(rad(["👏 først", "→", "👏 ekko"]), F.lyd({ tr: { klapp: til("1121") + ".".repeat(16), tamhoy: ".".repeat(16) + til("1121") }, bpm: 92, gj: 2 })) },
    { t: "Ett rolig klapp heter **ta**. Klapp med!", f: vis2(EGNE.baller("1111", 200), F.lyd({ tr: { klapp: til("1111") }, bpm: 84, gj: 2 })) },
    { t: "To raske klapp heter **ti-ti**. De får plass på ett slag, der det ellers er én ta.", f: vis2(EGNE.baller("1211", 200), F.lyd({ tr: { klapp: til("1211"), basstromme: "o...o...o...o..." }, bpm: 84, gj: 2 })) },
    { t: "Ord har også rytme! **Sol** er ta. **Ep-le** er ti-ti. Si det du ser, og klapp samtidig.", f: vis2(rad(["☀️ sol", "🍎 eple", "☀️ sol", "🍎 eple"], { b: 80, h: 80 }), F.lyd(lyd("1212"))) },
    { t: "**Nå er du ekkoet!** Hør på klappene. Når det blir stille, klapper du det samme.", f: vis2(rad(["👂 hør", "👏 herm"]), F.lyd({ tr: { klapp: ["1111", "1211", "2211", "1221"].map(k => til(k) + ".".repeat(16)).join(""), hihat: "o..." }, bpm: 84 }, { t: "Hør og herm", sakte: true })) }
  ],
  oppgave: blanding(L, [
    [[1, 2, 3], 4, (r, n) => { const a = r.av(RY), likt = r.sjanse(.5), b = likt ? a : n < 2 ? r.av(["1111", "2222"]) : andre(r, a, 1)[0], t = r.trekk(SLAGT, 2), d = r.trekk(Object.keys(DYR), 2), hor = [lyd(a, t[0]), lyd(b, t[1])]; return V(r, `${stor1(DYR[d[0]])} spiller først. Er ${DYR[d[1]]} et **riktig ekko**?`, likt ? "👍 ja, helt likt" : "👎 nei, ikke likt", [likt ? "👎 nei, ikke likt" : "👍 ja, helt likt"], { t: likt ? `Begge spilte «${si(a)}».` : `Først kom «${si(a)}», og så kom «${si(b)}». Det var ikke likt.`, f: vis2(EGNE.baller(a, 150) + EGNE.baller(b, 150), F.lyder(hor, { navn: d })) }, "Klapp det første mønsteret selv. Klapp så det andre. Var det det samme?", { hor, hornavn: d, hortekst: `${d[0]} ${si(a)}  ${d[1]} ${si(b)}` }); }],
    [[1, 2, 3, 4], 5, (r, n) => { const k = n < 2 ? r.av(RY).slice(0, 3) : r.av(RY), t = r.av(SLAGT), f = n < 2 ? r.trekk(["111", "112", "121", "211", "122", "212", "221"].filter(x => x !== k), 1) : andre(r, k, Math.min(3, n - 1 + (n < 3))), st = lyd(k, t, n < 3 ? 80 : 92); return V(r, "Hvilken rytme hører du? Stor ball er ta, to små er ti-ti.", { f: EGNE.baller(k, 130) }, f.map(x => ({ f: EGNE.baller(x, 130) })), { t: `Det var «${si(k)}». Klapp og si det høyt.`, f: vis2(EGNE.baller(k, 200), F.lyd(st, { sakte: true })) }, "Pek på en ball for hvert klapp. Når går det fort?", { hor: st, sakte: true, hortekst: si(k) }); }],
    [[2, 3, 4], 4, (r, n) => { const k = r.av(RY), t = r.av(SLAGT), l = [k, ...andre(r, k, n < 4 ? 1 : 2)]; return hvem(r, "Se på ballene. Hvem spiller **denne** rytmen?", l.map(x => [lyd(x, t), si(x)]), `{S} spiller «${si(k)}».`, "Si rytmen høyt først: stor ball er «ta», to små er «ti-ti».", { fig: EGNE.baller(k, 210) }); }],
    [[1, 2, 3, 4, 5], 6, (r, n) => { const k = n < 2 ? r.av(["1111", "2111", "1121", "1112", "1211"]) : n < 5 ? r.av(RY) : ganger(r.av(RY.filter(x => klapp(x) < 7)), 2).replace(" ", ""), bpm = r.av([66, 72, 80]), se = n < 4, ord = si(k.slice(0, 4)); return SL(se ? `Slå rytmen på tromma: **${si(k)}**.` : `Vær **ekko**! Trykk på «Hør rytmen», og slå det samme på tromma.${n > 4 ? " Rytmen går **to ganger**." : ""}`, noter(k), bpm, { t: `Rytmen er «${ord}»${n > 4 ? ", to ganger" : ""}.`, f: F.lyd({ n: noter(k), i: "treblokkhoy", bpm }, { t: "Hør rytmen", sakte: true }) }, `Si «${ord}» høyt mens du slår.`, se ? { fig: EGNE.baller(k, 220) } : { hortekst: `Slå slik: ${ord}${n > 4 ? ", to ganger etter hverandre" : ""}.` }); }],
    [[2, 3, 4], 3, (r, n) => { const a = r.hel(1, n < 3 ? 3 : 4), o = r.av(ORD[a]), [e, w] = o.split(" "); return TA(`Si «${w}» og klapp. Hvor mange klapp får ordet?`, a, { t: `«${stor1(w)}» får ${a} klapp.`, f: em(e, 70) }, "Si ordet sakte, og legg hånda under haka. Hver gang haka går ned, er det ett klapp.", { fig: em(e, 74) }); }],
    [[3, 4, 5], 2, (r, n) => TO(r, "Klapp ordene. Er de **ta** eller **ti-ti**?", ["ta (ett klapp)", "ti-ti (to klapp)"], ORD[1], ORD[2], n < 4 ? 5 : 7, "Ord med ett klapp er ta. Ord med to klapp er ti-ti.", "Si ordet og klapp samtidig. Hører du ett eller to klapp?")],
    [[4, 5], 3, (r, n) => { const k = r.av(RY) + (n > 4 ? r.av(["1", "2"]) : ""), l = [...k].map(c => c === "1" ? "ta" : "ti-ti"), st = lyd(k, r.av(SLAGT), 76); return { type: "bygg", sp: "Hør på rytmen. Bygg den med **ta** og **ti-ti**.", svar: l, ekstra: r.trekk(["ta", "ti-ti"], 1), skille: " ", siBrikke: true, hor: st, sakte: true, hortekst: `👏 er ett klapp i slaget, 👏👏 er to: ${[...k].map(c => c === "1" ? "👏" : "👏👏").join(" – ")}`, les: "Hør på rytmen. Bygg den med ta og ti-ti.", losning: { t: `Rytmen er «${si(k)}».`, f: vis2(EGNE.baller(k, 230), F.lyd(st, { sakte: true })) }, hint: "Trykk på «Sakte», og si «ta» eller «ti-ti» for hvert slag." }; }],
    [[4, 5], 4, (r, n) => { const k = r.av(RY), l = [k, ...andre(r, k, n < 5 ? 1 : 2)], E1 = r.trekk(ORD[1], 1)[0].split(" "), E2 = r.trekk(ORD[2], 1)[0].split(" "), bilde = x => ({ f: rad([...x].map(c => c === "1" ? E1[0] : E2[0]), { anim: false, b: 70, h: 70 }) }), st = lyd(k, "klapp", 76); return V(r, `Si bildene høyt: «${E1[1]}» og «${E2[1]}». Hvilken rad passer til klappene?`, bilde(k), l.slice(1).map(bilde), { t: `«${stor1(E1[1])}» er ta, og «${E2[1]}» er ti-ti. Klappene var «${si(k)}».`, f: vis2(rad([...k].map(c => c === "1" ? E1.join(" ") : E2.join(" ")), { anim: false, b: 84, h: 78 }), F.lyd(st, { sakte: true })) }, `«${stor1(E1[1])}» får ett klapp. «${stor1(E2[1])}» får to raske.`, { hor: st, sakte: true, hortekst: si(k) }); }]
  ], "Lytt først. Klapp så det samme.", .28) });
}
/* ============================================================
   Mønstre
   ============================================================ */
{
const KN = { k: "klapp", t: "tramp", l: "laar", n: "knips", b: "bryst" }, KT = { k: "klapp", t: "basstromme", l: "congademp", n: "kantslag", b: "tamlav" }, SI = { k: "klapp", t: "tramp", l: "lår", n: "knips", b: "bryst" };
const FORM = { 1: ["ab", "aab"], 2: ["ab", "aab", "abb"], 3: ["aab", "abb", "abc", "aabb"], 4: ["abc", "aabb", "abac", "abcb", "aaab"], 5: ["abac", "abcb", "aabc", "abbc", "abcd"] };
const enhet = (r, n) => { const f = r.av(FORM[n]), b = r.trekk(n < 3 ? ["k", "t", "l"] : Object.keys(KN), new Set(f).size); return [...f].map(c => b["abcd".indexOf(c)]); };
const ikonet = (k, b) => F.kroppsrytme(k, { navn: false, tall: [""] }).replace(/max-width:[\d.]+px/, `max-width:${b}px`);   // samme tegning som i radene, for «klapp» og «bryst» er nesten like når hele kroppen vises
const kropp = k => ({ f: ikonet(k, 110), t: SI[k], ord: SI[k] }), somLyd = (l, bpm = 116) => { const tr = {}; l.forEach((k, i) => { tr[KT[k]] = tr[KT[k]] || Array(l.length).fill("...."); tr[KT[k]][i] = "x..."; }); return { tr: Object.fromEntries(Object.entries(tr).map(([a, b]) => [a, b.join("")])), bpm }; };
const tegnet = (l, v = {}) => F.kroppsrytme(l.join(" "), { navn: false, tall: Array(16).fill(""), ...v });
const erMonster = l => { for (let p = 1; p <= l.length / 2; p++) if (l.every((x, i) => i < p || x === l[i - p])) return true; return false; };
// Hvor mange ruter som kan være den gale, når bare én skal rettes og mønsteret begynner riktig
const retter = m => { const ut = new Set(); for (let p = 2; p <= 4; p++) { const feil = m.map((x, i) => x !== m[i % p] ? i : -1).filter(i => i >= 0); if (feil.length === 1) ut.add(feil[0]); } return ut.size; };
// Trommemønstre i åtte ruter, satt sammen av en firer som gjentas
const TO4 = ["x.x.", "x...", "xx..", "x..x", ".x.x", "..x.", "xxx.", "x.xx", ".xx.", "..xx"], TROMN = { basstromme: "tromme", klapp: "klapp", tamburin: "tamburin", kubjelle: "kubjelle", treblokkhoy: "treblokk", maracas: "rasle" };   // navnene på radene
const INST = { basstromme: "🥁 tromme", triangel: "i:triangel triangel", klapp: "👏 klapp", maracas: "i:maracas maracas", kubjelle: "i:kubjelle kubjelle", guiro: "i:guiro guiro" }, INH = { basstromme: "bom", triangel: "pling", klapp: "klapp", maracas: "tsj", kubjelle: "klonk", guiro: "krrr" };
const L = Q(`
1 # 🔴 🔵 🔴 🔵 # Fargene er lagt i et mønster. Hvilken farge kommer nå? # 🔴 rød # 🔵 blå # Rød, blå, rød, blå … så kommer rød. Vi kan lage slike mønstre med lyd også!
1 # 🍎 🍌 🍎 🍌 # Si «eple, banan, eple, banan». Hva sier du nå? # 🍎 eple # 🍌 banan / 🍇 druer # Mønsteret er eple og banan om igjen og om igjen.
12 # # Hva er et **mønster**? # 🔁 noe som kommer igjen på samme måte # 🎲 noe som er nytt hver gang / 🤫 noe som er stille / 🏁 noe som bare kommer én gang # Når det samme kommer igjen og igjen, er det et mønster. Musikk er full av mønstre!
2 # # Hvilket dyr har et mønster på kroppen? # 🦓 sebraen # 🐘 elefanten / 🐻 bjørnen / 🐬 delfinen # Sebraen har striper: svart, hvit, svart, hvit. Rytmer kan også være «stripete»!
2 # k:tramp k:klapp k:tramp k:klapp # {N} gjør dette mange ganger. Hva slags mønster er det? # 👣 tramp, klapp # 👏 klapp, klapp / 👣 tramp, tramp / 🤫 ingen lyd # Tramp og klapp, tramp og klapp. Prøv det selv!
3 # # Vi vil at mønsteret «klapp, klapp, tramp» skal bli til en lang rytme. Hva gjør vi? # 🔁 gjentar det mange ganger # 🛑 stopper etter én gang / 🔀 bytter lyd hver gang / 🤫 gjør det uten lyd # Når vi gjentar et mønster, blir det en rytme andre kan danse til.
34 # # {N} har laget et klappemønster. Hvordan kan {N} huske det til i morgen? # 🖍️ tegne det # 🙈 lukke øynene / 🏃 klappe fortere / 🧦 legge det i en sokk # En tegning hjelper oss å huske lyder. Musikere skriver også ned lyder med tegn.
4 # # To mønstre har like mange slag. Kan vi spille dem **samtidig**? # 🤝 Ja, da passer de sammen. # 🙅 Nei, det går aldri an. / 🤫 Ja, men da hører vi ingenting. / 🎂 Bare på bursdager. # Når mønstrene er like lange, starter de på nytt samtidig. Slik lager et band rytme.
45 # # Et mønster går «lår, lår, klapp» om igjen. Hvilken lyd er nummer **seks**? # k:klapp klapp # k:laar lår / k:tramp tramp # Tell: lår 1, lår 2, klapp 3, lår 4, lår 5, **klapp 6**.
5 # # {N} vil gjøre mønsteret litt mer spennende uten å ødelegge det. Hva er lurt? # 🎁 bytte ut én lyd hver fjerde gang # 🔀 gjøre noe nytt på hvert slag / 🛑 slutte å spille / 😴 spille saktere til alle sovner # Vi kjenner igjen mønsteret, men får en liten overraskelse. Slik gjør mange musikere.
`);
ferdighet({ id: "mu1-monster", fag: "musikk", trinn: 1, kap: "Puls og rytme", navn: "Lag rytmemønstre", ikon: "🔁", om: "Klapp, tramp, klapp, tramp … hva kommer nå?",
  forklar: () => [
    { t: "Tramp, klapp, tramp, klapp … Når noe kommer igjen og igjen, er det et **mønster**. Bli med!", f: vis2(F.kroppsrytme("t k t k", { navn: false, tall: Array(8).fill("") }), F.lyd({ ...somLyd([..."tktk"]), gj: 3 })) },
    { t: "Vi kan bruke hele kroppen: klapp, tramp, lår, knips og bryst. Hør hvor ulike lydene er.", f: F.lydbord([..."ktlnb"].map(k => ({ navn: stor1(SI[k]), f: ikonet(k, 90), s: { tr: { [KT[k]]: "x...x..." }, bpm: 100 } }))) },
    { t: "Dette mønsteret er litt lengre: **lår, lår, klapp**. Si det høyt mens du gjør det.", f: vis2(F.kroppsrytme("l l k l l k", { navn: false, tall: Array(8).fill("") }), F.lyd({ ...somLyd([..."llkllk"]), gj: 2 })) },
    { t: "**Lag ditt eget!** Trykk på rutene. Trykk på Spill, og hør mønsteret gå rundt og rundt.", f: F.trommemaskin({ tr: { klapp: "..x...x.", tamburin: "x...x..." }, steg: 8, bpm: 80 }) }
  ],
  oppgave: blanding(L, [
    [[1, 2, 3, 4], 6, (r, n) => { const u = enhet(r, n), vis = Math.max(u.length * 2, n < 2 ? 4 : 5), alle = Array.from({ length: vis + 1 }, (_, i) => u[i % u.length]), s = alle[vis], f = r.bland([...new Set([...u.filter(x => x !== s), ...(n > 1 ? r.trekk(Object.keys(KN), 5) : [])])].filter(x => x !== s)).sort((a, b) => u.includes(b) - u.includes(a)).slice(0, n < 2 ? 1 : 2); const rekke = alle.slice(0, vis); return V(r, "Se på mønsteret. Hva kommer i ruta med spørsmålstegn?", kropp(s), f.map(kropp), { t: `Mønsteret er «${u.map(k => SI[k]).join(", ")}» om igjen. Så kommer ${SI[s]}.`, f: vis2(tegnet([...rekke, s]), F.lyd(somLyd([...rekke, s]))) }, "Gjør bevegelsene fra starten, og si dem høyt. Hva vil kroppen gjøre nå?", { fig: tegnet([...rekke, "?"]), hor: somLyd(rekke), hornavn: "Hør mønsteret", hortekst: rekke.map(k => SI[k]).join(", ") + " …" }); }],
    [[2, 3, 4], 3, (r, n) => { const mulig = ["k", "t", "n"], s = new Set(), l = n + 1; while (s.size < (n < 3 ? 2 : 3)) { const k = Array.from({ length: l }, () => r.av(mulig)).join(""); if (new Set(k).size > 1) s.add(k); } const v = [...s], st = somLyd([...v[0]], 88), LY1 = { k: "klapp", t: "bom", n: "tikk" }; return V(r, "Tramp sier «bom», knips sier «tikk». Hvilken rad passer til det du hører?", { f: tegnet([...v[0]]) }, v.slice(1).map(x => ({ f: tegnet([...x]) })), { t: `Du hørte ${[...v[0]].map(k => SI[k]).join(", ")}.`, f: vis2(tegnet([...v[0]]), F.lyd(st, { sakte: true })) }, "Hvilken lyd kommer først: bom, klapp eller tikk?", { hor: st, sakte: true, hortekst: [...v[0]].map(k => LY1[k]).join(" – ") }); }],
    [[1, 2, 3, 4, 5], 6, (r, n) => { const [A1, B1] = r.trekk(Object.keys(TROMN).filter(x => x !== "basstromme"), 2), m = r.trekk(TO4, 2), en = n < 2, d = en ? { [A1]: m[0] + m[0] } : n < 4 ? { [A1]: m[0] + m[0], basstromme: m[1] + m[1] } : n < 5 ? { [A1]: m[0] + m[0], basstromme: "x...x..." } : { [A1]: m[0] + m[0], [B1]: m[1] + m[1], basstromme: "x...x..." }, tegn = n < 3 ? d : Object.fromEntries(Object.entries(d).map(([k, t]) => [k, t.slice(0, 4)])), start = n > 3 ? { basstromme: "x...x..." } : undefined; return { type: "trommebrett", sp: n < 3 ? "Lag det **samme** mønsteret som på bildet." : "Her er starten på et mønster. Spill det **to ganger** etter hverandre.", svar: d, ...(start ? { start } : {}), puls: 4, bpm: 60, navn: TROMN, fig: F.trommer(tegn, { puls: 4, navn: TROMN }), les: n < 3 ? "Lag det samme mønsteret som på bildet. Trykk på rutene." : "Her er starten på et mønster. Spill det to ganger etter hverandre. Trykk på rutene.", losning: { t: n < 3 ? "Se på én rad om gangen, og tell rutene." : "De fire første rutene er lik bildet. De fire siste er helt like de fire første.", f: F.lyd({ tr: d, bpm: 60, gj: 2 }, { t: "Hør mønsteret" }) }, hint: n < 3 ? "Ta én rute om gangen. Er den fylt på bildet, trykker du på den." : "Lag først de fire rutene på bildet. Lag så det samme en gang til." }; }],
    [[2, 3, 4], 3, (r, n) => { const l = r.trekk(Object.keys(INST), n < 4 ? 3 : 4), tr = {}; l.forEach((k, i) => { tr[k] = Array.from({ length: l.length }, (_, j) => j === i ? "x...x..." : "........").join(""); }); const st = { tr, bpm: 100 }; return RE("Hør godt etter. Hva kom først, og hva kom så? Legg lydene i rekkefølge.", l.map(k => INST[k]), { t: `Rekkefølgen var ${l.map(k => INST[k].split(" ").slice(1).join(" ")).join(", ")}.`, f: F.lyd(st, { sakte: true }) }, "Hør bare etter den første lyden. Finn den. Hør så etter den neste.", { hor: st, sakte: true, hortekst: l.map(k => INH[k] + " " + INH[k]).join(" – ") }); }],
    [[3, 4, 5], 4, (r, n) => { const u = enhet(r, n), ok = Array.from({ length: 8 }, (_, i) => u[i % u.length]), rot = () => { let l; do l = Array.from({ length: 8 }, () => r.av([...new Set(u)])); while (erMonster(l) || l.some((x, i) => i > 2 && x === l[i - 1] && x === l[i - 2] && x === l[i - 3])); return l; }, f = [rot(), rot()]; while (f[1].join() === f[0].join()) f[1] = rot(); return V(r, "Bare én av radene er et **mønster** som gjentar seg. Hvilken?", { f: tegnet(ok) }, f.map(x => ({ f: tegnet(x) })), { t: `Her kommer «${u.map(k => SI[k]).join(", ")}» igjen og igjen.`, f: vis2(tegnet(ok), F.lyd(somLyd(ok))) }, "Si radene høyt. Hvilken er lett å fortsette på?"); }],
    [[4, 5], 4, function feilen(r, n) { const u = enhet(r, n < 5 ? 3 : 4), l = Array.from({ length: 8 }, (_, i) => u[i % u.length]), p = r.hel(u.length + 1, 7), s = l[p - 1], ny = r.av([...new Set(u)].filter(x => x !== s)), m = l.slice(); m[p - 1] = ny; if (retter(m) > 1) return feilen(r, n); return TA("Mønsteret begynner riktig, men så blir **én** lyd feil. I hvilken rute er feilen?", p, { t: `Mønsteret er «${u.map(k => SI[k]).join(", ")}». I rute ${p} skulle det vært ${SI[s]}, ikke ${SI[ny]}.`, f: tegnet(l, { tall: ["1", "2", "3", "4", "5", "6", "7", "8"] }) }, "Gjør bevegelsene fra starten. Hvor stopper det opp?", { fig: tegnet(m, { tall: ["1", "2", "3", "4", "5", "6", "7", "8"] }) }); }]
  ], "Si mønsteret høyt fra starten.", .24) });
}
}
