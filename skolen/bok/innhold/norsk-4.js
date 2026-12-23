/* Norsk 4: «Her er Radio Skarv». Lese- og skrivebok for 4. trinn (lesing og skriving sammen). Leo, Mira, Omar, Una og Selma får låne det gamle vaktrommet på havna og en gammel radiosender.
   Havnesjefen sier: ti lyttere innen sankthans (23. juni), ellers skal rommet bli taulager. Lyttertallet går slik: 1 Edvard (klager), 2 Samira (baker), 3 Petter (uenig), 4 Ravdna (teller skarver),
   5 Marek (lastebilsjåfør), 6 Gudrun (skrev vaktboka på nynorsk), 7 Elin (døv, leser manusene), 8 Máret (nordsamisk), 9 havnesjefen, 10 DU (leseren, som har sendt inn tekster hele boka).
   Spor om havnesjefen som eleven kan finne, men som ikke skal forklares før 9D: rampen (sagflis), ismaskinen som stopper klokka fem, stolen med termokopp, nynningen, «Sild. Litt.», tauet som alt ligger under tak.
   Spor om nummer ti: tekstene i postkassa, skrevet med blyant og uten navn. Skarven på masta heter Direktøren. «Hvor er øksa?» er kildekritikken i boka (samisk fortelling i 2C).
   Tegnesakene her brukes av norsk-4b.js og utover gjennom BOKER["norsk-4"].v. */
{
const { S, LF, st, P, C, E, R, G, lem, TX, EM, fig, klipp, FOLK, person, hode, selhode, selma, selvann, maake, katt, sau, fisk, sild, sol, sky, gran, hus, baat, boble, sekk, boka, ark, lin, bg } = F.folk;
const BLA = "#1f5f99", RODT = "#c0341d", GRONT = "#2a7d46", GUL = "#ffc93c", LILLA = "#5b3f9e", BRUN = "#8a5c38", PAPIR = "#fffaf0", SJO = "#4c93b8", MORK = "#2c5a72";
/* ---------- Folkene ---------- */
const N4 = {
  leo: { ...FOLK.leo, genser: "#f3b321", stripe: "#d8432a" }, mira: { ...FOLK.mira, stripe: undefined, genser: "#22998b", bukse: "#3a3f55" }, omar: { ...FOLK.omar, genser: "#3f9d58", stripe: undefined }, una: { ...FOLK.una, genser: "#7a5bd0", stripe: "#c9b8f2" },
  sjef: { hud: "#e8bd98", haar: "#9a9aa6", fris: "bob", genser: "#f0b429", bukse: "#2f3b57", sko: "#3a5b44", voksen: true, lue: "#28507f" },
  edvard: { hud: "#f0c9a4", haar: "#cfcfd6", fris: "krans", genser: "#8c3b2a", stripe: "#d9a066", bukse: "#5a4a3c", sko: "#5b3b24", voksen: true, bart: true },
  samira: { hud: "#b98256", fris: "hijab", skaut: "#fff6e5", genser: "#fff6e5", bukse: "#8fa6c0", sko: "#3a2a22", voksen: true },
  petter: { hud: "#f7d9c2", haar: "#b5521a", fris: "kort", genser: "#d8432a", stripe: "#fff6e5", bukse: "#2f3b57", sko: "#1f1f2b" },
  ravdna: { hud: "#f0c9a4", haar: "#2a211c", fris: "hale", genser: "#3f7d4a", bukse: "#4a4233", sko: "#8a4a2a", voksen: true },
  marek: { hud: "#e8bd98", haar: "#6b4a2f", fris: "kort", skjegg: true, genser: "#28507f", bukse: "#3a3f55", sko: "#1f1f2b", voksen: true },
  gudrun: { hud: "#f0c9a4", haar: "#eeeef2", fris: "knute", genser: "#35628f", stripe: "#e8eef6", bukse: "#3a3f55", sko: "#5b3b24", voksen: true, briller: "#8a5c38" },
  elin: { hud: "#d7a172", haar: "#1d1614", fris: "bob", genser: "#c96f8b", bukse: "#3a3f55", sko: "#1f1f2b", voksen: true },
  maret: { ...FOLK.ahkku }, bodil: { ...FOLK.bib }
};
const f4 = (n, o = {}) => person(typeof n === "string" ? N4[n] || n : n, o);
const hy4 = (n, o = {}) => { const p = N4[n] || n; return ((p.stol && !o.gaa) || o.sitt ? -42 : p.voksen ? -88 : -58) - (p.voksen ? 66 : 50) - 30; };
// Portrett i en ramme, til rad
const portrett = (n, o = {}) => n === "selma" ? G(0, 78, .86, selma({ lue: "#d8432a", ...o })) : n === "skarv" ? G(-6, 66, 1.05, skarv({ vinger: false })) : G(0, 62 - (hy4(n, o) + 62) * 1.08, 1.08, f4(n, o));
const port = (n, o = {}, farge = "#d3ecf7") => fig(260, 208, R(4, 4, 252, 200, farge, 18, 0) + klipp(`<rect x="4" y="4" width="252" height="200" rx="18"/>`, G(130, 124, 1.24, portrett(n, o))) + R(4, 4, 252, 200, "none", 18, 3), "Portrett", 260);
/* ---------- Skarven ---------- føttene i (0, 0), ser mot høyre, omtrent 130 høy */
const SK = "#262a40", SKG = "#3d5a86";
const skarv = ({ vinger = true, nebb = "lukket", farge = SK, glans = SKG, kinn = "#fff6e5" } = {}) => {
  const vin = s => G(0, 0, 1, P("M10 -84C36 -100 70 -96 112 -80L104 -64L96 -72L88 -48L79 -62L69 -36L60 -54L48 -26L40 -46L14 -20Z", farge) + `<path d="M24 -82C48 -92 70 -88 96 -78M28 -68C48 -76 62 -72 76 -66" fill="none" stroke="${glans}" stroke-width="3.500" stroke-linecap="round"/>`, { speil: s < 0 });
  return P("M-12 -8L-24 24L-14 19L-6 26L4 -6Z", farge) + P("M-8 -2L-16 4H-2L-4 -4ZM8 -2L4 4H20L12 -4Z", "#4a4657", 2) + (vinger ? vin(-1) + vin(1) : "") +
    P("M-14 -2C-30 -28 -26 -66 -10 -82C-6 -96 -6 -110 2 -122C10 -134 28 -132 30 -120C31 -112 22 -108 18 -102C14 -92 18 -82 22 -68C30 -42 24 -14 10 -2Z", farge) + (vinger ? "" : P("M-16 -74C-34 -52 -32 -18 -16 4C0 -10 8 -44 0 -70Z", farge) + `<path d="M-14 -64C-24 -44 -24 -24 -16 -8M-6 -62C-12 -44 -12 -30 -10 -16" fill="none" stroke="${glans}" stroke-width="3" stroke-linecap="round"/>`) +
    `<path d="M10 -78C16 -60 18 -40 14 -24" fill="none" stroke="${glans}" stroke-width="4" stroke-linecap="round"/>` + P("M14 -112C22 -108 28 -110 30 -116L26 -106L18 -103C14 -104 12 -108 14 -112Z", kinn, 0) + E(12, -16, 6, 8, "#fff6e5", 0) +
    (nebb === "lukket" ? P("M29 -124L58 -121C64 -120 64 -114 60 -111L57 -116L29 -114Z", "#d9c07a", 2.2) : P("M29 -125L58 -130C64 -128 63 -123 60 -121L29 -118ZM29 -117L54 -110L28 -111Z", "#d9c07a", 2.2)) + C(17, -121, 4.2, "#fff", 1.6) + C(18, -121, 2, S, 0);
};
/* ---------- Radioen ---------- */
// Senderen: 420 bred, 220 høy, øvre venstre hjørne i (0, 0). viser: 0–1, tall: tegn numre på delene
const sender = ({ viser = .7, lys = true, tall = false } = {}) => {
  const knott = (x, y, r = 17, v = 0) => C(x, y, r, "#3a3f4e") + `<path d="M${x} ${y}L${rd(x + r * .75 * Math.cos(v))} ${rd(y + r * .75 * Math.sin(v))}" stroke="#fff6e5" stroke-width="3.5" stroke-linecap="round"/>`, a = Math.PI * (1.18 + viser * .64);
  const nr = (x, y, n) => C(x, y, 15, GUL, 2.2) + TX(x, y + 8, n, { s: 22 });
  return R(0, 0, 420, 220, "#8fa38f", 14, 3) + R(12, 12, 396, 196, "#a9bca6", 9, 2) + R(34, 30, 150, 92, "#fff6e0", 8) + `<path d="M50 100A62 62 0 0 1 168 100" fill="none" stroke="${S}" stroke-width="2.5"/>` + [...Array(9)].map((_, i) => { const v = Math.PI * (1.18 + i * .08); return `<path d="M${rd(109 + 62 * Math.cos(v))} ${rd(112 + 62 * Math.sin(v))}L${rd(109 + 53 * Math.cos(v))} ${rd(112 + 53 * Math.sin(v))}" stroke="${i > 5 ? RODT : S}" stroke-width="3"/>`; }).join("") + `<path d="M109 112L${rd(109 + 54 * Math.cos(a))} ${rd(112 + 54 * Math.sin(a))}" stroke="${RODT}" stroke-width="4" stroke-linecap="round"/>` + C(109, 112, 5, S, 0) +
    R(222, 30, 164, 92, "#5b6a5c", 8) + [...Array(6)].map((_, i) => `<path d="M236 ${45 + i * 12.4}H372" stroke="#232a24" stroke-width="5" stroke-linecap="round"/>`).join("") + knott(62, 166, 21, -.9) + knott(122, 166, 21, -2) + C(182, 166, 11, lys ? "#ff5a3c" : "#6b3a34") + (lys ? `<circle cx="182" cy="166" r="18" fill="#ff5a3c" opacity=".25"/>` : "") + R(222, 146, 46, 42, "#3a3f4e", 6) + R(230, lys ? 150 : 168, 30, 16, "#fff6e5", 4) + C(312, 167, 13, "#3a3f4e") + C(312, 167, 5, "#d9c07a") + R(338, 152, 50, 30, "#fff6e0", 4, 2) + TX(363, 175, "S-40", { s: 18 }) +
    (tall ? nr(34, 30, 1) + nr(42, 142, 2) + nr(144, 142, 3) + nr(200, 146, 4) + nr(270, 144, 5) + nr(312, 143, 6) + nr(386, 32, 7) : "");
};
const mik = (f = "#3a3f4e") => R(-20, -8, 40, 8, "#5b5166", 4) + P("M0 -8V-46", "none", 6) + R(-15, -100, 30, 56, f, 15) + [-88, -78, -68, -58].map(y => `<path d="M-9 ${y}H9" stroke="#c9d2dc" stroke-width="3" stroke-linecap="round"/>`).join("") + P("M-24 -72C-24 -34 24 -34 24 -72", "none", 3.5);
const bolger = (x, y, { n = 3, s = 1, f = RODT, side = 1 } = {}) => [...Array(n)].map((_, i) => { const r = (22 + i * 20) * s; return `<path d="M${rd(x + side * r * .72)} ${rd(y - r * .7)}A${r} ${r} 0 0 ${side > 0 ? 1 : 0} ${rd(x + side * r * .72)} ${rd(y + r * .7)}" fill="none" stroke="${f}" stroke-width="${5 * s}" stroke-linecap="round"/>`; }).join("");
// Masta: foten i (0, 0)
const mast = (h = 220, topp = "") => P(`M-16 0L-3 ${-h}M16 0L3 ${-h}`, "none", 4) + [...Array(Math.floor(h / 36))].map((_, i) => { const a = i * 36, b = a + 36, w = y => 16 - 13 * y / h; return P(`M${rd(-w(a))} ${-a}L${rd(w(b))} ${-b}M${rd(w(a))} ${-a}L${rd(-w(b))} ${-b}`, "none", 2); }).join("") + P(`M-30 ${-h + 10}H30M-20 ${-h + 26}H20`, "none", 4) + G(0, -h - 2, 1, topp);
// Vaktrommet utenfra: 300 bredt, bunnen midt i (0, 0)
const vakthus = ({ skilt = "VAKTROM", rampe = false, lys = false, topp = "", hoy = 96 } = {}) => G(78, -196, 1, mast(hoy, topp)) + R(-150, -140, 300, 140, "#b5452f", 3) + [...Array(5)].map((_, i) => `<path d="M-148 ${-116 + i * 24}H148" stroke="#8c2f1f" stroke-width="2"/>`).join("") + P("M-166 -140L-140 -198H140L166 -140Z", "#4a4a5a") + R(-50, -122, 184, 62, lys ? "#ffe9a8" : "#bfe0ef", 4) + P("M12 -122V-60M74 -122V-60", "none", 3) + R(-134, -112, 62, 112, "#7a8f9a", 3) + P("M-128 -20C-118 -30 -122 -44 -128 -52M-84 -14C-94 -20 -92 -34 -84 -40", "none", 3, 'style="stroke:#b8683a"') + C(-84, -56, 4, S, 0) + R(-62, -186, 128, 34, "#fff6e0", 4) + TX(2, -161, skilt, { s: skilt.length > 9 ? 16 : 22 }) + (rampe ? P("M-230 0L-134 -16H-72V0Z", "#d9a066") + P("M-206 -4L-206 0M-176 -9V0M-146 -14V0", "none", 2) : "");
// Havna: himmel, sjø og kai. Kaia ligger på y = h - 70
const havn = (h, inni, { natt = false, b = 1000, skodde = false } = {}) => R(-5, -5, b + 10, h + 10, natt ? "#27335c" : skodde ? "#dbe3e6" : "#cfe9f6", 0, 0) + (natt ? [...Array(16)].map((_, i) => C((i * 173) % b, 14 + (i * 67) % (h * .4), 2, "#fff6c9", 0)).join("") : skodde ? "" : G(b * .12, h * .2, .9, sky()) + G(b * .86, h * .13, .7, sky())) + R(-5, h * .5, b + 10, h, natt ? "#1f4a63" : skodde ? "#a9c3cd" : SJO, 0, 0) + [...Array(7)].map((_, i) => `<path d="M${(i * 157) % b} ${rd(h * .56 + (i * 29) % (h * .2))}q14 -9 28 0t28 0" fill="none" stroke="#fff" opacity=".55" stroke-width="3" stroke-linecap="round"/>`).join("") + R(-5, h - 74, b + 10, 90, natt ? "#5b4a42" : "#b98d5f", 0, 3) + [...Array(Math.ceil(b / 92))].map((_, i) => `<path d="M${40 + i * 92} ${h - 72}V${h}" stroke="${natt ? "#3d312c" : "#94693f"}" stroke-width="2.5"/>`).join("") + inni;
// Vaktrommet innenfra: vegg, vindu mot sjøen, benk med sender. h er høyden, gulvet starter 120 over bunnen
const inne = (h, inni, { natt = false, kart = true, benk = true, viser = .7 } = {}) => R(-5, -5, 1010, h, natt ? "#5b5470" : "#ecd9b4", 0, 0) + [...Array(12)].map((_, i) => `<path d="M${i * 90} 0V${h - 118}" stroke="${natt ? "#4b4560" : "#d9c193"}" stroke-width="2.5"/>`).join("") + R(-5, h - 120, 1010, 130, natt ? "#4a3b38" : "#a9774a", 0, 3) + R(330, 26, 420, h - 270, natt ? "#27335c" : "#cfe9f6", 5) + klipp(`<rect x="332" y="28" width="416" height="${h - 274}"/>`, R(330, 26 + (h - 270) * .62, 420, 200, natt ? "#1f4a63" : SJO, 0, 0) + (natt ? C(680, 62, 20, "#fff6c9", 0) : G(420, 70, .6, sky()))) + R(330, 26, 420, h - 270, "none", 5, 5) + P(`M470 28V${h - 246}M610 28V${h - 246}`, "none", 4) + (kart ? R(60, 40, 200, 150, "#eaf4e6", 4) + P("M80 160C100 110 130 120 150 90C170 70 200 90 240 60V180H80Z", "#cfe3c0", 2) + [[110, 130], [160, 100], [210, 90]].map(q => C(...q, 6, RODT, 2)).join("") : "") + (benk ? R(560, h - 210, 400, 20, "#8a5c38", 3) + R(580, h - 190, 18, 110, "#8a5c38", 0) + R(922, h - 190, 18, 110, "#8a5c38", 0) + G(700, h - 210 - 121, .55, sender({ viser })) + G(646, h - 210, .74, mik()) : "") + inni;
const HAVN = (h, inni, alt, o) => fig(1000, h, havn(h, inni, o), alt), INNE = (h, inni, alt, o) => fig(1000, h, inne(h, inni, o), alt);
const lampe4 = (paa = true) => R(-70, -26, 140, 52, paa ? "#d8432a" : "#7a5a55", 8) + TX(0, 10, "PÅ LUFTA", { s: 24, f: paa ? "#fff" : "#c9b3ae" }) + (paa ? `<rect x="-80" y="-36" width="160" height="72" rx="14" fill="#ff5a3c" opacity=".18"/>` : "");
/* ---------- Papir ---------- */
// Bredden på en tekst i Andika, omtrent
const tb = (t, s) => [...t].reduce((a, c) => a + (/[mwæMWÆ]/.test(c) ? .88 : /[iljtfr.,!:;'’ –]/.test(c) ? .38 : /[A-ZØÅ]/.test(c) ? .68 : .585) * s, 0);
// Deler en tekst i linjer som får plass i b
const brekk = (t, b, s) => String(t).split("\n").flatMap(a => { const u = [""]; a.split(" ").forEach(o => { const n = u[u.length - 1], k = n ? n + " " + o : o; if (tb(k, s) > b && n) u.push(o); else u[u.length - 1] = k; }); return u; });
const skrift = (tekst, { b = 1000, blekk = BLA, s = 38, lh = 60, farge = "#fffdf2", vekk = [] } = {}) => { const l = brekk(tekst, b - 130, s * .96), h = 70 + l.length * lh; return fig(b, h, R(5, 5, b - 10, h - 10, farge, 8, 3) + l.map((_, i) => `<path d="M40 ${80 + i * lh}H${b - 40}" stroke="#c9d8e6" stroke-width="2"/>`).join("") + l.map((t, i) => TX(66, 70 + i * lh, t, { s, a: "start", f: blekk, v: 400, u: 'font-style="italic"' })).join(""), "Skrevet for hånd: " + tekst.replace(/\n/g, " ")); };
// Et skjema å skrive i: [[ledetekst, linjer, farge?], …]
const LYS = ["#eef6ff", "#fff3cf", "#e7f3d9", "#ffe9e2", "#f0eafa", "#e3f4f1"];
const skjema = (rader, { bl = 300, lh = 58, s = 30 } = {}) => { let y = 4; const ut = rader.map(([t, n = 1, f], i) => { const l = brekk(t, bl - 36, s), h = Math.max(n * lh + 22, l.length * s * 1.22 + 26), u = R(4, y, 992, h, "#fff", 14, 2.4) + `<path d="M18 ${y}H${bl}V${y + h}H18A14 14 0 0 1 4 ${y + h - 14}V${y + 14}A14 14 0 0 1 18 ${y}Z" fill="${f || LYS[i % 6]}" ${st(2.4)}/>` + l.map((x, j) => TX(22, y + h / 2 - (l.length - 1) * s * .61 + j * s * 1.22 + s * .35, x, { s, a: "start" })).join("") + [...Array(n)].map((_, j) => lin(bl + 22, y + (j + 1) * lh + (h - n * lh) / 2 - 12, 992 - bl - 44)).join(""); y += h + 8; return u; }).join(""); return fig(1000, y, ut, "Skjema å skrive i: " + rader.map(r => r[0]).join(", ")); };
// Ordkort på rad: [ord eller [ord, farge]]
const kortrad = (l, { s = 40, h = 82, kol } = {}) => { const k = kol || l.length, b = 1000 / k, r = Math.ceil(l.length / k); return fig(1000, r * h + 8, l.map((o, i) => { const [t, f] = Array.isArray(o) ? o : [o]; return R(8 + (i % k) * b, 8 + Math.floor(i / k) * h, b - 16, h - 12, f || "#fff8e2", 14, 2.2) + TX(b * (i % k + .5), Math.floor(i / k) * h + h * .5 + s * .34, t, { s: Math.min(s, s * (b - 34) / Math.max(1, tb(t, s))) }); }).join(""), "Ord: " + l.map(o => Array.isArray(o) ? o[0] : o).join(", ")); };
// Kasser med overskrift: tomme linjer (n) eller ferdige ord (fyll)
const kasser = (hoder, { n = 3, h = 62, fyll, s = 34 } = {}) => { const b = 1000 / hoder.length, H = 76 + n * h; return fig(1000, H + 8, hoder.map((t, i) => R(6 + i * b, 6, b - 12, H - 6, LYS[i % 6], 14, 2.4) + TX(b * (i + .5), 50, t, { s: Math.min(s, s * (b - 40) / tb(t, s)), f: MORK }) + (fyll ? fyll[i].map((o, j) => TX(b * (i + .5), 58 + (j + .72) * h, o, { s: Math.min(s - 2, (s - 2) * (b - 36) / tb(o, s - 2)), v: 400 })).join("") : [...Array(n)].map((_, j) => lin(26 + i * b, 62 + (j + 1) * h - 8, b - 52)).join(""))).join(""), (fyll ? "Kasser: " : "Kasser å skrive i: ") + hoder.map((t, i) => t + (fyll ? " (" + fyll[i].join(", ") + ")" : "")).join("; ")); };
// En setning med ordene i fargede felt: [[tekst, farge, forklaring under], …]
const setn = (deler, { s = 40 } = {}) => { let br = deler.map(([t, , u]) => Math.max(tb(t, s) + 34, u ? tb(u, 24) + 14 : 0)), sum = br.reduce((a, c) => a + c, 0) + 12 * (deler.length - 1), k = Math.min(1, 980 / sum), x = (1000 - sum * k) / 2; const harU = deler.some(d => d[2]), h = 74 * k + (harU ? 40 : 6); return fig(1000, h, deler.map(([t, f, u], i) => { const b = br[i] * k, ut = R(x, 4, b, 66 * k, f || "#fff", 12, f ? 2.4 : 1.4) + TX(x + b / 2, 4 + 45 * k, t, { s: s * k }) + (u ? TX(x + b / 2, 66 * k + 34, u, { s: 24 * Math.min(1, k * 1.1), v: 400, f: MORK }) : ""); x += b + 12 * k; return ut; }).join(""), "Setning: " + deler.map(d => d[0]).join(" ")); };
const GF = "#d6ecff", RF = "#ffd9cf", YF = "#fff0b8", LF4 = "#e6dcfa", NF = "#d8f0d8";   // farger på felt: blå hvem, rød verb, gul hvor/når, lilla, grønn
// En annonse: tittel, linjer, bilde, liten skrift
const annonse = ({ tittel, linjer = [], bilde = "", liten = "", pris = "", bunn = "#ffe08a", h = 420 }) => fig(1000, h, R(6, 6, 988, h - 12, bunn, 18, 4) + `<path d="M20 20H980V${h - 20}H20Z" fill="none" stroke="${RODT}" stroke-width="5" stroke-dasharray="18 10"/>` + TX(40, 92, tittel, { s: Math.min(64, 64 * 920 / tb(tittel, 64)), a: "start", f: RODT }) + linjer.map((t, i) => TX(44, 150 + i * 52, t, { s: 36, a: "start" })).join("") + G(820, h - 70, 1.25, bilde) + (pris ? G(650, h - 170, 1, C(0, 0, 66, RODT) + TX(0, 12, pris, { s: 38, f: "#fff" }), { snu: -8 }) : "") + (liten ? TX(44, h - 34, liten, { s: 17, a: "start", v: 400 }) : ""), "Annonse: " + [tittel, ...linjer, pris, liten].join(". "));
// Lytterkartet: havna, øyene og nåler for lytterne. nr: hvor mange nåler som er satt i
const NAALER = [[292, 200, "Edvard"], [196, 224, "Samira"], [180, 170, "Petter"], [806, 112, "Ravdna", -112, 8], [424, 274, "Marek"], [640, 268, "Gudrun"], [322, 276, "Elin"], [718, 206, "Máret"]];
const lytterkart = (nr, { ukjent = false, h = 330 } = {}) => fig(1000, h, R(4, 4, 992, h - 8, "#cfe6f0", 16, 3) + klipp(`<rect x="6" y="6" width="988" height="${h - 12}" rx="14"/>`, P(`M-10 -10H150C190 60 250 70 270 120C290 160 380 170 400 220C420 262 480 280 500 ${h + 10}H-10Z`, "#dfeccb") + P(`M560 ${h + 10}C580 250 640 220 690 240C720 190 760 180 780 220C800 250 780 ${h - 20} 800 ${h + 10}Z`, "#dfeccb") + G(0, 26, 1, P("M750 90C760 62 830 50 866 80C886 110 840 134 806 126C770 124 744 112 750 90Z", "#dfeccb")) + [[480, 120], [600, 150], [560, 230], [880, 210], [430, 60]].map(([x, y]) => `<path d="M${x} ${y}q12 -8 24 0t24 0" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>`).join("")) + G(372, 212, .3, mast(120)) + bolger(372, 176, { s: .6 }) + TX(60, 300, "Havna", { s: 26, f: MORK }) + TX(874, 164, "Skarvøya", { s: 22, f: MORK, a: "start" }) + TX(812, 280, "Storøya", { s: 24, f: MORK, a: "start" }) + NAALER.slice(0, nr).map(([x, y, n, dx = 0, dy = -16]) => C(x, y, 9, RODT, 2.4) + TX(x + dx, y + dy, n, { s: 24 })).join("") + (ukjent ? C(560, 60, 9, "#fff", 2.4) + TX(560, 44, "?", { s: 28 }) : "") + R(772, 14, 212, 48, "#fff6e0", 10, 2.4) + TX(878, 47, `Lyttere: ${nr}`, { s: 27 }), `Lytterkart med ${nr} nåler: ` + NAALER.slice(0, nr).map(q => q[2]).join(", "));
// Tastaturet: farge etter finger. lys: taster som skal utheves
const TAST = [["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "Å"], ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ø", "Æ"], ["Z", "X", "C", "V", "B", "N", "M", ",", ".", "-"]];
const FING = { l: ["QAZ", "#ffd9cf"], r: ["WSX", "#fff0b8"], g: ["EDC", "#d8f0d8"], p: ["RFVTGB", "#d6ecff"], P: ["YHNUJM", "#d6ecff"], G: ["IK,", "#d8f0d8"], R: ["OL.", "#fff0b8"], L: ["PØ-ÅÆ", "#ffd9cf"] };
const tastatur = ({ farger = true } = {}) => { const t = (x, y, b, c, f, prikk) => R(x, y, b, 72, f, 10, 2.4) + TX(x + b / 2, y + 47, c, { s: c.length > 1 ? 22 : 32 }) + (prikk ? `<path d="M${x + b / 2 - 11} ${y + 60}h22" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` : ""); const fa = c => farger ? (Object.values(FING).find(q => q[0].includes(c)) || [0, "#fff"])[1] : "#fff"; return fig(1000, 336, R(4, 4, 992, 328, "#e4e8ee", 18, 3) + TAST.map((r, i) => r.map((c, j) => t(72 + i * 22 + j * 78 + (i === 2 ? 20 : 0), 18 + i * 79, 72, c, fa(c), c === "F" || c === "J")).join("")).join("") + t(14, 176, 114, "Shift", "#fff") + t(916, 176, 72, "?+", "#fff").replace("?+", "slett") + R(290, 256, 420, 64, farger ? "#e6dcfa" : "#fff", 10, 2.4) + TX(500, 296, "mellomrom", { s: 24 }), "Tastatur med norske bokstaver. Tastene er farget etter hvilken finger som tar dem."); };
// Egne oppgaver
const O = (grad, sp, svar, { linjer, ...x } = {}) => ({ grad, sp: sp + (linjer > 3 ? "\n\n*Skriv i skriveboka.*" : ""), svar, ...(linjer && linjer < 4 ? { linjer } : {}), ...x });   // mer enn tre linjer: eleven skriver i skriveboka
const V = { S, LF, st, P, C, E, R, G, lem, TX, EM, fig, klipp, FOLK, person, hode, selhode, selma, selvann, maake, katt, sau, fisk, sild, sol, sky, gran, hus, baat, boble, sekk, boka, ark, lin, bg, BLA, RODT, GRONT, GUL, LILLA, BRUN, PAPIR, SJO, MORK, N4, f4, hy4, portrett, port, skarv, sender, mik, bolger, mast, vakthus, havn, inne, HAVN, INNE, lampe4, tb, brekk, skrift, LYS, skjema, kortrad, kasser, setn, GF, RF, YF, LF4, NF, annonse, lytterkart, tastatur, O };
/* ---------- Boka ---------- */
const forside4 = () => fig(1000, 1040, klipp('<rect width="1000" height="1040" rx="26"/>', havn(1040, "", { natt: false }) + R(-5, -5, 1010, 520, "#ffd9a0", 0, 0) + `<path d="M-5 300C200 240 420 330 640 270S900 250 1005 290V525H-5Z" fill="#ffc27a"/>` + C(190, 470, 92, "#ff8a4c", 0) + R(-5, 516, 1010, 460, "#3f86ad", 0, 0) + [...Array(9)].map((_, i) => `<path d="M${(i * 217) % 960} ${560 + (i * 53) % 230}q16 -10 32 0t32 0" fill="none" stroke="#fff" opacity=".6" stroke-width="4" stroke-linecap="round"/>`).join("") + R(-5, 836, 1010, 220, "#a97c50", 0, 3) + [...Array(12)].map((_, i) => `<path d="M${30 + i * 90} 838V1040" stroke="#83592f" stroke-width="3"/>`).join("") + G(640, 850, 1.72, vakthus({ skilt: "RADIO SKARV", lys: true, rampe: true, topp: G(0, 0, 1.05, skarv()) })) + bolger(870, 252, { s: 1.5, f: "#fff" }) + bolger(676, 252, { s: 1.5, f: "#fff", side: -1 }) + G(96, 980, 1.36, f4("leo", { munn: "ler", h: [46, -128] })) + G(236, 990, 1.36, f4("omar", { munn: "ler" })) + G(376, 984, 1.36, f4("mira", { v: [-40, -90] })) + G(520, 990, 1.36, f4("una", { munn: "ler", h: [44, -140] })) + G(790, 996, 1.3, selma({ lue: "#d8432a" }))), "Barna og Selma foran vaktrommet. På masta sitter en skarv med vingene ute.");
bok("norsk-4", {
  navn: "Norsk 4", under: "Her er Radio Skarv", fag: ["lesing", "skriving"], trinn: 4, sett: ["norsk-4"], tegn: ["folk"],
  om: "På havna står et gammelt vaktrom med rust på døra. Inne står en radiosender med en rød lampe som ikke har lyst på ti år. Leo, Mira, Omar, Una og Selma får låne rommet på ett vilkår: **De må ha ti lyttere til sankthans.**\n\nNå trenger Radio Skarv nyheter, intervjuer, leserbrev, dikt, hørespill og en fortelling som får folk til å sitte helt stille. Noe av det skriver barna. Resten er det du som skriver.\n\nNår du er ferdig med boka, kan du lese det som står mellom linjene, finne ut om en kilde er til å stole på, skrive tekster fra idé til ferdig, bøye ordene riktig, skrive litt nynorsk og snakke så folk hører etter.",
  bruk: "Nå kan du lese det meste av boka selv.\n\n**De gule rutene** er lesetekster. Der finner du fortellinger, nyheter, dikt, brev og mye annet. De lengste kan du dele på med noen: ett avsnitt hver.\n\n**Fortellingen om Radio Skarv** går gjennom hele boka, så kapitlene bør leses i rekkefølge. Følg godt med. Det skjer ting på havna som ingen forklarer med en gang.\n\n**Skrivebok:** Lange tekster skriver du i en egen bok eller på en datamaskin. I denne boka er det plass til planer, stikkord og korte svar.\n\n**Oppgavene** har fem nivåer, fra Start til Ekspert. Du trenger ikke å gjøre alle. Velg noen som er lette og noen du må tenke lenge på.\n\n**Send inn:** Mange steder ber Radio Skarv om tekster fra lytterne. Skriv dem, og ta vare på dem. Du får bruk for dem i siste kapittel.\n\nFlere oppgaver finnes på skuff.no/skolen.",
  ord: {
    adverb: "Et ord som sier når, hvor ofte eller hvordan noe skjer: aldri, snart, ofte.", anførselstegn: "Tegnene « og ». De står rundt det noen sier.", argument: "En grunn til at du mener det du mener.", besjeling: "Når noe som ikke lever, gjør noe bare levende kan: Vinden sukker.",
    bruksanvisning: "En tekst som forklarer hvordan noe virker, og hvordan du bruker det.", byline: "Navnet på den som har skrevet en avissak.", brødtekst: "Hoveddelen av en avissak, etter ingressen.", døv: "En som ikke hører, eller som hører svært lite. Mange døve snakker tegnspråk.", 
    fabel: "En kort fortelling, ofte om dyr, der vi lærer noe til slutt.", fakta: "Noe som kan sjekkes, og som er sant.", fagtekst: "En tekst som lærer deg noe om virkeligheten.", forstavelse: "En bit vi setter foran et ord: u- i uvenn.", endelse: "En bit vi setter bak et ord: -lig i vennlig.",
    grunnform: "Formen du slår opp i ordboka: bok, gå, stor.", hovedtanke: "Det viktigste en tekst vil si.", hørespill: "Et teaterstykke for radio, laget av stemmer og lyder.", imperativ: "Formen vi bruker når vi ber noen gjøre noe: Rør! Vent!",
    infinitiv: "Grunnformen av verbet, med å foran: å skrive.", ingress: "De første setningene i en avissak. De sier det viktigste.", kilde: "Stedet eller personen du har fått vite noe fra.", kvensk: "Et språk som er i slekt med finsk. Det snakkes mest i Troms og Finnmark.",
    leserbrev: "Et innlegg der noen sier hva de mener, og hvorfor.", lånord: "Et ord vi har fått fra et annet språk.", "mellom linjene": "Det en tekst får deg til å forstå uten å si det rett ut.", moral: "Det vi kan lære av en fortelling.", mening: "Noe en person synes. Andre kan mene noe annet.",
    ordtak: "En gammel setning med et råd eller en sannhet: Øvelse gjør mester.", perfektum: "Verbet med har: har skrevet.", preposisjon: "Et lite ord som ofte sier hvor noe er: på, under, bak.", presens: "Nåtid: skriver.", preteritum: "Fortid: skrev.", pronomen: "Ord vi bruker i stedet for navn: jeg, hun, dem.",
    redaktør: "Den som bestemmer hva som skal med i en avis eller et program.", replikk: "Det en person sier i en fortelling eller et teaterstykke.", respons: "Det andre sier om teksten din, så den kan bli bedre.", sagn: "En gammel fortelling som blir fortalt som om den har skjedd på et bestemt sted.", sammenligning: "Når vi sier at noe ligner på noe annet: stille som en stein.",
    samisk: "Språkene til samene, som er et urfolk. I Norge er nordsamisk det største av dem.", sceneanvisning: "Teksten i et teaterstykke som sier hva vi skal se og høre.", sjanger: "En type tekst: krim, eventyr, dikt, nyhet.", stikkord: "Korte ord som hjelper deg å huske resten.", strofe: "Noen linjer i et dikt som står sammen. Heter også vers.",
    subjekt: "Den eller det som gjør noe i setningen.", tankekart: "Et kart over tanker, med temaet i midten og greiner ut.", tegnspråk: "Et språk vi snakker med hender, ansikt og kropp.", tema: "Det en fortelling egentlig handler om, for eksempel vennskap.", utkast: "Første forsøk på en tekst. Den skal bli bedre.", urfolk: "Folk som bodde i et område før landegrensene kom, og som har sitt eget språk og sin egen kultur.", verselinje: "En linje i et dikt."
  },
  forside: forside4
}, () => [
/* ==================== 1 ==================== */
{
  navn: "Er det noen der?",
  f: HAVN(500, G(470, 430, 1.0, vakthus({ topp: skarv() })) + G(800, 462, 1, f4("leo", { munn: "ler", v: [-50, -110] })) + G(890, 464, 1, f4("mira")) + G(120, 464, 1, f4("omar")) + G(210, 462, 1, f4("una", { h: [40, -100] })), "Vaktrommet på havna. En skarv sitter på masta med vingene ute."),
  laer: ["bruke gode knep før, under og etter lesingen", "finne ut hvordan en person er, ut fra det personen gjør", "bygge setninger der verbet står på rett plass", "skrive replikker med tankestrek", "bruke tastaturet, og vite når blyanten er best", "stille spørsmål som får folk til å fortelle mer"],
  inn: [
    { les: "Døra med rust på", tekst: `Døra på det gamle vaktrommet hadde ikke vært åpnet på ti år. Det vil si: Selma hadde åpnet den på tirsdag.

«Du sa at den var låst», sa Leo.

«Den var låst», sa Selma. «Så låste jeg den opp. Nøkkelen henger under skiltet der det står *Nøkkel*.»

Inne luktet det støv, tau og veldig gammel kaffe. På veggen hang et kart over havna og øyene. Foran vinduet sto en lang benk, og midt på benken sto en grågrønn kasse med knotter, en viser og en liten lampe.

Mira tørket støv av brillene. Så tørket hun støv av kassa.

«Det er en radiosender», sa hun. «Det vi sier her, kan høres et annet sted.»

«Hvor da?» spurte Omar.

«Overalt!» sa Leo.

«På Storøya», sa Mira. «Kanskje.»

Una telte knottene. Omar rullet bort til mikrofonen og lente seg fram. Så ble han sittende. Det er rart å skulle snakke når du ikke vet om noen hører.

Da knirket det i døra. Der sto havnesjefen. I hånda hadde hun en kaffekopp, og over skulderen hang et tau så tykt som en arm.

«Hva gjør dere her?» sa hun.

«Radio», sa Selma.

«Dette rommet skal bli taulager.»

Leo begynte å snakke. Han snakket fort og lenge. Han sa at de skulle lage nyheter og musikk og intervjuer, og at tau egentlig trives best ute.

Havnesjefen hørte ikke etter. Hun så på senderen. Hun strøk med én finger langs kanten, slik man stryker en gammel hund.

«Sankthans», sa hun til slutt. «Har dere ti lyttere til sankthans, kan dere bli. Hvis ikke, trenger jeg plassen til tau.»

«Ti er lett», sa Leo.

«Ti er mange», sa havnesjefen, «når ingen vet at dere finnes.»` },
    "Fra nå av skal det være sending klokka fem hver fredag. Barna trenger noe å si, og de må si det slik at folk vil høre mer. Det er her du kommer inn. Radio Skarv trenger tekster fra lytterne sine, også fra dem de ikke vet om ennå."
  ],
  del: [
    { navn: "Før, under og etter", ferd: ["l4-strategi"], antall: [1, 0, 1, 1, 0], inn: [
      "Mira er redaktør i Radio Skarv. En **redaktør** bestemmer hva som skal være med. Derfor leser hun mye, og hun har en blyant bak øret når hun gjør det.\n\n«Hvorfor det?» spør Leo. «Du skal jo lese, ikke skrive.»\n\n«Jeg gjør noe *før* jeg leser, noe *mens* jeg leser og noe *etterpå*», sier Mira. «Hvis ikke renner teksten rett gjennom meg.»\n\nSlike knep kalles **lesestrategier**. Du bruker dem ikke fordi teksten er vanskelig. Du bruker dem fordi du vil ha noe igjen for å ha lest den.",
      { tab: [["Før", "Under", "Etter"], ["Les overskriften, og se på bildene.", "Stopp av og til. Hva har skjedd til nå?", "Fortell teksten med tre setninger."], ["Hva vet du om dette fra før?", "Se det for deg som en film.", "Var det slik du trodde?"], ["Hvorfor skal du lese?", "Skriv et spørsmålstegn der noe er uklart.", "Gå tilbake til spørsmålstegnene."]], t: "Mira velger ett eller to knep fra hver kolonne. Ingen bruker alle på en gang." },
      "Det tredje spørsmålet i den første kolonnen er viktigere enn det ser ut. Leser du ei bruksanvisning, leter du etter ett svar og kan hoppe over resten. Leser du en fortelling, hopper du ikke over noe. **Hvorfor du leser, bestemmer hvordan du leser.**",
      { les: "Slik kommer stemmen fram", av: "Fagtekst", f: fig(1000, 236, G(90, 196, 1.3, mik()) + bolger(122, 116, { s: .8 }) + G(230, 76, .52, sender()) + P("M452 140H520V200", "none", 4) + G(560, 214, 1, mast(190)) + bolger(590, 48, { s: 1.15 }) + bolger(690, 74, { s: .9, f: "#e58a3a" }) + R(806, 96, 160, 104, "#d8432a", 14) + C(852, 150, 32, "#fff6e0") + C(852, 150, 13, "#5b5166") + R(898, 118, 52, 26, "#fff6e0", 4) + C(912, 170, 9, "#fff6e0") + C(938, 170, 9, "#fff6e0") + P("M940 96L968 30", "none", 4) + [["lyd", 90], ["strøm", 340], ["radiobølger", 700], ["lyd", 886]].map(([t, x], i) => TX(x, 230, `${i + 1} ${t}`, { s: 25, f: MORK })).join(""), "Fra mikrofon til sender til mast til radio"), tekst: `Når du snakker, begynner lufta foran munnen din å skjelve. Vi kan ikke se det, men en mikrofon merker det. Inni mikrofonen er det en tynn hinne som skjelver i takt med lufta. Skjelvingen blir gjort om til svak strøm.

Strømmen går gjennom en ledning til **senderen**. Den gjør signalet mye sterkere og sender det videre opp i **antenna**.

Fra antenna går det ut **radiobølger** til alle kanter. De er usynlige, og de er utrolig raske. På ett sekund rekker en radiobølge mer enn sju ganger rundt jorda.

Hjemme hos lytteren står en radio. Antenna på den fanger opp bølgene. Så skjer alt baklengs: Bølgene blir til strøm, strømmen får høyttaleren til å skjelve, og høyttaleren får lufta til å skjelve. Da hører lytteren stemmen din.

En stor sender kan nå mange mil av gårde. En liten sender når kanskje bare over sundet. Fjell, avstand og støy fra andre maskiner gjør lyden dårligere.` },
      { eks: "Hvordan leste Mira teksten om radio?", los: ["**Før:** Hun leste overskriften og så på tegningen. *Fire bilder på rad med piler og bølger. Det er nok en rekkefølge.* Hun tenkte på hva hun visste fra før: at radioer har antenne.", "**Under:** Hun stoppet etter hvert avsnitt og sa det viktigste inni seg. Første avsnitt: *Mikrofonen gjør lyd om til strøm.* Ved ordet «hinne» satte hun et spørsmålstegn.", "**Etter:** Hun fortalte teksten med tre setninger: *Lyd blir strøm. Strøm blir bølger. Bølger blir lyd igjen.* Så slo hun opp «hinne»: et tynt lag, omtrent som skinnet på en tromme."] },
      { regel: "**Før:** Se på overskrift og bilder. Hva vet du fra før? Hvorfor leser du?\n\n**Under:** Stopp, spør og se det for deg.\n\n**Etter:** Fortell det viktigste med egne ord." },
      { feil: "«Når jeg er kommet til siste punktum, er jeg ferdig med å lese.»", rett: "Når du kan **fortelle hva du leste**, er du ferdig. Øynene kan godt gå over alle ordene mens tankene er i svømmehallen. Prøv å gjenfortelle etter hvert avsnitt, så merker du det med en gang." },
      { tenk: "Leo skal finne ut hvor langt en liten sender når. Må han lese hele teksten «Slik kommer stemmen fram» fra begynnelsen?", svar: "Nei. Han leter etter ett svar. Da kan han skumme teksten og stoppe der det står noe om «sender» og «når». Svaret står i siste avsnitt." }
    ], oppg: [
      O(1, "Er dette noe du gjør **før**, **under** eller **etter** lesingen?\n\na) Du leser overskriften og gjetter hva teksten handler om.\n\nb) Du forteller mamma hva teksten handlet om.\n\nc) Du stopper og lager et bilde i hodet.", "a) før, b) etter, c) under"),
      O(2, "Les «Slik kommer stemmen fram» en gang til. Skriv det viktigste i hvert avsnitt med høyst seks ord.", "For eksempel: 1: Mikrofonen gjør lyd til strøm. 2: Senderen gjør signalet sterkere. 3: Antenna sender ut raske radiobølger. 4: Radioen gjør bølger til lyd. 5: Avstand og fjell gjør lyden dårligere.", { linjer: 5 }),
      O(3, "Se på overskriften «Det store potetranet». Du har ikke lest teksten ennå. Skriv to spørsmål du vil ha svar på når du leser.", "For eksempel: Hvem stjal potetene? Hvorfor ville noen ha så mange poteter?", { linjer: 2 }),
      O(5, "Finn en fagtekst på minst en halv side, i en bok eller på nettet. Bruk ett knep fra hver kolonne i tabellen. Skriv hvilke du valgte, og hvilket som hjalp mest. Forklar hvorfor.", "For eksempel: Før så jeg på bildene. Under satte jeg spørsmålstegn. Etter fortalte jeg teksten til broren min. Det siste hjalp mest, for da oppdaget jeg at jeg ikke hadde forstått midten.", { linjer: 5 })
    ] },
    { navn: "Den som ikke smilte", ferd: ["l4-person"], antall: [1, 1, 0, 1, 0], inn: [
      "Hvordan er havnesjefen? Leo sier at hun er sur. Mira er ikke så sikker. Les om det som skjedde dagen etter, og bestem deg selv.",
      { les: "Rampen", f: HAVN(400, G(540, 336, 1.15, vakthus({ rampe: true })) + G(200, 366, 1.05, f4("omar", { munn: "ler", v: [-44, -120], h: [44, -120] })) + G(880, 366, 1, f4("sjef", { munn: "rolig", se: 5, h: [36, -110] })), "Omar foran vaktrommet. Det ligger en rampe foran døra. Havnesjefen står litt unna."), tekst: `Det var to trinn opp til vaktrommet. For to bein er to trinn ingenting. For fire hjul er de en mur.

Den første dagen løftet Leo og Mira bak og Una foran, og Selma ropte «hiv». Omar lo, men bare med munnen.

«Det går fint», sa han.

Havnesjefen sto på kaia og kveilet tau. Hun så på trinnene. Så så hun på klokka og gikk, uten å si ha det.

Neste dag lå det en rampe foran døra. Den var laget av nye planker, og den luktet skog.

«Hvem har laget den?» spurte Una.

«Ikke jeg», sa Selma. «Jeg kan ikke snekre. Jeg har prøvd.»

Omar rullet opp. Så rullet han ned igjen. Så rullet han opp en gang til, helt uten grunn.

Inne i hjørnet sto havnesjefen med ryggen til og lette etter en skiftenøkkel.

«Fin rampe», sa Omar.

«Er det en rampe der?» sa havnesjefen. «Da får dere passe på at dere ikke snubler i den.»

Hun gikk. På støvlene hennes var det sagflis.` },
      "Det står ikke ett eneste sted at havnesjefen er snill. Likevel har du sikkert en mening om det nå. Forfatteren har **vist** deg noe i stedet for å si det.\n\nVi blir kjent med folk i bøker på samme måte som med folk ellers. Vi legger merke til fire ting:\n- **det de gjør**\n- **det de sier**, og *hvordan* de sier det\n- **det andre sier om dem**\n- **små detaljer**: klær, ting de har med seg, lukt og lyd",
      { f: fig(1000, 366, G(500, 340, 1.45, f4("sjef", { munn: "rolig" })) + [[20, 20, "Hun så på trinnene.", "gjør"], [660, 20, "«Er det en rampe der?»", "sier"], [20, 200, "«Hun er sur», sier Leo.", "andre sier"], [660, 200, "Sagflis på støvlene", "detalj"]].map(([x, y, t, u], i) => R(x, y, 320, 116, LYS[i], 16, 2.6) + TX(x + 160, y + 42, u, { s: 26, f: MORK, v: 400 }) + TX(x + 160, y + 86, t, { s: tb(t, 27) > 296 ? 27 * 296 / tb(t, 27) : 27 }) + `<path d="M${x < 400 ? x + 320 : x} ${y + 58}L${x < 400 ? 428 : 572} ${y < 100 ? 130 : 250}" stroke="${S}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>`).join(""), "Fire slags spor om havnesjefen: gjør, sier, andre sier og detalj"), t: "Fire slags spor. Ett av dem kan lure deg: det *andre* sier, er bare det de tror." },
      { eks: "Hvordan er havnesjefen? Finn et ord, og bevis det med teksten.", los: ["**Finn sporene.** Hun så på trinnene. Dagen etter lå rampen der. Hun hadde sagflis på støvlene.", "**Legg dem sammen.** Sagflis får man når man sager planker. Da er det nok hun som har laget rampen.", "**Finn ordet.** Hun så at noen trengte hjelp, og hjalp dem. Hun er *omtenksom*.", "**Men se på det hun sier også.** Hun later som om hun ikke vet noe. Kanskje hun er *sjenert*, eller vil hun ikke ha skryt. En person kan være flere ting på en gang."] },
      { feil: "«Havnesjefen er sur, for hun smiler ikke, og hun gikk uten å si ha det.»", rett: "Ett spor er ikke nok. Folk kan se sure ut når de tenker, eller når de er sjenerte. Se etter **flere spor som peker samme vei**, og stol mest på det personen *gjør*." },
      "Ordene du bruker om hvordan noen er, kalles **egenskaper**. Jo flere du kan, desto mer presis blir du. «Snill» passer på nesten alle. «Raus» passer på en som gir bort den siste kjeksen, og «sta» på en som ikke gir seg.",
      { f: kortrad([["raus", GF], ["sta", RF], ["modig", YF], ["sjenert", LF4], ["tålmodig", NF], ["omtenksom", GF], ["nysgjerrig", YF], ["ærlig", NF], ["skrytete", RF], ["forsiktig", LF4]], { kol: 5, s: 34, h: 70 }), t: "Ti egenskaper. Kan du finne en person i en bok til hver av dem?" },
      { tenk: "Omar «lo, men bare med munnen». Hva sier det om hvordan han har det?", svar: "Han synes ikke at det er morsomt på ordentlig. Han later som, kanskje fordi han ikke vil være til bry. En ekte latter ser man på øynene også." }
    ], oppg: [
      O(2, "Hvilken egenskap passer?\n\na) Una teller mynten en gang til, og en gang til, for å være helt sikker.\n\nb) Leo gir bort den siste bollen, enda han er sulten.\n\nc) Mira spør, og spør igjen, og slår opp det ingen kan svare på.", "a) nøyaktig (eller forsiktig), b) raus, c) nysgjerrig"),
      O(3, "Hvorfor tror du Omar rullet opp rampen en gang til, «helt uten grunn»? Skriv svaret, og pek på noe i teksten.", "For eksempel: Fordi han var glad. Han kunne komme inn selv, uten å bli løftet. Dagen før lo han «bare med munnen», så det var ikke fint å måtte løftes.", { linjer: 3 }),
      O(4, "Skriv fire setninger om en person som er **sjenert**. Du kan ikke bruke ordet «sjenert». Vis det med det personen gjør og sier.", "For eksempel: Noah sto ved porten med ei pakke bak ryggen. Han hadde stått der i ti minutter. Da døra gikk opp, så han ned på skoene sine. «Den er til deg», hvisket han til venstre sko.", { linjer: 5 }),
      O(5, "Leo sier: «Havnesjefen er sur.» Mira sier: «Havnesjefen er snill.» Omar sier: «Hun er redd for at noen skal se at hun er snill.» Hvem har mest rett? Bruk minst to spor fra teksten, og forklar hvorfor de andre ikke har helt rett.", "For eksempel: Omar. Hun laget rampen (sagflis på støvlene), så hun er ikke bare sur. Men hun lot som hun ikke visste om den («Er det en rampe der?»), så hun vil ikke at noen skal vite det. Mira har rett i at hun er snill, men forklarer ikke hvorfor hun skjuler det.", { linjer: 5 })
    ] },
    { navn: "Verbet på plass nummer to", ferd: ["s4-setning"], antall: [1, 1, 1, 1, 1], inn: [
      "Omar skal lese det første de sier på lufta. Leo har skrevet manuset. Et **manus** er teksten den som snakker, leser fra.\n\n> I dag vi starter Radio Skarv.\n> Klokka fem hver fredag vi sender.\n> Hunden til Berit i går kveld en hel vott.\n\nOmar leser høyt. Så leser han det en gang til, saktere. «Det høres ut som om noen har ristet setningene», sier han.",
      "### Hva en setning trenger\nEn hel setning trenger to ting: **noen eller noe**, og et **verb** som sier hva som skjer. Den eller det som gjør noe, kalles **subjektet**.",
      { f: setn([["Hunden til Berit", GF, "hvem? (subjekt)"], ["spiste", RF, "gjør hva? (verb)"], ["en vott", null, "hva?"], ["i går", YF, "når?"]]), t: "Blått felt: den som gjør noe. Rødt felt: verbet." },
      "Den siste setningen til Leo mangler verbet. *Hunden til Berit i går kveld en hel vott* … ja, hva gjorde den med votten? Strikket den? Leseren sitter igjen og venter.\n\nSlik finner du subjektet: Finn verbet først, og spør «hvem?» eller «hva?» foran det. *Hvem spiste?* Hunden til Berit.",
      "### Alt kan flytte seg, bortsett fra verbet\nDu kan begynne en setning på flere måter. Det gjør teksten bedre, for ti setninger på rad som begynner med «vi», høres ut som en symaskin. Men én ting sitter fast: **Verbet er alltid ledd nummer to.** Alt det andre må flytte seg rundt det.",
      { tab: [["Plass 1", "Plass 2: verbet", "Resten"], ["Vi", "**starter**", "Radio Skarv i dag."], ["I dag", "**starter**", "vi Radio Skarv."], ["Hver fredag klokka fem", "**sender**", "vi fra vaktrommet."], ["Nede på kaia", "**sitter**", "en stor, svart fugl."]], t: "Plass 1 kan være ett ord eller mange. Verbet står på plass 2 uansett." },
      { eks: "Rett setningen «Klokka fem hver fredag vi sender».", los: ["**Finn verbet:** sender.", "**Hva står på plass 1?** *Klokka fem hver fredag.* Alt det forteller når, og det er ett ledd.", "**Verbet må komme rett etterpå:** Klokka fem hver fredag *sender* …", "**Så kommer den som gjør det:** Klokka fem hver fredag sender **vi**."] },
      { feil: "«I morgen jeg skal intervjue bakeren.»", rett: "**I morgen skal jeg** intervjue bakeren. Når setningen begynner med noe annet enn den som gjør det, må verbet og personen bytte plass. I engelsk er det annerledes: {en:Tomorrow I will …} Kanskje du blander de to språkene uten å merke det?" },
      "### Når verbet står aller først\nSkal du **spørre** om noe som kan få ja eller nei til svar, setter du verbet på plass 1: *Hører dere oss?* Skal du spørre om noe mer, står et spørreord først, og verbet på plass 2 igjen: *Hvor **bor** du?*\n\nNår du gir en **beskjed**, står verbet også først: *Slå av radioen! Kom hit!* Her trenger du ikke noe subjekt. Alle skjønner at det er den du snakker til, som skal gjøre det.",
      { visste: "Selma leser fiskemeldinga slik: «Sild. Litt.» Det er ikke hele setninger, for det mangler verb. Men alle forstår det. I overskrifter, på skilt og i replikker kan forfattere bruke halve setninger med vilje. Knepet virker bare når leseren skjønner at det *er* med vilje.", f: port("selma", { munn: "rolig" }) },
      { regel: "En hel setning har et **subjekt** (hvem eller hva) og et **verb**.\n\nVerbet står på **plass 2**. I ja/nei-spørsmål og beskjeder står det på plass 1." }
    ], oppg: [
      O(1, "Hva mangler: den som gjør noe, eller verbet?\n\na) Den gamle radiosenderen på benken.\n\nb) Sprang ut på kaia i regnet.\n\nc) Una og bestevennen hennes på mandag.", "a) verbet, b) den som gjør noe, c) verbet"),
      O(2, "Skriv setningen på nytt. Begynn med det som står i parentes.\n\na) Vi spiser vafler etter sendinga. (Etter sendinga)\n\nb) Selma sov under benken i går. (I går)", "a) Etter sendinga spiser vi vafler. b) I går sov Selma under benken.", { linjer: 2 }),
      O(3, "Lag tre setninger av den samme: «Omar øver på stemmen sin i badekaret hver kveld.» Begynn forskjellig hver gang.", "Omar øver på stemmen sin i badekaret hver kveld. Hver kveld øver Omar på stemmen sin i badekaret. I badekaret øver Omar på stemmen sin hver kveld.", { linjer: 3 }),
      O(4, "Alle setningene begynner likt. Skriv teksten på nytt, så minst tre av dem begynner med noe annet.\n\n*Vi kom til havna klokka ti. Vi så en svart fugl på masta. Vi satte oss på kaia etterpå. Vi spiste matpakka der. Vi dro hjem da det begynte å regne.*", "For eksempel: Klokka ti kom vi til havna. På masta så vi en svart fugl. Etterpå satte vi oss på kaia. Der spiste vi matpakka. Vi dro hjem da det begynte å regne.", { linjer: 5 }),
      O(5, "Selma sier: «Sild. Litt.» Omar vil at det skal bli en hel setning med subjekt og verb. Skriv to forslag. Hvilken utgave ville du brukt på radio, den korte eller en av dine? Forklar.", "For eksempel: Fiskerne fikk litt sild i dag. Det er litt sild i fjorden. Den korte er morsommere, og folk husker den. Men den som hører den for første gang, forstår kanskje ikke hva det handler om.", { linjer: 4 })
    ] },
    { navn: "La dem snakke", ferd: ["s4-replikk"], antall: [1, 1, 0, 1, 1], inn: [
      "Fredag klokka fem. Første sending. Les den gjerne høyt sammen med noen. Dere trenger fem stemmer og en forteller.",
      { les: "Første sending", tekst: `– Klokka er fem, hvisket Una.

Mira vippet opp bryteren. Den røde lampa lyste. Omar så på mikrofonen. Mikrofonen så tilbake. Slik kjentes det i hvert fall.

Det ble stille i fire sekunder. På radio er det lenge.

– Er det noen der? sa Omar.

Ingen svarte.

– Du må si hvem vi er, hvisket Mira.

– Dette er … vi er …

Omar så ut av vinduet etter hjelp. Der, øverst på masta, satt en stor, svart fugl med vingene rett ut.

– Dette er Radio Skarv! sa Omar.

– Vi sender til alle som vil høre, sa Leo. – Og til alle som ikke finner av-knappen!

Så fortalte han om hunden til Berit, som hadde spist en vott, og Una spilte fløyte i to minutter.

– Måser på havna i dag: fire hundre, sa Una. Hun hadde telt.

– Nå kommer fiskemeldinga, sa Omar.

Selma lente seg mot mikrofonen.

– Sild, sa Selma. – Litt.

Mira slo av senderen. De så på hverandre.

– Tror dere noen hørte oss? spurte Una.

Ute på kaia hadde ismaskinen stått stille i et kvarter. Ingen av dem la merke til det. Nå satte den i gang igjen. *Brrrrr.*` },
      "Det noen sier i en tekst, kalles en **replikk**. Uten replikker ville du bare fått vite *at* de snakket. Med replikker hører du dem.\n\nI denne teksten begynner replikkene med **tankestrek** (–). Den er lengre enn bindestreken, og etter den kommer et mellomrom.",
      { f: setn([["–", YF, "strek"], ["Nå kommer fiskemeldinga", GF, "det han sier"], [",", RF, "komma"], ["sa Omar", NF, "hvem"], [".", RF, "punktum"]]), t: "Oppskriften på en replikk." },
      { regel: "1. Ny replikk, **ny linje**. Ny person, også ny linje.\n2. **Komma** mellom replikken og «sa».\n3. Slutter replikken med **?** eller **!**, skal det *ikke* være komma i tillegg.\n4. «sa», «spurte» og «hvisket» har **liten bokstav**, også etter ? og !." },
      { eks: "Skriv dette som en replikk: *er det noen der spurte omar*", los: ["**Hva sier han?** Er det noen der. Det er et spørsmål, så det skal ha spørsmålstegn.", "**Sett tankestrek og stor bokstav:** – Er det noen der?", "**Hvem sier det?** Etter spørsmålstegnet kommer *ikke* komma, og «spurte» får liten bokstav.", "**Navn har stor bokstav:** – Er det noen der? spurte Omar."] },
      { feil: "– Kom hit! Ropte Leo.", rett: "– Kom hit! **ropte** Leo. Utropstegnet hører til det Leo sier, ikke til hele setningen. Setningen er ikke ferdig før etter «Leo». Derfor får «ropte» liten bokstav." },
      "### To måter å vise det på\nI resten av denne boka bruker vi **anførselstegn** i stedet: «Er det noen der?» spurte Omar. Begge måtene er riktige. Velg én, og hold på den i hele teksten.\n\n### Mer enn «sa»\nPå radio hører vi om noen er redde eller glade. I en tekst må **verbet** gjøre den jobben. «Sa» er et godt ord, og det tåler å brukes ofte. Men av og til trenger du noe sterkere.",
      { f: kasser(["lavt", "høyt", "glad", "lei seg"], { fyll: [["hvisket", "mumlet", "pustet"], ["ropte", "brølte", "skrek"], ["lo", "jublet", "fniste"], ["sukket", "hikstet", "klaget"]] }), t: "Hvilke flere ord kan stå i hver kasse?" },
      { snakk: "Les «Første sending» med fordelte roller. Bytt roller, og les en gang til. Hvordan sier Selma «Litt»? Prøv tre måter: stolt, trist og helt uten følelser.\n\nHva skjer med teksten når dere leser den for fort? Hva skjer med *pausen* på fire sekunder?" }
    ], oppg: [
      O(1, "Hva er feil? Skriv replikken riktig: *– Jeg har mistet votten min. sa Berit.*", "– Jeg har mistet votten min, sa Berit.", { linjer: 1 }),
      O(2, "Bytt ut «sa» med et verb som passer bedre.\n\na) – Nå vant vi! sa Una.\n\nb) – Ikke vekk babyen, sa Leo.\n\nc) – Åh, det regner igjen, sa Mira.", "For eksempel: a) jublet (ropte), b) hvisket, c) sukket (klaget)"),
      O(3, "Her er en samtale der alt står på én linje. Skriv den på nytt, med tankestrek og ny linje for hver replikk.\n\n*Hva heter fuglen, spurte Una. Det er en skarv, sa Mira. Den ser ut som en sjef, sa Leo.*", "– Hva heter fuglen? spurte Una.\n– Det er en skarv, sa Mira.\n– Den ser ut som en sjef, sa Leo.", { linjer: 4 }),
      O(4, "Skriv en samtale på minst fire replikker mellom hunden som spiste votten, og katten som så det. Leseren skal skjønne at hunden har dårlig samvittighet, men den skal ikke si det rett ut.", "For eksempel:\n– Du har ull i tennene, sa katten.\n– Det er … pels, mumlet hunden.\n– Rød pels?\n– Jeg har vært mye i sola, sa hunden og så en annen vei.", { linjer: 6 }),
      O(5, "Skriv den samme samtalen fra oppgaven over (eller en ny) på to måter: først uten et eneste «sa»-verb, og så med verb etter hver replikk. Hva ble best? Når trenger leseren å få vite hvem som snakker?", "For eksempel: Uten verb går samtalen fortere, og det blir spennende. Men med mer enn to personer, eller hvis samtalen er lang, vet ikke leseren hvem som sier hva. Da må vi ha verbet med navnet av og til.", { linjer: 7 })
    ] },
    { navn: "F og J", ferd: ["s4-tastatur"], antall: [1, 0, 0, 1, 0], inn: [
      "Manuset til Omar er skrevet for hånd, og Leo har skrevet det. Det står «skuter» eller «skarver» eller kanskje «sokker». Omar vet ikke. Fra nå av vil han ha manusene på maskin.\n\nLegg hendene på bordet som om du skulle spille piano. Slik skal de ligge på tastaturet også: med hver finger over sin egen tast.",
      { f: tastatur(), t: "Hver farge er én slags finger: rødt lillefinger, gult ringfinger, grønt langfinger, blått pekefinger. Tommelen tar mellomrom." },
      "Kjenn etter på **F** og **J**. De har en liten kant. Der skal pekefingrene ligge, og kanten er der for at du skal finne dem uten å se ned. Resten av fingrene legger seg ved siden av: A, S, D, F til venstre og J, K, L, Ø til høyre.\n\nI begynnelsen går det saktere enn med to fingre. Slik er det for alle. Men etter noen uker vet fingrene veien selv, og da kan du se på skjermen og tenke på *hva* du skriver i stedet for *hvor* bokstavene er.",
      { tab: [["Du vil", "Slik gjør du"], ["ha stor bokstav", "Hold Shift nede med den ene hånda, og skriv bokstaven med den andre."], ["skrive ? eller !", "Hold Shift nede, og ta tasten med tegnet på."], ["ha luft mellom ordene", "Tommelen på mellomromstasten, én gang."], ["skrive tankestrek", "Mange skriveprogrammer lager den av to bindestreker. Hvis ikke må du sette den inn som et spesialtegn."]] },
      { eks: "Una skriver: *hei\u00a0\u00a0selma ,vi trenger fsik*. Hva må hun rette?", los: ["**Stor bokstav** først og i navn: Hei, Selma", "**To mellomrom** etter «hei». Der skal det være ett.", "**Kommaet** skal stå helt inntil ordet foran, og mellomrommet kommer *etter*: Selma, vi", "**Tastefeil:** «fsik» skal være «fisk». Bokstavene har byttet plass, fordi den ene hånda var raskere enn den andre.", "Hei, Selma, vi trenger fisk."] },
      "### Når er blyanten best?\nEn tekst mange skal lese, er lettest å rette og dele når den er skrevet på maskin. Men blyanten er ikke pensjonert:\n- Den går rett i lomma, og den går aldri tom for strøm.\n- Du kan tegne piler, bobler og bittesmå skarver midt i teksten.\n- Mange husker bedre det de har skrevet for hånd.\n- Et kort som er skrevet for hånd, sier: *Jeg brukte tid på deg.*",
      { f: skrift("Hei, Edvard! Takk for klagen. Den var fin. Hilsen Omar"), t: "Skrift som er lett å lese: like store bokstaver, luft mellom ordene, og alle ordene på linja." },
      { regel: "Pekefingrene på **F** og **J**. Blikket på skjermen, ikke på fingrene.\n\nKomma og punktum står helt inntil ordet foran. Mellomrommet kommer etterpå." },
      { feil: "«Jeg må være rask for å være god på tastatur.»", rett: "Rett finger på rett tast kommer først. Farten kommer av seg selv når fingrene kan veien. Den som skynder seg med feil fingre, øver på å gjøre feil." },
      { gjor: "Legg fingrene på tastaturet på tegningen over, og «skriv» navnet ditt uten å se. Si bokstavene høyt. Gjør det samme på et ekte tastatur etterpå.", navn: "Prøv med papirtastaturet" }
    ], oppg: [
      O(2, "Hvilken finger tar tasten? Se på fargene på tastaturet.\n\na) D\n\nb) L\n\nc) A\n\nd) mellomrom", "a) venstre langfinger, b) høyre ringfinger, c) venstre lillefinger, d) en av tomlene"),
      O(3, "Skriv denne meldingen for hånd, så pen at en fremmed kan lese den: *Sending klokka fem! Ta med fløyta, manuset og en skive med brunost.*", "Se etter: Er bokstavene like høye? Er det luft mellom ordene? Står ordene på linja?", { linjer: 3 }),
      O(3, "Her er fire tekster. Ville du skrevet dem for hånd eller på maskin? Forklar.\n\na) handleliste\n\nb) faktatekst til klasseavisa\n\nc) kort til en som er syk\n\nd) ideer til en fortelling", "For eksempel: a) for hånd, den skal bare i lomma. b) på maskin, for den skal rettes og leses av mange. c) for hånd, det er mer personlig. d) for hånd, for da kan jeg tegne og lage piler. Andre svar er også gode når du har en grunn.", { linjer: 4 }),
      O(5, "Lag en setning på minst seks ord som bare bruker bokstaver fra den midterste raden: A S D F G H J K L Ø Æ. Hvor langt kommer du? Skriv også så mange ord du klarer.", "Det er svært vanskelig å lage en hel setning. Ord som går: dal, sal, skal, glad, ask, fag, lag, sag, hals, falsk, øks, kø. Kortere setninger går bra: «Halla, skal Klas ha salg?» Her er det fem ord.", { linjer: 4 })
    ] },
    { navn: "En klage!", ferd: ["s4-spor"], km: "KM14167", antall: [1, 0, 1, 0, 0], inn: [
      "Mandag ligger det en konvolutt under døra til vaktrommet.",
      { f: skrift("Til Radio Skarv! Jeg bor rett over gata, og på fredager sover jeg middag. Klokka fem ble jeg vekket av en radio. Det var min egen radio. Dere spilte fløyte i to minutter. Det var for lenge. Så fortalte dere om en hund som spiste en vott. Det var for kort. Hva skjedde med votten? Jeg krever svar. Edvard Lie", { s: 34, lh: 54 }), t: "Klagen fra Edvard Lie." },
      "«Han er sur», sier Leo.\n\n«Han *hørte* på!» sier Una. «Han hørte på alt sammen!»\n\nDagen etter ringer Leo og Una på hos Edvard Lie. De har lånt en opptaker. Nå skal de lage Radio Skarvs første **intervju**. Leo går først.",
      { rad: [{ f: port("leo", { munn: "ler" }), t: "Leo: «Er du sur?»" }, { f: port("edvard", { munn: "sur" }), t: "Edvard: «Nei.»" }, { f: port("leo"), t: "Leo: «Liker du radio?»" }, { f: port("edvard", { munn: "rolig" }), t: "Edvard: «Ja.»" }], t: "Det første intervjuet varte i elleve sekunder." },
      "Hva gikk galt? Leo stilte **lukkede spørsmål**. De kan besvares med ja eller nei, og da er det slutt. Et **åpent spørsmål** begynner gjerne med *hva*, *hvordan*, *hvorfor* eller *fortell om*. Da må den andre fortelle.",
      { les: "Det andre forsøket", tekst: `«Hva gjorde du da radioen vekket deg?» spurte Una.

«Jeg satte meg opp», sa Edvard. «Så skulle jeg slå den av. Men da sa dere det om votten.»

«Hva tenkte du da?»

«Jeg tenkte på Bamse», sa Edvard. «Han spiste også votter.»

Leo hadde neste spørsmål klart på arket. Det var: *Hva er favorittmaten din?* Han åpnet munnen. Så så han på ansiktet til Edvard, og lukket den igjen.

«Hvem var Bamse?» spurte han.

Edvard så ut av vinduet. Så fortalte han om en stor, brun hund som kunne åpne kjøleskap. Han fortalte i tjue minutter. Kaffen ble kald.

«Når kommer dere igjen?» sa han da de gikk. «Jeg mener: Når slutter dere med dette bråket?»` },
      "Leo gjorde noe som er vanskeligere enn å stille et godt spørsmål. Han **hørte på svaret**, og byttet ut det neste spørsmålet sitt. Et slikt spørsmål kalles et **oppfølgingsspørsmål**. Det finnes to slag:\n- **Oppklarende:** Du forstod ikke helt, og vil vite hva den andre mente. *Mente du at hunden åpnet kjøleskapet selv?*\n- **Utdypende:** Du forstod, og vil vite mer. *Hvordan klarte han det?*",
      { eks: "En klassekamerat sier: «Vi flyttet hit i sommer, og jeg savner hylla mi.» Hvordan kan du følge opp?", los: ["**Hør etter det uvanlige ordet.** De fleste savner venner eller rom. Her er det *hylla*.", "**Er noe uklart?** Oppklarende: *Mener du ei hylle på rommet ditt?*", "**Hva vil du vite mer om?** Utdypende: *Hva hadde du på den hylla?*", "Det siste spørsmålet viser at du hørte etter. Et spørsmål om noe helt annet («Hva synes du om skolen?») viser det motsatte."] },
      { regel: "- Begynn med **hva**, **hvordan** eller **hvorfor**, så får du mer enn ja og nei.\n- Se på den som snakker, og la hen snakke ferdig.\n- Vent litt når det blir stille. Ofte kommer det beste da.\n- Bygg det neste spørsmålet på **svaret**, ikke på arket.", navn: "Gode samtaler" },
      { snakk: "To og to. Den ene forteller i ett minutt om en ting hen har mistet. Den andre får ikke si noe om seg selv, bare spørre. Målet er tre oppfølgingsspørsmål på rad. Bytt etterpå. Hvordan var det å bli spurt?" , f: port("una", { munn: "o" }) },
      { f: lytterkart(1), t: "Una setter den første nåla i kartet på veggen. «Han klaget», sier Leo. «Teller det?» «Man kan ikke klage på noe man ikke hører», sier Una." }
    ], oppg: [
      O(2, "Gjør spørsmålene åpne.\n\na) Var det gøy på hytta?\n\nb) Liker du hunder?\n\nc) Er det vanskelig å spille fløyte?", "For eksempel: a) Hva gjorde dere på hytta? b) Hva liker du ved hunder? c) Hva er det vanskeligste med å spille fløyte?", { linjer: 3 }),
      O(3, "Samira er baker. Hun sier: «Jeg står opp når andre legger seg.» Skriv ett oppklarende og ett utdypende spørsmål.", "For eksempel: Oppklarende: Mener du at du jobber om natta? Utdypende: Hvordan er det å gå på jobb når hele byen sover?", { linjer: 2 }),
      O(4, "Finn tre spor i teksten «Det andre forsøket» som viser at Edvard likte besøket, selv om han ikke sier det.", "For eksempel: Han fortalte i tjue minutter. Kaffen ble kald (han glemte den). Han spurte først «Når kommer dere igjen?», og rettet seg etterpå.", { linjer: 3 }),
      O(5, "Intervju en voksen om noe hen kunne da hen var på din alder, og som få kan nå. Skriv fem spørsmål først. Bytt ut minst to av dem med oppfølgingsspørsmål underveis. Skriv ned det beste svaret, ord for ord.", "Sjekk: Begynte spørsmålene med hva, hvordan eller hvorfor? Hvilke to spørsmål byttet du ut, og hva var det i svaret som fikk deg til å gjøre det?", { linjer: 7 }),
      O(5, "Leo hadde et ferdig spørsmål på arket, men stilte et annet. Hva var det han så i «ansiktet til Edvard», tror du? Skriv det forfatteren ikke sier.", "For eksempel: Han så at Edvard ble trist, for Bamse er nok død. Edvard sier «Han spiste også votter», i fortid. Da passet det ikke å spørre om favorittmat.", { linjer: 3 })
    ] }
  ],
  sam: ["**Lesestrategier:** Gjør noe før, under og etter lesingen. Hvorfor du leser, bestemmer hvordan du leser.", "**Personer** viser hvem de er gjennom det de gjør, det de sier, og små detaljer. Stol mest på det de gjør.", "**En setning** har et subjekt (hvem eller hva) og et verb. Verbet står på plass 2, og på plass 1 i ja/nei-spørsmål.", "**Replikk:** ny linje, tankestrek, komma før «sa». Ikke komma etter ?\u00a0og\u00a0!.", "**Tastatur:** pekefingrene på F og J.", "**Åpne spørsmål** begynner med hva, hvordan og hvorfor. Bygg det neste spørsmålet på svaret du fikk."],
  samf: fig(1000, 260, R(4, 4, 992, 252, "#fff3cf", 18, 0) + G(210, 250, 1, mast(200)) + bolger(236, 60, { n: 5, s: 1.5, f: RODT }) + R(620, 196, 120, 60, "#b98a5c", 6, 3) + R(634, 138, 92, 58, "#8c3b2a", 10, 3) + C(660, 168, 17, "#3a3f4e", 2.4) + R(686, 152, 30, 12, "#ffe08a", 3, 2) + R(686, 172, 30, 10, "#fff6e5", 3, 2) + P("M718 138L744 92", "none", 4) + G(830, 262, 1.12, f4("edvard", { munn: "smil", se: -5 })), "Bølgene går fra masta til radioen hjemme hos Edvard, og Edvard smiler")
},
/* ==================== 2 ==================== */
{
  navn: "Nyhetene klokka fem",
  f: HAVN(430, G(170, 380, 1.1, f4("samira", { munn: "o", v: [-60, -120], h: [60, -120], over: R(-78, -130, 156, 12, "#8a5c38", 3) + [-60, -36, -12, 12, 36, 60].map(x => E(x, -138, 15, 11, "#d99a52", 2.2)).join("") + [-48, -24, 0, 24, 48].map(x => E(x, -156, 15, 11, "#d99a52", 2.2)).join("") })) + G(420, 330, 1.1, maake({ vinge: "opp" })) + E(366, 318, 14, 10, "#d99a52", 2.2) + G(610, 372, .95, G(0, 0, 1, baat("#3f78c4", false))) + G(780, 396, 1, f4("leo", { munn: "rolig", h: [20, -112] })) + boble(700, 30, 280, 74, "Det skjer ingenting her.", { til: [-40, 120], s: 22 }) + G(920, 396, .9, selma({ munn: "rolig" })), "Leo står på kaia og ser en annen vei. Bak ham går en baker med altfor mange boller, og en måse stikker av med en av dem."),
  laer: ["lese og skrive en nyhet", "skille fakta fra meninger", "finne ut om en kilde er til å stole på", "bøye uregelrette verb i fortid", "rette dine egne tekster"],
  inn: [
    "«Det skjer jo ingenting her», sier Leo.\n\nDet er torsdag, og Radio Skarv har ingen nyheter til i morgen. Leo står på kaia med ryggen til bakeriet. Bak ham går Samira forbi med et brett boller. Så går hun forbi med et til. Så med et til.\n\n«Ingenting», sier Leo.\n\n«Snu deg», sier Selma.",
    "En **nyhet** er noe som nettopp har skjedd, og som andre har bruk for eller lyst til å vite. Den trenger ikke å være stor. Men du må *se* den, og så må du fortelle den slik at den stemmer."
  ],
  del: [
    { navn: "Hvem, hva, hvor, når og hvorfor", ferd: ["l4-avis"], antall: [0, 0, 1, 0, 0], inn: [
      "Leo og Una henger nyhetene sine i vinduet også, så de som ikke har radio, kan lese dem. Dette er den første veggavisa.",
      { f: fig(1000, 640, R(150, 6, 700, 628, "#fffdf6", 4, 3) + TX(500, 56, "RADIO SKARVS VEGGAVIS", { s: 34, f: MORK }) + P("M176 72H824", "none", 3) + TX(180, 128, "Bakte 400 boller ved en feil", { s: 45, a: "start" }) + R(180, 150, 300, 190, "#f3dfba", 4) + klipp('<rect x="182" y="152" width="296" height="186"/>', G(330, 336, .84, f4("samira", { munn: "o" })) + [200, 232, 264, 400, 432, 464].map((x, i) => E(x, 326 - (i % 2) * 18, 18, 13, "#d99a52", 2.2)).join("")) + TX(180, 366, "Samira Haddad med noen av bollene.", { s: 18, a: "start", v: 400 }) + ["En null for mye på en lapp førte til at", "bakeren på havna laget ti ganger så", "mange boller som hun skulle. Alle som", "kommer før klokka seks i dag, får en", "bolle gratis."].map((t, i) => TX(500, 172 + i * 28, t, { s: 18.5, a: "start" })).join("") + TX(500, 326, "Av Leo og Una", { s: 18, a: "start", v: 400, f: MORK }) + [0, 1].map(k => [...Array(8)].map((_, i) => `<path d="M${180 + k * 330} ${400 + i * 28}h${i === 7 ? 150 : 296}" stroke="#a9a5b8" stroke-width="7" stroke-linecap="round"/>`).join("")).join("") + [[74, 116, "overskrift", 176, 116], [74, 250, "bilde", 180, 250], [74, 362, "bildetekst", 176, 362], [926, 226, "ingress", 846, 226], [926, 320, "byline", 640, 320], [926, 500, "brødtekst", 812, 500]].map(([x, y, t, tx, ty]) => TX(x, y - 8, t, { s: 25, f: RODT }) + `<path d="M${x < 500 ? x - 60 : x + 60} ${y + 4}H${tx}" stroke="${RODT}" stroke-width="3.5"/>`).join(""), "En avisside med navn på delene: overskrift, bilde, bildetekst, ingress, byline og brødtekst"), t: "Delene i en avissak. Mange lesere stopper etter ingressen. Derfor må det viktigste stå der." },
      { les: "Bakte 400 boller ved en feil", av: "Av Leo og Una", tekst: `**En null for mye på en lapp førte til at bakeren på havna laget ti ganger så mange boller som hun skulle. Alle som kommer før klokka seks i dag, får en bolle gratis.**

Det var i går morges klokka fire at Samira Haddad oppdaget feilen. Hun skulle bake førti boller til en bursdag på Storøya.

– Det sto 400 på lappen. Jeg syntes at det var mange, men jeg var trøtt, sier hun.

Hun skjønte det først da bollene ikke fikk plass på brettene. Da lå det boller på benken, på stolene og i vinduskarmen.

Lappen hadde hun skrevet selv, fredag klokka fem.

– Jeg hørte på radio mens jeg skrev. Så sa noen «fire hundre», og da må jeg ha skrevet det, sier bakeren.

Hundre boller har gått til skolen og femti til ferjefolket. Selma har hentet fem.

– Seks, sier Selma.

Fra nå av skal Samira skru ned lyden når hun skriver tall.` },
      "Les ingressen en gang til. Den er bare to setninger lang, men du vet alt det viktigste. En god nyhet svarer på fem spørsmål så tidlig som mulig:",
      { tab: [["Hvem?", "Hva?", "Hvor?", "Når?", "Hvorfor?"], ["Samira Haddad, baker", "bakte 400 boller i stedet for 40", "i bakeriet på havna", "torsdag morgen", "Hun skrev feil tall på en lapp."]] },
      "Legg merke til rekkefølgen. En **fortelling** sparer det mest spennende til slutt. En **nyhet** gjør det motsatte: Den sier det viktigste først. Så kommer detaljene, og de minst viktige står nederst. Da kan leseren slutte når som helst og likevel vite hva som skjedde.\n\n**Tankestreken** i avisa betyr det samme som i fortellinger: Noen snakker. I aviser står det «sier» i nåtid: *– Seks, **sier** Selma.*",
      { f: fig(1000, 250, P("M60 20H440L250 230Z", "#ffe9e2", 3) + P("M148 118H352M196 170H304", "none", 2.4) + TX(250, 78, "det viktigste", { s: 32 }) + TX(250, 152, "detaljer", { s: 25 }) + TX(250, 194, "resten", { s: 18 }) + TX(250, 14, "", {}) + P("M560 220C640 214 700 170 760 70C790 26 820 30 840 90C860 160 900 214 950 220", "none", 6, `style="stroke:${BLA}"`) + TX(600, 188, "start", { s: 26 }) + TX(660, 96, "spenning", { s: 26 }) + TX(806, 26, "topp", { s: 26 }) + TX(910, 180, "slutt", { s: 26 }) + TX(110, 214, "nyhet", { s: 30, f: RODT }) + TX(560, 40, "fortelling", { s: 30, f: BLA }), "En nyhet er en trekant med det viktigste øverst. En fortelling er et fjell med toppen mot slutten."), t: "En nyhet begynner med det viktigste. En fortelling sparer det." },
      { eks: "Skriv en nyhet om dette: *Heisen på biblioteket sto stille i går, og Omar kom ikke opp til tegneseriene.*", los: ["**Svar på de fem spørsmålene i stikkord.** Hvem: Omar og alle som bruker heisen. Hva: heisen virker ikke. Hvor: biblioteket. Når: siden i går, onsdag. Hvorfor: Det står ikke.", "**Mangler du et svar, må du spørre.** Omar ringer biblioteket. En kabel er ødelagt. Den blir byttet på mandag.", "**Overskriften** er kort og har et verb: *Heisen på biblioteket står stille*.", "**Ingressen** sier det viktigste: *Siden onsdag har ingen som bruker hjul, kommet opp til andre etasje på biblioteket. En kabel er ødelagt, og heisen blir reparert på mandag.*", "**Brødteksten** har minst én person som sier noe: *– Jeg vet hva som skjer i bok 14. Jeg vet hva som skjer i bok 16. Jeg må ha bok 15, sier Omar (9).*", "**Sjekk:** Er alle fem spørsmålene besvart? Er navn og tall riktige?"] },
      { gjor: "Hva har skjedd der du er, denne uka? En ny benk? En katt i et tre? Et tap med 9–0? Skriv nyheten med overskrift, ingress og minst én som sier noe. Bruk skjemaet i oppgavene. Skriv navnet på stedet, men spør først hvis du skal skrive navnet på en person.", navn: "Send inn til Radio Skarv" },
      { regel: "- **Overskrift:** kort, med et verb.\n- **Ingress:** hvem, hva, hvor, når og hvorfor.\n- **Brødtekst:** detaljene, det viktigste først.\n- **Tankestrek:** Noen sier noe." }
    ], oppg: [
      O(1, "Hva heter delene?\n\na) teksten med store bokstaver øverst\n\nb) de første setningene, med det viktigste\n\nc) navnet på den som har skrevet saken", "a) overskrift, b) ingress, c) byline"),
      O(2, "Hvilket av de fem spørsmålene får du svar på her?\n\na) i går kveld\n\nb) fordi dekket var glatt\n\nc) tre elever fra Storøya\n\nd) ved ferjekaia", "a) når, b) hvorfor, c) hvem, d) hvor"),
      O(2, "Lag en overskrift på høyst seks ord til denne saken: *En måse fløy inn på kinoen og satte seg på første rad. Den ble der til filmen var slutt.*", "For eksempel: Måse så hele filmen · Fikk måse på første rad", { linjer: 1 }),
      O(4, "Fyll ut skjemaet til din egen nyhet, og skriv den i skriveboka.", "Sjekk: Står det viktigste først? Har overskriften et verb? Er det med noe noen sier, med tankestrek?", { f: skjema([["Overskrift", 1], ["Hvem og hva?", 1], ["Hvor og når?", 1], ["Hvorfor?", 1], ["– Noen sier:", 2]]) }),
      O(4, "Samme sak, to overskrifter: «Baker sløste med 360 boller» og «Baker delte ut hundrevis av gratis boller». Begge kan være sanne. Hva får hver av dem deg til å tenke om Samira?", "Den første får henne til å virke dum eller uforsiktig («sløste»). Den andre får henne til å virke snill («delte ut», «gratis»). Den som velger ordene, kan påvirke hva leseren tenker, selv når alt er sant.", { linjer: 4 }),
      O(5, "Skriv nyheten om bollene på nytt som en **fortelling** på omtrent ti setninger. Hvor begynner du nå, når du ikke skal røpe det viktigste først?", "For eksempel begynner fortellingen klokka fire om morgenen: «Klokka fire om morgenen er det bare bakere og katter som er våkne. Samira tok den første klumpen med deig …» Leseren oppdager feilen sammen med henne, og får vite om radioen til slutt.", { linjer: 10 })
    ] },
    { navn: "Kan det sjekkes?", ferd: ["l4-fakta"], km: "KM14163", antall: [1, 1, 0, 1, 0], inn: [
      "Bollesaken er på lufta. Etterpå er Leo og Mira uenige.\n\n«Du sa at Samira er den beste bakeren i landet», sier Mira. «Det kan vi ikke si i nyhetene.»\n\n«Men det er sant!»\n\n«Hvordan vil du sjekke det?»\n\nLeo tenker. Han kan ikke smake på alle bollene i Norge. (Han vil gjerne prøve.)",
      "Her er forskjellen redaktøren passer på:\n- **Fakta** er noe som kan sjekkes. Du kan telle, måle, slå opp eller spørre noen som var der. *Samira bakte 400 boller.*\n- En **mening** er noe en person synes. Den kan ingen måle. *Samira er den beste bakeren.*",
      { f: kasser(["Kan sjekkes", "Kan ikke sjekkes"], { n: 3, h: 60, s: 30, fyll: [["Bakeriet åpner klokka sju.", "Selma hentet seks boller.", "En bolle veier 80 gram."], ["Boller er bedre enn kake.", "Bakeriet er koselig.", "Alle burde spise boller."]] }), t: "Fakta til venstre, meninger til høyre." },
      "Meninger kjenner du ofte igjen på ordene: *fin, best, kjedelig, burde, altfor, dessverre, heldigvis*. Men pass på. Noen meninger er kledd ut som fakta: «Det er jo klart at …», «Alle vet at …». Da må du spørre: Kan det sjekkes?",
      "### Når det kan sjekkes, men er feil\n*Skarven har fire bein.* Er det en mening? Nei, det kan sjekkes. Du teller, og kommer til to. Da er det en **påstand** som er feil. Å sjekke er altså ikke det samme som å få ja.",
      { eks: "Er dette fakta eller mening? «Dessverre er det bare to busser til Storøya om dagen.»", los: ["**Del setningen opp.** Det er to busser om dagen. Det er bare to. Dessverre.", "**Hva kan sjekkes?** Antallet står i rutetabellen. *To busser* er fakta.", "**Hva kan ikke sjekkes?** «Dessverre» og «bare» viser at den som skriver, synes at det er for lite. Det er en mening.", "Én setning kan inneholde begge deler. I en nyhet ville Mira ha strøket «dessverre» og «bare»."] },
      { feil: "«Fakta er sant, og meninger er løgn.»", rett: "En mening er ikke en løgn. Den er noe en person synes, og **du trenger ikke å være enig**. Vi trenger begge deler. Fakta skal i nyhetene, og meninger passer i leserbrev og bokomtaler. Problemet er når noen blander dem uten å si fra." },
      { tenk: "Leo sier: «Sju av ti i klassen liker boller best.» Er det fakta eller mening?", svar: "Fakta. Hver av de sju har en mening, men *hvor mange* som mener det, kan telles. Leo har altså fakta om meninger." },
      { regel: "**Kan det sjekkes?** Ja: fakta (eller en påstand som er feil). Nei: en mening." }
    ], oppg: [
      O(2, "Skriv F for fakta og M for mening.\n\na) Skarven kan dykke.\n\nb) Det er altfor mange måser her.\n\nc) Ferja går klokka 08.10.\n\nd) Trekkspill er det vakreste instrumentet.", "a) F, b) M, c) F, d) M"),
      O(3, "Del setningen i to: det som kan sjekkes, og det som er en mening. *«Den fantastiske konserten varte heldigvis i tre timer.»*", "Kan sjekkes: Konserten varte i tre timer. Mening: «fantastiske» og «heldigvis».", { linjer: 2 }),
      O(4, "Velg et sted du kjenner. Skriv tre setninger med bare fakta om stedet, og tre setninger med bare meninger.", "For eksempel: Fakta: Biblioteket har to etasjer. Det åpner klokka ti. Det ligger ved torget. Meninger: Det er byens fineste hus. Stolene er litt harde. Det burde ha åpent om natta.", { linjer: 6 }),
      O(5, "Her er en påstand: «Skolen vår har den største skolegården i kommunen.» Er det fakta, en mening eller en påstand som må sjekkes? Skriv hvordan du ville funnet det ut.", "Det er en påstand som kan sjekkes. Jeg kunne ha målt skolegårdene på et kart, eller spurt kommunen hvor store de er. Før jeg har gjort det, vet jeg ikke om det er riktig.", { linjer: 3 })
    ] },
    { navn: "Hvor er øksa?", ferd: ["l4-kilde"], antall: [1, 0, 1, 0, 0], inn: [
      "Fredag, ti minutter på fem. Telefonen til Leo piper.",
      { f: F.chat([["Ukjent nummer", "DET ER HVAL I HAVNA!!! 30 meter lang!!! skynd dere før den drar!! Del med alle!"], ["Leo", "Hvem er du?"], ["Ukjent nummer", "Hun er helt blå! Jeg så den selv nesten. Hilsen K"]]), t: "Meldingen Leo fikk." },
      "Leo løper til mikrofonen. «Vi avbryter sendinga! Det er en hval i havna!»\n\nMeldingen sa *Del med alle!*, og det har mange gjort. Ti minutter senere står det tjueto mennesker på kaia. Noen har med kikkert. Noen har med barnevogn. Det er stille. Ute på vannet, helt ytterst ved moloen, ligger det noe stort og blått.\n\n«Det er båten til Kåre», sier havnesjefen. «Den ligger opp ned. Den skal males.»\n\nNeste sending begynner med noe som heter en **rettelse**. Det er Leo som må lese den.",
      "Hva skulle Leo ha gjort? Svaret står i en gammel samisk fortelling.",
      { les: "Skjæra, reven og kråka", av: "Fritt gjenfortalt etter et samisk eventyr. Nils Nilsen fra Storfjord i Troms fortalte det i 1921, og J. Qvigstad tok det med i en samling samiske eventyr.", f: fig(1000, 330, bg(1000, 330, "#cfd8ea", "#f4f7fb", 250) + [[90, 60], [220, 130], [390, 40], [640, 100], [870, 50], [940, 170], [740, 30], [310, 200]].map(q => C(...q, 5, "#fff", 0)).join("") + P("M560 306C540 240 610 200 570 140C550 110 570 80 600 60", "none", 34) + `<path d="M560 306C540 240 610 200 570 140C550 110 570 80 600 60" fill="none" stroke="#8a6a4c" stroke-width="28" stroke-linecap="round"/>` + P("M574 150C620 140 650 120 690 110M568 190C520 180 490 160 460 150", "none", 12) + P("M548 70C556 96 640 96 652 66C640 60 560 60 548 70Z", "#9a7b52") + P("M556 78L640 84M560 88L644 74M566 66L632 90", "none", 2) + G(600, 60, .9, P("M20 -8C50 -2 80 8 104 22L96 30C70 22 40 12 14 6Z", "#23263a") + P("M-22 -4C-24 -30 10 -36 24 -14C24 4 -10 12 -22 -4Z", "#fff") + P("M-6 -26C10 -34 28 -20 24 -4C10 0 -6 -8 -6 -26Z", "#2b3a5c") + C(-20, -28, 15, "#23263a") + C(-25, -31, 3, "#fff", 0) + P("M-34 -30L-54 -26L-34 -21Z", "#23263a")) + G(330, 300, 1.25, P("M-40 -20C-90 -30 -110 0 -86 4C-66 6 -50 0 -34 -6Z", "#d9702b") + P("M-92 -14C-108 -10 -104 6 -86 4C-84 -2 -86 -10 -92 -14Z", "#fff") + P("M-34 0C-42 -40 10 -50 34 -34C44 -20 40 -6 36 0Z", "#d9702b") + P("M-22 0V-14M26 0V-14M10 0V-12", "none", 3) + P("M20 -40C10 -70 40 -80 56 -66L88 -48C80 -34 50 -26 34 -30Z", "#d9702b") + P("M22 -64L20 -88L38 -74ZM46 -72L52 -92L60 -70Z", "#d9702b") + P("M56 -46L88 -48C80 -36 62 -32 52 -34Z", "#fff") + C(88, -48, 4, S, 0) + C(52, -58, 3.4, S, 0)) + G(850, 126, 1, P("M-40 10C-20 -20 20 -24 44 -4L76 6L40 14C10 26 -20 26 -40 10Z", "#3c3f52") + C(-40, 0, 16, "#3c3f52") + C(-45, -4, 3, "#fff", 0) + P("M-54 -2L-80 6L-54 8Z", "#23263a")) + P("M690 112C740 108 800 146 960 150", "none", 9), "Reven står under et skeivt tre. Skjæra sitter i reiret, og kråka sitter på en grein ved siden av."), tekst: `Dette hendte den gangen dyra kunne snakke. Øverst i et skeivt tre hadde skjæra bygd seg et reir av kvister, gress og leire. I reiret lå det fem egg.

Så kom reven. Han gikk en runde rundt treet og så oppover stammen.

«Du må flytte», sa reven. «Jeg skal hogge ned dette treet.»

«Hvorfor det?» skrek skjæra.

«Jeg er lei av å vasse i snøen. Nå skal jeg lage meg ski.»

«Av *dette* treet? Det er jo helt skeivt!»

«Det gjør ingenting. Jeg trenger fire ski, og de kan godt være skeive», sa reven, og så begynte han å klore på stammen.

Skjæra ble redd. «Hvis du får et egg, lar du treet stå da?»

«Da lar jeg det stå», sa reven.

Skjæra gråt og slapp ned et egg. Det er bedre å miste ett egg enn hele huset, tenkte hun. Men neste natt kom reven igjen, og da måtte hun gi ham et egg til.

Dagen etter kom kråka flygende. «Du hadde da fem egg», sa hun. «Hva har skjedd?»

Skjæra fortalte alt. Kråka la hodet på skakke.

«Hvor er øksa hans?» spurte kråka.

Den natta kom reven for tredje gang. «Nå skal treet ned!» ropte han.

Skjæra sto på ett bein og så ned. «Hvor er øksa di?» sa hun.

Det ble helt stille under treet. Reven så på labbene sine. Den ene var tom. Den andre også.

«Hvem har lært deg å spørre slik?» sa han til slutt. Så gikk han hjem uten egg og uten ski.` },
      "Reven sa det med så sikker stemme at skjæra trodde ham. Hun så bare på *det han sa*. Kråka så etter det som *manglet*.\n\nEn **kilde** er stedet eller personen du får vite noe fra. Når noen forteller deg noe viktig, kan du tenke som kråka: **Hvor er øksa?** Altså: *Hvordan vet du det? Kan du vise det?*",
      { tab: [["Spør", "Hva du ser etter", "Meldingen om hvalen"], ["**Hvem** sier det?", "Et navn, og en som kan noe om saken", "«K» fra et ukjent nummer"], ["**Hvorfor** sier de det?", "Vil de lære deg noe, selge noe eller tulle?", "Det vet vi ikke."], ["**Når** ble det sagt?", "En dato som ikke er for gammel", "Nå"], ["**Hvor er øksa?**", "Bevis: et bilde, tall, noen som var der", "«Jeg så den selv nesten.»"], ["**Står det to steder?**", "En annen kilde som sier det samme", "Ingen andre hadde sett den."]], t: "Fem spørsmål til en kilde. Meldingen til Leo klarte ett av dem." },
      { eks: "Una skal finne ut hvor lang en blåhval er. Hun finner tre kilder. Hvilken bør hun bruke?", los: ["**Et leksikon på nettet.** Artikkelen har navnet på en forsker og en dato. Den er skrevet for å forklare. *God kilde.*", "**En side som selger hvalturer:** «Se gigantiske hvaler på 40 meter!» De vil selge billetter, så de kan ha gjort hvalen større. *Må sjekkes.*", "**En video uten navn:** «Verdens største hval funnet i badekar.» Bilder og videoer kan være klippet sammen eller laget av en datamaskin. *Ikke stol på den.*", "**To steder:** Una sjekker leksikonet mot ei bok fra biblioteket. Begge sier at blåhvalen kan bli rundt tretti meter. Da bruker hun det, og sier hvor hun har det fra."] },
      "### Si fra om kilden\nNår du bruker noe du har lest, sier du hvor det står: *Kilde: Store norske leksikon, «blåhval»*. Da kan andre sjekke deg. Det er ikke noe du gjør fordi læreren er streng. Det er slik du viser hvor øksa er.",
      { feil: "«Det må være sant, for det sto på nettet, og det hadde tusen likerklikk.»", rett: "Tusen kan ta feil samtidig, særlig når alle har det fra det samme stedet. Tell ikke hvor *mange* som sier det. Spør hvem som så det **først**, og hvordan de vet det." },
      { snakk: "Lag to påstander om deg selv. Den ene er sann, og den andre er bløff. De andre får stille fem spørsmål av typen «Hvor er øksa?» før de gjetter. Hvilke spørsmål avslørte bløffen?" },
      { regel: "**Hvem** sier det? **Hvorfor**? **Når**? **Hvor er øksa**? Står det **to steder**?\n\nVet du ikke om det er sant? Da deler du det ikke videre." }
    ], oppg: [
      O(2, "Hvem ville du spurt først om dette? Velg én, og forklar: *Hvor mange skarver er det på Skarvøya?*\n\na) en som selger T-skjorter med skarv på\n\nb) en forsker som teller fuglene hvert år\n\nc) en fetter som var der en gang", "b) Forskeren teller fuglene, og gjør det hvert år. Selgeren vil selge, og fetteren var der bare én gang."),
      O(2, "Reven sa at han skulle hogge ned treet. Hva manglet han? Og hva gjorde han i stedet for å hogge?", "Han manglet øks. Han klorte på stammen med labbene."),
      O(4, "Skriv rettelsen Leo måtte lese på lufta. Den skal si hva som var feil, hva som er riktig, og at de er lei seg for det. Høyst fem setninger.", "For eksempel: Forrige fredag sa vi at det var en hval i havna. Det var feil. Det var en båt som lå opp ned. Vi hadde ikke sjekket meldingen før vi leste den. Det beklager vi, og vi beklager til båten også.", { linjer: 5 }),
      O(4, "Du leser: «Forskere sier at barn som hopper mye, blir flinkere i matte.» Skriv tre spørsmål du ville stilt før du trodde på det.", "For eksempel: Hvilke forskere? Hvor mange barn var med? Hvor står det, og når ble det skrevet? Sier andre forskere det samme? Hvor mye er «mye»?", { linjer: 3 }),
      O(5, "I fortellingen er det skjæra som blir lurt, men det er kråka som stiller spørsmålet. Hvorfor er det ofte lettere for en *annen* å se at noe er bløff? Skriv hva du mener, og gi et eksempel fra virkeligheten.", "For eksempel: Skjæra var redd, og når man er redd, tenker man dårligere. Kråka var rolig. Det samme skjer når noen skriver «skynd deg» i en melding. Da kan det være lurt å spørre en voksen eller en venn før man gjør noe.", { linjer: 5 })
    ] },
    { navn: "Skrive, skrev, har skrevet", ferd: ["s4-uregel"], antall: [1, 1, 1, 1, 1], inn: [
      "Nyheter handler om noe som har skjedd. Derfor står nesten alle verbene i **fortid**. Selma leser et utkast høyt:\n\n> Måsen flydde inn i bakeriet. Den stjålet en bolle og springte ut igjen.\n\n«Er det noe galt?» spør Una.\n\n«Ja», sier Selma. «Den tok *to*.»",
      "Det er noe galt med verbene også. De fleste verb følger en regel: hoppe, hopp**et**, har hopp**et**. Du trenger ikke å lære dem ett for ett. Men en liten flokk går sine egne veier. De kalles **uregelrette** verb, og mange av dem kalles også **sterke** verb.\n\nDet rare er at akkurat disse er blant de *vanligste* verbene vi har: gå, se, komme, drikke, sove. De er veldig gamle, og fordi folk har brukt dem hver eneste dag, har de fått beholde de gamle formene sine. Et verb vi sjelden bruker, tør ikke å være så rart.",
      "### Tre former du må kunne\n- **Infinitiv** er grunnformen, med *å* foran: å skrive.\n- **Preteritum** er vanlig fortid: I går **skrev** jeg.\n- **Perfektum** er formen med *har*: Jeg har **skrevet**.",
      "Sterke verb legger ikke på en endelse i preteritum. De bytter **vokal** i stedet. Og de bytter ofte etter samme mønster. Lærer du ett, får du flere på kjøpet:",
      { tab: [["Mønster", "Infinitiv: å …", "Preteritum: i går …", "Perfektum: har …"], ["**i – a – u**", "f**i**nne\ndr**i**kke\ns**y**nge", "f**a**nt\ndr**a**kk\ns**a**ng", "f**u**nnet\ndr**u**kket\ns**u**nget"], ["**i – e – e**", "skr**i**ve\ngr**i**pe", "skr**e**v\ngr**e**p", "skr**e**vet\ngr**e**pet"], ["**y – ø**", "fl**y**\nfr**y**se", "fl**ø**y\nfr**ø**s", "fl**ø**yet\nfr**o**sset"], ["**a – o – a**", "t**a**\ndr**a**", "t**o**k\ndr**o**", "t**a**tt\ndr**a**tt"], ["sin egen vei", "gå\nse\nle", "gikk\nså\nlo", "gått\nsett\nledd"]].map(r => r.map(c => c.replace(/\n/g, " · "))), t: "Les radene høyt som et lite rim." },
      { eks: "Hva er preteritum og perfektum av *springe*?", los: ["**Finnes det et verb som ligner?** Springe ligner på synge og finne. De har i (eller y) i infinitiv.", "**Prøv mønsteret i – a – u:** springe, sprang, sprunget.", "**Hør etter:** *I går sprang måsen.* *Måsen har sprunget.* Det høres riktig ut.", "**Usikker?** Slå opp *springe* i ordboka. Der står alle formene."] },
      { feil: "«Jeg har drakk opp melka.» «Selma springte.»", rett: "Etter **har** kommer perfektum: Jeg har **drukket**. Preteritum skal stå alene: Jeg drakk. Og *springe* er sterkt, så det får ikke endelsen -te: Selma **sprang**." },
      { visste: "Noen verb har to former som er like riktige. Du kan skrive både *bet* og *beit*, både *sto* og *stod*. Velg den du liker best, og bruk den samme i hele teksten.", f: port("mira") },
      { gjor: "**Verbstafett:** Den første sier et verb i infinitiv: «å fly». Neste sier «i går fløy». Den tredje sier «har fløyet». Den fjerde finner et nytt verb. Klarer dere tjue verb uten å stoppe? Bruk disse når dere står fast: bite, komme, ligge, sitte, sove, stå, vite, være, bli, gi, henge, slippe, stjele, velge.", navn: "Lek med verb" }
    ], oppg: [
      O(1, "Rett verbene i utkastet til Leo: *Måsen flydde inn i bakeriet. Den stjålet en bolle og springte ut igjen.*", "Måsen fløy inn i bakeriet. Den stjal en bolle og sprang ut igjen.", { linjer: 2 }),
      O(2, "Skriv de tre formene: å …, i går …, har …\n\na) se\n\nb) ta\n\nc) binde", "a) å se, i går så, har sett. b) å ta, i går tok, har tatt. c) å binde, i går bandt, har bundet", { linjer: 3 }),
      O(3, "Skriv teksten i fortid (preteritum): *Klokka fem går Una til vaktrommet. Hun tar med manuset og setter seg ved mikrofonen. Ute blåser det, og skarven sitter på masta og fryser.*", "Klokka fem gikk Una til vaktrommet. Hun tok med manuset og satte seg ved mikrofonen. Ute blåste det, og skarven satt på masta og frøs.", { linjer: 4 }),
      O(4, "Skriv en nyhet på fem setninger i preteritum. Bruk minst fire av disse verbene: *finne, stjele, gripe, fly, le, bli, slå, komme*.", "For eksempel: En rød lue ble borte på havna i går. En måse stjal den og fløy opp på taket. Politiet kom, men de fant ingen stige. Til slutt slapp måsen lua, og Una grep den. Alle lo.", { linjer: 6 }),
      O(5, "En treåring sier: «Jeg gådde til butikken.» Hun har aldri hørt noen si «gådde». Hvordan har hun funnet på det? Er det dumt eller smart?", "Hun har oppdaget at fortid ofte lages med en endelse, som i «bodde» og «nådde», og brukt regelen på «gå». Det er smart, for hun har funnet en regel helt selv. Men «gå» er uregelrett, og det må hun lære for seg.", { linjer: 4 })
    ] },
    { navn: "Skriv, sov, rett", ferd: ["s4-rett-feil"], antall: [1, 1, 1, 0, 1], inn: [
      "Bibliotekaren Bodil vil henge opp manusene til Radio Skarv i vinduet på biblioteket. «Det er noen her som spør etter dem hver mandag», sier hun. Hun sier ikke hvem.\n\nNå må tekstene tåle å bli lest. På radio hører ingen om du skriver «hvis» med h. I vinduet ser alle det.",
      "Skriv ferdig før du retter. Ideene forsvinner hvis du stopper for hver bokstav. La teksten ligge litt, helst til neste dag. Da ser du feilene bedre, for da leser du det som *står* der, og ikke det du *tenkte* å skrive.\n\nSå leter du etter **én slags feil om gangen**. Det høres tregt ut, men du finner flere.",
      { f: skrift("I går fant vi en fiske stang på havna. Vi spurte alle, men ingen vile ha den. Selma prøvde og fiske, men fikk bare en gumi støvel. Vem kan ha mistet den.", { s: 35, lh: 56 }), t: "Førsteutkastet til Leo. Hvor mange feil finner du?" },
      { eks: "Hvordan retter Mira teksten?", los: ["**Runde 1, tegnene:** Den siste setningen er et spørsmål. *… mistet den**?***", "**Runde 2, dobbel konsonant:** *Vile* har kort i, så l-en må være dobbel: vi**ll**e. *Gumi* har kort u: gu**mm**i.", "**Runde 3, stumme bokstaver:** Spørreordet *vem* begynner med h som vi ikke hører: **h**vem.", "**Runde 4, og eller å:** *Prøvde og fiske.* Foran et verb i infinitiv står **å**: prøvde **å** fiske.", "**Runde 5, ett ord eller to:** *fiske stang* og *gummi støvel* er navn på én ting. Da er det ett ord: fiskestang, gummistøvel."] },
      "Fem runder, og hver av dem har en grunn.\n\n### Dobbel konsonant\nTo like konsonanter forteller at vokalen foran er **kort**. Si *tak* og *takk* høyt. Uten den ekstra k-en ville leseren takket deg for taket. Men **m** er litt lat på slutten av et ord: Vi skriver *rom*, *hjem* og *dam*, enda vokalen er kort. Kommer det en vokal etterpå, våkner den andre m-en: *rommet*, *hjemme*, *dammen*.",
      "### Stumme bokstaver\nNoen bokstaver blir skrevet, men ikke sagt: *h* i **h**vem og **h**jelp, *d* i lan**d** og sil**d**, *g* i farli**g**, *t* i hus**et**. Mange av dem ble uttalt for lenge siden. Ofte hjelper ordfamilien: I *bli**d*** hører du ikke d-en, men i *bli**d**ere* hører du den.",
      "### Og eller å\n**Å** hører sammen med infinitiv: å fiske, å le. **Og** binder sammen to ting. Er du i tvil, setter du setningen i fortid:\n- *Jeg liker **å** lese* → Jeg likte å lese. Det siste verbet endrer seg ikke. Da er det **å**.\n- *Hun sitter **og** leser* → Hun satt og leste. Begge endrer seg. Da er det **og**.",
      "### Ett ord eller to\nNår to ord blir navnet på **én ting**, skriver vi dem i ett: *radiosender*, *fiskebolle*, *vaktrom*. Deler du dem, kan det bli noe ganske annet:",
      { rad: [{ f: fig(480, 300, R(4, 4, 472, 292, "#e7f3d9", 18, 0) + E(240, 232, 170, 34, "#fff") + E(240, 226, 120, 20, "#dfe8f0", 2) + [[170, 210], [220, 218], [276, 212], [320, 222], [200, 190], [252, 188], [300, 194]].map(q => C(...q, 22, "#f6ecd6")).join("") + P("M180 150q-8 -16 4 -28M240 146q-8 -16 4 -28M300 150q-8 -16 4 -28", "none", 4), "En tallerken med runde, lyse fiskeboller"), t: "Selma liker fiskeboller." }, { f: fig(480, 300, R(4, 4, 472, 292, "#e7f3d9", 18, 0) + R(4, 230, 472, 66, SJO, 14, 0) + G(120, 236, 1.05, selma({ h: [70, -100] })) + P("M190 128L390 40", "none", 7) + P("M390 40V196", "none", 2.4) + E(390, 206, 30, 21, "#d99a52") + E(390, 200, 18, 8, "#f0bf7d", 0) + E(320, 262, 24, 14, "#d99a52") + E(440, 266, 24, 14, "#d99a52"), "Selma sitter med fiskestang. På kroken henger en hvetebolle."), t: "Selma liker å fiske boller." }] },
      { regel: "Rett i runder:\n1. store bokstaver og tegn\n2. dobbel konsonant (kort vokal?)\n3. stumme bokstaver\n4. og eller å\n5. ett ord eller to\n\nTil slutt leser du teksten **baklengs**, ett ord om gangen. Da ser du ordene, og ikke handlingen.", navn: "Fem runder" },
      { feil: "«Datamaskinen setter rød strek under alle feilene mine.»", rett: "Den finner ord som ikke finnes. Men *fiske stang* er to ord som finnes, og *og* finnes også. Maskinen vet ikke hva du **mente**. Det er det bare du som vet." },
      { tenk: "«Røykfritt område» og «Røyk fritt område». Hva er forskjellen?", svar: "«Røykfritt» betyr at ingen får røyke der. «Røyk fritt» ser ut som en beskjed om at man kan røyke så mye man vil. Ett mellomrom snur meningen helt om." },
      { f: lytterkart(2), t: "To nåler. Samira hadde radioen på. Det står jo i avisa." }
    ], oppg: [
      O(2, "Og eller å?\n\na) Leo liker … synge i dusjen.\n\nb) Mira sitter … skriver.\n\nc) Husk … slå av senderen!\n\nd) Vi spiste vafler … drakk saft.", "a) å, b) og, c) å, d) og"),
      O(3, "Ett ord eller to? Skriv setningene riktig.\n\na) Vi trenger en lyd tekniker.\n\nb) Det kom en stor fisk på land.\n\nc) Har du sett sykkel hjelmen min?", "a) lydtekniker, b) riktig: stor fisk er to ord, for «stor» forteller hvordan fisken er, c) sykkelhjelmen", { linjer: 3 }),
      O(4, "Rett teksten. Det er sju feil. Ta én runde om gangen.\n\n*Vi skal lage en vegg avis. Hvis du har lyst og være med, kan du komme i morgen. Ta med blyannt og viske lær. Dørra er åpen, og vi har varrm kakao. Hilsen radio skarv*", "veggavis, å være med, blyant, viskelær, Døra, varm, Radio Skarv (navn med stor bokstav)", { linjer: 5 }),
      O(4, "Forklar for en som er åtte år hvorfor vi skriver *hoppet* med to p-er og *håpet* med én.", "For eksempel: Hør på vokalen foran. I «hoppet» er o-en kort, og da må p-en være dobbel. I «håpet» er å-en lang, og da trenger vi bare én p.", { linjer: 3 }),
      O(5, "Finn en tekst du skrev for minst to uker siden. Rett den i fem runder. Skriv opp hvor mange feil du fant i hver runde. Hvilken runde trenger du mest?", "Svaret er ditt eget. Mange finner ut at nesten alle feilene deres er av samme slag. Da vet de hva de skal se etter først neste gang.", { linjer: 5 })
    ] }
  ],
  sam: ["**En nyhet** sier det viktigste først. Ingressen svarer på hvem, hva, hvor, når og hvorfor.", "**Fakta** kan sjekkes. **Meninger** er det noen synes. En påstand kan sjekkes og være feil.", "**Kilder:** Hvem sier det, hvorfor og når? Hvor er øksa? Står det to steder? Skriv hvor du har det fra.", "**Sterke verb** bytter vokal: finne, fant, har funnet. Etter «har» kommer perfektum.", "**Rett i runder:** tegn, dobbel konsonant, stumme bokstaver, og/å, ett ord eller to. Les baklengs til slutt."]
}
]);
BOKER["norsk-4"].v = V;
}
