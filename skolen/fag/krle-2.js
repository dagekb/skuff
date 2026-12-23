/* Stjernereisen: KRLE 2. trinn. Fortellinger, gudshus, høytider, rett og galt, og undring. */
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
  "navn.barn": ["navnefest", 118, 86, 156, 140], "dap.vann": ["dap", 142, 132, 130, 110], "dap.lys": ["dap", 288, 146, 78, 76],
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
   FORTELLINGER FRA BIBELEN
   ============================================================ */
const DAG = [["lys og mørke", "Gud sa: «Bli lys!» Lyset og mørket ble til dag og natt.", "☀️", "lyset"], ["himmel og hav", "Himmelen kom over havet.", "☁️", "himmelen"], ["jord og planter", "Jorda ble tørr. Gress, blomster og trær vokste fram.", "🌳", "trærne"], ["sol, måne og stjerner", "Sola lyser om dagen. Månen og stjernene lyser om natta.", "🌙", "månen"], ["fisker og fugler", "Havet ble fullt av fisk, og lufta ble full av fugler.", "🐟", "fiskene"], ["dyr og mennesker", "Dyrene på land kom. Til slutt kom menneskene.", "🐘", "elefanten"], ["hvile", "Alt var ferdig og godt. Da hvilte Gud.", "😌", "hviledagen"]];
const TALLO = ["første", "andre", "tredje", "fjerde", "femte", "sjette", "sjuende"];
const DTING = [["☀️ sola", 3], ["🌙 månen", 3], ["⭐ stjernene", 3], ["🌳 trærne", 2], ["🌷 blomstene", 2], ["🌿 gresset", 2], ["🍎 frukttrærne", 2], ["🐟 fiskene", 4], ["🐳 hvalen", 4], ["🦅 ørnen", 4], ["🦜 papegøyen", 4], ["🦁 løven", 5], ["🐘 elefanten", 5], ["🐑 sauen", 5], ["👫 menneskene", 5]];
const SKL = liste(`
12|📖|Hvor står fortellingen om de sju dagene?|📖 i Bibelen|📒 i en kokebok / 🗺️ på et kart|Den står helt først i **Bibelen**.
12|¤skapelsen:d1|Hva kom på den første dagen?|💡 lyset|🐘 elefantene / 🐟 fiskene|Bibelen forteller at Gud sa: «Bli lys!»
12|¤skapelsen:d7|Hva gjorde Gud på den sjuende dagen?|😌 Hvilte|🏃 Løp / 🌳 Plantet flere trær|Alt var ferdig. Da **hvilte** Gud.
12|¤skapelsen:d5|Hva kom på den femte dagen?|🐟 fisker og fugler|🌞 sol og måne / 🌷 blomster og trær|Havet og lufta ble fulle av liv.
12|¤skapelsen:d4|Hva lyser om natta?|🌙 månen og stjernene|☀️ sola / 🌳 trærne|Bibelen forteller at de kom på den fjerde dagen.
12|🌍|Hvem har skapt verden, ifølge Bibelen?|Gud|Noa / en konge|Kristne og jøder leser i sine hellige bøker at **Gud** skapte verden.
12|💬|Hva sier Gud i Bibelen om det han har skapt?|«Det er godt.»|«Det er feil.» / «Det er kjedelig.»|Det står mange ganger i fortellingen at det var **godt**.
12|👫|Hva het de to første menneskene i Bibelen?|Adam og Eva|Maria og Josef / Noa og Moses|Bibelen forteller at de to første het **Adam** og **Eva**.
12|🌳|Hvor bodde Adam og Eva først?|🌳 i en vakker hage|🏰 i et slott / 🧊 på en isbre|Hagen heter **Edens hage**. Der var det trær med god frukt.
12|7️⃣|Hvor mange dager er det i fortellingen om skapelsen?|sju|to / hundre|Seks dager med å skape, og én dag med hvile. Det er **sju**, som i en uke.
23|🗓️|Hva har vi i dag som ligner på de sju dagene?|En uke med sju dager|En måned med tretti dager / Et år med fire årstider|Seks dager og en hviledag blir en **uke**.
23|🛋️|Hvilken dag er mange kristnes hviledag?|søndag|tirsdag / torsdag|Mange kristne hviler på **søndag**, dagen da de tror at Jesus ble levende igjen. Mange jøder hviler på lørdag.
23|¤skapelsen:d3|Hva måtte komme før dyrene, så de hadde noe å spise?|🌿 plantene|🏠 husene / 🚗 bilene|Plantene kom på den tredje dagen. Dyrene på land kom på den sjette.
23|🤲|Hva ba Gud menneskene om å gjøre med jorda?|🌱 Ta vare på den|🗑️ Kaste søppel på den / 🙈 Glemme den|Bibelen forteller at menneskene fikk ansvar for dyr og planter.
23|✡️|Hvem har også fortellingen om skapelsen i sin hellige bok?|jøder|buddhister / hinduer|Fortellingen står først i **Toraen**, boka til jødene.
23|🌍|Hva betyr det å **skape** noe?|Å lage noe nytt|Å gjemme noe bort / Å låne noe av andre|Du kan også skape: en tegning, en sang eller et sandslott.
34|🪷|Mange hinduer forteller om guden **Brahma**. Hvor satt han da verden ble til?|🪷 i en lotusblomst|🌵 i en kaktus / 🌲 i et grantre|En **lotus** er en vakker blomst som vokser i vann.
34|🪵|I de gamle norrøne fortellingene ble de første menneskene laget av to trær. Hva het de?|Ask og Embla|Adam og Eva / Rama og Sita|Folk fortalte dette i Norge før landet ble kristent.
34|🔭|Hva gjør forskere når de vil vite hvordan verden ble til?|Ser på stjernene og måler|Gjetter med lukkede øyne / Spør en konge|Forskere har funnet ut at verdensrommet er nesten 14 milliarder år gammelt.
34|💭|Mange kristne tror på både skapelsen og det forskerne finner ut. Hvordan kan de det?|De mener at Gud står bak alt sammen.|De har glemt fortellingen. / De har aldri møtt en forsker.|Noen kristne leser fortellingen ord for ord. Andre leser den som et bilde.
34|🌅|Bibelen forteller: «Gud så at det var godt.» Hvilken følelse passer til det?|@glad|@sint / @redd|Når vi har laget noe fint, blir vi glade.
34|🎶|Kristne synger ofte om skaperverket. Hva takker de for?|🌍 naturen og livet|🧦 nye sokker / 📺 TV-en|**Skaperverket** er alt som finnes i naturen.
45|🌍|Kristne, hinduer og folk i vikingtiden har ulike fortellinger om starten. Hva er likt?|De svarer på hvor alt kommer fra.|De handler om de samme menneskene. / De er skrevet av samme person.|Mennesker har alltid lurt på det.
45|🧒🏽|Kim sier: «Jeg tror ikke på Gud. Jeg tror på det forskerne sier.» Hva er fint å svare?|«Fortell! Hva sier de?»|«Da kan vi ikke leke.» / «Det er forbudt.»|Vi kan være nysgjerrige på det andre tenker.
45|☀️|Lyset kom på den første dagen, men sola på den fjerde. Hva kan vi gjøre når noe i en fortelling er rart?|Undre oss og spørre|Rive ut siden / Le av dem som forteller|Folk har undret seg over dette i mange hundre år.
45|🛋️|Hvorfor tror du jøder og kristne har en egen **hviledag**?|I fortellingen hvilte Gud på den sjuende dagen.|Butikkene hadde ikke mer mat. / Det regnet alltid den dagen, så ingen kunne jobbe ute.|Hviledagen minner dem om skapelsen.
45|🌱|Hvis noen tror at jorda er en gave fra Gud, hva blir viktig da?|Å passe på den|Å bruke den opp / Å selge den|En gave tar vi godt vare på.
45|🖼️|Emil har laget en tegning i mange timer. Noen krøller den sammen. Hvordan ligner det på å ødelegge naturen?|Noe fint som noen er glad i, blir borte.|Begge deler gjør papir billigere. / Begge deler er lett å fikse igjen.|Mange troende sier at naturen er laget av Gud. Derfor blir de lei seg når den ødelegges.
45|📜|I hvilken rekkefølge kom dette i fortellingen i Bibelen?|lys, planter, mennesker|mennesker, lys, planter / planter, mennesker, lys|Lyset kom først. Menneskene kom på den sjette dagen.
45|🧡|Bibelen sier at mennesket er skapt i Guds bilde. Hva tenker mange kristne da?|Alle er like mye verdt.|Alle ser helt like ut. / Bare konger er viktige.|Derfor skal vi behandle alle godt.`);
tips(SKL, [[/dag/, "Tell deg gjennom ukedagene i fortellingen."], [/svare|gjøre når/, "Hva er vennlig og nysgjerrig?"]]);
ferdighet({
  id: "kr2-skapelsen", fag: "krle", trinn: 2, kap: "Fortellinger fra Bibelen", navn: "Hvordan verden ble til", ikon: "🌍", om: "Sju dager i Bibelen, og litt om hva andre forteller.",
  forklar: () => [
    { t: "Hvor kommer alt fra? Mennesker har alltid lurt på det. **Bibelen** begynner med en fortelling om det.", f: bilder("🌌 🌍 🤔", 56, true) },
    { t: "Bibelen forteller: Først var det helt mørkt. Så sa Gud: «Bli **lys**!» Det var den første dagen.", f: BI("skapelsen:d1", 260) },
    { t: "Så kom **himmel og hav**, så **jord og planter**, og så **sol, måne og stjerner**.", f: rad([["skapelsen:d2", "2. dag"], ["skapelsen:d3", "3. dag"], ["skapelsen:d4", "4. dag"]]) },
    { t: "Så kom **fisker og fugler**. Til slutt kom **dyrene og menneskene**.", f: rad([["skapelsen:d5", "5. dag"], ["skapelsen:d6", "6. dag"]]) },
    { t: "Gud så at alt var godt. På den sjuende dagen **hvilte** Gud.", f: BI("skapelsen:d7", 260) },
    { t: "**Trykk** på bildene, og hør om hver dag.", f: F.bilde("skapelsen", { utforsk: { d1: ["første dag", "Gud sa: «Bli lys!» Og det ble lys."], d2: ["andre dag", "Himmelen kom over havet."], d3: ["tredje dag", "Jorda ble tørr, og plantene vokste."], d4: ["fjerde dag", "Sola, månen og stjernene kom."], d5: ["femte dag", "Fisker svømte, og fugler fløy."], d6: ["sjette dag", "Dyrene og menneskene kom."], d7: ["sjuende dag", "Alt var ferdig. Da hvilte Gud."] } }) },
    { t: "Andre forteller noe annet. Mange hinduer forteller om guden **Brahma** i en lotusblomst. Vikingene fortalte om **Ask og Embla**.", f: kort([["🪷", "Brahma"], ["🪵", "Ask, Embla"]], { s: 19 }) },
    { t: "**Forskere** ser på stjernene. De har funnet ut at verdensrommet er nesten 14 milliarder år gammelt.", f: bilder("🔭 ✨ 🌌", 56, true) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på bildene av de sju dagene.", i = r.hel(0, 6), D = DAG[i], f = `skapelsen:d${i + 1}`, a2 = r.trekk([0, 1, 2, 3, 4, 5, 6].filter(x => x !== i), 2);
    const uke = a => rad(a.map(k => [`skapelsen:d${k + 1}`, `${k + 1}. dag`]), { anim: false, maks: 110 });
    if (n <= 2 && t < [.45, .26][n - 1]) { if (r.sjanse(.5)) return V(r, `Bibelen forteller: ${D[1]} Hvilket bilde passer?`, "¤" + f, a2.map(k => `¤skapelsen:d${k + 1}`), { t: `Det var den **${TALLO[i]}** dagen: ${D[0]}.`, f: BI(f, 240) }, "Hør hva som kom den dagen, og se etter det på bildene."); return V(r, "Hva kom denne dagen?", `${D[2]} ${D[0]}`, a2.map(k => `${DAG[k][2]} ${DAG[k][0]}`), { t: D[1], f: BI(f, 240) }, "Hva ser du på bildet?", { fig: BI(f, 260) }); }
    if (n >= 2 && n <= 4 && t < [0, .46, .28, .24][n - 1]) { const a = r.trekk([0, 1, 2, 3, 4, 5, 6], n + 1 > 4 ? 5 : n + 1).sort(); return RE("Bibelen forteller om dagene. Hva kom først? Sett i rekkefølge.", a.map(k => `¤skapelsen:d${k + 1} ${DAG[k][0]}`), { t: `Rekkefølgen er: ${a.map(k => DAG[k][0]).join(", så ")}.`, f: uke(a) }, "Lyset kom først. Hvilen kom sist."); }
    if (n >= 3 && t < [0, 0, .46, .44, .2][n - 1]) {
      const etter = n > 3 && r.sjanse(.5), j = etter ? r.hel(0, 5) : r.hel(0, 6), q = etter ? j + 1 : j, ut = r.trekk([0, 1, 2, 3, 4, 5, 6].filter(k => k !== q && !(etter && k === j)), 2), los = { t: `Dag ${q + 1}: ${DAG[q][0]}. ${DAG[q][1]}`, f: uke(etter ? [j, q] : [q]) };
      if (n > 3 && !etter) return V(r, `Hvilken dag passer: ${DAG[q][0]}?`, `${TALLO[q]} dag`, ut.map(k => `${TALLO[k]} dag`), los, "Tell deg gjennom fortellingen fra starten.");
      return V(r, etter ? `I fortellingen: Hva kom rett **etter** ${DAG[j][0]}?` : `Hva kom på den **${TALLO[q]}** dagen?`, DAG[q][0], ut.map(k => DAG[k][0]), los, "Tell deg gjennom fortellingen fra starten.");
    }
    if (n >= 2 && t < [0, .62, .62, .6, .36][n - 1]) { const par = r.av([[3, 2], [4, 5], [2, 4], [3, 4], [2, 5]]), k = r.bland(par), A = r.trekk(DTING.filter(x => x[1] === k[0]), n < 3 ? 2 : 3), B = r.trekk(DTING.filter(x => x[1] === k[1]), 2); return SO(r, "Når kom det, i fortellingen i Bibelen?", k.map(q => `${TALLO[q]} dag`), r.bland([...A.map(x => [x[0], 0]), ...B.map(x => [x[0], 1])]), { t: k.map(q => `På den ${TALLO[q]} dagen kom ${DAG[q][0]}.`).join(" "), f: uke(k) }, "Hva hører til jorda, himmelen, havet og lufta?"); }
    if (n === 5 && t < .52) { const l = r.trekk([["¤=kristendom kristne", "Gud skapte verden på seks dager og hvilte"], ["¤=hinduisme hinduer", "Brahma satt i en lotusblomst"], ["🪓 vikingene", "de første menneskene ble laget av to trær"], ["🔭 forskere", "verdensrommet er nesten 14 milliarder år"]], 4); return PA("Hvem forteller hva om starten? Finn par.", l, { t: "Folk har svart ulikt på spørsmålet om hvor alt kommer fra. Vi kan lære om alle svarene.", f: em("🌍", 58) }, "Begynn med dem som måler og ser på stjernene."); }
    return SP(SKL, n, r, hint);
  }
});

const NOL = liste(`
12|¤noa.ark|Hva het den store båten til Noa?|arken|kano / ferge|Båten heter **Noas ark**.
12|¤noa.par|Hvor mange kom det av hvert dyr?|to|ti / null|Bibelen forteller at det kom **to** av hvert dyr.
12|🌧️|Hvorfor trengte Noa en båt?|🌊 Det kom en stor flom|🎣 Han ville fiske / 🏁 Han skulle delta i et løp|Bibelen forteller at det regnet så mye at vannet dekket alt.
12|¤noa.due|Hvilken fugl fløy ut for å lete etter land?|🕊️ en due|🐧 en pingvin / 🦚 en påfugl|Bibelen forteller at Noa sendte ut en **due**.
12|🕊️|Hva hadde duen til Noa med seg i nebbet?|🌿 en grein|🐟 en fisk / 🍓 et jordbær|Duen kom med et blad fra et **oliventre**. Da visste Noa at det fantes land.
12|🌤️|Hva kom på himmelen til slutt i fortellingen om Noa?|🌈 en regnbue|🎆 fyrverkeri / 🎈 ballonger|Bibelen forteller at regnbuen er tegnet på et løfte fra Gud.
12|🌧️|Hvor lenge regnet det i fortellingen om Noa?|40 dager og 40 netter|bare en liten formiddag / hundre dager og en time|Bibelen forteller at det regnet i **40** dager og 40 netter.
12|🐘|Hvem var med i Noas båt sammen med dyrene?|🫂 familien til Noa|👮 politiet / 🧑‍🚀 en astronaut|Noa, kona og sønnene med konene sine var med.
12|🔨|Hva var arken til Noa bygd av?|🪵 tre|🧊 is / 📄 papir|Noa bygde båten av **tre**.
12|¤noa.ark|Hvem ba Noa om å bygge en båt, i fortellingen?|Gud|naboen / et av dyrene|Bibelen forteller at **Gud** snakket til Noa.
12|🌈|Dyrene i arken fikk gå ut på land igjen. Hva følte de kanskje?|@glad|@sint / @redd|Endelig kunne de løpe fritt!
23|🌈|Hva er regnbuen et tegn på i fortellingen om Noa?|Et løfte fra Gud|At det er bursdag / At det blir snø|Bibelen forteller at Gud lovet at det aldri skulle komme en slik flom igjen.
23|🕊️|Første gang kom duen tilbake til Noa uten noe. Hva betydde det?|Det var vann overalt.|Duen var trøtt av å fly. / Duen likte ikke Noa.|Duen fant ikke noe tørt sted å sitte.
23|🕊️|Til slutt kom duen ikke tilbake. Hva skjønte Noa da?|Den hadde funnet et sted å bo.|Den var sint på Noa og familien. / Den hadde glemt hvor arken var hen.|Da var det tørt land. Snart kunne alle gå ut.
23|¤noa.ark|Hvor stoppet arken da vannet sank?|⛰️ på et fjell|🏙️ i en by / 🏖️ på en strand|Bibelen forteller at den stoppet på fjellene i **Ararat**.
23|😂|Noen har fortalt videre at naboene lo av Noa da han bygde båt på land. Hva kan han ha følt?|@lei|@glad / @trott|Det er vondt når andre ler av oss.
23|👷|Det tok lang tid å bygge arken. Hvordan var Noa?|tålmodig|utålmodig / lat|**Tålmodig** er å holde på lenge uten å gi opp.
23|🐾|Hvorfor kom det to av hvert dyr til Noa, og ikke bare ett?|De skulle få unger.|De skulle løpe om kapp. / De var redde for å være store.|Slik kunne det bli mange dyr igjen etterpå.
23|✡️|Hvem forteller også om Noa, i tillegg til kristne?|jøder og muslimer|bare folk i Norge / buddhister|Fortellingen finnes i Toraen, Bibelen og Koranen. I Koranen heter han **Nuh**.
34|🕊️|I dag er duen et tegn på noe mange ønsker seg. Hva?|fred|krig / regn|En hvit due med en grein er et **fredstegn**.
34|🛶|Noa og familien var i arken i mange måneder. Hva måtte de gjøre hver dag?|Gi dyrene mat og vann|Male taket på arken / Gå på butikken|De hadde ansvar for dyrene.
34|⛈️|Vannet steg, og arken til Noa gynget. Hva følte de som var inne?|@redd|@stolt / @glad|En stor flom er skummel. De måtte holde sammen.
34|🙏|Hva gjorde Noa da han kom ut på land?|Han takket Gud.|Han solgte båten. / Han klaget på maten.|Bibelen forteller at Noa bygde et alter og takket.
34|📖|Bibelen forteller at folk var slemme mot hverandre før flommen. Hvordan var Noa?|Han prøvde å gjøre rett.|Han var den slemmeste av alle. / Han brydde seg bare om seg selv.|Bibelen kaller Noa rettferdig.
34|🌈|Hva er et **løfte**?|Noe vi sier og så holder|Noe vi sier for moro skyld / Noe vi glemmer fort|Når vi lover noe, skal andre kunne stole på det.
45|🐘|Hva kan vi lære om dyr av fortellingen om Noa?|At vi har ansvar for dem|At de helst vil bo i båt / At bare store dyr er viktige|Både elefanter og mus fikk plass.
45|🌈|Etter noe vanskelig kan det komme noe godt. Hva i fortellingen om Noa viser det?|regnbuen|regnet / hammeren|Mange tenker på **håp** når de ser en regnbue.
45|🔭|Hva kan forskere si om en regnbue?|Den kommer når sola skinner på regndråper.|Den er malt på himmelen med kost. / Den er en bro som man kan gå på.|En forsker forklarer **hvordan** den blir til. En troende kan i tillegg tenke på hva den **betyr**. Begge deler går an.
45|🕊️|Hvorfor sendte Noa ut en fugl i stedet for å åpne døra?|Fuglen kunne lete langt borte.|Døra var malt i feil farge. / Fuglen ville på ferie.|Det kunne være vann rett utenfor døra. Duen kunne fly og se.
45|🐇|Sara lover å mate kaninen til Ali. Hun glemmer det. Hva kan hun lære av fortellingen om Noa?|Å passe på dyr er et ansvar.|Kaniner kan svømme. / Dyr klarer seg alltid selv.|Noa tok vare på dyrene hver eneste dag.
45|🤝|Hvilken setning er et **løfte**?|«Jeg skal hjelpe deg i morgen.»|«Jeg hjalp deg på mandag i forrige uke.» / «Kan du hjelpe meg i morgen?»|Et løfte handler om noe vi skal gjøre.
45|📚|Fortellingen om en stor flom finnes hos mange folk i verden. Hva kan det vise?|Flom har vært viktig og skummelt for mange.|Alle folk har eid den samme båten. / Ingen har noen gang sett regn.|Folk har opplevd store flommer og fortalt om dem.
`);
tips(NOL, [[/duen|fugl/i, "Hva trenger en fugl for å lande?"], [/føl/, "Lat som du er med i båten."]]);
const NOREK = [["🔨 Noa bygger en stor båt", "Noa bygger arken"], ["🐘 Dyrene går om bord to og to", "dyrene går om bord"], ["🌧️ Det regner i 40 dager", "det regner lenge"], ["🕊️ Duen kommer med en grein", "duen finner land"], ["🌈 Regnbuen kommer på himmelen", "regnbuen kommer"]];
const DYR2 = ["🐘", "🦁", "🐑", "🐒", "🐢", "🦒", "🐇", "🐻", "🦓", "🐪", "🦊", "🐖"];
const NOTR = [["ark", "arken", "Arken er den store båten."], ["regnbue", "regnbuen", "Regnbuen er tegnet på løftet."], ["due", "duen", "Duen kommer med en grein i nebbet."], ["par", "et par dyr", "Dyrene kom to og to."]];
const NOTR2 = [["regnbue", "tegnet på et løfte fra Gud"], ["due", "den som fant ut at det var tørt land"], ["ark", "det Noa bygde"], ["par", "dem som gikk om bord to og to"]];
ferdighet({
  id: "kr2-noa", fag: "krle", trinn: 2, kap: "Fortellinger fra Bibelen", navn: "Noa og arken", ikon: "🌈", om: "En stor båt, mange dyr, en due og en regnbue.",
  forklar: () => [
    { t: "Bibelen forteller om **Noa**. Folk var slemme mot hverandre, men Noa prøvde å gjøre det som var rett.", f: bilder("🔨 🪵 🌊", 56, true) },
    { t: "Gud ba Noa bygge en stor båt, for det skulle komme en flom. Båten heter **arken**.", f: BI("*noa", 330, { lys: ["ark"], navn: ["ark"] }) },
    { t: "Bibelen forteller at dyrene kom **to og to**. Elefanter og mus, løver og sauer. Alle fikk plass.", f: bilder("🐘 🐘 🦁 🦁 🐑 🐑", 44, true) },
    { t: "Så regnet det i **40 dager**. Vannet steg, og arken fløt.", f: kort([["🌧️", "40 dager"], "→", ["🌊", ["flom", "bla"]]], { s: 20 }) },
    { t: "Noa sendte ut en **due**. Den kom tilbake med en grein. Da visste han at det fantes land!", f: BI("noa.due", 250) },
    { t: "Alle gikk ut på land. På himmelen sto en **regnbue**. Det var tegnet på Guds løfte: aldri mer en slik flom.", f: BI("noa.bue", 300) },
    { t: "**Trykk** på bildet og finn duen, dyrene og regnbuen.", f: F.bilde("noa", { utforsk: { ark: ["arken", "Den store båten som Noa bygde av tre."], regnbue: ["regnbuen", "Tegnet på løftet fra Gud."], due: ["duen", "Den kom med en grein. Da fantes det land!"], par: ["to og to", "Det kom to av hvert dyr."], fjell: ["fjellet", "Her stoppet arken da vannet sank."] } }) },
    { t: "Også jøder og muslimer forteller om Noa. Fortellingen er veldig gammel.", f: bilder("⛪ 🕍 🕌", 56, true) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på båten, regnet, duen og regnbuen.";
    if (n <= 3 && t < [.22, .16, .1][n - 1]) { if (n === 1) { const x = r.av(NOTR); return TR("noa", x[0], `Trykk på **${x[1]}**.`, x[2], "Se både på himmelen, vannet og land.", { o: { demp: false } }); } const x = r.av(NOTR2); return TR("noa", x[0], `Trykk på **${x[1]}**.`, NOTR.find(q => q[0] === x[0])[2], "Tenk på fortellingen.", { o: { demp: false } }); }
    if (t < [.48, .36, .34, .3, .3][n - 1]) {
      const k = n < 3 ? r.hel(2, 4) : r.hel(3, 6), d = r.trekk(DYR2, k), bl = s => bilder(s.join(" "), k > 4 ? 40 : 52);
      if (n === 1) return { type: "tall", sp: `I fortellingen om Noa kommer det **to** av hvert dyr. Her er ${tallord(k)} slags dyr. Hvor mange dyr går om bord?`, svar: 2 * k, fig: bl(d), hint: "Tell hvert dyr to ganger.", losning: { t: `${Array(k).fill(2).join(" + ")} = **${2 * k}** dyr.`, f: bilder(d.flatMap(x => [x, x]).slice(0, 8).join(" "), 32) } };
      if (n === 2) { const s = r.bland([...d, ...d]), i = r.hel(0, s.length - 1), borte = s[i], rest = s.filter((_, j) => j !== i); return V(r, "Dyrene skal gå to og to. Hvilket dyr mangler vennen sin?", borte, r.trekk(d.filter(x => x !== borte), Math.min(2, k - 1)).concat(k === 2 ? [r.av(DYR2.filter(x => !d.includes(x)))] : []), { t: `Alle de andre er to. ${borte} er alene.`, f: bilder(`${borte} ${borte}`) }, "Finn to og to som er like.", { fig: bilder(rest.join(" "), rest.length > 5 ? 38 : 48), les: "Dyrene skal gå to og to. Hvilket dyr mangler vennen sin?" }); }
      if (n === 3) return { type: "tall", sp: `**${2 * k} dyr** går om bord, to av hvert slag. Hvor mange slags dyr er det?`, svar: k, fig: bilder(d.slice(0, 2).flatMap(x => [x, x]).join(" ") + " …", 38), hint: "Del dyrene i par.", losning: { t: `${2 * k} dyr blir **${k}** par. Det er ${k} slags dyr.`, f: bl(d) } };
      if (n === 4) { const u = r.hel(10, 35); return { type: "tall", sp: `I fortellingen om Noa regner det i 40 dager. Nå har det regnet i ${u} dager. Hvor mange dager er det igjen?`, svar: 40 - u, fig: bilder("🌧️ 🛶", 54), hint: `Tell fra ${u} og opp til 40.`, losning: { t: `40 − ${u} = **${40 - u}** dager igjen.`, f: em("🌧️", 58) } }; }
      const m = r.hel(3, 6), f = r.hel(1, 3); return { type: "tall", sp: `Det er ${2 * m} dyr i arken, to av hvert slag. Så kommer ${f === 1 ? "ett" : tallord(f)} par til. Hvor mange dyr er det nå?`, svar: 2 * (m + f), fig: bilder("🐘 🐘 🦁 🦁", 44), hint: "Et par er to dyr.", losning: { t: `${f === 1 ? "Ett par er 2 dyr" : `${stor1(tallord(f))} par er ${2 * f} dyr`}. ${2 * m} + ${2 * f} = **${2 * (m + f)}**.`, f: bilder(DYR2.slice(0, f).flatMap(x => [x, x]).join(" "), 40) } };
    }
    if (n >= 2 && t < [0, .56, .54, .48, .42][n - 1]) { const a = n < 5 ? r.trekk([0, 1, 2, 3, 4], n < 4 ? n + 1 : 4).sort() : [0, 1, 2, 3, 4]; return RE(r.av(["Hva skjer først i fortellingen om Noa? Sett i rekkefølge.", "Fortell om Noa. Sett det i riktig rekkefølge."]), a.map(k => NOREK[k][0]), { t: `Først: ${NOREK[a[0]][1]}. Til slutt: ${NOREK[a[a.length - 1]][1]}.`, f: bilder(a.map(k => NOREK[k][0].split(" ")[0]).join(" "), 42) }, "Båten måtte være ferdig før regnet kom."); }
    if (n >= 3 && t < [0, 0, .66, .6, .54][n - 1]) { const l = r.trekk([["🌈 regnbuen", "et løfte"], ["🕊️ duen", "leter etter land"], ["🔨 hammeren", "bygger en båt"], ["⛰️ fjellet", "her stopper arken"], ["🌧️ regnet", "varer i 40 dager"], ["🌿 greina", "viser at noe vokser"]], n === 3 ? 3 : 4); return PA("Hva hører sammen i fortellingen? Finn par.", l, { t: l.map(x => `${stor1(ren(x[0]))}: ${x[1]}.`).join(" "), f: BI("*noa", 240) }, "Tenk på hva som skjedde med hver ting."); }
    return SP(NOL, n, r, hint);
  }
});

// Josef er også en profet i islam (Yusuf) og tegnes derfor aldri. Her er tingene i fortellingen: kappen, brønnen, neket og drømmene.
const kappe = (o = 1) => { const f = ["#e4572e", "#f2b134", "#3fae49", "#2f86d6", "#8b5cf6", "#e4572e"], K = "#1d1a2f", b = y => (y - 62) * .2, om = "M46 20H74L90 30L115 86L99 94L84 62L99 137H21L36 62L21 94L5 86L30 30Z"; return `<g opacity="${o}"><path d="${om}" fill="${f[4]}"/>${f.map((q, i) => { const y = 62 + i * 12.5, z = y + 12.5; return `<path d="M${36 - b(y)} ${y}H${84 + b(y)}L${84 + b(z)} ${z}H${36 - b(z)}Z" fill="${q}"/>`; }).join("")}<path d="M12 71L28 79M92 79L108 71" stroke="${f[1]}" stroke-width="6"/><path d="M34 58H86" stroke="${f[1]}" stroke-width="6"/><path d="M50 20Q60 32 70 20L60 60Z" fill="#f3e4d9" stroke="${K}" stroke-width="2.500" stroke-linejoin="round"/><path d="M60 60V137" stroke="${K}" stroke-width="2.500"/><path d="${om}" fill="none" stroke="${K}" stroke-width="3" stroke-linejoin="round"/></g>`; };
const nek = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${[-14, -7, 0, 7, 14].map(d => `<path d="M${d / 3} 0Q${d / 2} -26 ${d} -50" stroke="#c98a1b" stroke-width="4" fill="none"/><ellipse cx="${d * 1.06}" cy="-56" rx="4.500" ry="10" transform="rotate(${d} ${d} -56)" fill="#f2b134" stroke="#9a6410" stroke-width="1.500"/>`).join("")}<path d="M-9 -20H9" stroke="#a5522b" stroke-width="6" stroke-linecap="round"/><path d="M-10 0L-4 -20H4L10 0Z" fill="#d9a441"/></g>`;
const JOB = {
  kappe: ["den fine kappen", () => F.svg(120, 140, kappe(), { maks: 120, alt: "En kappe i mange farger" })],
  drom: ["drømmen om kornet", () => F.svg(230, 120, `<rect width="230" height="120" rx="12" fill="#2b2a5e"/><path d="M0 100Q115 84 230 100V108Q230 120 218 120H12Q0 120 0 108Z" fill="#6d5a2a"/>${nek(115, 104, 1.25)}${[[34, 28], [66, 24], [164, -24], [196, -28]].map(([x, v]) => nek(x, 108, .85, v)).join("")}<circle cx="24" cy="22" r="2" fill="#fff"/><circle cx="60" cy="14" r="1.500" fill="#fff"/><circle cx="180" cy="18" r="2" fill="#fff"/><circle cx="208" cy="30" r="1.500" fill="#fff"/>`, { maks: 250, alt: "Kornbunter på en åker om natta" })],
  bronn: ["brønnen uten vann", () => F.svg(130, 120, `<path d="M0 96Q65 84 130 96V120H0Z" fill="#e7c98a"/><path d="M28 60V98Q65 116 102 98V60Z" fill="#a8a29a" stroke="#1d1a2f" stroke-width="3"/><path d="M28 76Q65 92 102 76M46 68V84M84 68V84M64 86V104" stroke="#1d1a2f" stroke-width="2" fill="none" opacity=".5"/><ellipse cx="65" cy="60" rx="37" ry="13" fill="#2b241d" stroke="#1d1a2f" stroke-width="3"/>`, { maks: 140, alt: "En brønn av stein" })],
  kamel: ["kamelene til Egypt", () => bilder("🐪 🐪 🏜️", 46)],
  kyr: ["drømmen om kyrne", () => F.svg(230, 120, `<rect width="230" height="120" rx="12" fill="#bfe3f7"/><path d="M0 84Q115 74 230 84V108Q230 120 218 120H12Q0 120 0 108Z" fill="#7cc06a"/><text x="70" y="98" font-size="70" text-anchor="middle">🐄</text><text x="180" y="100" font-size="34" text-anchor="middle">🐄</text>`, { maks: 250, alt: "En stor og en liten ku" })],
  lager: ["de fulle lagrene", () => bilder("🌾 🏛️ 🌾", 46)],
  tilgi: ["brødrene blir venner", () => bilder("😭 🫂", 50)]
};
const JOK0 = Object.keys(JOB); JOK0.forEach(k => { EGNE["jo." + k] = JOB[k][1]; });
const JOK = JOK0, jo = k => ({ f: JOB[k][1](), t: JOB[k][0] });
const JOH = { kappe: "Far ga Josef en fin kappe. Brødrene ble sjalu.", drom: "Josef drømte at kornet til brødrene bøyde seg for hans.", bronn: "Brødrene kastet Josef ned i en tom brønn.", kamel: "Josef ble solgt og tatt med til Egypt.", kyr: "Kongen drømte om feite og magre kyr, og Josef forsto drømmen.", lager: "Josef samlet korn i de gode årene.", tilgi: "Brødrene kom for å kjøpe korn, og Josef tilga dem." };
const JOL = liste(`
12|🎁|Hva fikk Josef av faren sin?|¤jo.kappe en fin kappe|👑 en krone / 🐎 en hest|Bibelen forteller at far ga Josef en ekstra fin kappe.
12|¤jo.kappe|Brødrene så den fine kappen til Josef. Hva følte de?|@sint|@glad / @trott|De var **sjalu**. De ville også bli sett av far.
12|😠|Hvor kastet brødrene Josef?|¤jo.bronn i en tom brønn|🌊 i havet / 🌳 opp i et tre|Bibelen forteller at brønnen var tom. Det var ikke vann i den.
12|¤jo.bronn|Hva følte Josef da han satt nede i brønnen?|@redd|@glad / @stolt|Han var alene i mørket.
12|🐪|Hvor ble Josef tatt med?|🏜️ til Egypt|🏔️ til Norge / 🧊 til Nordpolen|Bibelen forteller at brødrene solgte Josef. Han ble tatt med til **Egypt**.
12|💭|Josef i Bibelen var flink til å forstå noe. Hva?|💭 drømmer|🚗 biler / 🎻 noter|Han kunne forklare hva drømmer betydde.
12|👑|Hvem hadde en rar drøm om kyr, i fortellingen om Josef?|👑 kongen i Egypt|👶 en baby / 🧑‍🍳 en baker|Kongen i Egypt het **farao**.
12|🐄|Josef hørte om en drøm med feite kyr. Hvor mange var det?|sju|to / hundre|Kongen drømte om kyrne. Det var **sju** feite og sju magre kyr.
12|🌾|Hva samlet Josef i store hus?|🌾 korn|🧸 leker / 🧦 sokker|Kornet ble til mat da jorda ble tørr.
12|🫂|Hva gjorde Josef da han møtte brødrene igjen til slutt?|🫂 Tilga dem|👊 Slo dem / 🚪 Stengte døra|Bibelen forteller at Josef gråt og klemte dem. Han **tilga** dem.
12|👨‍🦳|Far trodde lenge at Josef var borte for alltid. Hva følte han?|@lei|@glad / @stolt|Far savnet Josef i mange år.
23|¤jo.drom|Josef drømte at kornbuntene til brødrene bøyde seg for hans. Hva trodde brødrene at han mente?|At han ville bestemme over dem|At han ville lage brød til dem / At det skulle bli dårlig vær|Derfor ble de enda sintere på ham.
23|¤jo.kyr|De sju magre kyrne spiste de sju feite. Hva betydde drømmen?|Etter gode år kommer dårlige år.|Alle kyr må få mer gress. / Kongen burde kjøpe flere kyr.|Sju år med mye mat, og så sju år med lite mat.
23|🌾|Hvorfor samlet Josef korn i de gode årene?|Så folk hadde mat senere|Så prisen på brød skulle stige / Så rottene skulle bli fete|Han tenkte på det som skulle komme.
23|¤jo.kappe|Hva er å være **sjalu**?|Å ville ha det en annen får|Å være glad på vegne av en annen / Å være sulten hele tiden|Vi kan alle bli sjalu. Men det er ikke lov å skade noen.
23|🛒|Hvorfor reiste brødrene til Josef til Egypt?|De manglet mat.|De skulle på ferie. / De lette etter kappen.|Det var tørke. Bare i Egypt var det korn å få kjøpt.
23|👀|Brødrene kjente ikke igjen Josef. Hvorfor?|Det hadde gått mange år.|De hadde lukket øynene. / Han hadde på seg nissedrakt.|Josef var blitt voksen og var kledd som en egypter.
23|⛓️|Josef havnet i fengsel, enda han ikke hadde gjort noe galt. Hva var det?|urettferdig|morsomt / rettferdig|Noen løy om ham. Det var **urettferdig**.
23|📖|Hvem forteller også om Josef, i tillegg til jøder og kristne?|muslimer|vikinger / buddhister|I Koranen heter han **Yusuf**. Der er det et helt kapittel om ham.
34|🫂|Josef kunne ha hevnet seg på brødrene. Hva gjorde han i stedet?|Tilga dem og ga dem mat|Sendte dem i fengsel i mange år / Lo av dem og gikk|Han valgte å gjøre godt mot dem.
34|😣|Brødrene skjønte at mannen var Josef. Hva følte de først?|@redd|@glad / @stolt|De husket det gale de hadde gjort. Kanskje ville han straffe dem?
34|🎁|Far ga bare **én** av sønnene en fin gave. Hva kunne far gjort i stedet?|Vist at han var glad i alle|Gitt kappen til en fremmed / Gitt gaven i all hemmelighet|Alle barna trengte å bli sett.
34|🗣️|En av brødrene, Ruben, ville ikke at de skulle skade Josef. Hvordan var han?|modig|lat / grådig|Det er modig å si imot når mange er enige om noe galt.
34|🏆|Josef gikk fra å være fange til å hjelpe kongen. Hva hjalp ham?|At han var klok og ikke ga opp|At han var den høyeste i landet / At han ropte på vakten hver natt|Josef brukte det han var flink til, også når det var vanskelig.
34|🍞|Det skulle komme sju år uten mat. Hva sa Josef at kongen måtte gjøre?|«Spar litt av kornet hvert år.»|«Spis opp alt med en gang.» / «Flytt til et annet land.»|Å spare litt i gode tider hjelper i dårlige tider.
45|🌈|Josef sa til brødrene: «Dere ville meg vondt, men Gud gjorde det til noe godt.» Hva mente han?|At mange ble reddet fra sult|At brødrene hadde gjort rett / At det var gøy i brønnen|Fordi Josef kom til Egypt, fikk mange mat. Men det brødrene gjorde, var fortsatt galt.
45|🫂|Er det å **tilgi** det samme som å si at det var greit?|Nei, det var galt, men han lar det være godt igjen.|Ja, da var det ikke galt likevel. / Ja, og da må alle glemme alt sammen.|Josef sa at det var galt. Så tilga han dem.
45|🚲|Mia får ny sykkel. Storesøster blir sjalu. Hva er lurt av storesøster?|Si: «Jeg skulle ønske jeg også fikk en.»|Gjemme sykkelen i garasjen / Si at sykkelen er stygg|Å si hva vi føler, er bedre enn å gjøre som brødrene til Josef.
45|😔|Hvem i fortellingen **angret** på noe?|brødrene|kongen / Josef|Brødrene hadde solgt sin egen bror. Det angret de på.
45|🔁|Brødrene var annerledes da de kom til Egypt. De passet godt på den yngste broren. Hva viser det?|At folk kan forandre seg|At de hadde glemt Josef / At de var blitt rike|Vi kan lære av det gale vi har gjort.
45|💭|Hva kan vi lære av de sju gode og de sju dårlige årene?|Å tenke på framtiden|Å sove mye om dagen / Å drømme om kyr|Vi kan spare mat, penger og strøm til vi trenger det.
5|😢|Brødrene lurte far til å tro at Josef var død. De viste ham den ødelagte kappen. Hva var galt med det?|Far sørget i mange år.|Far måtte sy en ny. / Far likte ikke fargen.|Å lure noen kan gjøre veldig vondt, og lenge.
5|🐪|Tenk deg at Josef hadde sagt: «Dere får ikke mat!» Hva hadde skjedd da?|Familien hadde sultet.|Kornet hadde vokst fortere. / Kyrne hadde blitt feite.|Josef valgte å hjelpe, selv om han kunne ha latt være.
5|👨‍👦|Til slutt fikk far se Josef igjen. Hva følte han?|@glad|@sint / @redd|Far hadde trodd at Josef var borte for alltid.`);
tips(JOL, [[/føl/, "Lat som du er med i fortellingen."], [/lære|mente/, "Hva kom det ut av til slutt?"]]);
ferdighet({
  id: "kr2-josef", fag: "krle", trinn: 2, kap: "Fortellinger fra Bibelen", navn: "Josef og brødrene", ikon: "🧥", om: "En fin kappe, rare drømmer og sjalu brødre.",
  forklar: () => [
    { t: "Bibelen forteller om **Josef**. Han hadde elleve brødre. Far ga Josef en ekstra fin kappe.", f: jo("kappe").f },
    { t: "Bibelen forteller at Josef drømte. Kornbuntene til brødrene **bøyde seg** for hans. Brødrene ble sinte og sjalu.", f: jo("drom").f },
    { t: "De kastet Josef ned i en tom **brønn**. Så solgte de ham til noen som skulle til Egypt.", f: jo("bronn").f },
    { t: "I Egypt drømte kongen om sju feite og sju magre **kyr**. Bare Josef forsto det: Først kommer sju gode år. Så kommer sju år uten mat.", f: jo("kyr").f },
    { t: "Josef fikk en viktig jobb. Han **samlet korn** i de gode årene. Da hadde folk mat da det ble tørt.", f: kort([["🌾", "spare"], "→", ["🏜️", "tørke"], "→", ["🍞", ["mat", "gronn"]]]) },
    { t: "Brødrene kom for å kjøpe korn. De kjente ham ikke igjen. Josef gråt og sa: «Det er meg!» Han **tilga** dem.", f: kort([[fjes("redd"), "redd"], "→", ["🫂", ["tilgi", "gronn"]]]) },
    { t: "Jøder, kristne og muslimer forteller alle om Josef. Muslimer kaller ham **Yusuf**.", f: bilder("🕍 ⛪ 🕌", 56, true) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på fortellingen om Josef fra start til slutt.", k = r.av(JOK), a2 = r.trekk(JOK.filter(x => x !== k), 2), vis = ks => `<div style="display:grid;grid-template-columns:repeat(${Math.min(3, ks.length)},minmax(0,1fr));gap:8px;align-items:center;max-width:380px;margin:auto">${ks.map(q => JOB[q][1]()).join("")}</div>`;
    if (n <= 2 && t < [.42, .24][n - 1]) { if (r.sjanse(.5)) return V(r, `Bibelen forteller: ${JOH[k]} Hvilket bilde passer?`, jo(k), a2.map(jo), { t: JOH[k], f: JOB[k][1]() }, "Hør etter tingen i setningen: kappe, korn, brønn eller kyr?"); return V(r, "Et bilde fra fortellingen om Josef. Hva skjer?", JOH[k], a2.map(q => JOH[q]), { t: JOH[k], f: JOB[k][1]() }, "Hva ser du? Når kom det i fortellingen?", { fig: JOB[k][1]() }); }
    if (n >= 2 && t < [0, .46, .3, .26, .22][n - 1]) { const a = r.trekk([0, 1, 2, 3, 4, 5, 6], [0, 3, 4, 5, 6][n - 1]).sort(); return RE("Hva skjer først i fortellingen om Josef? Sett i rekkefølge.", a.map(i => jo(JOK[i])), { t: a.slice(0, 1).map(i => "Først: " + JOH[JOK[i]]).join("") + " Til slutt: " + JOH[JOK[a[a.length - 1]]], f: vis(a.map(i => JOK[i])) }, "Kappen kom før brønnen. Egypt kom etter."); }
    if (n >= 3 && t < [0, 0, .46, .44, .36][n - 1]) {
      const g = r.hel(1, 6), b = r.hel(1, 6);
      if (n === 3) return r.sjanse(.5) ? { type: "tall", sp: `Kongen drømte om sju feite kyr. Her er noen av dem. Hvor mange mangler?`, svar: 7 - g, fig: bilder(Array(g).fill("🐄").join(" "), 40), hint: "Tell videre til sju.", losning: { t: `${g} + ${7 - g} = 7. Det mangler **${7 - g}**.`, f: bilder(Array(7).fill("🐄").join(" "), 34) } } : { type: "tall", sp: `Josef hadde elleve brødre. ${stor1(tallord(b + 2))} av dem er ute med sauene. Hvor mange er hjemme?`, svar: 11 - b - 2, fig: bilder("🐑 🐑 🏕️", 48), hint: `Tell fra ${b + 2} til 11.`, losning: { t: `11 − ${b + 2} = **${11 - b - 2}**.`, f: bilder("🐑 🏕️", 48) } };
      if (n === 4) return { type: "tall", sp: `Det skulle komme sju gode år. ${g === 1 ? "Ett" : stor1(tallord(g))} år har gått. Hvor mange gode år er det igjen å spare korn i?`, svar: 7 - g, fig: bilder("🌾 🌾 🌾", 48), hint: "Sju år til sammen.", losning: { t: `7 − ${g} = **${7 - g}** gode år igjen.`, f: em("🌾", 58) } };
      const m = r.hel(2, 5), y = r.hel(3, 7); return { type: "tall", sp: `Josef sparer ${m} sekker korn hvert år i ${y} år. Hvor mange sekker blir det?`, svar: m * y, fig: bilder(Array(m).fill("🌾").join(" "), 44), hint: `Tell ${m} av gangen, ${y} ganger.`, losning: { t: `${Array(y).fill(m).join(" + ")} = **${m * y}** sekker.`, f: em("🌾", 58) } };
    }
    if (n >= 3 && t < [0, 0, .62, .6, .5][n - 1]) { const l = r.trekk([["🎁 kappen", "gaven fra far"], ["🪣 brønnen", "her var Josef alene"], ["🐄 kyrne", "drømmen til kongen"], ["🌾 kornet", "mat i de dårlige årene"], ["🐪 kamelene", "reisen til Egypt"], ["🫂 klemmen", "Josef tilgir"]], n === 3 ? 3 : 4); return PA("Hva hører sammen i fortellingen? Finn par.", l, { t: l.map(x => `${stor1(ren(x[0]))}: ${x[1]}.`).join(" "), f: bilder(l.map(x => x[0].split(" ")[0]).join(" "), 48) }, "Hva skjedde med hver ting?"); }
    if (n >= 4 && t < [.72, .66][n - 4]) { const l = r.trekk([["Han smilte da han fikk kappen", "glad"], ["Han skalv i den mørke brønnen", "redd"], ["Han klarte den viktige jobben hos farao", "stolt"], ["Han gråt fordi han savnet far", "lei"], ["Noen løy om ham. Han trampet i gulvet", "sint"]], n - 1).filter((x, i, a) => !a.slice(0, i).some(y => !ulikt(x[1], y[1]))); return PA("Tenk deg Josef. Hvilken følelse passer? Finn par.", l.map(x => [x[0], "@" + x[1]]), { t: l.map(x => `${x[0]}: ${FJES[x[1]]}.`).join(" "), f: kort(l.map(x => [fjes(x[1]), FJES[x[1]]]), { s: 18 }) }, "Lat som det var deg."); }
    return SP(JOL, n, r, hint);
  }
});

const JS = { fodsel: ["Jesus blir født", "krybba og stjernen", "Bibelen forteller at Jesus ble født i Betlehem og lå i en krybbe."], dap: ["Jesus blir døpt i elva", "elva og duen", "Bibelen forteller at Johannes døpte Jesus i elva Jordan."], disipler: ["Jesus samler disiplene", "båten og garnet", "Bibelen forteller at Jesus ba noen fiskere bli med ham. De ble disipler."], brod: ["Mange får mat", "brød og fisk", "Bibelen forteller at Jesus delte ut fem brød og to fisker, og at alle ble mette."], maltid: ["Det siste måltidet", "brød og vin", "Bibelen forteller at Jesus spiste sammen med disiplene for siste gang."], kors: ["Jesus dør på korset", "de tre korsene", "Bibelen forteller at Jesus døde på korset. Det husker kristne på langfredag."], oppstandelse: ["Graven er tom", "steinen som er rullet bort", "Bibelen forteller at graven var tom. Kristne tror at Jesus ble levende igjen."] };
const JSK = Object.keys(JS);
const JSL = liste(`
12|¤jesuliv:fodsel|Hvilken by ble Jesus født i?|Betlehem|Oslo / London|Bibelen forteller at han ble født i **Betlehem**.
12|¤jesuliv:disipler|Hva kalles vennene som fulgte Jesus?|disipler|naboer / soldater|Bibelen forteller om vennene som fulgte Jesus. De kalles **disipler**.
12|¤jesuliv:disipler|Hva jobbet flere av disiplene med før de møtte Jesus?|🎣 De fisket|🍞 De bakte brød / 🚌 De kjørte buss|Bibelen forteller at flere av dem var **fiskere** ved en stor innsjø.
12|¤jesuliv:brod|Jesus delte ut fem brød og to fisker. Hvor mange ble mette?|flere tusen|bare tre / bare Jesus|Bibelen forteller at mer enn **fem tusen** mennesker fikk mat.
12|👶|Noen ville jage bort barna. Hva sa Jesus?|«La barna komme til meg!»|«Barn må være stille!» / «Kom igjen når dere er store!»|Bibelen forteller at Jesus ville ha barna hos seg.
12|🌊|Jesus og disiplene var i båten. Så kom det en storm! Hva gjorde Jesus?|😴 Han sov|🏊 Han svømte / 🎣 Han fisket|Bibelen forteller at disiplene ble redde og vekket ham.
12|🌊|Hva følte disiplene i stormen?|@redd|@glad / @stolt|Bølgene slo inn i båten.
12|🌊|Jesus sa til stormen: «Vær stille!» Hva skjedde?|😌 Det ble helt stille|❄️ Det begynte å snø / 🌋 Det ble enda verre|Bibelen forteller at vinden la seg med en gang.
12|🌳|Sakkeus var liten og så ingenting. Hva klatret han opp i?|🌳 et tre|🪜 en stige / 🏠 et tak|Bibelen forteller at han klatret opp i et tre for å se Jesus.
12|¤jesuliv:dap|Hvor ble Jesus døpt?|i en elv|i en badestamp / i havet|Bibelen forteller at han ble døpt i elva **Jordan**.
12|📖|Hvor kan vi lese om Jesus?|📖 i Bibelen|📒 i kokeboka / 🗞️ bare i avisen|Fortellingene om Jesus står i **Bibelen**.
12|🤒|Bibelen forteller at en mann var blind. Hva gjorde Jesus?|👀 Hjalp ham å se igjen|🙈 Gikk forbi ham / 😂 Lo av ham|Mange fortellinger handler om at Jesus hjalp syke.
23|🌳|Ingen likte Sakkeus, for han tok for mye penger av folk. Hva gjorde Jesus?|Ble med ham hjem på besøk|Ropte at han var slem / Lot som han ikke så ham|Jesus brydde seg om dem som andre ikke likte.
23|🌳|Hva gjorde Sakkeus etter at Jesus hadde besøkt ham?|Ga pengene tilbake|Kjøpte et større hus / Klatret opp i treet igjen|Han angret og ville gjøre det godt igjen.
23|¤jesuliv:brod|Jesus delte ut fem brød og to fisker. Hvem hadde med maten?|en gutt|en konge / en baker|En gutt hadde med litt mat. Han delte det han hadde.
23|🔢|Hvor mange disipler valgte Jesus?|tolv|to / hundre|Det var **tolv**, like mange som månedene i året.
23|🧒🏽|Da Jesus var tolv år, ble han borte for foreldrene. Hvor fant de ham?|I tempelet, sammen med lærerne|I skogen, der han plukket bær til dem / Hos en venn, der han lekte og hadde glemt tiden|Maria og Josef hadde lett i tre dager.
23|🧒🏽|Maria og Josef fant ikke gutten sin på tre dager. Hva følte de?|@redd|@stolt / @glad|De lette overalt. Da de fant ham, ble de glade.
23|💧|Hvem døpte Jesus?|Johannes|Sakkeus / Noa|Han kalles **døperen Johannes**.
23|✝️|Hva betyr det å være **kristen**?|Å tro på Gud og følge Jesus|Å bo i et land med mange kirker / Å kunne synge alle salmene|Ordet kristen kommer av **Kristus**, et annet navn på Jesus.
23|💛|Hva sa Jesus at var viktigst?|Å elske Gud og andre|Å bli rik og mektig / Å vinne over alle de andre|Det kalles **kjærlighetsbudet**.
23|🤝|Hva gjorde Jesus med dem som var alene og utenfor?|Han satte seg sammen med dem.|Han sa at de måtte gå. / Han skrev navnene deres på en liste.|Bibelen forteller at han spiste sammen med folk som andre ikke ville være med.
34|✝️|Kristne kaller Jesus for noe. Hva?|Guds sønn|Guds nabo / Guds bestefar|Kristne tror at Jesus er **Guds sønn**.
34|🍞|Gutten hadde bare litt mat. Hva kan vi lære av ham?|At litt kan bli til mye når vi deler|At vi alltid må ha med to matpakker / At bare voksne kan hjelpe|Han ga bort det han hadde, selv om det virket lite.
34|🌳|Sakkeus ble glad da Jesus sa: «Jeg vil hjem til deg.» Hvorfor?|Noen ville være med ham.|Han slapp å betale skatt. / Han ble plutselig høy og sterk.|Det er godt å bli sett når man er utenfor.
34|👶|Hvorfor er fortellingen om Jesus og barna så kjent?|Den viser at barn er viktige.|Den viser at barn må være stille. / Den viser at barn kan fiske.|I mange kirker leses den når et barn blir døpt.
34|🌊|Hva spurte Jesus disiplene om etter stormen?|«Hvorfor var dere så redde?»|«Hvorfor vekket dere ikke fisken?» / «Hvem har spist opp brødet?»|Han ville at de skulle stole på ham.
34|🗓️|Hvilken fest handler om at Jesus ble født?|jul|påske / pinse|I **jula** feirer kristne at Jesus ble født.
34|🏠|Jesus var ikke rik. Hva slags arbeid hadde Josef, som var gift med Maria?|Han var snekker.|Han var konge. / Han var soldat.|Bibelen forteller at Josef var håndverker. Mange tror at han bygde ting av tre.
45|✡️|Da Jesus levde, var det ingen som kalte seg kristne ennå. Hvilken religion hørte Jesus til?|jødedommen|buddhismen / hinduismen|Jesus var **jøde**. Kristendommen kom etter ham.
45|🗓️|Vi skriver tall på årene, for eksempel 2026. Hva teller vi fra?|Da Jesus ble født, omtrent|Da Noa var ferdig med arken / Da Norge fikk sin første konge|Det er over to tusen år siden.
45|🤒|Hva ligner på det Jesus gjorde mot dem ingen ville være med?|Å sette seg ved en som er alene|Å gå en stor omvei rundt noen / Å velge de beste først på laget|Å se den som er utenfor, er å være **nestekjær**.
45|🌍|Mange som ikke er kristne, synes også at Jesus sa mye klokt. Hva kan de være enige i?|At vi skal være gode mot andre|At han er Guds sønn / At alle må døpes|Det er tro at Jesus er Guds sønn. Det kan folk mene ulikt om.
45|🌳|Hva forandret Sakkeus?|At noen var god mot ham|At noen kjeftet lenge på ham / At noen tok alle pengene hans|Vennlighet kan være sterkere enn kjeft.
45|💬|Ali spør: «Hvem var Jesus?» Hvilket svar er mest **nøyaktig**?|«Kristne tror at han er Guds sønn.»|«Alle tror at han er Guds sønn.» / «Ingen vet hvem han var.»|Vi sier hvem som tror det. Da er det både riktig og respektfullt.
45|✨|Hva er et **under** i fortellingene om Jesus?|Noe som er vanskelig å forklare|Noe som skjer hver eneste dag / Noe som ligger gjemt under et bord|For eksempel at stormen ble stille.
5|🌊|Det stormet, og disiplene ropte til Jesus: «Bryr du deg ikke om oss?» Hva trengte de?|Å kjenne seg trygge|Å få en større båt / Å lære å fiske|Kristne synes fortellingen gir trøst når noe er skummelt.
5|🌳|Folk ble sure fordi Jesus besøkte Sakkeus. Hva syntes de?|At Sakkeus ikke fortjente det|At huset hans var for lite / At Jesus burde sove|Jesus mente at også den som har gjort noe galt, kan få en ny sjanse.
5|👶|Tenk deg at du var et av barna som ble jaget bort. Så sa Jesus: «Kom!» Hva hadde du kanskje følt?|@glad|@sint / @redd|Det er godt å bli tatt imot når noen har sagt nei.
5|🍞|Ingen av de voksne trodde at maten til gutten ville hjelpe. Hva viste det seg?|At det var nok til alle|At fisken var bedervet / At gutten hadde rett til alt selv|Vi kan ikke alltid vite på forhånd hva litt hjelp kan gjøre.
5|🕊️|Kristne sier at Jesus kom med **fred**. Hva kan det bety på skolen?|Å bli venner etter en krangel|Å vinne alle kranglene / Å aldri snakke med noen|Fred er mer enn at det er stille.
5|✝️|Et kors henger i et smykke. Hva kan det fortelle om den som har det på?|Kanskje at personen er kristen|Helt sikkert at personen er prest / At personen heter Jesus|Mange kristne har kors. Vi kan spørre, men ikke være helt sikre.`);
tips(JSL, [[/føl/, "Lat som du er med i fortellingen."], [/Sakkeus/, "Sakkeus var en mann som ingen ville være sammen med."]]);
const JSV = ["🤒 en som er syk", "🪑 en som sitter alene", "👶 barna", "🌳 Sakkeus i treet", "🍞 de som er sultne", "👀 en som ikke kan se"];
ferdighet({
  id: "kr2-jesus", fag: "krle", trinn: 2, kap: "Fortellinger fra Bibelen", navn: "Fortellinger om Jesus", ikon: "🌊", om: "Stormen på sjøen, fem brød og en mann i et tre.",
  forklar: () => [
    { t: "**Kristne** tror at Jesus er Guds sønn. Bibelen har mange fortellinger om ham. Han sa at det viktigste er å elske Gud og andre.", f: BI("*jesuliv", 330, { nr: false }) },
    { t: "Bibelen forteller at Jesus ble **døpt** i en elv da han var voksen. Så samlet han venner rundt seg. De kalles **disipler**.", f: rad([["jesuliv:dap", "dåpen"], ["jesuliv:disipler", "disiplene fisket"]]) },
    { t: "**Stormen.** Jesus og disiplene var i båten. Det blåste voldsomt, og disiplene ble redde. Jesus sa: «Vær stille!» Da ble det stille.", f: kort([["🌊", "storm"], "→", [fjes("redd"), "redd"], "→", ["🌤️", ["stille", "gronn"]]]) },
    { t: "**Brød og fisk.** Flere tusen var sultne. En gutt hadde fem brød og to fisker. Jesus delte, og alle ble mette.", f: BI("jesuliv:brod", 280) },
    { t: "**Sakkeus** var liten og klatret opp i et tre for å se. Ingen likte ham. Men Jesus sa: «Jeg vil hjem til deg i dag!»", f: kort([["🌳", "Sakkeus"], "→", ["🏠", ["besøk", "gronn"]]]) },
    { t: "Noen ville sende **barna** bort. Jesus sa: «La barna komme til meg!»", f: bilder("👧🏽 👦🏻 🧒🏿 👧🏼", 50, true) },
    { t: "Bibelen forteller at Jesus døde på et **kors**, og at graven etterpå var tom. Kristne tror at han ble levende igjen.", f: rad([["jesuliv:kors", "korset"], ["jesuliv:oppstandelse", "den tomme graven"]]) },
    { t: "**Trykk** på bildene, og hør mer om livet til Jesus.", f: F.bilde("jesuliv", { utforsk: { fodsel: ["Jesus blir født", "Han lå i en krybbe i Betlehem."], dap: ["dåpen", "Johannes døpte Jesus i elva Jordan."], disipler: ["disiplene", "De fisket. Så ble de med Jesus."], brod: ["brød og fisk", "Jesus delte maten, og alle ble mette."], maltid: ["det siste måltidet", "Jesus spiste sammen med vennene sine."], kors: ["korset", "Jesus døde. Vennene var veldig lei seg."], oppstandelse: ["den tomme graven", "Kristne tror at Jesus lever."] } }) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på fortellingene om Jesus.", k = r.av(JSK), a2 = r.trekk(JSK.filter(x => x !== k), 2), B = `jesuliv:${k}`;
    if (n <= 2 && t < [.38, .24][n - 1]) { if (r.sjanse(.5)) return V(r, `**${JS[k][0]}.** Hvilket bilde viser det?`, "¤" + B, a2.map(x => `¤jesuliv:${x}`), { t: JS[k][2], f: BI(B, 240) }, `Se etter ${JS[k][1]}.`); return V(r, "Hvilken fortelling hører til bildet?", JS[k][0], a2.map(x => JS[x][0]), { t: JS[k][2], f: BI(B, 240) }, "Hvilke ting ser du på bildet?", { fig: BI(B, 260) }); }
    if (n >= 2 && t < [0, .4, .24, .24, .2][n - 1]) { const a = r.trekk([0, 1, 2, 3, 4, 5, 6], [0, 3, 4, 5, 5][n - 1]).sort(); return RE("Hva skjer først i livet til Jesus? Sett i rekkefølge.", a.map(i => `¤jesuliv:${JSK[i]} ${JS[JSK[i]][0]}`), { t: `Først: ${JS[JSK[a[0]]][0]}. Til slutt: ${JS[JSK[a[a.length - 1]]][0]}.`.replace(/: (Mange|Det|Graven)/g, (_, w) => ": " + w.toLowerCase()), f: rad(a.map(i => `jesuliv:${JSK[i]}`), { anim: false, maks: 110 }) }, "Han ble født først. Graven var tom til slutt."); }
    if (n >= 2 && n <= 3 && t < [0, .52, .4][n - 1]) { const a = r.hel(1, 4), f = r.hel(1, 2); if (r.sjanse(.5)) return { type: "tall", sp: "Gutten hadde fem brød og to fisker. Hvor mange ting er det til sammen i kurven?", svar: 7, fig: BI("jesuliv:brod", 240), hint: "Tell brødene først. Så fiskene.", losning: { t: "5 + 2 = **7**.", f: bilder("🍞 🍞 🍞 🍞 🍞 🐟 🐟", 34) } }; return { type: "tall", sp: `Jesus hadde tolv disipler. ${stor1(tallord(a * 2 + f))} sitter i båten. Hvor mange er på land?`, svar: 12 - a * 2 - f, fig: bilder("⛵ 🏖️", 54), hint: `Tell fra ${a * 2 + f} til 12.`, losning: { t: `12 − ${a * 2 + f} = **${12 - a * 2 - f}**.`, f: em("⛵", 58) } }; }
    if (n >= 3 && t < [0, 0, .58, .5, .4][n - 1]) { const l = r.trekk([["🌊 stormen", "det ble stille"], ["🍞 fem brød", "alle ble mette"], ["🌳 Sakkeus", "satt i et tre"], ["👶 barna", "fikk komme nær"], ["💧 elva Jordan", "her ble Jesus døpt"], ["🎣 fiskerne", "ble disipler"]], n === 3 ? 3 : 4); return PA("Hva hører sammen i fortellingene? Finn par.", l, { t: l.map(x => `${stor1(ren(x[0]))}: ${x[1]}.`).join(" "), f: bilder(l.map(x => x[0].split(" ")[0]).join(" "), 48) }, "Hvilken fortelling kjenner du best? Begynn der."); }
    if (n >= 3 && t < [0, 0, .7, .62, .5][n - 1]) { const ja = r.trekk(JSV, 3), nei = r.trekk(["🗿 en statue", "🛶 en tom båt", "👑 en konge som skryter", "🐟 fiskene i garnet", "🪨 steinen på veien"], n > 3 ? 3 : 2); return FL(r, "Hvem hjalp eller tok Jesus seg av, i fortellingene? Velg alle.", ja, nei, { t: `Bibelen forteller at Jesus brydde seg om ${og(ja.map(x => ren(x)))}.`, f: bilder(ja.map(x => x.split(" ")[0]).join(" "), 48) }, "Hvem trengte hjelp eller var utenfor?"); }
    return SP(JSL, n, r, hint);
  }
});

/* ============================================================
   GUDSHUS OG HØYTIDER
   ============================================================ */
const MOL = liste(`
12|¤*moskeute|Hvem har moskeen som sitt gudshus?|muslimer|bare konger / bare sjåfører|**Moskeen** er gudshuset til **muslimer**.
12|👟|Hva tar man av seg før man går inn i bønnerommet?|👟 skoene|🧦 genseren / 🧤 vottene|Skoene settes igjen utenfor, så teppet holder seg rent.
12|¤moske.vask|Hva gjør mange muslimer før de ber?|💧 Vasker seg|🍽️ Spiser middag / 🚴 Sykler en tur|De vasker hender, ansikt og føtter. Da er de klare for bønnen.
12|¤moske.teppe|Hva sitter folk på i moskeen?|et mykt teppe|høye stoler / en sofa|I moskeen er det **tepper** på gulvet, ikke benker.
12|¤moske.koran|Hva heter den hellige boka til muslimer?|Koranen|Bibelen / telefonboka|**Koranen** er den hellige boka i islam.
12|¤moske.taarn|Hva heter det høye, smale tårnet?|en minaret|en skorstein / en heis|Tårnet på en moské kalles en **minaret**.
12|¤moske.kuppel|Hva slags tak har mange moskeer?|et rundt tak|et hull / et tak av gress|Et rundt tak heter en **kuppel**.
12|🕌|Hva ser du ofte på toppen av en moské?|¤moske.maane en månesigd|🐓 en hane / ⚓ et anker|**Månesigden** er et tegn mange forbinder med islam.
12|🤲🏽|Hva heter religionen til muslimer?|islam|kristendom / buddhisme|En som tror på **islam**, kalles **muslim**.
12|🤫|Noen ber i moskeen. Hva passer å gjøre?|🤫 Være rolig og stille|🏃 Løpe på teppet / 📣 Rope hei|Vi tar hensyn til dem som ber.
12|🕌|Hvem leder bønnen i moskeen?|¤moske.imam imamen|🚒 brannsjefen / 🧑‍🍳 kokken|En **imam** leder bønnen.
23|🕐|Hvor mange ganger om dagen ber mange muslimer?|fem|to / hundre|De ber **fem** ganger, fra tidlig morgen til kveld.
23|¤moske.tid|Hva viser denne tavla i moskeen?|når det er tid for bønn|hva det er til middag / hvem som vant kampen|Bønnetidene følger sola. Derfor er de litt ulike gjennom året.
23|¤moske.nisje|Hva viser nisjen i veggen?|Hvilken vei man ber|Hvor man henger jakka / Hvor man kjøper billett|Nisjen heter **mihrab**. Den viser retningen mot Mekka.
23|🕋|Hva heter byen muslimer vender seg mot når de ber?|Mekka|Roma / Bergen|**Mekka** er den helligste byen i islam. Der står Kaba.
23|¤moske.trapp|Hva bruker imamen denne trappa til?|Å stå der når han taler|Å vaske de høyeste vinduene / Å sove på toppen|Trappa heter **minbar**. Den brukes på fredager.
23|🗓️|Hvilken dag samles mange muslimer til felles bønn midt på dagen?|fredag|mandag / torsdag|**Fredagsbønnen** er den viktigste bønnen i uka for mange muslimer.
23|🌙|Hvilket ord betyr **Gud** på arabisk?|Allah|Imam / Minaret|**Allah** er det arabiske ordet for Gud. Kristne som snakker arabisk, bruker det også.
23|🎨|Hva er veggene i mange moskeer pyntet med?|mønstre og vakker skrift|bilder av dyr / plakater av biler|I moskeer er det nesten aldri bilder av mennesker. I stedet er det vakre **mønstre**.
23|¤hijab|Hva heter skjerfet som noen muslimske kvinner har på håret?|hijab|kippa / turban|Noen bruker **hijab**, og noen gjør det ikke.
23|🌅|Når er den første bønnen på dagen?|tidlig om morgenen|midt på dagen / midt på natta i helgene|Den første bønnen er før sola står opp.
34|🧒🏼|Klassen til Emil besøker moskeen. Emil er ikke muslim. Må han be?|Nei, han kan se og lytte.|Ja, alle som er inne, må be. / Nei, da må han vente ute.|Gjester er velkomne, og ingen må be hvis de ikke vil.
34|🍖|Mange muslimer spiser ikke kjøtt fra ett bestemt dyr. Hvilket?|gris|høne / ku|Mat som er tillatt, kalles **halal**.
34|📖|Hvordan behandler muslimer Koranen?|forsiktig og med respekt|som en vanlig leke / som et underlag for kopper|Mange vasker hendene før de tar i den. Den legges gjerne høyt.
34|🕌|Finnes det moskeer i Norge?|Ja, mange.|Nei, ingen. / Ja, men bare én.|Mange muslimer bor i Norge. Noen moskeer har kuppel og minaret, og andre er i helt vanlige hus.
34|🤝|Mange muslimer gir noe til dem som har lite. Hvorfor?|Det er en viktig del av troen.|Da slipper de å gå på jobb. / De har kjøpt for mye mat.|Den faste gaven til dem som har lite, heter **zakat**.
34|👋|Mange muslimer hilser med «salam». Hva betyr det?|fred|frokost / fort deg|**Salam aleikum** betyr «fred være med dere».
34|🗣️|Koranen ble først skrevet på et språk. Hvilket?|arabisk|norsk / engelsk|Mange barn lærer å lese den på **arabisk**.
45|🕌|Et gammelt verksted er blitt moské. Det har ikke kuppel. Er det en ordentlig moské?|Ja, for folk ber der.|Nei, den må ha kuppel. / Nei, den må være ny.|Det er bruken som gjør et rom til en moské.
45|⛪|Hva har en kirke og en moské til felles?|Folk samles der for å be.|Alle må ta av seg skoene. / Begge har døpefont.|Husene ser ulike ut, men de brukes til noe av det samme.
45|🧭|Omar er på fjelltur og vil be. Hva kan hjelpe ham å finne retningen mot Mekka?|et kompass|en sovepose / en paraply|Fra Norge ligger Mekka mot sørøst. Mange bruker en app med kompass.
45|⏰|Bønnen er til litt ulik tid gjennom året. Hvorfor?|Tidene følger sola.|Klokka i moskeen går feil. / Imamen bestemmer det med terning.|Om sommeren står sola opp mye tidligere enn om vinteren.
45|👟|Hvorfor er det høflig å ta av seg skoene når du besøker en moské?|Folk legger pannen mot teppet.|Skoene er for dyre. / Teppet er fullt av knapper.|Når noen skal ha ansiktet mot gulvet, må det være rent.
45|💬|Sara sier: «Alle muslimer er helt like.» Hva er riktig?|Muslimer er ulike, som alle andre.|Ja, alle gjør akkurat det samme. / Ja, alle kommer fra samme by.|Det finnes nesten to milliarder muslimer i verden.
45|🎨|Hvorfor er det mønstre og ikke bilder av Gud i en moské?|Muslimer mener at Gud ikke kan tegnes.|Ingen har hatt tid til å tegne. / Mønstre er lettere å vaske.|I islam skal ingen lage bilder av Gud. Mønstre og skrift brukes i stedet.
5|🧒🏽|Noor går med hijab. Søsteren hennes gjør det ikke. Begge er muslimer. Hvordan kan det være?|De velger ulikt.|Bare den ene har hår. / Den ene har glemt den hjemme i fem år.|Muslimer mener ulike ting om hijab. Begge skal møtes med respekt.
5|🌙|Klassen skal på skitur mens Adams storebror faster. Hva er omtenksomt?|Spørre hva som passer for ham|Spise nistepakka rett foran ham / Si at han må drikke|Når noen faster, spiser og drikker de ikke mens det er lyst.
5|🤲🏽|Hvordan er det like for alle i moskeen når de ber?|De står side om side.|De rikeste står på en scene. / De yngste må stå ute.|Fattig og rik står i samme rad. Det viser at alle er like mye verdt.
5|🕌|I noen land roper en mann fra minareten. Hva betyr det?|At det er tid for bønn|At noen har mistet en katt / At butikken stenger|Det heter **bønnerop**. I Norge bruker de fleste en app eller en klokke.
5|📖|Noen kan hele Koranen utenat. Hva krever det?|Mye øving i mange år|En veldig høy stemme / Et stort bord|En som kan hele Koranen utenat, kalles **hafiz**.
5|👋|Du møter en muslimsk venn på vei inn i moskeen. Hva er fint å si?|«Salam! Ha en god dag.»|«Hvorfor går du dit?» / «Kom heller og spill!»|En vennlig hilsen er alltid fin.`);
tips(MOL, [[/besøk/, "Hvordan vil du at gjester skal være hos deg?"], [/heter|Hva viser/, "Tenk på turen inne i moskeen."]]);
const MOTR = [["moske", "vask", "vaskeplassen", "Her vasker man seg før bønnen.", "stedet der man vasker seg før bønnen"], ["moske", "koran", "Koranen", "Koranen ligger på et stativ, så den ikke er på gulvet.", "den hellige boka"], ["moske", "imam", "imamen", "Imamen står foran de andre og leder bønnen.", "den som leder bønnen"], ["moske", "mihrab", "nisjen i veggen", "Nisjen heter **mihrab** og viser retningen mot Mekka.", "det som viser retningen mot Mekka"], ["moske", "minbar", "trappa til imamen", "Trappa heter **minbar**.", "stedet der imamen står og snakker på fredager"], ["moske", "tider", "tavla med bønnetidene", "Tavla viser når det er tid for bønn.", "tavla som viser når det er tid for bønn"], ["moskeute", "minaret", "minareten", "**Minareten** er det høye tårnet.", "det høye, smale tårnet"], ["moskeute", "kuppel", "kuppelen", "**Kuppelen** er det runde taket.", "det runde taket"], ["moskeute", "fontene", "vannet", "I vannet kan man vaske seg.", "stedet ute med vann"], ["moskeute", "inngang", "døra", "Her går folk inn.", "stedet der folk går inn"]];
const MOTING = [["¤moske.vask", "her vasker man seg", "vaskeplassen"], ["¤moske.koran", "den hellige boka", "Koranen"], ["¤moske.nisje", "viser veien mot Mekka", "mihrab"], ["¤moske.trapp", "her snakker imamen", "minbar"], ["¤moske.tid", "viser når det er bønn", "bønnetidene"], ["¤moske.taarn", "et høyt tårn", "minareten"], ["¤moske.kuppel", "et rundt tak", "kuppelen"]];
const MOHAR = ["et teppe å be på", "en plass å vaske seg", "Koranen", "en nisje mot Mekka", "en tavle med bønnetider", "en hylle til sko"], MOIKKE = ["en døpefont", "et svømmebasseng", "et stort orgel", "en kasse med leker til salgs", "en scene med trommer", "en bilbane"];
const BONN = ["💧 Vaske hender og ansikt", "👟 Ta av seg skoene", "🧭 Snu seg mot Mekka", "🤲🏽 Be"];
ferdighet({
  id: "kr2-moske", fag: "krle", trinn: 2, kap: "Moské, synagoge og tempel", navn: "Moskeen og islam", ikon: "🕌", om: "Ta av deg skoene, og bli med inn på det myke teppet.",
  forklar: () => [
    { t: "**Moskeen** er gudshuset til muslimer. Religionen heter **islam**.", f: BI("*moskeute", 330) },
    { t: "Det runde taket heter **kuppel**. Det høye tårnet heter **minaret**. Øverst er det ofte en månesigd.", f: rad([["moske.kuppel", "kuppel"], ["moske.taarn", "minaret"], ["moske.maane", "månesigd"]]) },
    { t: "Før bønnen **vasker** man seg. Skoene står igjen utenfor.", f: rad([["moske.vask", "vaske seg"], ["moske.teppe", "mykt teppe"]]) },
    { t: "**Imamen** leder bønnen. Nisjen i veggen viser hvilken vei **Mekka** er. Muslimer ber den veien.", f: BI("*moske", 330, { lys: ["imam", "mihrab"], navn: ["imam", "mihrab"] }) },
    { t: "Den hellige boka heter **Koranen**. Muslimer tar godt vare på den.", f: BI("moske.koran", 240) },
    { t: "Mange muslimer ber **fem ganger** om dagen, fra morgen til kveld.", f: kort([["🌅", "1"], ["☀️", "2"], ["🌤️", "3"], ["🌇", "4"], ["🌙", "5"]], { s: 20 }) },
    { t: "Se deg rundt selv! **Trykk** på det du vil vite mer om.", f: F.bilde("moske", { utforsk: { kuppel: ["kuppelen", "Det runde taket. Det gir fin lyd."], mihrab: ["nisjen i veggen", "Den viser veien mot Mekka."], minbar: ["trappa", "Her står imamen og snakker på fredager."], imam: ["imamen", "Han leder bønnen."], teppe: ["teppet", "Det er mykt og rent. Her ber folk."], vask: ["vaskeplassen", "Her vasker folk seg før de ber."], koran: ["Koranen", "Den hellige boka til muslimer."], tider: ["bønnetidene", "Tavla viser når det er tid for bønn."] } }) },
    { t: "Mange moskeer tar imot besøk. Noen har en egen dag der alle er velkomne.", f: snakk([["👦🏽", "Hei! Vil du se moskeen vår?"], ["👧🏼", "Ja! Hvor setter jeg skoene?"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på turen i moskeen.";
    if (n <= 4 && t < [.4, .34, .22, .1][n - 1]) { const x = r.av(MOTR), navn = n === 1 || n === 2 && r.sjanse(.4); return TR(x[0], x[1], `Trykk på **${navn ? x[2] : x[4]}**.`, x[3], x[0] === "moske" ? "Se på veggene, gulvet og langs sidene." : "Se på hele bygningen, også foran."); }
    if (n === 1 && t < .55) { const [x, y, z] = r.trekk(MOTING, 3); return V(r, `Hvilket bilde passer: **${x[1]}**?`, x[0], [y[0], z[0]], { t: `Dette er ${x[2] === "mihrab" ? "en nisje som heter **mihrab**" : `**${x[2]}**`}: ${x[1]}.`, f: BI(x[0].slice(1), 220) }, "Se nøye på hvert bilde."); }
    if (n >= 2 && n <= 4 && t < [0, .5, .42, .3][n - 1]) { const l = r.trekk(MOTING, n === 2 ? 3 : 4), ord = n === 4; return PA(ord ? "Hva heter det? Finn par." : "Hva brukes det til? Finn par.", l.map(x => [x[0], ord ? x[2] : x[1]]), { t: l.map(x => `${stor1(x[2])}: ${x[1]}.`).join(" "), f: rad(l.map(x => [x[0].slice(1), x[2]]), { kol: 2, anim: false, maks: 120 }) }, "Begynn med det du er sikrest på."); }
    if (n >= 2 && t < [0, .58, .54, .4, .12][n - 1]) { const l = n === 2 ? BONN.slice(0, 3) : BONN; return RE("Yusuf skal be i moskeen. Hva gjør han først? Sett i rekkefølge.", n === 2 ? [BONN[1], BONN[0], BONN[3]] : [BONN[1], BONN[0], BONN[2], BONN[3]], { t: `Skoene av først. Så vasker han seg. ${n === 2 ? "Så ber han." : "Så snur han seg mot Mekka og ber."}`, f: bilder("👟 💧 🤲🏽", 54) }, "Gulvet skal være rent. Hva må da komme først?"); }
    if (n >= 3 && t < [0, 0, .66, .58, .36][n - 1]) { const ja = r.trekk(MOHAR, n === 5 ? 4 : 3), nei = r.trekk(MOIKKE, n > 3 ? 3 : 2); return FL(r, "Hva finner du i en moské? Velg alle som passer.", ja, nei, { t: `I en moské finner vi ${og(ja)}.`, f: BI("*moske", 260) }, "Hva trenger folk når de skal be?"); }
    if (n >= 4 && t < [.68, .56][n - 4]) { const b = r.hel(1, 4); return r.sjanse(.5) ? { type: "tall", sp: `Moren til Zara ber fem ganger om dagen. Hun har bedt ${b === 1 ? "én gang" : `${tallord(b)} ganger`} i dag. Hvor mange er det igjen?`, svar: 5 - b, fig: bilder("🌅 ☀️ 🌤️ 🌇 🌙", 40), hint: "Fem til sammen.", losning: { t: `5 − ${b} = **${5 - b}**.`, f: em("🤲🏽", 58) } } : { type: "tall", sp: `Faren til Ali ber fem ganger om dagen. Hvor mange bønner blir det på ${tallord(b + 1)} dager?`, svar: 5 * (b + 1), fig: bilder("🌅 ☀️ 🌤️ 🌇 🌙", 40), hint: "Tell fem og fem.", losning: { t: `${Array(b + 1).fill(5).join(" + ")} = **${5 * (b + 1)}**.`, f: em("🤲🏽", 58) } }; }
    return SP(MOL, n, r, hint);
  }
});

const SYL = liste(`
12|¤*synagoge|Hvem har synagogen som sitt gudshus?|jøder|bare piloter / bare bønder|**Synagogen** er gudshuset til **jøder**.
12|¤=jodedom|Hvor mange spisser har stjernen?|seks|fire / ti|Den heter **davidsstjernen** og har **seks** spisser.
12|¤syn.tora|Hva slags bok er dette?|en rull|en tegneserie / en kalender|**Toraen** er skrevet for hånd på en lang rull.
12|¤syn.tora|Hva heter den hellige boka til jøder?|Toraen|Koranen / kokeboka|I **Toraen** står fortellingene om blant andre Noa, Josef og Moses.
12|¤syn.skap|Hvor ligger torarullene når de ikke er i bruk?|i et vakkert skap|under en av benkene / på en hylle på kjøkkenet|Skapet heter **toraskapet** og står foran i synagogen.
12|¤syn.menora|Hvor mange lys er det i denne staken?|sju|to / tjue|Staken heter **menora** og har **sju** armer.|Tell flammene.
12|¤kippa|Hva har mange jødiske gutter og menn på hodet i synagogen?|en liten, rund lue|en hjelm / en flosshatt|Den heter **kippa**. Den viser respekt for Gud.
12|¤sab.lys|Hva tenner mange jøder fredag kveld?|🕯️ lys|🎇 raketter / 🔦 lommelykter|Lysene viser at **sabbaten** begynner.
12|¤sab.brod|Hva ligger under det blå kledet på sabbatsbordet?|🍞 flettede brød|🍰 en kake / 🐟 en fisk|Brødene heter **challa** og er flettet, som håret i en flette.
12|🛋️|Hva gjør mange jøder på sabbaten?|😌 Hviler sammen|🧹 Vasker hele huset / 🛒 Handler mat|Sabbaten er **hviledagen**. Da er familien sammen.
12|¤syn.lys|Lyset foran toraskapet slukkes aldri. Hva heter det?|det evige lyset|kjøkkenlyset / bursdagslyset|**Det evige lyset** minner jøder om at Gud alltid er der.
12|✡️|Hva heter religionen til jøder?|jødedom|islam / hinduisme|**Jødedommen** er en veldig gammel religion.
23|🗓️|Når er sabbaten?|fra fredag kveld til lørdag kveld|fra mandag morgen til tirsdag morgen / hele den siste uka i juli|Sabbaten begynner når sola går ned på fredag.
23|⭐|Når er sabbaten over?|Når tre stjerner er på himmelen|Når klokka ringer i friminuttet / Når alle har sovet i tre timer|Når det er mørkt nok til å se tre stjerner lørdag kveld, er sabbaten over.
23|👆|Hvorfor peker de med en liten stav når de leser i Toraen?|Da tar ingen på skriften.|Da går lesingen mye fortere. / Staven lyser når det er mørkt.|Staven ser ut som en liten hånd. Den heter **yad**.
23|📜|Hvilket språk er torarullen skrevet på?|hebraisk|norsk / fransk|**Hebraisk** leses fra høyre mot venstre.
23|🧑🏽‍🏫|Hva heter en jødisk lærer og leder?|rabbiner|imam / prest|En **rabbiner** kan mye om Toraen og leder ofte menigheten.
23|¤syn.bord|Hva brukes det store bordet midt i synagogen til?|Å lese fra Toraen|Å spille bordtennis / Å spise frokost|Plassen med bordet heter **bima**.
23|👋|Hva sier mange jøder til hverandre på sabbaten?|«Shabbat shalom!»|«God jul!» / «Id mubarak!»|Det betyr omtrent «fredelig sabbat».
23|🕎|Hva er forskjellen på en menora og hanukkastaken?|Menoraen har sju lys, den andre har ni.|Menoraen har to lys, den andre har tjue. / Menoraen er til bursdag, den andre er til jul.|Hanukkastaken har åtte lys og ett hjelpelys. Det blir ni.
23|🍽️|Mat som følger de jødiske reglene, har et eget navn. Hva heter den?|kosher|taco / dessert|I **kosher** mat er det for eksempel ikke svinekjøtt.
34|📜|Å skrive en torarull for hånd tar omtrent et år. Hvordan må den som skriver, være?|nøyaktig og tålmodig|veldig rask og litt slurvete / veldig sterk og høy|Ikke en eneste bokstav skal være feil.
34|🎉|Når jødiske barn er 12 eller 13 år, leser mange fra Toraen for alle. Hva heter festen?|bar mitsva eller bat mitsva|dåp, akkurat som i kirken / ramadan, akkurat som i moskeen|Guttene har **bar mitsva**, og jentene har **bat mitsva**.
34|🕍|I Norge er det synagoger i to byer. Hvilke?|Oslo og Trondheim|Hammerfest og Halden / Bodø og Arendal|Det bor ikke så mange jøder i Norge, men de har vært her i over 150 år.
34|🧒🏻|Hanna spiser ikke kjøttpizzaen på klassefesten. Hun spiser kosher. Hva er lurt neste gang?|Spørre hva hun kan spise|Si at hun må smake litt / La være å be henne på festen|Når vi spør, kan alle være med.
34|🛐|Hva er likt i en synagoge og en kirke?|Folk ber og synger der.|Begge har en døpefont til babyer. / Begge har kors på taket.|I begge gudshusene samles folk for å be, synge og lytte.
34|📖|Toraen finnes også i Bibelen. Hvilke fortellinger deler jøder og kristne?|Noa, Josef og Moses|Sakkeus og stormen / Krishna og smøret|Derfor kalles religionene gjerne søsken.
34|🧥|Forhenget foran Toraen er ofte av fint stoff og har gull på seg. Hva viser det?|At Toraen er dyrebar|At det trekker fra vinduet / At noen glemte det der|Vi tar ekstra godt vare på det som er viktig for oss.
45|📵|Hanna svarer ikke på meldinger på lørdag. Hva kan grunnen være?|Hun holder sabbat.|Hun er sint på deg. / Hun har glemt navnet ditt.|Mange jøder bruker ikke telefon på hviledagen.
45|🛋️|Hvorfor kan det være godt for alle å ha en hviledag?|Da får vi tid til hverandre.|Da får vi mer lekser å gjøre. / Da slipper vi å spise mat.|Jøder har hatt en slik dag i flere tusen år.
45|✡️|Noen i klassen lager en vits om jøder. Det er ikke morsomt. Hva gjør du?|Sier fra og henter en voksen|Ler litt for å få være med de andre / Forteller den videre til noen|Ingen skal bli ertet for religionen sin.
45|🕯️|Hva kan **det evige lyset** få oss til å tenke på?|Noe som aldri tar slutt|Noe som snart er borte / Noe som er dyrt å kjøpe|Jøder tenker på at Gud alltid er hos dem.
45|¤kippa|Leo er på besøk i synagogen og får låne en kippa. Er han da blitt jøde?|Nei, han viser respekt som gjest.|Ja, med en gang han tar den på. / Ja, men bare til den dagen er over.|Gutter og menn på besøk får ofte låne en kippa.
45|📜|Hvorfor leser de fortsatt fra en rull, når de har vanlige bøker?|For å ta vare på en skikk|For å slippe å bla i en tung bok / For å spare papir og blekk|Slik har jøder lest Toraen i flere tusen år.
5|📖|Hvorfor har jøder og kristne noen av de samme fortellingene?|Kristendommen vokste fram fra jødedommen.|De har samme forfatter i dag. / De har byttet bøker ved en feil.|Jesus og de første kristne var jøder.
5|🍽️|Kosher betyr «passende». Hva er da kosher mat?|Mat som passer til reglene|Mat som passer i lomma / Mat som er veldig dyr|Noen jøder følger alle reglene, og andre følger noen få.
5|🛋️|Bestemor sier: «Sabbaten er en gave hver uke.» Hva mener hun?|At de skal hvile og ha det fint|At de må reise bort fra huset / At alle får pakker|På sabbaten tar de en pause fra arbeidet.
5|⭐|Det er lørdag. Leo ser to stjerner. Er sabbaten over?|Nei, det må være tre.|Ja, to er mer enn nok. / Nei, det må være hundre.|Når **tre** stjerner er på himmelen, er sabbaten over.
5|📜|En torarull blir gammel og utslitt. Hva gjør jøder med den?|Begraver den med respekt|Kaster den i søpla / Lager papirfly av den|Det som er hellig, behandles pent, også når det er slitt.
5|👂|Klassen er på besøk. Rabbineren synger på hebraisk, og du forstår ikke ordene. Hva passer best?|Lytte og kjenne på stemningen|Synge noe annet høyere / Le av språket|Vi kan ha glede av noe vi ikke forstår.
5|🤝|Hanna er jøde, og Ali er muslim. De er bestevenner. Hva er sant?|Man kan tro ulikt og være venner.|De må slutte å være venner. / En av dem må bytte religion.|Vennskap handler om å bry seg om hverandre.`);
tips(SYL, [[/lys/, "Se nøye på flammene og staken."], [/heter/, "Tenk på turen i synagogen."]]);
const SYTR = [["synagoge", "tora", "torarullen", "Torarullen ligger på bordet.", "den hellige boka, som er en rull"], ["synagoge", "menora", "lysestaken", "Staken heter **menora** og har sju lys.", "staken med sju lys"], ["synagoge", "lys", "lyset som aldri slukkes", "Det heter **det evige lyset** og henger foran skapet.", "det evige lyset"], ["synagoge", "forheng", "forhenget med stjernen", "Forhenget er lilla og har en davidsstjerne.", "stoffet med davidsstjernen på"], ["synagoge", "benker", "en benk", "Her sitter folk.", "stedet der folk sitter"], ["synagoge", "skap", "skapet med torarullene", "I **toraskapet** står torarullene når de ikke er i bruk.", "stedet der torarullene står når de ikke leses"], ["sabbat", "lys", "sabbatslysene", "To lys tennes fredag kveld.", "det som tennes når sabbaten begynner"], ["sabbat", "brod", "brødene", "Brødene heter **challa**.", "de flettede brødene under kledet"], ["sabbat", "stjerner", "stjernene i vinduet", "Når tre stjerner er på himmelen, er sabbaten over.", "det som viser at sabbaten er over"]];
const SYTING = [["¤syn.tora", "Toraen", "den hellige boka"], ["¤syn.menora", "menoraen", "stake med sju lys"], ["¤syn.lys", "det evige lyset", "slukkes aldri"], ["¤syn.skap", "toraskapet", "her står rullene"], ["¤sab.brod", "challa", "flettet brød"], ["¤=jodedom", "davidsstjernen", "seks spisser"], ["¤sab.lys", "sabbatslysene", "tennes fredag kveld"]];
const SABJA = ["🕯️ Tenne to lys", "🍞 Spise flettet brød", "🫂 Være sammen med familien", "🎶 Synge ved bordet", "😌 Hvile", "🚶 Gå til synagogen", "📖 Lese sammen"], SABNEI = ["💼 Gå på jobb", "🛒 Handle i butikken", "🧹 Vaske huset", "🔨 Snekre på taket", "💻 Skrive på PC-en"];
ferdighet({
  id: "kr2-synagoge", fag: "krle", trinn: 2, kap: "Moské, synagoge og tempel", navn: "Synagogen og jødedommen", ikon: "🕍", om: "En lang rull, et lys som aldri slukkes, og hviledagen sabbat.",
  forklar: () => [
    { t: "**Synagogen** er gudshuset til jøder. Religionen heter **jødedom**. Stjernen med seks spisser heter **davidsstjernen**.", f: F.symbol("jodedom", { b: 130, alt: "Davidsstjernen" }) },
    { t: "Slik kan det se ut inne. Foran står et skap med et vakkert forheng.", f: BI("*synagoge", 340) },
    { t: "I skapet ligger **Toraen**, den hellige boka. Den er en lang rull, skrevet for hånd på hebraisk.", f: rad([["syn.skap", "toraskapet"], ["syn.tora", "Toraen"]]) },
    { t: "**Menoraen** har sju lys. **Det evige lyset** henger foran skapet og slukkes aldri.", f: rad([["syn.menora", "menora"], ["syn.lys", "det evige lyset"]]) },
    { t: "Hver fredag kveld begynner **sabbaten**, hviledagen til jøder. Mange tenner to lys rett før sola går ned. Så spiser familien flettet brød.", f: BI("*sabbat", 340) },
    { t: "Når det er tre stjerner på himmelen lørdag kveld, er sabbaten over.", f: BI("sab.stjerner", 220) },
    { t: "Gå rundt i synagogen selv! **Trykk** på det du lurer på.", f: F.bilde("synagoge", { utforsk: { lys: ["det evige lyset", "Det brenner hele tiden."], skap: ["toraskapet", "Her står torarullene."], forheng: ["forhenget", "Det henger foran skapet og er veldig fint."], menora: ["menoraen", "En stake med sju lys."], bima: ["bimaen", "Her står de når de leser fra Toraen."], tora: ["Toraen", "Den hellige boka er en lang rull."], benker: ["benkene", "Her sitter folk."], galleri: ["galleriet", "Her oppe kan folk også sitte."] } }) },
    { t: "Gutter og menn får ofte låne en liten lue, en **kippa**, når de er på besøk.", f: snakk([["👦🏼", "Får jeg låne en?"], ["👩🏻", "Ja! Velkommen inn."]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på turen i synagogen.", syT = k => { const u = r.sjanse(.5) ? [3] : [0, 2]; return r.trekk(SYTING.filter((_, i) => !u.includes(i)), k); };   // skapet står aldri sammen med rullen og lyset, for de er med på det bildet også
    if (n <= 4 && t < [.36, .32, .2, .1][n - 1]) { const x = r.av(SYTR), navn = n === 1 || n === 2 && r.sjanse(.4); return TR(x[0], x[1], `Trykk på **${navn ? x[2] : x[4]}**.`, x[3], x[0] === "sabbat" ? "Se på bordet og i vinduet." : "Det meste står foran i rommet.", { uten: { forheng: ["skap"], skap: ["forheng", "lys"], tora: ["skap", "forheng", "bima"] }[x[1]] }); }
    if (n === 1 && t < .54) { const [x, y, z] = syT(3); return V(r, `Hvilket bilde viser **${x[1]}**: ${x[2]}?`, x[0], [y[0], z[0]], { t: `${stor1(x[1])}: ${x[2]}.`, f: BI(x[0].slice(1), 200) }, "Hør på forklaringen etter navnet."); }
    if (n >= 2 && n <= 4 && t < [0, .48, .4, .28][n - 1]) { const l = syT(n === 2 ? 3 : 4), ord = n > 2; return PA(ord ? "Hva heter det? Finn par." : "Hva er det? Finn par.", l.map(x => [x[0], x[ord ? 1 : 2]]), { t: l.map(x => `${stor1(x[1])}: ${x[2]}.`).join(" "), f: rad(l.map(x => [x[0].slice(1), x[1]]), { kol: 2, anim: false, maks: 120 }) }, "Begynn med det du er sikrest på."); }
    if (n >= 2 && t < [0, .64, .58, .5, .24][n - 1]) return TO(r, "Hva passer på sabbaten, hviledagen til jøder?", ["🕯️ Passer", "✋ Ikke på sabbaten"], SABJA, SABNEI, r.hel(4, n < 3 ? 5 : 6), (a, b) => ({ t: `På sabbaten hviler mange jøder. «${ren(a[0])}» passer. «${ren(b[0])}» er arbeid og må vente til sabbaten er over.`, f: BI("*sabbat", 240) }), "Er det hvile, eller er det arbeid?");
    if (n >= 3 && t < [0, 0, .66, .6, .4][n - 1]) { const l = ["🕯️ Lysene tennes på fredag", "🌆 Sola går ned, og sabbaten begynner", "🍞 Familien spiser sammen", "⭐ Tre stjerner lørdag kveld"].slice(0, n === 3 ? 3 : 4); return RE("Sabbaten hjemme hos Hanna. Hva skjer først? Sett i rekkefølge.", l, { t: "Lysene tennes rett før sola går ned. Så spiser de. Når det er tre stjerner på himmelen neste kveld, er sabbaten over.", f: BI("*sabbat", 260) }, "Lysene må være tent før hvilen begynner."); }
    if (n >= 4 && t < [.68, .54][n - 4]) { const a = r.hel(1, 6), m = r.hel(2, 3); return r.sjanse(.5) ? { type: "tall", sp: `Menoraen har sju lys. ${a === 1 ? "Ett" : stor1(tallord(a))} er tent. Hvor mange er ikke tent?`, svar: 7 - a, fig: bilder(Array(a).fill("🕯️").join(" "), 44), hint: "Sju lys til sammen.", losning: { t: `7 − ${a} = **${7 - a}**.`, f: BI("syn.menora", 160) } } : { type: "tall", sp: `Davidsstjernen har seks spisser. Hvor mange spisser har ${tallord(m)} stjerner?`, svar: 6 * m, fig: F.symbol("jodedom", { b: 100, alt: "Davidsstjernen" }), hint: "Legg sammen seks og seks.", losning: { t: `${Array(m).fill(6).join(" + ")} = **${6 * m}**.`, f: F.symbol("jodedom", { b: 90, alt: "Davidsstjernen" }) } }; }
    return SP(SYL, n, r, hint);
  }
});

const TEL = liste(`
12|¤hin.gud|Hvilket dyr ligner guden Ganesha på?|🐘 en elefant|🐱 en katt / 🐸 en frosk|**Ganesha** har hode som en elefant. Mange hinduer ber til ham før de begynner på noe nytt.
12|¤hin.klokke|Hva gjør mange når de går inn i et hindutempel?|🔔 Ringer med klokka|📯 Blåser i horn / 🥁 Slår på tromme|Klokka sier: Nå er jeg her!
12|¤hin.gaver|Hva gir folk til gudene i tempelet?|🌺 blomster og frukt|🧦 gamle sokker / 🔋 batterier|Gavene viser at de er takknemlige.
12|¤bud.buddha|Hvem viser figuren i det buddhistiske tempelet?|Buddha|Ganesha / Noa|**Buddha** var en lærer som levde for lenge siden.
12|¤bud.munk|Munken sitter helt stille. Hva gjør han?|🧘 Mediterer|😴 Sover / 🎮 Spiller et spill|Å **meditere** er å sitte stille og legge merke til pusten.
12|¤bud.flagg|Hva er det som henger og blafrer i vinden?|bønneflagg|klesvask / ballonger|På flaggene står det bønner. Mange buddhister tenker at vinden sprer de gode ønskene.
12|¤bud.lotus|Hva heter denne blomsten?|lotus|løvetann / tulipan|**Lotusen** vokser opp fra gjørma, men blir ren og vakker.
12|¤hin.moenster|Hva er det fine mønsteret på gulvet laget av?|🎨 farget pulver|🍝 spagetti / 🧱 murstein|Mønsteret ønsker alle velkommen.
12|👟|Hva gjør man med skoene når man går inn i et tempel?|Tar dem av|Pusser dem / Bytter med noen|Både hinduer og buddhister tar av seg skoene.
12|¤hin.prest|Hva holder presten i hånda?|🔥 en lampe med ild|🍦 en is / ☂️ en paraply|Presten svinger lampen foran guden. Det heter **arti**.
12|🛕|Hva heter gudshuset til hinduer?|et tempel|en kirke / en moské|Både hinduer og buddhister har **templer**.
12|¤krishna|Hva spiller Krishna på?|🎶 fløyte|🥁 trommer / 🎹 piano|Guden **Krishna** blir ofte tegnet med blå hud og fløyte.
23|🛕|Hva heter religionen til hinduer?|hinduisme|buddhisme / jødedom|**Hinduismen** er en av verdens eldste religioner.
23|¤=buddhisme|Hva heter religionen som følger Buddha?|buddhisme|hinduisme / islam|Tegnet er et hjul med åtte eiker.
23|🙏|Mange hinduer ber til flere guder. Hva er Lakshmi gudinne for?|lykke og rikdom|torden og lyn / fisk og båter|**Lakshmi** sitter i en lotusblomst.
23|🏠|Mange hinduer har et lite alter hjemme. Hva gjør de der?|Ber og gir små gaver|Ser på TV / Lager middag|Det heter **puja**.
23|¤bud.stupa|Hva er dette bygget?|en stupa|en iglo / et kirketårn|En **stupa** er et rundt byggverk som minner om Buddha. Mange går rundt den og ber.
23|¤bud.lys|Hva tenner mange buddhister foran Buddha?|lys og røkelse|et stort bål / en brødrister|Lyset minner om klokskap. **Røkelse** er pinner som lukter godt når de brenner.
23|💛|Hva lærte Buddha folk om dyr og mennesker?|Ikke skad noe som lever.|De sterkeste skal bestemme. / Bare store dyr er viktige.|Derfor er det noen buddhister som ikke spiser kjøtt.
23|🐄|Hvilket dyr er ekstra hellig for mange hinduer?|🐄 kua|🐖 grisen / 🐓 høna|Kua gir melk og blir behandlet med respekt.
23|👋|Hva sier mange hinduer når de hilser med hendene sammen?|«Namaste»|«Salam» / «Shalom»|**Namaste** betyr omtrent «jeg bøyer meg for deg».
23|¤=hinduisme|Hvem bruker dette tegnet?|hinduer|jøder / kristne|Tegnet leses **om** og er en hellig lyd.
34|🤔|Hva sier de fleste buddhister om Buddha?|Han var et menneske og en lærer.|Han er guden for alle elefantene. / Han skapte verden på seks dager.|Buddhister følger rådene til **Buddha**.
34|🐘|Hvorfor ber mange hinduer til Ganesha når de skal begynne på noe nytt?|Han fjerner det som står i veien.|Han er den raskeste til å løpe. / Han passer på at det regner.|For eksempel før skolestart, en reise eller et bryllup.
34|🛕|Finnes det templer i Norge?|Ja, det finnes flere.|Nei, de finnes bare i India. / Ja, men bare under vann.|I Norge finnes det både hindutempler og buddhistiske templer.
34|🧘|Hvorfor mediterer mange buddhister?|For å bli rolige og kloke|For å vinne en konkurranse / For å slippe å spise|Når tankene er rolige, er det lettere å være snill.
34|¤bud.flagg|Bønneflaggene har fem farger. Hvilke?|blå, hvit, rød, grønn og gul|svart, grå, brun, lilla og rosa / bare oransje|Fargene står for himmel, luft, ild, vann og jord.
34|🍌|Når presten har gitt maten til gudene, får folk litt av den tilbake. Hvordan føles det for hinduer?|Som en velsignelse|Som en straff / Som en vits|Maten heter **prasad**.
45|🌍|Mange hinduer og buddhister tror at vi blir født på nytt etter døden. Hva heter det?|gjenfødelse|overraskelse / fødselsdag|Derfor er det viktig å leve godt og ikke skade andre.
45|🪷|Lotusen vokser i gjørme, men blir ren og vakker. Hva kan den lære oss?|Noe fint kan komme av noe vanskelig.|Vi bør alltid bo i gjørma. / Blomster skal ikke vannes.|Derfor er lotusen viktig både for hinduer og buddhister.
45|🛕|Hva er likt i et hindutempel, en moské og et buddhistisk tempel?|Man tar av seg skoene.|Man ringer med kirkeklokker. / Man leser fra Toraen.|Å ta av skoene viser respekt og holder gulvet rent.
45|🐘|Kim ler av bildet av Ganesha foran Priya, som er hindu. Hva bør Kim tenke på?|At Ganesha er hellig for Priya|At Priya er for liten til å forstå / At det er lov å le av alt|Vi kan synes at noe er nytt og rart. Men vi ler ikke av det som er hellig for andre.
45|🙏|En kristen har ett kors i stua. En hindu har flere gudebilder. Hva er likt?|Begge har noe som minner om troen.|Begge har kjøpt det samme bildet. / Begge har pynt til jul.|Folk viser troen sin på ulike måter.
45|🧘|Emil er sint. Han setter seg og puster rolig ti ganger. Hvem gjør noe som ligner?|munken|kokken / løperen|Man trenger ikke å være buddhist for å bli rolig av å puste.
5|🧘|Du sitter stille og hører bare på pusten. En tanke dukker opp. Hva sier mange buddhister at du kan gjøre?|La den komme og gå|Bli sint på tanken / Reise deg og gi opp|Å meditere er å øve. Tankene kommer, og så går de videre.
5|🐘|I hinduismen finnes det mange guder. Mange hinduer sier at de likevel hører sammen. Hva er de da en del av?|Én stor kraft|En lang tegneserie / Et stort fotballag|Den store kraften heter **brahman**, og den viser seg på mange måter.
5|🔔|Hvorfor ringer mange med klokka når de går inn i et hindutempel?|For å si fra til guden|For å si at det er friminutt / For å vekke naboene|Klokka kan også hjelpe folk til å samle tankene.
5|👑|Buddha var en prins som hadde alt han ønsket seg. Likevel dro han hjemmefra. Hva ville han finne ut?|Hvorfor folk har det vondt|Hvor det fineste slottet lå / Hvem som var rikest|Prinsen het **Siddharta**. Siden fikk han navnet Buddha.
5|🌺|Priya tar med en blomst til Lakshmi. Mamma sier: «Det er tanken som teller.» Hva mener hun?|En liten gave er også god.|Blomsten er for liten til å gis. / Priya må telle blomstene.|Det viktigste er at gaven gis med glede.
5|☸️|Hjulet er tegnet til buddhistene. Det har åtte eiker. Hva minner de om?|Åtte råd for å leve godt|Åtte dager i uka / Åtte sjokoladebiter|Rådene handler for eksempel om å snakke vennlig og ikke skade noen.
5|🙏|Emil glemmer å ta av skoene i tempelet. Hvordan kan en voksen si fra på en vennlig måte?|«Hos oss tar vi av skoene.»|«Du er en slem gutt!» / «Vi vil ikke ha gjester!»|Vi kan ikke vite alt. Da er det fint når noen forklarer.
5|🎵|I hindutempelet synger folk, og i det buddhistiske tempelet er det helt stille. Hvem gjør det riktig?|Begge|Bare de som synger / Bare de som er stille|Folk ber og samler tankene på ulike måter.`);
tips(TEL, [[/dyr/, "Tenk på et stort dyr med snabel, eller et dyr som gir melk."], [/likt/, "Hva finner du begge steder?"]]);
TEL.forEach(x => { if (/hvilket dyr ligner/i.test(x.sp)) x.hint = "Se på nesen og ørene."; if (/ekstra hellig/.test(x.sp)) x.hint = "Dyret gir oss melk."; });
const TETR = [["hindutempel", "murti", "gudebildet", "Gudebildet står midt i tempelet. Her er det **Ganesha**.", "guden Ganesha"], ["hindutempel", "klokke", "klokka", "Klokka henger foran i tempelet. Mange ringer når de kommer.", "det man ringer med når man kommer"], ["hindutempel", "gaver", "gavene", "Gavene er blomster og frukt.", "blomstene og frukten til guden"], ["hindutempel", "kolam", "mønsteret på gulvet", "Mønsteret er laget av farget pulver.", "det fargerike mønsteret"], ["hindutempel", "prest", "presten", "Presten holder en lampe med ild.", "den som holder lampen med ild"], ["buddhisttempel", "buddha", "Buddha-figuren", "Figuren av Buddha er gyllen og sitter helt stille.", "figuren av læreren Buddha"], ["buddhisttempel", "stupa", "stupaen", "**Stupaen** er det runde, hvite byggverket.", "det runde, hvite byggverket"], ["buddhisttempel", "munk", "munken", "Munken sitter ute på gresset og mediterer.", "den som sitter ute og mediterer"], ["buddhisttempel", "flagg", "bønneflaggene", "Flaggene henger på en snor og blafrer i vinden.", "det som blafrer i vinden"], ["buddhisttempel", "lotus", "lotusblomstene", "Lotusblomstene står i vaser foran Buddha.", "blomstene foran Buddha"]];
const HINT1 = ["¤hin.gud Ganesha", "¤hin.klokke klokke ved inngangen", "¤hin.lampe lampe med ild", "¤=hinduisme tegnet om", "¤krishna Krishna", "¤lakshmi Lakshmi"], BUDT = ["¤bud.buddha Buddha-figuren", "¤bud.stupa stupa", "¤bud.munk munk i oransje", "¤=buddhisme hjul med åtte eiker", "¤bud.flagg bønneflagg"];
const GUDHUS = [["¤*kirkeute", "kirke", "kristne"], ["¤*moskeute", "moské", "muslimer"], ["¤*synagoge", "synagoge", "jøder"], ["¤*hindutempel", "hindutempel", "hinduer"], ["¤*buddhisttempel", "buddhistisk tempel", "buddhister"]];
ferdighet({
  id: "kr2-tempel", fag: "krle", trinn: 2, kap: "Moské, synagoge og tempel", navn: "Templer: hinduer og buddhister", ikon: "🛕", om: "Ring med klokka, og møt Ganesha og Buddha.",
  forklar: () => [
    { t: "**Hinduer** har templer. Mange hinduer ber til flere guder. Når de kommer inn, ringer mange med en klokke.", f: BI("*hindutempel", 340) },
    { t: "Her er tre av gudene: **Ganesha** med elefanthode, **Lakshmi** i lotusblomsten og **Krishna** med fløyta.", f: BI("*hinduguder", 340) },
    { t: "Folk gir **blomster og frukt** til gudene. Presten svinger en lampe med ild.", f: rad([["hin.gaver", "gaver"], ["hin.prest", "presten"]]) },
    { t: "Se deg rundt i hindutempelet. **Trykk** på klokka først!", f: F.bilde("hindutempel", { utforsk: { helligdom: ["det helligste rommet", "Her står gudebildet."], murti: ["gudebildet", "Dette er Ganesha. Han har elefanthode."], klokke: ["klokka", "Mange ringer med den når de kommer."], prest: ["presten", "Han leder bønnen."], aarti: ["lampen", "Presten svinger den foran guden, og folk synger."], gaver: ["gavene", "Blomster og frukt til guden."], kolam: ["mønsteret", "Det er laget av farget pulver og sier velkommen."] } }) },
    { t: "**Buddhister** har også templer. Der er det en figur av **Buddha**. Buddhister sier at han var en klok lærer, ikke en gud.", f: BI("*buddhisttempel", 340) },
    { t: "Mange buddhister **mediterer**. De sitter stille og kjenner på pusten. Prøv selv: Pust inn. Pust ut.", f: BI("bud.munk", 220) },
    { t: "**Lotusblomsten** er viktig for både hinduer og buddhister. Den vokser i gjørma, men blir ren og vakker.", f: rad([["bud.lotus", "lotus"], ["bud.flagg", "bønneflagg"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på turen i templene.";
    if (n <= 4 && t < [.36, .3, .18, .08][n - 1]) { const x = r.av(TETR), navn = n === 1 || n === 2 && r.sjanse(.4); return TR(x[0], x[1], `Trykk på **${navn ? x[2] : x[4]}**.`, x[3], x[0] === "hindutempel" ? "Se både på gulvet, foran og oppe." : "Se både inne i tempelet og ute på gresset."); }
    if (n === 1 && t < .54) { const x = r.av(GUDHUS), a = r.trekk(GUDHUS.filter(y => y !== x && !(/tempel/.test(x[1]) && /tempel/.test(y[1]))), 2); return V(r, `Hvilket bilde viser ${/moské|kirke|synagoge/.test(x[1]) ? "en" : "et"} **${x[1]}**?`, x[0], a.map(y => y[0]), { t: `Dette er ${/moské|kirke|synagoge/.test(x[1]) ? "en" : "et"} **${x[1]}**, gudshuset til ${x[2]}.`, f: BI(x[0].slice(1), 240) }, "Se på taket, veggene og det som står foran."); }
    if (n >= 2 && t < [0, .46, .36, .24, .16][n - 1]) { const l = r.trekk(GUDHUS, n === 2 ? 3 : n === 3 ? 4 : 5); return PA("Hvem går hit? Finn par.", l.map(x => [x[0], x[2]]), { t: l.map(x => `${stor1(x[1])}: ${x[2]}.`).join(" "), f: rad(l.map(x => [x[0].slice(1), x[1]]), { kol: 2, anim: false, maks: 130 }) }, "Korset, månesigden, stjernen, Ganesha og Buddha kan hjelpe deg."); }
    if (n >= 2 && t < [0, .66, .58, .48, .36][n - 1]) { const A = r.trekk(HINT1, n === 2 ? 2 : 3), B = r.trekk(BUDT, n < 4 ? 2 : 3); return SO(r, "Hører det til hos hinduer eller buddhister?", ["🛕 Hinduer", "☸️ Buddhister"], r.bland([...A.map(x => [x, 0]), ...B.map(x => [x, 1])]), { t: `Hinduer: ${og(A.map(x => ordet(x)))}. Buddhister: ${og(B.map(x => ordet(x)))}.`, f: rad([["*hindutempel", "hinduer"], ["*buddhisttempel", "buddhister"]], { anim: false }) }, "Mange hinduer ber til flere guder. Buddhister følger læreren Buddha."); }
    if (n >= 3 && t < [0, 0, .7, .6, .5][n - 1]) { const l = r.trekk([["¤ganesha", "Ganesha", "elefanthode"], ["¤lakshmi", "Lakshmi", "lykke og rikdom"], ["¤krishna", "Krishna", "blå hud og fløyte"], ["¤bud.buddha", "Buddha", "en klok lærer"]], n === 3 ? 3 : 4); return PA(n === 3 ? "Hvem er det? Finn par." : "Hva passer til hvem? Finn par.", l.map(x => [n === 3 ? x[0] : `${x[0]} ${x[1]}`, n === 3 ? x[1] : x[2]]), { t: l.map(x => `**${x[1]}**: ${x[2]}.`).join(" "), f: rad(l.map(x => [x[0].slice(1), x[1]]), { kol: 2, anim: false, maks: 120 }) }, "Se etter snabelen, fløyta og lotusblomsten."); }
    return SP(TEL, n, r, hint);
  }
});

// n navn, b bilde, h hvem, m måned på hjulet, å årstid, k kjennetegn, f hva de feirer
const HY = {
  jul: { n: "jul", b: "lys4", h: "kristne", m: 12.8, a: "vinter", k: "stjerne og julesanger", f: "at Jesus ble født" },
  hanukka: { n: "hanukka", b: "han.stake", h: "jøder", m: 12.3, a: "vinter", k: "åtte kvelder med lys", f: "lampen som brant i åtte dager" },
  paske: { n: "påske", b: "paske:palme", h: "kristne", m: 3.85, a: "vår", k: "palmegreiner og en tom grav", f: "at Jesus sto opp igjen" },
  holi: { n: "holi", b: "*holi", h: "hinduer", m: 3.3, a: "vår", k: "farger i lufta", f: "at våren kommer" },
  pesach: { n: "pesach", b: "pes.fat", h: "jøder", m: 4.25, a: "vår", k: "flatt, tørt brød", f: "at de ble fri fra Egypt" },
  vaisakhi: { n: "vaisakhi", b: "*vaisakhi", h: "sikher", m: 4.5, a: "vår", k: "tog med oransje flagg", f: "at fellesskapet deres startet" },
  vesak: { n: "vesak", b: "ves.lykter", h: "buddhister", m: 5.5, a: "vår", k: "lykter og Buddha", f: "at Buddha ble født" },
  humanist: { n: "humanistdagen", b: "=humanisme", h: "humanister", m: 6.7, a: "sommer", k: "den lyseste tiden på året", f: "menneskene og jorda" },
  rosh: { n: "rosh hashana", b: "musikk:shofar", h: "jøder", m: 9.7, a: "høst", k: "eple med honning", f: "at et nytt år begynner" },
  diwali: { n: "diwali", b: "div.lamper", h: "hinduer", m: 10.85, a: "høst", k: "mange små lamper", f: "at lyset vinner" }
};
const HYK = Object.keys(HY), hb = k => `¤${HY[k].b}`, AAR = { vinter: "❄️ Vinter", vår: "🌱 Vår", sommer: "☀️ Sommer", høst: "🍂 Høst" };
const HYL = liste(`
12|¤holi.folk|Det er holi. Hva kaster folk på hverandre?|🎨 farget pulver|🌾 korn / ❄️ snøballer|**Holi** er fargefesten til hinduer. Den er om våren.
12|¤pes.fat|Hva kalles festen der jøder spiser flatt, tørt brød?|pesach|jul / holi|**Pesach** er den jødiske påsken.
12|🍎|Jøder dypper eplebiter i noe søtt når det nye året begynner. Hva da?|🍯 honning|🧂 salt / 🌶️ chili|Da ønsker de hverandre et søtt og godt år.
12|¤musikk:shofar|Hva gjør de med hornet når det er jødisk nyttår?|📯 Blåser i det|🥛 Drikker melk av det / 🧦 Tørker sokker på det|Hornet heter **sjofar**. Det er laget av et værhorn.
12|¤vaisakhi.flagg|Hvilken farge har flagget til sikhene på bildet?|🟠 oransje|⚫ svart / 🟢 grønn|I **vaisakhi** går sikher i tog med oransje flagg.
12|¤*vaisakhi|Hva har mange sikher på hodet?|¤turban turban|🎩 flosshatt / ⛑️ hjelm|Mange **sikher** bruker turban. Den kan ha mange farger.
12|¤pinse.due|Kristne feirer pinse. Hvilken fugl er på bildet?|🕊️ en hvit due|🦉 en ugle / 🦜 en papegøye|I **pinsen** er duen et tegn for Den hellige ånd.
12|¤=humanisme|Hvilken årstid er humanistdagen?|☀️ sommer|❄️ vinter / 🍂 høst|**Humanistdagen** er 21. juni, når dagen er på det lengste.
12|🐣|Hvilken årstid er det påske i Norge?|🌱 vår|🍂 høst / ❄️ alltid midt på vinteren|Påsken er i **mars eller april**.
12|🎄|I hvilken måned er det jul?|desember|mai / august|Julaften er den **24. desember**.
12|🌙|Hva følger muslimer når de regner ut når det er ramadan?|🌙 månen|🐦 fuglene / 🌳 trærne|Derfor flytter ramadan seg litt hvert år.
12|¤pes.brod|Hva er spesielt med dette brødet?|Det er helt flatt.|Det er fullt av rosiner. / Det er laget av is.|Brødet heter **matse**. Det har ikke gjær i seg.
23|¤pes.fat|Hva husker jøder når de feirer pesach?|At de ble fri fra Egypt|At de vant en fotballkamp / At de fikk nye hus|Toraen forteller at de hadde det vondt som slaver i Egypt. **Moses** førte dem ut.
23|¤pes.brod|Hvorfor spiser jøder flatt brød i pesach?|De hadde det travelt da de dro.|De liker ikke vanlig brød. / Bakeren hadde stengt.|Toraen forteller at brødet ikke rakk å heve før de måtte reise.
23|¤musikk:shofar|Rosh hashana er nyttår for jøder. Når på året er det?|om høsten|om våren / i desember|**Rosh hashana** er i september eller oktober.
23|🧒🏽|Når er **vaisakhi**, den store festen til sikher?|om våren|om høsten / på nyttårsaften|Vaisakhi er 13. eller 14. **april**.
23|¤*langar|Etter toget i vaisakhi kan alle spise gratis. Hvem får være med?|alle som vil|bare de rikeste / bare de som er 100 år|Sikher deler mat med alle. Det heter **langar**.
23|¤*pinse|Kristne kaller pinsen for bursdagen til noe. Til hva?|kirken|klokka / skolen|Bibelen forteller at vennene til Jesus fikk mot til å fortelle om ham. Slik startet kirken.
23|¤holi.farger|Hvem er det som først og fremst feirer holi?|hinduer|jøder / kristne|**Holi** kommer fra India og feires også i Norge.
23|¤=humanisme|Humanister feirer mennesker og jorda. Hva tror de på?|At mennesker må hjelpe hverandre|At en gud har skapt alt / At sola er en konge|**Humanister** tror ikke på noen gud.
23|🗓️|Hvorfor er det fint å ha et årshjul med høytider i klassen?|Da vet vi når andre feirer.|Da slipper vi å gjøre lekser. / Da går året raskere.|Da kan vi ønske hverandre en god fest.
23|🌸|Hvilke høytider kommer om våren?|holi og påske|jul og hanukka / diwali og rosh hashana|Mange fester om våren handler om nytt liv.
23|🕯️|Hvilke høytider med mye lys kommer når det er mørkt ute?|jul og hanukka|pinse og humanistdagen / holi og påske|Om vinteren er dagene korte. Da er det godt med lys.
34|🌙|Noen år er ramadan om vinteren, og andre år om sommeren. Hvorfor?|Muslimer følger måneåret.|De trekker lodd om datoen. / De velger den kaldeste måneden.|Måneåret er **elleve dager** kortere enn året vårt.
34|🍎|Hvorfor er eple med honning god mat på et nyttår?|Det er et ønske om et søtt år.|Da blir man sterk som en bjørn. / Epler er det eneste som finnes.|Mat kan være et ønske eller et minne.
34|¤pes.fat|På pesachfatet ligger det bitre urter. Hva skal de minne jøder om?|At slavene hadde det vondt|At kokken var i dårlig humør / At grønnsaker er dyre|Smaken får folk til å huske fortellingen.
34|🧒🏼|Ved bordet i pesach stiller det yngste barnet spørsmål. Hvorfor?|Da får de høre fortellingen.|Da får de mindre mat. / Da slipper de å vaske opp.|Barnet spør: «Hvorfor er denne kvelden annerledes?»
34|¤*vaisakhi|Sikher i Oslo har hatt en **turbandag**, der alle fikk prøve turban. Hvorfor gjorde de det?|Så folk skulle bli kjent|Så alle skulle bli sikher / Så ingen skulle bruke lue|Når vi vet mer om hverandre, blir vi tryggere.
34|🗓️|Hvorfor er det ikke påske på samme dato hvert år?|Den følger månen om våren.|Den er når kyllingene klekkes. / Den er når snøen er borte.|Påsken er etter den første **fullmånen** om våren.
34|¤holi.folk|I holi blir folk dekket av farger. Hvem ser rikest ut?|Ingen, alle ser like ut.|Den som har mest gult på seg / Den som står foran|Fargene gjør at ingen ser forskjell på rik og fattig.
34|¤=humanisme|Humanistdagen er når det er lyst lengst. Hva kan lyset minne humanister om?|kunnskap og håp|mørke og kulde / torden og lyn|Mange humanister sier at kunnskap er som et lys.
45|🎄|Mange pynter juletre, enda de ikke tror på Gud. Hvordan kan det være?|Det er en koselig skikk for dem.|De har misforstått datoen. / De må gjøre det.|En høytid kan bety ulike ting for ulike folk.
45|🕯️|Nyttår, holi og påske har noe til felles. Hva?|De handler om noe nytt.|De er i samme uke. / De er bare for barn.|Nytt år, ny vår og nytt liv.
45|👩🏽‍🏫|Prøven er lagt til samme dag som Ali feirer id. Hva er best?|Flytte prøven til en annen dag|Si at Ali må la være å feire / La Ali ta prøven midt på natta|Med årshjulet på veggen kan læreren se slikt på forhånd.
45|¤pes.fat|Hvorfor gjør folk det samme hver gang det er høytid, år etter år?|For å huske fortellingen|For å slippe å tenke selv / For å bli fort ferdig|Det kalles en **tradisjon**. Den går fra de gamle til de unge.
45|¤musikk:shofar|Ved jødisk nyttår sier mange unnskyld til folk de har såret. Hvorfor akkurat da?|For å starte året på en god måte|For å få flere gaver / For å slippe å gjøre det senere|Det er lettere å begynne på nytt når man har ordnet opp.
45|🧒🏾|Zara feirer id. Leo sier: «Id er feil dag, for den var i en annen måned i fjor.» Hva er riktig?|Id flytter seg fordi muslimer følger månen.|Leo har rett, og Zara må vente. / Id er alltid den første i måneden.|Måneåret er kortere enn solåret.`);
tips(HYL, [[/årstid|Når|måned/, "Tenk på årshjulet. Er det kaldt, varmt eller midt imellom?"], [/pesach/, "Tenk på fortellingen om Egypt."]]);
const HYTR = [["humanist", "humanistdagen", "I **juni** er dagen lengst. Da er det humanistdag."], ["rosh", "rosh hashana", "Rosh hashana er i **september**. Det er jødisk nyttår."], ["diwali", "diwali", "Diwali er om høsten, i **oktober eller november**."], ["holi", "holi", "Holi er om våren, i **mars**."], ["jul", "jul", "Jul er i **desember**."], ["islam", "id og ramadan", "Id og ramadan **flytter seg**, fordi muslimer følger månen. Derfor står månen i midten."], ["vesak", "vesak", "Vesak er i **mai**."], ["hanukka", "hanukka", "Hanukka er rett før jul."]];
const HYBI = [["pesach", "egg", "egget", "Egget ligger øverst på **pesachfatet**."], ["pesach", "matse", "det flate brødet", "Det flate brødet heter **matse**."], ["pesach", "vin", "glassene", "I glassene er det vin. Barna får druesaft."], ["pesach", "karpas", "persillen", "Persillen dyppes i saltvann. Det minner om tårer."], ["holi", "skaal", "skålene med farger", "I skålene er det **farget pulver**."], ["holi", "baal", "bålet", "Kvelden før **holi** tenner mange et bål."], ["holi", "vann", "barnet som spruter fargevann", "I **holi** spruter barna farget vann på hverandre."], ["vaisakhi", "flagg", "flagget til sikhene", "Flagget er oransje og har tegnet til **sikhene**."], ["vaisakhi", "vogn", "vogna med den hellige boka", "Den hellige boka til sikhene kjøres på en pyntet vogn."], ["pinse", "due", "duen", "Duen er et tegn for **Den hellige ånd**."], ["langar", "mat", "maten på gulvet", "Alle får spise gratis. Det heter **langar**."]];
const HYNA = { pesach: "Dette er bordet i pesach.", holi: "Her feirer de holi.", vaisakhi: "Her feirer sikhene vaisakhi.", pinse: "Dette er fortellingen om pinse.", langar: "Her spiser alle sammen hos sikhene." };
const HYSP = { humanist: "i juni", rosh: "i september", diwali: "sist i oktober", holi: "i mars, med tegnet til hinduene", jul: "rett etter hanukka, med korset", islam: "midt i hjulet, med månen", vesak: "midt i mai, med tegnet til buddhistene", hanukka: "i desember, med stjernen" };
const MNDN = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];
ferdighet({
  id: "kr2-hoytider", fag: "krle", trinn: 2, kap: "Moské, synagoge og tempel", navn: "Årshjulet med høytider", ikon: "🌙", om: "Vinter, vår, sommer og høst: Hvem feirer hva, og når?",
  forklar: () => [
    { t: "Et år har fire **årstider**. I hver av dem er det noen som feirer en høytid.", f: kort([["❄️", "vinter"], "→", ["🌱", "vår"], "→", ["☀️", "sommer"], "→", ["🍂", "høst"]], { s: 19 }) },
    { t: "Dette er **årshjulet**. Merkene viser når høytidene er. **Trykk** på merkene!", f: F.bilde("kalender", { utforsk: { jul: ["jul", "Kristne feirer at Jesus ble født."], paske: ["påske", "Kristne feirer at Jesus sto opp igjen."], pinse: ["pinse", "Kristne husker hvordan kirken startet."], pesach: ["pesach", "Jøder feirer at de ble fri fra Egypt."], rosh: ["rosh hashana", "Jøder feirer nyttår."], hanukka: ["hanukka", "Jøder tenner lys i åtte kvelder."], diwali: ["diwali", "Hinduer tenner mange små lamper."], holi: ["holi", "Hinduer kaster farger på hverandre."], vesak: ["vesak", "Buddhister feirer Buddha."], vaisakhi: ["vaisakhi", "Sikher går i tog og deler mat."], humanist: ["humanistdagen", "Humanister feirer mennesker og jorda."], islam: ["ramadan og id", "Muslimer følger månen. Derfor flytter festen seg."] } }) },
    { t: "**Vår:** Hinduer feirer **holi** med farger. Jøder feirer **pesach** og spiser flatt brød.", f: rad([["holi.folk", "holi"], ["pes.fat", "pesach"]]) },
    { t: "Sikher feirer **vaisakhi** om våren. De går i tog og deler mat med alle.", f: BI("*vaisakhi", 330) },
    { t: "Kristne feirer **pinse** når våren blir til sommer. Da husker de hvordan kirken startet. Duen er et tegn for Den hellige ånd.", f: BI("*pinse", 320) },
    { t: "**Sommer:** Humanister har sin dag i juni. **Høst:** Jøder feirer nyttår. Det heter **rosh hashana**. De blåser i horn og spiser eple med honning.", f: rad([["=humanisme", "humanistdagen"], ["musikk:shofar", "rosh hashana"]], { maks: 130 }) },
    { t: "Muslimer følger **månen**. Derfor kan ramadan og id være om vinteren, våren, sommeren eller høsten.", f: F.hoytidshjul({ lys: ["islam"], anim: false, alt: "Årshjul med en måne i midten" }) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på årshjulet.", k = r.av(HYK), x = HY[k], a2 = r.trekk(HYK.filter(q => HY[q].h !== x.h && HY[q].a !== x.a), 2);
    if (n === 1 && t < .3) return V(r, `Hvilket bilde viser **${x.n}**: ${x.k}?`, hb(k), r.trekk(HYK.filter(q => HY[q].h !== x.h), 2).map(hb), { t: `**${stor1(x.n)}**: ${x.k}. Den feires av ${x.h}.`, f: BI(x.b, 240) }, `Se etter dette: ${x.k}.`);
    if (n <= 2 && t < [.56, .14][n - 1]) { const q = r.av(HYBI); return TR(q[0], q[1], `${HYNA[q[0]]} Trykk på **${q[2]}**.`, q[3], "Se på hele bildet, også i kantene."); }
    if (n >= 2 && n <= 4 && t < [0, .28, .18, .12][n - 1]) { const q = r.av(HYTR); return n <= 2 ? TR("kalender", q[0], `Finn merket som står ${HYSP[q[0]]}. Trykk på det.`, q[2], "Finn riktig sted på hjulet først.") : TR("kalender", q[0], `Trykk på merket for **${q[1]}** på årshjulet.`, q[2], q[0] === "islam" ? "Muslimer følger månen." : `Merket står ${HYSP[q[0]]}.`); }
    if (n >= 2 && t < [0, .46, .4, .32, .2][n - 1]) { const l = r.trekk(HYK, 6).filter((q, i, a) => !a.slice(0, i).some(p => HY[p].h === HY[q].h)).slice(0, n === 2 ? 3 : 4), nr = n === 2 ? "h" : n === 3 ? r.av(["h", "k"]) : "f", bi = n <= 3; return PA(nr === "h" ? "Hvem feirer hva? Finn par." : nr === "k" ? "Hva kjenner du festen på? Finn par." : "Hva feirer de? Finn par.", l.map(q => [bi ? `${hb(q)} ${HY[q].n}` : HY[q].n, HY[q][nr]]), { t: l.map(q => `${stor1(HY[q].n)}: ${HY[q][nr]}.`).join(" "), f: rad(l.map(q => [HY[q].b, HY[q].n]), { kol: 2, anim: false, maks: 120 }) }, "Begynn med den du kjenner best."); }
    if (n >= 2 && t < [0, .66, .54, .46, .34][n - 1]) { const [A, B] = r.trekk(["vinter", "vår", "høst"], 2), f = q => HYK.filter(z => HY[z].a === q), S1 = { vinter: ["⛄ lage snømann", "🧤 votter"], vår: ["🌷 første blomst", "🐑 lammene kommer"], høst: ["🍁 røde blader", "🍄 plukke sopp"] }, l1 = [...r.trekk(f(A), Math.min(2, f(A).length)).map(q => stor1(HY[q].n)), ...r.trekk(S1[A], n > 3 ? 1 : 2)], l2 = [...r.trekk(f(B), 2).map(q => stor1(HY[q].n)), ...r.trekk(S1[B], n > 3 ? 1 : 2)]; return SO(r, "Når på året? Sorter.", [AAR[A], AAR[B]], r.bland([...l1.map(q => [q, 0]), ...l2.map(q => [q, 1])]), { t: `${stor1(A)}: ${og(l1.map(q => ren(q).toLowerCase()))}. ${stor1(B)}: ${og(l2.map(q => ren(q).toLowerCase()))}.`, f: F.hoytidshjul({ anim: false, maks: 230, alt: "Årshjulet" }) }, "Se for deg årshjulet. Er det snø ute, eller spirer det?"); }
    if (n >= 3 && t < [0, 0, .7, .62, .5][n - 1]) {
      if (r.sjanse(.55)) { const q = r.av(["humanist", "rosh", "diwali", "holi", "jul", "vesak"]), g = r.trekk(["humanist", "rosh", "diwali", "holi", "jul", "vesak"].filter(z => z !== q), n === 3 ? 2 : 3); return V(r, "Den røde pila viser hvor vi er i året. Hvilken høytid er det omtrent nå?", stor1(HY[q].n), g.map(z => stor1(HY[z].n)), { t: `Pila peker på **${MNDN[Math.floor(HY[q].m) - 1]}**. Da er det ${HY[q].n}.`, f: F.hoytidshjul({ mnd: HY[q].m, lys: [q], navn: [q], anim: false, maks: 260, alt: "Årshjul med pil" }) }, "Hvilken måned peker pila på? Hvilket merke står der?", { fig: F.hoytidshjul({ mnd: HY[q].m, anim: false, maks: 300, alt: "Årshjul med rød pil" }), les: `Den røde pila viser hvor vi er i året. Hvilken høytid er det omtrent nå?` }); }
      const l = r.trekk(["holi", "vesak", "humanist", "rosh", "diwali", "jul"], n === 3 ? 3 : n === 4 ? 4 : 5).sort((a, b) => HY[a].m - HY[b].m); return RE("Året begynner i januar. Hvilken høytid kommer først? Sett i rekkefølge.", l.map(q => `${hb(q)} ${stor1(HY[q].n)}`), { t: l.map(q => `${stor1(HY[q].n)} (${MNDN[Math.floor(HY[q].m) - 1]})`).join(", så ") + ".", f: F.hoytidshjul({ lys: l, anim: false, maks: 260, alt: "Årshjulet" }) }, "Våren kommer før sommeren og høsten. Desember er sist.");
    }
    if (n >= 3 && t < [0, 0, .8, .74, .62][n - 1]) { const u = r.hel(1, 5), d = r.hel(2, 6), v = r.hel(1, 3); if (v === 1) return { type: "tall", sp: `Det er sju uker fra påske til pinse. ${stor1(u === 1 ? "én uke" : tallord(u) + " uker")} har gått. Hvor mange uker er det igjen til pinse?`, svar: 7 - u, fig: bilder("🐣 🕊️", 50), hint: "Tell videre til sju.", losning: { t: `7 − ${u} = **${7 - u}** uker.`, f: em("🕊️", 58) } }; if (v === 2) return { type: "tall", sp: `I Norge varer pesach i åtte dager. Det er dag ${d}. Hvor mange dager er det igjen etter i dag?`, svar: 8 - d, fig: BI("pes.brod", 150), hint: `Tell fra ${d} til 8.`, losning: { t: `8 − ${d} = **${8 - d}**.`, f: BI("pes.brod", 140) } }; return { type: "tall", sp: `${stor1(tallord(d))} barn på festen får ${tallord(u > 2 ? 2 : u + 1)} eplebiter med honning hver. Hvor mange eplebiter trengs?`, svar: d * (u > 2 ? 2 : u + 1), fig: bilder("🍎 🍯", 50), hint: "Tell bitene for ett barn av gangen.", losning: { t: `${Array(d).fill(u > 2 ? 2 : u + 1).join(" + ")} = **${d * (u > 2 ? 2 : u + 1)}**.`, f: bilder("🍎 🍯", 50) } }; }
    return SP(HYL, n, r, hint);
  }
});

/* ============================================================
   RETT, GALT OG UNDRING
   ============================================================ */
const REL = liste(`
12|🍪|To barn, fire kjeks. Hvordan blir det likt?|To kjeks til hver|Tre til én og én til den andre / Alle til den eldste|Når begge får to, får de like mye.
12|🛝|Mange vil skli. Hva er rettferdig?|🔁 Bytte på|💪 Den sterkeste først / 📣 Den som roper høyest|Når vi står i kø, får alle prøve.
12|⚽|Emil fikk ikke være med, for de sa at han var for liten. Hva føler han?|@lei|@glad / @stolt|Det gjør vondt å bli holdt utenfor.
12|🎲|Leo taper i spillet og vil bytte regler midt i. Er det rettferdig?|Nei|Ja / Bare hvis han taper|Reglene skal være like for alle, hele spillet.
12|🧹|Fem barn har rotet. Hvem bør rydde?|Alle sammen|Bare den minste / Ingen|Når alle har rotet, er det rettferdig at alle rydder.
12|🍕|Pizzaen har åtte biter. Hvem får smake?|Alle på festen|Bare den som er raskest / Bare guttene|Vi deler, så alle får noe.
12|👑|Hvem må følge reglene i spillet?|Alle som er med|Bare den minste / Bare den som taper|En regel er rettferdig når den gjelder for alle.
12|🪙|Du finner lommeboka til noen. Hva er riktig å gjøre?|🎁 Gi den tilbake|🛍️ Bruke pengene / 🙈 Gjemme den|Det som ikke er vårt, gir vi tilbake.
12|🗣️|Ali får skylden for noe han ikke har gjort. Hva føler han?|@sint|@glad / @trott|Det er **urettferdig** å få skylden for noe andre har gjort.
12|😇|Du veltet et glass. Ingen så det. Hva er ærlig?|Si det til en voksen|Skylde på katten / Gå fort vekk|Å si det som det er, kalles å være **ærlig**.
12|🙋🏽|Hvem kan si fra når noe er urettferdig?|Alle|Bare voksne / Bare de tøffe|Du kan alltid si fra. En voksen kan hjelpe.
23|🥤|Ida var lengst ute og er veldig tørst. De andre har nettopp drukket. Det er ett glass igjen. Hvem trenger det mest?|Ida|Den som er høyest / Den som spurte først|Av og til er det rettferdig å gi til den som **trenger** det mest.
23|👓|Kim får briller, og de andre får ikke. Er det urettferdig?|Nei, Kim trenger dem.|Ja, alle må få briller. / Ja, da må Kim gi dem bort.|Rettferdig er ikke alltid at alle får det samme.
23|⚖️|Hva betyr **rettferdig**?|At alle blir behandlet riktig|At jeg får det jeg vil / At den største bestemmer|Rettferdig kan være å dele likt, å bytte på eller å hjelpe den som trenger det.
23|🏃🏾|I stafetten starter det ene laget før startskuddet. Hva er rettferdig nå?|Å starte på nytt|Å la dem vinne / Å gi alle på laget bot|Begge lag må få samme sjanse.
23|🎂|Emil får kaka si på bursdagen, og storesøster får sin en annen dag. Er det rettferdig?|Ja, alle har sin dag.|Nei, hun må få halve dagen. / Nei, ingen bør få kake.|Vi får ting til ulik tid. Over tid blir det likt.
23|🧤|Elle har mistet vottene. Du har et par ekstra. Hva er godt gjort?|Låne bort et par|Si at hun må passe på / Vise fram dine egne|Å hjelpe når man kan, er å gjøre noe godt.
23|🤥|Mia lyver og sier at Noor knuste vinduet. Hva skjer med Noor?|Noor får skylden for noe hun ikke har gjort.|Noor får en premie for noe hun ikke har gjort. / Noor får nye sko.|Løgn kan skade andre.
23|📏|«Bare de som er over én meter, kan ta karusellen.» Hvorfor finnes regelen?|For at ingen skal skade seg|For at noen skal bli lei seg / For at karusellen skal hvile|En god regel har en god **grunn**.
23|🗳️|Klassen skal velge film. Hva er en rettferdig måte?|Alle får stemme.|Den eldste velger. / Den som maser mest, velger.|Når alle stemmer, teller alle like mye.
34|✂️|Pappa sier: «Den ene deler kaka. Den andre velger først.» Hvorfor er det lurt?|Da deler man så likt man kan.|Da får den som deler, alltid mest. / Da blir hele kaka større.|Den som deler, vet at den andre kan ta den største biten.
34|🧑‍🦽|Turen går i en bratt trapp. Jonas bruker rullestol. Hva er rettferdig?|Velge en vei alle kan ta|La Jonas vente nederst / Si at han må gå|Når alle kan være med, er turen for hele klassen.
34|💔|Noen sier til et barn: «Du får ikke være med, for du har feil hudfarge.» Hva er det?|Urettferdig og galt|En vanlig regel / En god grunn|Alle mennesker er **like mye verdt**. Si fra til en voksen.
34|📜|FN har laget regler som gjelder for alle barn i verden. Hva heter de?|barnets rettigheter|barnets matpakkeregler / barnets lekser|Alle barn har rett til skole, lek, mat og trygghet.
34|💰|Leo og Sara vasker bilen. Leo jobber hele tiden. Sara ser på telefonen. De får én is hver. Hvorfor synes Leo det er urettferdig?|Han gjorde mest av jobben.|Han liker ikke is. / Han ville ha vasket to biler.|Det kan føles urettferdig når noen lar andre gjøre arbeidet.
34|🥇|Zara vant fordi dommeren telte feil. Hun merker det. Hva er ærlig?|Si fra om feilen|Holde det hemmelig / Ta med premien fort hjem|Det er modig å være ærlig når vi taper på det.
34|🤫|Omar lover å ikke fortelle at noen blir slått. Bør han holde det løftet?|Nei, han må si det til en voksen.|Ja, et løfte er alltid et løfte. / Ja, for det angår ikke andre.|Når noen har det vondt, er det alltid riktig å si fra. Barn kan også ringe 116 111.
45|💛|Mange religioner og livssyn har en regel som ligner: Vær mot andre som du vil at de skal være mot deg. Hva heter den?|den gylne regelen|den strenge regelen / den lange regelen|**Den gylne regelen** finnes hos kristne, jøder, muslimer, hinduer, buddhister og humanister.
45|🍎|Ali har plukket epler hele dagen og har ti. Nils kom nettopp og har ingen. Hva kan begge være enige i?|At det er fint om Ali deler|At eplene er Nils sine / At ingen kan spise epler|Ali har jobbet for eplene. Å dele er likevel godt gjort.
45|🧩|Læreren hjelper Tiril mer enn de andre. Hvorfor kan det være rettferdig?|Tiril trenger mer hjelp.|Tiril er lærerens nabo. / Tiril har den fineste sekken.|Målet er at alle får lære. Da trenger noen mer hjelp.
45|⚖️|«Alle får én sko hver.» Det er helt likt. Hvorfor er det ikke lurt?|Alle trenger to sko.|Sko er for dyre. / Sko kan ikke deles ut.|Likt er ikke alltid bra. Vi må tenke på hva folk trenger.
45|🏫|En regel sier: «Bare jenter kan bruke ballbingen.» Hva kan elevene gjøre?|Si fra og foreslå en ny regel|Lage en hemmelig ballbinge i skogen / Slutte å leke for alltid|Vi kan forandre regler som ikke er rettferdige.
45|🗣️|To barn krangler og forteller hver sin historie. Hva gjør en rettferdig voksen?|Hører på begge|Hører på den som gråter høyest / Kjefter på begge med en gang|Vi må høre hele historien før vi bestemmer oss.`);
tips(REL, [[/føler/, "Hvordan hadde det føltes for deg?"], [/ærlig/, "Å være ærlig er å si det som det er."], [/rettferdig/, "Får alle en god sjanse?"]]);
const REJA = ["🔁 Alle bytter på", "🗳️ Alle får stemme", "🍎 Eplet deles i to like biter", "📏 Samme regler for alle", "👂 Begge får forklare seg", "🧹 Alle rydder sammen", "🪜 Den lave får låne en krakk", "🙋 Alle får spørre om hjelp"], RENEI = ["💪 Den sterkeste tar alt", "🎲 Bytte regler når man taper", "🚪 En får aldri være med", "👉 Skylde på en annen", "🧒 Den minste må rydde alt", "🏃 Snike i køen", "🍰 Én tar kaka til de andre"];
const RETR = [["Alle vil ha den samme huska.", "🔁 Bytte på, to minutter hver"], ["Det er én bolle og to barn.", "✂️ Dele den i to like biter"], ["Noen når ikke opp til vasken.", "🪜 Hente en krakk"], ["Klassen er uenig om hvilken lek.", "🗳️ Stemme over det"], ["Noen fikk skylden, men gjorde det ikke.", "🗣️ Si hva som egentlig skjedde"], ["Du fikk for mye igjen i butikken.", "🪙 Gi pengene tilbake"]];
const mange = (e, n) => { const p = n > 8 ? Math.ceil(n / 2) : n, s = 36; return F.svg(p * s * 1.3 + 8, (n > p ? 2 : 1) * s * 1.35 + 4, Array.from({ length: n }, (_, i) => `<text x="${rd(4 + (i % p + .5) * s * 1.3)}" y="${rd((Math.floor(i / p) + .8) * s * 1.35)}" font-size="${s}" text-anchor="middle">${e}</text>`).join(""), { maks: Math.min(340, p * 48), alt: "Ting som skal deles" }); };   // to rader når det er mange, så de ikke blir for små
const delb = (e, m, k) => `<div style="display:grid;grid-template-columns:repeat(${k},minmax(0,1fr));gap:8px;max-width:${k * 96}px;margin:auto">${Array.from({ length: k }, (_, i) => `<div style="text-align:center"><div>${em(["👧🏽", "👦🏻", "🧒🏿", "👧🏼"][i], 44)}</div><div>${bilder(Array(m).fill(e).join(" "), 24)}</div></div>`).join("")}</div>`;
ferdighet({
  id: "kr2-rettferdig", fag: "krle", trinn: 2, kap: "Rett, galt og undring", navn: "Hva er rettferdig?", ikon: "⚖️", om: "Dele likt, bytte på, eller hjelpe den som trenger det mest?",
  forklar: () => [
    { t: "**Rettferdig** er når alle blir behandlet riktig. En vekt som er i balanse, er et tegn på det.", f: em("⚖️", 72) },
    { t: "Noen ganger er det rettferdig å **dele likt**. Alle får like mye.", f: delb("🍪", 2, 3) },
    { t: "Noen ganger må vi **bytte på**. Da får alle sin tur.", f: snakk([["👧🏿", "Nå har jeg husket. Din tur!"], ["👦🏼", "Takk!"]]) },
    { t: "Noen ganger trenger noen **mer hjelp**. Den som er lav, får låne en krakk. Da kan alle nå opp.", f: kort([["🧍", "for lav"], "+", ["🪜", ["hjelp", "bla"]], "→", ["🙌", ["alle når opp", "gronn"]]]) },
    { t: "Å være **ærlig** er å si det som det er. Det kan være vanskelig, men det kjennes godt etterpå.", f: snakk([["👦🏽", "Det var jeg som knuste koppen."], ["👩🏻", "Takk for at du sa det."]]) },
    { t: "Mange religioner og livssyn har samme regel: **Vær mot andre som du vil at de skal være mot deg.** Den heter den gylne regelen.", f: BI("*gyldenregel", 330) },
    { t: "Er noe urettferdig? Da kan du **si fra**. Er det vanskelig alene, henter du en voksen.", f: kort([["🙅", "«Stopp!»"], "→", ["🧑‍🏫", ["hent en voksen", "gronn"]]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Får alle en god sjanse?";
    if (t < [.34, .28, .24, .2, .16][n - 1]) {
      const [e, navn] = r.av([["🍪", "kjeks"], ["🍓", "jordbær"], ["🍬", "drops"], ["🍇", "drueklaser"], ["🥕", "gulrøtter"], ["🍎", "epler"], ["🖍️", "fargestifter"], ["🎈", "ballonger"]]), k = n === 1 ? 2 : n === 2 ? r.hel(2, 3) : r.hel(3, 4), m = r.hel(n === 1 ? 1 : 2, n === 1 ? 5 : 4);
      if (n <= 3) return { type: "tall", sp: `${stor1(tallord(k))} barn deler ${k * m} ${navn} likt. Hvor mange får hver?`, svar: m, fig: mange(e, k * m), hint: "Gi én til hver. Så én til. Fortsett til det er tomt.", losning: { t: `Hvert barn får **${m}**.`, f: delb(e, m, k) } };
      const rest = r.hel(1, k - 1), tot = k * m + rest, d = r.hel(1, 4); return n === 4 || r.sjanse(.5) ? { type: "tall", sp: `${stor1(tallord(k))} barn deler ${tot} ${navn} likt. Hvor mange blir til overs?`, svar: rest, fig: mange(e, tot), hint: "Del ut én til hver, runde for runde. Stopp når det ikke er nok til alle.", losning: { t: `Hver får ${m}. Da er det **${rest}** igjen.`, f: delb(e, m, k) } } : { type: "tall", sp: `Leo har ${(m + d) * 2} ${navn}. Mia har ${m * 2}. Hvor mange må Leo gi til Mia for at de skal ha like mange?`, svar: d, fig: bilder(`👦🏻 ${e} 👧🏽`, 46), hint: "Når Leo gir én, får han én mindre, og Mia får én mer.", losning: { t: `Leo har ${d * 2} mer enn Mia. Halvparten av det er ${d}. Gir han bort **${d}**, har begge ${m * 2 + d}.`, f: bilder(`👦🏻 🤝 👧🏽`, 46) } };
    }
    if (t < [.6, .54, .46, .38, .3][n - 1]) { const ant = [3, 4, 5, 6, 6][n - 1]; return TO(r, "Er det rettferdig? Sorter.", ["👍 Rettferdig", "👎 Urettferdig"], REJA, RENEI, ant, (a, b) => ({ t: `«${ren(a[0])}» gir alle en god sjanse. «${ren(b[0])}» er ikke riktig mot de andre.`, f: bilder("⚖️ 💛", 54) }), "Hadde du syntes det var greit hvis det var deg?"); }
    if (n >= 2 && t < [0, .72, .64, .54, .42][n - 1]) { const l = r.trekk(RETR, n === 2 ? 2 : n === 3 ? 3 : 4); return PA("Hvordan kan det bli rettferdig? Finn par.", l, { t: l.map(x => `${x[0]} Da kan vi: ${ren(x[1]).toLowerCase()}.`).join(" "), f: bilder(l.map(x => x[1].split(" ")[0]).join(" "), 48) }, "Hva ville du selv ha foreslått?"); }
    if (n >= 3 && t < [0, 0, .74, .64, .52][n - 1]) { const ja = r.trekk(REJA, n === 5 ? 4 : 3), nei = r.trekk(RENEI, n - 1 > 3 ? 3 : n - 1); return FL(r, "Hva er rettferdig? Velg alle som passer.", ja, nei, { t: `Dette er rettferdig: ${og(ja.map(x => "«" + ren(x) + "»"))}.`, f: bilder(ja.map(x => x.split(" ")[0]).join(" "), 48) }, "Tenk på hvordan det blir for alle, ikke bare for én."); }
    return SP(REL, n, r, hint);
  }
});

const UN2 = liste(`
12|🌌|Hanna ser på stjernene og tenker: «Hvor langt er det til den siste stjernen?» Hva gjør hun?|💭 undrer seg|🍽️ spiser / 😡 krangler|Å **undre seg** er å lure på noe stort eller rart.
12|🤔|Ida sier: «Jeg **tror** det blir regn.» Vet hun det helt sikkert?|Nei, hun gjetter.|Ja, hun har bestemt det. / Ja, regnet har ringt henne.|Når vi sier «tror», er vi ikke helt sikre.
12|🍦|Leo sier: «Jordbæris er best!» Hva er det?|noe Leo synes|noe alle vet / en regel i loven|Hva som er **best**, er noe folk synes ulikt om.
12|🧊|«Is er frosset vann.» Hva er det?|noe vi vet|noe bare Leo synes / en drøm|Vi kan sjekke det selv: Legg vann i fryseren.
12|💬|Noor vil høre **grunnen** din. Hvilket ord spør hun med?|«Hvorfor?»|«Hvor mange?» / «Når?»|Med **hvorfor** får vi høre hva noen tenker.
12|🦸|Tenk deg at du ble usynlig. Hva er fortsatt galt å gjøre?|Å ta ting fra andre|Å synge en sang alene / Å gå en tur ute|Det gale er like galt, også når ingen ser det.
12|🤖|En robot sier «Jeg er lei meg». Hva kan vi lure på?|Om den føler noe|Om den er et tre / Om den er på ferie|Folk mener ulike ting om det. Derfor er det fint å undre seg.
12|⭐|«Kan noen eie en stjerne?» Hva slags spørsmål er det?|et å tenke lenge på|et enkelt regnestykke / en beskjed fra rektor|Slike spørsmål har mennesker tenkt på lenge.
12|👂|Du er uenig med Omar. Hva gjør du først?|👂 Hører grunnen hans|🙉 Holder for ørene / 🚪 Går hjem|Kanskje har han en god grunn du ikke har tenkt på.
12|🧒🏿|Hvem kan undre seg over store spørsmål?|alle|bare professorer / bare de over ti år|Mange store spørsmål stilles av barn.
12|💡|Du får høre en god grunn og ombestemmer deg. Hva er det?|helt i orden|juks / flaut|Å skifte mening når vi lærer noe, er klokt.
23|🦸|Tenk deg en ring som gjør deg usynlig. Hvorfor bør du likevel ikke ta godteri fra butikken?|Fordi noen mister det de eier|Fordi godteri er tungt å bære / Fordi ringen er for stor|En gammel fortelling fra Hellas handler om en slik ring.
23|🌧️|Mia sier: «Jeg tror det er fint vær i morgen.» Hvordan kan vi finne ut om hun har rett?|Vente og se|Stemme over det / Spørre katten|I morgen vet vi svaret.
23|🥦|Ali synes brokkoli er godt. Emil synes det er vondt. Hvem har rett?|De kan synes ulikt.|Bare Ali har rett. / Bare Emil har rett.|Smak er noe vi **synes**. Der er det ikke ett riktig svar.
23|🗣️|Hvilken setning er en **mening**?|«Hunder er best.»|«En hund er et dyr.» / «Hunden vår heter Bamse.»|En mening er noe folk kan være uenige om.
23|🤖|Noor vil være venn med en robot. Sara spør: «Men kan den trøste deg?» Hva gjør Sara?|Spør om noe viktig|Ler av Noor og roboten / Bestemmer for Noor|Gode spørsmål får oss til å tenke videre.
23|🌍|Noen tror at Gud skapte verden, og andre tror det ikke. Hva kan vi alle gjøre?|Undre oss sammen|Slutte å snakke sammen / Late som vi er enige|Vi kan være venner selv om vi tror ulike ting.
23|🧠|Hvorfor er det lurt å tenke seg om før man svarer?|Da finner man bedre grunner.|Da glemmer man spørsmålet. / Da blir de andre trøtte.|Det er lov å si: «Jeg må tenke litt.»
23|🪞|Tenk deg at alle i verden var helt like. Hva ville vi mistet?|Nye ideer fra hverandre|Sola, månen og stjernene / Alle husene og veiene|Når vi er ulike, kan vi lære av hverandre.
23|🐜|Kan en maur være lei seg? Ingen vet helt sikkert. Hva kan vi likevel bli enige om?|Å ikke plage maur|Å gi maur navn / Å lære maur å lese|Når vi ikke vet, kan vi være forsiktige.
34|🏝️|Du skal til en øde øy og kan ta med **én** ting. Ella velger en venn. Hva sier det om Ella?|Hun liker å være sammen.|Hun er redd for vann og båter. / Hun liker ikke øyer.|Valgene våre viser hva vi synes er viktig.
34|💊|Tenk deg en pille som gjør deg glad hele tiden. Adam vil ikke ha den. Hvilken grunn passer?|«Av og til er det riktig å være lei seg.»|«Piller finnes i mange farger.» / «Jeg liker best å stå opp tidlig om morgenen.»|Når noen vi er glad i, har det vondt, er det ikke rart at vi blir lei oss.
34|🕰️|Du møter deg selv som baby. Er det samme person? Linh sier ja. Hvilken grunn passer?|«Det er meg som har vokst.»|«Babyen har ikke tenner.» / «Bleier er dyre.»|Linh mener at vi er den samme, selv om vi forandrer oss.
34|🗣️|Kim sier: «Det er bare sånn!» Hva mangler?|en grunn|et rim / en høyere stemme|Uten en **grunn** kan ikke de andre forstå hva Kim tenker.
34|❓|Hvilket spørsmål hjelper mest i en undresamtale?|«Har du et eksempel?»|«Er du ferdig snart, eller?» / «Hvem av oss er best?»|**Eksempler** gjør det lettere å forstå.
34|🎁|«Er det en gave hvis du vil ha noe tilbake?» Hva undrer vi oss over da?|Hva en gave er|Hva en gave koster / Hvem som har bursdag|Å finne ut hva et ord betyr, er noe filosofer gjør.
34|🧙|Hva kalles en som tenker nøye over store spørsmål?|filosof|fotograf / pilot|Ordet **filosof** betyr «en som er glad i visdom».
45|🐧|Leo sier: «Alle fugler kan fly.» Mia sier: «Hva med pingvinen?» Hva har Mia gjort?|Funnet noe som viser at det ikke stemmer for alle|Byttet tema fordi hun var lei av å snakke om fugler / Sagt seg helt enig|Ett eksempel er nok til å vise at **alle** er feil ord.
45|🤥|«Vi må aldri lyve.» Noen skal få en overraskelsesfest. Hva kan vi undre oss over?|Om det finnes unntak|Om kaka er ferdig stekt / Om festen er for dyr|Mange store spørsmål handler om når en regel gjelder.
45|🌳|Hvis et tre faller i skogen og ingen er der, lager det lyd? Hva må vi bli enige om først?|Hva vi mener med **lyd**|Hvem som eier skogen / Hvor treet kom fra|Når vi mener ulike ting med et ord, blir svaret ulikt.
45|🙏|Zara sier: «Jeg vet at Gud finnes.» Emil sier: «Jeg vet at Gud ikke finnes.» Hvilket ord ville gjort det lettere å snakke sammen?|«tror»|«aldri» / «alltid»|Når vi sier «jeg tror», er det plass til begge.
45|⚖️|Omar sier: «Det er riktig, fordi vennen min sier det.» Hva kan han heller finne?|en egen grunn|en ny venn / en høyere stemme|En venn kan ta feil. En god **grunn** sier hvorfor.
45|🤝|Hva er best tegn på at en undresamtale gikk bra?|Vi tenker på noe nytt.|Alle ble enige med én gang. / Den som snakket mest, vant.|Vi trenger ikke å bli enige for å ha hatt en god samtale.`);
tips(UN2, [[/enig|rett/, "Kan folk mene ulike ting om dette?"], [/Hvilken grunn/, "Prøv svaret sammen med ordet «fordi»."]]);
const VETER = ["🧊 Is er frosset vann.", "🗓️ En uke har sju dager.", "🐟 Fisker lever i vann.", "🐘 En elefant er større enn ei mus.", "☀️ Sola er varm.", "🕷️ Edderkopper har åtte bein.", "🥛 Melk kommer fra kua."], SYNES = ["🔵 Blå er den fineste fargen.", "🥦 Brokkoli er godt.", "🐱 Katter er søtere enn hunder.", "🌧️ Regnvær er koselig.", "🎵 Trommer lager finest musikk.", "📚 Bøker er bedre enn film.", "🏊 Svømming er gøyest."], TROR = ["🌨️ Det blir snø neste jul.", "👽 Det bor noen på en planet langt borte.", "⚽ Laget vårt vinner neste kamp.", "🚀 Folk skal bo på månen en gang.", "🎁 Jeg får en ball til bursdagen."];
const MOT = [["Alle fugler kan fly", "🐧 pingvinen", ["🦅 ørnen", "🦆 anda", "🦉 ugla"], "Pingvinen er en fugl, men den kan ikke fly."], ["Alle dyr har fire bein", "🕷️ edderkoppen", ["🐎 hesten", "🐄 kua", "🐕 hunden"], "Edderkoppen har åtte bein."], ["Alle gudshus har kors", "¤*moskeute moskeen", ["¤*kirkeute kirken", "¤*stavkirke stavkirken"], "Moskeen er et gudshus, men den har ikke kors."], ["Alt som er rundt, kan vi spise", "⚽ ballen", ["🍊 appelsinen", "🍪 kjeksen", "🍇 druene"], "Ballen er rund, men vi kan ikke spise den."], ["Alle frukter er røde", "🍌 bananen", ["🍎 eplet", "🍓 jordbæret", "🍒 kirsebærene"], "Bananen er en frukt, og den er gul."], ["Alt som kan fly, har fjær", "🐝 bien", ["🦆 anda", "🦉 ugla", "🦜 papegøyen"], "Bien kan fly, men den har ikke fjær."], ["Alle høytider er om vinteren", "¤holi.folk holi", ["🎄 jul", "¤han.stake hanukka"], "Holi er om våren."], ["Alt som har hjul, har motor", "🛴 sparkesykkelen", ["🚗 bilen", "🚌 bussen", "🚜 traktoren"], "Sparkesykkelen har hjul, men vi må sparke selv."], ["Alle dyr i havet er fisker", "🐙 blekkspruten", ["🐠 den stripete fisken", "🦈 haien"], "Blekkspruten lever i havet, men er ikke en fisk."]];
const GR2 = [["Vi bør ikke erte noen", "Det gjør vondt inni dem.", ["Klokka er tre.", "Erter er grønne."]], ["Alle bør få si noe", "Da får vi høre flere ideer.", ["Stolene er myke.", "Læreren har briller."]], ["Dyr bør ha det godt", "De kan også kjenne smerte.", ["Noen dyr er brune.", "Dyr kan ikke lese."]], ["Vi bør holde det vi lover", "Andre stoler på oss.", ["Et løfte er et kort ord.", "Mandag kommer først."]], ["Vi bør si sannheten", "En løgn kan gi andre skylden.", ["Sannhet er et langt ord.", "Ute er det kaldt."]], ["Det er lov å gråte", "Da kan noen trøste oss.", ["Tårer er våte.", "Øyne kan være blå."]], ["Vi trenger regler i spill", "Da er det likt for alle.", ["Terninger er firkantede.", "Noen spill er dyre."]], ["Vi bør ta vare på bøker", "Da kan flere lese dem.", ["Bøker har sider.", "Bøker ligger på hylla."]], ["Barn bør få leke", "Da lærer de og har det gøy.", ["Barn er mindre enn voksne.", "Leker kan være røde."]]];
ferdighet({
  id: "kr2-undring", fag: "krle", trinn: 2, kap: "Rett, galt og undring", navn: "Store spørsmål og gode grunner", ikon: "💭", om: "Vet du det, tror du det, eller synes du det? Og hvorfor?",
  forklar: () => [
    { t: "Mennesker har alltid lurt på store ting. Hvorfor er vi her? Er det noen der ute? **Trykk** på bildet, og undre deg.", f: F.bilde("livssyn", { utforsk: { himmel: ["himmelen", "Hvor kommer alt fra?"], sporsmal: ["spørsmålene", "Noen spørsmål har mange svar."], menneske: ["mennesket", "Hvem er jeg?"], jord: ["jorda", "Hvordan kan vi passe på den?"] } }) },
    { t: "Noe **vet** vi, for vi kan sjekke det. Is er frosset vann.", f: kort([["💧", "vann"], "→", ["🥶", "fryser"], "→", ["🧊", ["is", "bla"]]]) },
    { t: "Noe **tror** vi. Da er vi ikke helt sikre. Jeg tror det blir snø i morgen.", f: snakk([["👧🏽", "Jeg tror det blir snø!"], ["👦🏻", "Vi får vente og se."]]) },
    { t: "Noe **synes** vi. Da kan vi være uenige, og begge har lov til det.", f: snakk([["🧒🏿", "Blå er finest!"], ["👧🏼", "Jeg synes rød er finest."]]) },
    { t: "En god **grunn** forteller hvorfor. «Vi bør ikke erte, fordi det gjør vondt inni noen.»", f: kort([["💬", "mening"], "+", ["💡", ["fordi …", "gronn"]]]) },
    { t: "Noen sier: «Alle fugler kan fly.» Stemmer det? Ett eksempel kan vise at det ikke stemmer for alle.", f: kort([["🦅", "flyr"], ["🦆", "flyr"], ["🐧", ["flyr ikke", "rod"]]]) },
    { t: "Vi kan også **leke med tanken**: Tenk om alle ble usynlige! Hva ville du gjort da?", f: bilder("🦸 💭 ❓", 52, true) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Kan vi sjekke det, eller kan folk mene ulike ting?";
    if (t < [.26, .28, .24, .18, .12][n - 1]) { if (n <= 2) return TO(r, "Er det noe vi vet, eller noe noen synes?", ["🔍 Vi vet det", "💛 Noen synes det"], VETER, SYNES, n === 1 ? 3 : 5, (a, b) => ({ t: `«${ren(a[0])}» Det kan vi sjekke. «${ren(b[0])}» Det kan folk mene ulike ting om.`, f: bilder("🔍 💛", 56) }), "Kan noen synes noe annet? Da er det en mening."); const a = r.trekk(VETER, 2), b = r.trekk(TROR, 2), c = r.trekk(SYNES, n === 3 ? 1 : 2); return SO(r, "Hva passer best?", ["🔍 Vet", "🔮 Tror", "💛 Synes"], r.bland([...a.map(x => [x, 0]), ...b.map(x => [x, 1]), ...c.map(x => [x, 2])]), { t: `«${ren(a[0])}» kan vi sjekke. «${ren(b[0])}» kan ingen vite ennå. «${ren(c[0])}» er en mening.`, f: bilder("🔍 🔮 💛", 52) }, "Kan vi sjekke det? Må vi vente og se? Eller handler det om hva noen liker?"); }
    if (t < [.52, .54, .48, .38, .28][n - 1]) { const x = r.av(MOT); return V(r, n >= 4 ? `Noen sier: «${x[0]}.» Hvilket eksempel viser at det **ikke** stemmer?` : `«${x[0]}.» Hvilket bilde viser at det **ikke** stemmer?`, x[1], r.trekk(x[2], 2), { t: x[3] + ` Derfor er ordet «${x[0].split(" ")[0].toLowerCase()}» feil her.`, f: bit(x[1]).f }, "Se på bildene ett for ett. Hva passer ikke til setningen?"); }
    if (t < [.68, .72, .64, .52, .4][n - 1]) { const x = r.av(GR2); return V(r, `«${x[0]}.» Hvilken grunn er best?`, x[1], x[2], { t: `${x[0]}, fordi ${x[1][0].toLowerCase() + x[1].slice(1).replace("Da ", "da ")} De andre setningene forklarer ikke hvorfor.`, f: em("💡", 58) }, "Hvilket svar forklarer **hvorfor**?"); }
    if (n >= 3 && t < [0, 0, .78, .66, .54][n - 1]) { const l = r.trekk(GR2, n === 3 ? 3 : 4); return PA("Hvilken grunn passer til hva? Finn par.", l.map(x => [x[0], x[1]]), { t: l.map(x => `${x[0]}: ${x[1]}`).join(" "), f: em("💡", 58) }, "Les setningen, og spør deg selv: Hvorfor det?"); }
    if (n >= 4 && t < [.76, .66][n - 4]) { const vil = n === 5 && r.sjanse(.5), ja = r.trekk(vil ? VETER : SYNES, 3), nei = r.trekk(vil ? [...SYNES, ...TROR] : VETER, 3); return FL(r, vil ? "Hva kan vi **sjekke** med en gang? Velg alle." : "Hva er **meninger**, som folk kan være uenige om? Velg alle.", ja, nei, { t: vil ? `Dette vet vi: ${ja.map(ren).join(" ")}` : `Dette er noe folk synes: ${ja.map(ren).join(" ")}`, f: bilder(ja.map(x => x.split(" ")[0]).join(" "), 48) }, vil ? "Finnes det et sikkert svar?" : "Kan noen svare: «Det synes ikke jeg»?"); }
    return SP(UN2, n, r, hint);
  }
});

const NTL = liste(`
12|🌍|Vi har bare én jordklode. Hva må vi gjøre med den?|💚 Ta vare på den|🗑️ Kaste den / 🙈 Glemme den|Alle mennesker, dyr og planter deler jorda.
12|🐞|Du finner en marihøne i vinduet. Hva er snilt?|🌿 Slippe den ut|👟 Tråkke på den / 🥤 Ha den i et glass for alltid|Små dyr vil også leve.
12|🚰|Du pusser tennene, og vannet renner. Hva sparer på vann?|Skru av krana|Skru opp mer / Gå ut av rommet|Rent vann er verdifullt.
12|🧥|Jakka er blitt for liten, men den er hel. Hva er lurt?|🎁 Gi den til noen|🗑️ Kaste den / 🔥 Brenne den|Når flere bruker det samme, trenger vi ikke å lage så mye nytt.
12|🌳|Hva gir trær oss?|🍎 frukt og frisk luft|📺 TV og film / 🧦 sokker|Trær gir oss mat, skygge og luft å puste i.
12|🐦|Det er vinter og lite mat for fuglene. Hva hjelper dem?|🌻 Frø på fuglebrettet|🍬 Godteri / 🧼 Såpe|Fuglene trenger mat med mye fett om vinteren.
12|🌱|Noen feirer trærnes nyttår. Hva kan de gjøre da?|🌳 Plante et tre|🪓 Hogge ned alt / 🚗 Kjøre fort|Jøder har en egen dag for trærne. Den heter **tu bisjvat**.
12|📖|Kristne, jøder og muslimer tror at noen har skapt naturen. Hvem?|Gud|kongen / en ingeniør|De mener at vi må ta vare på det Gud har laget.
12|🐄|Hvilket dyr er ekstra hellig for mange hinduer?|🐄 kua|🐟 fisken / 🐜 mauren|Kua får gå i fred, for den gir melk og hjelper mennesker.
12|🥪|Du er mett, men har mer mat i matboksen. Hva er lurt?|Spare den til senere|Kaste den i busken / Kaste den på gulvet|Mat som er kastet, er bortkastet arbeid og natur.
12|🐾|Barna ser en fugl på reir. Hva gjør de?|🤫 Går stille forbi|📣 Roper høyt / 🥚 Tar eggene|Fuglemor blir redd og kan fly fra eggene.
23|☸️|Hva prøver mange buddhister å la være?|å skade noe som lever|å drikke vann / å gå tur|Det gjelder både små og store dyr.
23|🥕|Noen spiser ikke kjøtt fordi de ikke vil at dyr skal dø. Hva kaller vi dem?|vegetarianere|astronauter / tannleger|Mange hinduer og buddhister er **vegetarianere**. Andre er det også.
23|🌍|Hva betyr det at mennesker er **forvaltere** av jorda?|Vi skal passe på den.|Vi kan bruke opp alt på den. / Vi eier alle dyrene.|En som forvalter noe, passer på det for andre.
23|🧪|Humanister tror ikke på noen gud. Hvorfor passer mange av dem på naturen?|De tenker på dem som kommer etter.|De får penger for hver stein de finner. / En gud har sagt at de må.|Humanister mener at mennesker har ansvaret selv.
23|🦌|Mange samer lever tett på reinen og fjellet. Hva har de lært barna sine lenge?|Å ikke ta mer enn de trenger|Å alltid fange så mye de kan / Å holde seg innendørs|Når vi lar noe være igjen, er det mer neste år.
23|🌙|Mange muslimer vasker seg før de ber. Hva lærer de om vannet?|Ikke sløs med det|Bruk så mye du kan / Drikk det opp først|Selv ved en stor elv skal man ikke bruke for mye vann.
23|🎣|Pappa fanger en bitteliten fisk. Hva gjør han?|Slipper den ut igjen|Tar ti til av samme størrelse / Legger den i skogen|Da kan den vokse og få unger.
23|🐿️|Hvem bor i skogen og trenger at vi rydder etter oss?|dyrene|bilene / snømennene|Dyr kan sette seg fast i søppel eller bli syke.
23|🧸|En leke er gått i stykker. Hva er best for jorda?|Prøve å reparere den|Kjøpe tre nye leker / Kaste den i elva|Å **reparere** sparer både penger og natur.
23|🌻|Hvorfor trenger vi bier og humler?|Uten dem får vi lite frukt.|Uten dem slutter det å regne. / Uten dem blir det mørkt om natta.|Uten dem får vi færre epler og bær.
34|🐺|Kristne forteller om **Frans av Assisi**. Han kalte dyrene for søsken. Hva viser det?|Han brydde seg om dyrene.|Han hadde ulver i familien. / Han likte ikke mennesker.|Frans levde i Italia for 800 år siden.
34|🌳|En gammel mann planter et tre som først får frukt når han er død. Hvorfor gjør han det?|Han tenker på dem som kommer etter.|Han vil selge hagen. / Han tror at treet er en blomst.|Jøder forteller om en mann som gjorde nettopp dette.
34|🌾|En bonde lar jorda hvile et år innimellom. Hvorfor er det bra?|Jorda får krefter igjen.|Bonden blir rikere med en gang. / Da slipper det å regne.|I Toraen står det at jorda skal hvile hvert sjuende år.
34|💧|Hva er likt hos kristne, muslimer, hinduer og jøder?|Vann er viktig for dem.|De bruker aldri vann. / De feirer jul sammen med vann.|Vann brukes til å vaske seg og i høytider og seremonier.
34|🧒🏽|Zara tror at Gud har skapt skogen. Emil tror ikke det. Hva kan de gjøre sammen?|Rydde søppel i skogen|Krangle til det blir mørkt / Dele skogen i to|Vi kan ha ulik tro og likevel samarbeide.
34|🐝|Hva er en god grunn til å la ugress og blomster stå i et hjørne av hagen?|Bier og humler får mat.|Det ser rotete ut. / Gressklipperen er rød.|Små insekter trenger blomster.
34|🛍️|Hva bør du spørre deg selv om før du kjøper noe nytt?|«Trenger jeg det?»|«Er det dyrere enn det naboen har?» / «Kan jeg kaste det i morgen?»|Å kjøpe mindre er bra for naturen.
45|🌼|Hvis alle tar én blomst på en fredet eng, hva skjer?|Til slutt er det ingen igjen.|Det blir flere blomster. / Ingen legger merke til noe.|Det én gjør, er lite. Det alle gjør, er mye.
45|🐟|Fiskere i en bygd tar bare litt fisk hver dag. Hvorfor er det klokt?|Da er det fisk neste år også.|Da blir båten lettere. / Da blir fisken glad i dem.|Naturen trenger tid til å fylle på igjen.
45|🌍|«Vi har ikke arvet jorda. Vi låner den av barna våre.» Hva betyr det?|Andre skal ha den etter oss.|Barna må betale leie for jorda. / Vi må gi jorda tilbake på mandag.|Vi må levere den videre i god stand.
45|🐄|Oda spiser kjøtt. Ravi er hindu og spiser det ikke. Hva er mest respektfullt?|Å la hver av dem velge|Å lure kjøtt i maten til Ravi / Å kalle Ravi kresen|Folk har ulike grunner for det de spiser.
45|⚖️|Skogen er hjem for dyr. Folk trenger også hus. Hva er lurt å gjøre?|Tenke på både folk og dyr|Hugge alt med en gang / Aldri bygge noe mer|Mange valg er vanskelige. Da må vi høre på flere sider.
45|🌱|Hvorfor kan både troende og ikke-troende være enige om å ta vare på naturen?|Alle trenger den for å leve.|Alle har den samme guden. / Alle er like gamle.|Vi trenger rent vann, luft og mat, uansett hva vi tror.`);
tips(NTL, [[/betyr|Hvorfor|viser/, "Hvem får det godt av dette?"], [/Hva/, "Hva er best for dyr, planter og folk?"]]);
const NTJA = ["🚰 Skru av krana", "🧵 Reparere buksa", "🌳 Plante et tre", "🚶 Gå til skolen", "🗑️ Sortere søppel", "🎁 Gi bort klær som er for små", "💡 Slukke lyset", "🍽️ Spise opp maten", "🌼 La fredede blomster stå"], NTNEI = ["🧃 Kaste søppel i skogen", "🚿 La vannet renne", "🌿 Rive opp små trær", "🥖 Kaste god mat", "🐜 Ødelegge maurtua", "🔥 Brenne plast i hagen", "🚗 Kjøre bil til naboen"];
const NTTRO = [["kristne", "=kristendom", "Frans kalte dyrene for søsken"], ["jøder", "=jodedom", "trærne har sin egen nyttårsdag"], ["muslimer", "=islam", "ikke sløs med vann når du vasker deg"], ["hinduer", "=hinduisme", "kua er et hellig dyr"], ["buddhister", "=buddhisme", "ikke skad noe som lever"], ["humanister", "=humanisme", "mennesker har selv ansvaret for jorda"]];
const NTTAKK = [["🌳 treet", "gir oss frukt og skygge"], ["🐝 bien", "hjelper blomster å bli til frukt"], ["💧 vannet", "drikker vi og vasker oss med"], ["🐑 sauen", "gir oss ull"], ["☀️ sola", "gir lys og varme"], ["🪱 meitemarken", "gjør jorda god"], ["🐄 kua", "gir oss melk"]];
const NTRE = [["🌰 Et frø i jorda", "🌱 En liten spire", "🌳 Et stort tre", "🍎 Epler til alle"], ["🧥 Jakka er ny", "🧒 Du vokser ut av den", "🎁 Du gir den bort", "🧣 En annen er varm og glad"], ["🥚 Egg i reiret", "🐣 Ungene klekkes", "🪱 Foreldrene henter mat", "🐦 Ungene flyr ut"], ["🥫 Boksen er tom", "♻️ Du sorterer den", "🏭 Den smeltes om", "🚲 Den blir til noe nytt"]];
ferdighet({
  id: "kr2-naturen", fag: "krle", trinn: 2, kap: "Rett, galt og undring", navn: "Vi tar vare på naturen", ikon: "🌍", om: "Hva sier religioner og livssyn om dyr, trær og vann?",
  forklar: () => [
    { t: "Vi får mye av **naturen**: mat, vann, luft og steder å leke. Hva er du glad for?", f: bilder("🌳 💧 🍎 🐝 ☀️", 44, true) },
    { t: "**Kristne, jøder og muslimer** tror at Gud har skapt verden, og at mennesker har fått i oppgave å passe på den.", f: kort([["🌍", "jorda"], "+", ["🤲", ["passe på", "gronn"]]]) },
    { t: "Kristne forteller om **Frans av Assisi**. Han levde for lenge siden, og han kalte dyrene for søsken.", f: bilder("🐺 🐦 🐟", 54, true) },
    { t: "Mange **buddhister og hinduer** prøver å ikke skade noe som lever. Derfor er det mange som ikke spiser kjøtt.", f: rad([["=buddhisme", "buddhisme"], ["=hinduisme", "hinduisme"]], { maks: 110 }) },
    { t: "**Jøder** har en egen dag for trærne om vinteren. Den heter **tu bisjvat**. Da spiser mange frukt, og noen planter trær.", f: bilder("🌳 🍇 🌱", 54, true) },
    { t: "**Humanister** tror ikke på noen gud. De mener at vi mennesker har ansvaret selv, og at vi må tenke på dem som kommer etter oss.", f: BI("=humanisme", 110) },
    { t: "Mange **samer** lærer barna: Ta ikke mer enn du trenger, og rydd etter deg.", f: kort([["🐟", "ta litt"], "→", ["🏞️", ["mer neste år", "gronn"]]]) },
    { t: "Små ting hjelper også. Skru av vannet, gi bort klær og vær snill mot dyrene.", f: kort([["🚰", "spar"], ["🎁", "gi bort"], ["🐞", "vær snill"]], { s: 19 }) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Hva er best for dyr, planter og folk?";
    if (t < [.34, .3, .24, .18, .12][n - 1]) return TO(r, n < 3 ? "Hva er bra for naturen?" : "Hva tar vare på naturen, og hva gjør ikke det?", ["💚 Bra", "✋ Ikke bra"], NTJA, NTNEI, [3, 5, 6, 6, 6][n - 1], (a, b) => ({ t: `«${ren(a[0])}» tar vare på naturen. «${ren(b[0])}» er ikke bra for den.`, f: bilder("🌍 💚", 54) }), "Tenk på dyrene, vannet og dem som kommer etter oss.");
    if (t < [.56, .52, .42, .32, .22][n - 1]) { const l = r.trekk(NTTAKK, n === 1 ? 2 : n === 2 ? 3 : 4); return PA("Hva får vi av naturen? Finn par.", l, { t: l.map(x => `${stor1(ren(x[0]))} ${x[1]}.`).join(" "), f: bilder(l.map(x => x[0].split(" ")[0]).join(" "), 48) }, "Begynn med det du er sikrest på."); }
    if (n >= 2 && t < [0, .66, .56, .46, .34][n - 1]) { const l = r.av(NTRE), v = n === 2 ? l.slice(0, 3) : l; return RE("Hva skjer først? Sett i rekkefølge.", v, { t: v.map((x, i) => i ? ren(x)[0].toLowerCase() + ren(x).slice(1) : ren(x)).join(". Så: ") + ".", f: bilder(v.map(x => x.split(" ")[0]).join(" "), 48) }, "Finn starten. Hva må ha skjedd før de andre?"); }
    if (n >= 3 && t < [0, 0, .7, .62, .5][n - 1]) { const l = r.trekk(NTTRO, n === 3 ? 3 : 4); return PA("Hva sier de om naturen? Finn par.", l.map(x => [`¤${x[1]} ${x[0]}`, x[2]]), { t: l.map(x => `${stor1(x[0])}: ${x[2]}.`).join(" "), f: rad(l.map(x => [x[1], x[0]]), { kol: 2, anim: false, maks: 90 }) }, "Husk forklaringen: vann, trær, dyr og ansvar."); }
    if (n >= 3 && t < [0, 0, .8, .72, .62][n - 1]) { const k = r.hel(2, 5), m = r.hel(n === 3 ? 2 : 3, n === 3 ? 4 : 6), [a, b] = r.av([["plastflasker", "🧴"], ["bokser", "🥫"], ["poser", "🛍️"]]); return r.sjanse(.5) ? { type: "tall", sp: `${stor1(tallord(k))} barn plukker ${tallord(m)} ${a} hver. Hvor mange blir det?`, svar: k * m, fig: bilder(Array(m).fill(b).join(" "), 36), hint: `Tell ${m} for hvert barn.`, losning: { t: `${Array(k).fill(m).join(" + ")} = **${k * m}**. Nå er skogen renere!`, f: bilder("🌲 💚", 54) } } : { type: "tall", sp: `Klassen har ${k * 2 + m} små trær. De har plantet ${k * 2}. Hvor mange er igjen å plante?`, svar: m, fig: bilder("🌱 🌱 🌳", 44), hint: `Tell fra ${k * 2} til ${k * 2 + m}.`, losning: { t: `${k * 2 + m} − ${k * 2} = **${m}**.`, f: em("🌱", 58) } }; }
    if (n >= 4 && t < [.8, .72][n - 4]) { const ja = r.trekk(NTJA, 3), nei = r.trekk(NTNEI, 3); return FL(r, "Hva kan du gjøre for naturen? Velg alle.", ja, nei, { t: `Dette hjelper: ${og(ja.map(x => ren(x).toLowerCase()))}.`, f: bilder(ja.map(x => x.split(" ")[0]).join(" "), 48) }, "Hva sparer, reparerer eller beskytter noe?"); }
    return SP(NTL, n, r, hint);
  }
});
}
