/* Religion og etikk VG3: Tolv linjer. Hode, tegnehjelpere, ordliste og kapittel 1. Kapittel 2 til 12 står i religionb.js til religionl.js.
   Den røde tråden: fem vanlige folk i en oppdiktet kommune skal lage den felles kalenderen for 2027. Forklaringen på Klokkedagen (kapittel 12) skal ikke røpes før.
   Holmvær, utvalget, brevene og avisene derfra er funnet på. Alt annet er fakta: Lovdata, SSB, SNL, NBL, HL-senteret, Pew, Stanford Encyclopedia of Philosophy m.fl., slått opp 25. desember 2026.
   Datoene for 2027 er regnet ut med skript (påske, hebraisk og islamsk kalender) og sjekket mot publiserte kalendere. */
{
const I = "#26252d", PAP = "#fbf6e9";
const LYS = { rod: "#f8d9d0", bla: "#d6e4f5", gronn: "#d5ead8", gul: "#fbecbf", lilla: "#e4dcf5", graa: "#e8e6ee", oransje: "#fde3c2", hvit: "#fffdf8", brun: "#eadbc8" };
const FA = { rod: "#b5412f", bla: "#2f5f93", gronn: "#2f7a4b", gul: "#dba72e", lilla: "#6d4f9c", oransje: "#cf7a22", brun: "#83492a", graa: "#77757f", natt: "#23344f", sand: "#e8dcc2" };
const r1 = x => Math.round(x * 10) / 10;
const st = (d, f = "none", w = 2.4, s = I, x = "") => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${x ? " " + x : ""}/>`;
const re = (x, y, b, h, f = PAP, r = 0, w = 2.4, s = I) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(b)}" height="${r1(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const ci = (x, y, r, f = PAP, w = 2.4, s = I) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const te = (x, y, t, { s = 18, a = "middle", v = 600, f = I, k = false } = {}) => `<text x="${r1(x)}" y="${r1(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${k ? ' font-style="italic"' : ""}>${t}</text>`;
const tl = (x, y, t, o = {}) => { const L = [].concat(t), s = o.s || 18, l = o.l || 1.26; return L.map((q, i) => te(x, y + s * .35 + (i - (L.length - 1) / 2) * s * l, q, o)).join(""); };
const pil = (x1, y1, x2, y2, { k = I, b = 3, stip = false } = {}) => { const v = Math.atan2(y2 - y1, x2 - x1), p = (d, o) => `${r1(x2 - d * Math.cos(v) + o * Math.sin(v))} ${r1(y2 - d * Math.sin(v) - o * Math.cos(v))}`; return `<path d="M${r1(x1)} ${r1(y1)}L${p(9, 0)}" stroke="${k}" stroke-width="${b}" fill="none"${stip ? ' stroke-dasharray="7 6"' : ""}/><path d="M${r1(x2)} ${r1(y2)}L${p(14, 7)}L${p(14, -7)}Z" fill="${k}"/>`; };
const boks = (x, y, b, h, t, { f = LYS.hvit, s = 18, v = 700, r = 8, w = 2.2, k = I } = {}) => re(x, y, b, h, f, r, w, k) + tl(x + b / 2, y + h / 2, t, { s, v });
let nr = 0;
const klipp = (form, inni) => { const id = "relk" + ++nr; return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
const flytt = (x, y, k, s) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})">${s}</g>`;
const MND = "januar februar mars april mai juni juli august september oktober november desember".split(" "), UKE = "søndag mandag tirsdag onsdag torsdag fredag lørdag".split(" ");
const ukedag = (m, d, y = 2027) => UKE[new Date(Date.UTC(y, m - 1, d)).getUTCDay()], stor = s => s[0].toUpperCase() + s.slice(1);
// Linjene i den rekkefølgen utvalget blir enige om dem: [måned, dag, navn, farge, hvilken side navnet står på]
const LINJER = [[12, 25, "Jul", "gronn", -1], [3, 28, "Påske", "gul", -1], [10, 28, "Diwali", "oransje", -1], [1, 27, "Holocaustdagen", "graa", -1], [2, 6, "Samenes nasjonaldag", "bla", 1], [10, 2, "Rosh hashana", "lilla", 1], [3, 9, "Id al-fitr", "rod", 1], [11, 7, "Allehelgensdag", "graa", 1], [5, 17, "Grunnlovsdagen", "rod", 1], [7, 22, "22. juli", "graa", -1], [6, 28, "Pride", "lilla", -1], [8, 29, "Klokkedagen", "brun", -1]];
// Året 2027 lagt ut som 365 kort: én rad per måned. n = hvor mange linjer utvalget har vedtatt. ekstra: andre dager på samme form
const aaret = (n, { ekstra = [], alt = "", maks = 640 } = {}) => {
  const X = d => 50 + (d - 1) * 18.9, Y = m => 26 + (m - 1) * 29, V = LINJER.slice(0, n).concat(ekstra);
  let u = re(0, 0, 640, 384, "#f3ecdc", 8, 0) + [1, 5, 10, 15, 20, 25, 30].map(d => te(X(d) + 8.5, 18, d, { s: 16, v: 600, f: "#6b6455" })).join("");
  for (let m = 1; m <= 12; m++) { u += te(42, Y(m) + 18, MND[m - 1].slice(0, 3), { s: 17, a: "end", v: 700 }); const D = new Date(Date.UTC(2027, m, 0)).getUTCDate(); for (let d = 1; d <= D; d++) u += re(X(d), Y(m), 16.4, 23, ukedag(m, d) === "søndag" ? "#f3cfc3" : "#fffdf8", 1.5, 1, "#b9ae96"); }
  for (const [m, d, t, f, s] of V) { const b = t.length * 9.2 + 12, x = X(d); u += re(s > 0 ? x + 19 : x - b - 3, Y(m) + 1, b, 21, "#fffdf8", 3, 0) + te(s > 0 ? x + 25 : x - 9, Y(m) + 17.5, t, { s: 17, a: s > 0 ? "start" : "end", v: 700 }) + re(x - 1.6, Y(m) - 2, 19.6, 27, FA[f] || f, 2, 2); }
  return F.svg(640, 384, u, { alt: alt || `Året 2027 lagt ut som kort, én rad for hver måned. Søndagene er røde. ${V.length ? "Merkede dager: " + V.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(l => `${l[1]}. ${MND[l[0] - 1]} ${l[2]}`).join(", ") + "." : "Ingen dager er merket ennå."}`, maks });
};
// Kalenderbladet som åpner hvert kapittel: bladet til venstre og et bilde (390 x 236) til høyre
const blad = (moete, moetedato, m, d, navn, bilde, alt) => F.svg(640, 300, re(0, 0, 640, 300, "#ece4d2", 10, 0) +
  re(20, 26, 206, 254, "#d8ccb2", 4, 0) + re(16, 20, 206, 254, "#fffdf8", 4, 2.2) + st("M16 74V24q0 -4 4 -4H218q4 0 4 4V74Z", FA.brun, 2.2) + [60, 119, 178].map(x => st(`M${x} 30V8`, "none", 6, "#5c5a63")).join("") + te(119, 58, MND[m - 1].toUpperCase() + " 2027", { s: 19, v: 800, f: "#fff" }) +
  te(119, 176, d, { s: 104, v: 800 }) + te(119, 210, stor(ukedag(m, d)), { s: 20, v: 700 }) + tl(119, 242, navn, { s: 17, v: 500, l: 1.15 }) +
  klipp('<rect x="240" y="20" width="384" height="216" rx="6"/>', flytt(240, 20, 1, bilde)) + re(240, 20, 384, 216, "none", 6, 2.2) + te(432, 266, `Møte ${moete} · ${moetedato} 2026`, { s: 18.5, v: 700 }), { alt: `Et kalenderblad: ${ukedag(m, d)} ${d}. ${MND[m - 1]} 2027, ${[].concat(navn).join(" ")}. ${alt}`, maks: 640 });
// Utkast til en linje, under hverandre: [{ l: "Første utkast", m, d, navn, t: ["linje", …], ut: true (strøket), ok: true (vedtatt) }, …], tekstlinjene høyst 46 tegn
// Teksten er grå, streken over den rød: streken følger alltid lengden på teksten
const strok = (x, y, t, o) => te(x, y, `<tspan fill="${o.f}">${t}</tspan>`, { ...o, f: FA.rod }).replace("<text ", '<text text-decoration="line-through" ');
const utkast = (U, { maks = 640 } = {}) => { let y = 0, u = ""; for (const { l, m, d, navn, t, ut, ok, dato } of U) { const h = 72 + t.length * 24, f = ok ? LYS.gronn : ut ? "#efedf0" : "#fffdf8", g = ut ? "#6d6a75" : I;
  u += re(2, y + 2, 636, h - 4, f, 6, ok ? 3 : 2, ok ? FA.gronn : "#8f8a80") + te(18, y + 24, l, { s: 16.5, a: "start", v: 700, f: ok ? FA.gronn : "#6b6455" }) + te(66, y + 66, dato || d, { s: dato ? 24 : 36, v: 800, f: g }) + te(66, y + 86, MND[m - 1].slice(0, 3).toUpperCase(), { s: 16.5, v: 700, f: g }) + st(`M120 ${y + 36}V${y + h - 14}`, "none", 2, "#b9ae96") + (ut ? strok : te)(138, y + 50, navn, { s: 20, a: "start", v: 800, f: g }) + t.map((q, i) => (ut ? strok : te)(138, y + 76 + i * 24, q, { s: 18, a: "start", v: 500, f: g })).join(""); y += h + 8; }
  return F.svg(640, y - 6, u, { alt: U.map(x => `${x.l}: ${x.dato || x.d + "."} ${MND[x.m - 1]}, ${x.navn}. ${x.t.join(" ")}${x.ut ? " Strøket." : ""}`).join(" "), maks }); };
