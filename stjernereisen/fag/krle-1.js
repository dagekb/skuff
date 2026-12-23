/* Stjernereisen: KRLE 1. trinn. Høytider, gudshus, fortellinger og hvordan vi har det sammen. */
{
/* ---------- Bilder ----------
   Et bilde kan stå rett i teksten til et svar: «¤jul.stjerne en stjerne».
   ¤jul.stjerne = et utsnitt fra tabellen UT, ¤paske:palme = én rute (F.rute), ¤=islam = et symbol, ¤*kirkeute = hele tegningen, ¤lys3 = adventsstaken med tre lys, ¤@redd = et ansikt */
const UT = {
  "jul.stjerne": ["julekrybbe", 145, 2, 100, 92], "jul.engel": ["julekrybbe", 20, 36, 114, 104], "jul.barn": ["julekrybbe", 154, 198, 66, 56], "jul.maria": ["julekrybbe", 108, 172, 78, 76], "jul.josef": ["julekrybbe", 206, 160, 78, 80], "jul.gjetere": ["julekrybbe", 2, 166, 100, 92], "jul.vise": ["julekrybbe", 284, 158, 100, 92],
  "kirke.alter": ["kirke", 150, 118, 100, 88], "kirke.font": ["kirke", 102, 150, 68, 58], "kirke.stol": ["kirke", 226, 104, 98, 88], "kirke.orgel": ["kirke", 2, 60, 120, 112], "kirke.benker": ["kirke", 216, 200, 120, 100], "kirke.alterbilde": ["kirke", 134, 46, 122, 104], "kirke.vindu": ["kirke", 300, 34, 88, 84],
  "kirke.kors": ["kirkeute", 102, 0, 50, 46], "kirke.klokke": ["kirkeute", 96, 68, 66, 62], "kirke.port": ["kirkeute", 88, 160, 80, 76], "kirke.taarn": ["kirkeute", 66, 0, 124, 120], "stav.drage": ["stavkirke", 78, 62, 66, 60],
  "moske.nisje": ["moske", 136, 74, 118, 106], "moske.trapp": ["moske", 240, 66, 116, 108], "moske.vask": ["moske", 0, 160, 100, 92], "moske.koran": ["moske", 298, 218, 84, 66], "moske.tid": ["moske", 90, 112, 60, 56], "moske.teppe": ["moske", 110, 216, 150, 104], "moske.imam": ["moske", 160, 166, 74, 60], "moske.kuppel": ["moskeute", 116, 2, 142, 130], "moske.taarn": ["moskeute", 254, 0, 130, 122], "moske.maane": ["moskeute", 160, 2, 54, 50],
  "syn.skap": ["synagoge", 132, 66, 122, 112], "syn.menora": ["synagoge", 84, 128, 76, 72], "syn.tora": ["synagoge", 140, 166, 116, 74], "syn.lys": ["synagoge", 168, 76, 60, 56], "syn.bord": ["synagoge", 130, 168, 130, 98],
  "hin.klokke": ["hindutempel", 80, 14, 86, 82], "hin.gud": ["hindutempel", 126, 90, 112, 102], "hin.prest": ["hindutempel", 226, 118, 106, 96], "hin.gaver": ["hindutempel", 124, 194, 116, 62], "hin.moenster": ["hindutempel", 116, 232, 160, 84], "hin.lampe": ["hindutempel", 230, 134, 50, 46], "ganesha": ["hinduguder", 10, 30, 120, 120], "lakshmi": ["hinduguder", 135, 30, 120, 120], "krishna": ["hinduguder", 262, 30, 116, 116],
  "bud.stupa": ["buddhisttempel", 4, 76, 134, 122], "bud.flagg": ["buddhisttempel", 4, 78, 110, 72], "bud.buddha": ["buddhisttempel", 200, 72, 124, 116], "bud.lotus": ["buddhisttempel", 180, 166, 62, 54], "bud.lys": ["buddhisttempel", 282, 178, 60, 54], "bud.munk": ["buddhisttempel", 28, 202, 104, 98],
  "id.mat": ["id", 134, 172, 136, 88], "id.gave": ["id", 278, 150, 100, 84], "id.lykt": ["id", 86, 20, 62, 66], "id.kaker": ["id", 222, 180, 64, 54],
  "ram.dag": ["ramadan", 24, 26, 160, 126], "ram.natt": ["ramadan", 206, 26, 160, 126], "ram.dadler": ["ramadan", 66, 196, 104, 76], "ram.koran": ["ramadan", 286, 206, 90, 70],
  "han.stake": ["hanukka", 66, 28, 260, 190], "han.snurre": ["hanukka", 34, 208, 70, 66], "han.boller": ["hanukka", 246, 204, 124, 82],
  "div.lamper": ["diwali", 8, 206, 100, 80], "div.moenster": ["diwali", 118, 208, 156, 80], "div.fyr": ["diwali", 262, 2, 126, 88], "div.stjerne": ["diwali", 270, 128, 108, 104],
  "holi.farger": ["holi", 278, 210, 110, 60], "holi.folk": ["holi", 100, 124, 150, 122], "ves.lykter": ["vesak", 4, 2, 136, 122], "ves.vann": ["vesak", 128, 108, 134, 104], "ves.maane": ["vesak", 278, 2, 110, 96],
  "vaisakhi.flagg": ["vaisakhi", 6, 20, 96, 96], "pinse.due": ["pinse", 146, 6, 98, 90], "sab.lys": ["sabbat", 66, 122, 82, 80], "sab.brod": ["sabbat", 132, 172, 126, 74], "sab.vin": ["sabbat", 246, 176, 76, 68], "sab.stjerner": ["sabbat", 140, 6, 110, 96], "pes.brod": ["pesach", 4, 176, 116, 104], "pes.fat": ["pesach", 60, 0, 270, 250],
  "navn.barn": ["navnefest", 118, 86, 156, 140], "dap.vann": ["dap", 142, 132, 130, 110], "dap.lys": ["dap", 288, 146, 78, 76], "dap.prest": ["dap", 228, 118, 76, 70],
  "esel": ["paske", 62, 40, 86, 78], "kippa": ["klaer", 70, 78, 64, 58], "hijab": ["klaer", 8, 76, 66, 60], "turban": ["klaer", 136, 70, 68, 62], "noa.ark": ["noa", 66, 50, 270, 190], "noa.due": ["noa", 258, 18, 100, 76], "noa.bue": ["noa", 0, 0, 390, 180], "noa.par": ["noa", 0, 180, 144, 98]
};
const EGNE = {};   // egne små tegninger, se kr2-josef
const BI = (k, maks = 170, o = {}) => { if (EGNE[k]) return EGNE[k](); const q = { anim: false, maks, alt: "Tegning", ...o }; if (UT[k]) return F.bilde(UT[k][0], { ...q, nr: false, utsnitt: UT[k].slice(1) }); if (k[0] === "=") return F.symbol(k.slice(1), { b: Math.min(maks, 100), alt: "Tegning" }); if (k[0] === "*") return F.bilde(k.slice(1), q); if (k[0] === "@") return ansikt(k.slice(1)); if (/^lys\d$/.test(k)) return F.bilde("adventsstake", { ...q, antall: +k[3] }); const [b, d] = k.split(":"); return F.rute(b, d, q); };
// Tegninger på rad med tekst under: [["jul.engel", "engelen"], …]. De kommer én og én i forklaringen.
const rad = (l, { kol = Math.min(3, l.length), anim = true, maks = 150 } = {}) => `<div style="display:grid;grid-template-columns:repeat(${kol},minmax(0,1fr));gap:10px;max-width:${kol * (maks + 10)}px;margin:auto;align-items:end">${l.map((x, i) => { const [k, t] = Array.isArray(x) ? x : [x]; return `<div${anim ? ` class="a-inn" style="--d:${rd(.1 + i * .6)}s;--v:.5s;text-align:center"` : ` style="text-align:center"`}>${BI(k, maks)}${t ? `<div style="font-weight:700;font-size:15px;line-height:1.2;margin-top:4px">${escT(t)}</div>` : ""}</div>`; }).join("")}</div>`;
/* ---------- Emojier, kort og snakkebobler ---------- */
const em = (e, s = 62) => F.svg(92, 84, `<text x="46" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: 120 });
// Flere bilder på rad: "🧒 🍦"
const bilder = (s, str = 56, anim = false) => { if (String(s)[0] === "¤") { const k = s.split(" ").map(x => x.slice(1)); return k.length < 2 ? BI(k[0], k[0][0] === "*" ? 300 : 210) : rad(k, { anim, maks: 130 }); } const l = String(s).split(" "); return F.svg(l.length * (str * 1.35) + 12, str * 1.4, l.map((e, i) => { const g = `<text x="${rd(6 + (i + .5) * str * 1.35)}" y="${rd(str * 1.05)}" font-size="${str}" text-anchor="middle">${e}</text>`; return anim ? A.inn(g, i * .5) : g; }).join(""), { maks: l.length * str * 1.5 + 12 }); };
const erE = t => /\p{Extended_Pictographic}/u.test(t);
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^(Daniel|Krishna|Gud|Jesus|Josef|Noa|Mia|Emil|Sara|Ali)\b/.test(s) ? s : s[0].toLowerCase() + s.slice(1);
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
   Et svar kan begynne med et bilde («🏠 et hus», «¤jul.engel en engel») eller et ansikt («@sint»). */
const bit = (s, maks = 170) => { if (typeof s !== "string") return s; if (s[0] === "@") return { f: ansikt(s.slice(1)), t: FJES[s.slice(1)] }; const q = /^¤(\S+)\s*(.*)$/.exec(s); if (q) return q[2] ? { f: BI(q[1], maks), t: q[2] } : { f: BI(q[1], maks) }; const m = /^(\S*\p{Extended_Pictographic}\S*)\s+(.+)$/u.exec(s); return m ? { f: em(m[1]), t: m[2] } : erE(s) ? { f: em(s) } : s; };
const ordet = x => typeof x === "string" ? x.replace(/^¤\S+\s*/, "") : x.t || "";
const ren = x => ordet(x).replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "").trim();
// Svarene leses høyt etter spørsmålet, for dem som ikke leser ennå
const lest = (sp, l) => { const t = l.map(ren).filter(Boolean).map(x => /[.!?»]$/.test(x) ? x : x + "."); return [sp, ...t].join(" ").replace(/\b11([0236]|67)\b/g, (m) => m.split("").join(" ")).replace(/\b111\b/g, "1 1 1"); };
const V = (r, sp, svar, feil, losning, hint, mer = {}) => { const s = bit(svar), l = r.bland([s, ...feil.map(x => bit(x))]); return { type: "valg", sp, valg: l, svar: s, losning, hint, ...mer, les: lest(mer.les || sp, l) }; };
const FL = (r, sp, ja, nei, losning, hint, mer = {}) => { const a = ja.map(x => bit(x)), b = nei.map(x => bit(x)); return { type: "flervalg", sp, riktige: a, feil: b, les: lest(sp, r.bland([...a, ...b])), losning, hint, ...mer }; };
const SO = (r, sp, kurver, ting, losning, hint, mer = {}) => ({ type: "sorter", sp, kurver, ting: ting.map(([x, i]) => [typeof x === "string" && x[0] === "¤" ? bit(x, 120) : x, i]), les: lest(sp, [...kurver, ...ting.map(t => t[0])]), losning, hint, ...mer });
const abc = l => l.map(ren).filter(Boolean).sort((a, b) => a.localeCompare(b, "nb"));   // så lesingen ikke røper rekkefølgen
const RE = (sp, svar, losning, hint, mer = {}) => ({ type: "rekke", sp, svar: svar.map(x => bit(x, 110)), les: lest(sp, abc(svar)), losning, hint, ...mer });
const PA = (sp, par, losning, hint, mer = {}) => ({ type: "par", sp, par: par.map(p => p.map(x => bit(x, 120))), les: lest(sp, abc(par.map(p => p[1]))), losning, hint, ...mer });
// Trykk på en del av en tegning. Løsningen viser delen med navn på.
// «uten»: deler som også kunne vært riktige, og som derfor ikke kan trykkes på.
const TR = (b, svar, sp, losning, hint, { o = {}, uten, blant = uten && Object.keys(BILDER[b].deler).filter(k => !uten.includes(k)), les } = {}) => ({ type: "trykk", bilde: b, svar, sp, les: les || sp, losning: { t: losning, f: F.bilde(b, { ...o, anim: false, lys: [].concat(svar), navn: [].concat(svar), alt: "Tegning med svaret" }) }, hint, o: { anim: false, ...o }, ...(blant ? { blant } : {}) });
const liste = s => s.trim().split("\n").map(l => { const [n, e, sp, a, b, los, hint] = l.split("|").map(x => x.trim()); return { n, e, sp, a, b: b.split(" / "), los, hint }; });
// Hint som passer til spørsmålet: [[mønster, hint], …]. Første som passer, gjelder.
const tips = (L, par) => L.forEach(x => { const h = par.find(p => p[0].test(x.sp)); if (!x.hint && h) x.hint = h[1]; });
const linjer = s => s.trim().split("\n").map(l => l.split("|").map(x => x.trim()));
const SP = (L, n, r, hint) => { const x = r.av(L.filter(q => q.n.includes(n))), s = bit(x.a), vis = x.e && !x.e.split(" ").includes(x.a.split(" ")[0]), vf = vis ? bilder(x.e) : undefined; return V(r, x.sp, x.a, x.b, { t: x.los, f: s.f || (x.e ? bilder(x.e) : undefined) }, x.hint || hint, { fig: vf }); };   // bildet må ikke røpe svaret
// To kurver: a fra den ene listen og b fra den andre. «forkl» lager forklaringen av det som ble trukket.
const TO = (r, sp, kurver, A1, B1, antall, losning, hint) => { const na = Math.max(1, Math.min(antall - 1, r.hel(Math.floor(antall / 2), Math.ceil(antall / 2)))), a = r.trekk(A1, na), b = r.trekk(B1, antall - na); return SO(r, sp, kurver, r.bland([...a.map(x => [x, 0]), ...b.map(x => [x, 1])]), typeof losning === "function" ? losning(a, b) : losning, hint); };

const NAVN = ["Ali", "Mia", "Noor", "Emil", "Sara", "Jonas", "Amina", "Leo", "Ella", "Omar", "Nils", "Maja", "Áilu", "Elle", "Kim", "Linh", "Adam", "Ida", "Tiril", "Yusuf", "Olav", "Zara", "Mikkel", "Hanna"];
const HODER = ["👧🏻", "👧🏽", "👧🏿", "👦🏻", "👦🏽", "👦🏿", "🧒🏼", "🧒🏾"];
// Hodet skal passe til navnet: jentenavn får ikke 👦, og guttenavn får ikke 👧
const GUTT = /^(Ali|Emil|Jonas|Leo|Omar|Nils|Áilu|Adam|Yusuf|Olav|Mikkel)$/, hode = (r, navn, brukt = []) => { const fri = HODER.filter(h => !brukt.includes(h)), ok = fri.filter(h => !h.startsWith(navn === "Kim" || GUTT.test(navn) ? "👧" : "👦") && !(navn === "Kim" && h.startsWith("👦"))); return r.av(ok.length ? ok : fri); };

/* ---------- Ansikter ---------- */
const FJES = { glad: "glad", lei: "lei seg", sint: "sint", redd: "redd", over: "overrasket", flau: "flau", stolt: "stolt", trott: "trøtt", rolig: "rolig" };
const fjes = k => {
  const K = "#1d1a2f", s = (d, b = 4, f = "none") => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"/>`, o = (x, y, a = 4.5) => `<circle cx="${x}" cy="${y}" r="${a}" fill="${K}"/>`, stort = x => `<circle cx="${x}" cy="40" r="9" fill="#fff" stroke="${K}" stroke-width="2.5"/>${o(x, 40, 3.5)}`;
  const deler = {
    glad: s("M25 30q7-6 14-1M53 29q7-5 14 1", 3) + o(33, 40) + o(59, 40) + s("M27 53q19 25 38 0z", 3.5, "#fff"),
    lei: s("M25 34q7-2 13-8M67 34q-7-2-13-8", 3.5) + o(33, 42) + o(59, 42) + s("M32 66q14-13 28 0") + `<path d="M63 49q-6 9 0 12q6-3 0-12z" fill="#59b7ff" stroke="${K}" stroke-width="1.5"/>`,
    sint: s("M23 26l17 9M69 26l-17 9", 5) + o(34, 42) + o(58, 42) + s("M31 63q15-11 30 0z", 3.5, "#fff"),
    redd: s("M23 28q6-6 15-6M69 28q-6-6-15-6", 3) + stort(33) + stort(59) + s("M29 64q5-6 9 0t9 0t9 0t7 0", 3.5),
    over: s("M23 25q9-9 18-2M51 23q9-7 18 2", 3) + stort(33) + stort(59) + `<ellipse cx="46" cy="63" rx="8" ry="10" fill="${K}"/>`,
    flau: `<ellipse cx="26" cy="52" rx="9" ry="6.500" fill="#ff5a45" opacity=".65"/><ellipse cx="66" cy="52" rx="9" ry="6.500" fill="#ff5a45" opacity=".65"/>` + s("M26 30q6-4 12-2M54 28q7-1 12 2", 3) + s("M27 40q6 5 12 0M53 40q6 5 12 0", 3.5) + s("M38 63q5-5 9 0t9-1", 3.5),
    stolt: s("M26 40q7-9 14 0M52 40q7-9 14 0", 3.5) + s("M30 54q16 15 32 0", 4) + `<path d="M46 -1l3.500 7.500 8 1-6 5.500 1.500 8-7-4-7 4 1.500-8-6-5.500 8-1z" fill="#ff9a1f" stroke="${K}" stroke-width="2"/>`,
    trott: s("M26 42h14M52 42h14", 4) + s("M27 46q6 5 12 0M53 46q6 5 12 0", 2) + `<ellipse cx="46" cy="62" rx="7" ry="6" fill="${K}"/>` + F.tx(76, 20, "z", { s: 20, f: "bla" }) + F.tx(86, 10, "z", { s: 14, f: "bla" }),
    rolig: s("M26 40q7 7 14 0M52 40q7 7 14 0", 3.5) + s("M34 57q12 8 24 0", 3.5)
  };
  return `<circle cx="46" cy="46" r="36" fill="${k === "sint" ? "#ff9d7a" : k === "redd" ? "#d9e6ff" : "#ffd23f"}" stroke="${K}" stroke-width="3"/>${deler[k]}`;
};
const ansikt = k => F.svg(96, 88, `<g transform="translate(2 4)">${fjes(k)}</g>`, { maks: 110 });
// Ansikter som ligner for mye på hverandre, står aldri i samme oppgave
const LIK = [["glad", "stolt", "rolig"], ["redd", "over"], ["flau", "lei"], ["trott", "rolig"]], ulikt = (a, b) => a !== b && !LIK.some(l => l.includes(a) && l.includes(b));
const andreFjes = (r, k, n) => { const ut = []; r.bland(Object.keys(FJES)).forEach(x => { if (ut.length < n && ulikt(x, k) && ut.every(y => ulikt(x, y))) ut.push(x); }); return ut; };

/* ============================================================
   KRISTNE HØYTIDER OG KIRKEN
   ============================================================ */
const JUL = liste(`
12|🎄|Hva feirer kristne i jula?|👶 At Jesus ble født|👑 At kongen fyller år / ☀️ At sommeren er her|Jula er festen for at **Jesus** ble født.|Tenk på barnet i krybba.
12|¤jul.maria|Hvor ble Jesus lagt da han var nyfødt?|¤jul.barn i en krybbe|🛁 i et badekar / 🚲 i en sykkelkurv|Bibelen forteller at Maria la ham i en **krybbe**. Det er en kasse med mat til dyrene.
12|¤jul.barn|Hvem er moren til Jesus?|¤jul.maria Maria|¤jul.vise de vise mennene / ¤jul.engel en engel|Bibelen forteller at moren til Jesus heter **Maria**.
12|¤jul.maria|Hvem reiste sammen med Maria til Betlehem?|¤jul.josef Josef|¤jul.vise de vise mennene / ¤jul.engel en engel|Bibelen forteller at Maria og **Josef** reiste sammen.
12|🐑|Hvem passet sauene i julefortellingen?|¤jul.gjetere gjeterne|¤jul.vise de vise mennene / ¤jul.maria Maria|Bibelen forteller om **gjeterne**. En gjeter passer på sauene, også om natta.
12|🎁|Hvem kom med gull og andre gaver til Jesus?|¤jul.vise de vise mennene|¤jul.gjetere gjeterne / ¤jul.engel engelen|Bibelen forteller at **de vise mennene** kom langveisfra med gull, røkelse og myrra.
12|🌌|Hva så de vise mennene på himmelen?|¤jul.stjerne en stjerne|🌈 en regnbue / 🎆 fyrverkeri|Bibelen forteller at de så en stjerne, og at de fulgte den.
12|🗺️|Hva heter byen der Jesus ble født?|🏘️ Betlehem|🗼 Tokyo / ⛵ Bergen|Bibelen forteller at Jesus ble født i **Betlehem**.
12|⏳|Hva gjør mange hver søndag i advent?|🕯️ Tenner ett lys til|🥚 Maler egg / 🏊 Bader i sjøen|Hver søndag i advent tenner mange ett nytt lys.
1|¤lys4|Hvor mange lys er det i denne adventsstaken?|fire|ett / ti|Det er ett lys for hver søndag i advent. Det blir **fire**.|Tell lysene på bildet.
12|🎄|Når på året er det jul i Norge?|⛄ om vinteren|🌷 om våren / 🍂 om høsten|Jula er midt på vinteren her, når det er mørkt ute.
12|🌙|Hvem fortalte gjeterne at Jesus var født?|¤jul.engel en engel|👑 en konge / 🐫 en kamel|Bibelen forteller at en **engel** kom til gjeterne om natta.
12|🏠|Hva pynter mange inne i stua til jul?|🎄 et grantre|🌴 en palme / 🌵 en kaktus|Mange pynter et juletre med lys, kuler og en stjerne.
12|⛪|Hva gjør mange i kirken på julaften?|🎵 Synger julesanger|⚽ Spiller fotball / 🍿 Ser på film|Mange går i kirken på julaften. Der hører de julefortellingen og synger.
12|🐫|Hva hjalp de vise mennene å finne fram?|⭐ De fulgte en stjerne|📱 De ringte og spurte / 🚌 De tok bussen|Bibelen forteller at en stjerne viste dem veien.
23|📖|Hvilken bok forteller om da Jesus ble født?|📖 Bibelen|📒 en kokebok / 📕 en bok om biler|Fortellingen om Jesus står i **Bibelen**, den hellige boka til kristne.
23|¤jul.barn|Hva er en krybbe?|En kasse med mat til dyr|En liten båt med seil / En krone til en konge|Dyr spiser høy fra en krybbe. Bibelen forteller at Jesus fikk en slik til seng.
23|🌾|Hvorfor ble Jesus lagt i en krybbe?|Det var fullt andre steder.|Maria likte dyr aller best. / Josef hadde glemt nøkkelen.|Bibelen forteller at mange var på reise. Det var ikke plass til dem der andre sov.
23|¤jul.engel|Hva sa engelen først til gjeterne?|«Vær ikke redde!»|«Gå og legg dere!» / «Dere må løpe fort!»|Bibelen forteller at gjeterne ble redde da det ble lyst. Derfor sa engelen: «Vær ikke redde!»|Gjeterne ble redde. Hva er godt å høre da?
23|¤jul.gjetere|Hva gjorde gjeterne da engelen var borte?|🏃 Skyndte seg til barnet|😴 La seg til å sove / 🔒 Låste seg inne|Bibelen forteller at de ville se barnet med en gang.
23|⏳|Hva betyr ordet **advent**?|At noen kommer|At noe er slutt / At noe er borte|Advent betyr «komme». Kristne venter på festen for at Jesus kom.
23|¤lys4|Når blir det fjerde lyset tent?|Siste søndag før jul|Første dag på skolen / Midt på sommeren|Når alle fire lysene er tent, er det snart jul.
23|🎄|Hvem er **ikke** med i julefortellingen i Bibelen?|🎅 nissen|¤jul.gjetere gjeterne / ¤jul.engel engelen|Nissen er en juleskikk. Han står ikke i Bibelen.
23|🎄|Hva er **ikke** med i julefortellingen i Bibelen?|🍪 pepperkaker|¤jul.barn en krybbe / ¤jul.stjerne en stjerne|Pepperkaker er en god juleskikk. Men de står ikke i Bibelen.
23|¤*julekrybbe|Mange setter fram en julekrybbe med figurer. Hva viser den?|Fortellingen om at Jesus blir født|Huset til nissen på Nordpolen / En helt vanlig dag på en bondegård|Figurene viser Maria, Josef, barnet, gjeterne og de vise mennene.
23|🎁|Hvorfor gir mange hverandre gaver til jul?|💛 For å glede hverandre|🏆 For å få flest gaver selv / 🧹 For å rydde i skapet|En gave sier: Jeg er glad i deg!
23|🎵|Hva er en **salme**?|En sang om Gud|En kake med rosiner / En lang spasertur|Salmer er sanger som synges i kirken.
23|¤jul.vise|Hvem er de vise mennene i fortellingen?|Kloke menn fra et land langt borte|Naboene til Maria og Josef / Tre soldater fra Betlehem|Vis er et gammelt ord for **klok**. De reiste langt for å se barnet.
34|🎄|Er juletreet med i fortellingen i Bibelen?|Nei, det er en skikk som kom senere.|Ja, treet sto midt inne i stallen. / Ja, Josef hogg treet i skogen.|Folk begynte med juletre lenge etter at Bibelen ble skrevet.
34|⭐|Hva minner stjernen på toppen av juletreet om?|Stjernen over Betlehem|Sola om sommeren / En medalje i sport|Mange tenker på stjernen som viste vei til Jesus.
34|🕯️|Hvorfor passer det så godt med lys i desember?|Det er mørkt ute.|Det er veldig varmt ute. / Lysene smaker godt.|Lys er ekstra fint når det er mørkt. Mange kristne tenker også at Jesus er som et lys.
34|¤familier:morfar|Leo og familien tror ikke på Gud. De feirer jul likevel. Går det an?|Ja, mange feirer for å være sammen.|Nei, bare de som ber, kan feire jul. / Nei, det er bare lov i en kirke.|Folk kan feire den samme festen på ulike måter.
34|🧒🏽|Amina feirer ikke jul. Hva er vennlig å si til henne i desember?|«Ha en fin ferie!»|«Du må jo feire jul!» / «Stakkars deg, da får du ingenting.»|Noen feirer andre høytider. Vi kan ønske hverandre fine dager.
34|¤jul.gjetere|Gjeterne var alene i mørket. Så ble det plutselig lyst. Hva følte de først?|@redd|@trott / @stolt|Bibelen forteller at de ble veldig redde. Etterpå ble de glade.|Hva sa engelen til dem?
34|¤jul.barn|Gjeterne fant barnet, akkurat som engelen hadde sagt. Hva følte de da?|@glad|@sint / @redd|Bibelen forteller at de var glade og takket Gud da de gikk hjem.
34|⛪|Hva hører folk i kirken på julaften?|Fortellingen om Jesus i krybba|Fortellingen om Noa og båten / Hvem som vant i fotball|Presten leser julefortellingen fra Bibelen.
45|¤jul.vise|Bibelen sier ikke hvor mange vise menn det var. Hvorfor tegner mange tre?|De kom med tre slags gaver.|De hadde tre barn hver. / De så tre stjerner på himmelen.|Gavene var gull, røkelse og myrra. Det er tre gaver. Derfor tenker mange på tre menn.
45|🎄|Noen kristne feirer jul i januar. Hva er grunnen?|De bruker en annen kalender.|De glemmer det i desember. / De venter til det snør nok.|Mange ortodokse kristne følger en gammel kalender. Festen er den samme.
45|¤jul.gjetere|Gjeterne var vanlige folk. Likevel fikk de vite det først. Hva tenker mange kristne om det?|At Jesus kom for alle|At bare konger er viktige / At sauer kan snakke|De tenker: Jesus er for alle, ikke bare for de rike.
45|👑|Kristne kaller Jesus en konge. Hva slags seng forteller Bibelen at han fikk?|En krybbe til dyr|En vogge av sølv / En seng i et slott|Kristne kaller Jesus en konge. Men Bibelen forteller at han hadde det enkelt, som vanlige folk.
45|📜|Ordet **jul** er eldre enn kristendommen i Norge. Hva forteller det oss?|Folk hadde fest midt på vinteren før også.|Ingen hadde fest før kirkene kom. / Jesus ble født i Norge.|Før Norge ble kristent, holdt folk en fest som het jol.
45|🚪|Maria og Josef fikk ikke plass. Hva hadde vært snilt å si til dem?|«Dere kan få sove hos oss.»|«Dere må finne et annet sted.» / «Det er ikke mitt problem.»|Når noen trenger hjelp, kan vi åpne døra.
45|👵|Naboen er alene på julaften. Hun er lei seg. Hva kan familien til Ida gjøre?|🍽️ Be henne med på middag|📺 Skru opp lyden på TV-en / 🙈 Late som ingenting|Mange synes det er ekstra trist å være alene når andre fester.
45|🌍|Noen spiser ribbe, noen spiser pinnekjøtt, og noen spiser fisk til jul. Hvem gjør det riktig?|Alle. Skikkene er ulike.|Bare de som spiser ribbe. / Bare de som spiser fisk.|En skikk er noe vi pleier å gjøre. Den kan være ulik fra hus til hus.
45|¤jul.stjerne|De vise mennene reiste langt og fulgte stjernen. Hva var den for dem?|Et håp som viste vei|En lampe de kunne kjøpe / Et tegn på dårlig vær|Når vi har håp, tror vi at noe godt venter.
45|🎅|Ella sier: «Nissen og krybba hører til den samme fortellingen.» Hva er riktig?|Krybba er fra Bibelen. Nissen er en skikk.|Nissen er fra Bibelen. Krybba er en skikk. / Begge to er fra Bibelen.|Vi blander gjerne flere ting i jula. Begge deler kan være fint.
5|🐫|De vise mennene hadde reist lenge. Hva følte de da stjernen stoppet?|@glad|@sint / @redd|Bibelen forteller at de ble veldig glade. Endelig var de framme!
5|🎁|Gjeterne kom uten gull og andre gaver. Hva hadde de med til barnet?|Bare seg selv og gleden sin|Tre kister med gull / En ny vogge av tre|Det går an å gi noe uten å kjøpe noe. Vi kan gi tid og glede.
5|🕯️|Olav vil tenne alle fire lysene første søndag i advent. Hva mister han da?|Gleden ved å vente|Lukten av pepperkaker / Alle julegavene|Advent er en ventetid. Lysene viser at festen kommer nærmere og nærmere.
5|¤jul.stjerne|Hvilken setning hører til fortellingen i **Bibelen**?|Vise menn fulgte en stjerne.|Nissen kom med en stor sekk. / Reinsdyr dro en slede gjennom lufta.|De to andre er fra sanger og eventyr om nissen.
5|📖|Hvilken setning er en **juleskikk**, og ikke fra Bibelen?|Noen henger strømper på peisen.|En engel kom til gjeterne. / Barnet lå i en krybbe.|Engelen og krybba er med i julefortellingen.
5|🌍|I Australia er det sommer i desember. Hvordan feirer mange jul der?|Ute i sola, kanskje på stranda|Med ski på beina hele dagen / De må vente til det blir kaldt|Jula feires over hele verden, også der det er varmt.
5|🧒🏾|Yusuf sier: «Vi har ikke juletre hjemme.» Hva er vennlig å svare?|«Hva pynter dere med når dere feirer?»|«Da er det jo ikke fint hos dere.» / «Alle må ha juletre.»|Når vi spør, kan Yusuf fortelle om sine egne fester.`);
tips(JUL, [[/feirer|skikk|pynter/, "Hva har du sett eller hørt i desember?"]]);
const JULREKKE = [["🏘️ Maria og Josef reiser til Betlehem", "Maria og Josef kommer til byen"], ["¤jul.barn Jesus blir født", "Jesus blir født"], ["¤jul.engel Engelen kommer til gjeterne", "engelen forteller det til gjeterne"], ["¤jul.gjetere Gjeterne går for å se barnet", "gjeterne går til barnet"], ["🐫 De vise mennene kommer med gaver", "de vise mennene kommer langveisfra"]];
const JULFOLK = [["¤jul.gjetere", "passer sauene"], ["¤jul.vise", "har med gaver"], ["¤jul.engel", "sier: Vær ikke redde!"], ["¤jul.maria", "er moren til Jesus"], ["¤jul.stjerne", "viser vei"], ["¤jul.barn", "ligger i krybba"]];
const JULBIB = ["¤jul.barn barnet i krybba", "¤jul.gjetere gjeterne", "¤jul.engel engelen", "¤jul.vise de vise mennene", "¤jul.maria Maria", "¤jul.josef Josef"], JULSKIKK = ["🎅 nissen", "🎄 juletreet", "🍪 pepperkaker", "🧦 julestrømpen", "🍫 sjokoladekalenderen", "🥣 grøt med mandel", "🎀 papir og bånd"];
const JULTR = [["stjerne", "stjernen", "Stjernen lyser over stallen."], ["engel", "engelen", "Engelen har vinger og er oppe på himmelen."], ["barn", "barnet i krybba", "Jesusbarnet ligger i krybba, midt i stallen."], ["maria", "Maria", "Maria har blå klær og sitter ved krybba."], ["josef", "Josef", "Josef står ved siden av krybba, inne i stallen."], ["dyr", "et av dyrene i stallen", "Bak krybba står oksen og eselet."], ["gjetere", "gjeterne", "Gjeterne står ute sammen med sauene."], ["vise", "de vise mennene", "De vise mennene har kroner og gaver."]];
const JULTR2 = [["gjetere", "Trykk på dem som passet sauene om natta."], ["vise", "Trykk på dem som kom langveisfra med gaver."], ["engel", "Hvem sa: «Vær ikke redde!»? Trykk på den som sa det."], ["maria", "Trykk på moren til Jesus."], ["stjerne", "Hva viste vei til Betlehem? Trykk på det."], ["barn", "Hvem er det kristne feirer i jula? Trykk på bildet."], ["josef", "Hvem reiste sammen med Maria? Trykk på ham."]];
const SOND = ["første", "andre", "tredje", "fjerde"];
ferdighet({
  id: "kr1-jul", fag: "krle", trinn: 1, kap: "Kristne høytider og kirken", navn: "Jul og advent", ikon: "🎄", om: "Hør fortellingen om barnet i krybba, og tell lysene i advent.",
  forklar: () => [
    { t: "I desember feirer mange **jul**. Kristne feirer at **Jesus** ble født.", f: BI("*julekrybbe", 360) },
    { t: "Først kommer **advent**. Ordet betyr at noen kommer. Hver søndag tenner mange ett lys til. Når alle fire lyser, er det snart jul.", f: rad([["lys1", "første"], ["lys2", "andre"], ["lys3", "tredje"], ["lys4", "fjerde"]], { kol: 2 }) },
    { t: "Bibelen forteller: **Maria** og **Josef** kom til byen Betlehem. Det var fullt overalt. Da barnet ble født, la de det i en **krybbe**.", f: rad([["jul.maria", "Maria"], ["jul.barn", "krybba"], ["jul.josef", "Josef"]]) },
    { t: "Bibelen forteller: Ute på marka passet **gjeterne** sauene. En **engel** kom og sa: «Vær ikke redde! I dag er det født et barn.»", f: rad([["jul.engel", "engelen"], ["jul.gjetere", "gjeterne"]]) },
    { t: "Bibelen forteller også om **de vise mennene**. De fulgte en stjerne og kom med gull og andre gaver til barnet.", f: rad([["jul.stjerne", "stjernen"], ["jul.vise", "de vise mennene"]]) },
    { t: "Nå er det din tur! **Trykk** på dem du ser i julekrybba.", f: F.bilde("julekrybbe", { utforsk: { stjerne: ["stjernen", "Den viste de vise mennene veien."], engel: ["engelen", "«Vær ikke redde!» sa engelen til gjeterne."], stall: ["stallen", "Her bor dyrene. Mange tenker at Jesus ble født her."], barn: ["barnet i krybba", "Det er Jesus. Kristne feirer jul fordi han ble født."], maria: ["Maria", "Hun er moren til Jesus."], josef: ["Josef", "Han reiste sammen med Maria."], dyr: ["oksen og eselet", "De bor i stallen."], gjetere: ["gjeterne", "De passer på sauene."], vise: ["de vise mennene", "De kom langveisfra med gaver."] } }) },
    { t: "Nisse, juletre og pepperkaker er **skikker**. De står ikke i Bibelen, men mange er glade i dem.", f: kort([["🎅", "nisse"], ["🎄", "tre"], ["🍪", "kaker"]]) },
    { t: "Noen feirer jul uten å tro på Gud. Noen feirer helt andre fester. **Alt er greit.**", f: snakk([["👧🏻", "Vi går i kirken på julaften."], ["👦🏽", "Vi har tre og gaver, men går ikke i kirken."], ["👧🏿", "Hos oss er den store festen id."]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på fortellingen om barnet i krybba.";
    if (n <= 2 && t < (n < 2 ? .3 : .18)) { const x = r.av(JULTR); return TR("julekrybbe", x[0], `Trykk på **${x[1]}**.`, x[2], "Se nøye på hele bildet."); }
    if (n >= 2 && n <= 3 && t < .34) { const x = r.av(JULTR2); return TR("julekrybbe", x[0], x[1], JULTR.find(q => q[0] === x[0])[2], "Tenk på fortellingen. Hvem var det?"); }
    if (n <= 3 && t < (n < 2 ? .55 : .5)) {
      const k = r.hel(1, 4), q = r.hel(0, 2), F4 = `lys${k}`, fig = F.bilde("adventsstake", { antall: k, alt: "En adventsstake", maks: 300 });
      if (n === 1 && q) return { type: "tall", sp: "Hvor mange lys er tent?", svar: k, fig, hint: "Tell flammene. Ta én om gangen.", losning: { t: `${k === 1 ? "Ett lys" : stor1(tallord(k)) + " lys"} brenner. Svaret er **${k}**.`, f: fig } };
      if (n === 1 || n === 2 && q === 0) return V(r, `Det er **${SOND[k - 1]}** søndag i advent. Hvilken stake er riktig?`, `¤${F4}`, r.trekk([1, 2, 3, 4].filter(x => x !== k), 2).map(x => `¤lys${x}`), { t: `På ${SOND[k - 1]} søndag i advent tenner mange ${k === 1 ? "det første lyset" : `lys nummer ${tallord(k)}`}. Da brenner **${k === 1 ? "ett" : tallord(k)}** lys.`, f: BI(F4, 240) }, "Hver søndag kommer det ett lys til.");
      if (k < 4) return { type: "tall", sp: "Staken har plass til fire lys. Hvor mange lys er **ikke** tent ennå?", svar: 4 - k, fig, hint: "Se etter lys uten flamme.", losning: { t: `Det er fire lys. ${k === 1 ? "Ett" : stor1(tallord(k))} er tent. Da er det **${4 - k}** igjen.`, f: fig } };
      return { type: "tall", sp: "Hvor mange søndager i advent har det vært nå?", svar: k, fig, hint: "Det er ett lys for hver søndag.", losning: { t: `${stor1(tallord(k))} lys er tent. Da har det vært **${k}** søndager i advent.`, f: fig } };
    }
    if (n === 2 && t < .62) { const l = r.trekk(JULFOLK, 3); return PA("Hvem gjør hva i julefortellingen? Finn par.", l, { t: l.map(x => JULTR.find(q => "¤jul." + q[0] === x[0])[2]).join(" "), f: rad(l.map(x => x[0].slice(1)), { anim: false, maks: 110 }) }, "Se på bildet. Hva har de med seg?"); }
    if (n >= 3 && t < (n === 3 ? .66 : .3)) { const i = n === 3 ? r.trekk([0, 1, 2, 3, 4], 3).sort() : n === 4 ? r.trekk([0, 1, 2, 3, 4], 4).sort() : [0, 1, 2, 3, 4], l = i.map(x => JULREKKE[x]); return RE(r.av(["Hva kommer først i julefortellingen? Sett i rekkefølge.", "Fortell julefortellingen. Sett bildene i rekkefølge."]), l.map(x => x[0]), { t: `Først: ${l[0][1]}. Til slutt: ${l[l.length - 1][1]}.`, f: rad(["jul.barn", "jul.gjetere", "jul.vise"], { anim: false }) }, "Barnet må være født før noen kan besøke det."); }
    if (n >= 2 && t < [0, .7, .8, .5, .22 + .16][n - 1]) return TO(r, "Hva står i Bibelen, og hva er en juleskikk?", ["📖 Bibelen", "🎄 Skikk"], JULBIB, JULSKIKK, r.hel(4, n < 3 ? 4 : 6), (a, b) => ({ t: `${stor1(ren(a[0]))} er med i fortellingen i **Bibelen**. ${stor1(ren(b[0]))} er en **skikk**.`, f: BI("*julekrybbe", 240) }), "Er det med i fortellingen om da Jesus ble født?");
    return SP(JUL, n, r, hint);
  }
});

const PAS = liste(`
12|🐣|Hvilken årstid er det når det er påske i Norge?|🌷 våren|🍂 høsten / ☀️ sommeren|Påsken kommer om **våren**, når dagene blir lysere.
12|🌿|Hva red Jesus på da han kom til byen?|¤esel et esel|🐘 en elefant / 🐫 en kamel|Bibelen forteller at Jesus red inn i Jerusalem på et **esel**.
12|👏|Hva viftet folk med da Jesus kom ridende?|🌿 palmegreiner|🎈 ballonger / 🧣 skjerf|Bibelen forteller at de viftet med **palmegreiner**. Derfor heter dagen palmesøndag.
12|🍽️|Hva delte Jesus med vennene sine den siste kvelden?|🍞 brød og vin|🍕 pizza og brus / 🍦 is og saft|Bibelen forteller at Jesus delte **brød og vin** med vennene sine.
12|¤paske:skjaer|Hva gjorde Jesus med vennene sine den siste kvelden?|🍽️ Spiste sammen med dem|⚽ Spilte ball med dem / 🚣 Rodde i båt med dem|Bibelen forteller at de spiste sammen.
12|🥚|Hvilket dyr kommer ut av et hønseegg?|🐤 en kylling|🐰 en hare / 🐑 et lam|Kyllingen kommer ut av egget. Den minner om nytt liv.
12|🐣|Hvilken farge pynter mange med i påsken?|🟡 gult|⚫ svart / 🟤 brunt|Gult er fargen til kyllingen, sola og påskeliljene.
12|🥚|Hva maler mange barn på i påsken?|🥚 egg|🥕 gulrøtter / 🧦 sokker|Mange maler egg og pynter med dem.
12|🌼|Hvilken blomst hører til påsken?|🌼 den gule påskeliljen|🌻 den høye solsikken / 🌹 den røde rosen|Påskeliljen er gul og blomstrer om våren.
12|⛪|Hvem feirer kristne i påsken?|Jesus|Nissen / Kongen|I påsken tenker kristne på **Jesus**.
12|¤paske:dag|Hva føler mange kristne første påskedag?|@glad|@sint / @redd|Første påskedag er en **gledesdag**. Kristne tror at Jesus ble levende igjen.
12|🛐|Hvor møtes mange kristne for å synge første påskedag?|⛪ i kirken|🏊 i svømmehallen / 🏥 på sykehuset|Mange går i kirken og synger glade sanger.
12|🏔️|Hva gjør mange familier i Norge i påsken?|⛷️ Går på ski i fjellet|🎃 Skjærer ut gresskar / 🎄 Pynter juletre|Mange har fri i påsken. Noen drar til fjells. Andre er hjemme.
23|🌿|Hva heter søndagen da Jesus red inn i byen?|palmesøndag|første søndag i advent / bursdagen til Jesus|Bibelen forteller at folk viftet med palmegreiner. Dagen heter **palmesøndag**.
23|¤paske:skjaer|Hvilken dag tenker kristne på det siste måltidet?|skjærtorsdag|palmesøndag / julaften|Bibelen forteller at Jesus spiste sammen med vennene sine. Det husker kristne på **skjærtorsdag**.
23|✝️|Hvilken dag tenker kristne på at Jesus døde?|langfredag|julaften / palmesøndag|**Langfredag** er en stille og trist dag for mange kristne.
23|¤paske:dag|Hva tror kristne skjedde første påskedag?|At Jesus ble levende igjen|At Jesus ble født i stallen / At Jesus red inn i byen|Kristne tror at Jesus sto opp fra de døde. Derfor er dagen en gledesdag.
23|¤paske:lang|Hvordan er langfredag for mange kristne?|🤫 stille og trist|🎉 vill og full av latter / 🎂 en bursdagsfest|Da tenker de på at Jesus døde.
23|🥚|Hva kan egget minne oss om i påsken?|🌱 nytt liv|❄️ kald snø / 🌙 mørk natt|Inni egget kan det vokse en kylling. Derfor minner egget om **nytt liv**.
23|📖|Hvor står fortellingen om den første påsken?|📖 i Bibelen|📒 i kokeboka / 🗺️ i et kart|Bibelen forteller om det som skjedde med Jesus i påsken.
23|🦶|Hva gjorde Jesus for vennene den siste kvelden?|Han vasket føttene deres.|Han sydde nye klær til dem. / Han ga dem hver sin hest.|Bibelen forteller at Jesus vasket føttene til vennene. Han ville vise at vi skal hjelpe hverandre.
23|🏙️|Hva heter byen Jesus red inn i?|🏘️ Jerusalem|🗼 Tokyo / 🏔️ Lillehammer|Byen heter **Jerusalem**. Den er viktig for jøder, kristne og muslimer.
23|🐣|Hva er **ikke** med i påskefortellingen i Bibelen?|🐰 påskeharen|🌿 palmegreinene / 🍞 brødet|Påskeharen er en morsom skikk. Den står ikke i Bibelen.
23|🧀|Hvor lenge har skolen fri i påsken?|Mange dager|Bare en halv time / Et helt år|Påsken varer i mange dager. Derfor er det skoleferie.
34|¤paske:dag|Hva fant kvinnene da de kom til graven?|At den var tom|At den var full av gull / At den var borte i sjøen|Bibelen forteller at steinen var rullet bort, og at graven var tom.
34|¤paske:lang|Vennene til Jesus så at han døde. Hva følte de?|@lei|@glad / @over|Bibelen forteller at vennene sørget. De var glade i Jesus.
34|¤paske:dag|Vennene fikk høre: «Jesus lever!» Hva følte de til slutt?|@glad|@lei / @sint|Bibelen forteller at det først var vanskelig å tro. Så ble de veldig glade.
34|🐤|Hvorfor passer kyllinger og blomster så godt i påsken?|De viser at noe nytt lever.|De er lette å pakke i sekken. / De hører til midt på vinteren.|Om våren kommer det nytt liv overalt.
34|✝️|Hvilket tegn minner kristne om Jesus?|✝️ et kors|⭕ en rund ring / 🔺 en trekant|**Korset** er det viktigste tegnet for mange kristne.
34|🍞|I kirken får mange et lite brød og litt vin. Hva minner det om?|Det siste måltidet til Jesus|Frokosten på skolen / Maten på bondegården|Det kalles **nattverd**. Det minner om skjærtorsdag.
34|🧒🏽|Yusuf feirer ikke påske. Hva er fint å si til ham før ferien?|«Kos deg i ferien!»|«Du får ikke ha fri, du.» / «Du må male egg!»|Alle på skolen har fri. Vi kan ønske hverandre en fin ferie.
34|¤paske:palme|Folk ropte og viftet da Jesus kom. Hvordan var de?|glade og spente|trøtte og sure / redde og stille|Bibelen forteller at de tok imot Jesus som en konge.
45|🌿|Hvilke to dager i påsken er **gledesdager** for kristne?|palmesøndag og første påskedag|langfredag og palmesøndag / langfredag og første påskedag|Palmesøndag handler om at folk jublet for Jesus. Første påskedag handler om at kristne tror han ble levende igjen. Langfredag er trist.
45|🦶|Å vaske føtter var en jobb for tjenere. Hva tenker mange kristne at Jesus ville vise?|At alle kan hjelpe hverandre|At føtter alltid lukter vondt / At vennene måtte skynde seg|De tenker: Også den som er viktig, skal hjelpe andre.
45|✝️|Hvorfor kaller kristne det **god** nyhet at graven var tom?|De tror at Jesus lever.|De trengte ikke å rydde. / De fant en skatt i den.|Kristne tror at Jesus sto opp fra de døde. Det gir dem håp.
45|🗓️|Jul er samme dato hvert år. Hva med påsken?|Den flytter seg litt fra år til år.|Den er alltid på samme dato. / Den er bare hvert fjerde år.|Datoen for påsken følger månen. Men det er alltid om våren.
45|🌍|I noen land bærer folk blomster gjennom gatene i påsken. Hva er det?|En påskeskikk|En vanlig skoledag / En regel fra politiet|Folk feirer på mange måter rundt i verden.
45|🐰|Mia sier: «Påskeharen var med og fant den tomme graven.» Hva er riktig?|Haren er en skikk. Kvinner fant graven.|Haren står i Bibelen. Mia har rett. / Haren og kyllingen fant graven sammen.|Bibelen forteller at det var kvinner som kom først til graven.
45|🕯️|Mange kirker er mørke og stille på langfredag. Hva forandrer seg første påskedag?|Lys, blomster og glade sanger kommer inn.|Kirken blir enda mørkere enn før. / Kirken stenges til neste år.|Kristne går fra sorg til glede.
12|¤esel|Hvilket dyr er med i fortellingen om palmesøndag?|¤esel et esel|🐧 en pingvin / 🐘 en elefant|Bibelen forteller at Jesus red inn i byen på et esel.
12|¤paske:lang|Hva føler mange kristne på langfredag?|@lei|@glad / @trott|Da tenker de på at Jesus døde.
12|🍊|Hva har mange med seg på tur i påsken?|🍊 appelsin og sjokolade|🎄 et lite juletre / 🎃 et gresskar|Tur, appelsin og sjokolade er en vanlig påskeskikk i Norge.
12|🌱|Hva skjer med trær og blomster når det er vår?|🌱 De begynner å vokse|🍂 De mister bladene / ❄️ De fryser til is|Våren er tiden for nytt liv. Derfor passer påsken så godt om våren.
12|🔎|Hva gjør mange barn med påskeeggene?|🔎 Leter etter dem|🚿 Vasker seg med dem / 🥾 Går på dem|Noen gjemmer påskeegg, så barna kan lete.
5|¤paske:palme|En konge kom ofte på en stor hest. Hva kan eselet vise om Jesus?|At han kom i fred|At han hadde dårlig tid / At han var redd for hester|Eselet var et vanlig dyr. Mange kristne tenker at Jesus kom som en vennlig konge.
5|🍞|Tre av disse har med **skjærtorsdag** å gjøre. Hva passer **ikke**?|palmegreinene|brødet / vinen / det siste måltidet|Palmegreinene hører til palmesøndag.
5|🌅|Hvilken dag passer til ordet **håp**?|første påskedag|langfredag / skjærtorsdag|Kristne tror at Jesus ble levende igjen. Det gir dem håp.
5|🥚|Hvorfor kan et egg ligne på graven i påskefortellingen?|Noe levende kommer ut.|Begge er laget av stein. / Begge er lette å bære.|Kyllingen bryter ut av skallet. Mange tenker på den tomme graven da.
5|🧒🏻|Ida sier: «Påske er bare godteri.» Hva kan en kristen venn svare?|«For oss handler den om Jesus.»|«Nei, den handler om nissen.» / «Ja, og derfor heter det langfredag.»|Samme fest kan bety ulike ting for folk.
5|🦶|Hva ligner mest på det Jesus gjorde da han vasket føttene til vennene?|Å hjelpe en liten med støvlene|Å løpe fra oppvasken / Å be andre om å rydde for seg|Bibelen forteller at Jesus gjorde noe for de andre, selv om han var lederen.
5|✡️|Jesus var jøde. Hvilken fest feiret han sammen med vennene sine i Jerusalem?|den jødiske påsken|den norske jula / fargefesten holi|Den jødiske påsken heter **pesach**. Den er eldre enn den kristne påsken.`);
tips(PAS, [[/langfredag|døde/i, "Tenk på hva som gjorde vennene til Jesus triste."], [/egg|kylling|blomst|farge/, "Hva ser du mye av om våren?"]]);
const PASDAG = [["¤paske:palme", "palmesøndag", "Jesus red inn i byen", "🌿"], ["¤paske:skjaer", "skjærtorsdag", "Jesus spiste med vennene sine", "🍞"], ["¤paske:lang", "langfredag", "Jesus døde på korset", "✝️"], ["¤paske:dag", "første påskedag", "Graven var tom", "🌅"]];
const PASLOS = ["Et esel og palmegreiner hører til **palmesøndag**. Bibelen forteller at Jesus red inn i byen.", "Brødet og vinen på bordet hører til **skjærtorsdag**. Bibelen forteller at Jesus spiste med vennene sine.", "Korsene på høyden viser **langfredag**. Bibelen forteller at Jesus døde.", "Steinen er rullet bort, og graven er tom. Det forteller Bibelen om **første påskedag**."];
const PASBIB = ["🌴 Jesus rir på et esel", "🌿 folk vifter med palmegreiner", "🍞 Jesus deler brød", "✝️ korset", "🪨 steinen foran graven", "🦶 Jesus vasker føtter"], PASSKIKK = ["🐰 påskeharen", "🍬 godteri i egget", "🐤 gule kyllinger", "⛷️ skitur", "🍊 appelsin i sola", "🎨 malte egg", "🔎 å lete etter egg"];
const PASEG = [["🐤", "kyllingen"], ["🌼", "påskeliljen"], ["🥚", "det malte egget"], ["🌿", "palmegreina"]];
ferdighet({
  id: "kr1-paske", fag: "krle", trinn: 1, kap: "Kristne høytider og kirken", navn: "Påske", ikon: "🐣", om: "Hør om dagene i påsken, og hvorfor egg og kyllinger hører til.",
  forklar: () => [
    { t: "**Påsken** kommer om våren. For kristne er det den største festen. Da tenker de på **Jesus**.", f: bilder("🌷 ⛪ 🐣", 56, true) },
    { t: "**Palmesøndag**: Bibelen forteller at Jesus red inn i byen Jerusalem på et esel. Folk jublet og viftet med palmegreiner.", f: BI("paske:palme", 300) },
    { t: "**Skjærtorsdag**: Bibelen forteller at Jesus vasket føttene til vennene sine. De spiste sammen, og han delte brød og vin.", f: BI("paske:skjaer", 300) },
    { t: "**Langfredag**: Bibelen forteller at Jesus døde på et kors. Vennene hans var veldig lei seg. Dagen er stille og trist for mange kristne.", f: BI("paske:lang", 300) },
    { t: "**Første påskedag**: Bibelen forteller at graven var tom. Kristne tror at Jesus ble levende igjen. Det er en gledesdag!", f: BI("paske:dag", 300) },
    { t: "**Trykk** på bildene, og hør om hver dag en gang til.", f: F.bilde("paske", { utforsk: { palme: ["palmesøndag", "Jesus red på et esel, og folk jublet."], skjaer: ["skjærtorsdag", "Jesus spiste sammen med vennene sine."], lang: ["langfredag", "Jesus døde på korset. Det er en trist dag."], dag: ["første påskedag", "Graven var tom. Det er en gledesdag."] } }) },
    { t: "Egg, kyllinger og blomster minner om **nytt liv**. Derfor pynter mange med dem i påsken.", f: kort([["🥚", "egg"], "→", ["🐤", ["liv", "gronn"]]]) },
    { t: "Noen går i kirken i påsken. Noen går på ski. Noen feirer ikke påske, men har fri.", f: snakk([["👧🏽", "Vi synger i kirken."], ["👦🏻", "Vi maler egg hjemme."], ["🧒🏾", "Vi besøker tante i ferien."]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på fortellingen om Jesus i påsken.", i = r.hel(0, 3), P = PASDAG[i], andre = r.trekk(PASDAG.filter(x => x !== P), 2);
    if (n <= 2 && t < .28) { const F1 = BI(P[0].slice(1), 280);
      if (r.sjanse(.5)) return V(r, "Hva handler bildet om?", `${P[3]} ${P[2]}`, andre.map(x => `${x[3]} ${x[2]}`), { t: PASLOS[i], f: F1 }, "Se nøye. Hvilke ting ser du? Hvor er det?", { fig: F1 });
      return V(r, `**${P[2]}.** Hvilket bilde viser det?`, P[0], andre.map(x => x[0]), { t: PASLOS[i], f: F1 }, "Se etter eselet, bordet, korset eller den tomme graven."); }
    if (n === 2 && t < .42) { const a = r.trekk([0, 1, 2, 3], 3); return PA("Hvilken dag er det på bildet? Finn par.", a.map(k => [PASDAG[k][0], PASDAG[k][1]]), { t: a.map(k => PASLOS[k]).join(" "), f: BI(PASDAG[a[0]][0].slice(1), 240) }, "Palmesøndag har palmer. Langfredag er den triste dagen."); }
    if (n === 3 && t < .2) return V(r, `Hvilket bilde viser **${P[1]}**?`, P[0], andre.map(x => x[0]), { t: PASLOS[i], f: BI(P[0].slice(1), 280) }, "Tenk: Hva skjedde den dagen?");
    if (n >= 3 && t < (n === 3 ? .36 : .22)) { const a = n === 3 ? r.trekk([0, 1, 2, 3], 3).sort() : [0, 1, 2, 3], navn = r.sjanse(.5); return RE(navn ? "Hvilken dag i påsken kommer først? Sett i rekkefølge." : "Hva skjedde først i påsken? Sett i rekkefølge.", a.map(k => navn ? `${PASDAG[k][3]} ${PASDAG[k][1]}` : `${PASDAG[k][0]} ${PASDAG[k][2]}`), { t: `Rekkefølgen i Bibelen er ${og(a.map(k => PASDAG[k][1]))}.`, f: rad(a.map(k => [PASDAG[k][0].slice(1), PASDAG[k][1]]), { kol: 2, anim: false }) }, "Først kom Jesus til byen. Til slutt var graven tom."); }
    if (n === 4 && t < .36) { const l = r.trekk([["🌿 palmesøndag", "folk jubler og vifter"], ["🍞 skjærtorsdag", "et måltid med venner"], ["✝️ langfredag", "en trist og stille dag"], ["🌅 første påskedag", "graven er tom"]], 3); return PA("Hva hører til dagen? Finn par.", l, { t: l.map(x => `${stor1(ren(x[0]))}: ${x[1]}.`).join(" "), f: BI("*paske", 260) }, "Se for deg bildene fra fortellingen."); }
    if (t < [.28, .56, .56, .5, .36][n - 1]) return TO(r, "Hva står i Bibelen, og hva er en påskeskikk?", ["📖 Bibelen", "🐣 Skikk"], PASBIB, PASSKIKK, r.hel(4, n < 3 ? 4 : 6), (a, b) => ({ t: `${stor1(ren(a[0]))}: Det er med i fortellingen i **Bibelen**. ${stor1(ren(b[0]))}: Det er en **skikk** som mange har.`, f: BI("*paske", 240) }), "Handler det om Jesus og vennene hans, eller om det mange gjør i ferien?");
    return SP(PAS, n, r, hint);
  }
});

const KIR = liste(`
12|⛪|Hvem har kirken som sitt hus?|✝️ kristne|🚒 brannfolk / 🏫 bare lærere|Kirken er **gudshuset** til kristne. Alle er velkomne inn.
12|¤kirke.taarn|Hva ringer oppe i tårnet?|¤kirke.klokke klokkene|⏰ vekkerklokka / 📞 telefonen|**Kirkeklokkene** ringer når folk skal samles.
12|⛪|Hva kan du se på toppen av mange kirker?|¤kirke.kors et kors|⚽ en ball / 🌵 en kaktus|**Korset** minner kristne om Jesus.
12|¤kirke.orgel|Hva gjør vi med orgelet?|🎵 Spiller musikk|🍳 Steker egg / 🚿 Dusjer|Et **orgel** er et stort instrument med mange piper.
12|¤kirke.font|Hva er det i døpefonten?|💧 vann|🥛 melk / 🏖️ sand|Barnet får litt **vann** på hodet når det blir døpt.
12|⛪|Hvor sitter folk i kirken?|¤kirke.benker på benkene|¤kirke.stol i prekestolen / ¤kirke.font i døpefonten|De lange benkene står på rekke, så alle kan se fram.
12|👰🏽|Hva kalles festen når to gifter seg?|💍 bryllup|🎂 bursdag / 🎃 halloween|Mange gifter seg i kirken. Det kalles **bryllup**.
12|👶|Hva skjer med barnet i en dåp?|💧 Det får vann på hodet|🎈 Det får en ballong / 🍕 Det får pizza|I **dåpen** får barnet vann på hodet, og navnet blir sagt høyt.
12|⛪|Hvem leder gudstjenesten i kirken?|¤dap.prest presten|🚓 politiet / 🧑‍🍳 kokken|**Presten** leder gudstjenesten og snakker til folk.
12|🎵|Hva gjør folk sammen i kirken?|🎶 Synger|🏊 Svømmer / 🎳 Bowler|I kirken synger folk salmer, ber og hører fra Bibelen.
12|📖|Hvilken bok leser presten fra?|📖 Bibelen|📕 en kokebok / 📘 en telefonbok|**Bibelen** er den hellige boka til kristne.
12|🤫|Presten ber en stille bønn. Hva passer å gjøre?|🤫 Være stille|📢 Rope høyt / 🏃 Løpe mellom benkene|Når noen ber, er vi stille. Det gjør vi også når vi bare er på besøk.
23|¤kirke.font|Hva heter dette?|en døpefont|et orgel / en prekestol|**Døpefonten** er skåla der barn blir døpt.
23|¤kirke.orgel|Hva heter dette?|et orgel|et alter / en døpefont|**Orgelet** har mange lange piper. Det gir stor lyd.
23|¤kirke.stol|Hva heter dette?|en prekestol|en døpefont / et kirketårn|I **prekestolen** står presten når hun eller han skal snakke til alle.
23|¤kirke.alter|Hva heter bordet foran i kirken?|et alter|et kjøkkenbord / en skolepult|**Alteret** er bordet foran i kirken. Der står det lys og blomster.
23|🎵|Hva heter sangene i kirken?|salmer|oppskrifter / eventyr|En **salme** er en sang om Gud.
23|¤kirke.klokke|Hvorfor ringer kirkeklokkene søndag formiddag?|Gudstjenesten begynner snart.|Middagen er brent. / Skolen er ferdig.|En **gudstjeneste** er når folk samles i kirken for å synge, be og lytte.
23|¤kirke.vindu|Lyset skinner i farger på gulvet. Hvor kommer fargene fra?|Vinduer av farget glass|Maling i taket / Lommelykter under benkene|Mange kirker har vinduer av **farget glass**. Noen viser bilder fra Bibelen.
23|🪦|Hva er det ofte rundt en kirke?|🪦 graver med blomster|🎢 en berg- og dalbane / 🏖️ en strand|På **kirkegården** er de døde gravlagt. Der går vi rolig.
23|¤*stavkirke|Hva er en gammel kirke av tre med drager på taket?|en stavkirke|et drageslott / en låve|**Stavkirkene** ble bygd av tre for mange hundre år siden.
23|¤dap.vann|Hva gjør de på bildet?|💧 Døper et barn|🛁 Bader et barn / 🍼 Gir et barn mat|Presten har vann i døpefonten. Barnet blir **døpt**.
34|¤stav.drage|Mange stavkirker har dragehoder på taket. Hva tenkte folk kanskje før?|At de skremte bort det onde|At de sprutet vann på fuglene / At de kunne synge om natta|Kanskje skulle de skumle hodene holde det vonde borte. Ingen vet det helt sikkert.
34|🧒🏾|Zara er muslim. Klassen hennes besøker kirken. Hva kan hun gjøre?|Se seg rundt og spørre|Gjemme seg ute hele tiden / Klatre opp på alteret|Alle kan være med og se. Ingen må be hvis de ikke vil.
34|¤dap.vann|Hva er en **fadder**?|En voksen som lover å følge med på barnet|En som ringer med klokkene hver dag / En mann som bygger kirker|Faddere er med i dåpen. Der lover de å hjelpe barnet.
34|¤dap.vann|Hva slags klær har mange babyer på seg i dåpen?|En lang, hvit kjole|En gul regnjakke / En blå badedrakt|Dåpskjolen er ofte lang og hvit. Noen kjoler er veldig gamle.
34|🪦|Folk går stille og legger blomster på en grav. Hvorfor?|De tenker på en de er glad i.|De leter etter noe de har mistet. / De skal plante grønnsaker.|En grav er et sted for å minnes noen.
34|¤dap.lys|I mange kirker får barnet et lys når det blir døpt. Hva minner lyset om?|Jesus|Bursdagskaken / Brannbilen|Mange kristne kaller Jesus «verdens lys».
34|⛪|Hva er likt i nesten alle kirker?|Det er et kors der.|Taket er rødt. / Det er dyr i dem.|Kirker kan være store, små, runde og høye. Korset finner du nesten alltid.
45|⛪|En kirke er rund og av glass. En annen er liten og av tre. Hva har de til felles?|Folk ber og synger der.|Begge ble bygd på samme tid. / De har akkurat like mange vinduer.|Det er ikke formen som gjør et hus til en kirke. Det er det folk bruker det til.
45|🕯️|Noen tenner et lys i kirken uten å si noe. Hva tenker de kanskje på?|En de savner|Hva klokka er / Hvor bilen står|Mange tenner et lys når de tenker på en de er glad i.
45|👰🏽|Hvilke dager i livet feirer mange familier i kirken?|dåp, konfirmasjon og bryllup|bursdag, skolestart og ferie / 17. mai, halloween og jul|Kirken er med på store dager i livet for mange.
45|🧒🏻|Jonas tror ikke på Gud. Kan han likevel være med i et bryllup i kirken?|Ja, alle kan være gjester.|Nei, da må han stå ute. / Nei, han er for liten.|Gjester trenger ikke å tro det samme.
45|🤫|Ella hvisker i kirken og går rolig, selv om hun ikke er kristen. Hva viser hun?|respekt|at hun er redd / at hun er trøtt|**Respekt** er å ta hensyn til det som er viktig for andre.
45|¤stav.drage|Hvorfor passer vi så godt på stavkirkene?|Det er få igjen av dem.|De er helt nye og blanke. / De er laget av dyrt gull.|Det er bare **28** stavkirker igjen i Norge.
45|¤kirke.stol|Hvorfor er prekestolen høyere enn benkene?|Da kan alle se og høre presten.|Da slipper presten å gå så langt. / Da blir gulvet lettere å vaske.|Før fantes det ikke høyttalere. Da var det lurt å stå høyt.
12|🕯️|Hva står ofte på alteret?|🕯️ lys|🍔 en burger / 🎮 et spill|På **alteret** står det lys og blomster.
12|¤kirke.port|Hvordan kommer vi inn i kirken?|🚪 gjennom døra|🪜 opp pipa / 🪟 ut av vinduet|Døra er åpen når det er gudstjeneste.
12|👶|Hvem er festen for i en dåp?|👶 barnet|🐶 hunden / 🧑‍🍳 kokken|Barnet får navnet sitt sagt høyt, og alle ønsker det velkommen.
12|🎄|Når er det ofte helt fullt i kirken?|🎄 på julaften|🌙 midt på natta / 🏖️ på en stranddag|Mange går i kirken på julaften.
5|🎵|Hva er fint med de høye rommene i mange kirker?|Sang og musikk klinger fint.|Det er plass til fly der inne. / Det blir varmere på gulvet.|Et høyt rom får sangen til å fylle hele kirken.
5|¤kirke.alterbilde|Før kunne ikke alle lese. Hvordan fikk de vite hva Bibelen forteller?|Fra bilder på vegger og vinduer|Fra filmer på en skjerm / Fra lapper i postkassen|Bildene i kirken fortalte historier til alle.
5|⛪|Hvilken setning stemmer?|Kirken er for alle som vil komme.|Bare voksne får gå i kirken. / Kirken er bare åpen i påsken.|Du kan besøke en kirke uansett hva du tror på.
5|👶|Noen blir ikke døpt som baby, men når de er store. Hvorfor?|De vil bestemme det selv.|De er redde for å bli våte. / De har glemt hva de heter.|I noen kirker døper de bare dem som er store nok til å velge.
5|🪦|To barn løper og roper på kirkegården. Hva kan du si?|«Vi går rolig her.»|«Løp fortere!» / «Her er det ingen.»|Noen på kirkegården kan være lei seg og vil ha det stille.
5|💒|Kirken i byen er ny. Den har et ganske rart tak. Hvordan kan du **vite** at det er en kirke?|Se etter korset|Se på fargen på døra / Telle trinnene i trappa|**Korset** er tegnet til kristne.
5|🥖|Hva heter det når folk får brød og vin foran alteret?|nattverd|kveldsmat / matpause|**Nattverd** minner om det siste måltidet Jesus hadde med vennene sine.`);
tips(KIR, [[/Hva heter/, "Se på formen. Hva brukes tingen til?"], [/gjest|Zara|Jonas|Ella|besøk/, "Hvordan vil du at gjester skal ha det hos deg?"]]);
const KIRDEL = [["alter", "alteret", "Alteret er bordet foran i kirken.", "bordet foran, med lys på"], ["dopefont", "døpefonten", "Døpefonten er skåla med vann. Der blir barn døpt.", "stedet der barn blir døpt"], ["prekestol", "prekestolen", "Prekestolen er høy. Der står presten og snakker.", "stedet der presten står høyt og snakker"], ["orgel", "orgelet", "Orgelet har mange piper. Det lager musikk.", "det store instrumentet med piper"], ["benker", "en benk", "Folk sitter på benkene.", "stedet der folk sitter"], ["vindu", "et vindu med farget glass", "Vinduene har glass i mange farger.", "det som slipper inn lys i mange farger"]];
const KIRUTE = [["taarn", "kirketårnet", "Tårnet er den høye delen.", "den høyeste delen av kirken"], ["kors", "korset", "Korset står helt øverst.", "tegnet til kristne"], ["klokker", "kirkeklokka", "Klokka henger i tårnet.", "det som ringer når folk skal samles"], ["port", "døra", "Døra er nederst i tårnet.", "stedet der folk går inn"], ["grav", "en grav", "Gravene ligger ute på kirkegården.", "stedet der folk minnes en som er død"]];
const KIRTING = [["¤kirke.orgel", "lager musikk", "orgelet"], ["¤kirke.font", "vann til dåp", "døpefonten"], ["¤kirke.klokke", "ringer høyt", "klokka"], ["¤kirke.benker", "her sitter folk", "benkene"], ["¤kirke.stol", "her snakker presten", "prekestolen"], ["¤kirke.alter", "et bord med lys", "alteret"]];
const INNE = ["alteret", "orgelet", "benkene", "døpefonten", "prekestolen"], UTE = ["🪦 gravene", "🔔 klokka i tårnet", "✝️ korset på taket", "🌳 trærne på kirkegården", "🐉 dragehodene på taket"];
const PASSER = ["🤫 Snakke lavt", "🎶 Synge med på salmen", "😊 Hilse på presten", "🕯️ Tenne et lys sammen med en voksen", "👀 Se på de fine vinduene", "🙋 Spørre om noe etterpå"], IKKEP = ["🏃 Løpe om kapp", "📢 Rope og hyle", "🧗 Klatre på alteret", "⚽ Sparke ball", "🍿 Kaste popkorn"];
ferdighet({
  id: "kr1-kirken", fag: "krle", trinn: 1, kap: "Kristne høytider og kirken", navn: "Kirken", ikon: "⛪", om: "Bli med inn i kirken. Finn alteret, orgelet og døpefonten.",
  forklar: () => [
    { t: "Dette er en **kirke**. Den er et hus der kristne møtes for å be, synge og lytte.", f: BI("*kirkeute", 320) },
    { t: "Se på **tårnet**. Der henger klokkene som ringer. Øverst står et **kors**.", f: rad([["kirke.taarn", "tårnet"], ["kirke.klokke", "klokka"], ["kirke.kors", "korset"]]) },
    { t: "Kom inn! Foran står **alteret**. Det er et bord med lys og et kors.", f: BI("*kirke", 340, { lys: ["alter"], navn: ["alter"] }) },
    { t: "**Orgelet** lager musikk. I **døpefonten** er det vann. I **prekestolen** står presten og snakker.", f: rad([["kirke.orgel", "orgelet"], ["kirke.font", "døpefonten"], ["kirke.stol", "prekestolen"]]) },
    { t: "Nå kan du gå rundt i kirken selv. **Trykk** på det du vil vite mer om.", f: F.bilde("kirke", { utforsk: { alter: ["alteret", "Et bord med lys. Her ber presten."], alterbilde: ["alterbildet", "Det viser noe Bibelen forteller om."], altering: ["alterringen", "Her får folk brød og vin."], dopefont: ["døpefonten", "Her er vannet til dåpen."], prekestol: ["prekestolen", "Her står presten og snakker til alle."], orgel: ["orgelet", "Luft blåser i pipene. Da blir det musikk."], benker: ["benkene", "Her sitter folk."], midtgang: ["midtgangen", "Her går brudeparet når det er bryllup."], vindu: ["vinduene", "Glasset har mange farger."] } }) },
    { t: "I en **dåp** får barnet vann på hodet. Navnet blir sagt høyt, og alle ønsker barnet velkommen.", f: BI("*dap", 320) },
    { t: "Noen kirker er veldig gamle. **Stavkirkene** er bygd av tre. De har drager på taket.", f: BI("*stavkirke", 300) },
    { t: "Alle kan besøke en kirke. Vi går rolig og snakker lavt. Da viser vi **respekt**.", f: snakk([["👦🏻", "Må jeg be når jeg er her?"], ["👩🏽", "Nei. Du kan bare se og lytte."]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på hva folk gjør i kirken.";
    if (n <= 3 && t < [.42, .36, .3][n - 1]) { const ute = r.sjanse(n === 2 ? .35 : .4), x = r.av(ute ? KIRUTE : KIRDEL); return TR(ute ? "kirkeute" : "kirke", x[0], n === 1 || n === 2 && r.sjanse(.4) ? `Trykk på **${x[1]}**.` : `Trykk på ${x[3]}.`, x[2], ute ? "Se på hele kirken, fra bakken og helt opp." : "Se deg rundt i hele rommet.", { o: { demp: false }, uten: x[0] === "taarn" ? ["spir", "klokker", "port"] : x[0] === "kors" ? ["grav", "spir"] : undefined }); }
    if (n === 1 && t < .55) { const [x, y, z] = r.trekk(KIRTING, 3); return V(r, `Hvilket bilde viser **${x[2]}**?`, x[0], [y[0], z[0]], { t: `Her er **${x[2]}**: ${x[1]}.`, f: BI(x[0].slice(1), 220) }, "Hva brukes tingen til?"); }
    if (n >= 2 && n <= 3 && t < .5) { const l = r.trekk(KIRTING, n + 1); return PA("Hva brukes det til? Finn par.", l.map(x => [x[0], x[1]]), { t: l.map(x => `${stor1(x[2])}: ${x[1]}.`).join(" "), f: rad(l.map(x => [x[0].slice(1), x[2]]), { anim: false, kol: 2 }) }, "Begynn med den du er sikrest på."); }
    if (n === 4 && t < .2) return TO(r, "Er det inne i kirken eller ute?", ["⛪ Inne", "🌳 Ute"], INNE, UTE, r.hel(5, 6), (a, b) => ({ t: `${stor1(ren(a[0]))} er **inne** i kirken. ${stor1(ren(b[0]))} er **ute**.`, f: BI("*kirke", 240) }), "Se for deg at du går inn gjennom døra.");
    if (n === 4 && t < .36) { const l = r.trekk([["💧 dåp", "et barn får vann på hodet"], ["💍 bryllup", "to gifter seg"], ["🪦 begravelse", "vi tar farvel med en som er død"], ["🎶 gudstjeneste", "folk synger og ber sammen"]], 3); return PA("Hva skjer i kirken? Finn par.", l, { t: l.map(x => `${stor1(ren(x[0]))}: ${x[1]}.`).join(" "), f: BI("*kirkeute", 220) }, "Har du vært med på noe av dette?"); }
    if (n >= 2 && t < [0, .66, .66, .5, .3][n - 1]) return TO(r, "Hva passer når vi er på besøk i kirken?", ["👍 Passer", "✋ Passer ikke"], PASSER, IKKEP, r.hel(4, n < 4 ? 5 : 6), (a, b) => ({ t: `«${ren(a[0])}» **passer** i kirken. «${ren(b[0])}» **passer ikke**, for det forstyrrer eller kan ødelegge noe.`, f: BI("*kirke", 240) }), "Tenk på dem som sitter og ber eller lytter.");
    if (n >= 4 && t < (n === 4 ? .66 : .46)) { const rett = r.bland(KIRDEL).slice(0, 3), feil = r.trekk(["en minaret", "en sportsbane", "et svømmebasseng", "et trafikklys", "en kasse i en butikk", "en skolepult", "en brannstang"], n === 4 ? 2 : 3); return FL(r, "Hva finner vi inne i en kirke? Velg alle som passer.", rett.map(x => ({ alter: "et alter", dopefont: "en døpefont", prekestol: "en prekestol", orgel: "et orgel", benker: "benker", vindu: "farget glass" })[x[0]]), feil, { t: `${stor1(og(rett.map(x => x[1])))} hører til i kirken. ${rett[0][2]}`, f: BI("*kirke", 260, { lys: rett.map(x => x[0]) }) }, "Tenk på turen inne i kirken."); }
    return SP(KIR, n, r, hint);
  }
});

/* ============================================================
   VI FEIRER OG HØRER SAMMEN
   ============================================================ */
// Høytidene: [id på tegningen, navn, hvem feirer, kort om, ting: [bilde, tekst]]
const HTI = {
  id: ["*id", "id", "muslimer", "Muslimer feirer **id** når ramadan er over.", ["¤id.gave gaver til barna", "¤id.kaker søte kaker", "¤id.mat god mat", "👗 nye finklær"]],
  hanukka: ["*hanukka", "hanukka", "jøder", "Jøder feirer **hanukka** i åtte kvelder, med et nytt lys hver kveld.", ["¤han.snurre en snurrebass", "¤han.boller boller stekt i olje", "¤han.stake en stake med mange lys"]],
  diwali: ["*diwali", "diwali", "hinduer", "Hinduer feirer **diwali**, lysfesten om høsten.", ["¤div.lamper små oljelamper", "¤div.moenster et mønster på bakken", "¤div.fyr fyrverkeri"]],
  vesak: ["*vesak", "vesak", "buddhister", "Buddhister feirer **vesak** om våren. De husker at Buddha ble født.", ["¤ves.lykter lykter av papir", "¤ves.vann vann over den lille Buddha", "¤ves.maane fullmånen"]],
  jul: ["lys4", "jul", "kristne", "Kristne feirer **jul** og husker at Jesus ble født.", ["¤lys4 fire lys i advent", "🎄 et pyntet grantre", "¤jul.stjerne stjernen over Betlehem"]]
};
const HTK = Object.keys(HTI);
const HTL = liste(`
12|¤*id|Mange muslimer har fastet i en måned. Så er det fest! Hva heter festen?|id|jul / påske|Festen heter **id**. Da spiser mange god mat sammen.|Navnet er veldig kort.
12|¤*hanukka|Hvor mange kvelder varer hanukka?|åtte|en / to|Hanukka varer i **åtte** kvelder. Staken har åtte lys, og ett til som tenner de andre.|Tell lysene på begge sider av det i midten.
12|¤*diwali|Hva er det mye av når hinduer feirer diwali?|🪔 lys|❄️ snø / 🍂 tørre blader|**Diwali** er en lysfest. Små lamper lyser overalt.
12|¤*vesak|Hva henger mange opp når det er vesak?|🏮 lykter|🧦 strømper / 🥚 egg|Fargede **lykter** lyser opp i mørket.
12|👗|Hva har mange på seg når det er fest?|👗 de fineste klærne|🩱 badetøy og svømmeføtter / 🧤 bare vottene|Mange pynter seg når de feirer noe.
12|🍽️|Hva gjør mange familier når de feirer en høytid?|🍽️ Spiser god mat sammen|😴 Sover hele dagen / 🚗 Vasker den store bilen sin|Mat og fellesskap hører til i nesten alle høytider.
12|¤id.gave|Hva får mange barn når det er id?|🎁 gaver eller penger|🥕 en gulrot / 📚 mange ekstra lekser|Mange barn får gaver eller litt penger når det er **id**.
12|¤han.snurre|Hva gjør barna med denne i hanukka?|🌀 Snurrer den i en lek|🍽️ Spiser den / 🧼 Vasker seg med den|Det er en snurrebass. Den heter **dreidel**.
12|¤div.moenster|Hva er mønsteret på bakken laget av?|🎨 farget pulver|🧊 is / 🧶 garn|Mange lager vakre mønstre når det er diwali. Det heter **rangoli**.
12|¤ves.vann|Hva heller de over den lille figuren av Buddha?|💧 vann|🥛 melk / 🍯 honning|Mange buddhister heller **vann** forsiktig over figuren. Det viser respekt.
12|🌙|Hva sier mange til hverandre når det er id?|«Id mubarak!»|«God jul!» / «God påske!»|**Id mubarak** betyr omtrent «velsignet id».
12|¤han.boller|Hva spiser mange når det er hanukka?|¤han.boller boller stekt i olje|🍉 bare vannmelon / 🌭 pølser i brød|Maten stekes i olje. Den minner jøder om oljen i en gammel lampe.
23|¤*id|Hvem feirer id?|muslimer|kristne / hinduer|**Muslimer** over hele verden feirer id.
23|¤*hanukka|Hvem feirer hanukka?|jøder|kristne / buddhister|**Jøder** feirer hanukka. Det er ofte i desember.
23|¤*diwali|Hvem feirer diwali?|hinduer|jøder / muslimer|**Hinduer** feirer diwali. Det gjør mange sikher også.
23|¤*vesak|Hvem feirer vesak?|buddhister|kristne / muslimer|**Buddhister** feirer vesak og husker Buddha.
23|¤ram.natt|Når spiser de som faster i ramadan?|🌙 når sola har gått ned|☀️ midt på dagen / 🏫 i alle friminuttene|De som faster, spiser før sola står opp og etter at den har gått ned.
23|¤ram.dadler|Hva spiser mange først når fasten er over for dagen?|dadler|pepperkaker / påskeegg|En **daddel** er en søt frukt. Mange tar dadler og vann først.
23|🧒🏽|Må små barn faste i ramadan?|Nei, de trenger mat.|Ja, alle må det. / Ja, men bare på fredager.|Barn, syke og gamle trenger ikke å faste. Noen barn prøver litt fordi de har lyst.
23|¤*diwali|Hva feirer mange hinduer når det er diwali?|At lyset vinner over mørket|At det snart blir skoleferie / At snøen har kommet|Lampene viser at det gode er sterkere enn det onde.
23|¤holi.folk|Når det er **holi**, er alle fulle av farger. Hva har de gjort?|Kastet farget pulver på hverandre|Malt hele huset uten forkle på / Ramlet i en søledam|**Holi** er fargefesten til hinduer. Den er om våren.
23|💛|Hva er likt når folk feirer jul, id og diwali?|Mange samles og spiser god mat.|Alle kler seg ut som nisser. / Alle må være helt stille.|Høytidene er ulike, men mye er likt.
34|¤*vesak|Mange buddhister gir mat til andre når det er vesak. Hvorfor?|De vil gjøre noe godt.|De har kjøpt feil mat. / De har mistet matlysten.|I vesak prøver mange å være ekstra snille.
34|🌙|Mange muslimer gir penger til dem som har lite, før id. Hva vil de?|At alle skal kunne feire|At butikken skal stenge / At månen skal bli større|Å dele er viktig i **islam**.
34|🧒🏻|Olav vet ikke hva hanukka er. Hva er fint å si til Hanna, som er jøde?|«Vil du fortelle om det?»|«Det er en rar fest.» / «Bare jul er ordentlig.»|Når vi spør på en vennlig måte, lærer vi mer om hverandre.
34|¤*id|Amina kommer på skolen dagen etter id. Hva kan du si?|«Hadde dere en fin fest?»|«Hvorfor var du borte igjen?» / «Den festen er ikke viktig.»|Det er hyggelig å bli spurt om sin egen fest.
34|¤*hanukka|Hvorfor er det ett ekstra lys i hanukkastaken?|Det brukes til å tenne de andre.|Det er til pynt på bursdagen. / Det er i tilfelle strømmen går.|Lyset i midten kalles **tjenerlyset**.
34|🌙|Muslimer følger månen når de regner ut datoen for id. Hva skjer da?|Id kommer på ulike datoer.|Id er alltid på julaften. / Id er bare om natta.|Id flytter seg litt hvert år. Den kan være om vinteren, våren, sommeren og høsten.
34|🏠|Mia og familien tror ikke på noen gud. Hva med høytider?|De kan også ha egne festdager.|De har ikke lov til å feire. / De må sitte hjemme alene.|Alle kan feire det som er viktig for dem, som en navnefest eller en bursdag.
45|🕯️|Jul, hanukka og diwali har noe til felles. Hva er det?|Mange tenner lys.|Alle er om sommeren. / Alle varer i en time.|Lys gir håp når det er mørkt. Det tenker mennesker over hele verden.
45|¤ram.dag|Ali fyller år i ramadan. Pappa faster. Hva kan de gjøre?|Spise kaka etter solnedgang|Glemme hele bursdagen / Spise kaka uten pappa|Da kan alle være med. Vi kan ta hensyn til hverandre.
45|🎂|Klassen skal ha fest. Noen spiser ikke svin, og noen spiser ikke kjøtt. Hva er lurt?|Ha mat som alle kan spise|La dem sitte uten mat / Avlyse hele festen|Når vi spør hva folk spiser, kan alle være med.
45|¤*diwali|Hinduer forteller at folk tente lamper da prins **Rama** kom hjem. Hvorfor gjorde de det?|For å lyse opp veien hans|For å varme opp maten / For å skremme ham bort|Folk var glade for at Rama kom hjem. Det er en av fortellingene om diwali.
45|¤*hanukka|Jøder forteller om en lampe med litt olje. Den brant i åtte dager. Hvordan husker de det?|Med ett nytt lys hver kveld|Med en lang løpetur hver dag / Med å slå av alle lys|Det er grunnen til at hanukka varer i åtte kvelder.
45|🗓️|Skolen henger opp en kalender med høytidene til alle i klassen. Hvorfor er det fint?|Da kan alle bli sett.|Da blir det kortere dager. / Da slipper alle lekser.|Det er godt når andre vet hva som er viktig for deg.
45|🌍|Hvilken setning stemmer?|Folk feirer ulike fester.|Alle i verden feirer jul. / Ingen feirer noe om våren.|Noen høytider kommer om vinteren, noen om våren og noen om høsten.
12|👋|Hva er fint å si til en venn som feirer en høytid?|«Ha en fin fest!»|«Det bryr jeg meg ikke om.» / «Slutt med det der!»|Mange blir glade for en vennlig hilsen.
12|¤id.kaker|Hva slags mat er det ofte på bordet når det er id?|🍯 søte kaker|🥄 bare havregrøt / 🧅 bare rå løk|Mange lager søte kaker når det er id.
12|¤div.stjerne|Hva holder barna i handa?|✨ stjerneskudd|🍭 slikkepinner / 🖍️ blyanter|I diwali tenner mange stjerneskudd og fyrverkeri.
5|🌙|Hvorfor er det ekstra godt å spise når ramadan er over?|De har ventet lenge på det.|Maten er bare gratis da. / Alle kokker er på ferie.|I ramadan har mange voksne fastet hver dag. Da er det stor glede å spise sammen.
5|¤ram.dag|Hva kan de som faster, lære av å være litt sultne?|Hvordan fattige kan ha det|Hvordan man sparer strøm / Hvordan man blir best i idrett|Mange muslimer sier at fasten hjelper dem å tenke på andre.
5|🕎|Linh sier: «Hanukka er jødenes jul.» Hva er riktig?|Det er to helt ulike fester.|Ja, begge feirer at Jesus ble født. / Ja, bare med flere gaver.|Hanukka handler om lampen i templet i Jerusalem. Jul handler om Jesus.
5|¤holi.folk|Når det er holi, leker unge og gamle, fattige og rike sammen. Hva viser det?|Alle er like mye verdt.|Ingen liker å være ren. / De eldste bestemmer.|Med farger i ansiktet ser alle like fargerike ut!
5|¤ves.lykter|Hvilken høytid passer til setningen «Vi prøver å være ekstra gode mot alle som lever»?|vesak|jul / hanukka|Buddhister prøver å ikke skade noe som lever. I vesak tenker de ekstra på det.
5|🏫|Tre barn i klassen feirer noe i dag. De andre vet ikke hva. Hva kan læreren gjøre?|La dem fortelle hvis de vil|Si at de må glemme det / La dem gjette i ti minutter|Ingen må fortelle. Men mange er stolte og vil gjerne vise fram festen sin.`);
tips(HTL, [[/Hvem feirer/, "Hva har du sett på bildene i forklaringen?"], [/si til|kan du si/, "Hva hadde du blitt glad for å høre?"]]);
const HTHUSK = { id: "Se etter månen og gavene.", hanukka: "Se etter staken med de mange lysene.", diwali: "Se etter de små lampene og mønsteret.", vesak: "Se etter lyktene og den lille Buddha.", jul: "Se etter de fire lysene på rad." };
const HTTR = [["id", "gave", "gaven", "Et barn gir en gave til et annet."], ["id", "kaker", "kakene", "De søte kakene står på bordet."], ["id", "lykt", "en lykt", "Lyktene henger oppe i vinduet."], ["id", "mat", "den gode maten", "Maten står midt på bordet."], ["hanukka", "snurre", "snurrebassen", "Snurrebassen heter **dreidel**."], ["hanukka", "tjener", "lyset i midten", "Lyset i midten tenner de andre. Det heter **tjenerlyset**."], ["hanukka", "boller", "maten som er stekt i olje", "Bollene ligger på fatet."], ["diwali", "rangoli", "mønsteret på bakken", "Mønsteret heter **rangoli**."], ["diwali", "diya", "en av de små lampene", "Den lille oljelampen heter **diya**."], ["diwali", "fyr", "fyrverkeriet", "Fyrverkeriet er oppe på himmelen."], ["diwali", "stjerneskudd", "et stjerneskudd", "Barna holder stjerneskudd."], ["vesak", "lykter", "en lykt", "Lyktene henger over hodene på folk."], ["vesak", "maane", "fullmånen", "Vesak feires når månen er full."], ["vesak", "baby", "den lille Buddha", "Figuren står midt i vannet."], ["vesak", "blomster", "blomstene", "Blomstene ligger foran figuren av Buddha."]];
const HTG = { id: "«Id mubarak!»", jul: "«God jul!»", hanukka: "«God hanukka!»", diwali: "«God diwali!»" };
ferdighet({
  id: "kr1-hoytider", fag: "krle", trinn: 1, kap: "Vi feirer og hører sammen", navn: "Fester i mange religioner", ikon: "🪔", om: "Id, hanukka, diwali og vesak: lys, mat og glede over hele verden.",
  forklar: () => [
    { t: "Folk over hele verden feirer **høytider**. En høytid er en viktig fest. Nå skal du få se fire av dem.", f: bilder("🌙 🕎 🪔 🏮", 54, true) },
    { t: "Muslimer feirer **id**. Mange har fastet i en måned. Nå er det gaver, finklær og god mat!", f: BI("*id", 330) },
    { t: "Jøder feirer **hanukka** i åtte kvelder. De tenner ett nytt lys hver kveld.", f: BI("*hanukka", 330) },
    { t: "Hinduer feirer **diwali**. Små lamper lyser overalt, og folk lager fine mønstre.", f: BI("*diwali", 330) },
    { t: "Buddhister feirer **vesak**. De husker at Buddha ble født. De henger opp lykter og heller vann over en liten figur.", f: BI("*vesak", 330) },
    { t: "Prøv selv! **Trykk** på tingene på bordet og i vinduet. Finner du snurrebassen?", f: F.bilde("hanukka", { utforsk: { lys: ["åtte lys", "Ett nytt lys for hver kveld."], tjener: ["tjenerlyset", "Med det tenner de alle de andre."], stake: ["hanukkastaken", "Mange setter den i vinduet, så alle kan se den."], snurre: ["snurrebassen", "Den heter dreidel. Barna leker med den."], boller: ["boller stekt i olje", "De minner jøder om oljen i en gammel lampe."] } }) },
    { t: "Festene er ulike. Men mye er likt: lys, mat og folk som er glade i hverandre.", f: kort([["🕯️", "lys"], ["🍲", "mat"], ["🫂", "sammen"]]) },
    { t: "Vi kan ønske hverandre en fin fest, også når vi feirer ulike ting.", f: snakk([["👦🏼", "Id mubarak, Amina!"], ["👧🏽", "Takk! God jul til deg i desember."]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på bildene i forklaringen.", k = r.av(HTK), H = HTI[k], a2 = r.trekk(HTK.filter(x => x !== k), 2);
    if (n <= 3 && t < [.34, .24, .16][n - 1]) { const x = r.av(HTTR), navn = HTI[x[0]][1]; return TR(x[0], x[1], `Her er det **${navn}**. Trykk på **${x[2]}**.`, x[3], "Se både oppe, nede og på sidene."); }
    if (n === 1 && t < .58) return V(r, `Hvilket bilde viser **${H[1]}**?`, "¤" + H[0], a2.map(x => "¤" + HTI[x][0]), { t: H[3], f: BI(H[0], 260) }, HTHUSK[k]);
    if (n === 2 && t < .46) return V(r, "Hvilken fest er det på bildet?", H[1], a2.map(x => HTI[x][1]), { t: H[3], f: BI(H[0], 260) }, HTHUSK[k].replace("Se etter", "Ser du"), { fig: BI(H[0], 300) });
    if (n >= 2 && n <= 4 && t < [0, .62, .34, .2][n - 1]) { const l = r.trekk(HTK, n === 2 ? 3 : 4), hvem = n > 2; return PA(hvem ? "Hvem feirer hva? Finn par." : "Hvilken fest er det? Finn par.", l.map(x => ["¤" + HTI[x][0], hvem ? HTI[x][2] : HTI[x][1]]), { t: l.map(x => HTI[x][3]).join(" "), f: rad(l.map(x => [HTI[x][0], HTI[x][1]]), { kol: 2, anim: false }) }, "Begynn med den festen du kjenner best."); }
    if (n >= 3 && t < [0, 0, .5, .4, .26][n - 1]) {
      const q = r.hel(1, 8), fig = F.bilde("hanukka", { antall: q, alt: "En hanukkastake", maks: 340 });
      if (n === 5) { if (r.sjanse(.5)) return { type: "tall", sp: "Lyset i midten er tent, og så noen til. Hvor mange lys brenner **til sammen**?", svar: q + 1, fig, hint: "Tell alle flammene, også den i midten.", losning: { t: `${q === 1 ? "Ett lys" : stor1(tallord(q)) + " lys"} og lyset i midten: ${q} + 1 = **${q + 1}**.`, f: fig } }; const m = r.hel(1, 7), f2 = F.bilde("hanukka", { antall: m, alt: "En hanukkastake", maks: 340 }); return { type: "tall", sp: "Hanukka varer i åtte kvelder. Tell lysene på sidene av det i midten. Hvor mange kvelder er det **igjen**?", svar: 8 - m, fig: f2, hint: "Hvor mange lys på sidene er ikke tent?", losning: { t: `${m === 1 ? "Ett lys" : stor1(tallord(m)) + " lys"} er tent på sidene. 8 − ${m} = **${8 - m}**.`, f: f2 } }; }
      return { type: "tall", sp: n === 3 ? "Tell lysene som brenner, men **ikke** det i midten. Hvor mange er det?" : "Hver kveld i hanukka tennes ett nytt lys. Lyset i midten teller vi ikke. Hvilken kveld er det nå?", svar: q, fig, hint: "Hopp over det høye lyset i midten.", losning: { t: `${q === 1 ? "Ett lys" : stor1(tallord(q)) + " lys"} brenner på sidene. Svaret er **${q}**${n > 3 ? ", altså kveld nummer " + tallord(q) : ""}.`, f: fig } };
    }
    if (n >= 3 && t < [0, 0, .66, .58, .46][n - 1]) { const [a, b] = r.trekk(HTK, 2), A = r.trekk(HTI[a][4], n === 3 ? 2 : 3), B = r.trekk(HTI[b][4], n === 3 ? 2 : 3); return SO(r, "Hvilken fest hører tingene til?", [HTI[a][1], HTI[b][1]], r.bland([...A.map(x => [x, 0]), ...B.map(x => [x, 1])]), { t: `${HTI[a][3]} ${HTI[b][3]}`, f: rad([[HTI[a][0], HTI[a][1]], [HTI[b][0], HTI[b][1]]], { anim: false }) }, `${HTHUSK[a]} ${HTHUSK[b]}`.replace(/Se etter/g, "Tenk på")); }
    if (n === 4 && t < .66) { const l = r.trekk(Object.keys(HTG), 3); return PA("Hva sier folk til hverandre på festen? Finn par.", l.map(x => ["¤" + HTI[x][0], HTG[x]]), { t: l.map(x => `${stor1(HTI[x][1])}: ${HTG[x]}`).join(" "), f: BI(HTI[l[0]][0], 220) }, "Hør etter navnet på festen i hilsenen."); }
    return SP(HTL, n, r, hint);
  }
});

const FAL = liste(`
12|¤familier:tohjem|Leo bor litt hos mamma og litt hos pappa. Hva har han?|🏠 to hjem|🏕️ ingen hjem / 🏰 et slott|Noen barn har **to hjem**. Begge er like mye hjemme.
12|¤familier:storfamilie|Hvem er med i familien på bildet?|👵 besteforeldre også|🚒 brannfolk også / 🦁 en løve også|I noen familier bor barn, voksne og **besteforeldre** sammen.
12|👶|Familien til Noor har fått en baby. Hva føler mange da?|@glad|@sint / @redd|Mange blir **glade** når det kommer et nytt barn.
12|¤navn.barn|Hvem er festen for?|👶 det lille barnet|🎩 en tryllekunstner / 🐕 hunden|Alle er samlet for å si velkommen til **barnet**.
12|¤dap.vann|Hva får barnet på hodet i dåpen?|💧 vann|🍯 honning / ❄️ snø|I **dåpen** får barnet litt vann på hodet.
12|🛏️|Mange barn gjør noe rolig før de sover. Hva passer?|📖 Høre en historie|🥁 Spille trommer / 🚴 Sykle ute|En rolig stund om kvelden er godt. Noen leser, noen synger, og noen ber.
12|🍽️|Hva er fint å si når noen har laget mat til deg?|🙏 «Takk for maten!»|🙄 «Er det bare dette?» / 🤐 Ingenting|Mange takker for maten. Noen takker også Gud.
12|¤sab.lys|Hva tenner familien før kvelden kommer?|🕯️ to lys|🎆 fyrverkeri / 🔥 et bål|Mange jødiske familier tenner **to lys** fredag kveld.
12|👵🏽|Besteforeldrene til Ali bor i et annet land. Hvordan kan de snakke sammen?|📱 på video|🐦 med en fugl / 🎈 med en ballong|Vi er i samme familie selv om vi bor langt fra hverandre.
12|¤familier:pappaer|Hvem er de voksne i denne familien?|to pappaer|to mammaer / to lærere|Noen barn har **to pappaer**.
12|¤familier:mammaer|Hvem er de voksne i denne familien?|to mammaer|to pappaer / to naboer|Noen barn har **to mammaer**.
12|💛|Hva trenger alle barn i en familie?|🤗 At noen passer på dem|🏊 At de har et basseng / 🚗 At de har stor bil|Det viktigste er at noen bryr seg om deg.
23|¤navn.barn|Hva heter festen der et barn blir ønsket velkommen uten å bli døpt?|navnefest|sommerfest / skolefest|På en **navnefest** blir navnet lest opp. Mange familier som ikke er religiøse, har det.
23|¤*dap|Hva heter festen i kirken der barnet får vann på hodet?|dåp|navnefest / bryllup|**Dåp** er en kristen skikk.
23|👶|Mange muslimske familier hvisker noe i øret til den nyfødte. Hva er det?|Vakre ord om Gud|En oppskrift på kake / Navnet på en by|Mange hvisker ordene som kaller til bønn. Det er en velkomst.
23|¤*sabbat|Når begynner sabbaten, hviledagen til jøder?|🌆 fredag kveld|☀️ mandag morgen / 🕛 midt på onsdagen|**Sabbaten** begynner når sola går ned på fredag. Da hviler mange jøder sammen med familien.
23|🙏|I noen familier ber de før de spiser. Hva gjør de i en **bønn**?|Snakker til Gud|Bestiller mer mat / Leser i avisen|Når noen **ber**, snakker de med Gud. De kan takke eller be om hjelp.
23|¤familier:alene|Hva kaller vi en familie med én voksen og barn?|en familie|en klasse / et lag|Én voksen og barn er en like ordentlig **familie**.
23|¤*familier|Hvilken familie er best?|Alle er like bra.|Den som er størst. / Den som har hund.|Familier er ulike. Ingen er bedre enn andre.
23|🧕🏽|Mora til Amina bruker skjerf på håret. Hvorfor gjør noen muslimske kvinner det?|Det hører til troen deres.|De har glemt å ta det av. / Det er alltid kaldt.|Skjerfet kalles **hijab**. Noen bruker det, og noen gjør det ikke.
23|🎂|Hva feirer mange familier hvert år, uansett tro?|🎂 bursdag|🎓 at skolen er slutt for alltid / 👑 at de er blitt konger|Bursdag er en fest for den som fyller år.
34|🧒🏾|Maja sier: «Vi ber ikke hjemme hos oss.» Zara sier: «Det gjør vi.» Hva er riktig?|Begge deler er greit.|Bare Zara gjør det riktig. / Bare Maja gjør det riktig.|Folk tror på ulike ting, og det er lov.
34|¤familier:tohjem|Ella feirer jul i det ene hjemmet og nyttår i det andre. Hvordan kan det være?|Fint på hver sin måte|Feil, det går bare an ett sted / Juks, for hun får to fester|Barn med to hjem kan ha gode dager begge steder.
34|👴🏾|Hvem i familien kan ofte fortelle hvordan det var før?|besteforeldre|små søsken / babyer|**Besteforeldre** har levd lenge og husker mye.
34|¤navn.barn|Hva er likt i en dåp og en navnefest?|Et barn blir ønsket velkommen.|Barnet får vann på hodet. / Festen er alltid i en kirke.|Begge deler er en fest for barnet og navnet.
34|💛|Pappaen til Kim er buddhist. Mammaen er kristen. Går det an?|Ja, de kan være glade i hverandre.|Nei, da må de bo i hvert sitt land. / Nei, da kan de ikke ha barn.|I noen familier tror de voksne på ulike ting. Barna kan lære om begge deler.
34|👶|Mange hinduer og jøder har fest for et nytt barn. Hva får barnet da?|navnet sitt|en sykkel / en hund|Navnefester finnes i mange **religioner** og livssyn.
34|🏠|Emil bor hos to voksne som ikke er foreldrene hans, men som tar vare på ham. Hva heter de?|fosterforeldre|barnevakter / naboer|**Fosterforeldre** passer på barn som ikke kan bo hjemme.
45|🎁|Hanna fikk navnet sitt etter oldemor. Hvorfor gjør noen familier det?|For å huske en de er glad i|For å spare mange penger / For å slippe å tenke selv|Et navn kan fortelle noe om familien.
45|¤*sabbat|Jonas vil ringe Hanna fredag kveld. Hun er jøde og har sabbat. Hva kan han gjøre?|Vente til lørdag kveld|Ringe ti ganger på rad / Bli sur på Hanna|Mange jøder bruker ikke telefonen på sabbaten. Den er over når det blir mørkt på lørdag.
45|🧒🏼|Omar er hjemme hos Olav. De ber før maten. Omar gjør ikke det hjemme. Hva kan han gjøre?|Sitte stille til de er ferdige|Begynne å spise med en gang / Le høyt av dem|Han viser **respekt**. Han trenger ikke å be selv.
45|💬|Linh sier: «Hjemme hos oss er vi bare to.» Hva er vennlig å svare?|«Fint! Hva liker dere å gjøre?»|«Da er dere ikke en familie.» / «Stakkars deg!»|En familie kan være stor eller liten.
45|¤*familier|Hva gjør en flokk mennesker til en **familie**?|At de bryr seg om hverandre|At de har likt hår / At de er minst fire|Det er omsorgen som teller, ikke hvor mange vi er.
45|🕯️|Ida og bestefar tenner et lys for bestemor, som er død. Hva viser det?|At de er glad i henne|At strømmen er borte / At det er bursdag|En som er død, kan fortsatt være viktig for familien.
45|📜|Hvorfor er det fint å ha skikker i en familie?|De gir oss noe å glede oss til.|De gjør at ingen får bestemme. / De er til for å bli sure.|En skikk kan være taco på fredag, en sang på senga eller en bønn før maten.
5|🧑🏽‍🤝‍🧑🏻|Zara har en stemor og to bonusbrødre. Hva er de for henne?|familie|naboer / gjester|En familie kan vokse. Vi kan være i familie uten å ha samme mor og far.
5|¤navn.barn|En familie er med i Human-Etisk Forbund. De vil feire det nye barnet. Hva velger de ofte?|navnefest|dåp / jom kippur|**Human-Etisk Forbund** er for folk som har et livssyn uten Gud. De holder navnefester.
5|🍽️|Familien til Ali spiser sammen når sola er nede i ramadan. Du er på besøk. Hva er hyggelig?|Vente og spise sammen med dem|Spise foran dem før de får lov / Si at de er rare|Du trenger ikke å faste selv. Men det er koselig å spise sammen.
5|🛏️|Mia ber en bønn på senga. Jonas leser en bok. Hva gjør begge?|Avslutter dagen rolig|Lager middag / Gjør lekser|De gjør ulike ting, men begge har en god skikk.
5|👵🏿|Bestemor vil at Omar skal lære en gammel sang fra landet hennes. Hvorfor?|Den er en del av familien hans.|Hun vil at han skal bli popstjerne. / Hun er lei av radioen.|Sanger, mat og fortellinger går videre fra de gamle til de unge.
5|💬|Hvilken setning kan **alle** familier være enige om?|«Vi tar vare på hverandre.»|«Vi går i moskeen.» / «Vi har alltid dåp.»|Skikkene er ulike. Men å ta vare på hverandre er viktig for alle.`);
tips(FAL, [[/voksne i denne/, "Se nøye på bildet."], [/vennlig|kan han gjøre/, "Hva hadde du likt selv?"]]);
const FAB = [["familier:morfar", "en mamma og en pappa", "Her er det en mamma, en pappa og et barn."], ["familier:mammaer", "to mammaer", "Her er det to mammaer og et barn."], ["familier:pappaer", "to pappaer", "Her er det to pappaer og et barn."], ["familier:alene", "én voksen", "Her er det én voksen og to barn."], ["familier:storfamilie", "besteforeldre", "Her bor barn, voksne og besteforeldre sammen."], ["familier:tohjem", "to hjem", "Her har barnet to hjem."]];
const FASK = [["¤dap.vann", "dåp", "vann på hodet i kirken", "Kristne"], ["¤navn.barn", "navnefest", "tale og sang, uten religion", "Humanister"], ["¤sab.lys", "sabbat", "to lys fredag kveld", "Jøder"], ["¤id.gave", "id", "gaver etter ramadan", "Muslimer"], ["¤div.lamper", "diwali", "små lamper av leire", "Hinduer"]];
const OMS = ["🤗 Trøste den som er lei seg", "👂 Lytte til hverandre", "🍲 Lage mat til hverandre", "🩹 Sette på plaster", "📖 Lese på senga", "🧹 Hjelpe til hjemme", "🫂 Gi en klem hvis noen vil ha"], IOMS = ["😠 Rope stygge ord", "🙈 Late som ingen er der", "😜 Le når noen gråter", "✋ Dytte en liten", "🙄 Himle med øynene når noen spør"];
ferdighet({
  id: "kr1-familie", fag: "krle", trinn: 1, kap: "Vi feirer og hører sammen", navn: "Familier og skikker", ikon: "🏡", om: "Alle familier er like bra. Se hvordan de feirer og hvordan de sier velkommen til en baby.",
  forklar: () => [
    { t: "Familier er **ulike**. Noen er store, og noen er små. **Trykk** på bildene og se.", f: F.bilde("familier", { utforsk: { morfar: ["mamma, pappa og barn", "Noen barn har en mamma og en pappa."], mammaer: ["to mammaer", "Noen barn har to mammaer."], pappaer: ["to pappaer", "Noen barn har to pappaer."], alene: ["én voksen", "Noen barn bor med én voksen."], storfamilie: ["mange sammen", "Her bor besteforeldre, voksne og barn sammen."], tohjem: ["to hjem", "Noen barn bor litt her og litt der."] } }) },
    { t: "Alle familier er **like bra**. Det viktigste er at vi passer på hverandre.", f: rad(["familier:alene", "familier:storfamilie", "familier:tohjem", "familier:mammaer", "familier:morfar", "familier:pappaer"], { kol: 3, maks: 120 }) },
    { t: "Familier tror på ulike ting. Noen ber, og noen ber ikke. En **bønn** er å snakke med Gud.", f: snakk([["👧🏿", "Vi ber før vi spiser."], ["👦🏼", "Vi sier bare takk for maten."], ["🧒🏽", "Vi har et lite alter med lys."]]) },
    { t: "Når en baby kommer, vil mange ønske den velkommen. Kristne familier har ofte **dåp**.", f: BI("*dap", 320) },
    { t: "Andre har **navnefest**. Der er det taler og sang, og alle får høre navnet.", f: BI("*navnefest", 320) },
    { t: "Mange muslimske familier hvisker vakre ord om Gud i øret til den nyfødte.", f: kort([["👶🏽", "baby"], ["👂🏽", "øre"], ["🤲🏽", "bønn"]]) },
    { t: "Mange jødiske familier tenner to lys fredag kveld. Da begynner **sabbaten**, hviledagen.", f: BI("*sabbat", 320) },
    { t: "En **skikk** er noe vi pleier å gjøre. Hvilke skikker har dere hjemme hos deg?", f: bilder("🕯️ 🍲 🎶", 56, true) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på hva familier gjør for hverandre.", i = r.hel(0, 5), F1 = FAB[i], STOR = { "familier:morfar": "storfamilie", "familier:storfamilie": "morfar" }[F1[0]], andre = r.trekk(FAB.filter(x => x !== F1 && !x[0].endsWith(":" + STOR)), 2);   // storfamilien har også en mamma og en pappa
   
    if (n === 1 && t < .4) { if (r.sjanse(.5)) return V(r, `Hvilket bilde viser en familie med **${F1[1]}**?`, "¤" + F1[0], andre.map(x => "¤" + x[0]), { t: `${F1[2]} Alle familier er like bra.`, f: BI(F1[0], 220) }, "Tell de voksne på bildene."); return TR("familier", F1[0].split(":")[1], `Trykk på familien med **${F1[1]}**.`, `${F1[2]} Alle familier er like bra.`, "Se på ett bilde om gangen.", { o: { demp: false }, uten: F1[0] === "familier:morfar" ? ["storfamilie"] : undefined }); }
    if (n === 2 && t < .24) { const l = r.trekk(FAB, 3); return PA("Hvem er i familien? Finn par.", l.map(x => ["¤" + x[0], x[1]]), { t: l.map(x => x[2]).join(" "), f: rad(l.map(x => x[0]), { anim: false, maks: 110 }) }, "Tell de voksne på bildene."); }
    if (n >= 2 && n <= 3 && t < .42) { const x = r.av(FASK), a = r.trekk(FASK.filter(y => y !== x), 2); return V(r, n === 2 ? `Hvilket bilde viser **${x[1]}**?` : `**${x[3]}** har ofte denne skikken: ${x[2]}. Hvilket bilde passer?`, x[0], a.map(y => y[0]), { t: `**${stor1(x[1])}**: ${x[2]}.`, f: BI(x[0].slice(1), 220) }, "Hør etter hva som er med: vann, lys, gaver eller tale."); }
    if (n >= 3 && n <= 4 && t < [.6, .24][n - 3]) { const l = r.trekk(FASK, n); return PA("Hva hører til skikken? Finn par.", l.map(x => [`${x[0]} ${x[1]}`, x[2]]), { t: l.map(x => `**${stor1(x[1])}**: ${x[2]}.`).join(" "), f: rad(l.map(x => [x[0].slice(1), x[1]]), { anim: false, kol: 2, maks: 120 }) }, "Begynn med den du kjenner fra før."); }
    if (n === 5 && t < .22) { const l = r.trekk(FASK, 4); return PA("Hvem har ofte denne skikken? Finn par.", l.map(x => [`${x[0]} ${x[1]}`, x[3].toLowerCase()]), { t: l.map(x => `${x[3]} har ofte **${x[1]}**.`).join(" "), f: rad(l.map(x => [x[0].slice(1), x[1]]), { anim: false, kol: 2, maks: 120 }) }, "Tenk på festene du har lært om."); }
    if (t < [.62, .62, .74, .5, .42][n - 1]) return TO(r, "Hva viser at vi er glade i hverandre i en familie?", ["💛 Viser det", "✋ Viser det ikke"], OMS, IOMS, r.hel(4, n < 3 ? 4 : 6), (a, b) => ({ t: `«${ren(a[0])}» er **omsorg**. «${ren(b[0])}» gjør at andre blir lei seg.`, f: em("💛", 58) }), "Hvordan hadde du følt deg hvis noen gjorde dette mot deg?");
    return SP(FAL, n, r, hint);
  }
});

/* ============================================================
   FORTELLINGER
   ============================================================ */
// Seks fortellinger, gjenfortalt med egne ord. rk: det som skjer, i rekkefølge. bit: et lite stykke til «Hvilken fortelling er dette?»
const FT = {
  sau: { e: "🐑", navn: "sauen som ble borte", hvem: "kristne", inn: "Bibelen forteller at Jesus fortalte om en sau som ble borte.", rk: ["🐑 En sau blir borte", "🔦 Gjeteren leter overalt", "🤗 Gjeteren finner sauen", "🎉 Gjeteren feirer med vennene"], bit: "En gjeter hadde hundre sauer. En dag manglet det én. Han lette til han fant den.", hjelp: "gjeteren", trengte: "sauen", poeng: "alle er viktige, også den ene som er borte" },
  love: { e: "🦁", navn: "Daniel og løvene", hvem: "jøder og kristne", inn: "Jøder og kristne forteller om Daniel i løvehulen.", rk: ["🙏 Daniel ber til Gud", "😠 Noen sladrer til kongen", "🦁 Daniel må ned til løvene", "🌅 Daniel kommer opp uten et sår"], bit: "Daniel ba til Gud hver dag. Derfor måtte han ned i en hule med løver. Men løvene rørte ham ikke.", hjelp: "Gud", trengte: "Daniel", poeng: "man kan være modig når noe er vanskelig" },
  hund: { e: "🐕", navn: "mannen og den tørste hunden", hvem: "muslimer", inn: "Muslimer forteller om en mann og en tørst hund.", rk: ["💧 Mannen drikker av brønnen", "🐕 Mannen ser en tørst hund", "👞 Mannen fyller skoen med vann", "😊 Hunden får drikke"], bit: "En mann så en hund som var helt tørst. Han hentet vann til den i skoen sin.", hjelp: "mannen", trengte: "hunden", poeng: "vi skal være gode mot dyr" },
  svane: { e: "🦢", navn: "prinsen og svanen", hvem: "buddhister", inn: "Buddhister forteller om prins Siddharta og en skadet svane.", rk: ["🏹 Svanen blir truffet av en pil", "🤲 Prinsen tar svanen i armene", "🩹 Prinsen steller såret", "🦢 Svanen flyr av sted"], bit: "En svane ble truffet av en pil. Prinsen stelte såret helt til svanen kunne fly.", hjelp: "prinsen", trengte: "svanen", poeng: "vi skal ta vare på alt som lever" },
  smor: { e: "🧈", navn: "Krishna og smøret", hvem: "hinduer", inn: "Hinduer forteller om guden Krishna da han var liten.", rk: ["🏺 Smøret henger høyt oppe", "🧗 Barna klatrer på hverandre", "🧈 Krishna får tak i smøret", "🤗 Mamma tar ham, men tilgir ham"], bit: "Gutten elsket smør. Mamma hengte krukka høyt oppe, men han klatret på vennene sine.", hjelp: "vennene", trengte: "Krishna", poeng: "man kan gjøre en rampestrek og likevel være elsket" },
  mus: { e: "🐭", navn: "løven og musa", hvem: "mange, uansett tro", inn: "Løven og musa er et gammelt eventyr fra Hellas.", rk: ["🦁 Løven fanger en liten mus", "👋 Løven lar musa gå", "🕸️ Løven sitter fast i et nett", "🐭 Musa gnager hull i nettet"], bit: "En løve lot en liten mus gå. Senere satt løven fast i et nett. Da kom musa og gnagde den løs.", hjelp: "musa", trengte: "løven", poeng: "også små kan hjelpe store" }
};
const FTK = Object.keys(FT);
const FTL = liste(`
12|🐑|En gjeter har hundre sauer. Kvelden kommer, og én sau er borte. Hva gjør gjeteren?|🔦 Leter etter den|😴 Legger seg / 🍽️ Spiser middag|Gjeteren lette helt til han fant den.
12|🐑|Gjeteren fant sauen som var borte. Hva følte han?|@glad|@sint / @redd|Han ble så **glad** at han ba vennene på fest.
12|🐑|Hvordan fikk sauen komme hjem?|💪 Gjeteren bar den|🚌 Den tok bussen / 🚲 Den syklet|Gjeteren la sauen på skuldrene og bar den hjem.
12|🦁|Daniel måtte ned i en hule. Hva var det der?|🦁 løver|🐰 kaniner / 🐟 fisker|Det var **løver** i hula.
12|🦁|Hva gjorde løvene med Daniel?|😌 Ingenting|🍴 De spiste ham / 🎵 De sang for ham|Løvene lot ham være i fred hele natta.
12|🐕|Mannen så en hund som peste. Hva trengte hunden?|💧 vann|🎾 en ball / 🧣 et skjerf|Hunden var veldig **tørst**.
12|🐕|Hva hentet mannen vannet i?|👞 skoen sin|🍵 en kopp / 🪣 en bøtte|Han hadde ikke noe annet. Derfor fylte han **skoen** med vann.
12|🦢|En svane falt ned fra himmelen. Hva hadde truffet den?|🏹 en pil|❄️ en snøball / 🌰 en nøtt|Noen hadde skutt en **pil**.
12|🦢|Hva gjorde prinsen med svanen?|🩹 Stelte såret|🍳 Laget middag / 🏃 Løp fra den|Prinsen tok ut pilen og stelte såret.
12|🧈|Hva var det beste Krishna visste da han var liten?|🧈 smør|🥦 brokkoli / 🍋 sitron|Krishna elsket **smør**.
12|🧈|Smøret hang høyt oppe. Hvordan nådde Krishna opp?|🧍 Han sto på vennene|✈️ Han fløy med fly / 🛗 Han tok heisen|Barna sto oppå hverandre som et tårn.
12|🐭|Løven satt fast i et nett. Hvem hjalp den?|🐭 musa|🐘 elefanten / 🐸 frosken|Den lille **musa** gnagde hull i nettet.
12|🐭|Hva brukte musa for å få løven løs?|🦷 tennene|✂️ en saks / 🔥 ild|Musa gnagde med de skarpe **tennene**.
12|🐑|Hvor mange sauer var borte?|bare én|akkurat ti / nesten alle|Han hadde hundre sauer. Bare **én** var borte. Han lette likevel.
23|🐑|Gjeteren hadde 99 sauer hjemme. Hvorfor lette han etter den ene?|Den var også viktig.|Den skyldte ham penger. / Den hadde nøkkelen.|Kristne tenker: Slik er Gud. Ingen er for liten til å bli savnet.
23|🦁|Hvorfor måtte Daniel ned til løvene?|Han ba til Gud.|Han hadde stjålet brød. / Han ville leke der.|Det var laget en lov mot å be. Daniel ba likevel.
23|🦁|Kongen løp til hula om morgenen. Daniel levde! Hva følte kongen?|@glad|@sint / @lei|Kongen likte Daniel. Han hadde ligget våken hele natta.
23|🐕|Muslimer forteller at Gud ble glad for det mannen gjorde. Hva hadde han gjort?|Hjulpet et dyr|Vunnet et løp / Bygd et hus|Å være god mot dyr er viktig i **islam**.
23|🦢|To gutter kranglet om svanen. Hva sa de kloke voksne?|Den hører til hos ham som reddet den.|Den hører til hos ham som skjøt den. / De må dele den i to.|Prinsen hadde gitt svanen livet tilbake.
23|🦢|Svanen ble frisk. Hva gjorde prinsen da?|Lot den fly fritt|Satte den i et bur / Solgte den på et marked|Han ville at svanen skulle ha det godt.
23|🧈|Mamma så smør rundt munnen til Krishna. Hva skjønte hun?|Han hadde spist av krukka.|Han hadde vært på butikken. / Han hadde pusset tennene.|Smøret rundt munnen avslørte ham!
23|🐭|Løven lo av musa som sa: «Jeg kan hjelpe deg en dag.» Hvorfor lo den?|Den trodde små ikke kan hjelpe.|Musa hadde på seg en rar hatt. / Musa fortalte en vits.|Løven tok feil. Musa reddet den til slutt.
23|🐑|Hvem fortalte om sauen som ble borte?|Jesus|Krishna / Buddha|Jesus fortalte mange små fortellinger. De kalles **lignelser**.
23|📚|Hva kan vi gjøre med gamle fortellinger?|Lære noe av dem|Spise dem opp / Gjemme dem for alltid|Fortellingene er gamle, men folk lærer av dem ennå.
34|🐕|Mannen var sliten etter å ha klatret opp av brønnen. Hvorfor klatret han ned igjen?|Han visste hvordan det er å være tørst.|Han hadde glemt hatten sin der. / Han ville bade i det kalde vannet.|Han hadde nettopp vært tørst selv. Da forsto han hunden.
34|🦢|Svanen lå i fanget til prinsen. Den skalv. Hva følte den kanskje?|@redd|@glad / @stolt|Den var skadet og kjente ikke prinsen.
34|🧈|Hvordan var mamma først da hun så den tomme krukka?|@sint|@trott / @redd|Hun ble litt sint. Så så hun på gutten og måtte smile.
34|🐭|Hva lærer vi av løven og musa?|Alle kan hjelpe noen.|Løver er redde for alt. / Mus bør holde seg hjemme.|Den store trengte den lille.
34|🐑|Hvordan tror kristne at Gud er, når de hører om gjeteren?|En som leter etter den som er borte|En som bare liker de flinke / En som ikke vet hva vi heter|Gjeteren er et bilde på Gud.
34|🦁|Daniel visste at det var farlig, men han ba likevel. Hvordan var han?|modig|uhøflig / lat|Å være **modig** er å gjøre det du tror er rett, også når du er redd.
34|🧈|Hvem forteller om Krishna?|hinduer|buddhister / jøder|Mange **hinduer** ber til flere guder. Krishna er en av dem.
34|🐕|Hvem forteller om mannen og den tørste hunden?|muslimer|hinduer / buddhister|Fortellingen er viktig for mange **muslimer**.
34|🦢|Hvem forteller om prinsen og svanen?|buddhister|muslimer / kristne|Prinsen het Siddharta. Han ble senere kalt **Buddha**.
34|📖|Hvem forteller om Daniel og løvene?|jøder og kristne|hinduer / buddhister|Fortellingen står i en bok som både **jøder** og **kristne** leser i.
45|🐕|Hva har mannen med hunden og prinsen med svanen til felles?|De hjelper et dyr.|De er redde for vann. / De blir konger.|Muslimer og buddhister har hver sin fortelling. Begge handler om å hjelpe dyr.
45|🐭|Løven var snill mot musa først. Hva kom ut av det?|Musa hjalp den senere.|Musa ble like stor som løven. / Musa tok maten til løven.|En god handling kan komme tilbake til oss.
45|🐑|Klassen er på tur. Ett barn mangler. Hvem ligner læreren på hvis hun går tilbake og leter?|gjeteren|løven i nettet / de som sladret på Daniel|Læreren gjør som gjeteren. Den ene er også viktig.
45|🦢|Emil finner en fugl med vondt i vingen. Hvem kan han lære av?|prinsen|gjeterens hund / kongen|Emil kan være rolig og hente hjelp, slik prinsen stelte svanen.
45|🦢|Fetteren til prinsen sa: «Jeg skjøt svanen, så den er min.» Hvorfor var ikke de kloke enige?|Å redde er bedre enn å skade.|Fetteren var for liten. / Svaner kan ikke eies av gutter.|Buddhister lærer at vi ikke skal skade noe som lever.
45|🧈|Mamma var sint, men så ga hun Krishna en klem. Hva gjorde hun?|Hun tilga ham.|Hun glemte ham. / Hun lurte ham.|Å **tilgi** er å la noe være godt igjen.
45|🦁|Daniel visste at det var farlig å be, men gjorde det likevel. Hvilket barn ligner mest på Daniel?|Et barn som sier fra når noen plages|Et barn som gjemmer seg i skapet / Et barn som ler når andre faller|Det kan være skummelt å si fra. Da er vi modige.
45|📚|Mange religioner har fortellinger om å hjelpe. Hva viser det?|At mange synes det er viktig|At ingen vet hva hjelp er / At bare dyr trenger hjelp|Folk med ulik tro kan være enige om det som er godt.`);
tips(FTL, [[/ligner/, "Hva gjorde personen i fortellingen?"], [/Hvem forteller/, "Hør på navnet i fortellingen."], [/følte|Hvordan var/, "Lat som du er den det handler om."]]);
// Spørsmålet sier alltid hvem som forteller, også når det står alene. Ikke når det er det barnet skal svare på, eller når det står der fra før.
const FTINN = { "🐑": "Bibelen forteller om en gjeter og en sau.", "🦁": "Jøder og kristne forteller om Daniel.", "🐕": "Muslimer forteller om en mann og en hund.", "🦢": "Buddhister forteller om en prins og en svane.", "🧈": "Hinduer forteller om guden Krishna.", "🐭": "Et eventyr handler om en løve og en mus." };
const sierHvem = L => L.forEach(x => { if (FTINN[x.e] && !/forteller|fortalte|til felles|tror kristne|Klassen|Emil/.test(x.sp)) x.sp = `${FTINN[x.e]} ${x.sp}`; });
sierHvem(FTL);
const FTHV = [["¤=kristendom", "kristne"], ["¤=islam", "muslimer"], ["¤=buddhisme", "buddhister"], ["¤=hinduisme", "hinduer"]], FTH4 = { kristne: "sau", muslimer: "hund", buddhister: "svane", hinduer: "smor" };
const FTDY = [["🐑", "ble borte fra flokken", "sau"], ["🦁", "var i hula til Daniel", "love"], ["🐕", "fikk vann fra en sko", "hund"], ["🦢", "ble truffet av en pil", "svane"], ["🐭", "gnagde hull i et nett", "mus"]];
const FTGOD = ["🔦 Lete etter den som er borte", "💧 Gi vann til en tørst hund", "🩹 Stelle et sår", "🤝 Hjelpe en som sitter fast", "🕊️ Slippe et dyr fri"], FTVOND = ["🏹 Skyte på en fugl for moro", "😠 Sladre for å skade noen", "🚶 Gå forbi en som trenger hjelp", "😂 Le av en som er liten", "🪤 Fange et dyr for moro skyld"];
ferdighet({
  id: "kr1-fortellinger", fag: "krle", trinn: 1, kap: "Fortellinger", navn: "Fortellinger fra mange tradisjoner", ikon: "📖", om: "En sau, en løve, en hund, en svane og litt smør. Hør hva som skjedde!",
  forklar: () => [
    { t: "I mange religioner forteller folk historier. De fortelles om og om igjen. Her er **seks** av dem.", f: bilder("🐑 🦁 🐕 🦢 🧈 🐭", 44, true) },
    { t: "**Sauen som ble borte.** Bibelen forteller at Jesus sa: En gjeter hadde hundre sauer. Én ble borte. Han lette til han fant den, og bar den hjem.", f: kort([["🐑", "borte"], "→", ["🔦", "lete"], "→", ["🎉", ["fest", "gronn"]]]) },
    { t: "**Daniel og løvene.** Jøder og kristne forteller: Daniel ba til Gud, selv om det var forbudt. Han måtte ned til løvene. Men de rørte ham ikke.", f: F.bilde("daniel", { anim: false, maks: 320, alt: "En hule med løver" }) },
    { t: "**Mannen og hunden.** Muslimer forteller: En mann drakk vann nede i en brønn. Da han kom opp, så han en tørst hund. Han klatret ned igjen og hentet vann i skoen sin.", f: kort([["🐕", "tørst"], "→", ["👞", "sko"], "→", ["💧", ["vann", "bla"]]]) },
    { t: "**Prinsen og svanen.** Buddhister forteller: En gutt skjøt en svane med en pil. Prins Siddharta stelte såret. Da den var frisk, lot han den fly.", f: kort([["🏹", "pil"], "→", ["🩹", "stelle"], "→", ["🦢", ["fly", "gronn"]]]) },
    { t: "**Krishna og smøret.** Hinduer forteller: Den lille guden Krishna elsket smør. Han klatret på vennene for å nå opp. Mamma ble litt sint, men så lo hun.", f: kort([["🏺", "krukke"], "→", ["🧈", "smør"], "→", ["🤗", "klem"]]) },
    { t: "**Løven og musa.** Et gammelt eventyr: Løven lot musa gå. Senere hjalp musa løven ut av et nett. Små kan også hjelpe!", f: kort([["🦁", "stor"], ["🐭", "liten"], "→", ["🤝", ["hjelp", "gronn"]]]) },
    { t: "Lurer du på hva noen i en fortelling følte? Lat som **du** er den det handler om.", f: snakk([["🧒🏽", "Hvordan var det å være sauen?"], ["👧🏻", "Skummelt først. Så ble den båret hjem!"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på fortellingen. Hva skjedde?", k = r.av(FTK), x = FT[k], a2 = r.trekk(FTK.filter(y => y !== k), 2);
    if (n <= 2 && t < [.24, .18][n - 1]) return V(r, `${k === "mus" ? "Et eventyr:" : stor1(x.hvem) + " forteller:"} ${x.bit} Hvilken fortelling er det?`, `${x.e} ${stor1(x.navn)}`, a2.map(y => `${FT[y].e} ${stor1(FT[y].navn)}`), { t: `Det er **${x.navn}**. ${x.inn}`, f: em(x.e) }, "Hvem handler det om?");
    if (n === 2 && t < .32) { const l = r.trekk(FTDY, 3); return PA("Hvilket dyr var det? Finn par.", l.map(y => [y[0], y[1]]), { t: l.map(y => `${y[0]} ${y[1]}.`).join(" "), f: bilder(l.map(y => y[0]).join(" ")) }, "Tenk på hva som skjedde med dyret."); }
    if (n >= 2 && t < [0, .56, .3, .34, .26][n - 1]) { const l = n === 2 ? r.trekk([0, 1, 2, 3], 3).sort().map(i => x.rk[i]) : x.rk; return RE(`Fortellingen om **${x.navn}**. Hva skjer først? Sett i rekkefølge.`, l, { t: `${x.inn} Først: ${liten1(ren(l[0]))}. Til slutt: ${liten1(ren(l[l.length - 1]))}.`, f: bilder(l.map(y => y.split(" ")[0]).join(" "), 40) }, "Hvordan begynner fortellingen? Finn den først."); }
    if (n === 3 && t < .46) { const l = r.trekk(FTK.filter(y => y !== "love"), 3); return PA("Hvem hjalp? Finn par.", l.map(y => [`${FT[y].e} ${stor1(FT[y].trengte)} trengte hjelp`, `Det var ${FT[y].hjelp}`]), { t: l.map(y => `${stor1(FT[y].hjelp)} hjalp ${FT[y].trengte}.`).join(" "), f: bilder(l.map(y => FT[y].e).join(" ")) }, "Hvem kom da noen trengte det?"); }
    if (n >= 4 && t < [.52, .44][n - 4]) { const l = r.trekk(FTHV, 3 + (n > 4 ? 1 : 0)); return PA("Hvem forteller om det? Finn par.", l.map(y => { const f = FT[FTH4[y[1]]]; return [`${f.e} ${stor1(f.navn)}`, `${y[0]} ${y[1]}`]; }), { t: l.map(y => { const f = FT[FTH4[y[1]]]; return `${stor1(y[1])} forteller om ${f.navn}.`; }).join(" "), f: bilder(l.map(y => FT[FTH4[y[1]]].e).join(" ")) }, "Jesus fortalte om sauen. Siddharta er Buddha."); }
    if (n >= 4 && t < [.66, .6][n - 4]) return V(r, `**${stor1(x.navn)}.** Hva kan fortellingen lære oss?`, `At ${x.poeng}`, r.trekk(FTK.filter(y => y !== k && !(/hund|svane|sau/.test(k) && /hund|svane|sau/.test(y)) && !(k === "mus" && /hund|svane/.test(y))), 2).map(y => `At ${FT[y].poeng}`), { t: `${x.inn} Mange lærer av den at ${x.poeng}.`, f: em(x.e) }, "Hvem gjorde noe godt? Hva var det?");
    if (n >= 2 && t < [0, .68, .6, 0, 0][n - 1]) return TO(r, "Hva er godt å gjøre, og hva er ikke godt?", ["💛 Godt", "✋ Ikke godt"], FTGOD, FTVOND, r.hel(4, 5), (a, b) => ({ t: `«${ren(a[0])}» er å **hjelpe**. «${ren(b[0])}» gjør vondt for noen.`, f: bilder("🐑 🐕 🦢", 44) }), "Tenk på hva de snille i fortellingene gjorde.");
    return SP(FTL, n, r, hint);
  }
});

// Ord for følelser som ikke er så lette å se på et ansikt
const ORD1 = { savn: ["💌", "savn", "Når du **savner** noen, vil du at de skal være hos deg."], sorg: ["🥀", "sorg", "**Sorg** er å være dypt lei seg fordi noen er død eller borte."], hap: ["🌱", "håp", "**Håp** er å tro at noe godt kan komme."], takk: ["🙏", "takknemlig", "Når du er **takknemlig**, er du glad for noe du har fått."], ensom: ["🪑", "ensom", "Når du er **ensom**, føler du deg alene."], spent: ["🎁", "spent", "Når du er **spent**, venter du på noe og klarer nesten ikke å sitte stille."], skuff: ["🎈", "skuffet", "Når du er **skuffet**, gledet du deg til noe som ikke skjedde."], trygg: ["🛋️", "trygg", "Når du er **trygg**, vet du at noen passer på deg."] };
const ORK = Object.keys(ORD1), ORSIT = linjer(`
savn|Pappa er på reise i to uker. Ida ser på bildet av ham.
savn|Bestevennen til Noor flyttet i sommer. Noor tenker ofte på ham.
savn|Mikkel er hos farmor. Han skulle ønske at katten var der også.
savn|Bestefar bor langt borte. Linh skulle ønske at de kunne spille kort.
sorg|Katten til Omar er død. Han gråter og legger blomster på graven.
sorg|Oldemor til Mia er død. Hele familien sitter tett sammen.
sorg|Hunden til Sara levde i 14 år. I dag døde den.
sorg|Naboen har mistet mannen sin. Hun går i svarte klær og er stille.
hap|Fuglen har vondt i vingen. Adam tror at den blir frisk snart.
hap|Amina sår et frø. Hver dag ser hun etter en spire.
hap|Olav er syk i dag. Han tenker: I morgen blir det bedre.
hap|Det har regnet hele uken. Zara ser en liten solstråle og smiler.
takk|Leo fikk hjelp til å finne votten sin. Det varmer inni ham.
takk|Bestemor lager suppe når Hanna er syk. Hanna gir henne en klem.
takk|Kim faller. En stor gutt hjelper ham opp. «Så snill du er!» sier Kim.
takk|Jonas ser på matpakken og tenker: Så godt at noen laget den til meg.
ensom|Alle leker sammen. Ella sitter alene på benken.
ensom|Ali er ny i klassen. Han kjenner ingen ennå.
ensom|Naboen spiser middag alene hver dag. Hun skulle gjerne hatt besøk.
ensom|Tiril hører latter fra huset ved siden av. Ingen ba henne med.
spent|Det er kvelden før bursdagen. Maja klarer ikke å sovne.
spent|I morgen er det id. Yusuf ser på de nye klærne sine igjen og igjen.
spent|Emil venter bak døra. Snart skal han rope: «Overraskelse!»
spent|Døra til julestua er lukket. Nils hopper på tå utenfor.
skuff|Klassen skulle på tur. Så begynte det å storme, og turen ble avlyst.
skuff|Áilu gledet seg til is. Butikken var stengt.
skuff|Zara skulle på besøk til en venn. Men vennen ble syk.
skuff|Elle trodde det var sjokolade i boksen. Den var tom.
trygg|Mamma holder Olav i hånda. Da er ikke mørket så farlig.
trygg|Sara ligger i senga. Hun hører de voksne snakke lavt i stua.
trygg|Noor er litt redd på skolen, men læreren sitter rett ved siden av.
trygg|Det tordner ute. Leo sitter i fanget til bestefar.`);
const FOLL = liste(`
12|¤jul.gjetere|Bibelen forteller at natta ble helt lys. Gjeterne skvatt. Hva følte de?|@redd|@glad / @trott|De visste ikke hva det var. Da ble de redde.
12|🐑|Den lille sauen er alene i mørket. Hva føler den?|@redd|@glad / @sint|Sauen har gått seg bort. Da er det skummelt.
12|🐑|Gjeteren løfter sauen opp og bærer den hjem. Hva føler sauen nå?|@glad|@sint / @redd|Nå er den trygg. Da kan den være glad.
12|🎂|Klokka er snart fire. Da kommer gjestene! Hva føler Ali?|@glad|@lei / @sint|Han gleder seg til festen.
12|🐰|Kaninen til Ella er død. Hva føler Ella?|@lei|@glad / @trott|Når noen vi er glad i, dør, blir vi lei oss.
12|🫂|Noen gråter. Hva kan du gjøre?|🫂 Spørre om en klem hjelper|😂 Le høyt / 🙈 Snu deg bort|Det er godt å ha noen ved siden av seg.
12|🌙|Id er endelig her! Yusuf har på seg de nye klærne sine. Hva føler han?|@stolt|@redd / @sint|Han kjenner seg fin og **stolt**.
12|🪔|Zara tente den første lampa helt selv, sammen med mamma. Hva føler hun?|@stolt|@lei / @sint|Hun klarte det! Da blir hun stolt.
12|🎶|Alle synger sammen med store smil. Hvilken følelse er det mye av?|@glad|@redd / @lei|Når vi synger sammen, blir mange glade.
12|🕯️|Noen tenner et lys for bestefar, som er død. Hvordan er det i rommet?|🤫 stille og rolig|🥳 vilt og bråkete / 🏃 fullt av løping|Mange er stille når de tenker på en de savner.
12|💔|To venner krangler. Hva føler de?|@sint|@glad / @trott|I en krangel blir vi ofte **sinte**.
12|🚪|Det ringer på. Utenfor står mormor, som skulle vært i et annet land! Hva føler Mia først?|@over|@sint / @trott|Hun ventet ikke mormor. Da blir hun overrasket.
12|🎄|Julestua er åpen! Lysene glitrer. Hva føler barna?|@glad|@sint / @lei|Barna har ventet lenge. Nå er de glade.
12|🕎|Hanna vant i leken med snurrebassen. Hva føler hun?|@glad|@redd / @lei|Det er gøy å vinne en lek.
12|🌩️|Lillebror hører torden og løper til mamma. Hva føler han?|@redd|@stolt / @sint|Han løper til en som kan trøste.
12|🥕|Noen tok maten til Omar uten å spørre. Hva føler han?|@sint|@glad / @trott|Det var ikke rett. Da kan vi bli sinte.
12|🌙|Klokka er mange. Festen er slutt. Hva føler de minste barna?|@trott|@sint / @redd|Etter en lang fest vil kroppen sove.
12|👵🏽|Mormor reiser hjem igjen til et annet land. Vi vinker. Hva føler vi?|@lei|@sint / @stolt|Vi er glade i mormor og vil være sammen med henne.
12|🎤|Kim glemte sangen midt på scenen. Kinnene ble røde. Hva føler Kim?|@flau|@stolt / @trott|Røde kinn får vi ofte når vi er flaue.
12|🕊️|To venner var uvenner. Nå leker de igjen. Hva føler de?|@glad|@sint / @lei|Det er godt å være venner igjen.
23|🕯️|Hva gjør mange når de savner en som er død?|Tenner et lys|Tenner på TV-en / Slår av telefonen|Et lys kan vise at vi ikke har glemt.
23|🙏|Hva gjør noen mennesker når de er redde eller lei seg?|De ber til Gud.|De ber på bussen. / De ber om ukelønn.|Noen finner trøst i å **be**. Andre snakker med en venn. Mange gjør begge deler.
23|¤bud.munk|Munken puster rolig. Hva hjelper det med?|Å bli rolig inni seg|Å bli flink til å løpe / Å bli mett uten mat|Mange buddhister sitter stille og kjenner på pusten. Det heter **meditasjon**.
23|🥀|Hva kalles det når vi er dypt lei oss fordi noen er død?|sorg|sult / søvn|**Sorg** kan vare lenge. Det er lov å le innimellom.
23|🎵|Hva kan en rolig sang gjøre når du er lei deg?|Trøste litt|Gjøre deg mett / Gi deg nye sko|I mange religioner synger folk, både når de er glade og når de er triste.
23|💞|Hvem kan føle sorg?|Alle, både store og små|Bare voksne / Bare barn|Alle mennesker kan bli lei seg.
23|🗣️|Du har en vond følelse. Hva hjelper ofte?|Å fortelle det til en voksen|Å late som den ikke finnes / Å gjemme seg i kjelleren|En voksen du er trygg på, kan bære litt av det sammen med deg.
23|🌱|Hva er **håp**?|Å tro at noe godt kan komme|Å vite alt som skal skje / Å ha en stor ryggsekk|Med håp er det lettere å holde ut.
34|🦁|Daniel satt i hula. Løvene lå rundt ham. Hva hjalp ham?|Han stolte på Gud.|Han hadde med seg pølser. / Han sang så høyt at de rømte.|Bibelen forteller at Daniel stolte på Gud. Det ga ham mot.
34|🐕|Mannen så den tørste hunden og tenkte: «Den har det som jeg hadde det.» Hva gjorde han?|Han levde seg inn i hvordan hunden hadde det.|Han tenkte bare på seg selv. / Han lekte at han var en hund.|Det kalles å ha **medfølelse**.
34|🎄|Ella er lei seg på julaften, for bestemor er død. Er det greit?|Ja, det er lov å savne noen.|Nei, alle må være glade da. / Nei, man må vente til dagen etter.|En festdag kan være både fin og vond.
34|🧒🏾|Omar gråter ikke i begravelsen. Er han da ikke lei seg?|Han kan være lei seg inni.|Nei, da er han helt sikkert glad. / Nei, bare de som gråter, er lei seg.|Vi viser sorg på ulike måter.
34|🎁|Ali får en genser. Han ønsket seg en ball. Hva kan han føle?|litt skuffet og litt takknemlig|bare sint / ingenting i det hele tatt|Vi kan ha to følelser på en gang.
34|💬|Vennen din er lei seg. Du vet ikke hva du skal si. Hva er fint?|«Jeg kan sitte her med deg.»|«Nå må du skjerpe deg.» / «Det er bare tull å gråte.»|Vi trenger ikke å ha de riktige ordene. Det hjelper å være der.
45|🕊️|To venner var uvenner. Nå har de sagt unnskyld. Hva føler de kanskje?|lettet og glad|skuffet og ensom / redd og sint|Det er godt å bli venner igjen.
45|🌅|Vennene til Jesus var først lei seg, og så glade. Hvorfor?|De trodde at Jesus levde igjen.|De fant mat i en kurv. / De hadde drømt alt sammen.|Kristne feirer dette i påsken: fra sorg til glede.
45|🧒🏼|Nils sier: «Gutter gråter ikke.» Hva er sant?|Alle kan gråte.|Bare jenter kan gråte. / Bare babyer kan gråte.|Tårer er kroppens måte å si fra på.
45|🏅|Mia vant, og Sara tapte. Mia ville rope hurra, men så ansiktet til Sara. Hva gjorde Mia hvis hun hadde **medfølelse**?|Ga Sara en klem først|Viste medaljen til Sara / Fortalte det til hele byen|Å ha medfølelse er å merke hva andre føler.
45|🌧️|Hvorfor er det fint at noen spør: «Hvordan har du det?»|Da er du ikke alene med det.|Da slipper du å gå på skolen. / Da blir du alltid glad med en gang.|Å bli sett kan gjøre det vonde litt mindre.
45|🥀|Folk i mange religioner samles når noen er død. Hvorfor?|For å trøste hverandre|For å leke gjemsel / For å se hvem som er eldst|Sorg er lettere å bære sammen.
45|💛|Hvilken følelse kan bli større når du deler den?|glede|tørst / sult|Når du deler noe gøy med andre, blir det ofte enda gøyere.`);
tips(FOLL, [[/føler|følte/, "Lat som du er den det handler om."], [/hjelper|kan du gjøre|er fint/, "Hva hjelper deg når du har det vondt?"]]);
sierHvem(FOLL);
const TRO1 = ["🫂 Sitte tett sammen", "🕯️ Tenne et lys", "👂 Lytte lenge", "🎵 Synge en rolig sang", "🙏 Be en bønn", "🍲 Komme med varm suppe", "💐 Legge blomster på graven"], ITRO1 = ["😂 Le av den som gråter", "⏰ Si: Nå må du bli ferdig!", "🙈 Gå en omvei", "🤐 Si: Det er hemmelig, ikke snakk om det", "📣 Fortelle det videre til alle"];
ferdighet({
  id: "kr1-folelser", fag: "krle", trinn: 1, kap: "Fortellinger", navn: "Sorg, glede og håp", ikon: "💛", om: "Finn ord for det du kjenner inni deg, og hør hva som trøster.",
  forklar: () => [
    { t: "I fortellingene er folk glade, redde og lei seg, akkurat som oss. Hva føler sauen her?", f: kort([["🐑", "borte"], "→", [fjes("redd"), "redd"], "→", [fjes("glad"), "funnet"]]) },
    { t: "Noen følelser trenger egne ord. Å **savne** er å ville ha noen hos seg.", f: kort([["🧒🏽", "jeg"], "→", ["👵🏽", "bestemor"]]) },
    { t: "**Sorg** er å være dypt lei seg, når noen vi er glad i, er død. Alle kan føle sorg.", f: bilder("🥀 🕯️ 🫂", 56, true) },
    { t: "**Håp** er å tro at noe godt kan komme. Et frø i jorda er et håp om en blomst.", f: kort([["🌰", "frø"], "→", ["🌱", "spire"], "→", ["🌷", ["blomst", "gronn"]]]) },
    { t: "**Takknemlig** er å være glad for noe vi har fått. **Ensom** er å føle seg alene.", f: kort([["🎁", "takknemlig"], ["🪑", "ensom"]], { s: 19 }) },
    { t: "Folk trøster hverandre på mange måter. Noen ber. Noen tenner lys. Noen sitter bare tett sammen.", f: kort([["🙏", "be"], ["🕯️", "lys"], ["🫂", "klem"]]) },
    { t: "Er noe vondt inni deg? Si det til en **voksen** du er trygg på. Du skal slippe å ha det alene.", f: snakk([["🧒🏿", "Jeg savner bestefar."], ["👩🏽", "Så fint at du sa det. Kom, så ser vi på bilder."]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Kjenn etter: Hva hadde du følt?", x = r.av(ORSIT), o = ORD1[x[0]], andre = r.trekk(ORK.filter(k => k !== x[0] && !(x[0] === "savn" && /sorg|ensom|hap|skuff/.test(k)) && !(x[0] === "sorg" && /savn|ensom/.test(k)) && !(x[0] === "ensom" && /savn|sorg|skuff/.test(k)) && !(x[0] === "hap" && /spent|takk|trygg/.test(k)) && !(x[0] === "spent" && /hap|takk/.test(k)) && !(x[0] === "takk" && /trygg|hap|spent/.test(k)) && !(x[0] === "trygg" && /takk|hap/.test(k)) && !(x[0] === "skuff" && /savn|sorg|ensom|spent/.test(k))), 2);
    if (n >= 2 && t < [0, .36, .44, .28, .2][n - 1]) return V(r, `${x[1]} Hvilket ord passer?`, `${o[0]} ${o[1]}`, andre.map(k => `${ORD1[k][0]} ${ORD1[k][1]}`), { t: o[2], f: em(o[0]) }, "Lat som det er deg det handler om.");
    if (n >= 3 && t < [0, 0, .58, .5, .44][n - 1]) { const l = r.bland(ORK).reduce((s, k) => s.length < (n > 3 ? 4 : 3) ? [...s, k] : s, []), d = { savn: "vil ha noen hos seg", sorg: "noen er død", hap: "tror at noe godt kommer", takk: "er glad for hjelpen", ensom: "føler seg alene", spent: "venter på noe gøy", skuff: "turen ble avlyst", trygg: "noen passer på" }; return PA("Hva betyr ordet? Finn par.", l.map(k => [`${ORD1[k][0]} ${ORD1[k][1]}`, d[k]]), { t: l.map(k => ORD1[k][2]).join(" "), f: bilder(l.map(k => ORD1[k][0]).join(" "), 44) }, "Begynn med det ordet du kjenner best."); }
    if (n >= 2 && t < [0, .56, .74, .64, .56][n - 1]) return TO(r, "En venn har sorg. Hva kan trøste?", ["💛 Kan trøste", "✋ Trøster ikke"], TRO1, ITRO1, r.hel(4, n < 3 ? 4 : 6), (a, b) => ({ t: `«${ren(a[0])}» kan **trøste**. «${ren(b[0])}» gjør vennen mer alene.`, f: em("🫂", 58) }), "Hva hadde du blitt glad for selv?");
    if (n === 1 && t < .3) { const y = r.av([["🐑", "Sauen er funnet! Gjeteren danser hjem.", "glad", "Han fant sauen. Da ble han glad.", "sint redd"], ["🐕", "Mannen ser hunden. Den er så tørst at den ligger helt stille.", "lei", "Han synes synd på hunden. Da blir han lei seg.", "glad sint"], ["🧈", "Mamma ser gulvet. Det er smør overalt!", "sint", "Hun hadde sagt nei. Da kan hun bli sint.", "glad redd"], ["🦢", "Noen har skutt svanen med vilje. Hva føler prinsen da?", "sint", "Det var ikke rett. Da kan vi bli sinte.", "glad trott"], ["🐭", "Løven har fanget musa.", "redd", "Løven er stor, og musa er liten.", "glad trott"], ["🦁", "Kongen ser at Daniel lever.", "glad", "Han var urolig hele natta. Nå er han glad.", "sint redd"], ["🐭", "Løven sitter fast i et nett. Den skjelver.", "redd", "Den kan ikke komme seg vekk.", "glad trott"], ["🦢", "Svanen er frisk! Prinsen klarte å hjelpe den.", "stolt", "Han klarte noe viktig. Da kan vi bli stolte.", "sint redd"]]), sp = `${FTINN[y[0]]} ${/\?$/.test(y[1]) ? y[1] : `${y[1]} Hvilket ansikt passer?`}`; return V(r, sp, "@" + y[2], y[4].split(" ").map(k => "@" + k), { t: y[3], f: ansikt(y[2]) }, "Se på øynene og munnen til ansiktene.", { fig: em(y[0]) }); }
    return SP(FOLL, n, r, hint);
  }
});

/* ============================================================
   DU OG JEG
   ============================================================ */
const VEN = liste(`
12|🧒🏽|En ny gutt står alene i skolegården. Hva er vennlig å si?|«Vil du være med oss?»|«Gå vekk herfra!» / «Du er ny, så du må vente.»|Når vi inviterer noen, slipper de å være alene.
12|🍪|Du har to kjeks. Vennen din har ingen. Hva er vennlig?|🤝 Gi bort én|🙈 Spise begge fort / 🗑️ Kaste begge|Når vi deler, får begge noe.
12|🤕|En venn faller og slår seg. Hva gjør du først?|🩹 Spør: Gikk det bra?|😂 Ler / 🏃 Løper videre med en gang|En god venn ser etter om noe er galt.
12|🎲|Dere vil leke ulike ting. Hva er lurt?|🔁 Bytte på å velge|😠 Rope høyest / 🚪 Gå hjem med en gang|Når vi bytter på, får begge bestemme.
12|🤫|Vennen din forteller at han er redd for mørket. Hva gjør en god venn?|💛 Sier: Det er greit|📣 Forteller det til alle / 😂 Ler av ham|En god venn tar vare på det vi betror ham.
12|🧕🏽|Amina har fått et nytt, fint skjerf. Hva er vennlig å si?|«Så fin farge!»|«Ta av deg det der!» / «Det ser rart ut.»|Vi kan gi hverandre ros for det vi har på oss.
12|🍲|Kim spiser noe du aldri har sett før. Hva er vennlig å si?|«Hva er det? Smaker det godt?»|«Æsj, det der er ekkelt!» / «Spis noe ordentlig!»|Vi kan være nysgjerrige uten å si stygge ting.
12|🚲|Vennen din klarte å sykle! Hva er vennlig å si?|«Så flink du er!»|«Jeg er mye bedre.» / «Det var da ingenting.»|En god venn gleder seg sammen med deg.
12|💔|Hva føler den som aldri får være med?|@lei|@glad / @trott|Å bli holdt utenfor gjør vondt.
12|🙋|Noen spør: «Kan jeg være med?» Hva er det beste svaret?|👍 «Ja, kom!»|👎 «Nei, ikke du.» / 🤐 Ikke svare|Det finnes nesten alltid plass til én til.
12|👫|Hva gjør gode venner?|🫂 Bryr seg om hverandre|👊 Slår hverandre / 🤥 Lurer hverandre med vilje|Venner vil hverandre godt.
12|🧩|En venn får ikke til puslespillet. Hva er vennlig?|🙋 Spørre om han vil ha hjelp|🧩 Gjemme en av brikkene / 😒 Si at han er altfor treg|Spør først. Kanskje han vil prøve litt til selv.
23|👑|Mange religioner har en regel: Gjør mot andre det du vil at de skal gjøre mot deg. Hva heter den?|den gylne regelen|den lange regelen / den sinte regelen|**Den gylne regelen** finnes i mange religioner, og også blant folk uten religion.
23|👑|Du liker ikke å bli dyttet i køen. Hva sier den gylne regelen da?|Ikke dytt andre.|Dytt først. / Dytt bare de små.|Gjør mot andre det du vil at de skal gjøre mot deg.
23|👑|Du vil at noen skal hjelpe deg når du faller. Hva sier den gylne regelen?|Hjelp andre når de faller.|Vent til en annen gjør det. / Fall på en myk plass.|Gjør mot andre det du vil at de skal gjøre mot deg.
23|🤝|Du har lovet å komme på besøk. Så blir du bedt på noe morsommere. Hva er rett?|Holde det du har lovet|Late som du er syk / Glemme det første løftet|Et **løfte** er noe vi kan stole på.
23|👂|Hva er å være en god lytter?|Å høre etter til den andre er ferdig|Å snakke fortest av alle / Å se på TV mens den andre snakker|Når noen lytter, føler vi oss viktige.
23|🗣️|En venn sier noe stygt til deg. Hva er lurt å si?|«Stopp, det liker jeg ikke.»|«Du er enda styggere!» / «Jeg skal ta tingene dine.»|Si fra tydelig. Hent en voksen hvis det ikke stopper.
23|🙅|Noen blir plaget i skolegården. Hva gjør du?|Henter en voksen|Ser på til det er over / Er med på det|Å hente hjelp er ikke sladring. Det er å passe på.
23|♿|Ella sitter i rullestol og vil være med på sisten. Hva er lurt?|Finne en måte alle kan leke på|Si at hun må se på / Leke et sted hun ikke kommer|Regler kan endres, så alle kan være med.
23|🎂|Du skal ha bursdag. Hvem er det fint å passe ekstra på?|Den som sjelden blir bedt|Den som har dyrest sykkel / Den som roper høyest|Noen blir nesten aldri bedt. For dem betyr det mye.
23|💛|Hvor mange venner må man ha?|Det er ikke noe riktig tall.|Minst ti. / Akkurat to.|Noen har én god venn. Noen har mange.
34|💎|Alle mennesker er like mye **verdt**. Hva betyr det?|Ingen er viktigere enn andre.|Alle koster like mange kroner. / Alle ser helt like ut.|Det heter **menneskeverd**. Det gjelder alle, store og små.
34|🧒🏿|Zara er muslim, Hanna er jøde og Emil er kristen. Kan de være bestevenner?|Ja, venner kan tro på ulike ting.|Nei, venner må tro det samme. / Ja, men bare om sommeren.|Vennskap handler om å bry seg om hverandre.
34|🍲|Du skal ha pannekaker med bacon. Vennen din spiser ikke svin. Hva er snilt?|Ha annet pålegg også|Si at det er kylling / La være å si noe|Mange muslimer og jøder spiser ikke svin. Vi skal aldri lure noen med mat.
34|🗣️|Hva er forskjellen på å sladre og å si fra?|Å si fra er å hjelpe noen.|Å si fra er å få noen i trøbbel. / Det er ingen forskjell.|Hvis noen har det vondt, må en voksen få vite det.
34|🙊|Noen sier: «Vi leker ikke med ham, for han tror på noe rart.» Hva er rett å si?|«Han får være med oss.»|«Ja, vi går en annen vei.» / «Han får vente til i morgen.»|Ingen skal holdes utenfor på grunn av troen sin.
34|🤥|Vennen din spør om du liker tegningen. Du liker bare fargene. Hva kan du si?|«Fargene er skikkelig fine!»|«Den er stygg.» / «Jeg vil ikke svare deg.»|Vi kan være ærlige og snille på samme tid.
34|🎮|Vennen din får besøk av en annen. Du føler deg litt sjalu. Hva er lurt?|Spørre om dere kan leke alle tre|Si at vennen må velge / Ødelegge spillet|Vi eier ikke vennene våre. De kan ha flere venner.
34|🤝|Hva er **respekt**?|Å ta hensyn til andre|Å være redd for andre / Å være lik alle andre|Vi kan vise respekt, selv om vi er uenige.
45|👑|Omar liker å bli vekket med høy musikk. Søsteren liker det ikke. Hva sier den gylne regelen **egentlig**?|Tenk på hva hun ville like.|Vekk henne med høy musikk. / Vekk henne med kaldt vann.|Vi må prøve å se det fra den andres side.
45|👑|Kristne, muslimer, jøder, buddhister og hinduer har nesten den samme regelen. Hva viser det?|At mange er enige om hva som er godt|At noen har skrevet av leksene / At alle feirer de samme festene|Folk tror på ulike ting, men er enige om mye.
45|🌧️|To venner krangler om hvem som begynte. Hva hjelper mest?|Finne ut hvordan de blir venner igjen|Finne ut hvem som ropte høyest / Vente til de har glemt alt|Det viktigste er ikke hvem som begynte, men hvordan det slutter.
45|🧒🏼|Alle ler av en vits om Ali, men Ali ler ikke. Hva er rett å gjøre?|Si: «Nå holder det.»|Fortelle den en gang til / Si: «Ali tåler ingenting.»|Det er ikke moro når den det gjelder, blir lei seg.
45|🤫|Vennen din sier: «Noen slår meg. Du må ikke si det til noen.» Hva er rett?|Fortelle det til en trygg voksen|Holde det helt hemmelig / Slå tilbake for vennen|Vonde hemmeligheter skal vi ikke holde på. Da trenger vennen hjelp av en voksen. Barn kan også ringe 116 111.
45|🏆|Laget kan vinne hvis den minste sitter på benken. Hva er viktigst når vi leker sammen?|At alle får være med|At vi vinner hver gang / At den minste går hjem|Lek er for alle.
45|💎|Leo sier: «Jeg er verdt mer, for jeg løper fortest.» Hva er riktig?|Alle er like mye verdt.|Leo har rett om vinteren. / De som løper sakte, er mest verdt.|Vi er flinke til ulike ting. Verdien vår er den samme.`);
tips(VEN, [[/gylne/, "Hva hadde du likt at andre gjorde mot deg?"], [/vennlig|beste svaret|snilt/, "Hva hadde du blitt glad for å høre?"], [/rett|lurt/, "Hva gjør at begge får det bra?"]]);
const SAMTALE = { snakker: ["en som snakker", "Bare én snakker om gangen."], lytter: ["de andre", "De er stille og lytter."], ulike: ["ulike venner", "De tror på ulike ting, men sitter sammen."], ring: ["ringen", "I en ring kan alle se hverandre."], lys: ["lyset", "Et lys i midten gir ro."] };   // korte tekster til trykk på tegningen
const VENN1 = ["🤗 Trøste", "🤝 Dele", "👂 Lytte", "🙋 Spørre: Vil du være med?", "👏 Heie", "🔁 Bytte på", "🧑‍🏫 Hente hjelp", "💬 Si noe fint"], VENN0 = ["👊 Slå", "😜 Erte", "🤥 Lure", "🙈 Late som du ikke ser", "🚫 Si: Du får ikke være med", "📣 Røpe en hemmelighet", "🙄 Himle med øynene", "✋ Dytte i køen"];
const GYL = [["🍪", "At noen deler med meg", "Jeg deler med andre"], ["👂", "At noen hører på meg", "Jeg hører på andre"], ["🩹", "At noen trøster meg", "Jeg trøster andre"], ["🙋", "At jeg får være med", "Jeg lar andre være med"], ["🤥", "At ingen lurer meg", "Jeg snakker sant"], ["😜", "At ingen erter meg", "Jeg erter ikke andre"], ["🧸", "At ingen tar tingene mine", "Jeg spør før jeg låner"], ["🔁", "At noen venter på meg", "Jeg venter på andre"]];
const HVAFORST = [["🏃 Emil snubler", "🩹 Mia spør om det gikk bra", "🤗 Emil får hjelp opp", "⚽ De leker videre sammen"], ["🧒🏽 Noor står alene", "🙋 Leo spør om hun vil være med", "😊 Noor sier ja", "🎲 De spiller et spill"], ["😠 To barn krangler om en ball", "🛑 De stopper og puster", "💬 De blir enige om å bytte på", "⚽ Begge får spille"], ["🍞 Ali har glemt maten", "👀 Sara ser at han er sulten", "🤝 Sara deler matpakken sin", "🙏 Ali sier takk"]];
ferdighet({
  id: "kr1-vennskap", fag: "krle", trinn: 1, kap: "Du og jeg", navn: "Vennskap og den gylne regelen", ikon: "🤝", om: "Hva gjør en god venn? Lær en regel som finnes over hele verden.",
  forklar: () => [
    { t: "En god venn bryr seg om deg. Venner deler, lytter og trøster.", f: kort([["🤝", "dele"], ["👂", "lytte"], ["🤗", "trøste"]]) },
    { t: "Venner kan være **ulike**. De kan tro på ulike ting, spise ulik mat og se ulike ut.", f: BI("*samtale", 330) },
    { t: "Se på dem i ringen. **Trykk** på den som snakker. Hva gjør de andre?", f: F.bilde("samtale", { utforsk: SAMTALE }) },
    { t: "I mange religioner finnes **den gylne regelen**: Gjør mot andre det du vil at de skal gjøre mot deg.", f: kort([["🧒🏽", "deg"], "↔", ["👧🏻", "andre"]]) },
    { t: "Vil du at andre skal dele med deg? Da deler du med dem. **Enkelt!**", f: snakk([["🧒🏾", "Jeg liker å få være med."], ["👧🏼", "Da sier vi: Kom og lek!"]]) },
    { t: "Alle mennesker er **like mye verdt**. Ingen skal holdes utenfor.", f: bilder("🧒🏻 🧒🏽 🧒🏿 🧒🏼", 50, true) },
    { t: "Har noen det vondt? Blir noen plaget? Hent en **voksen**. Det er ikke å sladre. Det er å hjelpe.", f: kort([["😢", "vondt"], "→", ["🧑‍🏫", ["voksen", "gronn"]]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Hva hadde du likt at andre gjorde mot deg?", g = r.av(GYL), a2 = r.trekk(GYL.filter(x => x !== g), 2);
    if (n <= 2 && t < [.34, .2][n - 1]) return TO(r, "Hva gjør en god venn?", ["💛 God venn", "✋ Ikke en god venn"], VENN1, VENN0, r.hel(4, 5), (a, b) => ({ t: `En god venn kan «${liten1(ren(a[0]))}». «${ren(b[0])}» gjør andre lei seg.`, f: em("🤝", 58) }), "Tenk på en du er glad i å være sammen med.");
    if (n >= 2 && t < [0, .4, .3, .2, .14][n - 1]) return V(r, `Den gylne regelen: Du ønsker ${g[1].toLowerCase().replace("at ", "**at ").replace(/\bmeg\b/, "deg").replace(/\bjeg\b/, "du").replace(/\bmine\b/, "dine")}**. Hva gjør du da selv?`, stor1(g[2]) + ".", a2.map(x => stor1(x[2]) + "."), { t: `Gjør mot andre det du vil at de skal gjøre mot deg. Derfor: **${g[2]}.**`, f: em(g[0]) }, "Bytt plass: Det du vil ha selv, gir du til andre.", { fig: em(g[0], 56) });
    if (n >= 3 && t < [0, 0, .5, .4, .3][n - 1]) { const l = r.trekk(GYL.filter(x => x !== GYL[4] && x !== GYL[7]), n === 3 ? 3 : 4); return PA("Den gylne regelen: Finn det som hører sammen.", l.map(x => [`${x[0]} ${x[1]}`, x[2]]), { t: l.map(x => x[2] + ".").join(" "), f: bilder(l.map(x => x[0]).join(" ")) }, "Det du vil at andre skal gjøre, gjør du selv."); }
    if (n >= 2 && t < [0, .56, .62, .5, .38][n - 1]) { const l = r.av(HVAFORST), b = n === 2 ? l.slice(0, 3) : l; return RE("Hva skjer først? Sett i rekkefølge.", b, { t: `Først: ${ren(b[0])}. Til slutt: ${ren(b[b.length - 1])}.`, f: bilder(b.map(x => x.split(" ")[0]).join(" "), 40) }, "Hva må skje før noen kan hjelpe?"); }
    if (n >= 3 && t < [0, 0, .76, .64, .52][n - 1]) { const ja = r.trekk(VENN1, n === 5 ? r.hel(3, 4) : 3), nei = r.trekk(VENN0, n === 5 ? 3 : 2); return FL(r, r.av(["En ny elev begynner i klassen. Hva kan du gjøre? Velg alt som er vennlig.", "Vennen din har en dårlig dag. Hva kan du gjøre? Velg alt som er vennlig.", "Dere skal leke mange sammen. Hva passer? Velg alt som er vennlig."]), ja, nei, { t: `Vennlig er: ${og(ja.map(x => "«" + ren(x).replace(/\?$/, "?") + "»"))}.`, f: em("💛", 58) }, "Tenk på hvert ord for seg. Gjør det andre glade?"); }
    return SP(VEN, n, r, hint);
  }
});

const TAL = liste(`
12|🎁|Du får en gave. Hva er fint å si?|🙏 «Takk!»|😠 «Gi meg mer!» / 🤐 Ingenting|**Takk** viser at du er glad for det du fikk.
12|🥛|Du veltet melka til Mia uten å ville det. Hva sier du?|«Unnskyld! Jeg tørker opp.»|«Det var din egen feil, Mia!» / «Ha ha!»|Når noe går galt, sier vi **unnskyld** og hjelper til.
12|🚪|Noen holder døra åpen for deg. Hva sier du?|«Takk!»|«Unnskyld!» / «Gratulerer!»|De hjalp deg. Da passer det å takke.
12|🦶|Du tråkket på foten til Leo. Hva sier du?|«Unnskyld!»|«Takk for maten!» / «God natt!»|Det gjorde vondt for Leo. Da sier vi unnskyld.
12|🍝|Du er mett, og maten var god. Hva sier du?|«Takk for maten!»|«Unnskyld meg!» / «Ha det bra, dere!»|Noen har brukt tid på å lage maten.
12|🧤|Omar fant votten din. Hva føler du?|@glad|@sint / @redd|Du fikk hjelp. Da blir du glad og kan si takk.
12|🧱|Du ødela tårnet til Ella ved et uhell. Hva er fint å gjøre?|🏗️ Hjelpe til å bygge det opp|🏃 Løpe og gjemme seg / 😜 Rekke tunge|Når vi gjør det godt igjen, blir unnskyldningen ekte.
12|😢|Du sa noe dumt til Ali. Han gråter. Hva føler Ali?|@lei|@glad / @trott|Ord kan gjøre vondt. Da er det fint å si unnskyld.
12|🙋|Du vil låne en fargeblyant. Hva sier du?|«Kan jeg få låne den?»|«Gi meg den med en gang!» / «Den er min nå.»|Når vi spør, kan den andre bestemme selv.
12|🚌|Bussjåføren åpner døra, og du skal av. Hva kan du si?|«Takk for turen!»|«Endelig!» / «Unnskyld meg for alt!»|Vi kan takke alle som hjelper oss.
12|🩹|Hvem kan du takke når du har slått deg og fått plaster?|🧑‍⚕️ Den som hjalp|🪨 Den harde steinen / 🌧️ Regnet|Den som hjelper, blir glad for et takk.
12|🕊️|To venner har sagt unnskyld til hverandre. Hva skjer ofte da?|🎈 De blir venner igjen|🌩️ Det begynner å tordne / 🥶 De blir kalde|Et ekte unnskyld kan reparere mye.
23|🤲🏽|Mange muslimer sier «alhamdulillah». Det betyr omtrent «takk til Gud». Når passer det?|Når noe godt har skjedd|Når de har slått seg / Når de er sure på noen|I mange religioner finnes det måter å **takke** på.
23|🌾|Mange kirker pynter med grønnsaker om høsten. Hva takker de for?|maten fra jorda|nye sko / fint fyrverkeri|Kristne takker Gud for maten. Det heter **høsttakkefest**.
23|🙏|Hva kan en **bønn** før maten være?|Et takk til Gud for maten|En oppskrift på maten / En klage på maten|Noen takker Gud. Andre takker kokken. Mange gjør begge deler.
23|💛|Hva er å **tilgi**?|Å la noe være godt igjen|Å ta igjen med en gang / Å huske det i hundre år|Når vi tilgir, slutter vi å være sinte for det som skjedde.
23|🤥|Kim sier: «Unnskyld!» Men så gjør han det samme en gang til med vilje. Hva mangler?|Han mener det ikke.|Han sa det for lavt. / Han glemte å bukke.|Et ekte unnskyld betyr at vi prøver å slutte.
23|🧒🏼|Hva er vanskelig, men modig?|Å si «det var jeg»|Å skylde på hunden / Å gjemme det som er knust|Å innrømme en feil krever mot.
23|🫂|Må du gi en klem når du sier unnskyld?|Nei, bare hvis begge vil.|Ja, alltid. / Ja, hvis en voksen ser på.|Vi bestemmer over vår egen kropp. Ord og hjelp er nok.
23|🧈|Mamma var sint fordi Krishna hadde spist smøret. Så ga hun ham en klem. Hva gjorde hun?|Hun tilga ham.|Hun glemte navnet hans. / Hun takket for maten.|Hinduer forteller at moren var glad i ham, selv når han var rampete.
23|💌|Hvordan kan du takke uten å snakke?|Tegne et kort|Slå av lyset / Lukke øynene|En tegning, et smil eller en tommel opp er også takk.
34|🏺|Du knuste vasen til bestemor. Ingen så det. Hva er rett?|Å fortelle det til henne|Å si at vinden gjorde det / Å gjemme bitene under teppet|Bestemor kan stole på deg når du sier sannheten.
34|💬|Hvilket unnskyld er best?|«Unnskyld at jeg dyttet deg.»|«Unnskyld, men det var din feil.» / «Unnskyld, da. Er du fornøyd?»|Et godt unnskyld sier hva **du** gjorde galt.
34|⏳|Noor har sagt unnskyld, men Mia er fortsatt lei seg. Hva er lurt?|Gi Mia litt tid|Si at Mia er dum / Si unnskyld femti ganger på rad|Noen trenger tid før det er godt igjen.
34|📜|Mange jøder har en stor dag om høsten der de ber om **tilgivelse**. Hva gjør mange før den?|Sier unnskyld til andre|Pynter et stort juletre / Kaster farget pulver|Dagen heter **jom kippur**. Den er alvorlig og viktig.
34|🙏|Hvem kan vi takke?|Alle som hjelper oss|Bare dem vi kjenner godt / Bare de voksne|Vi kan takke renholderen, kokken, sjåføren, venner og familie.
34|✝️|Kristne ber ofte en bønn som heter **Fadervår**. Der ber de Gud om noe viktig. Hva?|Om å bli tilgitt|Om å vinne i lotto / Om å slippe lekser|I bønnen står det også at vi skal tilgi andre.
45|🧍|Sara sier unnskyld hele tiden, også når noen dytter **henne**. Hva kan du si?|«Du har ikke gjort noe galt.»|«Si det høyere!» / «Nå må du be om tilgivelse.»|Vi skal si unnskyld for det vi selv gjør, ikke for det andre gjør.
45|😠|Noen slår deg hver dag og sier unnskyld etterpå. Hva er rett?|Si det til en voksen|Late som det går bra / Si takk|Det er aldri din feil. En voksen skal hjelpe deg. Du kan også ringe 116 111.
45|🎁|Du får et par sokker. Du ønsket deg en ball. Hva er ærlig **og** snilt?|«Takk for at du tenkte på meg!»|«Jeg ville ikke ha dette.» / «Dette er det beste jeg vet i hele verden!»|Du kan takke for tanken bak gaven.
45|⚖️|Når er det lettest å tilgi?|Når den andre mener det på ekte|Når den andre ler av det som skjedde / Når den andre sier at det var din feil|Da skjønner vi at det ikke skal skje igjen.
45|🌍|Folk takker på hundrevis av språk. Hva viser det?|At takknemlighet finnes overalt|At noen har glemt norsk / At bare noen få er høflige|Å takke er viktig for mennesker i hele verden.
45|🌳|Kan man være takknemlig uten å tro på Gud?|Ja, for venner, mat og natur|Nei, det går ikke an / Ja, men bare i bursdager|Alle kan kjenne takknemlighet, uansett hva de tror på.
45|🔁|Emil har sagt unnskyld til Ida. Dagen etter snakker Ida stygt om det igjen. Har hun tilgitt ham?|Nei, ikke helt ennå|Ja, for hun snakker om det / Ja, for det er en ny dag|Når vi har tilgitt, trenger vi ikke å bruke det mot den andre.`);
tips(TAL, [[/sier du|kan du si|er fint å si|Hva kan du/, "Fikk du hjelp, eller gjorde du noe som gjorde vondt?"], [/tilgi/i, "Å tilgi er å la noe være godt igjen."]]);
sierHvem(TAL);
const TAKKSIT = ["🎁 Du får en gave", "🚪 Noen holder døra for deg", "🧤 Noen finner votten din", "🍲 Noen lager middag til deg", "👟 Noen knyter skoen din", "🖍️ Du får låne en fargeblyant", "💪 Noen hjelper deg med å bære", "📖 Noen leser for deg"], UNNSIT = ["🥛 Du velter glasset til noen", "🦶 Du tråkker på en fot", "✋ Du dytter noen", "🗯️ Du sier noe stygt", "🧱 Du ødelegger noe", "⏰ Du kommer for sent", "🖍️ Du tar noe uten å spørre", "🙈 Du glemmer et løfte"];
const TAKKSPR = [["🌷 Giitu", "nordsamisk"], ["🌻 Shukran", "arabisk"], ["🌼 Thank you", "engelsk"], ["🌹 Gracias", "spansk"], ["🌺 Danke", "tysk"], ["🌸 Dhanyavad", "hindi"], ["💐 Merci", "fransk"], ["🍀 Toda", "hebraisk"], ["⭐ Mahadsanid", "somali"]];
const UNNREK = [["👀 Se at noen er lei seg", "💬 Si: Unnskyld at jeg dyttet", "🩹 Hjelpe til", "🌱 Ikke gjøre det igjen"], ["💦 Glasset velter", "💬 Du sier unnskyld", "🧽 Dere tørker opp", "🥛 Vennen får ny melk"], ["😠 To venner krangler", "🤫 De puster rolig", "💬 Begge sier unnskyld", "⚽ De leker sammen igjen"], ["🧱 Tårnet faller", "🙋 Du sier: Det var jeg", "🏗️ Dere bygger sammen", "🏰 Tårnet står der igjen"]];
ferdighet({
  id: "kr1-takk", fag: "krle", trinn: 1, kap: "Du og jeg", navn: "Takk og unnskyld", ikon: "🙏", om: "To små ord som betyr mye. Lær også å takke på mange språk.",
  forklar: () => [
    { t: "**Takk** og **unnskyld** er små ord. Men de gjør stor forskjell.", f: kort([["🙏", ["takk", "gronn"]], ["🕊️", ["unnskyld", "bla"]]]) },
    { t: "Vi sier **takk** når noen gjør noe for oss.", f: snakk([["👦🏽", "Her er votten din!"], ["👧🏻", "Tusen takk!"]]) },
    { t: "Vi sier **unnskyld** når vi har gjort noe som ikke var greit. Si hva du gjorde.", f: snakk([["🧒🏾", "Unnskyld at jeg dyttet deg."], ["👧🏼", "Det er greit. Takk for at du sa det."]]) },
    { t: "Et godt unnskyld har tre deler: Si det. Hjelp til. Ikke gjør det igjen.", f: kort([["💬", "si"], "→", ["🩹", "hjelpe"], "→", ["🌱", ["slutte", "gronn"]]]) },
    { t: "Å **tilgi** er å la noe være godt igjen. Det kan ta litt tid. Det er lov.", f: kort([[fjes("sint"), "sint"], "→", ["⏳", "tid"], "→", [fjes("glad"), "venner"]]) },
    { t: "Mange takker **Gud** når de ber. Kristne, muslimer, jøder, sikher og hinduer har egne bønner. Andre takker bare hverandre.", f: bilder("⛪ 🕌 🕍 🛕 💛", 46, true) },
    { t: "Folk takker over hele verden. Prøv å si takk på samisk, arabisk og spansk!", f: kort([["🌷", "Giitu"], ["🌻", "Shukran"], ["🌹", "Gracias"]], { s: 18 }) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på hvordan den andre har det.";
    if (n <= 3 && t < [.34, .28, .14][n - 1]) return TO(r, "Skal du si takk eller unnskyld?", ["🙏 Takk", "🕊️ Unnskyld"], TAKKSIT, UNNSIT, r.hel(4, n < 3 ? 5 : 6), (a, b) => ({ t: `«${ren(a[0])}»: Da sier du **takk**. «${ren(b[0])}»: Da sier du **unnskyld**.`, f: kort([["🙏", ["takk", "gronn"]], ["🕊️", ["unnskyld", "bla"]]]) }), "Gjorde noen noe godt for deg? Eller gjorde du noe som ikke var greit?");
    if (n >= 2 && t < [0, .46, .36, .22, .14][n - 1]) { const l = r.av(UNNREK), b = n === 2 ? l.slice(0, 3) : l; return RE("Hvordan gjør vi det godt igjen? Sett i rekkefølge.", b, { t: `Først: ${ren(b[0])}. Så: ${ren(b[1])}. Til slutt: ${ren(b[b.length - 1])}.`, f: bilder(b.map(x => x.split(" ")[0]).join(" "), 40) }, "Hva må skje aller først?"); }
    if (n >= 3 && t < [0, 0, .56, .46, .4][n - 1]) { const l = r.trekk(TAKKSPR, n === 5 ? 4 : 3); if (n === 3 || r.sjanse(.4)) { const q = r.av(TAKKSPR); return V(r, `Hva betyr «${ren(q[0])}» på ${q[1]}?`, "takk", r.trekk(["hei", "god natt", "unnskyld", "ja", "ha det", "gratulerer"], 2), { t: `«${ren(q[0])}» er **takk** på ${q[1]}.`, f: kort([[q[0].split(" ")[0], ren(q[0])], "=", ["🙏", ["takk", "gronn"]]], { s: 18 }) }, "Tenk på det lille ordet vi sier når vi får noe."); } return PA("Hvilket språk takker de på? Finn par.", l.map(x => x), { t: l.map(x => `«${ren(x[0])}» er takk på ${x[1]}.`).join(" "), f: bilder(l.map(x => x[0].split(" ")[0]).join(" ")) }, "Begynn med et språk du har hørt før."); }
    if (n >= 3 && t < [0, 0, .66, .58, .52][n - 1]) { const ja = r.trekk(["Si hva du gjorde", "Mene det", "Hjelpe til", "Prøve å ikke gjøre det igjen", "Høre på den andre"], 3), nei = r.trekk(["Skylde på en annen", "Le av det", "Si «men det var din feil»", "Løpe vekk", "Kreve en klem"], n > 3 ? 3 : 2); return FL(r, "Hva hører med til et godt **unnskyld**? Velg alt som passer.", ja, nei, { t: `Et godt unnskyld: ${og(ja.map(x => x.toLowerCase()))}.`, f: kort([["💬", "si"], "→", ["🩹", "hjelpe"], "→", ["🌱", ["slutte", "gronn"]]]) }, "Hva hadde gjort deg glad igjen?"); }
    return SP(TAL, n, r, hint);
  }
});

const UNL = liste(`
12|🤔|Hva gjør vi når vi **undrer** oss?|💭 Lurer og tenker|😴 Sover / 🏃 Løper om kapp|Å undre seg er å tenke på noe vi lurer på.
12|👂|Noen forteller hva de tenker. Hva gjør du?|👂 Lytter|📢 Roper «feil!» / 🙉 Holder for ørene|Når vi lytter, lærer vi noe nytt.
12|🙋|Du lurer på noe. Hva kan du gjøre?|🙋 Spørre|🤐 Aldri si det / 🙈 Gjemme deg|Alle spørsmål er lov.
12|🌌|Hva kan vi se på når vi undrer oss over verdensrommet?|⭐ stjernene|🧦 sokkene / 🥄 skjeene|Mennesker har alltid sett opp og lurt.
12|💬|Mia tenker noe helt annet enn deg. Hva kan du si?|«Hvorfor tenker du det?»|«Nå tar du helt feil!» / «Vær stille, du!»|Vi kan tenke ulikt og være venner.
12|🌱|Hva kan vi undre oss over når vi ser et lite frø?|🌳 At det kan bli et tre|📺 At det er på TV / 🧊 At det er laget av is|Små ting kan være store under.
12|👶|«Hvor kom jeg fra?» Hvem lurer på slikt?|🧒 barn og voksne|🐟 fiskene i sjøen / 🤖 alle roboter|Mennesker har lurt på det til alle tider.
12|🔦|Du lurer på hva som er i den mørke boden. Hvordan finner du det ut?|🔦 Går inn med en voksen og ser|🎲 Kaster terning / 🥁 Spiller tromme|Noen ting finner vi ut ved å se etter.
12|🗣️|Hvem får si hva de tenker i en samtalering?|Alle som vil|Bare den største / Bare læreren|I ringen er alle tanker velkomne.
12|⏰|To barn vil snakke på likt. Hva er lurt?|🔁 Bytte på|📢 Rope begge to / 🤐 Aldri snakke mer|Vi hører best når én snakker om gangen.
12|🪶|Hvorfor sender noen ringer rundt en fjær eller en stein når de snakker sammen?|Den som holder den, får snakke.|Den som holder den, må gå. / Den som mister den, taper.|Da vet alle hvem som har ordet.
12|🌈|Mia ser en regnbue og sier «Å!» Hva føler hun?|@over|@sint / @trott|Når vi ser noe vakkert, kan vi bli overrasket og glade.
23|🤔|Hvilket spørsmål kan vi undre oss over lenge?|Hva er en god venn?|Hvor mange fingrer har jeg? / Hva heter læreren?|Fingrene kan vi telle. Men om en god venn kan vi tenke mye.
23|📏|Hvilket spørsmål kan vi finne svar på ved å måle?|Hvor høy er døra?|Hva er lykke? / Er det alltid lurt å dele?|Med et målebånd får vi et tall.
23|📖|Hvilket ord bruker vi når vi gir en **grunn**?|fordi|men ikke / plutselig|«Jeg tror det, **fordi** …» Da forstår andre hvordan vi tenker.
23|💡|Hvilken setning har en **grunn**?|«Vi bør dele, fordi da får alle noe.»|«Vi bør dele, og ferdig med det!» / «Dele, dele, dele!»|Etter «fordi» kommer grunnen.
23|🔄|Leo sa først ja. Så hørte han på Noor og sa nei. Er det lov?|Ja, vi kan skifte mening.|Nei, det er juks. / Nei, bare voksne kan det.|Når vi får gode grunner, kan vi tenke nytt.
23|🌍|Folk har ulike svar på hvordan verden ble til. Hva er fint å gjøre?|Høre på hverandre|Si at de andre er dumme / Slutte å snakke sammen|Religioner har fortellinger. Forskere har også en forklaring. Vi kan lære om alle.
23|🕊️|«Hva skjer når vi dør?» Hva er sant om det spørsmålet?|Folk tror ulike ting.|Alle har samme svar. / Ingen har tenkt på det.|Noen tror på en himmel. Noen tror at vi fødes på nytt. Noen tror at livet er slutt.
23|🙏|Zara tror på Gud. Emil gjør det ikke. Hva er sant?|De kan snakke fint sammen om det.|De må krangle til én vinner. / De kan ikke gå i samme klasse.|Vi kan tro ulikt og ha respekt for hverandre.
34|🧸|Bamsen har fått nye øyne, nye ører og ny nese. Emil sier: «Det er samme bamse!» Hvilken grunn passer?|«Jeg har hatt den hele tiden.»|«Den har jo nesten bare nye deler.» / «Den lukter ikke som før.»|Grunnen må støtte det Emil mener.
34|🧸|Bamsen har fått nye øyne, nye ører og ny nese. Mia sier: «Det er en ny bamse!» Hvilken grunn passer?|«Alle delene er jo nye.»|«Den har det samme navnet som før.» / «Den sover i samme seng.»|Grunnen må støtte det Mia mener.
34|🌳|Et frø blir et stort tre. Sara sier: «Det er det samme hele tiden.» Hvilken grunn passer?|«Treet vokste fra frøet.»|«Treet er mye større.» / «Treet har fått blader.»|Grunnen må støtte det Sara mener.
34|🐜|Ali sier: «Maur er også viktige.» Hvilken grunn passer?|«De rydder i skogen.»|«De er så små.» / «Jeg så en i går.»|En god grunn forklarer **hvorfor** maur er viktige.
34|🎭|Olav sier: «Det er lov å være lei seg på en fest.» Hvilken grunn passer?|«Alle følelser er lov.»|«Det er både kake og brus der.» / «Festen er jo på lørdag.»|En god grunn forklarer hvorfor.
34|🍎|Det er ett eple og to barn. Ida sier: «Vi bør dele.» Hvilken grunn passer?|«Da får begge litt.»|«Eplet er rødt.» / «Jeg så det først.»|Grunnen forklarer hvorfor det er bra å dele.
34|❓|Hva er forskjellen på å **vite** og å **tro**?|Det vi vet, kan vi sjekke.|Det vi tror, er alltid feil. / Det er ingen forskjell.|Jeg vet at det er tirsdag. Jeg tror at det blir sol. Å tro på Gud er å stole på noe man ikke kan måle.
45|🌌|Hinduer, kristne og samer har ulike fortellinger om hvordan verden ble til. Hvorfor finnes det så mange?|Folk overalt har lurt på det.|Noen har kopiert feil. / Bare én var våken da det skjedde.|Mennesker har undret seg i tusenvis av år.
45|🐟|Omar sier: «Alle dyr kan svømme, for gullfisken min kan det.» Hva er galt med grunnen?|Ett dyr viser ikke at alle kan.|Gullfisker kan ikke svømme. / Omar har ikke lov til å ha fisk.|Én ting er ikke nok til å si noe om alle.
45|💰|Kan man være rik uten penger? Hanna sier ja. Hva mener hun kanskje?|Man kan ha mange gode venner.|Man kan ha hull i lomma. / Man kan ha en tom sparegris.|«Rik» kan bety mer enn penger.
45|🪞|Du kan ikke se vennskap. Hvordan vet du at det finnes?|Vi merker det på det vi gjør.|Vi kan veie det på en vekt. / Vi kan kjøpe det på butikken.|Noe er ekte, selv om vi ikke kan ta på det.
45|⚖️|«Er det rettferdig at alle får likt?» Kim svarer: «Ikke alltid.» Hvilken grunn passer?|«Noen trenger mer enn andre.»|«Alle har jo helt like tallerkener.» / «Jeg liker best tallet fire.»|En god grunn viser et eksempel der svaret passer.
45|🗣️|I en samtale sier Adam: «Du tar feil, fordi du er liten.» Hvorfor er det en dårlig grunn?|Små kan også tenke godt.|Adam snakket altfor lavt. / Adam brukte ordet «fordi».|Vi skal svare på **tanken**, ikke på personen.
45|🔍|Hva hjelper mest når to er uenige i en samtale?|Å spørre: «Hva mener du?»|Å si det samme enda høyere / Å begynne å snakke om noe annet|Kanskje de mener det samme med ulike ord.
12|🐌|Du ser en snegle og lurer på hvordan den bærer huset sitt. Hva gjør du?|💭 undrer meg|😡 blir sint / 😴 sovner|Når du lurer på noe, **undrer** du deg.
12|📏|Hvordan finner vi ut hvor høy du er?|📏 Vi måler|🎵 Vi synger / 🍰 Vi baker|Noen spørsmål kan vi måle oss fram til.
12|🔢|Hvordan finner vi ut hvor mange epler det er i kurven?|🔢 Vi teller|😴 Vi drømmer / 🎨 Vi maler|Noen spørsmål kan vi telle oss fram til.
12|💡|Hanna får en god idé av det Leo sa. Hva kan hun si?|«Takk, det var smart!»|«Det var min idé!» / «Nå må du tie.»|Vi får nye tanker når vi tenker sammen.
12|🤷|Du vet ikke hva du mener ennå. Hva er lov å si?|«Jeg må tenke litt til.»|«Da går jeg min vei.» / «Alle andre tar feil.»|Det er helt greit å ikke vite.
5|🦋|«Hvorfor finnes sommerfugler?» Hvilket svar er et **undringssvar**, og ikke noe vi kan måle?|«For at verden skal være vakker.»|«Vingene er fire centimeter.» / «Den har seks bein.»|Bein og vinger kan vi telle og måle. Hvorfor noe finnes, kan vi undre oss over.
5|🧠|Hvilket spørsmål får oss til å tenke **mest**?|«Kan man være modig og redd samtidig?»|«Hvor mange bokser er det i skapet?» / «Hvilken dag er det i morgen?»|De to andre har ett kort svar.
5|🌅|Emil sier: «Sola står opp fordi hanen galer.» Hva kan du spørre om?|«Hva om hanen sover?»|«Hva heter hanen din?» / «Hvor mange egg er det?»|Sola står opp uansett. Et godt spørsmål hjelper oss å se om grunnen holder.
5|💬|Hvilket svar viser at Noor har **lyttet** til Kim?|«Du sa at det var urettferdig. Hvorfor?»|«Jeg har en ny sykkel, jeg.» / «Hva skal vi spise til middag i dag?»|Noor bruker det Kim har sagt, og spør videre.
5|🙏|Barna snakker om Gud. Én tror, én tror ikke, og én vet ikke. Hvem får være med å snakke?|alle tre|bare den som tror / bare den som ikke vet|I en samtale er det plass til alle.`);
tips(UNL, [[/grunn/i, "Prøv å si «fordi» foran svaret. Passer det?"], [/Hva kan du si|er lurt|gjør du/, "Hva gjør at alle tør å si noe?"]]);
const FINNUT = ["🕷️ Hvor mange bein har en edderkopp?", "📏 Hvor lang er pulten?", "🌡️ Hvor varmt er det ute?", "🧦 Hvor mange sokker har jeg?", "🕒 Når ringer det ut?", "🥚 Hvor lenge koker egget?", "🐕 Hva heter hunden til naboen?", "🍎 Hva koster et eple?"], UNDRE = ["💛 Hva er kjærlighet?", "🌟 Hva gjør en dag god?", "🙏 Finnes Gud?", "🤝 Hva er en god venn?", "😌 Hva er lykke?", "⚖️ Hva er rettferdig?", "🌌 Hvorfor finnes verden?", "🕊️ Hva skjer når vi dør?"];
const SAMJA = ["👂 Lytte til den som snakker", "✋ Vente på tur", "❓ Spørre: Hva mener du?", "💡 Si «fordi» og en grunn", "🔄 Skifte mening", "🤔 Tenke seg om", "👍 Si: Det var en fin tanke"], SAMNEI = ["📢 Rope høyest", "😂 Le av svaret", "✂️ Avbryte", "🙄 Himle med øynene", "🚫 Si: Dumt spørsmål!", "🙉 Holde for ørene"];
const GRUNN = [["Vi bør si unnskyld", "fordi noen ble lei seg"], ["Vi bør passe på dyr", "fordi de også kan ha det vondt"], ["Vi bør dele kaka", "fordi alle er sultne"], ["Vi bør vente på tur", "fordi alle vil bli hørt"], ["Vi bør holde det vi lover", "fordi andre stoler på oss"], ["Vi bør plukke søppel", "fordi naturen skal være fin"]];
ferdighet({
  id: "kr1-undring", fag: "krle", trinn: 1, kap: "Du og jeg", navn: "Vi undrer oss", ikon: "🤔", om: "Noen spørsmål kan vi telle oss fram til. Andre kan vi tenke på hele livet.",
  forklar: () => [
    { t: "Har du ligget og sett på stjernene og lurt? Da har du **undret** deg.", f: bilder("🧒🏽 💭 🌌", 56, true) },
    { t: "Noen spørsmål kan vi **finne ut**. Vi kan telle, måle eller se etter.", f: kort([["🕷️", "telle"], ["📏", "måle"], ["🔍", "se etter"]], { s: 19 }) },
    { t: "Andre spørsmål kan vi **undre oss** over. Hva er en god venn? Der kan folk svare ulikt.", f: snakk([["👧🏿", "En som trøster meg."], ["👦🏻", "En som får meg til å le."], ["🧒🏽", "En som er snill mot alle."]]) },
    { t: "Når du sier hva du tenker, kan du si **fordi**. Da får vi høre grunnen din.", f: kort([["💬", "Jeg tror"], "→", ["💡", ["fordi", "gronn"]]]) },
    { t: "I en samtale sitter vi i ring. Én snakker, og de andre lytter. **Trykk** og se.", f: F.bilde("samtale", { utforsk: SAMTALE }) },
    { t: "Det er lov å være uenig, og det er lov å skifte mening. Det er ikke lov å le av andres tanker.", f: snakk([["🧒🏾", "Jeg mener noe annet."], ["👧🏼", "Fortell! Hvorfor det?"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på hva som skjer i en god samtale.";
    if (n <= 2 && t < [.2, .1][n - 1]) { const x = r.av([["snakker", "den som snakker nå", "Snakkeboblen viser hvem som snakker."], ["lys", "lyset i midten", "Lyset står midt i ringen."], ["lytter", "en som lytter", "De andre er stille og hører etter."]]); return TR("samtale", x[0], `Barn og voksne snakker sammen i ring. Trykk på **${x[1]}**.`, x[2], "Se på hele ringen. Hvem har snakkeboblen?", { uten: x[0] === "lytter" ? ["ulike", "ring"] : undefined }); }
    if (n <= 3 && t < [.5, .42, .24][n - 1]) return TO(r, n === 1 ? "Kan vi telle eller måle det? Eller kan vi undre oss over det?" : "Kan vi finne det ut, eller må vi undre oss?", ["🔍 Finne ut", "🤔 Undre oss"], FINNUT, UNDRE, r.hel(4, n < 3 ? 4 : 6), (a, b) => ({ t: `«${ren(a[0])}» kan vi **finne ut**. «${ren(b[0])}» kan folk svare ulikt på. Det kan vi **undre** oss over.`, f: bilder("🔍 🤔", 56) }), "Kan du telle, måle eller spørre noen som vet det?");
    if (n >= 2 && t < [0, .64, .44, .26, .16][n - 1]) return TO(r, "Hva passer i en god samtale?", ["👍 Passer", "✋ Passer ikke"], SAMJA, SAMNEI, r.hel(4, n < 3 ? 4 : 6), (a, b) => ({ t: `«${ren(a[0])}» hjelper samtalen. «${ren(b[0])}» gjør at andre ikke tør å si noe.`, f: BI("*samtale", 240) }), "Hva gjør at alle tør å si hva de tenker?");
    if (n >= 3 && t < [0, 0, .62, .46, .36][n - 1]) { const l = r.trekk(GRUNN, n === 3 ? 3 : 4); return PA("Hvilken grunn passer? Finn par.", l, { t: l.map(x => `${x[0]}, **${x[1]}**.`).join(" "), f: em("💡", 58) }, "Les hele setningen med «fordi». Gir den mening?"); }
    if (n >= 4 && t < [.6, .5][n - 4]) { const ja = r.trekk(UNDRE, n === 4 ? 2 : 3), nei = r.trekk(FINNUT, 3); return FL(r, "Hvilke spørsmål kan vi **undre** oss over, fordi folk svarer ulikt? Velg alle.", ja, nei, { t: `${ja.map(ren).join(" ")} Der finnes det ikke ett svar som alle er enige om. De andre kan vi telle, måle eller finne ut.`, f: em("🤔", 58) }, "Hvilke spørsmål kan du **ikke** svare på med et tall?"); }
    return SP(UNL, n, r, hint);
  }
});
}
