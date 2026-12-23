/* Stjernereisen: samfunnsfag, 1. trinn, del 2 (stedet der jeg bor, fest og gamle dager). Hjelperne er de samme som i samfunn-1.js. */
{
/* ---------- Hjelpere ---------- */
const em = (e, s = 62) => F.svg(92, 84, `<text x="46" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: 120 });
// Flere bilder på rad: "🧒 🍦"
const bilder = (s, str = 56, anim = false) => { const l = String(s).split(" "); return F.svg(l.length * (str * 1.35) + 12, str * 1.4, l.map((e, i) => { const g = `<text x="${rd(6 + (i + .5) * str * 1.35)}" y="${rd(str * 1.05)}" font-size="${str}" text-anchor="middle">${e}</text>`; return anim ? A.inn(g, i * .5) : g; }).join(""), { maks: l.length * str * 1.5 + 12 }); };
const erE = t => /\p{Extended_Pictographic}/u.test(t);
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const bredde = t => [...t].reduce((s, c) => s + (/[mwæMW]/.test(c) ? 1.5 : /[ijlt.,!' ]/.test(c) ? .6 : 1), 0);
// Kort med bilde og ord på rad: [["👵", "mormor"], "→", ["👩", ["mamma", "rod"]]]
const kort = (l, { d = .1, p = .55, s = 24 } = {}) => {
  let x = 6, ut = "";
  l.forEach((k, i) => {
    if (typeof k === "string") { ut += A.vis(F.tx(x + 14, 62, k, { s: 34 }), d + i * p); x += 34; return; }
    const [e, o] = k, [t, f] = Array.isArray(o) ? o : [o || "", "ink"], w = Math.max(88, bredde(t) * s * .6 + 24);
    ut += A.inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="${t ? 116 : 84}" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + (/^</.test(e) ? `<g transform="translate(${rd(x + w / 2 - 38)} 6) scale(.83)">${e}</g>` : `<text x="${rd(x + w / 2)}" y="63" font-size="48" text-anchor="middle">${e}</text>`) + (t ? F.tx(x + w / 2, 104, t, { s, f, v: 800 }) : ""), d + i * p); x += w + 10;
  });
  return F.svg(x, l.some(k => typeof k !== "string" && k[1]) ? 126 : 94, ut, { maks: Math.min(560, x * 1.15) });
};
// Snakkebobler: [["👧🏽", "tekst"], …]. Annenhver står til høyre, som i en tegneserie.
const snakk = (l, { d = .1, p = 1.1, m = 25 } = {}) => {
  let y = 6, ut = "";
  l.forEach(([e, t], i) => {
    const li = bryt(t, m), h = li.length * 22 + 18, w = Math.max(60, Math.max(...li.map(bredde)) * 10.4 + 28), hoyre = i % 2, bx = hoyre ? 308 - w : 72, H = Math.max(h, 52);
    ut += A.inn(`<text x="${hoyre ? 344 : 34}" y="${y + H / 2 + 16}" font-size="46" text-anchor="middle">${e}</text><path d="M${hoyre ? 306 : 74} ${y + H / 2 - 7}l${hoyre ? 14 : -14} 9 ${hoyre ? -14 : 14} 7z" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5" stroke-linejoin="round"/><rect x="${rd(bx)}" y="${rd(y + (H - h) / 2)}" width="${rd(w)}" height="${h}" rx="15" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + li.map((q, j) => F.tx(bx + w / 2, y + (H - h) / 2 + 24 + j * 22, q, { s: 18, v: 600 })).join(""), d + i * p); y += H + 12;
  });
  return F.svg(380, y, ut, { maks: 440 });
};

/* ---------- Spørsmål fra lister ----------
   Hver linje: nivåer|bilder|spørsmål|riktig svar|feil / feil|forklaring|hint
   Et svar kan begynne med et bilde («🏠 et hus») eller et ansikt («@sint»). */
const bit = s => { if (typeof s !== "string") return s; if (s[0] === "@") return { f: ansikt(s.slice(1)), t: FJES[s.slice(1)] }; const m = /^(\S*\p{Extended_Pictographic}\S*)\s+(.+)$/u.exec(s); return m ? { f: em(m[1]), t: m[2] } : erE(s) ? { f: em(s) } : s; };
const ordet = x => typeof x === "string" ? x : x.t || "";
const ren = x => ordet(x).replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "").trim();
// Svarene leses høyt etter spørsmålet, for dem som ikke leser ennå
const lest = (sp, l) => { const t = l.map(ren).filter(Boolean).map(x => /[.!?»]$/.test(x) ? x : x + "."); return [sp, ...t].join(" ").replace(/\b11([0236]|67)\b/g, (m) => m.split("").join(" ")).replace(/\b111\b/g, "1 1 1"); };
const V = (r, sp, svar, feil, losning, hint, mer = {}) => { const s = bit(svar), l = r.bland([s, ...feil.map(bit)]); return { type: "valg", sp, valg: l, svar: s, les: lest(mer.les || sp, l), losning, hint, ...mer, ...(mer.les ? { les: lest(mer.les, l) } : {}) }; };
const FL = (r, sp, ja, nei, losning, hint, mer = {}) => { const a = ja.map(bit), b = nei.map(bit); return { type: "flervalg", sp, riktige: a, feil: b, les: lest(sp, r.bland([...a, ...b])), losning, hint, ...mer }; };
const SO = (r, sp, kurver, ting, losning, hint, mer = {}) => ({ type: "sorter", sp, kurver, ting, les: lest(sp, [...kurver, ...ting.map(t => t[0])]), losning, hint, ...mer });
const abc = l => l.map(ren).filter(Boolean).sort((a, b) => a.localeCompare(b, "nb"));   // så lesingen ikke røper rekkefølgen
const RE = (sp, svar, losning, hint, mer = {}) => ({ type: "rekke", sp, svar: svar.map(bit), les: lest(sp, abc(svar)), losning, hint, ...mer });
const PA = (sp, par, losning, hint, mer = {}) => ({ type: "par", sp, par: par.map(p => p.map(bit)), les: lest(sp, abc(par.map(p => p[1]))), losning, hint, ...mer });
const liste = s => s.trim().split("\n").map(l => { const [n, e, sp, a, b, los, hint] = l.split("|").map(x => x.trim()); return { n, e, sp, a, b: b.split(" / "), los, hint }; });
// Hint som passer til spørsmålet: [[mønster, hint], …]. Første som passer, gjelder.
const tips = (L, par) => L.forEach(x => { const h = par.find(p => p[0].test(x.sp)); if (!x.hint && h) x.hint = h[1]; });
const linjer = s => s.trim().split("\n").map(l => l.split("|").map(x => x.trim()));
const SP = (L, n, r, hint, sp0 = "") => { const x = r.av(L.filter(q => q.n.includes(n))), s = bit(x.a), vis = x.e && !x.e.split(" ").includes(x.a.split(" ")[0]); return V(r, sp0 + x.sp, x.a, x.b, { t: x.los, f: s.f || (x.e ? bilder(x.e) : undefined) }, x.hint || hint, { fig: vis ? bilder(x.e) : undefined }); };   // bildet må ikke røpe svaret
// To kurver: a fra den ene listen og b fra den andre. «forkl» lager forklaringen av det som ble trukket.
const TO = (r, sp, kurver, A1, B1, antall, losning, hint) => { const na = Math.max(1, Math.min(antall - 1, r.hel(Math.floor(antall / 2), Math.ceil(antall / 2)))), a = r.trekk(A1, na), b = r.trekk(B1, antall - na); return SO(r, sp, kurver, r.bland([...a.map(x => [x, 0]), ...b.map(x => [x, 1])]), typeof losning === "function" ? losning(a, b) : losning, hint); };

const NAVN = ["Ali", "Mia", "Noor", "Emil", "Sara", "Jonas", "Amina", "Leo", "Ella", "Omar", "Nils", "Maja", "Áilu", "Elle", "Kim", "Linh", "Adam", "Ida", "Tiril", "Yusuf", "Olav", "Zara", "Mikkel", "Hanna"];
const HODER = ["👧🏻", "👧🏽", "👧🏿", "👦🏻", "👦🏽", "👦🏿", "🧒🏼", "🧒🏾"];


/* ============================================================
   STEDET DER JEG BOR
   ============================================================ */
/* ---------- Kart ---------- */
// Ting sett rett ovenfra, i en rute på 92 x 84
const O1 = (i, b = 3) => `<g stroke="#1d1a2f" stroke-width="${b}" stroke-linejoin="round" stroke-linecap="round">${i}</g>`;
const OVEN = {
  seng: O1(`<rect x="22" y="5" width="48" height="74" rx="7" fill="#d9a066"/><rect x="28" y="10" width="36" height="17" rx="6" fill="#fff"/><path d="M26 34h40v39H26z" fill="#3b82f6"/><path d="M26 34h40v10H26z" fill="#fff"/>`),
  kopp: O1(`<path d="M68 34h12v16H68" fill="none" stroke-width="7"/><circle cx="44" cy="42" r="30" fill="#fff"/><circle cx="44" cy="42" r="22" fill="#7a4a21"/>`),
  hus: O1(`<rect x="10" y="12" width="72" height="60" fill="#d8472f"/><path d="M10 42h72M22 12v60M34 12v60M46 12v60M58 12v60M70 12v60" stroke-width="1.500"/><path d="M10 42h72" stroke-width="4"/><rect x="58" y="20" width="13" height="13" fill="#8a8595"/>`),
  bil: O1(`<rect x="4" y="22" width="7" height="0" /><path d="M36 22l-6-5M36 62l-6 5" /><rect x="6" y="20" width="80" height="44" rx="16" fill="#ff5a45"/><path d="M28 26q-6 16 0 32h8V26zM62 26q5 16 0 32h-7V26z" fill="#bfe3ff"/><path d="M83 27v7M83 50v7" stroke="#ffd23f" stroke-width="5"/>`),
  tre: O1(`<path d="M46 6q14-6 20 8q16 2 14 17q10 12-3 21q0 15-16 14q-10 13-22 4q-16 5-20-9Q4 54 11 40Q6 24 21 21Q26 4 46 6z" fill="#22a559"/><path d="M34 26q6-6 12-2M54 40q7-3 10 4M28 50q6-4 11 2" fill="none" stroke="#0f5c30"/>`),
  barn: O1(`<path d="M34 62l-3 12M58 62l3 12" stroke-width="10"/><ellipse cx="46" cy="44" rx="36" ry="17" fill="#ffd23f"/><circle cx="46" cy="42" r="19" fill="#7a4a21"/><path d="M42 61q4 5 8 0z" fill="#e0a878"/>`),
  paraply: O1([0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4, b = a + Math.PI / 4, p = v => `${rd(46 + 37 * Math.cos(v))} ${rd(42 + 37 * Math.sin(v))}`; return `<path d="M46 42L${p(a)}L${p(b)}z" fill="${i % 2 ? "#fff" : "#ec4899"}"/>`; }).join("") + `<circle cx="46" cy="42" r="4" fill="#1d1a2f"/>`),
  kano: O1(`<path d="M46 2q22 40 0 80q-22-40 0-80z" fill="#d9a066"/><path d="M46 12q13 30 0 60q-13-30 0-60z" fill="#8a5a2b"/><path d="M38 28h16M37 54h18" stroke="#fff" stroke-width="6"/>`),
  hatt: O1(`<circle cx="46" cy="42" r="37" fill="#4b4560"/><circle cx="46" cy="42" r="21" fill="#d8472f"/><circle cx="46" cy="42" r="17" fill="#6b647f"/>`),
  stol: O1(`<rect x="20" y="20" width="52" height="54" rx="7" fill="#d9a066"/><rect x="16" y="7" width="60" height="14" rx="6" fill="#8a5a2b"/>`),
  gryte: O1(`<path d="M4 42h16M72 42h16" stroke-width="9"/><circle cx="46" cy="42" r="31" fill="#9b95a8"/><circle cx="46" cy="42" r="25" fill="#c9c4d6"/><circle cx="46" cy="42" r="6" fill="#1d1a2f"/>`),
  bord: O1(`<rect x="8" y="16" width="76" height="52" rx="9" fill="#d9a066"/><path d="M16 30h60M16 44h60M16 58h60" stroke-width="1.500" opacity=".5"/>`),
  teppe: O1(`<rect x="8" y="16" width="76" height="52" fill="#8b5cf6"/><path d="M20 16v52M32 16v52M60 16v52M72 16v52" stroke="#ffd23f" stroke-width="5"/><path d="M8 20h-5M8 32h-5M8 44h-5M8 56h-5M84 20h5M84 32h5M84 44h5M84 56h5" stroke-width="2"/>`),
  plante: O1(`<circle cx="46" cy="42" r="17" fill="#c2622d"/>` + [0, 1, 2, 3, 4, 5].map(i => `<path d="M46 42q12-14 0-34q-12 20 0 34z" fill="#22a559" transform="rotate(${i * 60} 46 42)"/>`).join("")),
  hylle: O1(`<rect x="6" y="26" width="80" height="30" fill="#8a5a2b"/>` + ["#ff5a45", "#3b82f6", "#ffd23f", "#22a559", "#8b5cf6", "#ff9a1f", "#3b82f6"].map((f, i) => `<rect x="${12 + i * 10}" y="31" width="8" height="20" fill="${f}" stroke-width="1.500"/>`).join("")),
  lekekasse: O1(`<rect x="12" y="16" width="68" height="52" fill="#ff9a1f"/><circle cx="32" cy="36" r="11" fill="#ff5a45"/><rect x="46" y="26" width="20" height="16" fill="#3b82f6"/><circle cx="60" cy="54" r="8" fill="#22a559"/><path d="M24 56h16" stroke-width="5"/>`)
};
const OVNAVN = { seng: ["🛏️", "en seng"], kopp: ["☕", "en kopp"], hus: ["🏠", "et hus"], bil: ["🚗", "en bil"], tre: ["🌳", "et tre"], barn: ["🧒", "et barn"], paraply: ["☂️", "en paraply"], kano: ["🛶", "en kano"], hatt: ["🎩", "en hatt"], stol: ["🪑", "en stol"], gryte: ["🥘", "en gryte"] }, SETT = { seng: "senga", stol: "stolen", bord: "bordet", teppe: "teppet", plante: "planten", hylle: "bokhylla", lekekasse: "lekekassa" };
const oven = k => F.svg(92, 84, OVEN[k], { maks: 130 });
// Rom sett ovenfra. t: [oppe v, oppe h, nede v, nede h, midten]. dor og vindu er "v" eller "h"
const PLASS = [[74, 84], [276, 84], [74, 200], [276, 200], [175, 142]], PLNAVN = ["oppe til venstre", "oppe til høyre", "nede til venstre", "nede til høyre", "midt i rommet"];
const rom = (t, dor, vindu, { navn = true, merk = -1 } = {}) => { const dx = dor === "v" ? 74 : 276, vx = vindu === "v" ? 74 : 276; return F.svg(350, 320, `<rect x="12" y="26" width="326" height="262" fill="var(--kort)" stroke="${FARGE.ink}" stroke-width="8"/>` + `<path d="M${dx - 26} 288h52" stroke="var(--kort)" stroke-width="10"/><path d="M${dx - 26} 288v-42a48 42 0 0 1 48 42" fill="none" stroke="${FARGE.graa}" stroke-width="3" stroke-dasharray="5 5"/><path d="M${vx - 32} 26h64" stroke="#59b7ff" stroke-width="10"/>` + F.tx(dx, 313, "dør", { s: 18, f: "rod" }) + F.tx(vx, 16, "vindu", { s: 18, f: "bla" }) + t.map((k, i) => { const [x, y] = PLASS[i]; return A.inn((merk === i ? `<circle cx="${x}" cy="${y - 6}" r="42" fill="#ffd23f" opacity=".55"/>` : "") + `<g transform="translate(${x - 32} ${y - 35}) scale(.7)">${OVEN[k]}</g>` + (navn ? F.tx(x, y + 40, SETT[k].replace("lekekassa", "leker"), { s: 15, v: 600 }) : ""), .1 + i * .12); }).join(""), { maks: 400 }); };