const K = {
  I, PAP, LYS, FA, st, re, ci, te, tl, pil, boks, klipp, flytt, aaret, blad, utkast, LINJER, MND, stor, ukedag, r1,
  // Spalter med overskrift og punkter: [tittel, [punkt eller [linje, linje], …], farge]
  spalter: (S, { alt = "", maks = 640, s = 17 } = {}) => { const n = S.length, b = (640 - (n - 1) * 12) / n, ant = x => x[1].reduce((q, p) => q + [].concat(p).length * 22 + 10, 0), h = 58 + Math.max(...S.map(ant)); return F.svg(640, h, S.map(([t, L, f], i) => { const x = i * (b + 12); let y = 72; return re(x + 1, 1, b - 2, h - 2, LYS[f] || f || LYS.hvit, 8, 2) + te(x + b / 2, 31, t, { s: 18.5, v: 800 }) + st(`M${r1(x + 14)} 44h${r1(b - 28)}`, "none", 1.6) + L.map(p => { const q = [].concat(p), ut = q.map((w, j) => te(x + 14, y + j * 22, w, { s, a: "start", v: 500 })).join(""); y += q.length * 22 + 10; return ut; }).join(""); }).join(""), { alt: alt || S.map(([t, L]) => t + ": " + L.map(p => [].concat(p).join(" ")).join(". ") + ".").join(" "), maks }); },
  // Liggende søyler: [[navn, verdi, farge, tekst?], …]
  liggende: (R, { enhet = "", alt = "", nb = 230, maks = 620, tak, rh = 38, tittel = "" } = {}) => { const m = tak || Math.max(...R.map(x => x[1])), t0 = tittel ? 30 : 0; return F.svg(640, R.length * rh + 8 + t0, (tittel ? te(4, 19, tittel, { s: 17.5, a: "start" }) : "") + R.map(([n, v, f, t], i) => { const y = 6 + i * rh + t0, w = Math.max(2, v / m * (540 - nb)); return te(nb - 12, y + (rh - 8) / 2 + 6, n, { s: 18, a: "end", v: 500 }) + re(nb, y, w, rh - 8, FA[f] || f || FA.bla, 0, 2) + te(nb + w + 8, y + (rh - 8) / 2 + 6, t || tall(v) + enhet, { s: 18, a: "start", v: 700 }); }).join(""), { alt: alt || (tittel ? tittel + ": " : "") + R.map(x => x[0] + " " + (x[3] || tall(x[1]) + enhet)).join(", ") + ".", maks }); },
  // Loddrett tidslinje, trygg på mobil: [[årstall, tekst eller [linje, linje], farge?], …]
  tidslinje: (L, { alt = "", maks = 620, b = 128 } = {}) => { let y = 8; const u = L.map(([a, t, f]) => { const q = [].concat(t), h = Math.max(1, q.length) * 23 + 13, m = y + 15, s = te(b - 16, m + 6, a, { s: 18.5, a: "end", v: 800 }) + ci(b + 4, m, 8, FA[f] || FA.brun, 2) + q.map((w, i) => te(b + 24, m + 6 + i * 23, w, { s: 18, a: "start", v: 500 })).join(""); y += h; return s; }).join(""); return F.svg(640, y + 2, st(`M${b + 4} 14V${y - 8}`, "none", 4, "#b9ae96") + u, { alt: alt || "Tidslinje. " + L.map(([a, t]) => `${a}: ${[].concat(t).join(" ")}`).join(". ") + ".", maks }); },
  // Kurver: [{ n: navn, p: [[x, y], …], f: farge, ved: [x, y], a }, …]
  kurver: (S, { x: [x0, x1], xt, y1, yt, y0 = 0, tittel = "", alt, h = 320, maks = 600, enhet = "" }) => { const X = v => 64 + (v - x0) / (x1 - x0) * 552, Y = v => h - 34 - (v - y0) / (y1 - y0) * (h - 78); return F.svg(640, h, te(4, 20, tittel, { s: 17.5, a: "start" }) + yt.map(v => st(`M64 ${r1(Y(v))}H620`, "none", 1.2, "#c9c4bb") + te(56, Y(v) + 6, tall(v) + enhet, { s: 17, a: "end" })).join("") + xt.map(v => te(X(v), h - 10, v, { s: 17 })).join("") + S.map(({ n, p, f, ved, a = "start" }) => `<path d="M${p.map(([x, y]) => r1(X(x)) + " " + r1(Y(y))).join("L")}" fill="none" stroke="${FA[f]}" stroke-width="4"/>` + p.map(([x, y]) => ci(X(x), Y(y), 5.4, FA[f], 1.6)).join("") + tl(X(ved[0]), Y(ved[1]), n, { s: 17.5, a, v: 700, f: FA[f] })).join(""), { alt: alt || tittel + ". " + S.map(({ n, p }) => [].concat(n).join(" ") + ": " + p.map(([x, y]) => `${x}: ${tall(y)}${enhet}`).join(", ")).join(". ") + ".", maks }); },
  // Samtale på papir: [["Navn", "replikk"], …] som løpende tekst
  replikker: L => L.map(([n, t]) => `**${n}:** ${t}`).join("\n\n"),
  // Ett spørsmål i midten med svar rundt: høyst seks kort i to kolonner. [[overskrift, [linjer], farge], …]
  kort: (L, { n = 2, alt = "", maks = 640, s = 17 } = {}) => { const b = (640 - (n - 1) * 12) / n, rad = Math.ceil(L.length / n), h = Array.from({ length: rad }, (_, i) => 50 + Math.max(...L.slice(i * n, i * n + n).map(k => k[1].length)) * 22), Y = i => h.slice(0, i).reduce((a, c) => a + c + 12, 0); return F.svg(640, Y(rad) - 10, L.map(([t, li, f], i) => { const x = (i % n) * (b + 12), y = Y(Math.floor(i / n)), H = h[Math.floor(i / n)]; return re(x + 1, y + 1, b - 2, H - 2, LYS[f] || f || LYS.hvit, 7, 2) + te(x + 14, y + 27, t, { s: 18.5, a: "start", v: 800 }) + li.map((q, j) => te(x + 14, y + 52 + j * 22, q, { s, a: "start", v: 500 })).join(""); }).join(""), { alt: alt || L.map(k => `${k[0]}: ${k[1].join(" ")}`).join(". ") + ".", maks }); }
};
// Den samme utsikten fra biblioteket i Holmvær, sett i ulikt lys gjennom året. Bildet er 384 x 216.
const utsikt = ({ himmel = ["#a9cbe0", "#dbe9ee"], sjo = "#6f9bb3", fjell = "#7d8f86", land = "#8fa56f", sno = false, lys = false, stjerner = false, sol, maane, glod, ekstra = "" } = {}) => {
  const vindu = (x, y, b = 8, h = 10) => re(x, y, b, h, lys ? "#ffd977" : "#8fa7b4", 0, 1.4), S = "#f4f7f8";
  const hus = (x, y, b, h, f) => re(x, y, b, h, f, 0, 1.8) + st(`M${x - 4} ${y}L${x + b / 2} ${y - 17}L${x + b + 4} ${y}Z`, sno ? S : "#5a5148", 1.8) + vindu(x + 7, y + 9) + vindu(x + b - 15, y + 9);
  return re(0, 0, 384, 216, himmel[1], 0, 0) + re(0, 0, 384, 62, himmel[0], 0, 0) + `<path d="M0 62h384v18H0Z" fill="${himmel[0]}" opacity=".45"/>` +
    (glod ? `<ellipse cx="${glod[0]}" cy="128" rx="150" ry="34" fill="${glod[1]}" opacity=".7"/>` : "") + (stjerner ? [[30, 22], [74, 44], [112, 16], [150, 36], [196, 20], [232, 46], [352, 18], [366, 52], [18, 60], [262, 14]].map(([x, y], i) => ci(x, y, i % 3 ? 1.4 : 2, "#fff", 0)).join("") : "") +
    (sol ? ci(sol[0], sol[1], 15, "#ffd45e", 1.6, "#c98a1c") : "") + (maane ? ci(maane[0], maane[1], 13, "#fdf6dc", 1.2, "#b9ae96") + (maane[2] ? ci(maane[0] + maane[2], maane[1] - 2, 12.4, himmel[0], 0) : "") : "") +
    st("M-4 132L34 92L62 112L104 66L142 108L176 84L214 122L250 96L292 128L336 88L390 130V146H-4Z", fjell, 1.8) + (sno ? st("M104 66L88 84L98 82L106 90L114 82L122 86Z", S, 1.2) + st("M34 92L24 102L34 100L44 104Z", S, 1.2) + st("M176 84L164 93L176 92L188 97Z", S, 1.2) + st("M336 88L322 101L334 98L342 104L350 99Z", S, 1.2) : "") +
    re(0, 134, 384, 60, sjo, 0, 0) + st("M0 134H384", "none", 1.6) + [[20, 148, 40], [150, 158, 52], [92, 170, 30], [196, 146, 28]].map(([x, y, b]) => st(`M${x} ${y}h${b}`, "none", 1.4, "rgba(255,255,255,.55)")).join("") +
    st("M214 216C226 176 262 158 300 156C340 154 366 160 390 164V220Z", sno ? S : land, 1.8) + st("M-4 196H150V220H-4Z", "#8a7762", 1.8) + [12, 48, 84, 120].map(x => st(`M${x} 196v20`, "none", 1.4)).join("") +
    hus(18, 168, 40, 28, "#a8483a") + hus(72, 172, 36, 24, "#d9b45a") +
    // Kirka
    re(288, 118, 62, 44, "#f7f4ec", 0, 2) + st("M282 120L298 100H344L356 120Z", sno ? S : "#6a6660", 2) + [304, 320, 336].map(x => st(`M${x - 4} 150V136q4 -7 8 0V150Z`, lys ? "#ffd977" : "#8fa7b4", 1.4)).join("") +
    re(266, 92, 26, 70, "#f7f4ec", 0, 2) + st("M263 92L279 48L295 92Z", sno ? S : "#5a5650", 2) + st("M279 48V36M274 41H284", "none", 2) + st("M273 114V104q6 -8 12 0V114Z", "#4a4650", 1.4) + st("M275 111q4 -9 8 0Z", "#dba72e", 1) + st("M273 162V146q6 -7 12 0V162Z", "#7a4a2e", 1.4) + ekstra;
};
K.utsikt = utsikt; K.utkast = utkast;
const barePaaKaia = (x, y, f, h = 26) => ci(x, y - h - 5, 5, "#e9c6a4", 1.3) + st(`M${x - 6} ${y}V${y - h + 6}q6 -10 12 0V${y}Z`, f, 1.4);
K.folk = barePaaKaia;
K.bilder = {
  jul: () => utsikt({ himmel: ["#1f2c49", "#3b4a6b"], sjo: "#263a55", fjell: "#4b5872", sno: true, lys: true, stjerner: true, ekstra: st("M226 196V150M212 190L226 172L240 190Z", "#2f6b45", 1.6) + st("M214 178L226 160L238 178ZM216 166L226 148L236 166Z", "#2f6b45", 1.6) + [[222, 184], [231, 182], [226, 170], [222, 160]].map(([x, y]) => ci(x, y, 2, "#ffd977", 0)).join("") }),
  paaske: () => utsikt({ himmel: ["#b9cfdc", "#f3e2c0"], sjo: "#7c9fb5", fjell: "#8794a3", sno: true, sol: [214, 104], glod: [214, "#ffe6a3"], maane: [58, 34, 6] }),
  diwali: () => utsikt({ himmel: ["#2b3457", "#5b5276"], sjo: "#36466a", fjell: "#4d5674", land: "#6c7a58", lys: true, stjerner: true, ekstra: [22, 40, 58, 76, 94, 112, 130].map(x => st(`M${x - 6} 194q6 7 12 0Z`, "#b5602f", 1.2) + st(`M${x} 193q-4 -5 0 -11q4 6 0 11Z`, "#ffd23f", 1)).join("") }),
  samedag: () => utsikt({ himmel: ["#8fb0cf", "#f6cfae"], sjo: "#6d8fae", fjell: "#7b86a3", sno: true, sol: [200, 124], glod: [200, "#ffcf8f"], ekstra: st("M164 214V96", "none", 3) + flytt(165, 98, 1, re(0, 0, 52, 36, "#1f4fa3", 0, 1.4) + re(0, 0, 16, 36, "#c8313a", 0, 0) + re(16, 0, 4, 36, "#2f8a4b", 0, 0) + re(20, 0, 5, 36, "#f2c230", 0, 0) + `<path d="M20 7a11 11 0 0 0 0 22" fill="none" stroke="#1f4fa3" stroke-width="3.2"/><path d="M20 7a11 11 0 0 1 0 22" fill="none" stroke="#c8313a" stroke-width="3.2"/>` + re(0, 0, 52, 36, "none", 0, 1.4)) }),
  allehelgen: () => utsikt({ himmel: ["#2c3448", "#56607a"], sjo: "#34445c", fjell: "#4a5468", land: "#57624c", lys: true, ekstra: [[248, 200], [274, 196], [300, 192], [326, 190], [352, 192], [262, 212], [290, 210], [318, 208], [346, 210]].map(([x, y], i) => re(x - 6, y - 13, 12, 13, i % 2 ? "#8d8f97" : "#a5a7ad", 4, 1.2) + ci(x + 9, y - 2, 3, "#ffd23f", .8, "#c98a1c")).join("") }),
  syttendemai: () => utsikt({ himmel: ["#8fc3e6", "#d4ebf5"], sjo: "#5f97b8", land: "#8fb35f", sol: [40, 32], ekstra: [28, 62, 96, 130].map((x, i) => barePaaKaia(x, 216, [FA.rod, FA.natt, "#f7f4ec", FA.gronn][i], 24)).join("") + [38, 72, 106, 140].map(x => st(`M${x} 200V178`, "none", 1.6) + flytt(x, 176, .36, re(0, 0, 44, 32, "#c8313a", 0, 0) + re(12, 0, 8, 32, "#fff", 0, 0) + re(0, 12, 44, 8, "#fff", 0, 0) + re(14, 0, 4, 32, "#1f3f7a", 0, 0) + re(0, 14, 44, 4, "#1f3f7a", 0, 0))).join("") }),
  medier: () => utsikt({ himmel: ["#7fa6c2", "#cfdfe4"], sjo: "#5e8aa3", land: "#93a96f", ekstra: barePaaKaia(176, 212, "#5a5148", 30) + st("M182 186L212 146", "none", 6, "#8fe0b0") + st("M182 186L212 146", "none", 2.4, "#fff") + barePaaKaia(140, 214, FA.lilla, 22) + st("M134 200L112 172", "none", 6, "#f0a6a0") + st("M134 200L112 172", "none", 2.4, "#fff") }),
  kritikk: () => utsikt({ himmel: ["#33313f", "#7a5a55"], sjo: "#46485a", fjell: "#4d4b58", land: "#6b6748", lys: true, ekstra: re(269, 148, 8, 11, "#fffdf8", 0, 1) + [[240, 200, 11], [222, 210, 8]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .8}" fill="#e07b2a" stroke="${I}" stroke-width="1.6"/>` + st(`M${x} ${y - r * .8}v-5`, "none", 2.4, "#3f6b3a") + st(`M${x - r * .45} ${y - 2}l3 -3l3 3ZM${x + r * .1} ${y - 2}l3 -3l3 3Z`, "#ffd977", .6)).join("") }),
  etikk: () => utsikt({ himmel: ["#9fd0e6", "#f7e6b8"], sjo: "#6aa5b8", land: "#7fb060", fjell: "#7f9a83", sol: [196, 120], glod: [196, "#ffe6a3"], ekstra: [[80, 40], [104, 32], [128, 46], [330, 30]].map(([x, y]) => st(`M${x - 9} ${y}q5 -6 9 0q4 -6 9 0`, "none", 2)).join("") + [[240, 204], [262, 198], [356, 186], [332, 196]].map(([x, y]) => st(`M${x} ${y}v-9`, "none", 1.4, "#3f6b3a") + ci(x, y - 11, 3, "#f2c230", .8)).join("") }),
  juli: () => utsikt({ himmel: ["#a5bccb", "#d6dfe2"], sjo: "#7d97a5", land: "#86a066", fjell: "#8a9793", ekstra: st("M60 214V104", "none", 3) + flytt(62, 134, .8, re(0, 0, 44, 32, "#c8313a", 0, 1.4) + re(12, 0, 8, 32, "#fff", 0, 0) + re(0, 12, 44, 8, "#fff", 0, 0) + re(14, 0, 4, 32, "#1f3f7a", 0, 0) + re(0, 14, 44, 4, "#1f3f7a", 0, 0)) + [[172, 176], [190, 170], [160, 186]].map(([x, y]) => ci(x, y, 4.4, "#c8313a", 1) + st(`M${x + 4} ${y + 2}l12 4`, "none", 1.8, "#3f6b3a")).join("") }),
  menneske: () => utsikt({ himmel: ["#25304d", "#44506f"], sjo: "#2d3e58", fjell: "#4b5670", sno: true, lys: true, maane: [330, 40], ekstra: [[24, FA.rod, 22], [48, FA.bla, 28], [74, FA.gul, 18], [100, FA.lilla, 27], [126, FA.gronn, 24]].map(([x, f, h]) => barePaaKaia(x, 216, f, h)).join("") }),
  august: () => utsikt({ himmel: ["#8db6cc", "#f0dcb0"], sjo: "#5f8da5", land: "#8aa45f", sol: [150, 40], ekstra: [[20, FA.bla], [40, FA.rod], [118, FA.gronn], [138, FA.lilla]].map(([x, f], i) => barePaaKaia(x, 216, f, 22 + i % 2 * 5)).join("") + st("M66 200h28l-3 16h-22Z", "#3a3a40", 1.6) + st("M68 196q3 -6 0 -12M80 194q3 -6 0 -12M92 196q3 -6 0 -12", "none", 1.6, "#fff") + [12, 19, 26].map(r => `<path d="M${279 - r} ${108 - r * .3}q-4 6 0 12M${279 + r} ${108 - r * .3}q4 6 0 12" fill="none" stroke="${I}" stroke-width="1.6"/>`).join("") })
};
const defprove = () => K.spalter([["Tylor (1871)", [["Troen på åndelige", "vesener"], ["Spør: Hva tror", "de på?"], ["Messe: ja", ], ["Klokkedagen:", "ingen har nevnt", "noen ånd"]], "bla"], ["Durkheim (1912)", [["Tro og praksis om det", "hellige som samler", "folk i ett fellesskap"], ["Spør: Hva gjør de", "sammen?"], ["Klokkedagen:", "kanskje"]], "gronn"], ["Loven (2020)", [["Tro eller livssyn,", "og minst 100", "medlemmer"], ["Spør: Kan de få", "tilskudd?"], ["Klokkedagen:", "nei"]], "gul"]], { alt: "Tre måter å avgrense religion på. Tylor 1871: troen på åndelige vesener. Messe: ja. Klokkedagen: Ingen har nevnt noen ånd. Durkheim 1912: tro og praksis om det hellige som samler folk i ett fellesskap. Klokkedagen: kanskje. Trossamfunnsloven fra 2020: tro eller livssyn og minst 100 medlemmer. Klokkedagen: nei." });

const ORDLISTA = {
  "agnostiker": "en som mener at vi ikke kan vite om det finnes en gud, eller som ikke tar stilling",
  "anatta": "buddhistisk lære om at mennesket ikke har noe fast og evig selv",
  "antisemittisme": "fordommer, hat eller diskriminering mot jøder",
  "antroposentrisme": "syn der bare mennesker har egenverdi, og naturen har verdi for oss",
  "assimilering": "at en minoritet blir presset til å gi opp språk, tro og kultur og bli som flertallet",
  "ateist": "en som ikke tror at det finnes noen gud",
  "atman": "det innerste selvet i mye hinduisk tenkning",
  "autonomi": "å styre seg selv; hos Kant å følge en lov man selv innser er rett",
  "biosentrisme": "syn der alt som lever, har egenverdi",
  "blasfemi": "å krenke eller spotte det noen holder hellig",
  "bodhisattva": "i mahayana: en som utsetter sin egen utfrielse for å hjelpe andre",
  "brahman": "den ytterste virkeligheten i mye hinduisk tenkning",
  "dalit": "en som er født nederst i kastesystemet eller utenfor det; ordet betyr knust og er valgt av gruppen selv",
  "deskriptiv": "som beskriver hvordan noe er, uten å si hvordan det bør være",
  "dharma": "i hinduismen plikt, lov og rett levemåte; i buddhismen også Buddhas lære",
  "dialog": "samtale der målet er å forstå og bli forstått, og ikke å vinne",
  "diaspora": "et folk eller en gruppe som lever spredt utenfor området de kommer fra",
  "diskriminering": "usaklig forskjellsbehandling, for eksempel på grunn av tro eller etnisk bakgrunn",
  "dukkha": "det utilfredsstillende og smertefulle ved livet, ofte oversatt med lidelse",
  "dyd": "en god egenskap som blir til ved øving, for eksempel mot eller måtehold",
  "egenverdi": "verdien noe har i seg selv, uansett nytte",
  "eksistensielt spørsmål": "spørsmål om mening, frihet, død og hvem man er, som ikke har et fasitsvar",
  "eksklusivisme": "syn der én religion er sann, eller den eneste veien til frelse",
  "empirist": "en som mener at kunnskap bygger på erfaring",
  "eskatologi": "lære om de siste tider og verdens ende",
  "essensialisme": "troen på at en gruppe eller person har en fast kjerne som forklarer alt",
  "etnosentrisme": "å måle andre med sin egen kultur som målestokk",
  "eudaimonia": "Aristoteles’ ord for et helt og godt liv",
  "fiqh": "islamsk rettslære: lærdes arbeid med å forstå sharia",
  "fordom": "en mening om noen man har gjort seg opp på forhånd",
  "fornorsking": "statens politikk for å få samer, kvener og andre til å gi opp språk og kultur",
  "fundamentalisme": "retning som vil tilbake til et ufravikelig grunnlag og avviser mye av det moderne",
  "funksjonell definisjon": "forklarer religion ut fra hva den gjør for mennesker og samfunn",
  "genetisk feilslutning": "å avvise en påstand bare på grunn av hvor den kommer fra",
  "hadith": "fortelling om hva Muhammed sa og gjorde",
  "halakha": "jødisk lov: veien man skal gå",
  "hermeneutikk": "læren om hvordan vi forstår og tolker tekster",
  "idélæren": "Platons lære om at det vi sanser, er skygger av fullkomne former",
  "ijtihad": "selvstendig tolkning av kildene i islam",
  "inklusivisme": "syn der ens egen religion er sannest, men også andre kan ha del i sannheten",
  "innenfraperspektiv": "å beskrive en tro slik den ser ut for dem som har den",
  "instrumentell verdi": "verdien noe har som middel til noe annet",
  "kanon": "samling av tekster som en gruppe regner som hellige eller viktigst",
  "karisma": "personlig autoritet som hviler på at andre tror på den",
  "karma": "handling og følgene av den, i dette livet eller et senere",
  "kategoriske imperativ, det": "Kants regel: Handle bare slik at regelen din kunne gjelde for alle",
  "konsekvensetikk": "etikk der følgene avgjør om en handling er rett",
  "kontekstuell": "teologi som begynner i en gruppes egen situasjon, for eksempel fattigdom eller rasisme",
  "kulturell appropriasjon": "når noen med mer makt tar i bruk noe hellig eller viktig fra en annen gruppe uten å spørre",
  "levd religion": "religion slik folk faktisk praktiserer den i hverdagen",
  "medialisering": "at religion formes av medienes måte å arbeide på",
  "menneskesyn": "svar på hva et menneske er, og hva det bør bli",
  "moksha": "frigjøring fra gjenfødelsenes kretsløp i hinduismen",
  "monoteisme": "tro på én gud",
  "nirvana": "målet i buddhismen: Begjær, hat og uvitenhet er sluknet",
  "nihilisme": "syn der livet ikke har noen mening",
  "normativ": "som sier hvordan noe bør være",
  "nåde": "det at Gud gir noe mennesket ikke har fortjent",
  "panteisme": "tanken om at Gud og alt som finnes, er ett",
  "pliktetikk": "etikk der noen handlinger er rette eller gale uansett følger",
  "pluralisme": "syn der flere religioner kan være veier til det samme eller ha hver sin sannhet",
  "premiss": "påstand som en konklusjon hviler på",
  "privatisering": "at religion flyttes fra det offentlige til den enkeltes eget liv",
  "projeksjon": "å legge egne ønsker eller egenskaper over på noe utenfor seg selv",
  "puja": "hinduisk tilbedelse foran et gudebilde, hjemme eller i tempelet",
  "reduksjonisme": "å forklare noe sammensatt som om det var bare én ting",
  "resakralisering": "at religion får større plass igjen",
  "sakrament": "hellig handling der kristne tror at Gud gir noe, for eksempel dåp og nattverd",
  "samsara": "kretsløpet av fødsel, død og gjenfødelse",
  "sekularisering": "at religion får mindre plass i samfunnet, i institusjonene eller i folks liv",
  "sekulær": "som ikke bygger på religion",
  "sharia": "Guds vei for mennesker i islam, som lærde tolker gjennom fiqh",
  "sivilreligion": "symboler, ritualer og fortellinger som en nasjon holder hellige",
  "stereotypi": "forenklet bilde av en gruppe",
  "strukturell": "forskjellsbehandling som ligger i regler og ordninger, også når ingen mener noe vondt",
  "stråmann": "en forvrengt utgave av motstanderens mening, laget for å være lett å felle",
  "substansiell definisjon": "forklarer religion ut fra hva den er eller inneholder, for eksempel tro på en gud",
  "sunna": "Muhammeds forbilde i ord og handling",
  "synkretisme": "at elementer fra flere religioner smelter sammen",
  "tafsir": "forklaring og tolkning av Koranen",
  "tawhid": "læren om Guds enhet i islam",
  "teodisé": "forsøk på å forklare hvordan en god og allmektig Gud kan tillate det onde",
  "teokrati": "styre der den øverste makten begrunnes med Gud eller ligger hos religiøse ledere",
  "treenigheten": "den kristne læren om én Gud som Far, Sønn og Hellig Ånd",
  "ubuntu": "sørafrikansk tanke om at vi blir mennesker gjennom andre",
  "uenighetsfellesskap": "fellesskap der folk er uenige og likevel løser noe sammen",
  "utenfraperspektiv": "å beskrive og forklare religion med fagets begreper, uten å ta stilling til om den er sann",
  "utilitarisme": "konsekvensetikk der målet er mest mulig velferd for alle som berøres"
};
bok("religion", {
  navn: "Religion og etikk",
  under: "Tolv linjer",
  fag: ["krle"], trinn: 13, sett: ["religion-vg3"], tegn: ["tro"],
  om: "En kommune på kysten ber fem vanlige folk om å lage den felles kalenderen for neste år. Den skal henge i hver skole, på sykehjemmet og i kantina på fiskebruket. Det er plass til tolv linjer, og det som står der, skal være sant for alle som leser det.\n\nDet høres lett ut. Så kommer den første dagen på bordet.\n\nBoka dekker religion og etikk på VG3: fagets begreper og kilder, jødedom, kristendom, islam, hinduisme, buddhisme og livssynshumanisme, samisk religion og minoriteter, endring, politikk, medier, religionskritikk, etikk, de store spørsmålene og ideer om hva et menneske er. Den har oppgaver på fem nivåer med fasit, drøftinger i full lengde og et eget kapittel om muntlig eksamen.",
  forside: () => K.aaret(0),
  ord: ORDLISTA, K
}, () => [

/* ==================== 1 FAGETS VERKTØY ==================== */
{
  navn: "Fagets verktøy",
  f: K.blad(1, "1. september", 12, 25, ["Jul"], K.bilder.jul(), "Utsikt fra biblioteket i Holmvær: kirka og husene lyser i mørket, og det ligger snø på fjellene."),
  laer: ["Forklare forskjellen på substansielle og funksjonelle definisjoner av religion, og bruke dem på grensetilfeller", "Skille mellom innenfra- og utenfraperspektiv, og skrive om tro uten å ta stilling til om den er sann", "Vurdere hva en kilde kan fortelle, og hva den ikke kan, også når den er et tall eller et svar fra en maskin", "Gjøre rede for hvordan hellige tekster blir tolket, og hvem som får myndighet til å gjøre det"],
  inn: [
    `Tirsdag 1. september 2026, klokka seks om kvelden, ligger hele 2027 utover bordene på biblioteket i Holmvær. Kulturkonsulent Ida Berntsen har brukt tre timer på det. 365 hvite kort, ett for hver dag, i tolv rader. Alle vinduene må være lukket.

    Holmvær kommune gir ut en kalender hvert år. Den trykkes i 1400 eksemplarer og henger i alle klasserom, på sykehjemmet og i kantina på fiskebruket. I kalenderen for 2025 sto id al-fitr i feil måned, og samenes nasjonaldag var satt til 6. mars. I 2026 løste kommunen det ved ikke å skrive noen ting. Da ringte folk om det også.

    Nå har kommunestyret bedt fem innbyggere ordne opp. De kjenner hverandre omtrent så godt som folk gjør et sted med 4812 mennesker.

    - **Ragnhild Falck**, 68, var havnesjef til hun ble pensjonist. Hun synger i kirkekoret og leder møtene.
    - **Yusuf Demir**, 38, er baker og står opp klokka tre. Han er muslim og født i Holmvær. Foreldrene kom fra Konya i Tyrkia i 1979 for å arbeide på fiskebruket.
    - **Lisa Mikkelsen**, 45, er elektriker og lulesame. Hun vokste opp med en mormor som var læstadianer. Spør noen hva hun selv tror, svarer hun at det kommer an på hvem som spør.
    - **Tharsini Sivakumar**, 29, er tannpleier og hindu. Foreldrene er tamiler fra Sri Lanka og kom i 1988.
    - **Geir Aune**, 57, driver byens begravelsesbyrå. Han har vært medlem av Human-Etisk Forbund siden 1994.

    Ida er sekretær. Hun er 26 år, har en master i religionsvitenskap og stemmer ikke.`,
    { les: "Oppdraget fra kommunestyret", tekst: "1. Kalenderen skal ha tolv linjer, én for hver måned.\n2. En linje har en dato, et navn og høyst to setninger.\n3. Det som står der, skal være sant for alle som leser det.\n4. Trykkeriet må ha alt fredag 20. november klokka 15.", av: "Laget for boka", dikt: true },
    `«Nummer tre er umulig,» sier Geir.

    «Da blir det en fin høst,» sier Ida.

    Ragnhild setter fram seks stoler. De er fem. «Den siste er til den som skal lese kalenderen,» sier hun. «Jeg har ledet nok møter til å vite hvem vi kommer til å glemme.»

    ### Dagen ingen kan forklare
    Holmvær har en dag som ingen andre har. Siste søndag i august, klokka ett, slår kirkeklokka 101 slag. Det går seks sekunder mellom hvert, så det tar ti minutter. Folk står på kaia og hører på. Etterpå er det suppe til alle fra den samme gryta, og så er ordet fritt: Hvem som helst kan stille seg på en fiskekasse og si det de vil. Presten og ordføreren slipper til sist. Dagen heter **Klokkedagen**, og den var for to dager siden.

    I år hang flaggene på halv stang, for kong Harald var død på fredagen. En journalist fra Oslo trodde klokka slo for ham. Ida måtte forklare at den slår 101 slag hvert år.

    «Hvorfor 101?» spurte journalisten.

    Ida hadde ikke noe svar. Nå spør hun de fem, og får fem.`,
    { f: K.kort([["Ragnhild", ["«Det er for dem som ble borte på", "havet. Alle vet jo det.»"], "bla"], ["Yusuf", ["«En kirkelig ting. Vi baker 400", "boller til den, og jeg har aldri spurt.»"], "gul"], ["Lisa", ["«Mormor gikk aldri i den kirka.", "På Klokkedagen sto hun fremst.»"], "gronn"], ["Geir", ["«Noe turistnemnda fant på i 1950.", "Slikt får fort skjegg.»"], "rod"], ["Tharsini", ["«Jeg vet ikke. Men det er den første", "lyden jeg husker.»"], "oransje"], ["Ida", ["«Så ingen vet det.» Raden for", "august blir liggende tom."], "graa"]], { alt: "Fem forklaringer på Klokkedagen. Ragnhild: Det er for dem som ble borte på havet. Yusuf: en kirkelig ting. Lisa: Mormor gikk aldri i den kirka, men på Klokkedagen sto hun fremst. Geir: noe turistnemnda fant på i 1950. Tharsini: Jeg vet ikke, men det er den første lyden jeg husker. Ida: Så ingen vet det." }), t: "Fem svar på samme spørsmål. Bare ett av dem sier at det ikke er et svar." },
    `Møtene er tolv tirsdager fram til 17. november. Boka har tolv kapitler, ett for hvert møte. Hvert kapittel begynner ved bordet på biblioteket, går ut i faget og kommer tilbake. Noen kvelder blir de enige om en linje. Andre kvelder går de hjem uten.`,
    { regel: "**Funnet på:** Holmvær, Klokkedagen, de fem, Ida og alle andre fra Holmvær. Det gjelder også brevene, avisene og papirene derfra. Kilder som er laget for boka, er merket.\n\n**Ekte:** lovene, tallene, historien, sitatene og datoene for 2027. Tall som endrer seg, har år. Lovene er gjengitt slik de var i desember 2026 og kan bli endret, så sjekk lovdata.no hvis du skal bruke dem til noe.\n\n**Hellige tekster** er gjengitt på norsk for boka, etter eldre oversettelser, når ikke noe annet står. Skal du sitere til en prøve, bruker du en utgave som er i bruk i dag. For Koranen er en oversettelse bare en omtrentlig betydning.\n\n**Oppgavene** har fem nivåer. På Sterk og Ekspert finnes det ofte flere gode svar, og fasiten sier hva et godt svar har med. Fagord er **uthevet**, og de viktigste står i ordlista bakerst.\n\n**Noen temaer er tunge.** Trenger du noen å snakke med, kan du ringe Alarmtelefonen for barn og unge på 116 111 eller Mental Helse på 116 123. Begge er åpne hele døgnet. Ung.no svarer på spørsmål, og helsesykepleieren på skolen har taushetsplikt.", navn: "Hva er sant i denne boka?" },
    { gjor: "Skriv ned fem dager i året som betyr noe der du bor. De trenger ikke være hellige. Skriv én setning om hver, som også en som aldri har feiret dagen, må være enig i. Ta vare på arket. Du får bruk for det i siste kapittel.", navn: "Begynn her" }
  ],
  del: [
  /* ---------- 1A ---------- */
  { navn: "Er Klokkedagen religion?", ferd: ["re-religionsbegrepet"], km: "KM1908", antall: [1, 1, 1, 1, 0], inn: [
    `Yusuf løfter opp et av kortene i august. «Hvis det er en kirkelig dag, hører den til kirka. Da bør vel ikke kommunen skrive om den.»

    «Det slår en klokke,» sier Ragnhild. «Klokka henger tilfeldigvis i ei kirke.»

    «Tilfeldigvis,» sier Geir.

    Før de kan bli enige om svaret, må de bli enige om spørsmålet. Hva må en dag ha for å være religiøs? Det er det samme som å spørre hva **religion** er, og på det har faget mange svar.

    ### Hva religion er
    I 1871 foreslo den engelske antropologen Edward B. Tylor en kort definisjon: Religion er troen på åndelige vesener. Han ville ha noe som passet på alle folk, ikke bare på dem med prester og bøker. En slik definisjon kalles **substansiell**. Den peker på innholdet, altså hva religionen handler om. Andre har byttet ut åndene med *det hellige* eller *det transcendente*, det som går ut over verden slik vi kan sanse og måle den.

    Styrken er at grensen blir tydelig. Svakheten er at den kan bli satt på feil sted. I mange former for buddhisme er guder uten særlig betydning for det viktigste målet, å bli fri fra lidelse. Skal buddhismen da ut av pensum?

    ### Hva religion gjør
    Den franske sosiologen Émile Durkheim så en annen vei. I en bok fra 1912 beskrev han religion som et system av tro og praksis knyttet til hellige ting, og sa at det er et system som samler dem som følger det, i ett moralsk fellesskap. Det hellige er satt til side fra det hverdagslige, **det profane**. Det viktigste er ikke om det finnes en gud, men hva som skjer med folk når de samles om noe de ikke tuller med.

    En **funksjonell** definisjon spør hva religion *gjør*: samler, trøster, gir mening, holder orden, gir makt eller tar den fra noen. Durkheims definisjon er i hovedsak funksjonell, men den har også et stykke innhold i seg, nemlig det hellige.

    Styrken er at den får øye på mye. Svakheten er at den får øye på nesten alt.`,
    { f: defprove(), t: "Tre definisjoner prøvd på en messe og på Klokkedagen." },
    `### En definisjon er et valg
    Mandag kveld står 4000 mennesker på en fotballtribune. De synger sanger de har arvet, kler seg i farger som betyr noe, og gråter sammen når det går galt. For Durkheim er det i hvert fall verdt et blikk. For Tylor er det fotball.

    Ingen av dem har feil. En definisjon er et verktøy: Den bestemmer hva du ser, og hva du ikke ser. Er den for **trang**, faller noe utenfor som burde ha vært med. Er den for **vid**, mister ordet meningen.

    Når staten definerer, får det følger. Trossamfunnsloven fra 2020 sier at et tros- eller livssynssamfunn er en sammenslutning «for felles utøvelse av tro eller livssyn». Skal det bli registrert og kunne søke om tilskudd, må det være fast organisert og ha minst 100 medlemmer. Loven spør altså ikke om det finnes en gud. Den spør om det finnes hundre navn.`,
    { eks: "En yogagruppe i Holmvær vil låne kapellet gratis, slik trossamfunn får. De puster, sitter stille og avslutter med ordet *namasté*. Er de et religiøst samfunn?", los: ["*Substansiell prøve:* Tror gruppen på noe hinsides det vi kan måle? Noen gjør kanskje det. Lederen sier at det handler om ryggen. Yoga har røtter i indiske religioner, men det en øvelse kommer fra, avgjør ikke hva den er for dem som gjør den nå.", "*Funksjonell prøve:* De møtes fast, gjør det samme i samme rekkefølge og sier at de blir roligere mennesker. Det ligner. Men det gjør koret og røykdykkerne også.", "*Hva står på spill?* Her er det penger og likebehandling. Får yogagruppen kapellet gratis, vil strikkeklubben spørre hvorfor den må betale.", "*Konklusjon:* Med en trang definisjon er svaret nei, med en vid er det kanskje. En god drøfting sier hvilken definisjon den bruker, og hvorfor den passer til akkurat dette spørsmålet. Kommunen kunne også ha valgt en annen regel: gratis for alle som er flere enn ti."] },
    `### Flere sider på en gang
    Religionsforskeren Ninian Smart foreslo å slutte å lete etter den ene kjernen. Han beskrev i stedet religion gjennom flere **dimensjoner**. Da slipper læren å bestemme alene, og du får et kart du kan legge over hva som helst. Ida prøver det på Klokkedagen.`,
    { tab: [["Dimensjon", "Spørsmål", "Klokkedagen"], ["Lære", "Hva regnes som sant?", "Ingenting noen kan nevne"], ["Fortelling", "Hvilke historier?", "Fem ulike"], ["Ritual", "Hva gjør de?", "101 slag, suppe, fritt ord"], ["Etikk", "Hva er rett?", "Alle får mat, alle får snakke"], ["Erfaring", "Hva føler de?", "Tharsini: «Noe som ligger under alt det andre»"], ["Fellesskap", "Hvem hører til?", "Hele stedet"], ["Det materielle", "Hvilke ting?", "Klokka, gryta, fiskekassa"]], t: "Smarts sju dimensjoner, prøvd på en dag ingen kan forklare." },
    `«Så den har alt unntatt en grunn,» sier Tharsini.

    ### Livssyn, og ordene for gud
    **Livssyn** er et videre ord enn religion: et helhetlig syn på virkeligheten, mennesket og hvordan vi bør leve. Det kan være religiøst eller **sekulært**, altså ikke-religiøst. Geir har et livssyn og ingen religion. Mange nordmenn har en religion de sjelden tenker på, og et livssyn de aldri har satt ord på.

    Om synet på gud har faget egne ord. **Monoteisme** er troen på én gud, **polyteisme** på flere. I **panteisme** er Gud og verden det samme. En **ateist** tror ikke at det finnes noen gud. En **agnostiker** mener at vi ikke kan vite det. De to siste utelukker ikke hverandre: Man kan mene at det ikke går an å vite, og likevel leve som om det ikke er noen der.

    ### Et ord med bagasje
    Selve ordet religion er formet i Europa, med kristendommen som mønster. Derfor leter vi gjerne etter en grunnlegger, en bok og en trosbekjennelse, og blir forvirret når noen ikke har dem. Mange språk har ikke hatt noe ord som dekker det samme. *Dharma*, på sanskrit, rommer både lov, plikt og verdens orden. Det arabiske *din* handler om et helt levesett. Da Tharsini på skolen ble spurt hva hinduer tror på, svarte hun at det var feil spørsmål. Læreren trodde hun ikke hadde gjort leksa.

    Kritikken er ikke en grunn til å slutte å bruke ordet. Den er en grunn til å bruke det med øynene åpne.

    ### Ingen tette bokser
    Se på jula. Selve ordet er eldre enn kristendommen i Norden. Juletreet kom til Norge på 1800-tallet. Nissen har røtter i folketroen på gården, og presten leser fra Lukas. Når elementer med ulikt opphav vokser sammen, kalles det **synkretisme**. Ordet brukes av og til som et skjellsord, som om det fantes rene religioner. Det gjør det knapt.

    Den motsatte feilen heter **essensialisme**: å tro at alle i en gruppe deler én fast kjerne som forklarer alt de gjør. Den som sier «sånn er hinduer», har sluttet å se på folk.`,
    { feil: "Mange tror at en definisjon av religion er enten riktig eller gal, og at det gjelder å finne den riktige.", rett: "En definisjon kan være mer eller mindre *brukbar* til det du skal. Skal du beskrive alt som foregår i et tempel, trenger du en vid en. Skal du dele ut tilskudd, trenger du en som to saksbehandlere forstår likt. Si alltid hvilken du bruker, hva den får fram, og hva den overser." },
    { tenk: "Kan du lage en definisjon av religion som tar med buddhismen og holder fotballen ute? Prøv før du leser videre.", svar: "Et forslag: «Religion er tradisjoner der folk forholder seg til noe de regner som avgjørende for hele livet, og som går ut over det hverdagslige, gjennom fortellinger, ritualer og fellesskap.» Den slipper inn buddhismen, for frigjøring er noe avgjørende for hele livet. Holder den fotballen ute? Bare hvis du nekter supporteren å si at laget er avgjørende for hele livet. Hver gang du tetter et hull, åpner du gjerne et annet. Det er ikke fordi du er dårlig til å definere." }
  ], oppg: [
    { grad: 2, sp: "Sorter påstandene. Er de tegn på en substansiell eller en funksjonell definisjon? a) Religion handler om det hellige. b) Religion gir folk håp når de er syke. c) Uten guder er det ingen religion. d) Religion får folk til å holde sammen, og til å holde andre ute.", svar: "a) Substansiell. b) Funksjonell. c) Substansiell. d) Funksjonell. Legg merke til at d) også nevner en funksjon som ikke er hyggelig. Funksjonelle definisjoner gjelder ikke bare de gode virkningene." },
    { grad: 3, sp: "Bruk minst fem av Smarts dimensjoner på ett av disse: russetida, en militærbegravelse, en stor strømmetjenestes lansering av en ny serie, eller 17. mai. Hvilken dimensjon er sterkest, og hvilken mangler?", svar: "Eksempel for 17. mai: *ritual* (tog, flaggheising), *fortelling* (Eidsvoll 1814, krigen), *fellesskap* (nasjonen, skolen), *det materielle* (flagg, bunad, sløyfe), *etikk* (frihet, verdighet, barna først) og *erfaring* (klumpen i halsen under «Ja, vi elsker»). Læren er svakest. Et godt svar begrunner hvilken side som er sterkest, og sier hva funnet betyr: At noe har mange av dimensjonene, gjør det ikke til religion, men det viser at religion og andre fellesskap bruker de samme virkemidlene." },
    { grad: 4, sp: "Et samfunn på 60 medlemmer dyrker de norrøne gudene. Et annet på 6000 har ingen gud, men faste seremonier for fødsel, ungdom, ekteskap og død. Hvem er religion etter Tylor, hvem får tilskudd etter loven, og hva mener du hver av de to målestokkene gjør urett?", svar: "Etter Tylor er de 60 en religion, og de 6000 er det ikke. Etter loven er det omvendt: Loven krever minst 100 medlemmer, og livssyn teller på lik linje med tro. (Et samfunn som var registrert med 100 medlemmer 1. januar 2026, kan beholde registreringen så lenge det har minst 85, men 60 er også for få til det.) Tylor gjør urett mot dem som har et helhetlig livssyn og seremonier uten guder. Loven gjør urett mot små grupper, som kan ha en eldre og rikere praksis enn store. Et godt svar ser også hvorfor loven gjør det: Et krav om et visst antall er lett å kontrollere, og staten slipper å vurdere hva folk tror." },
    { grad: 5, sp: "Religionshistorikere har hevdet at ordet «religion» sier mer om dem som bruker det, enn om dem det blir brukt på. Drøft påstanden. Bruk minst to eksempler, og avslutt med om faget bør bytte navn.", svar: "For påstanden: Begrepet er formet med kristendommen som mønster, så lære, hellig bok og medlemskap får stor plass. «Hinduisme» er et navn som ble brukt av folk utenfra om mange ulike tradisjoner, og *dharma* og *din* dekker andre områder enn «religion» gjør. Mot: Alle begreper kommer et sted fra, og uten et felles ord kan vi ikke sammenligne. Troende bruker selv ordet i dag, også for å kreve rettigheter. Trosfriheten i menneskerettighetene bygger på det. En mulig konklusjon er at navnet kan stå så lenge vi stadig spør hva det overser. Gode svar viser følgene for et konkret eksempel, ikke bare i prinsippet." }
  ] },
  /* ---------- 1B ---------- */
  { navn: "Sant for alle", ferd: ["re-perspektiv"], km: "KM1908 KM1909", antall: [1, 1, 1, 1, 0], inn: [
    `De begynner med det de tror er lettest. Alle vet hva som skal stå i desember. Ragnhild skriver på kortet og leser høyt: «25. desember. Jul. Jesus blir født.»

    «Det er ikke sant,» sier Geir.

    «Det er sant for meg.»

    «Oppdraget sier *for alle*.»

    Ida har ventet på akkurat dette i tre måneder. Hun ber dem se på setningen en gang til. Det er ikke Jesus som er problemet. Det er at setningen mangler en avsender.`,
    `### To steder å stå
    Sett deg i en benk i Holmvær kirke julaften og spør to personer hva som skjer. Kona ved siden av deg sier: «Gud er blitt menneske.» En forsker på bakerste rad sier: «Mange som ellers ikke går i kirka, bekrefter at de hører til.» Begge svarer på hva som skjer. De svarer bare ikke på det samme.

    **Innenfraperspektivet** gjengir de troendes egen forståelse, helst med deres egne ord. **Utenfraperspektivet** bruker begreper som kommer utenfra, som *ritual*, *tilhørighet* eller *makt*. I faglitteraturen heter de også *emisk* og *etisk*. Det siste har ikke noe med moral å gjøre, og har lurt mange på muntlig eksamen.`,
    { tab: [["", "Sagt innenfra", "Sagt utenfra"], ["Nattverd", "«Jeg tar imot Kristus.»", "Et måltid som markerer hvem som hører til"], ["Fasten i ramadan", "«Jeg gjør det for Gud.»", "En felles disiplin som styrker gruppa"], ["Puja hjemme", "«Guden ser meg, og jeg ser henne.»", "Et daglig ritual som gir hjemmet en fast form"], ["Navnefest", "«Vi lover å ta vare på henne.»", "Et overgangsritual uten gud"]], t: "Begge kolonnene kan være sanne samtidig." },
    `Du trenger begge. Den som bare ser innenfra, får ikke øye på makt, historie og uenighet som de troende selv ikke snakker om. Den som bare ser utenfra, kan forklare et helt liv uten å ha forstått det. Vær særlig på vakt mot det lille ordet **bare**: «Bønn er bare stressmestring.» Det er ikke et utenfraperspektiv. Det er en påstand om at innenfraperspektivet er feil.

    ### Å la sannhetsspørsmålet ligge
    Finnes Gud? Spørsmålet er viktig, kanskje det viktigste som er stilt. Men religionsvitenskapen har ikke noe instrument som måler det. Derfor arbeider den med **metodisk agnostisisme**: Forskeren avgjør ikke om troen er sann, uansett hva hun selv tror. Det er en arbeidsmåte, ikke et livssyn. En troende forsker kan bruke den like godt som en ateist.

    Det merkes på språket. «Koranen er Guds ord» er en trosbekjennelse. «Muslimer regner Koranen som Guds ord» er en beskrivelse. «Muslimer *innbiller seg* at Koranen er Guds ord» er også en trosbekjennelse, bare med motsatt fortegn.`,
    { regel: "**1.** Den som feirer dagen, skal kunne lese linja og nikke.\n\n**2.** Den som ikke feirer, skal kunne lese den og si «det stemmer», uten å måtte tro noe.\n\n**3.** Vi skriver ikke mer enn vi vet.", navn: "Linjeprøven" },
    `Det er Tharsini som foreslår at en linje må tåle tre prøver. Ida skriver dem på tavla og kaller dem **linjeprøven**. De blir stående der hele høsten. Prøv dem gjerne på det du selv skriver om religion, også til muntlig. De holder overraskende langt.

    ### Beskrive eller vurdere
    «Mange hinduer spiser ikke storfekjøtt» sier hvordan noe *er*. En slik setning kalles **deskriptiv**. «Hinduer bør ikke spise storfekjøtt» sier hvordan noe *bør* være. Den er **normativ**.

    Forskjellen følger to fag. En **teolog** arbeider ofte innenfor en tradisjon og kan spørre hva kirken *bør* lære om ekteskapet. En **religionsviter** spør hva ulike kirker *lærer*, hvordan det er blitt slik, og hva folk faktisk gjør. Begge kan være kritiske og grundige. Du kan også vurdere i dette faget, og i etikken må du det. Men da skal leseren se at du skifter fra det ene til det andre.

    ### Lære og levd religion
    Den katolske kirken lærer at man bør gå til messe hver søndag. Mange katolikker gjør ikke det, og de fleste av dem vil bli overrasket over å høre at de ikke er katolikker. Det folk gjør, tenker og hopper over til daglig, kalles **levd religion**. Den er ikke en dårligere utgave av læren. Den er den eneste utgaven du kan møte i butikken.

    Lisas mormor var læstadianer og dømte ingen, sier Lisa. «Hun bare *visste*, og så byttet hun tema.» Den setningen finnes det ingen katekisme for.`,
    { eks: "En elev skriver: «I islam er kvinner undertrykt, mens kristendommen lærer at alle er like for Gud.» Finn feilene, og skriv om.", los: ["*Naken påstand:* «I islam er kvinner undertrykt» gjør én påstand til en egenskap ved en hel religion med omtrent to milliarder mennesker. Det er essensialisme.", "*Skjev sammenligning:* Eleven setter dårlig praksis i den ene religionen opp mot et ideal i den andre. Det går like lett den andre veien: «Koranen sier at menn og kvinner er hverandres støtter, mens kristne kirker lenge nektet kvinner å bli prester.»", "*Hvem snakker?* Ingen kvinner har fått ordet, verken muslimske eller kristne.", "*Omskrevet:* «Både kristne og muslimer viser til tekster om at menn og kvinner er like for Gud. I begge religionene har menn lenge hatt mest makt til å tolke, og i begge finnes det kvinner som utfordrer det. Hvor store forskjellene er, varierer mer mellom land og miljøer enn denne setningen får plass til.»"] },
    { regel: "**Etnosentrisme:** å bruke sine egne vaner som målestokk. «De spiser med hendene.»\n\n**Generalisering:** å slutte fra noen få til alle. «Jeg kjenner en sikh, og han …»\n\n**Essensialisme:** å tro på en fast kjerne. «Egentlig er de alle …»\n\n**Skjev sammenligning:** å måle egne idealer mot andres verste praksis. Sammenlign idealer med idealer og praksis med praksis.", navn: "Fire feller" },
    { tenk: "Er det mulig å skrive en setning om jul som alle i verden må godta? Prøv å gjøre den så innholdsrik som mulig før den går i stykker.", svar: "«25. desember er en dato» holder, men sier ingenting. «Mange kristne feirer 25. desember at Jesus ble født» holder også: Selv den som mener at Jesus aldri ble født, må gå med på at folk feirer det. Prøv å legge til mer, for eksempel «i Betlehem» eller «om natta», og du ser at det går bra så lenge det står «feirer at» foran. Trikset er at setningen handler om dem som feirer. Prisen er at den som tror, kan synes at det viktigste er blitt borte. Ragnhild synes det." }
  ], oppg: [
    { grad: 1, sp: "Skriv om, så setningen blir en beskrivelse: a) Buddha oppnådde nirvana under et tre. b) Jesus gikk på vannet. c) Det finnes ingen himmel.", svar: "For eksempel: a) «Ifølge buddhistisk tradisjon oppnådde Buddha nirvana under et tre.» b) «Evangeliene forteller at Jesus gikk på vannet.» c) «Ateister og mange andre tror ikke at det finnes noen himmel.» I b) kan du også skrive «mange kristne tror». Den versjonen sier hvem som tror, den andre hvor det står." },
    { grad: 2, sp: "Hvilken av de fire fellene går setningen i? a) «Jeg har snakket med to buddhister, og ingen av dem mediterte, så det er bare noe man tror om dem.» b) «Hvorfor må de be så ofte? Holder det ikke med søndag?» c) «Vi har nestekjærlighet, de har hellig krig.» d) «En ekte jøde ville aldri ha sagt det.»", svar: "a) Generalisering. b) Etnosentrisme: Søndag er målestokken. c) Skjev sammenligning: ideal mot praksis. d) Essensialisme. I d) har den som snakker, dessuten gjort seg til dommer over hvem som er ekte." },
    { grad: 3, sp: "Beskriv en konfirmasjon (kirkelig eller humanistisk) først innenfra og så utenfra, med tre setninger hver gang. Bruk minst ett fagbegrep i den siste.", svar: "Eksempel, innenfra: «Jeg ville si ja selv, siden foreldrene mine sa det for meg da jeg var baby. Da presten la hånda på hodet mitt, kjentes det viktig. Farmor gråt.» Utenfra: «Konfirmasjonen er et overgangsritual som markerer at en ungdom går inn i en ny rolle. Seremonien bekrefter også familiens tilhørighet til kirken. Festen etterpå har en sosial side som mange forskere ser som like viktig som gudstjenesten.» Sjekk at det første bruker «jeg» eller den troendes ord, og at det andre ikke latterliggjør." },
    { grad: 4, sp: "Geir sier: «Metodisk agnostisisme er en høflig måte å slippe unna på. Enten er noe sant, eller så er det ikke sant.» Gi ham rett i så mye du kan, og svar så.", svar: "Han har rett i at påstander om virkeligheten enten stemmer eller ikke, og at faget ikke fritar noen fra å spørre. Livssynsspørsmålet om Gud finnes, kan og bør drøftes, for eksempel i filosofien. Men metoden sier ikke at spørsmålet er likegyldig. Den sier at *denne typen undersøkelse* ikke kan avgjøre det, på samme måte som en termometermåling ikke kan avgjøre om maten smaker godt. Fordelen er at en troende og en ikke-troende forsker kan bli enige om funnene. Et godt svar nevner også grensen: Påstander i en religion som *kan* undersøkes, for eksempel hvor gammelt et manuskript er, er ikke fritatt." },
    { grad: 5, sp: "Prøv linjeprøven på setningen: «8. mars: Kvinner kjemper for likestilling.» Den handler ikke om religion. Virker prøven likevel? Hva sier svaret ditt om forskjellen mellom religiøse og politiske merkedager?", svar: "Den som feirer, nikker trolig. Den som ikke feirer, kan også godta at det er det dagen handler om. Men ordene er ikke helt nøytrale: «Kjemper» og «likestilling» er ord som de aktive selv bruker, og noen vil si at likestillingen er nådd. En tryggere linje er «Kvinnedagen, markert mange steder siden tidlig på 1900-tallet for like rettigheter». Svaret viser at problemet ikke er spesielt for religion. Alle merkedager har noen som eier fortellingen. Forskjellen er kanskje at vi er mer vant til å høre avsenderen i religiøse setninger, mens politiske og nasjonale kan gli forbi som selvfølger." }
  ] },
  /* ---------- 1C ---------- */
  { navn: "Hva kilden ikke kan fortelle", ferd: ["re-kilder"], km: "KM1909", antall: [1, 1, 1, 1, 0], inn: [
    `I pausen spør Tharsini en språkmodell på mobilen hvorfor klokka i Holmvær slår 101 slag. Svaret kommer på fire sekunder.`,
    { les: "Svaret på Tharsinis telefon", tekst: "Klokkedagen i Holmvær minnes den store forlisnatta 14. februar 1893, da 101 fiskere omkom. Skikken ble innført av sokneprest J. Brun året etter. Kilde: «Holmvær bygdebok», bind 3, side 212.", av: "Laget for boka" },
    `Det blir stille i rommet. Ragnhild ser ut som en som har fått rett. Svaret har alt: en dato, et navn, et sidetall. Det forklarer til og med tallet.

    Ida går til hylla. Bygdeboka for Holmvær har to bind. Kirkeboka for 1893 ligger i Digitalarkivet, og presten begravde fire mennesker det året. Ingen av dem druknet. Sokneprest Brun har aldri eksistert.

    Maskinen har ikke løyet. Den har satt sammen ord som pleier å stå ved siden av hverandre når noen spør om klokker, kyst og tall. En kilde du ikke har åpnet, har du ikke brukt. Det gjelder også når den har sidetall.

    ### God til noe
    En kilde er ikke god eller dårlig i seg selv. Den er god *til noe*. Vil du vite hva hinduer tror, kan du lese Bhagavadgita, spørre Tharsini, sitte en time i et tempel eller slå opp statistikk. Du får fire ulike svar, for du har stilt fire ulike spørsmål.

    **Primærkilder** kommer fra tradisjonen eller menneskene selv: hellige tekster, bønner, bygninger, brev, intervjuer. **Sekundærkilder** er framstillinger *om* dem, som leksikon, forskning og denne boka. Om en kilde er primær, kommer an på hva du spør om. En lærebok i kristendom fra 1920 er en sekundærkilde til kristendommen. Den er en førsteklasses primærkilde til hva norske barn skulle mene i 1920.`,
    { tab: [["Kilde", "God til å vise", "Kan ikke vise"], ["Hellig tekst", "Idealer og fortellinger", "Hva folk gjør i dag"], ["Intervju", "Hva troen betyr for den ene", "Hvor mange som er enige"], ["Observasjon", "Hva folk gjør", "Hvorfor de gjør det"], ["Statistikk", "Mønstre og endring", "Hva svaret betydde for den som svarte"]], t: "Fire kilder til levende religion." },
    `### Tall på tro
    Statistisk sentralbyrå har tall på nesten alt, også på religion. Men les nøye hva som er talt.`,
    { f: K.liggende([["Kristne samfunn", 391292, "bla"], ["Islam", 201899, "gronn"], ["Livssyn", 159275, "lilla"], ["Buddhisme", 22802, "gul"], ["Hinduisme", 14903, "oransje"], ["Sikhisme", 4518, "brun"], ["Jødedom", 770, "graa"]], { tittel: "Medlemmer utenfor Den norske kirke, 1. januar 2026", nb: 170 }), t: "Kilde: Statistisk sentralbyrå, 2026. Til sammen er det 800 697 medlemmer når de minste gruppene er med." },
    `Tallene viser *registrerte medlemmer*. En familie fra Thailand som går i tempelet hver uke uten å ha skrevet seg inn, er ikke med. En som ble meldt inn som barn og ikke har tenkt på det siden, er med. I 2025 var 60,9 prosent av befolkningen medlem av Den norske kirke. Det er et tall for medlemskap. Som mål på tro er det dårlig, og det kalles lav **begrepsvaliditet**: Vi måler noe annet enn det vi sier at vi måler.

    Vil du vite hva folk *svarer* at de tror, må du spørre dem. Det har forskere gjort flere ganger med de samme spørsmålene.`,
    { tab: [["Hva folk i Norge svarte om Gud", "1991", "2018"], ["Vet at Gud finnes, og er ikke i tvil", "20 %", "13 %"], ["Er i tvil, men føler at de tror", "25 %", "16 %"], ["Vet ikke, og tror ikke det går an å finne ut", "12 %", "19 %"], ["Tror ikke på Gud", "10 %", "26 %"]], t: "Fire av svarene i den internasjonale undersøkelsen ISSP. Resten svarte noe annet, for eksempel at de tror på en høyere makt." },
    `I 2018 var omtrent sju av ti medlem av Den norske kirke, mens under tre av ti svarte at de tror på Gud, sikkert eller med tvil. Medlemskap, tro og praksis er tre forskjellige ting. Den som sier «Norge er et kristent land» og den som sier «Norge er ikke et kristent land», kan begge finne tall som støtter dem.`,
    { feil: "Mange tror at når tallet på medlemmer i trossamfunn går opp, er folk blitt mer religiøse.", rett: "Fra 2025 til 2026 økte medlemstallet utenfor Den norske kirke med 25 390. Det kan skyldes innvandring, at samfunnene er blitt flinkere til å registrere, at flere livssynshumanister melder seg inn, at barn blir meldt inn av foreldrene, eller at flere tror. Tallet viser *at* noe er endret. Hvorfor må undersøkes på en annen måte." },
    `### Når kilden vil deg noe
    Alle kilder har en avsender, og avsenderen vil noe. Skjevheten som følger av det, heter **tendens**. En menighets nettside viser hvordan menigheten ønsker å bli sett. Det er nyttig å vite, så lenge du ikke tror at du har sett menigheten.

    Det tydeligste eksemplet i norsk religionshistorie er kildene til eldre samisk religion. Mye av det som er skrevet ned på 1600- og 1700-tallet, ble skrevet av misjonærer som ville ha den bort. De spurte ut folk som hadde grunn til å være redde, på et språk de ikke alltid forsto, og skrev det ned for sjefene sine. Likevel kan ikke forskerne kaste kildene. De navngir steder, trommer og guder som vi ellers ikke hadde visst om. Løsningen er å lese dem *mot avsenderens hensikt*: Hva ville han oppnå, hva passet det ham å overdrive, og hva slapp ut av ham uten at det tjente saken?

    ### Et tidspunkt, men ingen forklaring
    Geir vil bevise at Klokkedagen er en turistgreie fra 1950. Han finner turistnemndas brosjyre i kjelleren på biblioteket. Den er fra 1953, og den er på hans side fram til tredje setning: «… samt vår gamle klokkeskikk, som ingen lenger kjenner grunnen til.»

    Brosjyren sier ikke hva skikken er. Men den sier at den var *gammel* i 1953, og at folk alt da hadde glemt hvorfor. Slik kan en kilde være verdiløs til det du lette etter, og avgjørende for noe annet.

    «Da har jeg bevist at jeg tok feil,» sier Geir.

    «Det er det vi har bibliotek til,» sier Ida.`,
    { regel: "1. Hvem har laget kilden, når og hvorfor?\n2. Hvem er den laget for?\n3. Snakker den innenfra eller utenfra?\n4. Gjelder den én, noen eller de fleste? Er den **representativ**?\n5. Hva sier andre kilder?\n6. Hva kan den *ikke* fortelle?", navn: "Seks spørsmål til en kilde" },
    { gjor: "Ta de fem dagene du skrev ned i begynnelsen av kapitlet. Velg én, og finn ut hvor gammel den er og hvorfor den har akkurat den datoen. Bruk minst to kilder som ikke bygger på hverandre. Skriv til slutt én setning som begynner med «Kilden kan ikke fortelle …».", navn: "Undersøk en dag" }
  ], oppg: [
    { grad: 2, sp: "Hvilken kilde ville du ha begynt med? a) Hvor mange bahá’íer finnes det i Norge? b) Hvordan er det å faste mens man går på skole? c) Hva lærer Den katolske kirken om dåp? d) Hva gjør folk i et hinduisk tempel på en vanlig onsdag?", svar: "a) Statistisk sentralbyrå, med forbehold om at bare registrerte medlemmer er talt (1030 i 2026). b) Et intervju, helst flere. c) Kirkens egen katekisme eller nettside. d) Observasjon, etter å ha spurt om lov, og gjerne en samtale etterpå." },
    { grad: 3, sp: "Tharsinis språkmodell oppga dato, navn og sidetall. Forklar hvorfor det gjorde svaret mindre pålitelig enn «det vet jeg ikke». Lag så en sjekkliste på tre punkter for å bruke språkmodeller i dette faget.", svar: "Detaljer får oss til å tro at noen har slått det opp. Når de er funnet på, er svaret både galt og overbevisende, og det er verre enn et ærlig «vet ikke». Mulig sjekkliste: 1) Åpne hver kilde den nevner, og se at det faktisk står der. 2) Finn påstanden i en kilde maskinen ikke har skrevet. 3) Bruk den til å lage spørsmål, motargumenter og forslag til søk, ikke til å levere fakta. Si fra om at du har brukt den, slik læreren din vil ha det." },
    { grad: 4, sp: "«26 prosent av nordmenn tror ikke på Gud.» Skriv fire spørsmål du må få svar på før du kan bruke setningen i en drøfting, og vis hvordan svaret på ett av dem kan snu konklusjonen.", svar: "For eksempel: Når er tallet fra (2018)? Hvilke svar kunne folk velge mellom? Hvem ble spurt, og hvor mange lot være å svare? Hva slags gud tenkte de på? Snuer konklusjonen: Når «jeg vet ikke» og «jeg tror på en høyere makt» er egne svar, betyr ikke 26 prosent at 74 prosent tror. Legger du sammen dem som tror sikkert og dem som tror med tvil, får du 29 prosent, og da er de to gruppene nesten like store." },
    { grad: 5, sp: "En misjonær skriver i 1723 at «Lapperne tilbeder Stene» (teksten er laget for øving). Vis hva en historiker kan bruke setningen til, hva hun ikke kan bruke den til, og hvilke tre andre kilder hun bør lete etter.", svar: "Kan brukes til: å vise hvordan misjonæren så på det han møtte, hvilke ord som ble brukt om samer, og at steiner eller steder trolig hadde en betydning som han la merke til. Kan ikke brukes til: å slå fast at noen tilba selve steinen, eller hva det betydde for dem som var der. Andre kilder: samiske fortellinger og stedsnavn, arkeologiske funn på offerplasser, trommer som er bevart, rettsprotokoller, og hva samer i dag vet og vil fortelle. Et godt svar nevner at noe av denne kunnskapen kanskje ikke deles, og at det også er et svar." }
  ] },
  /* ---------- 1D ---------- */
  { navn: "Samme side, to lesere", ferd: ["re-tolkning"], km: "KM1909 KM1903", antall: [1, 1, 1, 1, 0], inn: [
    `«Men det *står* jo,» sier Ragnhild. Hun mener datoen. 25. desember.

    Ida henter en bibel. Fortellingen om at Jesus blir født, står to steder, hos Matteus og hos Lukas. Hos Lukas er det en folketelling, en krybbe og gjetere ute om natta. Hos Matteus er det en stjerne og vise menn fra øst. Ingen av dem nevner noen dato. Det står heller ikke at de vise mennene var tre. Det står at de hadde tre slags gaver.

    Ragnhild har sunget om det i 45 år. Hun leser siden to ganger.`,
    `### Tekster snakker ikke av seg selv
    Mellom det som står, og det vi mener at det står, er det alltid en leser. Læren om hvordan vi forstår og tolker tekster heter **hermeneutikk**. Du tolker når du leser en melding fra en venn med punktum til slutt. Du gjør det grundigere når teksten er 2500 år gammel og folk har levd og dødd for den.

    Først må noen avgjøre *hvilke* tekster som teller. En fastlagt samling hellige skrifter heter en **kanon**. Den jødiske bibelen har de samme skriftene som protestantenes gamle testamente, men i en annen rekkefølge og inndeling. Katolske og ortodokse bibler har flere bøker i Det gamle testamentet enn de protestantiske. Hinduismen har mange hellige tekster og ingen kanon som gjelder for alle.

    Så kommer lesemåten:

    - En **bokstavelig** lesning tar ordene slik de står.
    - En **symbolsk** lesning ser etter hva de er et bilde på.
    - En **historisk-kritisk** lesning spør hvem som skrev, når, for hvem, og hva slags tekst det er.
    - En **kontekstuell** lesning spør hva teksten sier inn i situasjonen til dem som leser den nå.

    De fleste troende veksler mellom dem uten å tenke over det. Få kristne tar det bokstavelig når Jesus sier at han er en dør.`,
    { les: "Paulus skriver om kvinner i menigheten", tekst: "Hver kvinne som ber eller taler profetisk med utildekket hode, fører skam over sitt hode. (11,5)\n\nKvinnene skal tie i forsamlingene, for de har ikke lov til å tale. (14,34)", av: "Første korinterbrev, skrevet i 50-årene. Gjengitt for boka.", dikt: true },
    { eks: "Kan en kvinne være prest? Kristne som leser de to versene, svarer ulikt. Vis hvordan lesemåten styrer svaret.", los: ["*Bokstavelig:* Det står at kvinner skal tie. Mange kirker med bare mannlige prester viser til dette og til at Jesus valgte tolv menn. Men den som leser hele brevet ordrett, får et problem: I kapittel 11 ber og taler kvinnene, og Paulus bryr seg bare om hva de har på hodet.", "*Historisk-kritisk:* Brevet er skrevet til én menighet med mye uro. Noen forskere mener at vers 34 og 35 ble satt inn senere, blant annet fordi de står på ulike steder i håndskriftene. Andre mener at de er ekte og gjaldt en bestemt situasjon.", "*Kontekstuell:* Hva var poenget den gangen? At samlingen skulle bygge folk opp og ikke støte noen bort. Hva fører til det i dag? Mange svarer: at kvinner er prester.", "*Konklusjon:* Den norske kirke fikk sin første kvinnelige prest i 1961. Den katolske kirken og de ortodokse kirkene har bare mannlige prester og begrunner det mest med tradisjonen, ikke med dette verset. Begge sider leser den samme boka."] },
    `### Hvem får bestemme?
    Når to tolkninger står mot hverandre, er det ikke alltid den best begrunnede som vinner. Noen har myndighet. Spør du *hvem som får undervise, og hvem som avgjør når folk er uenige*, finner du makten.

    I den **katolske** kirken tolkes Bibelen sammen med tradisjonen, og paven og biskopene har det siste ordet. Reformatoren Martin **Luther** satte *Skriften alene* (på latin *sola scriptura*) over paver og kirkemøter. Det løste ett problem og skapte et nytt: Når alle kan lese selv, kan alle også være uenige.

    I **jødedommen** er uenigheten tatt vare på. **Talmud** er bygd opp som en samtale der rabbinere argumenterer mot hverandre på tvers av århundrer, og synet som tapte, står der fortsatt. Det kan jo bli bruk for det.

    I **islam** er Koranen den øverste kilden, og forklaringen av den heter **tafsir**. **Hadith** er overleveringer om hva Muhammed sa og gjorde. Lærde har gransket kjeden av fortellere bak hver av dem i over tusen år, altså en egen kildekritikk. Selvstendig rettslig tolkning heter **ijtihad**, og muslimer er uenige om hvor fritt den kan brukes. Siden Koranen etter muslimsk syn er åpenbart på arabisk, regnes en oversettelse gjerne som en tolkning.

    Mahatma **Gandhi** leste Bhagavadgita hver dag. Den begynner på en slagmark, der guden Krishna oppfordrer krigeren Arjuna til å kjempe. Gandhi, som viet livet til ikkevold, leste krigen som et bilde på kampen i menneskets indre. Andre hinduer har lest den som en plikt til å gripe til våpen. Ordene er de samme.`,
    { f: F.flyt(["**Teksten.** Hva står det, og hva står det ikke?", "**Tradisjonen.** Hvordan har den vært lest før?", "**Leseren.** Hvem er jeg, og hva trenger jeg at den skal si?", "**Myndigheten.** Hvem avgjør når vi er uenige?", "**Tolkningen.** Hva betyr det for oss, nå?"]), t: "Fra tekst til tolkning. Ingen hopper over leddet i midten, men noen sier at de gjør det." },
    `### Å holde fast
    **Fundamentalisme** er å holde fast ved en grunnleggende lære som ufeilbarlig og avvise moderne tolkninger. Ordet kommer fra protestanter i USA som tidlig på 1900-tallet ga ut en serie småskrifter med tittelen *The Fundamentals*, og som brukte det om seg selv. Nå brukes det om flere religioner, og oftest om andre. Vær varsom med det. En streng livsstil er ikke det samme som fundamentalisme, og fundamentalisme er ikke det samme som vold.

    Vær like varsom med å tro at den strengeste tolkningen er den eldste. Ofte er den nyere enn du tror, og et svar på noe moderne.

    **Feministisk** tolkning finnes i alle de store religionene. Mange viser til at tekstene i århundrer er lest, oversatt og forklart av menn. Hvor ble det av Miriam, som ledet dansen ved havet, og Fatima, og de første buddhistiske nonnene, som skrev dikt? Andre troende svarer at meningen ligger fast uansett hvem som leser. Uenigheten handler ikke først og fremst om kvinner. Den handler om hvor meningen er: i teksten, eller i møtet med den.`,
    { feil: "Mange tror at den som leser bokstavelig, ikke tolker. «Jeg leser bare det som står.»", rett: "Å velge en bokstavelig lesning *er* et valg, og ingen gjør det hele veien. Også den strengeste leser må avgjøre hvilke vers som skal tas ordrett, og hvilke som er bilder, lignelser eller regler for en bestemt tid. Det betyr ikke at alle tolkninger er like gode. En tolkning kan vurderes: Passer den til resten av teksten, til språket og til tiden den er fra?" },
    `### Den første linja
    Så hvor kommer datoen fra? Ida leser fra leksikonet. Den eldste kilden som nevner at Jesu fødsel ble feiret 25. desember, er fra Roma i år 354, og opplysningen går trolig tilbake til 336. Hvorfor det ble den datoen, vet ingen sikkert. Romerne feiret en solgud den samme dagen, og noen forskere tror det har sammenheng. Andre tror at datoen ble regnet ut fra når kristne mente at Jesus døde.

    «Så det *kan* være en solfest,» sier Geir.

    «Det *kan* være det. Skriv det i et leserbrev,» sier Ragnhild. «Ikke i kalenderen.»

    Yusuf har sett på klokka en stund. Han står opp om sju timer. «Hva med å skrive hva folk *gjør*?» sier han.`,
    { f: K.utkast([{ l: "Ragnhild", m: 12, d: 25, navn: "Jul", t: ["Jesus blir født."], ut: true }, { l: "Geir", m: 12, d: 25, navn: "Jul", t: ["En gammel solfest som kirken tok over."], ut: true }, { l: "Vedtatt 1. september", m: 12, d: 25, navn: "Jul", t: ["Kristne feirer at Jesus ble født. Mange andre", "feirer også, på sitt vis."], ok: true }]), t: "Det første utkastet strøk på prøve 2. Det andre strøk på prøve 1 og 3." },
    `Fem mot null. Ida teiper den første linja på tavla. Det står igjen elleve, og klokka er halv ni.

    Geir blir stående og se på den. Han synes ikke helt om «på sitt vis». Det høres ut som noe man sier om en onkel. Men han sier det ikke høyt, og det skal han angre på i oktober.`,
    { snakk: "Skriv linja for 25. desember på nytt, slik du mener den burde ha vært. Prøv den på tre personer som feirer på hver sin måte, eller ikke i det hele tatt. Hvem nikket, og hvem hadde innvendinger? Har dere en eldre slektning som kan fortelle hva jula handlet om for femti år siden?" }
  ], oppg: [
    { grad: 2, sp: "Hva slags lesning er dette: bokstavelig, symbolsk, historisk-kritisk eller kontekstuell? a) «Ordene i vers 12 er yngre enn resten, så noen har føyd det til.» b) «Løven i fortellingen er angsten vår.» c) «Det står førti dager, så det var førti dager.» d) «Loven skulle verne fremmede arbeidere den gangen. I dag må den bety noe for dem som plukker jordbær.»", svar: "a) Historisk-kritisk. b) Symbolsk. c) Bokstavelig. d) Kontekstuell." },
    { grad: 3, sp: "Sammenlign hvem som har myndighet til å tolke i den katolske kirken, i protestantisk tradisjon og i jødedommen. Hva er fordelen og ulempen med hver ordning?", svar: "Katolsk: tradisjonen, paven og biskopene. Fordel: enhet og klare svar. Ulempe: lang vei for ny innsikt nedenfra. Protestantisk: Skriften alene, og hver troende kan lese. Fordel: frihet og ansvar for den enkelte. Ulempe: mange splittelser. Jødisk: rabbinere i en samtale der uenighet blir stående. Fordel: Tradisjonen kan endre seg uten å bryte med seg selv. Ulempe: Den som vil ha ett svar, må leve med flere. Et godt svar nevner også at virkeligheten er mer blandet: Katolikker leser selv, og protestanter har også teologer og biskoper." },
    { grad: 4, sp: "Gandhi leste krigen i Bhagavadgita som en indre kamp. En kritiker sier: «Han leste inn det han ønsket å finne.» Hva taler for kritikeren, hva taler for Gandhi, og hva trenger vi å vite for å avgjøre det?", svar: "For kritikeren: Teksten handler om en krig, Arjuna får beskjed om å kjempe, og Gandhi hadde bestemt seg for ikkevold. For Gandhi: Mesteparten av Gita handler ikke om krigen, men om plikt, sinnsro og å handle uten å tenke på egen vinning, og mange før ham har lest den symbolsk. Vi trenger å vite hvordan teksten er blitt lest i tradisjonen, hva slags tekst den er, og hva ordene betydde da den ble til. Et sterkt svar ser at «hva teksten betydde først» og «hva den kan bety» er to spørsmål, og at kritikeren svarer på det ene og Gandhi på det andre." },
    { grad: 1, sp: "**Test deg selv.** Forklar ordene med din egen setning: a) sekulær b) levd religion c) tendens d) kanon", svar: "a) Ikke-religiøs, eller uavhengig av religion. b) Religion slik folk faktisk lever den til daglig, også når det ikke følger læren. c) Skjevhet som kommer av hvem som har laget en kilde, og hvorfor. d) En fastlagt samling hellige skrifter." },
    { grad: 3, sp: "**Test deg selv.** Kjør de tre delene av linjeprøven på disse forslagene, og rett dem som stryker: a) «Buddhas fødselsdag: Verden får en lærer.» b) «Askeonsdag: Starten på fastetiden før påske i mange kirker.» c) «Halloween: En amerikansk skikk.»", svar: "a) Stryker på prøve 2: «Verden får en lærer» er sagt innenfra. Bedre: «Buddhister feirer at Buddha ble født.» b) Består. c) Stryker på prøve 3 og kanskje på 1: Halloween i dagens form kom til Norge fra USA, men har røtter på De britiske øyer. Bedre: «Barn kler seg ut og går fra dør til dør. Skikken kom til Norge fra USA og er eldre enn det.»" },
    { grad: 4, sp: "**Test deg selv.** «Religion er opium for folket.» Er setningen et innenfra- eller et utenfraperspektiv? Er den deskriptiv eller normativ? Bygger den på en substansiell eller en funksjonell forståelse av religion? Begrunn hvert svar.", svar: "Utenfra: Den som tror, ville neppe ha sagt det slik. Den ser deskriptiv ut, for den sier hva religion er, men ordet «opium» vurderer også, så den er normativ under overflaten. Forståelsen er funksjonell: Den sier hva religion gjør, nemlig lindrer og kanskje bedøver. Karl Marx, som skrev det, mente begge deler. Du møter ham i kapittel 8." },
    { grad: 5, sp: "**Test deg selv.** Klokkedagen har fem forklaringer og ingen lære. Drøft om den hører hjemme i et religionsfag. Bruk minst fire begreper fra kapitlet, og ta stilling.", svar: "Et godt svar velger definisjon og sier hvorfor. *Substansielt* er det vanskelig: Ingen nevner noe transcendent. *Funksjonelt* er det lettere: Folk samles om noe som er satt til side fra det profane. Smarts *dimensjoner* viser at ritual, fellesskap og det materielle er sterke, mens læren mangler. *Levd religion* minner om at læren ofte mangler også der ingen er i tvil. *Kildekritikk*: Forklaringene er primærkilder til hva folk i Holmvær tror om dagen i 2026, ikke til opphavet. Både «ja, fordi faget handler om hva folk gjør med det som er viktig for dem» og «nei, for da må vi ta med alt» er forsvarlige konklusjoner." }
  ] }
  ],
  sam: ["En substansiell definisjon sier hva religion er, en funksjonell hva den gjør. Begge er verktøy, og begge overser noe.", "Religionsbegrepet er formet med kristendommen som mønster. Smarts dimensjoner hjelper deg å se mer enn læren.", "Innenfraperspektivet gjengir de troendes egen forståelse. Utenfraperspektivet bruker fagets begreper. Du trenger begge, og leseren skal se hvilket som er hvilket.", "Metodisk agnostisisme er å la spørsmålet om sannhet ligge når du beskriver. Sett inn en avsender: «Mange kristne tror at …»", "Sammenlign idealer med idealer og praksis med praksis. Ingen religion snakker med én stemme.", "En kilde er god til noe. Medlemstall måler medlemskap, ikke tro. Spør alltid hva kilden ikke kan fortelle.", "Tekster må tolkes, og også den som leser bokstavelig, velger. Spør hvem som har myndighet til å avgjøre."],
  samf: K.kort([["Hva slags definisjon?", ["Hva religion er, eller hva den gjør", "For trang? For vid?"], "bla"], ["Hvem snakker?", ["Innenfra: «Jeg møter Gud.»", "Utenfra: «Et ritual.»"], "gul"], ["Hva slags påstand?", ["Deskriptiv: slik er det", "Normativ: slik bør det være"], "gronn"], ["Hva slags kilde?", ["Hva kan den vise?", "Hva kan den ikke vise?"], "oransje"], ["Hva slags lesning?", ["Bokstavelig, symbolsk,", "historisk-kritisk, kontekstuell"], "lilla"], ["Hvem bestemmer?", ["Hvem får undervise?", "Hvem avgjør en strid?"], "rod"]], { alt: "Seks spørsmål som oppsummerer kapitlet. Hva slags definisjon, hvem snakker, hva slags påstand, hva slags kilde, hva slags lesning og hvem bestemmer." })
}
]);

}
