/* Norsk 5: «Innesnødd på Stormbu». Seks elever og en lærer skulle sove én natt på en fjellhytte og blir der i åtte dager. Ett kapittel er én dag.
   Hytta, fjellovergangen og alle folkene er funnet på. Det som står om språk, dyr, vær, bøker og forfattere, er fakta.
   Faste ting: Stormbu, 1142 moh., på Vindskaret mellom Austdalen og Lidalen. Dag 1 er mandag 15. februar 2027, dag 8 er mandag 22. februar. Det kan ha stormet på samme sted i 1967.
   Rammen er en rammefortelling: den som holder sleiva, har ordet. Regel nummer 1 på veggen: «Den som sover her, skriver her.»
   Gåten: i februar 1967 var det fem tallerkener, men bare fire navn i hytteboka, og en tegning av ei rype. Den femte var Bergljot, 11 år, som ikke kunne skrive det.
   Spor som skal bli stående: oppslaget er signert Bergljot Moen, og hun ber andre lese (kap. 1), tegningen (2), samme rype og 1967 på sleiva (3), «æ va elleve» i intervjuet (4),
   hun kan slutten på eventyret (5), hun lærer en rolle utenat etter å ha hørt den én gang (6), «itj» i en nynorsk tekst (7). Svaret kommer i kapittel 8. Ikke røp det før, verken i tekst, figur, ordliste eller baksidetekst.
   Folkene: Ylva (skriver mye, blir aldri ferdig), Idris (måler og teller), Linh (spill og film), Kasper (vitser, liker ikke å skrive), Sunniva (fra Sogn, skriver nynorsk), Mattis (stammer, skriver dikt),
   læreren Herman (fra Bergen), verten Bergljot (71, snakker trøndersk), gjesten Risten (fra Kárášjohka, oversetter) og hunden Muohta.
   Tegnesakene her deles med norsk-5b.js … norsk-5h.js gjennom BOKER["norsk-5"].v. */
{
const NATT = "#1c2347", SNO = "#eef4fb", SNO2 = "#d3e0f0", SNO3 = "#aebfd9", VARM = "#ffc861", TRE = "#8a4b2a", TRE2 = "#6b3620", PAP = "#fffaf0", BLEKK = "#233a78", TX5 = "#1d1a2f";
const p5 = (d, f = "none", s = "", w = 2, x = "") => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"` : ""} ${x}/>`;
const c5 = (x, y, r, f, x2 = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}" ${x2}/>`;
const e5 = (x, y, a, b, f, x2 = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}" ${x2}/>`;
const r5 = (x, y, b, h, f, r = 0, x2 = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}" ${x2}/>`;
const g5 = (x, y, s, inni, x2 = "") => `<g transform="translate(${rd(x)} ${rd(y)}) scale(${Array.isArray(s) ? s.join(" ") : s})${x2}">${inni}</g>`;
const t5 = (x, y, t, { s = 15, a = "middle", f = TX5, v = 700, font = "", halo = "", kurs } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${font ? ` font-family="${font}"` : ""}${kurs ? ` font-style="italic"` : ""}${halo ? ` stroke="${halo}" stroke-width="4" stroke-linejoin="round" paint-order="stroke"` : ""}>${escT(String(t))}</text>`;
const ark5 = (b, h, inni, maks, alt) => `<svg viewBox="0 0 ${b} ${h}" class="fig" style="max-width:${maks || b}px" ${alt ? `role="img" aria-label="${escT(alt)}"` : `aria-hidden="true"`}>${inni}</svg>`;
let nr5 = 0; const id5 = () => "no5" + (++nr5).toString(36);
const ton5 = (l, x = false) => { const i = id5(); return [`<linearGradient id="${i}" x1="0" y1="0" x2="${x ? 1 : 0}" y2="${x ? 0 : 1}">${l.map((c, k) => `<stop offset="${rd(k / (l.length - 1))}" stop-color="${c}"/>`).join("")}</linearGradient>`, `url(#${i})`]; };
const glod5 = (x, y, r, f = VARM, o = .75) => { const i = id5(); return `<radialGradient id="${i}"><stop offset="0" stop-color="${f}" stop-opacity="${o}"/><stop offset="1" stop-color="${f}" stop-opacity="0"/></radialGradient>` + c5(x, y, r, `url(#${i})`); };
const klipp5 = (form, inni) => { const i = id5(); return `<clipPath id="${i}">${form}</clipPath><g clip-path="url(#${i})">${inni}</g>`; };
// Tilfeldige tall som blir like hver gang
const slump5 = n => { let a = n; return () => (a = (a * 9301 + 49297) % 233280) / 233280; };
const snofall5 = (b, h, n, fro, skraa = 0, f = "#fff") => { const r = slump5(fro); return Array.from({ length: n }, () => { const x = r() * b, y = r() * h, k = r(); return skraa ? p5(`M${rd(x)} ${rd(y)}l${rd(-skraa * (.5 + k))} ${rd(skraa * .3 * (.5 + k))}`, "none", f, 1 + k * 1.6, `opacity="${rd(.35 + k * .5)}"`) : c5(x, y, .8 + k * 2, f, `opacity="${rd(.4 + k * .6)}"`); }).join(""); };
/* ---------- Folkene, tegnet som byster. mine: glad, ler, noytral, snakker, undrer, lei, sint, lukket ---------- */
const FOLK5 = {
  Ylva: { hud: "#f3c9a8", klar: "#d99a1f", bak: p5("M24 48C18 14 82 14 77 50C80 66 76 74 73 78L28 78C24 70 22 60 24 48Z", "#9b4a22") + p5("M70 66C84 78 84 100 78 124C74 130 68 128 68 122C70 104 68 88 62 76Z", "#9b4a22") + p5("M66 88l14 -3M67 99l14 -3M67 110l13 -3", "none", "#7a3616", 2), foran: p5("M23 50C20 14 62 8 78 48C64 44 52 37 46 28C44 37 34 45 23 50Z", "#a85228") + p5("M67 118h13v7h-13z", "#2f6fbf"), ekstra: [[36, 60], [40, 62], [34, 64], [60, 62], [64, 60], [66, 64]].map(q => c5(q[0], q[1], .9, "#c47c50")).join("") },
  Idris: { hud: "#8a5a3c", klar: "#2f78b8", bak: "", foran: p5("M25 46C18 16 38 10 50 11C62 10 82 16 75 46C73 38 70 33 66 31C56 27 44 27 34 31C30 33 27 38 25 46Z", "#1c1614") + [[30, 26], [37, 18], [46, 14], [55, 14], [64, 18], [70, 26]].map(q => c5(q[0], q[1], 6.4, "#1c1614")).join(""), ekstra: `<g fill="none" stroke="#20243c" stroke-width="2.2"><circle cx="39.5" cy="50" r="8.2"/><circle cx="60.5" cy="50" r="8.2"/><path d="M47.700 49q2.300 -2 4.600 0M31.300 48l-5 -2M68.700 48l5 -2"/></g>` },
  Linh: { hud: "#f0cba0", klar: "#7a4bb3", bak: p5("M22 44C20 12 80 12 78 44L80 80C76 86 70 86 66 82L34 82C30 86 24 86 20 80Z", "#17151f"), foran: p5("M23 47C20 12 80 12 77 47C70 42 62 41 50 41C38 41 30 42 23 47Z", "#201d2b"), ekstra: p5("M30 96C34 108 66 108 70 96", "none", "#2b2b3a", 5) + r5(24, 88, 10, 15, "#d6476b", 4) + r5(66, 88, 10, 15, "#d6476b", 4) },
  Kasper: { hud: "#f6d3b6", klar: "#3f9a5b", bak: "", foran: p5("M24 44C20 30 26 22 32 22C30 14 40 12 44 16C48 8 58 10 60 15C68 11 74 18 72 24C80 28 78 38 76 46C74 40 72 37 68 35C62 38 58 34 54 33C50 38 42 38 38 34C32 38 28 38 24 44Z", "#e2b04a"), ekstra: "" },
  Sunniva: { hud: "#f7d5bd", klar: "#f3f0e8", bak: p5("M24 48C20 24 80 24 77 50L80 92C74 100 68 96 68 88L70 60L31 60L33 88C32 98 26 98 21 92Z", "#d8b46a"), foran: p5("M22 38C20 8 80 8 78 38Z", "#c8372d") + r5(20, 33, 60, 11, "#e4574b", 5) + c5(50, 9, 7.5, "#fff3e6") + p5("M27 25l5 -5 5 5 5 -5 5 5 5 -5 5 5 5 -5 5 5 5 -5", "none", "#ffe9d6", 2.2), ekstra: "" , monster: true },
  Mattis: { hud: "#eec3a0", klar: "#4f8f94", bak: p5("M22 50C14 14 86 14 78 50C80 60 78 66 74 70L26 70C22 66 20 60 22 50Z", "#5b3a24"), foran: p5("M24 50C22 24 40 18 50 19C62 17 78 24 76 50C74 42 70 38 64 40C60 34 54 34 50 40C44 33 38 36 36 41C30 38 27 42 24 50Z", "#6d4529"), ekstra: p5("M44 100v16M56 100v16", "none", "#dfeeee", 2.4) },
  Herman: { hud: "#eebf9d", klar: "#d8622a", voksen: true, bak: "", foran: p5("M23 40C22 10 78 10 77 40Z", "#33507e") + r5(21, 34, 58, 10, "#41639a", 4) + p5("M26 58C27 82 38 92 50 92C62 92 73 82 74 58C70 64 66 65 60 64C54 60 46 60 40 64C34 65 30 64 26 58Z", "#8c6a4e"), ekstra: "", skjegg: true },
  Bergljot: { hud: "#eec9b0", klar: "#a83232", voksen: true, bak: c5(50, 12, 10, "#cfd4dc") + p5("M24 50C18 14 82 14 76 50C78 58 76 62 74 64L26 64C24 62 22 58 24 50Z", "#cfd4dc"), foran: p5("M22 52C16 12 84 12 78 52C75 42 70 37 62 36C54 38 46 38 38 36C30 37 25 42 22 52Z", "#dfe3ea") + p5("M34 20C40 24 60 24 66 20M28 30C34 33 66 33 72 30", "none", "#bcc3cf", 1.500), ekstra: `<g fill="#cfe4f2" fill-opacity=".8" stroke="#3a3f55" stroke-width="2"><ellipse cx="40" cy="28" rx="8" ry="5.500"/><ellipse cx="60" cy="28" rx="8" ry="5.500"/><path d="M48 28h4" fill="none"/></g>` + p5("M33 60q-3 2 -4 5M67 60q3 2 4 5M42 74q8 3 16 0", "none", "#cf9f86", 1.4), ruter: true },
  Risten: { hud: "#e8bb93", klar: "#24406f", voksen: true, bak: p5("M24 48C18 14 82 14 76 48C80 62 78 72 74 78L26 78C22 72 20 62 24 48Z", "#3a251b") + p5("M30 66C18 80 20 104 24 126C28 131 33 129 33 123C31 106 32 88 38 76Z", "#3a251b") + p5("M20 92l13 -2M21 103l12 -2M22 113l11 -2", "none", "#23150e", 2), foran: p5("M25 48C24 22 44 16 51 22C60 16 78 24 75 48C70 38 60 34 51 24C44 34 32 38 25 48Z", "#4a3023"), ekstra: p5("M35 97C42 104 58 104 65 97", "none", "#d23f34", 3.4) + p5("M34 101C42 108.500 58 108.500 66 101", "none", "#f0bf37", 2.4) + c5(50, 110, 4.600, "#e9e4d4") + c5(50, 110, 2, "#b9b19a") }
};
const MINE5 = {
  glad: ["M41 68q9 7 18 0", 0], ler: ["ler", 0], noytral: ["M44 69q6 1 12 0", 0], snakker: ["o", 0], undrer: ["oo", 3], lei: ["M43 71q7 -5 14 0", 2], sint: ["M43 70q7 -3 14 0", -3], lukket: ["M42 68q8 5 16 0", 0]
};
const folk5 = (navn, { x = 0, y = 0, s = 1, mine = "glad", snu = false, blikk = 0 } = {}) => {
  const o = FOLK5[navn], [m, bryn] = MINE5[mine] || MINE5.glad, S = "#2a1d1a", mork = "rgba(60,20,10,.16)", i = "";
  const oyne = mine === "lukket" ? p5("M36 51q4 3 8 0M56 51q4 3 8 0", "none", S, 2.2) : [40, 60].map(q => e5(q + blikk, 50, 2.7, 3.5, S) + c5(q + 1 + blikk, 48.800, .9, "#fff")).join("");
  const munn = m === "ler" ? p5("M40 66Q50 70 60 66Q59 77 50 77Q41 77 40 66Z", "#7a2430") + p5("M42 67.500Q50 70.500 58 67.500L57 70.500Q50 72.500 43 70.500Z", "#fff") + (navn === "Kasper" ? r5(49, 68.500, 2.200, 3, "#7a2430") : "") : m === "o" ? e5(50, 70, 5, 4.200, "#7a2430") : m === "oo" ? e5(50, 70, 3, 2.800, "#7a2430") : p5(m, "none", "#7a2f2c", 2.300);
  const klar = p5("M4 132C4 108 20 98 40 93Q50 100 60 93C80 98 96 108 96 132Z", o.klar) + (o.ruter ? klipp5(p5("M4 132C4 108 20 98 40 93Q50 100 60 93C80 98 96 108 96 132Z", "#000"), [14, 32, 50, 68, 86].map(q => r5(q, 88, 6, 50, "#1f1f33", 0, `opacity=".35"`)).join("") + [104, 120].map(q => r5(0, q, 100, 6, "#1f1f33", 0, `opacity=".35"`)).join("")) : "") + (o.monster ? klipp5(p5("M4 132C4 108 20 98 40 93Q50 100 60 93C80 98 96 108 96 132Z", "#000"), p5("M4 118l8 -8 8 8 8 -8 8 8 8 -8 8 8 8 -8 8 8 8 -8 8 8 8 -8 8 8", "none", "#2d4f8c", 3) + p5("M4 127l8 -8 8 8 8 -8 8 8 8 -8 8 8 8 -8 8 8 8 -8 8 8 8 -8 8 8", "none", "#c8372d", 3)) : "") + p5("M40 93Q50 101 60 93L59 97Q50 105 41 97Z", "rgba(0,0,0,.18)");
  const b = o.bak + r5(42, 76, 16, 20, o.hud, 4) + p5("M42 82Q50 88 58 82V86Q50 92 42 86Z", mork) + klar + (navn === "Ylva" ? o.bak.replace(/^<path[^>]*>/, "") : navn === "Risten" ? o.bak.replace(/^<path[^>]*>/, "") : "") + e5(25.500, 52, 4, 6, o.hud) + e5(74.500, 52, 4, 6, o.hud) + p5(o.voksen ? "M26 44C26 18 74 18 74 44C75 66 64 83 50 83C36 83 25 66 26 44Z" : "M26 44C26 18 74 18 74 44C74 65 63 80 50 80C37 80 26 65 26 44Z", o.hud) + e5(34, 62, 4.500, 3, "#e8705a", `opacity=".22"`) + e5(66, 62, 4.500, 3, "#e8705a", `opacity=".22"`) + (o.skjegg ? "" : "") + p5("M50 53q-3.500 6.500 1 7.500", "none", "rgba(90,40,25,.55)", 1.900) + o.foran + oyne + p5(`M35 ${rd(43 + (bryn < 0 ? bryn * .3 : -bryn * .5))}q5 ${rd(-2.5 - bryn * .3)} 9 ${bryn < 0 ? 1.500 : 0}M56 ${rd(43 + (bryn < 0 ? bryn * .3 + 1.5 : -bryn * .5))}q5 ${rd(-2.5 - bryn * .3)} 9 ${bryn < 0 ? -1.500 : 0}`, "none", navn === "Bergljot" ? "#a9adb8" : navn === "Sunniva" || navn === "Kasper" ? "#b98a3a" : S, 2.100) + munn + o.ekstra + i;
  return `<g transform="translate(${rd(x)} ${rd(y)}) scale(${snu ? -s : s} ${s})${snu ? " translate(-100 0)" : ""}">${b}</g>`;
};
const byste5 = (navn, o = {}) => ark5(100, 128, klipp5(r5(0, 0, 100, 128, "#000", 12), r5(0, 0, 100, 128, o.bg || "#dfe8f4") + folk5(navn, { y: 4, ...o })), o.maks || 120, o.alt || navn);
/* ---------- Hytta, fjellet og tingene ---------- */
// Fjellrekke: punktene er [x, y] på toppene og dalene
const rygg5 = (pkt, h, f, snoF) => { const d = "M" + pkt.map(q => q.join(" ")).join("L"); return p5(`${d}L${pkt[pkt.length - 1][0]} ${h}L${pkt[0][0]} ${h}Z`, f) + (snoF ? pkt.slice(1, -1).map((q, i) => { const a = pkt[i], b = pkt[i + 2]; if (q[1] > a[1] || q[1] > b[1]) return ""; const t = (r, k) => [q[0] + (r[0] - q[0]) * k, q[1] + (r[1] - q[1]) * k], v = t(a, .42), w = t(b, .42), m = (v[0] + w[0]) / 2, my = Math.max(v[1], w[1]); return p5(`M${q[0]} ${q[1]}L${v.map(rd).join(" ")}L${rd(m - (w[0] - v[0]) * .18)} ${rd(my - 8)}L${rd(m)} ${rd(my + 8)}L${rd(m + (w[0] - v[0]) * .18)} ${rd(my - 10)}L${w.map(rd).join(" ")}Z`, snoF); }).join("") : ""); };
// Stormbu: tømmerhytte med snø på taket. Origo er midt nede på veggen. Bredden er omtrent 240
const hytte5 = ({ lys = true, natt = true } = {}) => {
  const v = lys ? VARM : "#7e93b5", karm = natt ? "#f7ead0" : "#fff", stokk = Array.from({ length: 7 }, (_, i) => p5(`M-104 ${-8 - i * 11}H104`, "none", natt ? "#4a2415" : "#6b3620", 1.600)).join("");
  const vindu = (x, y, b, h) => (lys ? glod5(x + b / 2, y + h / 2, b * 1.350) : "") + r5(x - 3, y - 3, b + 6, h + 6, karm, 2) + r5(x, y, b, h, v, 1) + p5(`M${x + b / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + b}`, "none", karm, 2.400);
  return r5(-104, -82, 208, 82, natt ? TRE2 : TRE, 2) + p5("M-104 -82L0 -146L104 -82Z", natt ? "#5c2d1a" : "#7b4225") + stokk + r5(-111, -84, 9, 84, natt ? "#4a2415" : "#6b3620", 2) + r5(102, -84, 9, 84, natt ? "#4a2415" : "#6b3620", 2)
    + r5(46, -170, 22, 66, "#7d7f8c", 2) + r5(43, -174, 28, 7, "#5f6170", 2) + p5("M41 -174q16 -14 32 0z", SNO)
    + vindu(-84, -62, 44, 34) + vindu(48, -62, 40, 34) + vindu(-14, -116, 28, 20)
    + r5(-22, -66, 44, 66, natt ? "#33507e" : "#41639a", 2) + p5("M-22 -44H22M-22 -22H22", "none", natt ? "#263d63" : "#33507e", 2) + c5(15, -33, 2.500, "#e9c98a") + r5(-15, -84, 30, 13, "#e9d6b0", 2) + t5(0, -74, "STORMBU", { s: 6.200, f: "#4a2415", v: 800 })
    + p5("M-126 -74L0 -154L126 -74L118 -66C80 -88 60 -98 40 -112C20 -128 -20 -128 -40 -112C-64 -96 -84 -86 -118 -66Z", SNO) + p5("M-118 -66C-84 -86 -64 -96 -40 -112C-20 -128 20 -128 40 -112", "none", SNO3, 2, `opacity=".6"`);
};
// Rypa slik den er tegnet i hytteboka i 1967 og skåret inn i sleiva: løftet fot og tre tær for mye
const rypestrek5 = (f = BLEKK, w = 3) => p5("M16 44C6 42 4 36 2 32C10 32 14 30 18 24C22 16 32 14 40 18C46 22 46 30 54 34C68 40 86 42 98 50L122 46L112 56L120 62L98 62C90 74 72 82 54 80C36 78 22 66 20 50C20 48 18 45 16 44Z", "none", f, w) + c5(28, 27, 2.400, f) + p5("M22 17q6 -5 12 -1M50 52C62 48 78 52 86 62C74 68 58 66 50 52ZM60 57h12M64 62h12M56 80V100M56 100l-10 4M56 100l-3 7M56 100l5 6M56 100l11 3M56 100l-12 -3M72 78L78 90L70 98M70 98l-9 -1M70 98l-4 8M70 98l5 7M70 98l9 2", "none", f, w * .85);
const spor5 = (x, y, n, dx = 26, dy = 0, f = SNO3, s = 1) => Array.from({ length: n }, (_, i) => g5(x + i * dx, y + i * dy + (i % 2 ? 6 : -4) * s, s, p5("M0 0L9 -4M0 0L9 4M0 0L12 0M0 0L-4 0", "none", f, 2.600))).join("");
// Sleiva med innskjæringen
const sleiv5 = (o = {}) => g5(o.x || 0, o.y || 0, o.s || 1, p5("M92 34C110 28 330 26 420 30C430 31 430 47 420 48C330 52 110 52 92 46Z", "#b9793f") + p5("M100 45C200 50 330 50 420 46", "none", "#8b5526", 2.500) + e5(52, 40, 50, 32, "#b9793f") + e5(50, 38, 38, 22, "#8b5526") + e5(48, 41, 33, 17, "#a56a34") + (o.innskjaering === false ? "" : g5(180, 29, .19, rypestrek5("#4f2c12", 8)) + t5(224, 45, "1967", { s: 15, a: "start", f: "#4f2c12", v: 700, font: "Kildeserif,Georgia,serif" })) + c5(408, 39, 4, "#5e3515"), o.rot ? ` rotate(${o.rot})` : "");
// Hele scenen: hytta i snøen. natt, storm, folk i vinduet
const scene5 = (b, h, { natt = true, storm = false, spor = true, x = b * .5, y = h * .74, s = 1, nordlys = false, fro = 5, topp = 1, innhold = "" } = {}) => {
  const [d1, f1] = ton5(natt ? ["#0f1530", "#22305f", "#3d5288"] : storm ? ["#b9c6d8", "#d6dfeb", "#e9eff6"] : ["#8fc1ea", "#cfe5f6", "#eef6fc"]), [d2, f2] = ton5(natt ? ["#c3d3ea", "#8ea5cb"] : ["#ffffff", "#d9e6f3"]), r = slump5(fro);
  const topper = (y0, n, hoy, ro) => { const q = slump5(ro), l = [[-20, y0]]; for (let i = 0; i < n; i++) { const X = (i + .5) * b / n; l.push([rd(X + (q() - .5) * b / n * .4), rd(y0 - hoy * (.55 + q() * .45))]); if (i < n - 1) l.push([rd((i + 1) * b / n), rd(y0 - hoy * .15 * q())]); } l.push([b + 20, y0]); return l; };
  return d1 + d2 + klipp5(r5(0, 0, b, h, "#000", 10), r5(0, 0, b, h, f1)
    + (natt && !storm ? Array.from({ length: Math.round(b / 9) }, () => c5(r() * b, r() * h * .5, .6 + r() * 1.300, "#fff", `opacity="${rd(.4 + r() * .6)}"`)).join("") : "")
    + (nordlys ? [["#58d8a5", 0], ["#7be0c0", 26], ["#8f7bd8", 54]].map(([f, k], i) => p5(`M${-20} ${h * .2 + k}C${b * .2} ${h * .02 + k} ${b * .4} ${h * .34 + k} ${b * .62} ${h * .14 + k}S${b * .9} ${h * .2 + k} ${b + 20} ${h * .06 + k}`, "none", f, 26 - i * 5, `opacity=".28"`)).join("") : "")
    + rygg5(topper(h * .74, 4, h * .46 * topp, fro + 11), h, natt ? "#2b3c70" : storm ? "#c3cfdf" : "#8ba6c9", natt ? "#8fa6d0" : "#f4f8fc") + rygg5(topper(h * .8, 3, h * .32 * topp, fro + 31), h, natt ? "#33477f" : storm ? "#b4c2d6" : "#6f8db5", natt ? "#b2c5e4" : "#ffffff")
    + p5(`M-10 ${h * .76}C${b * .2} ${h * .68} ${b * .36} ${h * .74} ${b * .5} ${h * .735}S${b * .82} ${h * .68} ${b + 10} ${h * .77}V${h + 10}H-10Z`, f2)
    + g5(x, y, s, hytte5({ natt, lys: natt || storm }) + p5("M-150 8C-120 -16 -96 -10 -84 2C-60 8 -40 -6 -20 2C10 8 40 2 70 -2C92 -14 124 -14 156 8C120 20 60 16 0 18C-60 16 -120 20 -150 8Z", natt ? "#dbe6f5" : "#ffffff"))
    + (natt ? glod5(x - 60 * s, y + 24 * s, 60 * s, VARM, .35) + glod5(x + 66 * s, y + 24 * s, 56 * s, VARM, .35) : "")
    + (spor ? spor5(b * .1, h * .94, Math.round(b / 46), 24, -h * .009, natt ? "#6f87b3" : "#9fb4d0", Math.max(.8, s * .8)) : "") + innhold
    + (storm ? snofall5(b * 1.1, h, Math.round(b * h / 900), fro, 34) : ""));
};
/* ---------- Papir: hytteboka, lapper og skjermer ---------- */
const HAND5 = `"Segoe Print","Bradley Hand",Kildeserif,Georgia,serif`;
// En side i hytteboka. linjer: tekst, eller { t, s, f, a, x }. figur legges over
const bokark5 = (linjer, { b = 460, dato = "", figur = "", h, s = 17, lh = 30, alt, gulnet = false, maks } = {}) => { if (dato) linjer = ["", ...linjer]; const H = h || 74 + linjer.length * lh; return ark5(b, H, r5(6, 8, b - 10, H - 12, "rgba(30,30,60,.16)", 6) + r5(2, 2, b - 10, H - 12, gulnet ? "#f4e6c6" : PAP, 6) + Array.from({ length: Math.floor((H - 52) / lh) }, (_, i) => p5(`M18 ${54 + i * lh}H${b - 26}`, "none", gulnet ? "#dcc79a" : "#cfdcec", 1.200)).join("") + p5(`M46 2V${H - 10}`, "none", "#e8a79c", 1.400) + (dato ? t5(b - 26, 34, dato, { s: 14, a: "end", f: "#8a5a3c", v: 600 }) : "") + linjer.map((l, i) => { const o = typeof l === "string" ? { t: l } : l; return t5(o.x || (o.a === "end" ? b - 28 : 56), 54 + i * lh - 7, o.t, { s: o.s || s, a: o.a || "start", f: o.f || BLEKK, v: 600, font: "Kildeserif,Georgia,serif", kurs: true }); }).join("") + figur, maks || b, alt); };
// Rundt bordet: byster bak et langt bord, med lampe, bok og sleiv. navn: [["Ylva", "glad"], …]
const bordet5 = (navn, { b = 760, h = 330, ting = "", sleiva = -1, natt = true, merket = false } = {}) => {
  const n = navn.length, s = Math.min(1.250, (b - 30) / n / 92), dx = (b - 20) / n, y0 = h - 78 - 118 * s, [d, f] = ton5(["#5a331f", "#7d4a2b"]), [d2, f2] = ton5(["#c98d4f", "#a96f38"]);
  return ark5(b, h, d + d2 + klipp5(r5(0, 0, b, h, "#000", 12), r5(0, 0, b, h, f) + Array.from({ length: 6 }, (_, i) => p5(`M0 ${28 + i * 38}H${b}`, "none", "#4a2716", 2.500, `opacity=".6"`)).join("")
    + r5(b * .5 - 62, 22, 124, 74, "#e9d6b0", 4) + r5(b * .5 - 55, 29, 110, 60, natt ? NATT : "#cfe0f2", 2) + snofall5(110, 60, 34, 9, 12).replace(/^/, `<g transform="translate(${b * .5 - 55} 29)">`) + "</g>" + p5(`M${b * .5} 29V89M${b * .5 - 55} 59H${b * .5 + 55}`, "none", "#e9d6b0", 4)
    + glod5(b * .5, 150, 230, VARM, .4) + navn.map(([m, mine], i) => folk5(m, { x: 10 + dx * (i + .5) - 50 * s, y: y0, s, mine, blikk: i < n / 2 - .5 ? 1 : i > n / 2 - .5 ? -1 : 0 })).join("")
    + r5(-10, h - 82, b + 20, 90, f2) + p5(`M0 ${h - 82}H${b}`, "none", "#e3b071", 4) + p5(`M0 ${h - 40}H${b}M0 ${h - 16}H${b}`, "none", "#8f5b2c", 1.600, `opacity=".6"`)
    + ting + (sleiva >= 0 ? sleiv5({ x: 10 + dx * (sleiva + .5) - 90, y: h - 74, s: .46, innskjaering: merket }) : ""))); };
const skaal5 = (x, y, f = "#dfe6ef") => e5(x, y + 10, 26, 6, "rgba(40,20,10,.35)") + p5(`M${x - 26} ${y - 6}C${x - 24} ${y + 14} ${x + 24} ${y + 14} ${x + 26} ${y - 6}Z`, f) + e5(x, y - 6, 26, 7, "#fff") + e5(x, y - 5, 21, 5, "#e7d3a6");
const lykt5 = (x, y, s = 1) => g5(x, y, s, glod5(0, -30, 70, VARM, .8) + r5(-13, -4, 26, 7, "#3a3f55", 2) + r5(-11, -44, 22, 40, "#ffe9b0", 4) + p5("M0 -10C-6 -16 -3 -24 0 -32C4 -24 6 -16 0 -10Z", "#f28a2b") + r5(-13, -50, 26, 7, "#3a3f55", 2) + p5("M-10 -50C-10 -66 10 -66 10 -50", "none", "#3a3f55", 2.500));
const bok5 = (x, y, s = 1) => g5(x, y, s, e5(0, 6, 62, 7, "rgba(40,20,10,.35)") + p5("M-58 -4L0 2L58 -4V4L0 11L-58 4Z", "#8a3a2a") + p5("M-55 -8C-36 -16 -14 -14 0 -4C14 -14 36 -16 55 -8V0C36 -7 14 -6 0 3C-14 -6 -36 -7 -55 0Z", PAP) + p5("M-46 -8q18 -6 38 1M8 -7q18 -7 38 -1M0 -4V3", "none", "#b7bfd2", 1.400));
// Hunden Muohta, liggende
const hund5 = (x, y, s = 1) => g5(x, y, s, e5(4, 34, 74, 7, "rgba(20,20,40,.18)") + p5("M-64 32C-70 6 -44 -8 -14 -6C14 -8 52 -6 62 14C68 26 64 34 56 34H-58Z", "#23222e") + p5("M44 6C74 -8 88 6 76 20C70 28 58 24 60 16C48 20 42 14 44 6Z", "#fff") + p5("M-34 34C-38 18 -22 12 -10 20C-2 26 -2 34 -6 34Z", "#fff") + p5("M-86 6C-92 -14 -80 -30 -62 -30C-42 -30 -34 -14 -38 2C-42 16 -56 20 -66 20C-78 20 -84 16 -86 6Z", "#23222e") + p5("M-80 -20L-82 -44L-64 -30ZM-44 -28L-40 -46L-56 -31Z", "#23222e") + p5("M-66 -26C-70 -12 -84 0 -86 8C-84 18 -76 21 -66 20C-56 20 -50 14 -52 6C-56 -4 -62 -12 -62 -26Z", "#fff") + c5(-76, -9, 2.700, "#17151f") + c5(-53, -9, 2.700, "#e9e4d4") + c5(-53, -9, 1.900, "#17151f") + e5(-72, 5, 4.500, 3.400, "#17151f") + p5("M-72 9v4q-4 4 -8 1M-72 13q4 4 8 1", "none", "#17151f", 1.600));
/* ---------- Hjelpere til teksten ---------- */
const O = (grad, sp, svar, mer = {}) => ({ grad, sp, svar, ...mer });
// Modelltekst med kommentarer i margen: [[tekst, kommentar], …]
const marg5 = (rader, tittel, t) => ({ f: `<div style="text-align:left;border:1.5px solid var(--strek);border-radius:6px;padding:.7em .9em">${tittel ? `<p style="margin:0 0 .5em;font-family:var(--bhode);font-weight:750;font-size:1.12em">${T(tittel)}</p>` : ""}${rader.map(([x, k], i) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13em),1fr));gap:.1em 1.1em;padding:.3em 0;break-inside:avoid"><div style="margin:0">${T(x)}</div>${k ? `<div style="border-left:3px solid var(--f);padding-left:.7em;font-family:var(--bhode);font-size:.84em;line-height:1.4;align-self:start"><b style="color:var(--f)">${i + 1}</b>&ensp;${T(k)}</div>` : "<div></div>"}</div>`).join("")}</div>`, t });
// Lapp eller skilt på veggen
const lapp5 = (tittel, linjer, liten) => `<div style="text-align:left;break-inside:avoid;max-width:33em;margin:6px auto 0;background:${PAP};color:${TX5};border:2px solid #b98d58;border-radius:5px;padding:.9em 1.2em;box-shadow:0 5px 5px -2px rgba(40,30,20,.3)"><p style="text-align:center;font-family:var(--bhode);font-weight:800;letter-spacing:.04em;margin:0 0 .5em;font-size:1.12em">${T(tittel)}</p>${linjer.map(l => `<p style="margin:.28em 0;padding-left:1.5em;text-indent:-1.5em">${T(l)}</p>`).join("")}${liten ? `<p style="margin:.8em 0 0;font-size:.8em;line-height:1.4">${T(liten)}</p>` : ""}</div>`;
// Ord i fargede felt på rad: [[ord, farge, navn], …]
const felt5 = (l, t) => { let x = 0; const deler = l.map(([o, f, n]) => { const b = Math.max(String(o).length * 10.6 + 20, String(n || "").length * 7.6 + 8), s = r5(x + 1, 6, b - 4, 34, `var(--${f}, ${FARGE[f] || f})`, 6, `opacity=".22"`) + r5(x + 1, 6, b - 4, 34, "none", 6, `stroke="${FARGE[f] || f}" stroke-width="2"`) + F.tx(x + b / 2 - 1, 29, o, { s: 17.500 }) + (n ? F.tx(x + b / 2 - 1, 58, n, { s: 12.500, v: 600 }) : ""); x += b; return s; }).join(""); return F.svg(rd(x), l.some(q => q[2]) ? 66 : 46, deler, { alt: t || "", maks: x }); };
const V = { NATT, SNO, SNO2, SNO3, VARM, TRE, TRE2, PAP, BLEKK, TX5, p5, c5, e5, r5, g5, t5, ark5, ton5, glod5, klipp5, slump5, snofall5, FOLK5, folk5, byste5, rygg5, hytte5, rypestrek5, spor5, sleiv5, scene5, bokark5, bordet5, skaal5, lykt5, bok5, hund5, O, marg5, lapp5, felt5 };
const forside5 = () => { const b = 700, h = 770; return ark5(b, h, scene5(b, h, { nordlys: true, topp: .72, s: 1.5, x: 352, y: 535, spor: false, innhold:
  // hoder i vinduene
  [[-62, 0], [62, 1], [78, 1]].map(([x, k]) => c5(352 + x * 1.5, 535 - 40 * 1.5, 11, "#5a2c18") + p5(`M${352 + x * 1.5 - 17} ${535 - 43}q17 -22 34 0z`, "#5a2c18")).join("")
  + spor5(300, 752, 9, 22, -18, "#5c78ab", 1.350) + F.dyr("rypevinter", { x: 452, y: 590, b: 190, snu: true, skygge: false }) }), b, "Ei tømmerhytte med lys i vinduene på et mørkt og snødekt fjell. Ei hvit rype har satt spor i snøen foran hytta."); };
bok("norsk-5", {
  navn: "Norsk 5", under: "Innesnødd på Stormbu", fag: ["lesing", "skriving"], trinn: 5, sett: ["norsk-7"], tegn: ["dyr"],
  om: `Seks elever og en lærer skal sove én natt på fjellhytta Stormbu. Så begynner det å ule i pipa. De blir der i åtte dager.\n\nPå hytta finnes det 23 bøker, en vedovn, ei sleive som gir ordet til den som holder den, og en regel på veggen: Den som sover her, skriver her. I hytteboka fra 1967 mangler det et navn.\n\nNorsk 5 samler lesing, skriving, muntlig og nynorsk. Her er fortellinger, sagn, dikt, fagtekster, skuespill, tegneserie og leserinnlegg, med regler, eksempler, modelltekster og oppgaver på fem nivåer. Hvert kapittel er én dag i stormen, og hvert kapittel slutter med din egen side i hytteboka.`,
  ord: {
    adjektiv: "Et ord som sier hvordan noe er: kald, gul, modig.", anmeldelse: "En tekst som beskriver og vurderer ei bok, en film eller et spill.", avsnitt: "En del av en tekst som handler om én ting. Mellom avsnittene er det ny linje og ofte litt luft.", bindebokstav: "En e eller en s mellom to ord som er satt sammen: hyttebok, arbeidsdag.", bindeord: "Et ord som knytter setninger sammen: og, men, fordi, derfor, etterpå.",
    bokstavelig: "Akkurat slik ordene sier det, uten bilder eller spøk.", bokstavrim: "Ord som hører sammen og begynner på samme lyd: hus og hjem.", dekning: "At mobilen får signal. Uten dekning kan du ikke ringe.", dialekt: "Måten folk snakker på i et område.", diftong: "To vokaler som glir sammen i én lyd: ei, au, øy.",
    dysleksi: "Lese- og skrivevansker. Har ikke noe med hvor smart du er, å gjøre.", egennavn: "Navn på en bestemt person eller et bestemt sted: Linh, Stormbu.", endelse: "Den siste delen av et ord, som gir ny betydning eller bøyer ordet: håpløs, stjerner.", fagtekst: "En tekst som forklarer noe som er sant.", fonn: "En stor haug av snø som vinden har samlet.",
    fornorsking: "At staten prøvde å få samer og kvener til å bruke bare norsk.", forstavelse: "En liten del foran ordet som endrer betydningen: uvær, mislykkes.", forteller: "Den som fører ordet i en fortelling. Det er ikke alltid det samme som forfatteren.", fortellersynsvinkel: "Hvem vi følger i en fortelling, og hva den personen vet og ser.", glør: "Rødglødende biter av ved som er igjen når flammene er borte.",
    gradbøying: "Å bøye adjektiv for å sammenligne: høy, høyere, høyest.", grunnform: "Verbet slik det står med å foran: å skrive, å fyre.", hyttebok: "Bok på ei hytte der gjestene skriver hvem de er, og hva de har opplevd.", høydepunkt: "Det mest spennende stedet i en fortelling.", innledning: "Den første delen av en tekst. Den sier hva teksten handler om.",
    intervju: "En samtale der den ene spør for å få vite noe.", joik: "En gammel samisk sangform. Man joiker en person, et dyr eller et sted.", kilde: "Stedet du har opplysningene fra: ei bok, en person, en nettside.", kommentar: "Noe du sier eller skriver om noe andre har laget.", komparativ: "Midterste form av adjektivet: kaldere, mer spennende.",
    konsonant: "Alle bokstaver som ikke er vokaler: b, k, m, t …", kriterium: "En ting du vurderer en tekst etter, for eksempel tydelig start. Flere kalles kriterier.", lafte: "Å bygge vegger av tømmer der stokkene griper i hverandre i hjørnene.", leserinnlegg: "En tekst i avisen der en leser sier meningen sin og prøver å overbevise andre.", lydord: "Et ord som ligner på lyden det beskriver: plopp, plipp.",
    mellomtittel: "En liten overskrift inni en tekst.", miljø: "Stedet og tiden en fortelling foregår i.", motargument: "En grunn som taler imot det du mener.", målestokk: "Viser hvor langt noe på kartet er i virkeligheten.", målform: "Bokmål eller nynorsk.",
    nærlese: "Å lese nøye, ord for ord.", nøkkelord: "Et av de viktigste ordene i en tekst.", oppfordring: "Å be noen gjøre noe: Kom på møtet!", oppsummering: "Det viktigste i en tekst, kort og med egne ord.", oversetter: "En som skriver en tekst på nytt på et annet språk.",
    palindrom: "Et ord som er likt forfra og bakfra: Anna, radar.", personvern: "Retten til å bestemme over opplysninger og bilder av deg selv.", preposisjon: "Et ord som ofte sier hvor noe er: på, under, mellom.", presens: "Verbet i nåtid: går, blåser.", preteritum: "Verbet i fortid: gikk, blåste.",
    pronomen: "Et ord som står i stedet for et navn: jeg, hun, de.", påstand: "Det du mener, sagt i én setning.", rammefortelling: "En fortelling der noen forteller andre fortellinger.", refreng: "Den delen av en sang som kommer igjen og igjen.", register: "Liste bakerst i ei bok. Den viser hvilken side ordene står på.",
    rekvisitt: "En ting som brukes på scenen.", replikk: "Det en person sier.", rim: "Ord som låter likt på slutten: hus, mus.", rytme: "Takten i en tekst når du leser den høyt.", sagn: "En kort fortelling som er knyttet til et bestemt sted eller en person, og som folk har trodd på.",
    sammenligning: "Å si at noe er som noe annet: sterk som en bjørn.", sceneanvisning: "Beskjed til skuespillerne om hva de skal gjøre.", setningsledd: "En del av en setning, for eksempel subjektet eller verbalet.", sidemål: "Den målformen du ikke skriver til vanlig.", skare: "Et hardt lag oppå snøen.",
    skarre: "Å lage r-lyden bak i halsen.", skjønnlitteratur: "Diktede tekster: romaner, eventyr, dikt.", skredfare: "Fare for at store mengder snø løsner og raser ned.", skumlese: "Å la øynene gli raskt over en tekst for å se hva den handler om.", sleiv: "Stor treskje til å røre i gryta med.",
    snakkeboble: "Boble i en tegneserie med det en person sier.", spenningskurve: "En tegning av hvordan spenningen stiger og faller i en fortelling.", spjeld: "En plate i pipa som kan åpnes og stenges.", stamme: "Å ha en tale der lyder stopper opp eller gjentas.", stavelse: "En del av et ord med én vokal: hyt-te-bok.",
    stikkord: "Ett eller noen få ord som hjelper deg å huske noe.", subjekt: "Den eller det som gjør noe i setningen.", substantiv: "Navn på ting, dyr, personer og steder: ovn, rype, Idris.", superlativ: "Den høyeste formen av adjektivet: kaldest, mest spennende.", søkeord: "Ordene du skriver når du leter på nettet.",
    tegnforklaring: "Forklarer hva tegnene og fargene på et kart betyr.", temasetning: "Setningen som sier hva et avsnitt handler om. Den står ofte først.", tidsuttrykk: "Ord som sier når noe skjer: i går, etter hvert.", tone: "Stemningen i en tekst: morsom, alvorlig, vennlig.", utkast: "Den første utgaven av en tekst, før du retter og forbedrer den.",
    utsnitt: "Hvor mye av noe vi får se i et bilde: total, halvnær eller nær.", vendepunkt: "Stedet i en fortelling der noe snur.", verb: "Et ord for noe noen gjør, eller noe som skjer: går, blåser.", verbal: "Verbet i setningen, slik det er brukt der.", verdi: "Noe folk synes er viktig, for eksempel ærlighet eller mot.",
    vers: "En del av et dikt eller en sang, med luft før og etter. Kalles også strofe."
  },
  forside: forside5
}, () => [
  /* ================= Kapittel 1 ================= */
  {
    navn: "Det er ingen skam å snu",
    laer: ["Bruke lesestrategier før, mens og etter at du leser", "Velge om du skal skumlese, letelese eller nærlese", "Finne opplysninger i oppslag og bruksanvisninger, også unntakene", "Skrive hele setninger og sette punktum på riktig sted", "Lytte til andre og bygge videre på det de sier"],
    inn: [
      { les: "Dag 1", av: "Mandag 15. februar", f: ark5(760, 330, scene5(760, 330, { natt: false, storm: true, s: .95, fro: 8, spor: false, innhold: [["#d99a1f", 96, 286], ["#2f78b8", 140, 282], ["#7a4bb3", 182, 279], ["#3f9a5b", 224, 277], ["#c8372d", 264, 275], ["#4f8f94", 302, 274], ["#d8622a", 48, 292]].map(([f, x, y], i) => g5(x, y, i === 6 ? .92 : .72, e5(0, 2, 16, 3, "#b7c6dc") + p5("M-22 2H24", "none", "#4a3a30", 2.500) + p5("M-6 0L-4 -16M6 0L3 -16", "none", "#2b2f49", 5) + r5(-9, -40, 18, 27, f, 6) + r5(-17, -38, 9, 20, "#20243c", 4) + c5(1, -47, 7.500, "#f0c9a6") + p5("M-7 -48Q1 -60 9 -48Z", f) + p5("M8 -32L16 -22M16 -30V2", "none", "#4a3a30", 2))).join("") }), 760, "Sju skiløpere på rekke nærmer seg ei hytte mens snøen driver"), t: "Stormbu, 1142 meter over havet, mandag ettermiddag.",
        tekst: `«En halvtime igjen», sa Herman.

Det hadde han sagt for en halvtime siden også. Seks elever fra 5B gikk på ski etter hverandre over Vindskaret, og læreren gikk sist. De skulle sove én natt på Stormbu og ta bussen hjem dagen etter. Over dem var himmelen blå. I vest lå det en grå strek.

Idris stoppet og så på klokka si, den med trykkmåler. «Lufttrykket faller», sa han. «Fort.»

«Vi er snart framme», sa Herman.

Idris gikk videre. Men han så på klokka to ganger til.

Da hytta endelig dukket opp, var den grå streken blitt til en vegg. Vinden kom først som et lite dytt i ryggen. Så kom den som ei hånd som ville ha dem bort. På trappa sto ei dame i rutete skjorte og telte dem høyt. «Fem, seks, og en lærer. Bra. Inn med dokker, og lat att døra!»

Hun het Bergljot og passet hytta. Ved bordet satt det allerede en gjest, Risten, med hunden Muohta på føttene. Hun skulle også videre dagen etter.

På veggen i gangen hang husreglene. «Les høgt for de andre, du», sa Bergljot til Ylva. Brillene satt i panna hennes. «Æ har hørt dem før.»

Ylva leste. Den første regelen sto med større bokstaver enn de andre: *Den som sover her, skriver her.*

«Det gjelder ikke meg», sa Kasper. «Jeg har vondt i hånda.» Han holdt opp den venstre. Så kom han på noe og holdt opp den høyre.

«Det gjeld alle», sa Bergljot og snudde seg mot gryta.

Linh gikk rundt med mobilen i været. «Ingen dekning. Ikke én strek.»

«D-det b-b...» begynte Mattis.

«Brenner?» sa Kasper. «Blir suppe?»

Mattis så ned i golvet. Bergljot la fra seg sleiva. «La kar'n få snakk ferdig», sa hun.

Det ble stille. «Det b-blåser opp», sa Mattis.

Klokka seks knitret det i radioen. «Stormbu, her er Røde Kors i Austdalen. Det blir full storm fra i natt, og den varer i flere dager. Ingen går ut fra hytta før vi sier fra. Vi ringer hjem til alle sammen.»

Herman satte seg. «Jeg så den streken», sa han til elevene. «Jeg burde ha snudd da vi spiste lunsj. Det er ingen skam å snu, det står i fjellvettreglene. Men jeg syntes det var litt flaut.»

Bergljot åpnet en luke i golvet. Der nede var det hyller med havregryn, erter og brunost, og ved helt til veggen. «Det rekk te mars», sa hun.

Så begynte det å ule i pipa.` },
      { tenk: "Hvor mange mennesker skal sove på Stormbu denne natta?", svar: "Ni: seks elever, Herman, Bergljot og Risten. (Hunden kommer i tillegg.)" },
      { tenk: "Kasper sier at han har vondt i hånda. Tror du på det? Hva i teksten er beviset?", svar: "Det er neppe sant. Han holder først opp den ene hånda og så den andre. Han vil slippe å skrive.", linjer: 2 },
      { tenk: "Hvorfor kan det være flaut å snu, selv når det er det kloke? Finn et eksempel fra noe annet enn fjellet.", svar: "Du svarer selv. For eksempel: å si at man ikke tør å hoppe fra femmeteren når alle ser på, eller å slutte i en lek som er blitt farlig." }
    ],
    del: [
      {
        navn: "Les med hodet på", ferd: ["l5-strategier"], antall: 1,
        inn: [
          `Du kan lese høyt og pent og likevel ikke ha fått med deg et eneste ord. Øynene gjorde jobben, men hodet var et annet sted. Det skjer med alle. Forskjellen på en trent og en utrent leser er at den trente **merker** det, stopper og gjør noe.

Det du gjør med vilje for å forstå en tekst, kalles en **lesestrategi**. Strategiene hører til på tre tidspunkter: før, mens og etter.`,
          { tab: [["Når", "Hva du gjør", "Hvorfor det virker"], ["**Før**", "Les overskriften, se på bildene, og spør: Hva vet jeg om dette fra før? Hva lurer jeg på?", "Hjernen henger nye ting på knagger den har fra før."], ["**Mens**", "Lag bilder i hodet. Stopp etter hvert avsnitt. Gjett hva som kommer. Gå tilbake når noe skurrer.", "Du oppdager med en gang at du har mistet tråden."], ["**Etter**", "Fortell teksten med egne ord. Fikk du svar på det du lurte på?", "Det du kan si med egne ord, husker du."]], t: "Tre tidspunkter, tre slags hjelp" },
          `### En overskrift er et løfte
Overskriften lover noe om det som kommer. Lag et spørsmål av den før du leser videre. Da leser du for å finne et svar, og det er lettere enn å lese bare for å bli ferdig.

I hylla på Stormbu fant Linh et hefte om hytta. Den første teksten har en overskrift som roper på et spørsmål. Finn spørsmålet ditt før du leser.`,
          { les: "Huset som ble bygd to ganger", av: "Fagtekst fra heftet «Stormbu gjennom hundre år»", tekst: `Stormbu er bygd to ganger. Den første gangen sto hytta på et jorde nede i Austdalen, sommeren 1923. Tømmerfolkene laftet veggene av grove stokker, la på taket for å se at det passet, og gikk en runde rundt huset. De var fornøyde. Så rev de alt sammen.

Slik var planen hele tiden. Oppe på Vindskaret vokser det ikke trær, og det fantes ingen vei dit. Huset måtte fraktes i biter, og det gikk bare om vinteren, når hester kunne dra stokkene på slede over snøen. Derfor hogg de et merke i hver eneste stokk før de plukket veggene fra hverandre. To streker betydde andre rad nedenfra. Et kryss betydde nordveggen.

Hele vinteren gikk tre hester opp og ned. I juli 1924 ble hytta satt sammen igjen på fjellet, på bare elleve dager. Merkene kan du se ennå. De sitter i enden av stokkene, rett ved døra.` },
          `Slik gikk det for seg i hodet til Linh mens hun leste. Hun gjør ikke noe vanskelig. Hun bare stopper litt oftere enn hun pleier.`,
          { tab: [["Linh leser", "Linh tenker"], ["Overskriften", "Hvorfor to ganger? Brant den første?"], ["«Så rev de alt sammen.»", "Hæ? De var jo fornøyde. Det må ha vært en grunn. Jeg leser videre."], ["«… bare om vinteren, når hester kunne dra …»", "Å! Det er lettere å dra tunge ting på snø. Jeg ser for meg sleden."], ["«laftet»", "Det ordet kan jeg ikke. Det handler om stokker og vegger, så det er vel en måte å bygge på."], ["«Et kryss betydde nordveggen.»", "Som en bruksanvisning! Nå skjønner jeg hvorfor de klarte det på elleve dager."]], t: "Det som skjer mellom øyet og boka" },
          { regel: "**Slik lager du en oppsummering:**\n\n1. Ta med det viktigste fra *hele* teksten, ikke bare fra begynnelsen.\n2. Stryk alt teksten klarer seg uten.\n3. Bruk dine egne ord, og hold deg til én til tre setninger.", navn: "Oppsummering" },
          { eks: "Tre elever oppsummerte «Huset som ble bygd to ganger». Hvilken oppsummering er best?\n\n- **Kasper:** Det var tre hester.\n- **Ylva:** Teksten handler om å bygge hus i gamle dager.\n- **Idris:** Stormbu ble først bygd nede i dalen, merket stokk for stokk og revet. Så ble den fraktet opp med hest om vinteren og satt sammen igjen på fjellet.", los: ["Kaspers er **for smal**. Hestene er med i teksten, men de er en detalj.", "Ylvas er **for vid**. Den kunne stått under hundre andre tekster.", "Idris har med både hva som skjedde, hvordan og i hvilken rekkefølge. Den dekker hele teksten, og **den er best**."] },
          { feil: "Mange tror at en god leser aldri stopper og aldri leser noe om igjen.", rett: "De beste leserne går ofte tilbake. De merker at noe ikke henger sammen, og leser setningen en gang til. Det er bare den som ikke følger med, som aldri har noe å gå tilbake til." }
        ],
        oppg: [
          O(1, "Hvilke av disse tingene kan du gjøre **før** du leser en tekst?\n\na) se på bildene b) fortelle teksten med egne ord c) lage et spørsmål av overskriften d) tenke på hva du vet om emnet", "a, c og d. Å fortelle teksten med egne ord gjør du etterpå."),
          O(1, "Hvorfor hogg tømmerfolkene merker i stokkene?", "For å vite hvor hver stokk skulle stå da hytta ble satt sammen igjen på fjellet."),
          O(2, "Lag ett spørsmål til hver overskrift.\n\na) Dyret som sover i ti minutter om gangen\n\nb) Da havet ble borte\n\nc) Ikke kast bananskallet!", "For eksempel: a) Hvilket dyr er det, og hvorfor sover det så lite? b) Hvor ble vannet av? c) Hva kan skallet brukes til?", { linjer: 3 }),
          O(2, "Hvorfor ble stokkene fraktet om vinteren og ikke om sommeren? Svar med en hel setning.", "De ble fraktet om vinteren fordi hestene kunne dra dem på slede over snøen, og det fantes ingen vei.", { linjer: 2 }),
          O(3, "En elev oppsummerer slik: «Hytta ble satt sammen på elleve dager.» Er oppsummeringen for smal, for vid eller passe? Forklar.", "For smal. Den tar bare med slutten, og sier ingenting om at hytta først ble bygd i dalen, merket og revet.", { linjer: 2 }),
          O(4, "Les teksten under. Skriv en oppsummering på høyst to setninger.\n\n*Under gulvet på Stormbu ligger det en gang på tolv meter. Den går fra kjelleren til vedskjulet. Den første verten gravde den i 1931, etter en vinter da snøen lå så høyt at han ikke kom seg ut etter ved på to dager. I dag står det syltetøy der inne. Men er døra blokkert, kan gangen fortsatt brukes.*", "For eksempel: Under Stormbu er det en gang til vedskjulet, som verten gravde etter å ha vært sperret inne av snø. Den brukes mest til syltetøy nå, men virker ennå.", { linjer: 3 }),
          O(5, "Du skal lære en i tredje klasse å lese en vanskelig tekst. Skriv tre råd, og forklar hvorfor hvert av dem hjelper.", "For eksempel: Stopp etter hvert avsnitt, for da merker du om du har mistet tråden. Les overskriften først, for da vet du hva du skal se etter. Spør hva et ord kan bety ut fra resten av setningen, for da slipper du å stå fast.", { linjer: 7 })
        ]
      },
      {
        navn: "Fort, sakte eller på jakt", ferd: ["l5-lesemaate"], antall: [0, 1, 1, 0, 0],
        inn: [
          `Det er 23 bøker på Stormbu, og de skulle vare i flere dager. Sunniva leste en krim om natta med hodelykt. Idris lette etter ordet *lavtrykk* i et leksikon. Ylva sto foran hylla og prøvde å finne ut hvilken bok hun hadde lyst på. Alle tre leste, men de leste på hver sin måte.

Det er **målet ditt** som bestemmer hvor fort du skal lese. Spør: Hva skal jeg bruke dette til?`,
          { rad: [
            { f: ark5(200, 150, r5(30, 8, 140, 134, PAP, 6, `stroke="#c9b893" stroke-width="2"`) + Array.from({ length: 9 }, (_, i) => r5(44, 22 + i * 13, [112, 96, 108, 60, 112, 104, 90, 112, 50][i], 5, "#c7cede", 2)).join("") + p5("M40 24C100 20 160 24 158 30C150 48 60 62 46 76C80 84 150 78 156 92C120 110 70 112 56 134", "none", FARGE.oransje, 4) + p5("M50 122L55 136L68 128", "none", FARGE.oransje, 4)), t: "**Skumlese:** Øynene glir over siden. Du vil vite hva teksten handler om." },
            { f: ark5(200, 150, r5(30, 8, 140, 134, PAP, 6, `stroke="#c9b893" stroke-width="2"`) + Array.from({ length: 9 }, (_, i) => r5(44, 22 + i * 13, [112, 96, 108, 60, 112, 104, 90, 112, 50][i], 5, "#c7cede", 2)).join("") + r5(92, 84, 40, 9, FARGE.rod, 2) + `<circle cx="112" cy="88" r="27" fill="#bfe0f7" fill-opacity=".45" stroke="${FARGE.bla}" stroke-width="5"/>` + p5("M132 108L160 138", "none", FARGE.bla, 9)), t: "**Letelese:** Du er på jakt etter én ting og hopper over resten." },
            { f: ark5(200, 150, r5(30, 8, 140, 134, PAP, 6, `stroke="#c9b893" stroke-width="2"`) + Array.from({ length: 9 }, (_, i) => r5(44, 22 + i * 13, [112, 96, 108, 60, 112, 104, 90, 112, 50][i], 5, "#c7cede", 2) + (i < 6 ? p5(`M42 ${30 + i * 13}H${44 + [112, 96, 108, 60, 112, 104][i]}`, "none", FARGE.gronn, 3) : "")).join("") + p5("M142 92l7 5M142 92l7 -5", "none", FARGE.gronn, 0)), t: "**Nærlese:** Hver linje, hvert ord. Du vil forstå alt." }
          ], t: "Tre måter å bruke øynene på" },
          `### Skumlese
Når du skumleser, ser du på overskriften, mellomtitlene, bildene og den første setningen i hvert avsnitt. Det tar et halvt minutt. Etterpå vet du om teksten er noe for deg, men du kan ikke svare på detaljer. Ylva skumleste baksiden av ni bøker før hun valgte.

### Letelese
Når du leteleser, vet du allerede hva du er ute etter: et navn, et klokkeslett, et tall. Du ser for deg hvordan det ser ut, og lar øynene lete etter akkurat den formen. Leter du etter et årstall, leter du etter fire siffer. Leter du etter et navn, leter du etter stor bokstav.

### Nærlese
Når du nærleser, går du sakte. Det gjør du når det er farlig å ta feil, når noe er vanskelig, eller når språket er så godt at du vil smake på det. En oppskrift, en matteoppgave og et dikt skal nærleses. Det samme gjelder lappen på medisinflaska.`,
          { eks: "Hvilken måte passer?\n\na) Du skal finne ut når bussen går.\n\nb) Du skal følge en instruks for å tenne i vedovnen.\n\nc) Du har fått låne fem blader og lurer på hvilket du skal begynne med.", los: ["a) **Letelese.** Du trenger ett klokkeslett. Resten av rutetabellen er ikke viktig for deg.", "b) **Nærlese.** Hopper du over ett steg, kan rommet fylles av røyk.", "c) **Skumlese.** Du skal bare finne ut hva bladene handler om."] },
          `### Når teksten er lang
Å lese lenge er noe du trener opp, akkurat som å gå langt på ski. Tretten sider på én kveld kan være for mye første gang og for lite en måned senere. Disse grepene hjelper:

- Bestem på forhånd hvor langt du skal lese, og ta pausen *der*, ikke midt i en setning.
- Stopp på et sted du har lyst til å lese videre fra. Da er det lett å begynne igjen.
- Begynn neste gang med å si høyt hva som skjedde sist.
- Er teksten tung, les det første avsnittet to ganger. Det er ofte det vanskeligste.`,
          { feil: "Mange tror at man skal lese alt i samme fart, og at det er juks å hoppe over noe.", rett: "Å hoppe er lurt når du skumleser eller leteleser. Det er bare juks hvis du later som om du har lest resten også. Pass på det motsatte: Leser du en instruks like fort som en tegneserie, går det galt." }
        ],
        oppg: [
          O(1, "Hvilken lesemåte passer best: skumlese, letelese eller nærlese?\n\na) Du vil finne telefonnummeret til tannlegen.\n\nb) Du skal lære et dikt utenat.\n\nc) Du ser om en avis har noe som interesserer deg.", "a) letelese b) nærlese c) skumlese"),
          O(2, "Letelese på tid! Bla tilbake til teksten om dag 1. Finn så fort du kan:\n\na) hva hunden heter\n\nb) hvor mye klokka er når radioen knitrer\n\nc) hva slags skjorte Bergljot har på seg", "a) Muohta b) seks c) rutete"),
          O(2, "Du skal finne ut hvilket år noe skjedde. Hva leter øynene dine etter på siden?", "Fire siffer etter hverandre, for eksempel 1924."),
          O(3, "Idris leser denne lappen: *Ta én tablett morgen og kveld, aldri mer enn to i døgnet, og ikke på tom mage.* Han skumleser den. Hva kan gå galt?", "Han kan gå glipp av «aldri mer enn to» eller «ikke på tom mage», og ta medisinen feil. Slike lapper må nærleses.", { linjer: 3 }),
          O(4, "Finn tre tekster rundt deg: én du ville skumlest, én du ville letelest i, og én du ville nærlest. Skriv hva de er, og hvorfor.", "For eksempel: skumlese baksiden av en film, letelese på melkekartongen etter datoen og nærlese spillereglene.", { linjer: 5 }),
          O(5, "«Jeg leser alltid fort. Da rekker jeg flere bøker», sier Linh. «Jeg leser alltid sakte. Da husker jeg mer», sier Sunniva. Hva ville du sagt til dem?", "For eksempel at begge har litt rett, men at farten bør følge målet. Den som alltid leser fort, mister noe i vanskelige tekster. Den som alltid leser sakte, bruker lang tid på å finne et klokkeslett.", { linjer: 5 })
        ]
      },
      {
        navn: "Oppslag og bruksanvisninger", ferd: ["l5-oppslag"], antall: [1, 0, 1, 0, 1],
        inn: [
          `Et oppslag er en tekst som skal brukes. Den er kort fordi folk leser den stående, ofte med sekken på ryggen. Det betyr ikke at den er lett. I korte tekster har hvert lille ord en jobb, og det er de små ordene folk overser.

Spør deg gjennom oppslaget med spørreordene: **Hvem** gjelder det for? **Hva** kan jeg gjøre? **Hvor? Når? Hvordan?** Og til slutt det viktigste: **Finnes det unntak?**`,
          { f: lapp5("HUSREGLER PÅ STORMBU", ["**1.** **DEN SOM SOVER HER, SKRIVER HER.** Hytteboka ligger i hylla ved vinduet.", "**2.** Utedoen ligger 40 meter fra hytta. Følg tauet. Når det blåser mer enn 15 meter i sekundet, går ingen alene.", "**3.** Vått tøy henges på tørkerommet, aldri over ovnen.", "**4.** Kjøkkenet er åpent for gjester fra kl. 7 til kl. 21, unntatt når golvet vaskes (kl. 14.00 til 14.30).", "**5.** Bare voksne tenner i ovnen. Barn fra ti år kan legge i ved sammen med en voksen.", "**6.** Den som tar det siste vannet, henter nytt. Fyll minst én full bøtte.", "**7.** Det skal være stille i sovesalen senest kl. 22.30.", "**8.** Værmeldingen kommer på radioen kl. 18. Da er alle stille."], "Hunder er velkomne i gangen og stua, men ikke på kjøkkenet eller i sovesalen. Glemte votter blir gitt bort etter seks måneder.<br>Vert: Bergljot Moen".replace("<br>", " · ")), t: "Lappen Ylva leste høyt i gangen" },
          { tab: [["Lite ord", "Hva det gjør", "Eksempel fra lappen"], ["bare", "stenger alle andre ute", "*Bare voksne* tenner i ovnen."], ["unntatt", "lager et hull i regelen", "åpent 7 til 21, *unntatt* når golvet vaskes"], ["senest", "ikke etter, men gjerne før", "stille *senest* kl. 22.30"], ["minst", "så mye, eller mer", "*minst* én full bøtte"], ["fra", "og alle som er eldre", "barn *fra* ti år"], ["aldri", "ingen unntak", "*aldri* over ovnen"]], t: "Seks små ord som bestemmer mye" },
          { eks: "Klokka er 14.10. Kasper er sulten og vil hente et knekkebrød på kjøkkenet. Får han lov?", los: ["Finn regelen som handler om kjøkkenet: nummer 4.", "Åpningstiden er fra 7 til 21. 14.10 ligger mellom de to. Det ser ut som et ja.", "Les hele regelen. Det står «unntatt når golvet vaskes (kl. 14.00 til 14.30)».", "**Svar:** Nei. Han må vente i tjue minutter."] },
          `### Den lille skriften
Nederst på mange oppslag står det noe med små bokstaver. Der gjemmer det seg ofte unntak, priser og frister. Den som laget oppslaget, har plass til alt det viktige øverst, sier du kanskje. Ja, men *hva som er viktig*, kommer an på hvem du er. For Risten, som har hund, er den lille skriften det viktigste på hele lappen.

### En instruksjon har en rekkefølge
En **instruksjon** forteller hvordan du gjør noe, steg for steg. Den kan også hete bruksanvisning eller oppskrift. Du kjenner den igjen på tre ting: stegene er nummerert, verbene står som en ordre (*åpne, legg, tenn*), og teksten sier ofte *hvorfor* der det er farlig å gjøre feil. Les hele instruksjonen før du begynner. Ellers oppdager du på steg 6 at du burde ha gjort noe på steg 1.`,
          { les: "Slik fyrer du i ovnen", av: "Instruksjon som henger ved vedkassa. Barn gjør dette sammen med en voksen.", tekst: `1. Åpne spjeldet i pipa og trekken på ovnen helt. Da får ilden luft, og røyken kommer ut.
2. Legg to tykke kubber nederst, med litt luft mellom.
3. Stable tynne pinner i kryss oppå kubbene, tre lag høyt.
4. Legg to opptenningsbriketter mellom de øverste pinnene.
5. Tenn på *toppen*. Ilden skal spise seg nedover. Da ryker det mye mindre.
6. La døra stå på gløtt i noen minutter, til det brenner godt. Lukk den så.
7. Legg i ny ved når flammene er borte, men før glørne er svarte. Legg i lite om gangen.
8. **Steng aldri spjeldet mens det gløder.** Glør lager kullos, en gass som ikke lukter, og som er livsfarlig å puste inn.` },
          { tenk: "Hvorfor står det i steg 8 at kullos ikke lukter?", svar: "Fordi du da ikke kan merke at den er der. Derfor er det viktig å følge regelen selv om alt virker fint." },
          { feil: "Mange tror at de kan hoppe over et ord i et oppslag når de skjønner resten.", rett: "«Åpent til 21» og «åpent til 21, unntatt søndager» er to helt ulike beskjeder. Les hele setningen, helt til punktum, og sjekk den lille skriften." }
        ],
        oppg: [
          O(1, "Bruk husreglene. Hvor skal det våte tøyet henge?", "På tørkerommet."),
          O(1, "Når må det være stille i sovesalen?", "Senest klokka 22.30."),
          O(2, "Muohta lukter bacon og går mot kjøkkenet. Hva sier husreglene, og hvor på lappen står det?", "Hunder har ikke lov til å være på kjøkkenet. Det står nederst, i den lille skriften."),
          O(2, "Det blåser 20 meter i sekundet, og Linh må på do. Hva må hun gjøre?", "Hun må ha med seg noen (det blåser mer enn 15 meter i sekundet), og de må følge tauet."),
          O(3, "I steg 5 i instruksjonen er ett ord skrevet i kursiv. Hvilket? Hvorfor er akkurat det ordet framhevet?", "*toppen*. De fleste er vant til å tenne nederst, så mange ville gjort feil hvis ordet ikke var tydelig.", { linjer: 2 }),
          O(3, "Hva er forskjellen?\n\na) Kom **senest** klokka 8. b) Kom **tidligst** klokka 8.", "a) Du kan komme før 8 eller akkurat klokka 8, men ikke etter. b) Du kan komme klokka 8 eller etter, men ikke før."),
          O(4, "Regel 2, 4 og 5 kunne vært misforstått. Velg én av dem. Skriv regelen på en ny måte, så ingen kan ta feil.", "For eksempel regel 5: «Barn får ikke tenne i ovnen. Er du ti år eller eldre, kan du legge i ved når en voksen er med.»", { linjer: 3 }),
          O(5, "Skriv en instruksjon på fem til sju steg for noe du kan godt, for eksempel å knyte et par skøyter eller lage et papirfly. Bytt med en annen, og gjør nøyaktig det som står. Hva manglet?", "Du vurderer selv. Sjekk at stegene er nummerert, at verbene står som en ordre, og at du sier hvorfor der det er lett å gjøre feil.", { linjer: 9 })
        ]
      },
      {
        navn: "Setning og punktum", ferd: ["s5-setning"], antall: [1, 2, 2, 1, 1],
        inn: [
          `Den første kvelden skrev Kasper i hytteboka likevel, for Herman satt ved siden av ham. Det ble dette:`,
          { f: bokark5(["Vi gikk på ski, det var kaldt, vi kom fram,", "det var suppe, nå stormer det, jeg er trøtt"], { dato: "Mandag 15. februar", b: 470, alt: "Kaspers tekst i hytteboka, uten ett eneste punktum" }) },
          `Alt er sant, og hvert ord er riktig skrevet. Likevel er den tung å lese. Kasper har skrevet seks setninger og ikke satt et eneste punktum. Leseren får aldri trekke pusten.

### Hva er en setning?
En setning sier noe ferdig. Den har alltid et **verb** og nesten alltid noen eller noe som gjør det verbet forteller.`,
          { f: felt5([["Vinden", "bla", "hvem eller hva?"], ["uler", "rod", "gjør hva?"], ["i pipa", "graa", ""]], "Vinden uler i pipa, delt i tre felt") },
          { regel: "**En setning kan stå alene.** Den begynner med stor bokstav og slutter med **.** eller **?** eller **!**\n\nTest: Si setningen høyt til en som ikke vet noe fra før. Venter de på fortsettelsen, er den ikke ferdig." },
          { tab: [["Kan den stå alene?", "Svar", "Hvorfor"], ["Suppa er varm.", "Ja", "Vi vet hva det gjelder (suppa), og hva som er med den."], ["Den gamle, blå døra i gangen", "Nei", "Det mangler et verb. Hva er det med døra?"], ["Fordi det stormer.", "Nei", "*Fordi* peker på noe som mangler. Hva skjer fordi det stormer?"], ["Kom inn!", "Ja", "Når du ber om noe, trenger du ikke å si hvem. Alle skjønner at det er *du*."], ["Da vi kom fram", "Nei", "*Da* lover at det kommer noe mer."]], t: "Hel eller halv setning?" },
          `### Kommaet er ikke sterkt nok
Den vanligste feilen er ikke halve setninger. Det er for mange på rad. To hele setninger kan ikke limes sammen med bare et komma. Kommaet er en liten bremse, punktumet er et stoppskilt. Du har to måter å rette på:`,
          { tab: [["Galt", "Punktum", "Bindeord"], ["Vi gikk på ski, det var kaldt.", "Vi gikk på ski. Det var kaldt.", "Vi gikk på ski, **men** det var kaldt."], ["Det stormer, vi blir her.", "Det stormer. Vi blir her.", "Det stormer, **så** vi blir her."], ["Jeg er trøtt, jeg har gått langt.", "Jeg er trøtt. Jeg har gått langt.", "Jeg er trøtt **fordi** jeg har gått langt."]], t: "Punktum skiller. Et bindeord forteller hvordan setningene henger sammen." },
          { eks: "Rett teksten til Kasper, så den er god å lese.", los: ["Finn verbene: *gikk, var, kom, var, stormer, er*. Det er seks, så her er det seks små setninger.", "Bestem hvor det skal være punktum, og hvor to setninger hører sammen.", "**Resultat:** Vi gikk på ski, og det var kaldt. Da vi kom fram, var det suppe. Nå stormer det. Jeg er trøtt."] },
          `Legg merke til den siste setningen. «Jeg er trøtt.» Tre ord, alene, helt til slutt. Korte setninger er kraftige når de står etter lange. Er *alle* korte, hakker teksten. Er alle lange, blir leseren borte i dem. **Bland.**`,
          { feil: "Mange tror at det skal være punktum når linja er slutt, eller når setningen er blitt lang.", rett: "Lengden og linja har ingenting å si. Punktumet kommer når *meningen* er ferdig. «Hun sov.» er en hel setning. «Den lille, hvite hytta med det skjeve taket oppe på Vindskaret» er ikke det." }
        ],
        oppg: [
          O(2, "Sett inn tre punktum og store bokstaver.\n\n*snøen driver over taket muohta snorker under bordet idris måler vinden*", "Snøen driver over taket. Muohta snorker under bordet. Idris måler vinden.", { linjer: 3 }),
          O(3, "Gjør de halve setningene hele. Legg til det som mangler.\n\na) Fordi hunden var våt\n\nb) Den siste brunosten i kjelleren\n\nc) Mens Herman snakket i radioen", "For eksempel: a) Fordi hunden var våt, luktet det rart i stua. b) Den siste brunosten i kjelleren forsvant i natt. c) Mens Herman snakket i radioen, var det helt stille.", { linjer: 4 }),
          O(4, "Rett teksten på to måter: først med bare punktum, så med bindeord.\n\n*Risten leste høyt, alle satt stille, hunden sovnet.*", "Punktum: Risten leste høyt. Alle satt stille. Hunden sovnet. Bindeord, for eksempel: Risten leste høyt, og alle satt stille, men hunden sovnet.", { linjer: 4 }),
          O(4, "Skriv tre setninger om været akkurat nå. Den første skal ha minst tolv ord, den andre høyst tre, og den tredje velger du selv.", "For eksempel: Utenfor vinduet mitt henger det grå skyer som ser ut som gamle dyner. Det regner. Jeg håper det slutter før jeg skal hjem.", { linjer: 5 }),
          O(5, "Forklar for en som er åtte år, hvorfor «Fordi jeg vil.» ikke er en hel setning, selv om folk sier det hele tiden.", "For eksempel: Når vi snakker, har noen nettopp spurt «Hvorfor?», så vi vet hva det hører til. På papiret finnes ikke spørsmålet. Da må du skrive hele: «Jeg gjør det fordi jeg vil.»", { linjer: 5 })
        ]
      },
      {
        navn: "Lytt før du svarer", km: "KM14169",
        inn: [
          `Mattis stammer. Det betyr at noen lyder stopper opp eller kommer flere ganger når han snakker. Hodet hans er like raskt som andres. Det er bare veien ut som humper. Omtrent én av hundre voksne stammer, og enda flere barn.

Den første dagen gjettet Kasper på resten av setningen: «Brenner? Blir suppe?» Han mente ikke noe vondt med det. Men når noen gjetter setningen din, tar de den fra deg. Det gjelder ikke bare for den som stammer. Tenk på sist du ble avbrutt midt i noe viktig.`,
          { regel: "**Å lytte er noe du gjør.**\n\n- Vent til den andre er ferdig. Tell til to før du svarer.\n- Vis at du er med: se på den som snakker, og legg fra deg det du har i hendene.\n- Svar på det som ble *sagt*, ikke på det du hadde tenkt å si uansett.", navn: "Tre ting en god lytter gjør" },
          `### Å bygge videre
En samtale der alle bare sier sitt, er som sju radioer på samme bord. I en god samtale tar du tak i det forrige som ble sagt, og bygger på det. Her er noen planker du kan bygge med:`,
          { tab: [["Du vil …", "Da kan du si …"], ["sjekke at du har forstått", "«Mener du at …?» «Så det du sier, er …»"], ["være enig og legge til noe", "«Det tenker jeg også, og i tillegg …»"], ["være uenig på en god måte", "«Jeg ser det annerledes, fordi …»"], ["få vite mer", "«Hvordan da?» «Kan du gi et eksempel?»"], ["få med en som er stille", "«Hva tenker du, Sunniva?»"], ["skifte mening", "«Det hadde jeg ikke tenkt på. Da mener jeg heller …»"]], t: "Setninger som får en samtale til å henge sammen" },
          `Etter middag snakket de om hvem som skulle sove øverst i køyene. Se hvordan samtalen går fra krangel til løsning, og finn stedet der den snur.`,
          marg5([["**Linh:** Jeg vil ligge øverst.", "Hun sier hva hun vil, men ikke hvorfor."], ["**Ylva:** Det vil jeg også!", "To radioer på samme bord."], ["**Idris:** Hvorfor vil dere det?", "Et ekte spørsmål. Her snur samtalen."], ["**Linh:** Jeg får ikke sove når det er noe rett over meg.", "Nå vet de andre noe de ikke visste."], ["**Ylva:** Å ja. Jeg syntes bare det var gøy. Da kan du ta den i kveld.", "Hun svarer på det Linh *sa*, og skifter mening."], ["**Mattis:** Vi k-kan bytte for hver natt vi er her. Unntatt Linh.", "Han samler det de andre har sagt, til et forslag."]], "Køyene", "Seks replikker, og ingen måtte rope."),
          { feil: "Mange tror at det er snilt å hjelpe en som stammer eller leter etter ord, ved å si ordet for dem.", rett: "Som regel er det best å vente. Se på den som snakker, som du pleier, og ikke si «slapp av» eller «ta det rolig». Lurer du på hva personen liker best, kan du spørre på tomannshånd." },
          { gjor: "**Plankeleken.** Sitt fire sammen. Velg et spørsmål, for eksempel «Bør alle barn lære å gå på ski?» Den første sier en mening og en grunn. Den neste må begynne med å gjenta det forrige kort («Du mener at …») og legger så til noe eget. Fortsett til alle har bygget på to planker hver." },
          { gjor: "Skriv den første siden din. Hytteboka på Stormbu har fire ting på hver side, og du skal ha med de samme: **dato, vær, hvem du er sammen med, og ett øyeblikk fra dagen**. Skriv i skriveboka, minst fem setninger, og sett punktum når meningen er ferdig.\n\nSitter du fast, kan du begynne med øyeblikket: *Akkurat nå hører jeg …*", navn: "Din side i hytteboka" },
          { f: bokark5(["Mandag. Snøstorm. Meg, fem fra klassen,", "Herman, Bergljot, Risten og Muohta.", "Akkurat nå hører jeg at vinden blåser", "i pipa som om den var ei fløyte.", "Muohta legger hodet på skrå og hører etter.", { t: "Ylva, 5B", a: "end" }], { b: 470, dato: "15. februar 2027", alt: "Siden til Ylva i hytteboka" }), t: "Ylvas side. Finner du alle de fire tingene?" }
        ],
        oppg: [
          O(1, "Hvilken replikk bygger videre på det som ble sagt?\n\n**Idris:** Jeg synes vi bør spare på veden.\n\na) «Jeg liker brunost.»\n\nb) «Det synes jeg også, for vi vet ikke hvor lenge stormen varer.»\n\nc) «Du bestemmer ikke.»", "b"),
          O(2, "Skriv en replikk som er uenig, men vennlig.\n\n**Kasper:** Vi bør spise sjokoladen først, før alt det kjedelige.", "For eksempel: «Jeg skjønner at du har lyst, men jeg ser det annerledes. Hvis vi sparer den, har vi noe å glede oss til.»", { linjer: 3 }),
          O(3, "Se på samtalen om køyene. Hvorfor er spørsmålet til Idris så viktig?", "Fordi det får fram *grunnene*. Da oppdager de at Linh har en viktigere grunn enn Ylva, og Ylva kan skifte mening uten å tape.", { linjer: 3 }),
          O(4, "Tenk på en samtale som gikk dårlig, hjemme, på skolen eller i en film. Skriv den ned som replikker. Skriv den så på nytt, slik at noen stiller et ekte spørsmål. Hva endrer seg?", "Du vurderer selv. Sjekk at spørsmålet ikke er et angrep forkledd som spørsmål («Hvorfor er du så dum?»).", { linjer: 8 }),
          O(5, "Er det mulig å være en god lytter og samtidig være helt uenig? Forklar med et eksempel.", "Ja. Å lytte betyr å forstå hva den andre mener, ikke å gå med på det. For eksempel kan du si «Du mener at vi bør ha lekser fordi vi lærer mer. Jeg mener vi lærer nok på skolen.» Da har du vist at du hørte etter, og er likevel uenig.", { linjer: 6 })
        ]
      }
    ],
    sam: ["Lesestrategier brukes før, mens og etter: spør overskriften, stopp og lag bilder, og oppsummer med egne ord.", "En god oppsummering dekker hele teksten. Den er verken for smal eller for vid.", "Skumlese for å få oversikt, letelese for å finne én ting, nærlese for å forstå alt. Målet bestemmer farten.", "I oppslag er det de små ordene som bestemmer: bare, unntatt, senest, minst, aldri. Les også den lille skriften.", "En setning har et verb og kan stå alene. To hele setninger skilles med punktum eller bindes sammen med et bindeord.", "Å lytte er å vente, vise at du er med, og svare på det som ble sagt."]
  }
]);
BOKER["norsk-5"].v = V;
}