/* Kart med ruter: 4 bortover og 3 nedover */
const STEDER = [["🏫", "skolen"], ["🏪", "butikken"], ["⛪", "kirka"], ["🌳", "parken"], ["⚽", "fotballbanen"], ["🚏", "busstoppet"], ["📚", "biblioteket"], ["🏥", "sykehuset"], ["🚉", "stasjonen"], ["🏊", "svømmehallen"], ["🕌", "moskeen"], ["🎡", "lekeplassen"]], NAVNPAA = Object.fromEntries([["🏠", "huset"], ...STEDER]);
const PIL = { h: ["➡️", 1, 0, "til høyre"], v: ["⬅️", -1, 0, "til venstre"], o: ["⬆️", 0, -1, "opp"], n: ["⬇️", 0, 1, "ned"] }, midt = c => [44 + (c % 4) * 76, 42 + Math.floor(c / 4) * 72];
const flytt = (c, m) => { const x = c % 4 + PIL[m][1], y = Math.floor(c / 4) + PIL[m][2]; return x < 0 || x > 3 || y < 0 || y > 2 ? -1 : y * 4 + x; };
const rutekart = (l, { ruter = [], lys = [] } = {}) => F.svg(316, 228, `<rect width="316" height="228" rx="14" fill="#a9a3bb"/>` + l.map((e, c) => { const [x, y] = midt(c); return `<rect x="${x - 32}" y="${y - 30}" width="64" height="60" rx="9" fill="${e === "🚧" ? "#d9d4e6" : lys.includes(c) ? "#ffe98a" : "#dff3df"}"/>`; }).join("") + ruter.map(([veg, f, dy = 0], i) => { const p = veg.map(c => midt(c)).map(([x, y]) => [x + dy, y + dy]); return A.tegn(`<path d="${p.map((q, j) => (j ? "L" : "M") + q.join(" ")).join("")}" fill="none" stroke="${FARGE[f]}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`, .3 + i * .9, 1); }).join("") + l.map((e, c) => { const [x, y] = midt(c); return e ? `<text x="${x}" y="${y + 13}" font-size="36" text-anchor="middle">${e}</text>` : ""; }).join(""), { maks: 440 });
// Alle veier med akkurat så mange steg, uten å gå på samme rute to ganger
const veier = (fra, til, steg, stengt = []) => { const ut = [], ga = (c, sett, m) => { if (c === til && m.length === steg) { ut.push(m); return; } if (m.length >= steg || c === til) return; for (const k in PIL) { const nx = flytt(c, k); if (nx >= 0 && !sett.includes(nx) && !stengt.includes(nx)) ga(nx, [...sett, nx], m + k); } }; ga(fra, [fra], ""); return ut; };
const spor = (fra, m) => { const l = [fra]; for (const k of m) l.push(flytt(l[l.length - 1], k)); return l; }, avst = (a, b) => Math.abs(a % 4 - b % 4) + Math.abs(Math.floor(a / 4) - Math.floor(b / 4)), lesPil = m => [...m].map(k => PIL[k][3]).join(", ");
// Et tilfeldig kart med huset på «hjem». fast: { rute: bilde }
const nyttKart = (r, hjem, antall, fast = {}) => { const brukt = Object.values(fast), l = Array(12).fill(""), ledig = r.bland(l.map((_, i) => i).filter(i => i !== hjem && !(i in fast))), st = r.bland(STEDER.map(s => s[0]).filter(e => !brukt.includes(e))); l[hjem] = "🏠"; Object.entries(fast).forEach(([c, e]) => l[c] = e); ledig.slice(0, antall).forEach((c, i) => l[c] = st[i]); return l; };
const sted = e => ({ f: em(e, 52), t: NAVNPAA[e] });

// Kart med farger: A, B, C og D står på vann, skog, hus og åker
const FARGET = { vann: ["Blått er vann.", ["Hvor kan du bade?", "Hvor kan du ro en båt?", "Hvor kan du fiske?"]], skog: ["Grønt er skog.", ["Hvor kan du klatre i trær?", "Hvor finner du flest trær?", "Hvor kan du sanke kongler?"]], hus: ["Røde firkanter er hus.", ["Hvor bor folk?", "Hvor kan du ringe på en dør?", "Hvor kan du besøke noen?"]], aker: ["Gult er åker.", ["Hvor dyrker bonden korn?", "Hvor kjører traktoren og sår?"]] };
const fargekart = (speil, bokst, forkl) => { const X = x => speil ? 360 - x : x, ST = { vann: [82, 62], skog: [276, 60], hus: [92, 178], aker: [268, 176] }; return F.svg(360, forkl ? 288 : 240, `<rect width="360" height="236" rx="12" fill="#e9f2d8"/><g transform="${speil ? "translate(360 0) scale(-1 1)" : ""}"><path d="M20 58q8-46 62-42t66 40t-52 48t-76-46z" fill="#59b7ff" stroke="#1257b5" stroke-width="2"/><path d="M196 24q60-26 128 4q26 40 6 72q-62 22-130 0q-22-40-4-76z" fill="#2f8f4e"/><path d="M206 140h124v78H206z" fill="#ffd84d" stroke="#b98900" stroke-width="2"/><path d="M0 128q90-20 176 0t184-10" fill="none" stroke="#5f5b70" stroke-width="9"/><path d="M176 128q-6 50 6 108" fill="none" stroke="#5f5b70" stroke-width="7"/>${[[36, 152], [66, 196], [118, 150], [138, 200], [30, 204], [140, 168]].map(([x, y]) => `<rect x="${x}" y="${y}" width="18" height="18" fill="#d8232a" stroke="#1d1a2f" stroke-width="1.500"/>`).join("")}</g>` + Object.keys(ST).map(k => { const [x, y] = ST[k]; return A.inn(`<circle cx="${X(x)}" cy="${y}" r="17" fill="#fff" stroke="#1d1a2f" stroke-width="3"/><text x="${X(x)}" y="${y + 7}" font-size="20" font-weight="900" text-anchor="middle" fill="#1d1a2f">${bokst[k]}</text>`, .3); }).join("") + (forkl ? [["#59b7ff", "vann"], ["#2f8f4e", "skog"], ["#d8232a", "hus"], ["#ffd84d", "åker"], ["#5f5b70", "vei"]].map(([f, t], i) => `<rect x="${8 + i * 71}" y="256" width="20" height="20" fill="${f}" stroke="${FARGE.ink}" stroke-width="1.500"/>` + F.tx(32 + i * 71, 272, t, { s: 16, a: "start", v: 600 })).join("") : ""), { maks: 480 }); };
const KRT = liste(`
12|🗺️|Hva er et kart?|En tegning av et sted ovenfra|En sang om en lang og fin reise / En kasse full av gamle sko|Et kart viser hvor ting er, sett rett ovenfra.
12|🐦|Hvem ser verden slik kartet viser den?|🐦 En fugl høyt oppe|🐛 En mark i jorda / 🐟 En fisk i vannet|Kartet er tegnet som om du ser rett ned fra lufta.|Kartet er sett rett ovenfra. Hvem kan være der oppe?
12|🌍|Hva viser en globus?|🌍 Hele jorda|🏠 Bare huset ditt / 🏫 Bare skolen|En globus er rund, akkurat som jorda.|Hva er stort og rundt, akkurat som globusen?
12|🧭|Når er det lurt å ha et kart?|🥾 På tur i ukjent skog|🛁 I badekaret hjemme / 🛏️ I senga om kvelden|Med kart kan du finne veien dit du skal, og hjem igjen.|Hvor er det lett å gå seg bort?
2|🔵|Hva er oftest **blått** på et kart?|💧 Vann|🏠 Hus / 🌲 Skog|Sjøer, elver og hav er blå på kartet.|Hva er blått ute i naturen?
2|🟢|Hva er ofte **grønt** på et kart?|🌲 Skog|💧 Vann / 🛣️ Vei|Mange kart viser skogen med grønn farge.|Hva er grønt ute i naturen?
23|📏|Kan huset være like stort på kartet som i virkeligheten?|Nei, da ble kartet altfor stort.|Ja, alle kart er like store som byen. / Ja, hvis huset er rødt.|Alt på kartet er gjort mye mindre, så det får plass på et ark.|Hvor stort er arket som kartet er tegnet på?
23|⬆️|Du holder kartet foran deg. Hvor er **øverst**?|⬆️ Oppe|⬇️ Nede / ➡️ Til høyre|Øverst er den delen som er lengst oppe på arket.|Pek på den delen av arket som er lengst fra magen din.
23|🐶|Noor tegner kart over hagen. Hva bør hun **ikke** tegne med?|🐶 Hunden som løper rundt|🌳 Treet ved gjerdet / 🏠 Huset med garasjen|Hunden flytter seg hele tiden. Kartet viser ting som står fast.|Hva er ikke på samme sted hele tiden?
34|📱|Pappa bruker kart på mobilen. Hva kan det kartet gjøre som papirkartet ikke kan?|📍 Vise hvor vi er nå|🎨 Vise ting med farger / 🛣️ Vise hvor veiene går|Begge har farger og veier. Mobilen vet også hvor du er.|Hva vet mobilen som papiret ikke vet?
34|🔋|Hva kan et papirkart som mobilen ikke alltid kan?|Virke uten strøm|Vise hvor veiene går / Vise hvor skolen er|Når batteriet er tomt, er det fint å ha et kart av papir.|Hva skjer når batteriet på mobilen er tomt?
34|🏫|Du skal forklare skoleveien til en ny i klassen. Hva er mest nyttig å si?|⛪ «Sving ved den røde kirka.»|🐦 «Sving der fuglen satt i går.» / ☁️ «Gå mot den store skyen.»|Kirka står fast. Fuglen og skyen flytter seg.|Hva er på samme sted hver dag?
34|🧱|Et kart over klasserommet er gammelt. Pultene er flyttet. Hva må vi gjøre?|✏️ Tegne et nytt kart|🙈 Late som ingenting / 🪑 Kaste pultene|Et kart må stemme med virkeligheten for å hjelpe oss.|Kartet skal vise hvordan det er nå.
45|🏠 ❌|Per tegner et kart, men glemmer veiene. Hva blir vanskelig?|Å finne ut hvor vi kan gå|Å se hvor mange hus det er / Å se hvilken farge det har|Veiene viser hvordan vi kommer fra et sted til et annet.|Hva bruker vi veier til?
45|❄️|Det er vinter, og vannet på kartet er blått. Når du kommer fram, er alt hvitt. Hva har skjedd?|❄️ Vannet har fått is og snø|🗺️ Noen har stjålet vannet / 🎨 Noen har malt det hvitt|Kartet viser ikke været. Sjøen er der, under isen og snøen.|Hva skjer med vann når det er veldig kaldt?
45|🗺️ 🗺️|Ett kart viser hele Norge. Et annet viser bare skolen. Hvilket er best for å finne biblioteket på skolen?|Kartet over skolen|Kartet over Norge / Begge er like gode|På et kart over Norge er skolen så liten at vi ikke ser den.|På hvilket kart er skolen størst?
45|🧭|To barn tegner kart over den samme parken. Kartene er litt ulike. Hvorfor?|De har valgt å vise ulike ting.|Ett av barna har aldri sett en park. / Parker ser ulike ut for hvert øye.|Den som lager kartet, velger hva som skal være med.|Hvem bestemmer hva som skal være med på et kart?`);
ferdighet({
  id: "sf1-kart", fag: "samfunn", trinn: 1, kap: "Stedet der jeg bor", navn: "Kart over rom og vei", ikon: "🗺️", om: "Se verden ovenfra, og finn veien på kartet.",
  forklar: () => [
    { t: "Et **kart** viser et sted **ovenfra**, slik en fugl ser det.", f: F.svg(300, 96, `<text x="46" y="62" font-size="56" text-anchor="middle">🏠</text>` + A.vis(F.tx(110, 58, "→", { s: 34 }), .5) + A.inn(`<g transform="translate(140 6)">${OVEN.hus}</g>`, .9) + F.tx(262, 56, "ovenfra", { s: 16 }), { maks: 400 }) },
    { t: "Slik ser et **rom** ut ovenfra. Finn **senga**, **døra** og **vinduet**!", f: rom(["seng", "hylle", "plante", "stol", "teppe"], "h", "v") },
    { t: "På kartet kan vi gå **opp**, **ned**, **til venstre** og **til høyre**.", f: kort([["⬆️", "opp"], ["⬇️", "ned"], ["⬅️", "venstre"], ["➡️", "høyre"]], { s: 19 }) },
    { t: "Følg den røde streken fra **huset** til **skolen**. Den går to ruter til høyre og én ned.", f: rutekart(["🏠", "", "", "⛪", "🌳", "", "🏫", "", "", "🏪", "", "🚏"], { ruter: [[[0, 1, 2, 6], "rod"]], lys: [0, 6] }) },
    { t: "**Fargene** forteller noe: Blått er vann. Grønt er skog. Røde firkanter er hus.", f: fargekart(false, { vann: "A", skog: "B", hus: "C", aker: "D" }, true) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk at du er en fugl og ser rett ned.";
    if (n === 1 && t < .62 || n === 2 && t < .15) {
      const K = Object.keys(OVNAVN), k = r.av(K), rundt = ["kopp", "hatt", "gryte", "paraply"], f = r.trekk(K.filter(x => x !== k && !(rundt.includes(k) && rundt.includes(x))), 2), [e, navn] = OVNAVN[k];
      if (r.sjanse(.55)) return V(r, "Slik ser det ut **ovenfra**. Hva er det?", `${e} ${navn}`, f.map(x => OVNAVN[x].join(" ")), { t: `Det er **${navn}**, sett rett ovenfra.`, f: kort([[e, ""], "→", [OVEN[k], ""]]) }, hint, { fig: oven(k) });
      return { ...V(r, `Hvordan ser **${navn}** ut ovenfra?`, { f: oven(k) }, f.map(x => ({ f: oven(x) })), { t: `Slik ser **${navn}** ut når du ser rett ned.`, f: kort([[e, ""], "→", [OVEN[k], ""]]) }, hint), fig: em(e) };
    }
    if (n <= 2 && t < (n < 2 ? .88 : .5) || n >= 4 && t < .14) {
      const l = r.trekk(Object.keys(SETT), 5), dor = r.av(["v", "h"]), vindu = r.av(["v", "h"]);
      if (n >= 4) {
        const andre = [r.bland(l), r.bland(l)].map(q => q.join() === l.join() ? l.slice().reverse() : q), d = dor === "v" ? 2 : 3, w = vindu === "v" ? 0 : 1, ok = q => q[4] === l[4] && q[w] === l[w] && q[d] === l[d], tekst = `**${stor1(SETT[l[w]])}** er ved vinduet. **${stor1(SETT[l[d]])}** er ved døra. **${stor1(SETT[l[4]])}** er midt i rommet.`;
        if (!andre.some(ok) && andre[0].join() !== andre[1].join()) { const v = r.bland([l, ...andre]), i = v.indexOf(l); return { type: "valg", sp: tekst + " Hvilket kart passer?", valg: v.map((q, j) => ({ f: rom(q, dor, vindu, { navn: false }), t: "ABC"[j] })), svar: { f: rom(l, dor, vindu, { navn: false }), t: "ABC"[i] }, les: tekst.replace(/\*/g, "") + " Hvilket kart passer? A, B eller C?", hint: "Finn vinduet først. Det er blått. Hva er der?", losning: { t: `Kart **${"ABC"[i]}** passer. ` + tekst, f: rom(l, dor, vindu) } }; }
      }
      const d = dor === "v" ? 2 : 3, w = vindu === "v" ? 0 : 1, sp = r.av([["Hva er **midt** i rommet?", 4], ["Hva er nærmest **døra**?", d], ["Hva er nærmest **vinduet**?", w], ...(n > 1 ? [0, 1, 2, 3].map(i => [`Hva er **${PLNAVN[i]}** på kartet?`, i]) : [])]), i = sp[1], fig = rom(l, dor, vindu);
      const s = { f: oven(l[i]), t: SETT[l[i]] }, f = r.trekk(l.filter((_, j) => j !== i), 2).map(k => ({ f: oven(k), t: SETT[k] }));
      return V(r, sp[0], s, f, { t: `**${stor1(SETT[l[i]])}** er der. Se den gule ringen.`, f: rom(l, dor, vindu, { merk: i }) }, "Døra er nede, og vinduet er den blå streken oppe.", { fig });
    }
    if (n === 2 && t < .82) {   // naboruter
      const c = r.av([5, 6, 5, 6, 1, 2, 9, 10]), m = r.av(Object.keys(PIL).filter(k => flytt(c, k) >= 0)), nabo = Object.keys(PIL).map(k => flytt(c, k)).filter(x => x >= 0), st = r.trekk(STEDER, nabo.length + 1), l = Array(12).fill(""); l[c] = st[0][0]; nabo.forEach((x, i) => l[x] = st[i + 1][0]); const s = l[flytt(c, m)], navn = { h: "til høyre for", v: "til venstre for", o: "over", n: "under" }[m], fig = rutekart(l, { lys: [c] });
      return V(r, `Hva er **${navn}** ${st[0][1]} på kartet?`, sted(s), r.trekk(l.filter(e => e && e !== s && e !== l[c]), 2).map(sted), { t: `Finn ${st[0][1]} i den gule ruta. Gå én rute ${PIL[m][3]}. Der er **${NAVNPAA[s]}**.`, f: rutekart(l, { lys: [c, flytt(c, m)] }) }, `Finn ${st[0][1]} først. Se etter den gule ruta.`, { fig });
    }
    if (n === 3 && t < .5 || n === 4 && t < .24) {   // følg pilene
      const hjem = r.hel(0, 11), L = n < 4 ? r.hel(2, 3) : r.hel(4, 5), mål = r.av([...Array(12).keys()].filter(c => c !== hjem && veier(hjem, c, L).length)), m = r.av(veier(hjem, mål, L)), l = nyttKart(r, hjem, 6, { [mål]: r.av(STEDER)[0] }), s = l[mål], fig = rutekart(l, { lys: [hjem] }), piler = [...m].map(k => PIL[k][0]).join(" ");
      return V(r, `Start ved huset. Følg pilene: ${piler} Hvor kommer du?`, sted(s), r.trekk(l.filter(e => e && e !== s && e !== "🏠"), 2).map(sted), { t: `Gå ${lesPil(m)}. Da kommer du til **${NAVNPAA[s]}**.`, f: rutekart(l, { lys: [hjem, mål], ruter: [[spor(hjem, m), "rod"]] }) }, "Pek på huset. Flytt fingeren én rute for hver pil.", { fig, les: `Start ved huset. Følg pilene: ${lesPil(m)}. Hvor kommer du?` });
    }
    if (n === 3 && t < .82) { const speil = r.sjanse(.5), k = r.bland(["A", "B", "C", "D"]), bk = { vann: k[0], skog: k[1], hus: k[2], aker: k[3] }, ting = r.av(["vann", "skog", "hus", "aker"]), fig = fargekart(speil, bk, true), sp = r.av(FARGET[ting][1]); return { type: "valg", sp, valg: ["A", "B", "C", "D"], svar: bk[ting], fig, les: `${sp} Velg A, B, C eller D.`, hint: "Hva betyr fargene? Se på de små rutene under kartet.", losning: { t: `${FARGET[ting][0]} Det er ved **${bk[ting]}**.`, f: fig } }; }
    if (n >= 4 && t < (n === 4 ? .6 : .42)) {   // bygg veien med piler
      const L = n < 5 ? 3 : 4; for (let i = 0; i < 40; i++) {
        const hjem = r.hel(0, 11), maal = r.av([...Array(12).keys()].filter(c => avst(c, hjem) === (n < 5 ? r.av([2, 3]) : L))); if (maal === undefined) continue; const A0 = avst(hjem, maal), alle = veier(hjem, maal, A0); if (n < 5 && alle.length < 2 || n > 4 && alle.length < 3) continue;
        const inni = [...new Set(alle.flatMap(m => spor(hjem, m).slice(1, -1)))], st = r.trekk(inni, n < 5 ? r.hel(0, 1) : 2), ok = veier(hjem, maal, A0, st); if (!ok.length || n > 4 && ok.length > 2) continue;
        const l = nyttKart(r, hjem, 0, { [maal]: r.av(STEDER)[0], ...Object.fromEntries(st.map(c => [c, "🚧"])) }), s = l[maal], fig = rutekart(l, { lys: [hjem, maal] }), mv = [...ok[0]].map(k => PIL[k][0]), ekstra = r.trekk(Object.values(PIL).map(p => p[0]).filter(p => !mv.includes(p) || r.sjanse(.3)), 2);
        return { type: "bygg", sp: `Lag den **korteste** veien fra huset til ${NAVNPAA[s]}. Hver pil er én rute.${st.length ? " Du kan ikke gå der det er stengt 🚧." : ""}`, svar: mv, ekstra, skille: " ", ogsaa: ok.slice(1).map(m => [...m].map(k => PIL[k][0]).join(" ")), fig, les: `Lag den korteste veien fra huset til ${NAVNPAA[s]}. Hver pil er én rute.${st.length ? " Du kan ikke gå der det er stengt." : ""}`, hint: `Du trenger ${A0} piler. Pek på veien med fingeren først.`, losning: { t: `En riktig vei er: ${lesPil(ok[0])}.${ok.length > 1 ? " Det finnes flere riktige veier." : ""}`, f: rutekart(l, { lys: [hjem, maal], ruter: [[spor(hjem, ok[0]), "rod"]] }) } };
      }
    }
    if (n >= 4 && t < (n === 4 ? .8 : .8)) {   // rekkefølge på veien, eller hvilken vei er kortest
      if (n === 5 && t < .62) for (let i = 0; i < 40; i++) {
        const hjem = r.hel(0, 11), maal = r.hel(0, 11), A0 = avst(hjem, maal); if (A0 < 2 || A0 > 3) continue; const a = r.av(veier(hjem, maal, A0)), lik = r.sjanse(.3), B = veier(hjem, maal, A0 + (lik ? 0 : 2)).filter(m => { const s = spor(hjem, a).slice(1, -1); return spor(hjem, m).slice(1, -1).every(c => !s.includes(c)); }); if (!B.length) continue;
        const b = r.av(B), snu = r.sjanse(.5), l = nyttKart(r, hjem, 0, { [maal]: r.av(STEDER)[0] }), fig = rutekart(l, { lys: [hjem, maal], ruter: snu ? [[spor(hjem, b), "rod", -5], [spor(hjem, a), "bla", 5]] : [[spor(hjem, a), "rod", -5], [spor(hjem, b), "bla", 5]] }), S = ["🔴 Den røde", "🔵 Den blå", "🤝 De er like lange"], j = lik ? 2 : snu ? 1 : 0, R1 = snu ? b.length : a.length, B1 = snu ? a.length : b.length;
        return V(r, `Hvilken vei til ${NAVNPAA[l[maal]]} er **kortest**?`, S[j], S.filter((_, q) => q !== j), { t: `Den røde veien er ${R1} ruter. Den blå er ${B1} ruter. ${lik ? "De er **like lange**." : `Da er **${snu ? "den blå" : "den røde"}** kortest.`}`, f: fig }, "Tell hvor mange ruter hver strek går.", { fig });
      }
      for (let i = 0; i < 60; i++) { const hjem = r.hel(0, 11), L = r.hel(4, 5), maal = r.hel(0, 11), al = veier(hjem, maal, L); if (!al.length || maal === hjem) continue; const m = r.av(al), s = spor(hjem, m), v = r.trekk(s.slice(1, -1), 2).sort((x, y) => s.indexOf(x) - s.indexOf(y)), st = r.trekk(STEDER, 5), fast = { [v[0]]: st[0][0], [v[1]]: st[1][0], [maal]: st[2][0] }, l = nyttKart(r, hjem, 0, fast), fri = r.trekk(l.map((_, c) => c).filter(c => !l[c] && !s.includes(c)), 2); fri.forEach((c, j) => l[c] = st[3 + j][0]); const fig = rutekart(l, { lys: [hjem], ruter: [[s, "rod"]] });
        return RE("Du følger den **røde** veien fra huset. Hva kommer du til først, så og til slutt?", [v[0], v[1], maal].map(c => `${l[c]} ${NAVNPAA[l[c]]}`), { t: `Først kommer du til **${NAVNPAA[l[v[0]]]}**, så til **${NAVNPAA[l[v[1]]]}** og til slutt til **${NAVNPAA[l[maal]]}**.`, f: fig }, "Legg fingeren på huset, og følg streken.", { fig }); }
    }
    return SP(KRT, n, r, hint);
  }
});

/* ---------- Natur eller laget av mennesker ---------- */
const NATUR = ["🏔️ Fjell", "🌲 Skog", "☁️ Sky", "🌈 Regnbue", "🪨 Stein", "🍄 Sopp", "🌊 Bølger", "☀️ Sola", "❄️ Snø", "🌋 Vulkan", "🌧️ Regn", "🍂 Løv på bakken", "⛈️ Torden", "🌙 Månen"], MENN = ["🏠 Hus", "🚲 Sykkel", "🛣️ Vei", "🌉 Bru", "⛪ Kirke", "🪑 Benk", "🚦 Trafikklys", "🏫 Skole", "🚂 Tog", "📱 Mobil", "🗑️ Søppelkasse", "⚽ Fotball", "🧦 Sokker", "⛲ Fontene"], DYREV = ["🕸️ Edderkoppnett", "🐜 Maurtue", "🐦 Fuglereir", "🦫 Beverdemning", "🐝 Vokskake fra bier", "🦊 Hiet til reven"];
// Et landskap: to ting i lufta, tre bak og tre foran
const LAG = { luft: { n: ["☀️ sola", "☁️ skyen", "🌈 regnbuen"], m: ["✈️ flyet", "🎈 ballongen", "🚁 helikopteret"] }, bak: { n: ["🏔️ fjellet", "🌲 grantreet", "🌳 løvtreet"], m: ["🏠 huset", "⛪ kirka", "🏭 fabrikken", "🏰 slottet", "⛺ teltet"] }, foran: { n: ["🌼 blomsten", "🪨 steinen", "🍄 soppen", "🐇 kaninen"], m: ["🪑 stolen", "🚲 sykkelen", "🗑️ søppelkassa", "🚜 traktoren", "🚗 bilen", "🛴 sparkesykkelen"] } };
const PL = { luft: [[90, 48], [262, 44]], bak: [[58, 138], [176, 132], [294, 138]], foran: [[64, 204], [178, 210], [290, 204]] }, STR = { luft: 40, bak: 62, foran: 38 };
const land = l => `<rect width="350" height="224" rx="12" fill="#bfe3ff"/><path d="M0 132q80-46 176-20t174-16v116a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#8fd19a"/><path d="M0 172q90-18 180 0t170-8v48a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#5fb873"/>` + l.map(([s, i, x], j) => x ? A.inn(`<text x="${PL[s][i][0]}" y="${PL[s][i][1]}" font-size="${STR[s]}" text-anchor="middle">${x.split(" ")[0]}</text>`, .1 + j * .1) : "").join("");
const landskap = (l, o = {}) => F.svg(350, 224, land(l), { maks: 460, ...o }), foernaa = (a, b) => F.svg(350, 500, F.tx(4, 18, "Før", { s: 18, a: "start", v: 800 }) + `<g transform="translate(0 24)">${land(a)}</g>` + F.tx(4, 268, "Nå", { s: 18, a: "start", v: 800 }) + `<g transform="translate(0 274)">${land(b)}</g>`, { maks: 380 });
const lagLand = (r, mAnt) => { const plass = r.bland([["luft", 0], ["luft", 1], ["bak", 0], ["bak", 1], ["bak", 2], ["foran", 0], ["foran", 1], ["foran", 2]]), brukt = [], ut = []; plass.slice(0, 6).forEach(([s, i], j) => { const slag = j < mAnt ? "m" : "n", v = LAG[s][slag].filter(x => !brukt.includes(x)); if (!v.length) return; const x = r.av(v); brukt.push(x); ut.push([s, i, x, slag]); }); return ut; };
const LAGET = [["🪑 stol", "🌳 tre"], ["🧣 skjerf", "🐑 ull"], ["🧀 ost", "🐄 melk"], ["🍞 brød", "🌾 korn"], ["🪟 vindu", "🏖️ sand"], ["🥄 skje", "⛰️ metall fra fjellet"], ["📖 bok", "🌲 tre"], ["🏺 krukke", "🟤 leire"], ["🧴 plastflaske", "🛢️ olje"], ["🍟 pommes frites", "🥔 poteter"], ["🧃 eplejus", "🍎 epler"]];
const LAGVEI = [["🌲 Tre i skogen", "🪓 Treet blir felt", "🪚 Planker på sagbruket", "🪑 En stol"], ["🐑 Sau med mye ull", "✂️ Sauen blir klippet", "🧶 Garn av ulla", "🧤 Votter"], ["🌾 Korn på åkeren", "🚜 Bonden høster", "🥣 Mel og deig", "🍞 Brød"], ["🐄 Kua spiser gress", "🥛 Bonden melker kua", "🏭 Meieriet lager ost", "🧀 Ost på skiva"], ["✏️ Noen tegner et hus", "🧱 Noen bygger grunnmur", "🔨 Noen setter opp vegger og tak", "🏠 En familie flytter inn"], ["🥔 En potet i jorda", "🌱 Det vokser en plante", "🧺 Vi graver opp poteter", "🍲 Poteter i gryta"]];
const LGT = liste(`
1|🍎|Hva har vokst på et tre?|🍎 Eplet|🥄 Skjea / 🚲 Sykkelen|Eplet vokser i naturen eller i en hage. Skjea er laget på fabrikk.
1|🏖️|Hva på stranda er laget av mennesker?|⛱️ Parasollen|🌊 Bølgene / 🐚 Skjellet|Noen har sydd og satt sammen parasollen.
1|🌙|Hva på himmelen er laget av mennesker?|✈️ Flyet|🌙 Månen / ⭐ Stjernene|Folk har bygd flyet. Månen og stjernene er natur.
1|🏞️|Hva i skogen er laget av mennesker?|⛺ Teltet|🌲 Treet / 🍄 Soppen|Noen har tatt med teltet dit.
1|🏫|Hva i skolegården er natur?|🍂 Løvet på bakken|🪑 Benken / 🥅 Målet|Løvet falt av trærne av seg selv.
12|🧊|Hva har kulda laget?|❄️ Is på vannet|⛸️ Skøytene / 🧤 Vottene|Når det blir kaldt nok, fryser vannet til is.
12|🚂|Hva må folk bygge før toget kan kjøre?|🛤️ Skinner|☁️ Skyer / 🌲 Trær|Toget trenger skinner. Dem må mennesker legge.
12|🔎|Hva kommer fra naturen?|🌲 Treet|🚲 Sykkelen / 🏠 Huset|Treet vokste av seg selv. Mennesker laget sykkelen og huset.
12|🌉|Hvem har laget brua?|👷 Mennesker|🐟 Fisker / 💨 Vinden|Noen måtte tegne og bygge brua.
12|🏔️|Hvem har laget fjellet?|Naturen|En byggmester / Kommunen|Fjell er mye eldre enn alle mennesker.
12|🧱|Hva er laget av mennesker?|🏫 Skolen|☁️ Skyen / 🌈 Regnbuen|Folk har bygd skolen. Skyen og regnbuen kommer fra naturen.
12|🌧️|Hva kan mennesker **ikke** bygge?|☀️ En sol|🏠 Et hus / 🚲 En sykkel|Sola er natur. Hus og sykler lager vi selv.
23|🕸️|Hvem har laget nettet?|🕷️ En edderkopp|🧒 Et barn / 🏭 En fabrikk|Dyr kan også bygge! Edderkoppen spinner tråden selv.
23|🌳|Et tre vokser i en park. Noen plantet det. Hva er sant?|Treet er natur, men folk valgte plassen.|Treet er laget av folk på en fabrikk. / Treet har gått dit helt av seg selv.|Mange parker er laget av mennesker med ting fra naturen.
23|⛰️ 🚗|Hvorfor lager vi en tunnel gjennom fjellet?|For å komme fortere fram|For å gjøre fjellet penere / For å varme opp fjellet|Uten tunnel må vi kjøre rundt eller over fjellet.
23|🌾|En åker full av korn. Hva er riktig?|Folk har sådd kornet.|Kornet er støpt i en form. / Kornet falt ned fra månen.|Korn er en plante, men bonden har laget åkeren og sådd.
23|🌉|Hvorfor bygger folk bruer?|For å komme over vannet|For å gjøre vannet kaldt / For at fiskene skal hvile|Med en bru slipper vi å svømme eller ta båt.
34|🥾|I skogen er det en sti. Hvordan har den blitt til?|Mange har gått der.|Treet har laget den. / Den ble tegnet av regnet.|Når mange går samme sted, slutter gresset å vokse der.
34|🏖️|Du bygger et sandslott. Hva kommer fra naturen, og hva har du laget?|Sanden er natur, slottet er mitt.|Slottet er natur, sanden er min. / Alt er laget av havet.|Nesten alt vi lager, er laget av noe fra naturen.
34|🏡|Hvorfor bygde folk ofte byer ved sjøen eller en elv?|De trengte vann, fisk og båter.|De likte å være våte. / Hus kan bare stå der det er sand.|Før var båten den enkleste måten å reise og frakte ting på.
34|⚡ 💧|Hva kan en foss hjelpe mennesker med?|⚡ Å lage strøm|🍞 Å bake brød / 🎵 Å skrive sanger|I Norge lager vi mye strøm av vann som renner.
34|🌲 🏠|Noen vil bygge hus der det er skog. Hvem får det kanskje vanskelig?|🐿️ Dyrene i skogen|🚗 Bilene på veien / 🏠 Husene i byen|Når trærne blir borte, mister dyrene hjemmene sine.
34|⏳|Hva kan forandre et landskap **uten** hjelp fra mennesker?|💨 Vind og vann|🚜 Traktorer / 🏗️ Kraner|Elver graver, og vinden flytter sand. Det tar ofte lang tid.
45|🪵|Gjerdet rundt gården er laget av trær. Er gjerdet natur?|Nei, noen har bygd det.|Ja, gjerder vokser i skogen. / Ja, for det er brunt.|Treverket kommer fra naturen, men mennesker har laget gjerdet.
45|🏚️|Et hus har stått tomt i mange år. Trær vokser inn av vinduet. Hva skjer?|Naturen tar plassen tilbake.|Huset er blitt til et tre. / Noen har malt trær på huset.|Når ingen passer på det vi har bygd, begynner planter å vokse der.
45|🌊 🧱|Folk bygger en mur mot sjøen. Hvorfor?|🌊 Så bølgene ikke tar husene|🐟 Så fiskene ikke rømmer / ☀️ Så sola ikke skinner|Bølger er sterke. Muren verner det folk har bygd.
45|🛣️ 🦔|En ny vei går midt gjennom skogen. Hva kan vi bygge for å hjelpe dyrene?|🌉 En bru for dyr over veien|🚦 Et trafikklys for bilene / 🏪 En butikk ved veien|Det finnes egne bruer med gress der dyr kan gå trygt over.
45|🏙️|Hvorfor er det lurt å ha parker i byen?|Folk og dyr trenger natur.|Da blir husene høyere. / Da blir det færre fugler.|Trær gir skygge og ren luft, og barn får et sted å leke.
45|🗓️|Et gammelt bilde viser bare gress. I dag er det en skole der. Hva har skjedd?|👷 Mennesker har bygd|🌱 Skolen vokste opp av gresset / 📸 Bildet er av en annen planet|Gamle bilder kan vise oss hvordan steder har forandret seg.
45|❄️|Hva på en skitur er laget av mennesker?|🎿 Skiene og løypa|❄️ Snøen og fjellet / ☀️ Sola og skyene|En maskin eller noen på ski har laget løypa. Snøen kommer av seg selv.`);
tips(LGT, [[/^Hvorfor|hjelpe|bygger en mur/, "Hva trenger folk eller dyr?"], [/forandre et landskap/, "Hva kan flytte på sand og jord?"], [/kanskje vanskelig/, "Hvem bor i skogen?"], [/skjedd|Hva skjer/, "Hvordan var det før? Hvordan er det nå?"]]);
ferdighet({
  id: "sf1-laget", fag: "samfunn", trinn: 1, kap: "Stedet der jeg bor", navn: "Natur eller laget?", ikon: "🏔️", om: "Hva har naturen laget, og hva har mennesker bygd?",
  forklar: () => [
    { t: "Fjell, sjø, skog og skyer er **natur**. Ingen mennesker har laget dem.", f: landskap([["bak", 0, "🏔️ "], ["bak", 2, "🌲 "], ["luft", 0, "☀️ "], ["luft", 1, "☁️ "], ["foran", 1, "🌼 "]]) },
    { t: "Hus, veier, bruer og biler er **laget av mennesker**.", f: landskap([["bak", 0, "🏠 "], ["bak", 2, "⛪ "], ["luft", 1, "✈️ "], ["foran", 0, "🚗 "], ["foran", 2, "🚲 "]]) },
    { t: "Dyr bygger også! Edderkoppen lager **nett**, og fuglen lager **reir**.", f: kort([["🕷️", ""], "→", ["🕸️", "nett"]]) + kort([["🐦", ""], "→", ["🥚", "reir"]]) },
    { t: "Det meste vi lager, er laget av noe **fra naturen**. Stolen var en gang et tre!", f: kort([["🌲", "tre"], "→", ["🪚", "planker"], "→", ["🪑", "stol"]], { s: 19 }) },
    { t: "Mennesker **forandrer** stedene de bor på. Se forskjellen!", f: foernaa([["bak", 0, "🌲 "], ["bak", 2, "🌳 "], ["foran", 1, "🌼 "], ["luft", 0, "☀️ "]], [["bak", 0, "🏠 "], ["bak", 2, "🌳 "], ["foran", 1, "🚗 "], ["luft", 0, "☀️ "]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Måtte noen bygge det? Eller ble det til av seg selv?";
    if (t < [.5, .3, 0, 0, 0][n - 1]) return TO(r, "Er det natur, eller har mennesker laget det?", ["🌿 Natur", "👷 Mennesker"], NATUR, MENN, r.hel(4, n < 2 ? 4 : 6), (a, b) => ({ t: `**${ren(a[0])}** kommer fra naturen. **${ren(b[0])}** har mennesker laget.`, f: bilder(`${a[0].split(" ")[0]} ${b[0].split(" ")[0]}`) }), hint);
    if (t < [.75, .55, .22, .1, 0][n - 1]) { const l = lagLand(r, r.hel(2, 3)), nat = r.sjanse(.35), a = l.filter(x => x[3] === (nat ? "n" : "m")).map(x => x[2]), b = r.trekk(l.filter(x => x[3] !== (nat ? "n" : "m")).map(x => x[2]), 3), aa = nat ? a : a, fig = landskap(l); return FL(r, nat ? "Se på bildet. Hva er **natur**?" : "Se på bildet. Hva har **mennesker** laget?", aa, b, { t: nat ? `${stor1(og(aa.map(ren)))} er natur.` : `Mennesker har laget ${og(aa.map(ren))}.`, f: fig }, hint, { fig }); }
    if (n === 3 && t < .45 || n === 4 && t < .28) { const a = r.trekk(NATUR.slice(0, 9), 2), b = r.trekk(MENN, 2), c = r.trekk(DYREV, 2); return SO(r, "Hvem har laget det?", ["🌿 Naturen selv", "👷 Mennesker", "🐾 Dyr"], r.bland([...a.map(x => [x, 0]), ...b.map(x => [x, 1]), ...c.map(x => [x, 2])]), { t: `Dyr har laget ${c.map(x => ren(x).toLowerCase()).join(" og ")}. Mennesker har laget ${b.map(x => ren(x).toLowerCase()).join(" og ")}. Resten kommer fra naturen.`, f: bilder(c.map(x => x.split(" ")[0]).join(" ")) }, "Hvem trenger dette? Hvem har bygd det?"); }
    if (n === 3 && t < .62 || n === 4 && t < .42) { const l = []; r.bland(LAGET).forEach(x => { if (l.length < (n < 4 ? 3 : 4) && !(x[1].endsWith(" tre") && l.some(y => y[1].endsWith(" tre")))) l.push(x); }); return PA("Hva er det laget av? Finn par.", l, { t: l.map(x => `${stor1(ren(x[0]))}: ${ren(x[1])}.`).join(" "), f: bilder(l.map(x => x[0].split(" ")[0]).join(" ")) }, "Hvor kommer det fra, helt i starten?"); }
    if (n >= 4 && t < (n === 4 ? .56 : .22)) { const x = r.av(LAGVEI); return RE(`Hvordan blir det til? Sett i rekkefølge. Begynn med «${ren(x[0])}».`, x, { t: `${x.map(ren).join(". Så: ")}.`, f: bilder(x.map(q => q.split(" ")[0]).join(" "), 44) }, "Hva må være der før vi kan lage noe?"); }
    if (n === 2 && t < .7 || n >= 3 && t < (n === 5 ? .55 : .76)) {   // før og nå
      const a = lagLand(r, 2), bort = n >= 4 && r.sjanse(.5), ledig = [["bak", 0], ["bak", 1], ["bak", 2], ["foran", 0], ["foran", 1], ["foran", 2]].filter(([s, i]) => !a.some(x => x[0] === s && x[1] === i)), nat = a.filter(x => x[3] === "n" && x[0] !== "luft" && !/fjellet/.test(x[2])), ut = r.av(nat), [s, i] = ledig.length && !bort ? r.av(ledig) : ut, ny = r.av(LAG[s].m.filter(x => !a.some(y => y[2] === x))), b = [...a.filter(x => x !== ut || ledig.length && !bort), [s, i, ny, "m"]], fig = foernaa(a, b), felles = a.filter(x => b.includes(x) && x[0] !== "luft"), kand = r.trekk(felles.length > 1 ? felles : a.filter(x => b.includes(x)), 2).map(x => x[2]);
      if (bort && r.sjanse(.6)) return V(r, "Se på de to bildene. Hva er blitt **borte**?", ut[2], kand, { t: `${stor1(ren(ut[2]))} sto der før. Nå er ${/treet/.test(ut[2]) ? "det" : "den"} borte, og ${ren(ny)} står der i stedet.`, f: fig }, "Pek på én ting om gangen på det øverste bildet. Finner du den igjen?", { fig });
      return V(r, "Se på de to bildene. Hva er **nytt**?", ny, kand, { t: `${stor1(ren(ny))} er ${/et$/.test(ren(ny)) ? "nytt. Det" : "ny. Den"} var ikke der før.`, f: fig }, "Hva ser du på bildet «Nå» som ikke er på bildet «Før»?", { fig });
    }
    return SP(LGT, n, r, hint);
  },
  rask: r => { const s = r.hel(0, 2), x = r.av([NATUR, MENN, DYREV][s]), S = ["naturen", "mennesker", "dyr"]; return { q: { f: em(x.split(" ")[0]), t: ren(x) }, svar: S[s], feil: S.filter((_, i) => i !== s) }; }
});

/* ---------- Søppel ---------- */
const KURV = { mat: "🍌 Mat", papir: "📦 Papir", plast: "🧴 Plast", glass: "🥫 Glass og metall", rest: "🗑️ Restavfall", butikk: "🏪 Tilbake til butikken" };
const AVFALL = { mat: ["🍌 Bananskall", "🍎 Epleskrott", "🍞 Gammelt brød", "🥕 Skrell fra gulrot", "🥚 Eggeskall", "🐟 Fiskebein", "🍊 Appelsinskall", "🍉 Skall fra melon"], papir: ["📰 Avis", "📅 Gammel kalender", "📦 Pappeske", "✉️ Konvolutt", "🖍️ Gammel tegning", "📒 Full skrivebok", "🧃 Tom juicekartong"], plast: ["🧴 Tom sjampoflaske", "🛍️ Plastpose", "🥡 Tom plastboks", "🥖 Brødpose av plast", "🍬 Godtepose av plast"], glass: ["🍯 Tomt honningglass", "🥫 Hermetikkboks", "🥒 Glass fra sylteagurker", "🌽 Maisboks av metall"], rest: ["🪥 Gammel tannbørste", "🩹 Brukt plaster", "👶 Brukt bleie", "🖊️ Ødelagt penn", "🧽 Skitten svamp"], butikk: ["🔋 Batteri", "💡 LED-pære", "📱 Ødelagt mobil", "🎧 Ødelagte øretelefoner"] };
const HVORFOR = { mat: "Matrester kan bli til gass og gjødsel.", papir: "Papir og kartong kan bli til nytt papir.", plast: "Emballasje av plast kan bli til nye ting.", glass: "Glass og metall kan smeltes og brukes igjen.", rest: "Dette kan ikke bli til noe nytt. Det brennes ofte og gir varme.", butikk: "Batterier og elektriske ting kan ha gift i seg. Butikker som selger dem, tar dem imot." };
const BRA = ["🚲 Sykle til skolen", "🔧 Reparere sykkelen", "👕 Arve klær av en venn", "👜 Bruke handleposen mange ganger", "💡 Slukke lyset når vi går", "📚 Låne bøker på biblioteket", "🍲 Spise restene i morgen", "🚰 Skru av krana", "🔁 Bytte leker med en venn"], IKKEBRA = ["🍫 Kaste papir i skogen", "🍝 Kaste god mat", "🚗 Kjøre bil til naboen", "🎁 Kjøpe nytt når det gamle er helt", "🌙 La lyset stå på hele natta", "🌊 Kaste søppel i sjøen", "🛍️ Ta ny plastpose hver gang"];
// Hvor mye søppel? Hver sekk er én
const sekker = (l, e) => F.svg(372, l.length * 48 + 8, l.map(([t, a], i) => F.tx(6, 38 + i * 48, t, { s: 18, a: "start" }) + Array.from({ length: a }, (_, j) => A.inn(`<text x="${128 + j * 34}" y="${40 + i * 48}" font-size="28" text-anchor="middle">${e}</text>`, .2 + (i * 3 + j) * .1)).join("")).join(""), { maks: 440 });
const SOP = liste(`
1|🧃|Du er ferdig med matpakka. Hvor legger du søppelet?|🗑️ I søppelkassa|🌷 I blomsterbedet / 🪟 Ut av vinduet|Da slipper andre å rydde etter deg.
1|🚰|Du pusser tennene. Hva gjør du med vannet?|🚰 Skrur det av|🌊 Lar det renne / 💦 Skrur på mer|Da sparer vi vann og strøm.
1|📄|Du har tegnet på den ene siden av arket. Hva er lurt?|🔄 Tegne på baksiden også|🗑️ Kaste arket / 📄 Ta ti nye ark|Da bruker vi mindre papir.
1|🧤|Du finner en vott på bakken. Hva er lurt?|Henge den opp så den synes|Kaste den i søpla med en gang / Tråkke på den|Da kan den som mistet den, finne den igjen.
12|🦔|Et piggsvin har satt snuten fast i en boks. Hvorfor lå boksen der?|Noen kastet den på bakken.|Piggsvinet kjøpte den. / Den vokste opp av jorda.|Søppel i naturen kan skade dyr. Derfor tar vi det med oss.
12|🛍️|Mamma skal handle. Hva kan hun ta med hjemmefra?|👜 En handlepose|🗑️ En søppelkasse / 🧸 En bamse|Da trenger hun ikke en ny plastpose.
5|🧃|Skolen vil ha mindre søppel fra matpakkene. Hva hjelper mest?|🍱 Matboks som brukes om igjen|🛍️ Ny plastpose til maten hver dag / 📦 Større søppelkasser|En matboks kan brukes hver dag i mange år.
5|🔎|Klassen finner mest godteripapir rundt butikken. Hva kan være en god idé?|🗑️ Sette opp en søppelkasse der|🍬 Kjøpe mer godteri / 🙈 Gå en annen vei|Når det er lett å kaste rett, gjør flere det.
5|🧸|Skolen skal ha byttedag for leker. Hvorfor er det bra?|Lekene får nye barn å leke med.|Da må fabrikken lage flere leker. / Da blir alle lekene helt nye.|En leke du er lei av, kan være ny og spennende for en annen.
5|🌱|Klassen legger bananskall og et plastlokk i jorda. Etter lang tid graver de dem opp. Hva ser de?|Skallet er nesten borte, lokket er helt.|Begge er helt som før. / Lokket er nesten borte, skallet er helt.|Små dyr og sopp i jorda spiser skallet. Plasten blir liggende.
12|🍌|Hvor kaster vi bananskallet?|🍌 Matavfall|📦 Papir / 🌲 I skogen|Bananskall er mat. Det kan bli til gjødsel.
12|🌲|Du har spist sjokolade på tur. Hva gjør du med papiret?|🎒 Tar det med hjem|🍃 Slipper det på bakken / 🪨 Gjemmer det under en stein|Naturen kan ikke rydde opp etter oss.
12|🥤|Flaska har pantemerke. Hva gjør du med den?|🏪 Leverer den i butikken|🗑️ Kaster den i søpla / 🌊 Slipper den i sjøen|Når du panter flaska, får du penger, og plasten brukes igjen.
12|🐟|Hva kan skje når plast havner i sjøen?|Dyr kan bli skadet.|Fiskene får nye leker. / Sjøen blir varmere å bade i.|Noen dyr tror at plast er mat. Andre setter seg fast.
12|👖|Buksa er blitt for liten, men den er hel. Hva er lurt?|🎁 Gi den til en yngre|🗑️ Kaste den / ✂️ Klippe den i biter|Da kan noen bruke buksa mange ganger til.
12|💡|Du er sist ut av rommet. Hva gjør du?|Slukker lyset|Skrur på flere lys / Åpner vinduet helt|Da sparer vi strøm.
12|🏫|Det ligger søppel i skolegården. Hvem kan hjelpe til?|Alle|Bare vaktmesteren / Bare den som er minst|Når alle plukker litt, blir det fort rent.
23|🔋|Hvor skal gamle batterier?|🏪 Tilbake til butikken|🍌 I matavfallet / 📦 I papiret|Batterier kan ha gift i seg. Butikken sender dem til rett sted.
23|🧃|Juicekartongen er tom. Hva gjør du før du kaster den?|💦 Skyller den|🎨 Maler den / 🥶 Fryser den|En ren og flat kartong er lettere å bruke igjen, og den lukter ikke.
23|📰|Hva kan gammelt papir bli til?|📦 Nytt papir|🍞 Brød / 🪨 Stein|Fabrikken lager nytt papir av det gamle. Da trenger vi færre trær.
23|🥫|Hva kan en hermetikkboks bli til?|🚲 Noe nytt av metall|🧦 Myke sokker av ull / 🍎 Et eple|Metall kan smeltes og brukes om igjen mange ganger.
23|🍌 🐄|Hva kan matavfallet bli til?|🌱 Gjødsel til planter|📱 En mobil / 🧴 Plastflasker|Gjødsel er mat for plantene. Av matavfall kan vi også lage gass til busser.
23|🗑️|Hva betyr det å **sortere** søppel?|Å legge like ting sammen|Å kaste alt i samme pose / Å telle søppelposene|Papir for seg, plast for seg og mat for seg.
23|🧸|Hva betyr det å **gjenbruke** noe?|Å bruke det om igjen|Å gjemme det i en skuff / Å kjøpe to av alt|En leke kan glede mange barn etter hverandre.
34|🚲|Sykkelen har fått hull i dekket. Hva er best for naturen?|🔧 Lappe hullet|🆕 Kjøpe ny sykkel / 🗑️ Kaste sykkelen|Når vi reparerer, trenger vi ikke lage en helt ny.
34|🛷|Du skal bare ake én gang i vinter. Hva er lurt?|🤝 Låne et akebrett|🛒 Kjøpe tre akebrett / 📦 Bestille et nytt fra langt unna|Ting vi bruker lite, kan vi låne av hverandre.
34|🍝|Det er mye middag igjen i gryta. Hva er lurt?|🥡 Spare den til i morgen|🗑️ Kaste alt / 🌳 Helle det ut i hagen|Det tar mye arbeid å lage mat. Da er det synd å kaste den.
34|🌊|Hvordan kan søppel fra byen havne i sjøen?|Vinden og elva tar det med.|Fiskene kommer og henter det. / Det vokser opp fra bunnen.|En pose på gata kan blåse i elva, og elva renner ut i sjøen.
34|♻️|Hvorfor er det bedre å bruke en flaske mange ganger enn å kaste den?|Da må vi lage færre nye.|Da blir flaska større. / Da smaker vannet av bær.|Alt som lages, bruker noe fra naturen.
34|🏘️|I én by er det grønn pose til mat. I en annen er det brun pose. Hva er lurt?|Finne ut hva som gjelder hos deg|Si at den andre byen tar feil / Kaste alt i samme pose|Reglene kan være litt ulike. Målet er det samme.
45|📦 🎁|Leo fikk en liten leke i en stor eske med mye plast. Hva er problemet?|Det blir mye søppel av lite.|Leken er for tung å bære. / Esken er vanskelig å tegne.|Det beste er å lage mindre søppel helt fra starten.
45|👕|Hva er **best** for naturen når genseren har fått et lite hull?|🧵 Sy igjen hullet|♻️ Levere den til gjenvinning / 🛒 Kjøpe en ny|Å bruke genseren videre er best. Da trengs det ingen fabrikk.
45|🧍|Per sier: «Det hjelper ikke at jeg plukker opp én flaske.» Hva kan du svare?|Når mange gjør litt, blir det mye.|Du har rett, alle kan bare kaste ting. / Søppel er bare noe voksne tenker på.|Tenk hvis alle i klassen plukket én flaske hver!
45|🏖️|En skoleklasse ryddet stranda. En uke etter er det søppel der igjen. Hva hjelper **mest**?|At færre kaster søppel|At alle slutter å gå på stranda / At søppelet blir gravd ned|Å rydde er bra. Å slutte å kaste er enda bedre.
45|🍎|Klassen kaster mange epler med bare én bit av. Hva er en god løsning?|🔪 Dele eplene i to|🗑️ Kjøpe en større søppelkasse / 🍎 Kjøpe dobbelt så mange|Da tar hver bare så mye som de orker.
45|🎈|Mange slipper ballonger på fest. Hva skjer med dem etterpå?|De faller ned som søppel.|De blir til skyer. / De flyr rundt jorda for alltid.|Alt som går opp, kommer ned igjen. Ballonger kan skade dyr.
45|🚗 🚲|Hvorfor er det bra for naturen at vi sykler korte turer?|Lufta blir renere.|Veien blir kortere. / Bilen blir lei seg.|En sykkel slipper ikke ut eksos.`);
tips(SOP, [[/Hva betyr/, "Har du hørt ordet hjemme? Hva gjorde dere da?"], [/bli til\?/, "Hva er tingen laget av?"], [/Hva ser de/, "Hva vil små dyr i jorda spise?"], [/Hvorfor er det b|Hva er problemet/, "Blir det mer eller mindre søppel og eksos?"], [/Hvordan kan|Hva kan skje|Hva skjer|Hvorfor lå/, "Hva skjer først? Og hva skjer så?"], [/bananskallet/, "Er skallet mat, papir eller noe helt annet?"], [/pantemerke|gamle batterier/, "Hvor kan noen ta imot det og bruke det igjen?"], [/Per sier|Hvem kan hjelpe/, "Hva skjer når mange hjelper til?"], [/vott/, "Hvem leter kanskje etter den?"]]);
const SOPREKKE = [["Hva skjer med flaska? Sett i rekkefølge.", ["🥤 Du drikker opp brusen", "🏪 Du tar med flaska til butikken", "⚙️ Automaten tar imot flaska", "💰 Du får penger"], "Flaska må være tom før du panter den. Pengene får du til slutt."], ["Hva skjer med bananskallet? Sett i rekkefølge.", ["🍌 Du spiser bananen", "🚮 Skallet går i matavfallet", "🚛 Søppelbilen henter det", "🌱 Det blir gjødsel til planter"], "Først blir skallet sortert og hentet. Så kan det bli til gjødsel."], ["Hva skjer med avisen? Sett i rekkefølge.", ["📰 Mormor leser avisen", "📦 Avisen går i papiret", "🏭 Fabrikken lager masse av den", "📒 Det blir en ny skrivebok"], "Papiret må samles inn før fabrikken kan lage noe nytt."], ["Hvordan havnet posen i sjøen? Sett i rekkefølge.", ["🛍️ Noen slipper en pose på gata", "💨 Vinden blåser den i elva", "🌊 Elva tar den med til sjøen", "🐢 En skilpadde tror den er mat"], "Det begynte med at noen slapp posen på bakken."], ["Hvor går genseren? Sett i rekkefølge.", ["🧥 Tiril får en ny genser", "📏 Tiril vokser", "🎁 Lillebror arver genseren", "🧵 Lillebror får hull, og pappa syr det igjen"], "Genseren ble brukt av to barn og reparert. Det er bra gjenbruk!"]];
ferdighet({
  id: "sf1-soppel", fag: "samfunn", trinn: 1, kap: "Stedet der jeg bor", navn: "Ta vare på naturen", ikon: "♻️", om: "Sorter søppel, reparer, lån og bruk om igjen.",
  forklar: () => [
    { t: "Søppel kan skade dyr og natur. **Ta det med hjem**, og kast det på rett sted.", f: bilder("🌲 🎒 🗑️", 60, true) },
    { t: "Vi **sorterer**: papir for seg, plast for seg og mat for seg.", f: kort([["📰", "papir"], ["🧴", "plast"], ["🍌", "mat"]]) },
    { t: "Da kan det bli til **noe nytt**. Papir blir til nytt papir!", f: kort([["📰", "avis"], "→", ["🏭", ""], "→", ["📒", "bok"]]) },
    { t: "Flasker og bokser med pant leverer vi i **butikken**. Der tar de også imot **batterier**.", f: kort([["🥤", ""], ["🔋", ""], "→", ["🏪", ""]]) },
    { t: "Det beste er å lage **mindre** søppel: **reparer**, **lån** og **gi bort**.", f: kort([["🔧", "fikse"], ["🤝", "låne"], ["🎁", "gi bort"]], { s: 20 }) },
    { t: "Reglene kan være litt ulike der du bor. Spør en voksen hjemme om hva dere gjør.", f: snakk([["🧒🏽", "Hvor skal melkekartongen?"], ["👨🏾", "Hos oss går den i papiret."]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Hva er tingen laget av?";
    if (t < [.5, .4, .4, .3, .12][n - 1]) {
      const K = n === 1 ? r.av([["mat", "papir"], ["mat", "plast"], ["mat", "glass"]]) : n === 2 ? ["mat", "papir", "plast"] : n === 3 ? ["mat", "papir", "plast", "glass"] : r.trekk(["mat", "papir", "plast", "glass"], 2).concat(["rest", "butikk"]), pr = n === 1 ? 2 : 1, l = [];
      K.forEach((k, i) => r.trekk(AVFALL[k], pr).forEach(x => l.push([x, i]))); r.trekk(K.flatMap((k, i) => AVFALL[k].map(x => [x, i])).filter(x => !l.some(y => y[0] === x[0])), n < 3 ? 1 : 2).forEach(x => l.push(x));
      const x = r.av(l); return SO(r, "Sorter søppelet!", K.map(k => KURV[k]), r.bland(l), { t: `${stor1(ren(x[0]))}: ${HVORFOR[K[x[1]]]}`, f: kort(K.map(k => [KURV[k].split(" ")[0], ren(KURV[k]).split(" ")[0].replace("Tilbake", "butikk").toLowerCase()]), { s: 17 }) }, n > 3 ? "Har tingen strøm eller batteri? Da skal den til butikken." : hint);
    }
    if (n >= 2 && n <= 4 && t < (n === 4 ? .46 : .56)) {
      const dag = r.sjanse(.5), navn = dag ? r.av([["mandag", "tirsdag", "onsdag"], ["onsdag", "torsdag", "fredag"]]) : r.av([["1. trinn", "2. trinn", "3. trinn"], ["Rød gruppe", "Blå gruppe", "Gul gruppe"]]), e = dag ? "🍝" : "🗑️", v = r.trekk([1, 2, 3, 4, 5, 6, 7], 3), l = navn.map((x, i) => [stor1(x), v[i]]), fig = sekker(l, e), mest = r.sjanse(.5), s = l.slice().sort((a, b) => mest ? b[1] - a[1] : a[1] - b[1])[0];
      if (n === 4) { const [a, b] = r.trekk([0, 1, 2], 2).sort((x, y) => v[y] - v[x]); return { type: "tall", sp: `${dag ? "Vi teller tallerkener med mat som ble kastet" : "Vi teller sekker med søppel"}. Hvor mange flere ${dag ? `var det på ${navn[a]} enn på ${navn[b]}` : `fylte ${navn[a]} enn ${navn[b]}`}?`, svar: v[a] - v[b], fig, hint: "Tell begge radene. Hvor mange er igjen når du tar bort like mange?", losning: { t: `${stor1(navn[a])} har **${v[a]}**, og ${navn[b]} har **${v[b]}**. ${v[a]} − ${v[b]} = **${v[a] - v[b]}**.`, f: fig } }; }
      if (n === 3 && r.sjanse(.4)) { const i = r.hel(0, 2); return { type: "tall", sp: dag ? `Vi teller tallerkener med mat som ble kastet. Hvor mange var det på ${navn[i]}?` : `Vi teller sekker med søppel. Hvor mange fylte ${navn[i]}?`, svar: v[i], fig, hint: "Finn riktig rad, og tell.", losning: { t: `Raden til ${navn[i]} har **${v[i]}**.`, f: fig } }; }
      return V(r, dag ? `Vi teller tallerkener med mat som ble kastet. Hvilken dag ble det kastet **${mest ? "mest" : "minst"}** mat?` : `Vi teller sekker med søppel. Hvem plukket **${mest ? "mest" : "minst"}**?`, s[0], l.filter(x => x !== s).map(x => x[0]), { t: `${s[0]} har ${s[1]}. Det er **${mest ? "flest" : "færrest"}**.`, f: fig }, "Tell bildene i hver rad.", { fig });
    }
    if (n >= 3 && t < (n === 3 ? .7 : n === 4 ? .62 : .32)) return TO(r, "Er dette bra for naturen?", ["💚 Bra", "👎 Ikke bra"], BRA, IKKEBRA, r.hel(4, 6), (a, b) => ({ t: `**${ren(a[0])}** er bra for naturen. **${ren(b[0])}** er ikke bra.`, f: bilder(`${a[0].split(" ")[0]} 💚 ${b[0].split(" ")[0]} 👎`, 50) }), "Blir det mer eller mindre søppel, strøm og eksos?");
    if (n >= 4 && t < (n === 4 ? .75 : .55)) { const x = r.av(SOPREKKE); return RE(x[0], x[1], { t: x[2], f: bilder(x[1].map(q => q.split(" ")[0]).join(" "), 44) }, "Hva må skje først?"); }
    return SP(SOP, n, r, "Hva er best for naturen og dyrene?");
  },
  rask: r => { const K = Object.keys(AVFALL).filter(k => k !== "butikk"), k = r.av(K), S = { mat: "mat", papir: "papir", plast: "plast", glass: "glass/metall", rest: "rest" }; return { q: ren(r.av(AVFALL[k])), svar: S[k], feil: r.trekk(K.filter(x => x !== k), 2).map(x => S[x]) }; }
});

/* ============================================================
   FEST OG GAMLE DAGER
   ============================================================ */
const flagg = (k, t) => ({ f: F.flagg(k), t });
// bilde, navn, ledetråder
const FEST = {
  jul: ["🎄", "jul", ["Vi pynter et tre og gir hverandre gaver i desember.", "Mange kristne feirer at Jesus ble født.", "Noen går rundt treet og synger, og noen får besøk av nissen."]],
  paaske: ["🐣", "påske", ["Vi pynter med egg og kyllinger om våren.", "Kristne minnes at Jesus døde og sto opp igjen.", "Mange har fri fra skolen, og noen drar på skitur."]],
  mai: ["NO", "17. mai", ["Barna går i tog og roper hurra.", "Vi feirer at Norge fikk sin egen grunnlov.", "Korpset spiller, og mange går i bunad eller finklær."]],
  bursdag: ["🎂", "bursdag", ["Vi blåser ut lys på kaka og fyller et nytt år.", "Vennene synger for deg fordi du ble født denne dagen."]],
  nyttaar: ["🎆", "nyttårsaften", ["Klokka blir tolv, og et nytt år begynner.", "Det er den siste kvelden i året, og himmelen er full av lys."]],
  hallo: ["🎃", "halloween", ["Vi kler oss ut og skjærer ansikter i gresskar.", "Barna ringer på dørene og sier: «Knask eller knep!»"]],
  lucia: ["🕯️", "luciadagen", ["Barna går i hvite klær med lys og synger i desember.", "Vi spiser gule boller som heter lussekatter."]],
  id: ["🌙", "id", ["Mange muslimer har fastet i en måned. Nå er det fest!", "Vennene sier: «Eid mubarak!» De har pene klær og spiser god mat."]],
  hanukka: ["🕎", "hanukka", ["Mange jøder tenner ett nytt lys hver kveld i åtte dager.", "Familien har en lysestake med åtte armer og ett ekstra lys."]],
  diwali: ["🪔", "diwali", ["Mange hinduer tenner små lamper og feirer lyset.", "Det er høst, og huset er fullt av små lamper med olje."]],
  same: ["SAPMI", "samenes nasjonaldag", ["6. februar heiser vi det samiske flagget.", "Mange samer tar på kofta, og barna synger den samiske sangen."]],
  kina: ["🐉", "kinesisk nyttår", ["En lang drage danser i gata, og barna får røde konvolutter.", "Det er nyttår, men i januar eller februar. Byen er pyntet med rødt."]],
  nouruz: ["🌱", "nouruz", ["Det er vår og nyttår på samme dag! Mange fra Iran feirer da.", "Familien pynter et bord med sju ting når våren begynner."]],
  vesak: ["☸️", "vesak", ["Mange buddhister feirer Buddha når det er fullmåne i mai.", "Folk går til tempelet med blomster og lys for å minnes Buddha."]]
};
const fbilde = k => /^[A-Z]+$/.test(FEST[k][0]) ? F.flagg(FEST[k][0]) : em(FEST[k][0]), fvalg = k => ({ f: fbilde(k), t: FEST[k][1] }), KJENT = ["jul", "paaske", "mai", "bursdag", "nyttaar", "hallo", "lucia"], fkort = k => ({ f: fbilde(k), t: stor1(FEST[k][1]) });
const FESTTING = { jul: ["🎄 Pyntet grantre", "🎅 Nisse", "🍪 Pepperkaker", "⭐ Stjerne i vinduet", "🎁 Gaver under treet"], paaske: ["🐣 Kylling", "🥚 Malte egg", "🍊 Appelsin på skitur", "🌼 Gule blomster"], mai: ["🎺 Korps", "🚩 Flagg og barnetog", "🎀 Sløyfe på jakka", "📣 Rope hurra"], hallo: ["🎃 Gresskar", "🦇 Flaggermus av papp", "👻 Spøkelsesdrakt", "🍬 Knask eller knep"] };
const HVEMFEIRER = [["id", "mange muslimer"], ["hanukka", "mange jøder"], ["diwali", "mange hinduer"], ["vesak", "mange buddhister"], ["same", "samer"], ["paaske", "mange kristne"], ["mai", "folk i hele Norge"], ["nouruz", "mange fra Iran"]];
const AARET = [["nyttårsdag", "🌅", "1. januar"], ["samenes nasjonaldag", "❄️", "6. februar"], ["17. mai", "🎺", ""], ["sankthans", "🔥", "juni"], ["skolestart", "🎒", "august"], ["halloween", "🎃", "oktober"], ["luciadagen", "🕯️", "13. desember"], ["julaften", "🎄", "24. desember"], ["nyttårsaften", "🎆", "31. desember"]];
const GJOR = { mat: ["🍲 Spiser god mat", "vi spiser mye god mat"], familie: ["👨‍👩‍👧 Er med familien", "hele familien kommer"], lys: ["🕯️ Tenner mange lys", "vi tenner lys"], gaver: ["🎁 Får fine gaver", "jeg får gaver"], klaer: ["👗 Tar på finklær", "jeg har på meg fine klær"], sang: ["🎵 Synger sammen", "vi synger sammen"], flagg: ["🚩 Vifter med flagg", "vi vifter med flagg"], tog: ["🚶 Går i tog", "vi går i tog"] };
const FESTGJOR = { jul: "mat familie lys gaver sang", id: "mat familie gaver klaer", hanukka: "lys gaver mat sang", diwali: "lys mat klaer familie", mai: "flagg tog klaer sang", same: "flagg klaer sang", nouruz: "mat familie gaver klaer", bursdag: "sang gaver familie", kina: "mat familie gaver lys" };
const HOY = liste(`
12|📅|Hva er en **høytid**?|Noe vi feirer hvert år|Noe vi lærer i mattetimen / Noe vi spiser til frokost|Noen høytider varer én dag. Andre varer i mange dager.|Jul, id og 17. mai er høytider. Hva er likt med dem?
12|🎂|Hva sier vi til en som har bursdag?|«Gratulerer med dagen!»|«God natt, og sov godt!» / «Takk for maten!»|Vi gratulerer den som fyller år.|Hva har andre sagt til deg på bursdagen din?
12|🎄|Hva sier mange til hverandre i desember?|«God jul!»|«God påske!» / «God sommer!»|Jula er i desember.|Hvilken fest er i desember?
12|🎺|Hva roper vi i toget 17. mai?|«Hurra!»|«Bø!» / «Hysj!»|Vi roper hurra for Norge.|Hva roper folk når de er glade og feirer?
12|🍽️|Hva gjør folk på nesten **alle** fester?|🍽️ Spiser noe godt|😴 Sover hele dagen / 🧽 Vasker bilen|Mat er med på nesten alle fester i hele verden.|Tenk på fester du har vært på. Hva var med hver gang?
23|📜|Hvorfor feirer vi 17. mai?|Norge fikk en grunnlov.|Det er den første sommerdagen. / Kongen har bursdag.|Grunnloven er landets viktigste lov. Den ble skrevet i 1814.|Hva fikk Norge i 1814?
23|🌍|Feirer alle barn i Norge jul?|Nei, familier feirer ulike ting.|Ja, det er en regel for alle. / Ja, ellers får de ikke fri fra skolen.|Noen feirer jul, noen feirer id eller hanukka, og noen feirer flere høytider.|Tenk på noen du kjenner. Feirer alle det samme?
23|🌙|Hva gjør mange voksne muslimer i måneden **før** id?|Faster når det er lyst|Sover ute i telt / Maler egg|De spiser før sola står opp og etter at den har gått ned. Måneden heter ramadan.|Måneden heter ramadan. Hva gjør mange da?
23|📅|Når er samenes nasjonaldag?|6. februar|17. mai / 24. desember|Samene er et folk som bor i Norge, Sverige, Finland og Russland.|Dagen er om vinteren, rett etter januar.
23|🕎|Hvor lenge varer hanukka?|Åtte dager|Én time / Hele året|Hver kveld tenner familien ett lys til.|Familien tenner ett nytt lys hver kveld.
34|👋|Ali feirer id i dag. Du feirer det ikke selv. Hva er hyggelig å si?|«Gratulerer med id!»|«Id er ikke en ordentlig fest.» / «Du må feire jul i stedet.»|Vi kan glede oss med hverandre, også når vi feirer ulikt.|Hva ville du bli glad for å høre på din fest?
34|🥕|Noor spiser ikke svinekjøtt. Klassen skal ha fest. Hva er lurt?|🌽 Ha mat som alle kan spise|🌭 Bare ha pølser av svinekjøtt / 🚪 Be Noor bli hjemme|En god vert spør hva gjestene kan spise.|Hvordan kan alle få være med?
34|🎉|Hvorfor feirer mennesker høytider sammen?|For å minnes noe viktig|For å bli fort ferdig / For å slippe å spise|Vi husker noe som betyr mye for oss, og vi er sammen.|Hva tenker folk på når de feirer 17. mai eller jul?
34|🕯️|Hvorfor bruker mange lys når de feirer om vinteren?|Det er mørkt ute.|Det er for varmt inne. / Det er billigere enn mat.|I den mørke tida er lys ekstra fint. Lys kan også bety håp.|Se ut av vinduet en kveld om vinteren. Hvordan er det?
34|🙅|Jonas og familien feirer ikke bursdager. Hva er greit å si?|«Hva liker dere å gjøre sammen?»|«Så rart! Da er du ikke ordentlig sju år.» / «Du må feire, ellers er vi ikke venner.»|Noen familier feirer ikke bursdag. Det skal vi godta.|Hva er vennlig å si?
45|🗓️|Påsken er ikke på samme dato hvert år. Hvordan finner du ut når den er?|📅 Ser i kalenderen|🎲 Kaster terning / 🌡️ Ser på gradestokken|Påske, id og kinesisk nyttår flytter seg fra år til år.|Hvor står alle dagene i året?
45|👵|Mormor feiret jul med hele bygda på låven. I dag feirer hun hjemme. Hva viser det?|Måten vi feirer på, kan endre seg.|Mormor har glemt hva jul er. / Det var ikke ordentlig jul før.|Fester forandrer seg over tid, men mye er også likt.|Hva var annerledes før? Er det likevel jul?
45|📚|Du vil vite mer om diwali. Hva er lurest?|Spørre en som feirer det|Gjette og fortelle det videre / Spørre en som aldri har hørt om det|Den som feirer selv, vet mye. Du kan også lese i en bok.|Hvem vet mest om festen?
45|🌎|I Australia er det sommer i desember. Hvordan kan jula være der?|🏖️ Varm, så noen er på stranda|⛷️ Kald, med ski hver dag / 🌑 Helt mørk hele døgnet|Høytiden er den samme, men været er et annet. Derfor feirer folk litt ulikt.|Hva liker folk å gjøre når det er sommer?
45|🎭|Klassen lærer om jul, id og diwali. Hva oppdager de?|At vi er ulike og også like|At det bare finnes én fest / At alle må tro det samme|Når vi hører om andres fester, blir vi bedre kjent.|Hva er annerledes, og hva er likt i festene?`);
ferdighet({
  id: "sf1-hoytid", fag: "samfunn", trinn: 1, kap: "Fest og gamle dager", navn: "Høytider og fester", ikon: "🎉", om: "Hva feirer vi, og hva er likt i alle fester?",
  forklar: () => [
    { t: "En **høytid** er noe vi feirer hvert år. Familier feirer **ulike** høytider.", f: kort([["🎄", "jul"], ["🌙", "id"], ["🪔", "diwali"]]) },
    { t: "**17. mai** feirer vi at Norge fikk en grunnlov. Barna går i tog.", f: `<div style="max-width:150px;margin:auto">${F.flagg("NO")}</div>` },
    { t: "**6. februar** er samenes nasjonaldag. Da heiser vi det samiske flagget.", f: `<div style="max-width:150px;margin:auto">${F.flagg("SAPMI")}</div>` },
    { t: "I **hanukka** tenner mange jøder lys i åtte dager. **Id** er festen etter fastemåneden til muslimene.", f: kort([["🕎", "hanukka"], ["🌙", "id"]]) },
    { t: "Mye er **likt**: god mat, familie, lys, sang og fine klær.", f: bilder("🍲 👨‍👩‍👧 🕯️ 🎵 👗", 48, true) },
    { t: "Året går i ring. **17. mai** er om våren, **halloween** er om høsten, og **jula** er om vinteren.", f: kort([["🎺", "mai"], "→", ["🎃", "oktober"], "→", ["🎄", "desember"]], { s: 18 }) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Hva har du hørt om denne festen?", alle = Object.keys(FEST);
    if (n === 1 && t < .72 || n === 2 && t < .5 || n === 3 && t < .3) {
      const v = n < 2 ? KJENT : alle, k = r.av(v), f = r.trekk(v.filter(x => x !== k && !(k === "nyttaar" && /kina|nouruz/.test(x)) && !(/kina|nouruz/.test(k) && x === "nyttaar") && !(/lucia|hanukka|diwali|vesak/.test(k) && /lucia|hanukka|diwali|vesak/.test(x)) && !(k === "lucia" && /jul|bursdag/.test(x)) && !(k === "id" && /nyttaar|kina|vesak/.test(x)) && !(k === "paaske" && x === "nouruz")), 2);   // bildene må ikke passe til to fester
      if (n < 3 && !/nouruz|vesak/.test(k) && r.sjanse(n < 2 ? .4 : .3)) return V(r, "Hvilken fest passer bildet til?", FEST[k][1], f.map(x => FEST[x][1]), { t: FEST[k][2][0], f: fbilde(k) }, "Hva ser du på bildet? Når bruker vi det?", { fig: fbilde(k) });
      const l = r.av(FEST[k][2]); return V(r, `${l} Hvilken fest er det?`, fvalg(k), f.map(fvalg), { t: `Dette er **${FEST[k][1]}**.`, f: fbilde(k) }, "Hvilket ord i teksten hjelper deg mest?");
    }
    if (n === 2 && t < .75 || n === 3 && t < .45) { const K = r.trekk(Object.keys(FESTTING), n < 3 ? 2 : 3), l = K.flatMap((k, i) => r.trekk(FESTTING[k], 2).map(x => [x, i])), N = { jul: "🎄 Jul", paaske: "🐣 Påske", mai: "🎺 17. mai", hallo: "🎃 Halloween" }; return SO(r, "Hvilken fest hører tingene til?", K.map(k => N[k]), r.bland(l), { t: K.map((k, i) => `**${ren(N[k])}**: ${og(l.filter(x => x[1] === i).map(x => ren(x[0]).toLowerCase()))}.`).join(" "), f: bilder(K.map(k => N[k].split(" ")[0]).join(" ")) }, "Når på året ser du denne tingen?"); }
    if (n === 3 && t < .65 || n === 4 && t < .25) { const ut = r.av(["id", "nouruz"]), l = r.trekk(HVEMFEIRER.filter(x => x[0] !== ut), n < 4 ? 3 : 4); return PA("Hvem feirer hva? Finn par.", l.map(([k, h]) => [fkort(k), h]), { t: l.map(([k, h]) => `${stor1(FEST[k][1])} feires av ${h}.`).join(" "), f: `<div style="max-width:120px;margin:auto">${fbilde(l[0][0])}</div>` }, "Tenk på det du har hørt om festen."); }
    if (n >= 4 && t < (n === 4 ? .48 : .22)) { const a = r.trekk(AARET.map((_, i) => i), 4).sort((x, y) => x - y).map(i => AARET[i]), med = n < 5, dato = (x, s) => stor1(x[0]) + (x[2] ? s + x[2] : ""); return RE("Året begynner i januar. Hva kommer først? Sett i rekkefølge.", a.map(x => `${x[1]} ${med ? dato(x, ", ") : stor1(x[0])}`), { t: a.map(x => dato(x, ": ")).join(". ") + ".", f: bilder(a.map(x => x[1]).join(" "), 44) }, med ? "Tenk på månedene: januar, februar, mars …" : "Er det vinter, vår, sommer eller høst på denne festen?"); }
    if (n >= 4 && t < (n === 4 ? .72 : .6)) for (let i = 0; i < 60; i++) {
      const [a, b] = r.trekk(Object.keys(FESTGJOR), 2), A = FESTGJOR[a].split(" "), B = FESTGJOR[b].split(" "), felles = r.av(A.filter(x => B.includes(x))); if (!felles) continue; const a2 = r.trekk(A.filter(x => x !== felles), 2), b2 = r.trekk(B.filter(x => x !== felles && !a2.includes(x)), 2); if (a2.length < 2 || b2.length < 1) continue;
      const nv = r.trekk(NAVN, 2), tk = (k, l) => `I dag feirer vi ${FEST[k][1]}! ${r.bland(l).map(x => stor1(GJOR[x][1]) + ".").join(" ")}`, t1 = tk(a, [felles, ...a2]), t2 = tk(b, [felles, ...b2]), fig = `<div style="display:grid;gap:10px">${F.kilde(t1, { slag: "brev", hvem: nv[0] })}${F.kilde(t2, { slag: "brev", hvem: nv[1] })}</div>`;
      return V(r, `Hva gjør **både** ${nv[0]} og ${nv[1]}?`, GJOR[felles][0], [GJOR[a2[0]][0], GJOR[b2[0]][0]], { t: `Begge skriver: «${stor1(GJOR[felles][1])}.» Festene er ulike, men dette er likt.`, f: em(GJOR[felles][0].split(" ")[0]) }, "Les begge brevene. Hva står i begge to?", { fig, les: `${nv[0]} skriver: ${t1} ${nv[1]} skriver: ${t2} Hva gjør både ${nv[0]} og ${nv[1]}?` });
    }
    return SP(HOY, n, r, hint);
  },
  rask: r => { const k = r.av(["jul", "paaske", "mai", "bursdag", "nyttaar", "hallo", "hanukka", "id", "diwali"]), m = x => FEST[x][1]; return { q: { f: fbilde(k), t: "Hvilken fest?" }, svar: m(k), feil: r.trekk(["jul", "paaske", "mai", "bursdag", "hallo", "hanukka", "id", "diwali"].filter(x => x !== k && !(/hanukka|diwali/.test(k) && /hanukka|diwali/.test(x))), 2).map(m) }; }
});

/* ---------- Da besteforeldre var små ---------- */
const NYTT = ["📱 Mobiltelefon", "💻 Nettbrett", "🎮 Spillkonsoll", "🌐 Internett", "🛴 Elsparkesykkel", "🤖 Robotstøvsuger", "🎬 Film på nettet", "⌚ Smartklokke", "🎧 Trådløse øretelefoner", "🤳 Selfie"], GAMMELT = ["⚽ Fotball", "📖 Bøker", "🚲 Sykkel", "🎿 Ski", "🏫 Skole", "🧸 Bamser", "📻 Radio", "✉️ Brev", "🚂 Tog", "🥞 Pannekaker", "🎂 Bursdagskake", "⛸️ Skøyter"];
const FN = [["☎️ telefon med ledning", "📱 mobiltelefon"], ["✉️ brev i posten", "💬 melding på mobilen"], ["🗺️ kart av papir", "📍 kart på skjermen"], ["📚 slå opp i bok", "🔎 søke på nettet"], ["🎞️ film i kameraet", "🤳 bilde med mobilen"], ["⌨️ skrivemaskin", "💻 datamaskin"], ["💿 plate på platespiller", "🎧 musikk fra nettet"], ["🧺 vaske klær for hånd", "🌀 vaskemaskin"], ["💰 mynter og sedler", "💳 bankkort"]];
const INTERVJU = [
  ["Mormor Berit, 70 år", "Vi hadde ikke telefon hjemme. Når jeg ville leke med Kari, gikk jeg bort og banket på døra.", [["Hvordan fant Berit ut om Kari kunne leke?", "🚪 Hun banket på", ["📱 Hun sendte en melding", "☎️ Hun ringte"], "Berit sier at hun gikk bort og banket på døra."], ["Hvorfor ringte ikke Berit til Kari?", "De hadde ikke telefon.", ["De var uvenner.", "Telefonen var opptatt."], "Berit sier: «Vi hadde ikke telefon hjemme.»"]]],
  ["Farfar Hassan, 72 år", "Jeg vokste opp i en landsby i Pakistan. Vi hadde ingen ball. Da lagde vi en av gamle klær. Så spilte vi til det ble mørkt!", [["Hva var ballen laget av?", "👕 Gamle klær", ["🧴 Plast", "🪵 Tre"], "Hassan sier at de lagde ballen av gamle klær."], ["Hvordan løste barna det at de ikke hadde ball?", "De lagde en selv.", ["De sluttet å leke.", "De kjøpte en ny i butikken."], "De brukte det de hadde, og lagde en ball."]]],
  ["Morfar Per, 68 år", "Vi var fem barn i ett rom. Klærne mine hadde storebroren min brukt før meg.", [["Hvor fikk Per klærne sine fra?", "👦 Fra storebroren", ["🌐 Fra en nettbutikk", "🎪 Fra et sirkus"], "Storebroren hadde brukt dem først. Så arvet Per dem."], ["Hvor mange barn sov i rommet?", "Fem", ["Ett", "Tjue"], "Per sier: «Vi var fem barn i ett rom.»"]]],
  ["Oldemor Inga, 86 år", "Jeg er same. På skolen fikk vi ikke lov til å snakke samisk. Det var vondt. I dag lærer barnebarnet mitt samisk på skolen!", [["Hva har forandret seg siden Inga var liten?", "Barn kan lære samisk på skolen.", ["Barn må ikke gå på skole lenger.", "Ingen snakker samisk lenger."], "Før var det ikke lov å snakke samisk på mange skoler. I dag kan barn lære det."], ["Hvordan hadde Inga det da hun ikke fikk snakke språket sitt?", "😢 Hun syntes det var vondt", ["😂 Hun syntes det var morsomt", "🥱 Hun brydde seg ikke"], "Inga sier: «Det var vondt.» Alle barn har rett til språket sitt."]]],
  ["Farmor Lan, 66 år", "Jeg bodde på en gård i Vietnam. Før skolen hjalp jeg til med å plante ris.", [["Hva gjorde Lan før skolen?", "🌾 Plantet ris", ["📺 Så på TV", "🏊 Svømte om kapp"], "Lan hjalp til på gården før hun gikk på skolen."], ["Hvor vokste Lan opp?", "På en gård i Vietnam", ["I en by i Norge", "På en båt i Italia"], "Lan sier at hun bodde på en gård i Vietnam."]]],
  ["Morfar Olav, 74 år", "Vi hadde radio, men ikke TV. Om kvelden satt hele familien stille og hørte på eventyr.", [["Hva brukte familien om kvelden?", "📻 Radio", ["📺 TV", "💻 Nettbrett"], "De hadde ikke TV. De hørte på radio."], ["Hva gjorde Olav som du kanskje også gjør?", "👂 Hørte på eventyr", ["🎮 Spilte på nett", "📺 Så på film"], "Barn hører på eventyr nå også, bare på andre måter."]]],
  ["Mormor Zofia, 69 år", "Jeg vokste opp i Polen. Det var lite å få kjøpt. Før jul sto vi lenge i kø for å få appelsiner.", [["Hvorfor sto familien i kø?", "🍊 For å få appelsiner", ["🎢 For å kjøre karusell", "🎬 For å gå på kino"], "Det var lite å få kjøpt, så folk måtte vente i kø."], ["Hvordan tror du en appelsin føltes for Zofia?", "Som noe helt spesielt", ["Som noe helt vanlig", "Som noe helt ekkelt"], "Når noe er vanskelig å få tak i, blir det ekstra fint å få det."]]],
  ["Farfar Nils, 75 år", "Skolen lå langt unna. Om vinteren gikk jeg på ski dit. Det tok en time hver vei.", [["Hvordan kom Nils seg til skolen om vinteren?", "🎿 På ski", ["🚌 Med buss", "🚗 Med bil"], "Nils gikk på ski i en time for å komme fram."], ["Hva var vanskelig for Nils?", "Skoleveien var lang.", ["Skolen var for ny.", "Skiene var for morsomme."], "Han gikk en time til skolen og en time hjem."]]],
  ["Bestemor Amina, 71 år", "Hjemme i Somalia hadde vi ingen barnebøker. Om kvelden fortalte bestemora mi historier som hun kunne utenat.", [["Hvor kom historiene fra?", "👵 Fra bestemora", ["📚 Fra biblioteket", "📱 Fra mobilen"], "Bestemora til Amina kunne historiene utenat."], ["Hva betyr det å kunne noe utenat?", "🧠 Å huske det", ["✍️ Å skrive det ned", "🎨 Å tegne det"], "Bestemora trengte ikke bok, for hun husket alt."]]],
  ["Oldemor Anne, 88 år", "Vi hadde ikke vaskemaskin. Mor vasket klærne for hånd i en stor gryte. Det tok hele dagen.", [["Hvorfor tok det så lang tid å vaske klær?", "Alt ble gjort for hånd.", ["Vaskemaskinen var treg.", "Klærne var så store."], "Uten vaskemaskin måtte mor gjøre hele jobben selv."], ["Hva er lettere i dag?", "🧺 Å vaske klær", ["😴 Å sove", "🌧️ Å stoppe regnet"], "I dag gjør vaskemaskinen jobben mens vi gjør noe annet."]]]];
const BES = liste(`
12|👵 📖|Hvem kan fortelle hvordan det var da mormor var liten?|👵 Mormor selv|👶 En liten baby / 🐱 Katten|De som levde da, husker hvordan det var.
12|📷|Hvordan ser mange **gamle** bilder ut?|Svarte og hvite|Rosa og grønne / Helt tomme|Før var det vanlig med bilder uten farger.
12|☎️|Hvor var telefonen da den hadde ledning?|Fast på ett sted hjemme|I lomma til alle barna / Oppe på taket|Ledningen satt fast i veggen. Da kunne ingen ta med seg telefonen ut.
12|🧒|Har mormor vært et barn?|Ja, alle gamle har vært barn.|Nei, hun har alltid vært gammel. / Nei, hun ble født voksen.|Mormor har også lekt, gått på skole og fylt sju år.
12|⚽|Hva kunne barn leke for lenge siden, akkurat som nå?|🙈 Gjemsel|🎮 Spill på nettet / 🤳 Ta selfie|Gjemsel trenger ingen strøm og ingen skjerm.
12|🎁|Hva kunne besteforeldre **ikke** ønske seg da de var små?|📱 Et nettbrett|🧸 En bamse / 🎿 Et par nye ski|Nettbrettet var ikke funnet opp ennå.
23|🔎|Hva kan vise oss hvordan folk hadde det før?|📷 Gamle bilder og ting|☁️ Skyene i dag / 🔮 En glasskule|Bilder, brev og gamle ting er spor fra før.
23|🏛️|Hvor kan vi se mange gamle ting?|🏛️ På museum|🏊 I svømmehallen / 🚌 På bussen|Museet tar vare på ting, så vi kan lære om gamle dager.
23|✉️|Før skrev mange brev til venner langt unna. Hva var annerledes enn i dag?|Svaret kom etter mange dager.|Svaret kom med en gang. / Svaret kom før du hadde spurt.|Brevet måtte reise med posten. En melding kommer fram på et øyeblikk.
23|📺|Da mormor var liten, var det bare én TV-kanal i Norge. Hva betydde det?|Alle så det samme.|Alle hadde hver sin film. / TV-en var alltid full av reklame.|Barna kunne ikke velge. De ventet til programmet kom.
23|👴|Hva er lurt å gjøre før du intervjuer farfar om gamle dager?|✍️ Finne på spørsmål|🙉 Sette på høy musikk / 🏃 Løpe en tur|Gode spørsmål gir gode svar.
34|❓|Hvilket spørsmål får farfar til å fortelle **mest**?|«Hva lekte dere med?»|«Likte du skolen din?» / «Er du gammel?»|På de andre spørsmålene kan han bare svare ja eller nei.
34|👵 👴|Mormor hadde TV da hun var liten. Farfar hadde ikke. De er like gamle. Hvordan kan det ha seg?|Familier hadde det ulikt.|Farfar må ha løyet. / TV-er var bare for jenter.|Noen hadde råd til TV, og noen bodde der det ikke gikk an å se den.
34|🧥|Per arvet klær av broren sin. Hva var bra med det?|Klærne ble brukt lenge.|Klærne ble større for hver gang. / Klærne ble helt nye igjen.|Mange hadde lite penger og kastet nesten ingenting.
34|⏳|Var **alt** bedre før?|Nei, noe var bedre og noe verre.|Ja, alt var bedre før. / Nei, ingenting var bra før.|Mange lekte mye ute. Men noe var tungt, for eksempel å vaske klær for hånd.
34|🏠|Tre i familien forteller om da de var små. Hvem forteller om tida **lengst** tilbake?|👵 Oldemor|👩 Mamma / 👦 Storebror|Oldemor er eldst. Hun var barn lenge før mamma.
34|📻|Hva er likt med radio før og musikk på mobilen nå?|👂 Vi hører med ørene|🔋 Begge får plass i lomma / 👆 Begge har skjerm|Tingene er nye, men vi liker fortsatt å høre på noe fint.
45|📷|På et gammelt bilde ser vi barn med ski utenfor skolen. Hva kan vi tro?|Noen gikk på ski til skolen.|Skolen solgte bare ski. / Det var vinter hele året.|Bildet er et spor. Vi ser på det og tenker ut hva som kan ha skjedd.
45|🧠|Mormor husker at vinteren alltid var hvit. Morfar husker mye regn. Hva er lurt?|Spørre flere og se på bilder|Stole på den som roper høyest / Bestemme at begge tuller|Vi husker ulikt. Når vi har flere spor, vet vi mer.
45|🧸|Du finner en slitt bamse på loftet. Hvordan finner du ut hvem som eide den?|👵 Spørre de eldste|🗑️ Kaste bamsen / 🎲 Kaste terning|Kanskje bamsen er med på et gammelt bilde også.
45|🔮|Tenk at du er blitt gammel. Hva synes barna da kanskje er gammeldags?|📱 Mobilen din|☀️ Sola / 🌊 Havet|Det som er nytt nå, blir gammelt en gang.
45|🚗|Da farfar var liten, kjørte mange uten bilbelte. I dag må vi bruke det. Hvorfor?|Vi har lært hva som er trygt.|Beltene er blitt penere. / Bilene er blitt mye mindre.|Regler kan endre seg når vi får vite mer.
45|🎒|Hva er **likt** for deg og mormor da hun gikk på skolen?|📖 Begge lærte å lese|💻 Begge brukte nettbrett / 📱 Begge ringte med mobil|Mye har forandret seg, men barn lærer fortsatt å lese og leke.
45|📼|Hvorfor er det lurt å spørre de gamle nå?|De husker ting som ikke står i bøker.|De bestemmer hva som skal skje i dag. / De har alltid rett i alt.|Når de forteller, tar vi vare på historiene deres.`);
tips(BES, [[/akkurat som nå|ønske seg/, "Hva trenger strøm, skjerm eller internett?"], [/telefonen/, "Hva var telefonen festet til?"], [/fortelle hvordan|vise oss hvordan|se mange gamle ting|slitt bamse|vinteren alltid/, "Hvem eller hva har vært med fra den tida?"], [/skrev mange brev/, "Hvordan kom brevet fram?"], [/intervjuer|Hvilket spørsmål/, "Hva vil du at farfar skal fortelle om?"], [/lengst/, "Hvem av dem er eldst?"], [/likt/, "Hva gjør folk både før og nå?"], [/gammelt bilde ser vi/, "Hvorfor sto skiene der?"], [/gammeldags/, "Hva er nytt i dag, men blir gammelt en gang?"], [/bilbelte/, "Hva skjer hvis bilen må stoppe brått?"], [/TV-kanal/, "Kunne barna velge mellom flere programmer?"], [/bedre før/, "Finn noe som var fint før, og noe som var tungt."], [/gamle nå/, "Hva vet de som ingen andre vet?"], [/arvet/, "Hva kunne skjedd med klærne ellers?"], [/De er like gamle/, "Hadde alle like mye penger?"]]);
const LIVET = [["Livet til mormor. Sett i rekkefølge.", ["👶 Mormor blir født", "🎒 Mormor begynner på skolen", "🤱 Mormor får en baby: mamma", "👵 Mormor blir mormor til deg"], "Mormor var baby, så barn, så mor, og til slutt ble hun mormor."], ["Hvem ble født først? Sett i rekkefølge.", ["👵🏼 Oldemor", "👵 Mormor", "👩 Mamma", "🧒 Du"], "Oldemor er eldst. Du er yngst."], ["Hva kom først? Sett i rekkefølge.", ["✉️ Brev", "☎️ Telefon med ledning", "📱 Mobil med skjerm"], "Folk skrev brev lenge før telefonen kom. Mobilen er nyest."], ["Hva kom først? Sett i rekkefølge.", ["🐴 Hest og vogn", "🚗 Bil", "🛴 Elsparkesykkel"], "Folk brukte hest lenge før bilen kom. Elsparkesykkelen er nyest."], ["Hva kom først? Sett i rekkefølge.", ["🕯️ Stearinlys", "💡 Lyspære", "📱 Lys på mobilen"], "Før vi fikk strøm, brukte folk lys med flamme. Mobilen er nyest."], ["Hva kom først? Sett i rekkefølge.", ["📻 Radio", "📺 TV", "🌐 Film på nettet"], "Først hørte folk på radio. Så kom TV-en, og til slutt nettet."], ["Du skal intervjue farfar. Sett i rekkefølge.", ["✍️ Du lager spørsmål", "💬 Du spør farfar", "👂 Du hører på svaret", "🧑‍🏫 Du forteller det til klassen"], "Du må ha spørsmål før du kan spørre, og svar før du kan fortelle."], ["Slik lærer vi om et gammelt bilde. Sett i rekkefølge.", ["📷 Du finner et gammelt bilde", "👀 Du ser godt etter", "👵 Du spør mormor hvem det er", "✍️ Du skriver navnet bakpå"], "Først finner du bildet og ser på det. Når du har fått vite navnet, kan du skrive det."]];
ferdighet({
  id: "sf1-besteforeldre", fag: "samfunn", trinn: 1, kap: "Fest og gamle dager", navn: "Da de gamle var små", ikon: "👵", om: "Hvordan var det å være barn før? Vær en liten forsker!",
  forklar: () => [
    { t: "Alle gamle har vært **barn**. Mormor har også gått på skolen og lekt ute.", f: kort([["👶", ""], "→", ["👧", ""], "→", ["👩", ""], "→", ["👵", ""]]) },
    { t: "Noe var **annerledes**. Telefonen hadde **ledning** og sto fast hjemme.", f: kort([["☎️", "før"], "→", ["📱", "nå"]]) },
    { t: "Noe var **likt**. Barn lekte gjemsel, syklet og leste bøker.", f: bilder("🙈 🚲 📖 ⚽", 56, true) },
    { t: "Vi kan finne ut mer! **Spør** de eldste, og se på gamle **bilder** og **ting**.", f: snakk([["🧒🏽", "Hva lekte dere med?"], ["👴🏼", "Vi lagde ball av gamle klær!"]]) },
    { t: "Vi har hatt det **ulikt**. Noen vokste opp i Norge, og noen i andre land. Spør flere!", f: bilder("👵🏼 👴🏽 🌍 👵🏿 👴🏻", 50, true) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på hva som trenger strøm, skjerm eller internett.";
    if (t < [.42, .25, .16, 0, 0][n - 1]) return TO(r, "Mormor var liten for rundt 60 år siden. Hva fantes da?", ["👵 Fantes da", "🆕 Kom senere"], GAMMELT, NYTT, r.hel(4, n < 2 ? 4 : 6), (a, b) => ({ t: `**${ren(a[0])}** fantes da mormor var liten. **${ren(b[0])}** kom mye senere.`, f: kort([[a[0].split(" ")[0], "før"], [b[0].split(" ")[0], "nå"]]) }), hint);
    if (n <= 3 && t < [.75, .55, .36][n - 1]) {
      if (r.sjanse(.5)) { const l = r.trekk(FN, n < 2 ? 3 : 4); return PA("Hva brukte de før, og hva bruker vi nå? Finn par.", l, { t: l.map(x => `Før: ${ren(x[0])}. Nå: ${ren(x[1])}.`).join(" "), f: kort([[l[0][0].split(" ")[0], "før"], "→", [l[0][1].split(" ")[0], "nå"]]) }, "Hvilke to ting brukes til det samme?"); }
      const x = r.av(FN), snu = r.sjanse(.4), f = r.trekk(FN.filter(y => y !== x), 2); return V(r, snu ? `I dag: **${ren(x[1])}**. Hva var vanlig før?` : `Før: **${ren(x[0])}**. Hva er vanlig i dag?`, x[snu ? 0 : 1], f.map(y => y[snu ? 0 : 1]), { t: `Før: **${ren(x[0])}**. Nå: **${ren(x[1])}**. De brukes til det samme.`, f: kort([[x[0].split(" ")[0], "før"], "→", [x[1].split(" ")[0], "nå"]]) }, "Hva brukes tingen til?", { fig: em(x[snu ? 1 : 0].split(" ")[0]) });
    }
    if (n >= 2 && t < [0, .72, .72, .5, .45][n - 1]) { const x = r.av(INTERVJU), q = x[2][n < 4 ? (r.sjanse(.75) ? 0 : 1) : (r.sjanse(.75) ? 1 : 0)], fig = F.kilde(x[1], { slag: "intervju", hvem: `${x[0]} (tenkt)` }); return V(r, q[0], q[1], q[2], { t: q[3], f: fig }, "Les eller hør intervjuet en gang til. Svaret står der, eller du kan tenke det ut.", { fig, les: `${x[0].replace(/, .*/, "")} forteller: ${x[1]} ${q[0]}` }); }
    if (n >= 4 && t < (n === 4 ? .7 : .6) || n === 3 && t < .84) { const x = r.av(LIVET); return RE(x[0], x[1], { t: x[2], f: bilder(x[1].map(q => q.split(" ")[0]).join(" "), 44) }, /intervjue|lærer vi/.test(x[0]) ? "Hva må du gjøre før du kan gjøre det neste?" : /født|Livet/.test(x[0]) ? "Hvem er eldst? Hva må ha skjedd først?" : "Hva er eldst? Hva er nyest?"); }
    return SP(BES, n, r, "Tenk på noen du kjenner som er gammel. Hva har de fortalt?");
  }
});
}
