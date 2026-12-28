/* Musikk 8: «Seks nøkler». Klasse 8B i Grunnvik får låne et gammelt tilfluktsrom under Torgveien 8 som øvingsrom. Seks voksne har også nøkkel, og en av dem spiller der om natta.
   Grunnvik, rommet, menneskene, låta «Under gata» og «Betongblues» er funnet på (boka sier det selv i innledningen til kapittel 1). Musikken, loven, tallene og historien er ekte.

   DATOENE (2027, regnet over med skript): mandag 11. januar nøklene deles ut. Fredag 29. januar spor 1 (låtarket i gitarkassa). Fredag 12. februar spor 2 (bassnotene). Torsdag 4. mars målingen i spor 3.
     Torsdag 8. april kurven i spor 4. Tirsdag 27. april beredskapsøvelsen, spor 5 (låtlista bak hylla). Onsdag 12. mai klagelista, spor 6. Torsdag 20. mai legger klassen igjen svaret. Fredag 4. juni åpen kveld.
   KORTENE (NOKLER under; leseren ser dem fra innledningen og bakerst):
     Reidar Moen   f. 1963  vaktmester   leser noter    F2–C4  19 halvtoner   sveiver vifta 22.00–22.20 hver torsdag, med begge hender
     Oddvar Lie    f. 1965  korleder     leser noter    F2–E3  11 halvtoner   korøvelse på skolen til 21.30
     Farid Aziz    f. 1968  DJ           leser ikke noter  C3–A4  21           fri
     Gunnhild Berge f. 1969 danselaget   leser noter    F3–C5  19             danser i salen over til 21.45, tar bussen 22.12
     Synne Dahl    f. 1983  bandlærer    leser noter    E3–C5  20             underviser til 21.30
     Wenche Holm   f. 1967  nabo         leser noter    E3–A4  17             ingen faste avtaler. Spiller: «Ingenting lenger.»
   LØSNINGEN (kommer i 7A, og skal ikke røpes i ordliste, alt-tekster, kapittelnavn, bakside, oppslag eller fasit før det): Wenche Holm. Hvert spor stryker én:
     1 melodien spenner over D–E, 14 halvtoner (klinger F–G med capo i 3. bånd). Oddvar har 11, og det hjelper ikke å flytte tonearten. De fem andre kan synge F–G i en eller annen oktav.   2 bassnotene er skrevet for hånd og rettet i F-nøkkel. Farid leser ikke noter.
     3 måleren viser vifta (jevn, 120 Hz) SAMTIDIG med løse strenger på en elbass (41, 55, 73, 98 Hz). Reidar sveiver.   4 låta er 80 takter i 80 slag i minuttet = 4 minutter. Start 22.06 gir slutt 22.10, og det er fem minutter å gå til bussen 22.12. Gunnhild har en hittegodslapp som viser at hun var på bussen.
     5 låtlista har samme håndskrift og «Under gata». Nyeste låt er fra 1980, og bandene måtte ut 1. september 1986. Synne var to eller tre år.   6 Wenche klager på alt unntatt torsdagene, da bassen hos henne er sterkere enn på en kveld hun klaget på (forsterkeren sto rett på betongen).
   Kapittel 1 står her, resten i musikk-8b.js … Hjelperne deles gjennom BOKER["musikk-8"].v(). */
{
const S = "#1d2433", NATT = "#262d42", PAPIR = "#fbf8f0", GUL = "#f2c14e", ROD = "#c8483a", BLA = "#3d6fa8", GRONN = "#4b8063", ORA = "#dd8b3b", LILLA = "#7460a8", GRA = "#8b93a5", LYS = "#eef1f6", BET = ["#b9bdc6", "#a3a8b3", "#8d929f"];
const P = (d, f = "none", w = 2.2, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.2, s = S) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.2, s = S) => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const R = (x, y, b, h, f = "#fff", r = 4, w = 2.2, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${inni}</g>`;
const TX = (x, y, t, { s = 18, f = S, a = "middle", v = 700, k = "" } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.25)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}" ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.2, x = "") => P(d, "none", w, f, x);
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
let nr = 0; const id = () => "mu8" + (++nr).toString(36);
const flate = (x, y, b, h, l, r = 0) => { const i = id(); return `<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1">${l.map((c, k) => `<stop offset="${rd(k / (l.length - 1))}" stop-color="${c}"/>`).join("")}</linearGradient><rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="url(#${i})"/>`; };
const klipp = (form, inni) => { const i = id(); return `<clipPath id="${i}">${form}</clipPath><g clip-path="url(#${i})">${inni}</g>`; };
const inn = (svg, x, y, b, h) => svg.replace(/^[\s\S]*?<svg[^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}">`).replace(/<\/svg>[\s\S]*$/, "</svg>");
const instr = (n, x, y, b, h = b) => inn(F.instrument(n, { b: 120, skygge: false }), x, y, b, h);

/* ---------- Rommet ---------- et tilfluktsrom i betong, 640 x 320. o.i: instrumentene [navn, x, y, b], o.lys: varmt lys (når rommet er tatt i bruk), o.foran: mer tegning */
const nokkel = (x, y, s, f = GUL, v = 0) => G(x, y, s, P("M14 -5H62V5H56V16H49V5H42V13H35V5H14Z", f, 2.2) + C(0, 0, 17, f, 2.2) + C(-4, 0, 6, PAPIR, 2.2), v);
const romgrunn = (b, h, lys) => { const g = h * .74; return flate(0, 0, b, h, lys ? ["#8f8a86", "#b7aea3", "#a69a8c"] : ["#7f8593", "#a5aab5", "#969ba8"]) + seri(Math.ceil(b / 160), i => strek(`M${i * 160 + 80} 0V${g}`, "rgba(30,36,51,.16)", 2)) + strek(`M0 ${rd(g * .5)}H${b}`, "rgba(30,36,51,.14)", 2) + seri(Math.ceil(b / 160) * 2, i => C(40 + i * 80, g * .24 + (i % 2) * g * .5, 3, "rgba(30,36,51,.22)", 0))
  + P(`M0 ${rd(g)}H${b}V${h}H0Z`, lys ? "#6f5b50" : "#5d6373", 2.2) + R(0, 24, b, 15, "#c4ccd6", 0, 2) + R(0, 46, b, 9, "#d99a5b", 0, 2) + seri(Math.ceil(b / 210), i => R(70 + i * 210, 18, 12, 27, "#8d97a6", 2, 2)); };
const lampe = (x, y, s = 1, paa = 1) => G(x, y, s, strek("M0 -44V0", S, 2.6) + P("M-26 14C-24 0 -12 -6 0 -6C12 -6 24 0 26 14Z", "#3c465c", 2.2) + C(0, 18, 8.5, paa ? "#ffe9a8" : "#dfe3ea", 2)) + (paa ? `<path d="M${rd(x - 26 * s)} ${rd(y + 20 * s)}L${rd(x - 120 * s)} ${rd(y + 190 * s)}H${rd(x + 120 * s)}L${rd(x + 26 * s)} ${rd(y + 20 * s)}Z" fill="#ffe9a8" opacity=".2"/>` : "");
const staaldor = (x, y, s = 1, apen = 0) => G(x, y, s, R(-52, -176, 104, 176, "#39435a", 4) + (apen ? R(-44, -168, 88, 168, "#1d2433", 2) + seri(4, i => R(-44 + i * 9, -42 + i * -26, 88 - i * 18, 26, ["#7c8494", "#6b7383", "#5b6373", "#4c5463"][i], 0, 1.6)) + P("M-44 -168L-74 -156V8L-44 0Z", "#6f8a7c", 2.2) : R(-44, -168, 88, 168, "#6f8a7c", 3) + R(-32, -152, 64, 58, "#7f9a8c", 3, 1.6) + R(-32, -70, 64, 52, "#7f9a8c", 3, 1.6) + C(0, -82, 15, "none", 4) + strek("M-15 -82H15M0 -97V-67", S, 3) + C(0, -82, 4, S, 0)) + R(-30, -204, 60, 22, "#e8c33f", 3, 2) + strek("M-22 -198L-14 -188M-10 -198L-2 -188M2 -198L10 -188M14 -198L22 -188", S, 3));
const rommet = (o = {}) => { const b = o.b || 640, h = o.h || 320, g = h * .74; return fig(b, h, klipp(`<rect width="${b}" height="${h}" rx="12"/>`, romgrunn(b, h, o.lys) + staaldor(o.dorx || 92, g + 4, o.dors || .94, o.apen) + (o.bak || "") + (o.lamper || [[330, 60]]).map(([x, y, s]) => lampe(x, y, s || 1, o.lyspaa === 0 ? 0 : 1)).join("") + (o.i || []).map(q => instr(...q)).join("") + (o.foran || "")), o.alt || "Et tomt tilfluktsrom i betong, med ståldør, rør i taket og en lampe", o.maks || 640); };
const kasse = (x, y, b, h, f = "#b98a5a") => R(x, y, b, h, f, 2) + strek(`M${x} ${y + h * .3}H${x + b}M${x + b * .5} ${y}V${y + h * .3}`, "#7d5a36", 2);
const sofa = (x, y, s = 1, f = "#8a5a6b") => G(x, y, s, R(0, 0, 150, 56, f, 12) + R(-12, 18, 26, 52, f, 9) + R(136, 18, 26, 52, f, 9) + R(12, 34, 62, 30, "#a06f80", 6) + R(76, 34, 62, 30, "#a06f80", 6) + strek("M4 70V80M146 70V80", S, 5));

/* ---------- Nøkkelkortene ---------- vanlig tekst i ruter, så de kan leses på mobil og papir */
const NOKLER = [["Farid Aziz", "1968", "DJ", "Har lydutstyr stående", "Plater og miksebord", "Nei, alt på gehør", "C3", "A4", "Fri"], ["Gunnhild Berge", "1969", "Leder i danselaget", "Låner strøm og stoler", "Trekkspill", "Ja", "F3", "C5", "Danser i salen over til 21.45. Bussen hjem går 22.12"], ["Synne Dahl", "1983", "Bandlærer i kulturskolen", "Skal hjelpe klassen", "Gitar", "Ja", "E3", "C5", "Underviser til 21.30"], ["Wenche Holm", "1967", "Bor rett over rommet", "Naboenes kontakt", "«Ingenting lenger»", "Ja", "E3", "A4", "Ingen faste avtaler"], ["Oddvar Lie", "1965", "Korleder", "Koret har notene sine i boden", "Piano", "Ja", "F2", "E3", "Korøvelse på skolen til 21.30"], ["Reidar Moen", "1963", "Vaktmester", "Passer dørene og vifta", "Trombone i korpset", "Ja", "F2", "C4", "Sveiver vifta fra 22.00 til 22.20"]];
const nokkelkort = () => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(15.5em,1fr));gap:.7em;width:100%;max-height:none;text-align:left">${NOKLER.map(k => `<div style="background:#fdfaf2;color:#1d2433;border:1.5px solid #1d2433;border-left:.5em solid #dcae3c;border-radius:.4em;padding:.55em .8em;break-inside:avoid;font-size:.92em;line-height:1.4"><b style="font-size:1.12em">${k[0]}</b>, født ${k[1]}<br>${k[2]}<br><b>Nøkkel:</b> ${k[3]}<br><b>Spiller:</b> ${k[4]}<br><b>Leser noter:</b> ${k[5]}<br><b>Torsdager:</b> ${k[8]}</div>`).join("")}</div>`;
// Tangentene fra C2 til E5 med et felt for hver stemme over. Hvite tangenter er 25 brede
const MIDI = t => { const m = /^([A-H])(#|b)?(\d)$/.exec(t); return { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11, H: 11 }[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) + 12 * (+m[3] + 1); };
const omfang = (rader, { alt, fra = 36, til = 76 } = {}) => { const hv = [0, 2, 4, 5, 7, 9, 11], er = m => hv.includes(m % 12); let k = 0; const X = {}; for (let m = fra; m <= til; m++) { if (er(m)) { X[m] = [k * 25, 25]; k++; } } for (let m = fra; m <= til; m++) if (!er(m)) X[m] = [X[m - 1][0] + 17, 16];
  const b = k * 25, topp = rader.length * 34 + 12, ut = Object.keys(X).map(Number), hvite = ut.filter(er).map(m => R(X[m][0], topp, 25, 104, "#fff", 2, 1.6) + (m % 12 === 0 ? TX(X[m][0] + 12.5, topp + 96, "C", { s: 17 }) : "")).join(""), svarte = ut.filter(m => !er(m)).map(m => R(X[m][0], topp, 16, 64, "#1d2433", 2, 1)).join("");
  return fig(b, topp + 108, rader.map(([n, a, z, f], i) => { const x1 = X[MIDI(a)][0] + 3, x2 = X[MIDI(z)][0] + X[MIDI(z)][1] - 3, y = 6 + i * 34, v = x1 > 210; return strek(`M${x1} ${y + 13}V${topp}M${x2} ${y + 13}V${topp}`, f || BLA, 1.2, 'stroke-dasharray="3 4" opacity=".6"') + R(x1, y, x2 - x1, 26, f || BLA, 5, 1.6) + TX(v ? x1 - 8 : x2 + 8, y + 19, n, { s: 18, a: v ? "end" : "start" }); }).join("") + hvite + svarte, alt || "Tangenter med et felt for hver stemme: " + rader.map(r => r[0]).join(", "), 640); };

/* ---------- «Under gata» ---------- skrevet i G-dur (grepene). Den klinger tre halvtoner høyere med capo i 3. bånd. Alt er laget til boka */
const UG = {
  vers: "B4 A4:.5 G4:.5 B4 A4:.5 G4:.5 | E4 G4 G4:1.5 D4:.5 | E4 G4:.5 G4:.5 C5 B4:.5 A4:.5 | A4:3 r | B4 B4 D5 B4:.5 G4:.5 | E4 G4 G4:1.5 D4:.5 | E4 G4:.5 A4:.5 A4 G4:.5 F#4:.5 | G4:3 r | E4 G4:.5 G4:.5 B4 A4:.5 G4:.5 | C5 B4:.5 A4:.5 G4:1.5 G4:.5 | B4 D5:.5 D5:.5 B4 G4:.5 B4:.5 | A4:3 r:.5 F#4:.5 | G4 G4:.5 A4:.5 B4 G4:.5 A4:.5 | C5 B4:.5 A4:.5 G4:1.5 A4:.5 | A4 B4:.5 C5:.5 D5 C5:.5 B4:.5 | A4:4",
  versTx: "Tret-ti trinn ned til en dør av stål, en lam-pe som nes-ten er slokt. Fi-re styk-ker med hvert sitt mål, og kaf-fe som Kå-re har kokt. U-te er by-en så stil-le og pen, her ne-de er ly-set så svakt. Vi spil-ler den feil, og vi spil-ler i-gjen til al-le er sam-let i takt.",
  versAkk: ["G", "Em", "C", "D", "G", "Em", ["C", 2, "D", 2], "G", "Em", "C", "G", "D", "Em", "C", "D", "D"],
  ref: "G4:.5 B4:.5 D5 D5:2 | F#4:.5 A4:.5 D5 D5:2 | E5 D5:.5 B4:.5 E5 D5:.5 B4:.5 | C5 D5:.5 C5:.5 E5:2 | G4:.5 B4:.5 D5 D5:2 | F#4:.5 A4:.5 D5 D5:2 | E5 D5:.5 C5:.5 D5 C5:.5 A4:.5 | B4 A4:.5 B4:.5 G4:2",
  refTx: "Un-der ga-ta, un-der ga-ta går det en puls som du ik-ke kan se. Un-der ga-ta, un-der ga-ta ven-ter en sang på at no-e skal skje.",
  refAkk: ["G", "D", "Em", "C", "G", "D", ["C", 2, "D", 2], "G"],
  bro: "r:.5 E4:.5 G4 E4:.5 G4:.5 B4 | A4:.5 A4:.5 B4 A4:.5 G4:.5 B4:.5 A4:.5 | r:.5 G4:.5 C5 B4:.5 A4:.5 G4 | G4:.5 A4:.5 B4 G4:2 | r:.5 A4:.5 C5 A4:.5 C5:.5 E5 | D5:.5 C5:.5 C5:.5 B4:.5 A4:.5 A4:1.5 | r:.5 D5:.5 D5 C5:.5 A4:.5 F#4 | G4:.5 A4:.5 C5 A4:2",
  broTx: "Jeg lås-te en dør, og jeg gjem-te en nøk-kel, jeg trod-de at lå-ta var o-ver. Så hør-te jeg trom-me-ne un-der mitt golv og skjøn-te at ing-en-ting so-ver.",
  broAkk: ["Em", "Em", "C", "C", "Am", "Am", "D", "D"],
  // Bassen klinger i B-dur, slik den som spiller, leser den
  bassRef: "Bb2:1.5 Bb2:.5 Bb2 D3 | F2:1.5 F2:.5 F2 A2 | G2:1.5 G2:.5 G2 D3 | Eb3:1.5 Eb3:.5 Eb3 D3:.5 C3:.5 | Bb2:1.5 Bb2:.5 Bb2 D3 | F2:1.5 F2:.5 F2 A2 | Eb3 Eb3 F3 F2 | Bb2:3 r"
};
const VERS = ["Tretti trinn ned til en dør av stål,\nen lampe som nesten er slokt.\nFire stykker med hvert sitt mål,\nog kaffe som Kåre har kokt.\nUte er byen så stille og pen,\nher nede er lyset så svakt.\nVi spiller den feil, og vi spiller igjen\ntil alle er samlet i takt.", "Refreng: Under gata, under gata\ngår det en puls som du ikke kan se.\nUnder gata, under gata\nventer en sang på at noe skal skje.", "Noen har risset et navn i et rør,\nog noen har glemt en gitar.\nKlokka er ti når de låser en dør,\nmen lyden blir der som den var.\nÅret gikk over, og asfalten lå\nsvart som et lokk over tida.\nLegg øret mot veggen, så hører du nå\nen bass på den andre sida."];
// Akkordene som en liste til F.noter (en for hver note) og som sakte akkorder i kompet
const antN = t => t.split(" ").length, slagN = x => +((/:([\d.]+)/.exec(x) || [0, 1])[1]);
const akkL = (n, akk) => { const ut = []; let k = 0; n.split(" | ").forEach((t, i) => { const a = akk[i]; if (Array.isArray(a)) { let p = 0; t.split(" ").forEach((x, j) => { if (j === 0) ut[k] = a[0]; else if (p === a[1]) ut[k + j] = a[2]; p += slagN(x); }); } else ut[k] = a; k += antN(t); }); return Array.from({ length: k }, (_, i) => ut[i] || ""); };
const GREPT = { G: "G3+B3+D4", Em: "G3+B3+E4", C: "G3+C4+E4", D: "F#3+A3+D4", Am: "A3+C4+E4" }, BASST = { G: "G2", Em: "E2", C: "C3", D: "D3", Am: "A2" };
const kompN = akk => akk.map(a => Array.isArray(a) ? `${GREPT[a[0]]}:2 ${GREPT[a[2]]}:2` : `${GREPT[a]}:4`).join(" "), bassN = akk => akk.map(a => Array.isArray(a) ? `${BASST[a[0]]}:2 ${BASST[a[2]]}:2` : `${BASST[a]}:2 ${BASST[a]}:2`).join(" ");
const under = (del, { klinger = 0, noter = {}, tr = true, uten, i = "kor" } = {}) => { const n = UG[del], a = UG[del + "Akk"], B = F.sangbiter, f = s => klinger ? B.flyttNoter(s, 3, 0) : s, st = { bpm: 80, ...(tr ? { tr: { basstromme: "x.....x.x.......", skarptromme: "....x.......x...", hihat: "x.x.x.x.x.x.x.x." } } : {}), spor: [{ n: f(n), i, s: .9 }, { n: f(kompN(a)), i: "gitar", s: .4 }, { n: f(bassN(a)), i: "elbass", s: .55 }] };
  return F.hor(st, { t: "Hør", takt: "4/4", toneart: klinger ? -2 : 1, akk: akkL(n, klinger ? a.map(x => Array.isArray(x) ? [B.flyttAkk(x[0], 3, 0), x[1], B.flyttAkk(x[2], 3, 0), x[3]] : B.flyttAkk(x, 3, 0)) : a), ...(uten ? {} : { tekst: UG[del + "Tx"] }), b: 600, maks: 640, ...noter }); };

/* ---------- Små byggesteiner ---------- */
const VERSSTIL = "<style>.b-les:has(.m8-vers) .b-dikt{display:grid;grid-template-columns:repeat(auto-fit,minmax(14em,1fr));gap:.2em 1.4em;max-width:none}.b-les:has(.m8-vers) .b-dikt p{margin:.35em 0;break-inside:avoid}@media print{.b-les:has(.m8-vers) .b-dikt{display:block;columns:2;column-gap:1em}}</style><i class=\"m8-vers\" hidden></i>";
const sang = (id, { akk = true, b = 600, gjor, t, vers = true, noter = {}, over = false, ekstra = "", deler, av, navn = "Slik gjør dere" } = {}) => { const s = F.SANGER[id], v = vers ? (s.vers || []).map(q => q.replace(/ ?:\|/g, " (to ganger)")) : [], fler = v.length > 1; let k = 0;
  const l = [{ les: s.t, ...(v.length ? { dikt: true } : {}), tekst: v.map(q => /^(Refreng|Omkved|Bro)/.test(q) || !fler ? q : `**${++k}.** ${q}`).join("\n\n"), av: av || s.o, f: (deler ? deler.map(d => F.sang(id, { b, maks: 640, akk, ...noter, takter: d })).join("") : F.sang(id, { b, maks: 640, akk, ...noter })) + ekstra + (fler ? VERSSTIL : ""), t }];
  if (over) l.push({ f: F.sangtekst(id, { vers: [], uttale: true, oversatt: true, tittel: false }) }); if (gjor) l.push({ gjor, navn }); return l; };
const O = (grad, sp, svar, mer) => ({ grad, sp, svar, ...mer });
const to = (...l) => `<div style="display:flex;flex-wrap:wrap;gap:10px 22px;justify-content:center;max-height:none;break-inside:avoid;padding-top:4px">${l.map(x => typeof x === "string" ? `<div>${x}</div>` : `<div style="width:${x[1]}px;max-width:100%">${x[0]}</div>`).join("")}</div>`;
const stabel = (...l) => `<div style="display:grid;gap:12px;width:100%;justify-items:center;max-height:none">${l.map(x => `<div style="width:100%">${x}</div>`).join("")}</div>`;
const tomme = (n = 1, v = {}) => stabel(...Array.from({ length: n }, () => F.noter("C4 C4 C4 C4 | C4 C4 C4 C4 | C4 C4 C4 C4 | C4 C4 C4 C4", { takt: "4/4", tom: true, b: 900, ...v })));
const skjema = (rader, h = 34) => `<table class="b-tab" style="width:100%">${rader.map((r, i) => `<tr>${r.map(c => i ? `<td style="height:${h}px">${T(c)}</td>` : `<th>${T(c)}</th>`).join("")}</tr>`).join("")}</table>`;
// Et løst ark på en vegg, med teip
const ark = (b, h, inni, alt, { maks, f = "#fdfaf2", bak = ["#a9aeb9", "#959aa7"] } = {}) => fig(b, h, flate(0, 0, b, h, bak, 12) + R(26, 28, b - 48, h - 46, "rgba(30,36,51,.25)", 3, 0) + R(20, 22, b - 48, h - 46, f, 3, 1.8) + G(b / 2, 20, 1, R(-44, -12, 88, 26, "rgba(240,222,150,.85)", 2, 1, "#c9b463"), -3) + inni, alt, maks || b);
const SKRIFT = 'font-family="Kildeserif,Georgia,serif" font-style="italic"';
// Gitar i tab: l er takter med [streng (1 er tynnest), bånd, slag]. Samme antall takter på linja uansett
const tab = (takter, { slag = 4, b = 640, alt, t = "4/4" } = {}) => { const x0 = 74, tb = (b - x0 - 12) / takter.length, Y = i => 26 + (i - 1) * 24; let u = seri(6, i => strek(`M40 ${Y(i + 1)}H${b - 6}`, "var(--ink)", 1.3)) + TX(18, Y(1) + 6, "E", { f: "var(--ink)", s: 17 }) + TX(18, Y(2) + 6, "H", { f: "var(--ink)", s: 17 }) + TX(18, Y(3) + 6, "G", { f: "var(--ink)", s: 17 }) + TX(18, Y(4) + 6, "D", { f: "var(--ink)", s: 17 }) + TX(18, Y(5) + 6, "A", { f: "var(--ink)", s: 17 }) + TX(18, Y(6) + 6, "E", { f: "var(--ink)", s: 17 }) + strek(`M40 ${Y(1)}V${Y(6)}`, "var(--ink)", 2);
  takter.forEach((l, k) => { let p = 0; const x = x0 + k * tb; for (const [st, bd, sl] of l) { if (st) { const cx = x + p / slag * (tb - 14); u += R(cx - 9, Y(st) - 11, bd > 9 ? 26 : 18, 22, "var(--papir,#fff)", 4, 0) + TX(cx + (bd > 9 ? 4 : 0), Y(st) + 6, bd, { f: "var(--ink)", s: 19 }); } p += sl; } u += strek(`M${rd(k === takter.length - 1 ? b - 7 : x + tb - 18)} ${Y(1)}V${Y(6)}`, "var(--ink)", k === takter.length - 1 ? 3 : 1.6); }); return fig(b, 166, u, alt || "Et riff skrevet som tab, med seks linjer og tall", b); };
// Pianorull: noter som streker i et rutenett. n som i F.noter, fra–til i MIDI-tall
const rull = (n, fra, til, { slag = 4, b = 640, f = "#5b7fbf", alt, rute = .5 } = {}) => { const hv = ["C", "Ciss", "D", "Diss", "E", "F", "Fiss", "G", "Giss", "A", "B", "H"], rh = 22, x0 = 62, ev = []; let p = 0; for (const x of n.replace(/\|/g, " ").trim().split(/\s+/)) { const d = slagN(x); if (x[0] !== "r") ev.push([MIDI(x.split(":")[0].replace(/[~'>^]/g, "")), p, d]); p += d; } const X = v => x0 + v / p * (b - x0 - 6), Y = m => (til - m) * rh + 4, h = (til - fra + 1) * rh;
  return fig(b, h + 34, seri(til - fra + 1, i => { const m = til - i, sv = [1, 3, 6, 8, 10].includes(m % 12); return R(x0, Y(m), b - x0 - 6, rh, sv ? "#e3e7ef" : "#f7f9fc", 0, .6, "#b8bfcc") + R(0, Y(m), x0, rh, sv ? "#2b3346" : "#fff", 0, .8, "#7d8698") + TX(x0 - 8, Y(m) + 16, hv[m % 12], { s: 15, a: "end", f: sv ? "#fff" : S, v: 600 }); }) + seri(Math.round(p / rute) + 1, i => strek(`M${rd(X(i * rute))} 4V${h + 4}`, i * rute % slag === 0 ? "#3a4459" : "#aab2c1", i * rute % slag === 0 ? 2.2 : i * rute % 1 === 0 ? 1.2 : .6)) + ev.map(([m, q, d]) => R(X(q) + 1.5, Y(m) + 2, X(q + d) - X(q) - 3, rh - 4, f, 4, 1.6)).join("") + seri(Math.round(p / slag), i => TX(X(i * slag) + 4, h + 26, "Takt " + (i + 1), { s: 17, a: "start", f: "var(--ink)" })), alt || "En pianorull med streker i et rutenett", b); };
// Veikart: takter som ruter på rad. m: {takt: {f: "|:" foran, e: ":|" etter, o: tekst over, u: tekst under, k: "1." klamme}}
const vei = (n, m = {}, { b = 640, alt, slutt = 1 } = {}) => { const w = (b - 20) / n, y = 46, h = 58; return fig(b, 142, seri(n, i => { const q = m[i + 1] || {}, x = 10 + i * w; return seri(5, k => strek(`M${rd(x)} ${y + k * h / 4}H${rd(x + w)}`, "var(--ink)", 1)) + strek(`M${rd(x + w)} ${y}V${y + h}`, "var(--ink)", q.e ? 5 : 1.8) + C(x + w / 2, y + h / 2, 15, "var(--papir,#fff)", 1.4, "var(--ink)") + TX(x + w / 2, y + h / 2 + 6, i + 1, { s: 18, f: "var(--ink)" })
  + (q.f ? strek(`M${rd(x + 1)} ${y}V${y + h}`, "var(--ink)", 5) + C(x + 11, y + h * .37, 3, "var(--ink)", 0) + C(x + 11, y + h * .63, 3, "var(--ink)", 0) : "") + (q.e ? C(x + w - 10, y + h * .37, 3, "var(--ink)", 0) + C(x + w - 10, y + h * .63, 3, "var(--ink)", 0) : "") + (q.k ? strek(`M${rd(x + 3)} ${y - 6}V${y - 24}H${rd(x + w - 4)}`, "var(--ink)", 1.8) + TX(x + 10, y - 7, q.k, { s: 17, a: "start", f: "var(--ink)" }) : "") + (q.o ? TX(x + w - 2, y - 10, q.o, { s: 18, a: "end", f: "var(--ink)" }) : "") + (q.u ? TX(x + w, y + h + 26, q.u, { s: 18, a: "end", f: "var(--ink)" }) : ""); }) + strek(`M10 ${y}V${y + h}`, "var(--ink)", 1.8) + (slutt ? strek(`M${b - 5} ${y}V${y + h}`, "var(--ink)", 4) : ""), alt || "Et veikart gjennom et noteark med nummererte takter", b); };
const V8 = { S, NATT, PAPIR, GUL, ROD, BLA, GRONN, ORA, LILLA, GRA, LYS, P, C, E, R, G, TX, strek, fig, seri, id, flate, klipp, inn, instr, nokkel, romgrunn, lampe, staaldor, rommet, kasse, sofa, NOKLER, nokkelkort, omfang, MIDI, UG, VERS, akkL, under, sang, O, to, stabel, tomme, skjema, ark, SKRIFT, VERSSTIL, kompN, bassN, slagN, tab, rull, vei };

/* ---------- Forsiden ---------- */
const forsida = () => fig(1000, 880, klipp('<rect width="1000" height="880" rx="22"/>', flate(0, 0, 1000, 220, ["#26345a", "#4c5d86"]) + seri(9, i => { const x = i * 118 - 20, h = [92, 130, 76, 150, 108, 140, 84, 126, 98][i]; return R(x, 176 - h, 112, h + 6, ["#33405f", "#3c4a6d", "#2d3957"][i % 3], 2, 0) + seri(6, k => R(x + 16 + k % 3 * 30, 176 - h + 18 + Math.floor(k / 3) * 34, 16, 20, (i * 5 + k) % 4 === 0 ? "#ffd98a" : "#46557a", 1, 0)); }) + R(0, 176, 1000, 26, "#2a2f3c", 0, 0) + strek("M30 189H970", "#dfe3ea", 4, 'stroke-dasharray="44 34"') + R(0, 202, 1000, 26, "#6b4f3d", 0, 0)
  + G(0, 226, 1, romgrunn(1000, 660, 1)) + staaldor(150, 716, 1.75, 1) + lampe(400, 316, 1.5) + lampe(720, 316, 1.5) + seri(6, i => strek(`M${330 + i * 104} 390V404`, S, 3) + nokkel(330 + i * 104, 424, 1.15, GUL, 90)) + R(296, 374, 588, 18, "#7d5a36", 4, 2.4)
  + instr("trommesett", 540, 480, 330, 260) + instr("forsterker", 330, 600, 130) + instr("elbass", 418, 470, 230, 270) + instr("elgitar", 850, 540, 180, 200) + instr("notestativ", 250, 540, 130, 210)), "En by om kvelden med et rom i betong under gata. I rommet står trommer, bass, gitar og forsterker. På veggen henger seks nøkler på rad");

/* ---------- Boka ---------- */
bok("musikk-8", {
  navn: "Musikk 8", under: "Seks nøkler", fag: ["musikk"], trinn: 8, sett: ["musikk-10"], tegn: ["musikk", "sanger", "instrumenter", "musikkliv", "bolger"], v: () => V8, forside: forsida,
  om: "Under Torgveien 8 i Grunnvik ligger et gammelt tilfluktsrom i betong. I januar får 8B låne det som øvingsrom. De har fem måneder på seg til å lære å spille, få lyden under kontroll og bli venner med naboene.\n\nSeks voksne har også nøkkel. Etter tre uker ligger det et låtark i gitarkassa som ingen har sett før. Så kommer et noteark. Hver torsdag klokka ti, når rommet skal være tomt, spiller noen der nede.\n\nHvem? Alt du trenger for å finne det ut, står i boka: noter, frekvenser, form, tempo, musikkhistorie og litt lov og rett. På veien lærer du å øve smart, spille i band, lage beats, lytte med fagord og passe på ørene dine.",
  ord: {
    "akkord": "Tre eller flere toner som klinger samtidig. En powerakkord er et unntak med bare to ulike toner.",
    "albertibass": "En akkord som er delt opp i mønsteret dyp–lys–midt–lys.",
    "amplitude": "Hvor store utslagene i en lydbølge er. Større amplitude gir sterkere lyd.",
    "artikulasjon": "Hvordan tonene spilles: korte og adskilte eller bundet sammen.",
    "backbeat": "Trykk på 2 og 4, som oftest med skarptromma.",
    "ballade": "En gammel vise som forteller en historie. I dag brukes ordet også om rolige poplåter.",
    "barré": "Et grep der pekefingeren ligger flatt over flere strenger.",
    "besifring": "Akkorder skrevet med bokstaver og tegn, for eksempel Am og G/H.",
    "blåtone": "En tone som ligger litt lavere enn i durskalaen, mye brukt i blues.",
    "booker": "Den som avtaler spillejobber for artister.",
    "brekk": "En liten forandring i trommene som leder over i en ny del.",
    "bro": "En del med ny melodi, som regel før det siste refrenget.",
    "capo": "En klemme over gitarhalsen som gjør alle strengene like mye kortere.",
    "coda": "En egen avslutning som man hopper til.",
    "cover": "En ny innspilling av en låt som er utgitt før.",
    "D.C. al Fine": "Gå til begynnelsen, og stopp der det står *Fine*.",
    "desibel": "Måleenheten for lydstyrke, forkortet dB.",
    "dissonans": "En samklang som gnisser og vil videre.",
    "dominant": "Akkorden på femte trinn i skalaen. Den vil hjem til grunnakkorden.",
    "dynamikk": "Forskjellene i styrke i musikken.",
    "fast fortegn": "Kryss eller b etter nøkkelen, som gjelder i hele stykket.",
    "form": "Rekkefølgen på delene i musikken.",
    "fornorsking": "Politikken som skulle få samer og kvener til å bytte ut språk og kultur med norsk.",
    "frekvens": "Antall svingninger i sekundet, målt i hertz (Hz).",
    "Gramo": "Organisasjonen som samler inn penger til dem som er med på et opptak.",
    "groove": "Mønsteret bass og trommer lager sammen, og følelsen av at det svinger.",
    "grunnstilling": "Når grunntonen ligger nederst i akkorden.",
    "grunntone": "Tonen akkorden eller tonearten har navnet sitt fra.",
    "half-time": "Når skarptromma bare kommer på 3, så det kjennes halvparten så fort.",
    "i det fri": "Når vernetiden er over, og alle kan bruke et verk uten å spørre.",
    "joik": "Den tradisjonelle samiske musikkformen. Man joiker ikke om noen. Man joiker noen.",
    "kappleik": "Konkurranse i folkemusikk og folkedans.",
    "klangfarge": "Det som gjør at to instrumenter låter ulikt på samme tone. Den kommer av overtonene.",
    "klipping": "Når lyden er så sterk at toppene i opptaket kuttes.",
    "kvantisering": "Å flytte toner til nærmeste rute i et musikkprogram.",
    "kveding": "Tradisjonell sang uten instrumenter.",
    "kvint": "Avstanden mellom fem tonetrinn, for eksempel fra C opp til G. Sju halvtoner.",
    "MIDI": "Beskjeder om hvilken tone som spilles, når, hvor lenge og hvor hardt. MIDI er ikke lyd.",
    "omfang": "Avstanden fra den dypeste til den lyseste tonen du kan synge.",
    "omvending": "En akkord der en annen tone enn grunntonen ligger nederst.",
    "oppløsningstegn": "Tegnet som opphever et kryss eller en b.",
    "opphavsrett": "Retten den som har laget noe, har til å bestemme over verket.",
    "overtoner": "Svakere toner som klinger over grunntonen når noe svinger.",
    "pianorull": "Visningen i et musikkprogram der tonene er streker i et rutenett.",
    "planke": "Å finne ut hvordan en låt går ved å høre på den.",
    "polyfoni": "Når flere selvstendige melodier går samtidig.",
    "powerakkord": "Grunntone og kvint, uten ters. Skrives med tallet 5, for eksempel A5.",
    "produsent": "Den som leder en innspilling og bestemmer hvordan den skal låte.",
    "register": "Hvor høyt eller dypt musikken ligger.",
    "resonans": "Når noe begynner å svinge med en lyd utenfra.",
    "rondo": "En form der første del kommer igjen mellom nye deler: ABACA.",
    "sample": "Et utklipp fra et opptak som brukes i ny musikk.",
    "slått": "Et stykke i folkemusikken, oftest til dans.",
    "stev": "En sunget strofe på fire linjer.",
    "strofisk form": "Når alle versene har den samme melodien.",
    "støtte": "Å slippe lufta jevnt ut med hjelp av muskler i mage og rygg når du synger.",
    "synkope": "Når trykket flyttes bort fra det tunge slaget.",
    "tab": "Notasjon for strengeinstrumenter der linjene er strenger og tallene er bånd.",
    "tekstur": "Hvor mange lag musikken har, og hvordan de henger sammen.",
    "ters": "Avstanden mellom tre tonetrinn. Stor ters gir dur, liten ters gir moll.",
    "tinnitus": "Lyd i ørene som ikke kommer utenfra, ofte piping eller sus.",
    "TONO": "Organisasjonen som samler inn penger til dem som har skrevet musikk og tekst.",
    "triol": "Tre like lange toner der det ellers er plass til to.",
    "virkemiddel": "Et valg i musikken som skal gi en virkning."
  }
}, () => [
/* ============================== Kapittel 1 ============================== */
{ navn: "Øve, synge og spille", f: rommet({ lys: 0, i: [["gitar", 330, 150, 120, 150]], foran: kasse(480, 214, 110, 70) + kasse(498, 170, 74, 46, "#a87a4d"), alt: "Et tomt tilfluktsrom i betong med grønn ståldør, rør i taket, to pappesker og en gitar mot veggen" }),
  laer: ["øve på det vanskelige stedet, med et mål du kan sjekke", "forklare hva som skjer med stemmen i puberteten, og synge uten å presse", "lese grep, tab og besifring på gitar, og bruke capo", "bytte akkorder på piano med omvendinger", "bygge en groove der bass og basstromme treffer hverandre"],
  inn: [
    `Mandag 11. januar står 8B på fortauet foran Torgveien 8 i Grunnvik. Bak en dør ingen har lagt merke til, går en trapp ned. Tretti trinn. Nederst er det en ståldør som veier mer enn alle på bakerste rad til sammen.

«Tilfluktsrom», sier Reidar Moen, som er vaktmester. «Bygget for krig. Brukt til ingenting på mange år.»

Rommet er åtte meter langt. Det er kaldt, tomt og uvanlig stille. Klassen har søkt kommunen om å få øve her, og svaret er ja. Prøvetid til sommeren, på fire vilkår.`,
    { regel: "- Alt klassen setter inn, må kunne bæres ut igjen. I en krise skal et tilfluktsrom kunne gjøres klart på **72 timer**.\n- Ingen spiller etter klokka 21.30.\n- Kommunen henger opp en **lydmåler**. Den lagrer hvor sterk lyden er, og hvilke frekvenser som er sterkest. Den tar ikke opp lyd.\n- Fredag 4. juni er det åpen kveld for naboene. Da avgjøres det om klassen får beholde rommet.", navn: "Vilkårene" },
    `Læreren Borghild setter sammen en romkomité på fire. **Sanna** spiller bass. **Ravi** lager beater og kan mest om lyd. **Eirik** spiller gitar og synger, hvis stemmen vil. **Juni** spiller trommer og danser.

Det finnes seks nøkler til rommet, og alle er i bruk. Klassen får derfor ingen egen: Reidar eller Synne låser opp når de skal øve, og låser etter dem. Reidar har skrevet et kort for hver nøkkel.`,
    { f: nokkelkort(), t: "De seks nøkkelkortene. Alle svarte ærlig den dagen kortene ble skrevet.", bred: true },
    `Etter tre uker har klassen satt inn trommer, to forsterkere og en gitar. Da oppdager Ravi noe i loggen fra lydmåleren. Hver torsdag rett etter klokka 22 er det lyd i rommet. Døra er ikke brutt opp. Noen har låst seg inn.

«Vi kan henge opp et kamera», sier Eirik.

«Nei», sier Borghild. «Dere filmer ikke folk som tror de er alene. Finn ut hvem det er med hodet. Og så spør dere, høflig.»`,
    { regel: "- Den som spiller, er én av de seks med nøkkel.\n- Det er samme person hver torsdag, og hen synger, spiller og skriver selv.\n- Komiteen legger ikke skylda på noen før alle sporene er brukt.", navn: "Det komiteen går ut fra" },
    { tenk: "Les kortene en gang til. Hvem tror du det er, og hva bygger du det på? Skriv ned svaret og datoen. Du får seks spor, ett i hvert kapittel. De fem første stryker ett navn hver. Det sjette skal passe på den som er igjen.", svar: "Det finnes ingen fasit ennå. Poenget er å se om du skifter mening, og hva som i så fall får deg til det." },
    `### Slik bruker du boka

Grunnvik, rommet og menneskene er funnet på. Låta «Under gata» er laget til boka. Musikken, historien, lovene og tallene ellers er ekte.

- **♪ Hør** betyr at det er lyd på nettsiden. Leser du på papir, får du vite hva du skulle ha lyttet etter.
- **Oppgavene** har fem grader, fra Start til Ekspert. Fasiten står bakerst.
- **Instrument** er en fordel, men ikke et krav. Et bord, en stemme og en telefon rekker langt.

**H og B.** I Norge heter tonen rett under C **H**. Halvtonen under den heter **B**. I engelske bøker, på nettet og i mange apper heter de samme to tonene *B* og *B♭* (B flat). Ser du akkorden B i en engelsk låt, er det altså den vi kaller H.`
  ],
  del: [
  { navn: "Øv smart", ferd: ["mu8-ovingsplan"], km: "KM13732", antall: [1, 1, 1, 1, 0], inn: [
    `Den første øvingen går slik: Alle spiller «Kalinka» fra start, det sprekker i den sjette takten, Eirik sier «en gang til», og alle spiller fra start. Etter en halvtime kan de fem første taktene svært godt. Den sjette er like dårlig.

Det er den vanligste måten å øve på, og den virker dårlig. Du øver mest på det du kan, og minst på det du ikke kan.

### Finn stedet

Se hva som skjer når du deler opp. Låta har åtte takter. Går det galt i én av dem, sitter sju allerede. Da er det **den ene** du skal øve på:

1. Finn det nøyaktige stedet. Ikke «i midten», men «byttet fra slag 2 i takt 6 til takt 7».
2. Spill bare det stedet, med **én tone før og én tone etter**. Det er ofte veien inn eller ut som er problemet.
3. Senk tempoet til alt blir riktig. Fingrene lærer det du gjør, også feilene.
4. Klarer du det **tre ganger på rad**, kan du øke litt.
5. Sett stedet inn igjen mellom takten før og takten etter.`,
    { eks: "Sanna klarer takt 6 i 60 slag i minuttet (bpm). Låta skal gå i 104. Hun øker med 4 om gangen.", los: ["Fra 60 til 104 er det 44.", "44 : 4 = 11 steg.", "Hun trenger tre riktige på rad for hvert steg, altså minst 36 riktige forsøk når det første tempoet er med.", "Takten varer rundt to sekunder i 60 bpm. Hele jobben tar under ti minutter, også med pauser.", "Ti minutter på det rette stedet slår en halvtime fra start."] },
    { visste: "I en amerikansk studie fra 2009 øvde 17 pianister på det samme korte stedet i et vanskelig stykke. Dagen etter ble de testet. De beste hadde ikke øvd lengst. De hadde størst *andel riktige forsøk*: De stoppet ved feilen, fant årsaken og rettet den med en gang." },
    `### Et mål du kan sjekke

«Jeg skal bli bedre på gitar» høres fint ut, men du får aldri krysset det av. Et godt mål svarer på tre spørsmål: **Hva** skal du klare? **Hvor godt?** **Når?**`,
    { tab: [["Uklart", "Kan sjekkes"], ["Bli bedre på bass", "Spille bassen i refrenget uten stopp i 80 bpm før fredag"], ["Lære låta", "Synge vers 1 uten ark på onsdag"], ["Bli raskere", "Gå fra 60 til 80 bpm i takt 6 på fire dager"], ["Øve mer", "Ti minutter fire dager denne uka"]] },
    `### Spre øvingen

Seksti minutter i uka kan brukes på to måter: én time på søndag, eller ti minutter seks dager. Tida er den samme, men resultatet blir ulikt. Hjernen fortsetter å lagre det du har øvd på, også mens du sover. Seks økter gir seks netter. I tillegg må du *hente fram* det du lærte i går, og det styrker minnet mer enn å gjenta noe du nettopp gjorde.

En økt på femten minutter kan se slik ut:`,
    { f: fig(640, 150, [["Varm\nopp", 2, "#c9d8ea"], ["Vanskelig\nsted", 6, "#e8b8a8"], ["Hele\ndelen", 4, "#f0dca0"], ["Noe du\nkan", 2, "#bcd8c4"], ["Logg", 1, "#cfc7e4"]].reduce(([u, x], [n, m, f]) => { const b = m * 42; return [u + R(x, 24, b - 4, 74, f, 5) + (m > 1 ? TX(x + b / 2 - 2, n.includes("\n") ? 55 : 66, n, { s: 18 }) : `<g transform="translate(${x + 24} 90) rotate(-90)">${TX(0, 0, n, { s: 17, a: "start" })}</g>`) + TX(x + b / 2 - 2, 126, m + " min", { s: 17, f: "var(--ink)", v: 600 }), x + b]; }, ["", 6])[0], "En øvingsøkt på femten minutter delt i fem bolker. Det vanskelige stedet har fått mest tid"), t: "Femten minutter. Det vanskelige stedet kommer tidlig, mens du er uthvilt. Du slutter med noe du kan." },
    `**Loggen** er én setning: Hva gikk galt, hva gjorde du, og hvor begynner du neste gang? «Lillefingeren kommer for sent til C. Begynn på 72.» Da slipper du å bruke de første fem minuttene i morgen på å finne ut hvor du var.`,
    ...sang("kalinka", { t: "♪ Hør på nettsiden. Komiteens første øvelåt. I takt 6 ligger de samme tonene som i takt 2, men teksten er annerledes, og derfor snubler de.", over: true, gjor: "1. Lær uttalen uten melodi. Trykket ligger på *lin* i Ka-**lin**-ka.\n2. Syng refrenget sakte, rundt 60 bpm.\n3. Finn stedet der gruppa snubler. Øv bare på det, med én tone før og én etter.\n4. Syng det fire ganger på rad. Øk tempoet for hver gang. Det er slik sangen ofte blir framført, og nå vet dere hvorfor det går an." }),
    { feil: "«Jeg spilte gjennom låta fem ganger, så nå har jeg øvd.» Å spille gjennom er å **prøve** seg. Det er gøy, og det er lov, og det er nyttig rett før en konsert. Men skal du bli bedre, må du stoppe ved feilen." }
  ], oppg: [
    O(1, "Hva er målet når du øver sakte?", "At alt blir riktig. Fingrene lærer det du gjør, også feilene."),
    O(2, "Du øver på takt 6 i «Kalinka». Hvor mye av takt 5 og takt 7 bør du ta med, og hvorfor?", "Én tone før og én etter. Det er ofte veien inn i eller ut av takten som er vanskelig."),
    O(3, "Gjør målene mulige å sjekke:\n\na) Lære å synge «Kalinka».\n\nb) Bli flinkere til å holde takten.", "For eksempel: a) Synge hele refrenget uten ark i 80 bpm på torsdag. b) Klappe på 2 og 4 til en hel låt uten å miste pulsen, innen fredag."),
    O(4, "Eirik øver en time hver søndag. Han sier at han glemmer alt til neste gang. Forklar hvorfor, og lag en plan for den samme timen.", "Det går sju dager og bare én natt fra øvingen til hjernen har lagret den, og så ingenting. Seks økter på ti minutter gir seks netter og fem ganger der han må hente fram det han lærte."),
    O(5, "Lytt til deg selv eller en venn som øver i fem minutter. Lag to kolonner: *riktige forsøk* og *forsøk med feil*. Regn ut hvor stor andel som var riktige. Hva ville gjort andelen større?", "Andelen er riktige forsøk delt på alle forsøk. Senk tempoet, eller velg et kortere sted. Blir det over åtte av ti riktige, kan du øke.")
  ] },
  { navn: "Stemmen i forandring", ferd: ["mu8-stemmen"], km: "KM13730 KM13732", antall: [1, 1, 1, 1, 0], inn: [
    `Eirik skal synge vers 1 av «Michael, Row the Boat Ashore». På *hallelujah* hopper stemmen en oktav opp og kommer ned igjen et annet sted. Det blir stille.

«Fin overgang», sier Juni.

### Hva som skjer

Øverst i luftrøret sitter **strupehodet**, et lite rom av brusk. Inne i det ligger to **stemmelepper** (mange sier stemmebånd). Når du puster, er de åpne. Når du synger, ligger de inntil hverandre, og lufta fra lungene får dem til å svinge.

I puberteten vokser strupehodet, og stemmeleppene blir lengre og tykkere. En lang og tykk streng svinger saktere enn en kort og tynn, og tonen blir dypere. Det samme gjelder her.

**Stemmeskiftet skjer hos alle.** Hos mange gutter synker stemmen mye, i snitt omtrent åtte halvtoner. Hos jenter er forandringen mindre, men den er der, og klangen blir ofte luftigere en periode. Mye av det skjer på ti til fjorten måneder. Hos noen begynner det i sjette klasse, hos andre i tiende.

Når stemmen sprekker, er det ikke fordi noe er ødelagt. Musklene skal styre et instrument som har byttet størrelse uten å si fra. De trenger tid og øving. Du skal altså ikke slutte å synge. Du skal synge **der det er behagelig**, og bytte oktav når du vil.`,
    { f: F.bilde("stemmen", { navn: true, anim: false, maks: 380 }), t: "Stemmen er et blåseinstrument: Lungene gir luft, stemmeleppene lager tonen, og hals, munn og nese gir den klang." },
    `### Pusten

Pusten er motoren. Når du er nervøs, løfter skuldrene seg, og lufta tar slutt midt i linja. Prøv dette:

1. Legg en hånd på magen og en på siden, over beltet.
2. Pust inn på fire slag. Hendene skal flytte seg. Skuldrene skal ligge i ro.
3. Slipp lufta ut på «sss» så **jevnt** du kan i tolv slag.

Å holde lufta jevn med musklene i mage, sider og rygg kalles **støtte**. Den gjør at tonen ikke faller når du kommer til slutten av linja.`,
    { gjor: "Bruk tre minutter før dere synger.\n\n1. **Rist** løs armer, skuldre og kjeve.\n2. **Blås** «sss» i tolv slag, to ganger.\n3. **Leppetrill:** Blås så leppene bruser, og la tonen gli opp og ned.\n4. **Summ** på en behagelig tone. Kjenn at det kiler i leppene.\n5. **Fem toner** opp og ned på «nå». Flytt en halvtone opp for hver gang. Stopp når det begynner å stramme.", navn: "Oppvarming", f: F.noter("C4:.5 D4:.5 E4:.5 F4:.5 G4:.5 F4:.5 E4:.5 D4:.5 | C4:4 | C#4:.5 D#4:.5 F4:.5 F#4:.5 G#4:.5 F#4:.5 F4:.5 D#4:.5 | C#4:4", { takt: "4/4", b: 560 }) },
    `### Omfanget ditt

Avstanden fra den dypeste til den lyseste tonen du kan synge uten å presse, kalles **omfanget**. Det måles i halvtoner. En sang har også et omfang: fra den dypeste til den lyseste tonen i melodien.

Regelen er enkel. **Omfanget til sangen må være like stort som ditt eller mindre.** Er sangen for høy, kan du flytte den ned. Er sangen *for vid*, hjelper det ikke å flytte den. Da stikker den ut i en av endene uansett.`,
    { eks: "Klassen skal synge «Michael, Row the Boat Ashore» i D-dur. Melodien går fra D til H.", los: ["Tell halvtoner fra D til H: Diss, E, F, Fiss, G, Giss, A, B, H. Det er 9.", "En stemme med et omfang på 11 halvtoner har plass til sangen.", "Hvis den stemmen går fra lav F til E, må sangen flyttes ned: D blir til F, 9 halvtoner lavere (eller 9 pluss en hel oktav for en dyp stemme). Da går den fra F til D.", "Sangen passer, men i en annen toneart. Forskjellen på *for høy* og *for vid* er viktig."] },
    { f: omfang(NOKLER.map((k, i) => [k[0].split(" ")[0] + ": " + (MIDI(k[7]) - MIDI(k[6])), k[6], k[7], ["#7fa3cf", "#d99a8f", "#9fc3a8", "#e3c37a", "#b7a5d6", "#93b8c4"][i]])), t: "På den første samlingen for alle med nøkkel fant Borghild omfanget til hver av dem. Tallet er antall halvtoner. Oddvar ble hes av sykdom for mange år siden og leder koret fra pianoet." },
    ...sang("michael_row", { t: "♪ Hør på nettsiden. En forsanger tar linja om båten, og alle svarer *hallelujah*. I linja «Michael, row the boat ashore» er tonene D–Fiss–A en brutt D-akkord.", over: true, gjor: "1. Syng refrenget i den oktaven som passer deg. Halve gruppa kan synge en oktav under den andre.\n2. Bytt på å være forsanger. Forsangeren velger tempo, og de andre må følge årene.\n3. Flytt sangen ned til C-dur (akkordene blir C, F, Dm, G7) og syng den en gang til. Hvem fikk det lettere, og hvem fikk det verre?" }),
    { visste: "Sangen ble skrevet ned av nordstatsfolk som hørte svarte roere på øyene utenfor Sør-Carolina under borgerkrigen, og den ble trykt i 1867. Roerne hadde nettopp vært slaver. Navnene på dem som hadde laget den, ble ikke skrevet ned, og derfor vet vi dem ikke." },
    { feil: "Å hviske eller kremte når du er hes. Begge deler sliter på stemmeleppene. Drikk vann, svelg i stedet for å kremte, og la stemmen hvile. Er du hes i flere uker, bør en lege se på det." },
    `### Å treffe tonen

«Jeg er tonedøv» er det mange som sier og svært få som er. Å treffe en tone er noe øret og stemmen lærer sammen. Trikset er å lytte først, summe svakt og la stemmen **gli** til den smelter sammen med tonen du hører. Når de to er like, slutter det å dirre mellom dem.

Prøv med en venn: Den ene holder en tone på «å». Den andre begynner for lavt og glir sakte oppover. Stopp når det blir helt rolig. Bytt.`
  ], oppg: [
    O(1, "Hvorfor blir stemmen dypere i puberteten?", "Strupehodet vokser, og stemmeleppene blir lengre og tykkere. Da svinger de saktere."),
    O(2, "En sang går fra C til A. Hvor mange halvtoner er omfanget?", "9 halvtoner."),
    O(3, "Noen synger behagelig fra A til høy C, altså 15 halvtoner. Sangen går fra D til høy E, 14 halvtoner. Kan hen synge sangen? Hva må gjøres?", "Ja, men den må flyttes ned. Fra E til C er det fire halvtoner. Flyttes den ned fire, går den fra B til C, og B er innenfor. (Fem ned, fra A til H, går også.)"),
    O(4, "Hva er forskjellen på en sang som er *for høy*, og en sang som er *for vid* for deg? Forklar hva som hjelper i hvert tilfelle.", "Er den for høy, hjelper det å bytte toneart eller oktav. Er den for vid, har den større omfang enn stemmen din. Da må du endre melodien eller la noen andre ta de ytterste tonene."),
    O(5, "Finn ditt eget omfang: Syng «nå» så dypt og så lyst du kan uten å presse, og finn tonene på et instrument eller i en stemmeapp. Velg en sang i boka, og regn ut hvilken toneart som passer deg best. Begrunn.", "Sjekk at omfanget til sangen er mindre enn ditt, og legg den omtrent midt i stemmen, så du har noen halvtoner til overs i begge ender. Gjenta målingen om en måned.")
  ] },
  { navn: "Gitar: barré, tab og capo", ferd: ["mu8-gitar"], km: "KM13730 KM13738", antall: [1, 0, 1, 1, 1], inn: [
    `Fredag 29. januar skal Eirik stemme gitaren. I kassa, under reservestrengene, ligger et brettet ark. Det er ikke hans. Det er håndskrevet, med blyant, og øverst står det:`,
    { f: ark(640, 250, `<g ${SKRIFT}>` + TX(60, 78, "Under gata", { s: 34, a: "start" }) + TX(60, 116, "Capo i 3. bånd. Da passer den stemmen min.", { s: 21, a: "start", v: 500 }) + TX(60, 146, "Rolig, ♩ = 80", { s: 21, a: "start", v: 500 }) + TX(60, 190, "Bro:  Em   Em   C   C   Am   Am   D   D", { s: 21, a: "start", v: 500 }) + TX(60, 218, "(ingen ord ennå)", { s: 20, a: "start", v: 500, f: "#7a5a4a" }) + "</g>" + instr("plekter", 540, 40, 46), "Et håndskrevet ark med tittelen Under gata, capo i tredje bånd, tempo 80 og åtte akkorder til en bro uten ord"), t: "Toppen av arket. Under sto to vers og et refreng med noter og grep. De kommer lenger ned." },
    `«Hvem har laget den?» spør Sanna.

Ingen svarer. Eirik setter seg med gitaren. Det første han må finne ut, er hva **capo** betyr.

### Grep og bånd

Gitaren har seks strenger. Fra tykk til tynn heter de E, A, D, G, H og E. Metallstripene på halsen heter **bånd**, og hvert bånd er **én halvtone**. Trykker du ned en streng i 3. bånd, klinger den tre halvtoner lysere enn når den er åpen.`,
    { f: to([F.grep("gitar", "G"), 116], [F.grep("gitar", "Em"), 116], [F.grep("gitar", "C"), 116], [F.grep("gitar", "D"), 116], [F.grep("gitar", "Am"), 116]), t: "Grepene i «Under gata». Ring over strengen betyr åpen, kryss betyr at den ikke skal klinge." },
    `En **capo** er en klemme som du setter over alle strengene. Da blir hele gitaren kortere, og alt klinger lysere. Grepene er de samme, men akkordene får nye navn. Med capo i 2. bånd klinger grepet G som A, fordi A ligger to halvtoner over G: *G – Giss – A*.`,
    { tab: [["Grep", "Capo 1", "Capo 2", "Capo 3"], ["G", "Giss", "A", "B"], ["C", "Ciss", "D", "Ess"], ["D", "Diss", "E", "F"], ["Em", "Fm", "Fissm", "Gm"], ["Am", "Bm", "Hm", "Cm"]], t: "Hva du griper, og hva som klinger. (Giss og Ass er samme tangent. Det samme er Diss og Ess.)" },
    `### Barré: fingeren som capo

I et **barrégrep** ligger pekefingeren flatt over flere strenger. Den gjør samme jobb som capoen, bare at den kan flyttes midt i låta. F er det første de fleste lærer: E-grepet, skjøvet ett bånd opp, med pekefingeren som ny kant.`,
    { f: to([F.grep("gitar", "F"), 130], [F.grep("gitar", "Fmaj7"), 130]), t: "F med barré, og Fmaj7, som er lettere og passer nesten overalt der det står F." },
    `Alle som har lært gitar, husker den uka de hatet F. Tre ting hjelper: Rull pekefingeren litt over på siden, hold tommelen midt bak halsen, og flytt fingeren helt inntil båndet. Bruk Fmaj7 så lenge F skurrer. Det er ikke juks.

Belønningen er at samme form gir nye akkorder når du flytter den: **F** i 1. bånd, **Fiss** i 2., **G** i 3. og **A** i 5. bånd.`,
    { regel: "Capo eller barré **flytter** alle tonene like langt. Tonearten blir ny, men avstanden mellom tonene i melodien er nøyaktig den samme.", navn: "Å flytte" },
    { eks: "En låt går A – E – Fissm – D. Fissm er vanskelig å gripe. Finn lettere grep.", los: ["Prøv capo i 2. bånd. Da klinger alt to halvtoner lysere enn grepet, så grepene må være to halvtoner *lavere* enn akkordene.", "A ned to: Giss, **G**. E ned to: Diss, **D**.", "Fissm ned to: F, E, altså **Em**. Moll blir moll. D ned to: Ciss, **C**.", "Grepene blir G – D – Em – C, de samme som i refrenget på «Under gata».", "Sjekk én vei tilbake: Grepet Em og to bånd opp gir F, Fiss, altså Fissm. Det stemmer."] },
    { les: "Under gata", dikt: true, tekst: VERS.map((v, i) => i === 1 ? v : `**${i ? 2 : 1}.** ${v}`).join("\n\n"), av: "Tekst og musikk er laget til boka.", f: under("vers", { noter: { b: 740 } }) + under("ref", { noter: { b: 740 } }) + VERSSTIL, t: "♪ Hør på nettsiden. Skrevet med grepene, altså i G-dur. Med capo i 3. bånd klinger alt i B-dur. Verset holder seg for det meste mellom E og D. Refrenget hopper opp til den lyseste tonen, E." },
    { gjor: "1. Spill grepene G – Em – C – D, fire slag på hver, i 60 bpm. Bytt på eneren selv om grepet ikke er ferdig.\n2. Legg på et slag ned på hvert taktslag. Så ned–ned–opp–opp–ned–opp.\n3. Syng verset. Én spiller, resten synger. Setningene begynner på eneren.\n4. Bytt oktav der det trengs. Arket sier ingenting om hvem som skal synge hva.", navn: "Slik gjør dere" },
    `### Tab

**Tab** (tabulatur) viser hvor fingrene skal, ikke hva tonene heter. De seks linjene er strengene. Tallet er båndet, og 0 er åpen streng. Den **tynneste** strengen står **øverst**, fordi lyse toner står høyt på papiret.`,
    { f: tab([[[5, 0, .5], [5, 0, .5], [5, 3, .5], [5, 0, .5], [4, 1, .5], [4, 0, .5], [5, 3, 1]], [[5, 0, .5], [5, 0, .5], [5, 3, .5], [5, 0, .5], [6, 3, 1], [0, 0, 1]], [[5, 0, .5], [5, 0, .5], [5, 3, .5], [5, 0, .5], [4, 1, .5], [4, 0, .5], [5, 3, 1]], [[4, 2, .5], [4, 0, .5], [5, 3, .5], [6, 3, .5], [5, 0, 2]]]) + F.sang("riff_rusten_port", { b: 600, maks: 640 }), t: "«Rusten port», laget til Skolen, først som tab og så som noter. ♪ Hør på nettsiden: gitar med vreng, og en liten halvtone (Ess til D) som gjør riffet surt på en god måte." },
    `### Powerakkorder

En vanlig akkord har tre ulike toner: grunntone, ters og kvint. Tersen bestemmer om den er dur eller moll. En **powerakkord** har bare grunntone og kvint, og skrives med tallet 5: A5, D5, E5. Uten ters er den *verken dur eller moll*.

Hvorfor kaste bort tersen? Fordi vreng lager mange nye overtoner. En hel akkord med mye vreng blir fort grøt. To toner tåler det.`,
    { feil: "Å lese tab opp ned. Når gitaren ligger i fanget, er den tynneste strengen *nederst*. I taben er den *øverst*. Sjekk med første tall: Er riffet mørkt, ligger tallene på de to nederste linjene." }
  ], oppg: [
    O(1, "Hva heter akkorden når du griper C og har capo i 2. bånd?", "D."),
    O(2, "I hvilket bånd må du sette capoen når du griper D og akkorden skal klinge F?", "3. bånd. D – Diss – E – F."),
    O(3, "Skriv de fire akkordene i refrenget på «Under gata» slik de *klinger* med capo i 3. bånd: G, D, Em, C.", "B, F, Gm og Ess."),
    O(4, "En venn vil spille «Under gata» på piano sammen med Eirik og spiller G – D – Em – C. Det låter forferdelig. Forklar hvorfor, og gi to løsninger.", "Gitaren klinger tre halvtoner høyere på grunn av capoen. Enten må pianisten spille B – F – Gm – Ess, eller så må Eirik ta av capoen."),
    O(5, "Lag et riff på to takter med bare åpne strenger og 3. bånd på de to tykkeste strengene. Skriv det som tab, og skriv tonenavnene under. Hvor ligger spenningen i riffet?", "Tonene du har, er E og G på den tykke E-strengen og A og C på A-strengen. For eksempel E E G E | A C A G. Pauser gir ofte mer spenning enn flere toner.")
  ] },
  { navn: "Piano: omvendinger", ferd: ["mu8-piano"], km: "KM13730 KM13738", antall: [1, 1, 1, 1, 0], inn: [
    `Det fins ikke noe piano i rommet, og det får ikke bli noe heller: 72-timersregelen. Men det finnes et keyboard på ni kilo, og Sanna får prøve.

Hun spiller C, så F, så G, så C. Hånda hopper som en frosk over tangentene, og hver gang hun lander, må hun se ned.

«Du flytter hele hånda», sier Synne, som er bandlærer. «Flytt heller fingrene.»

### Tre måter å stable de samme tonene på

C-akkorden har tonene **C, E og G**. Rekkefølgen er fri. Ligger C nederst, er akkorden i **grunnstilling**. Flytter du C en oktav opp, blir E den nederste. Det er **1. omvending**. Flytter du E opp også, ligger G nederst: **2. omvending**.`,
    { f: to([F.klaver({ fra: "C4", til: "G5", merk: { C4: "1", E4: "3", G4: "5" }, navn: true }), 300], [F.klaver({ fra: "C4", til: "G5", merk: { E4: "1", G4: "2", C5: "5" }, navn: true }), 300], [F.klaver({ fra: "C4", til: "G5", merk: { G4: "1", C5: "3", E5: "5" }, navn: true }), 300]), t: "C-dur i grunnstilling, 1. omvending og 2. omvending. Tallene er fingrene i høyre hånd: 1 er tommelen." },
    `Alle tre heter C. De har de samme tonene, men ulik klang: Grunnstillingen står støtt, og omvendingene lener seg litt framover.

### Trikset: la fellestonen ligge

Når du bytter akkord, let etter toner som finnes i begge. Hold dem nede, og flytt resten så lite som mulig.`,
    { eks: "Fra C til F.", los: ["C-dur er C–E–G. F-dur er F–A–C.", "Felles tone: **C**. Den blir liggende.", "E går opp til F, en halvtone. G går opp til A, to halvtoner.", "Hånda ligger nå på C–F–A. Det er F i 2. omvending.", "To fingre har flyttet seg, til sammen tre halvtoner. Med grunnstilling ville alle tre flyttet seg fem."] },
    { f: F.hor({ bpm: 72, spor: [{ n: "C4+E4+G4:2 C4+F4+A4:2 | B3+D4+G4:2 C4+E4+G4:2", i: "piano" }, { n: "C3:2 F2:2 | G2:2 C3:2", i: "piano", s: .6 }] }, { t: "Hør", takt: "4/4", akk: ["C", "F", "G", "C"], b: 520 }), t: "♪ Hør på nettsiden. C – F – G – C uten et eneste hopp. Toppstemmen går G–A–G–G, og venstre hånd spiller grunntonene." },
    `### Skråstreken

Noen ganger bestemmer den som har skrevet låta, hvilken tone bassen skal ha. Da står det en **skråstrek** i besifringen: **G/H** er en G-akkord med H nederst. Bokstaven etter streken er *bassen*, ikke en ny akkord.

Hvorfor bry seg? Fordi bassen da kan gå trinnvis. Fra C til G til Am hopper bassen C – G – A. Skriver du C – **G/H** – Am, går den C – H – A, som en trapp. Den lille forandringen er brukt i tusenvis av låter.`,
    { f: F.lyder([{ bpm: 76, spor: [{ n: "C4+E4+G4:2 B3+D4+G4:2 C4+E4+A4:2 C4+E4+G4:2", i: "piano" }, { n: "C3:2 G2:2 A2:2 C3:2", i: "piano" }] }, { bpm: 76, spor: [{ n: "C4+E4+G4:2 B3+D4+G4:2 C4+E4+A4:2 B3+E4+G4:2", i: "piano" }, { n: "C3:2 B2:2 A2:2 G2:2", i: "piano" }] }], { navn: ["Bassen hopper", "Bassen går i trapp"] }) + F.noter("C3:2 B2:2 | A2:2 G2:2", { takt: "4/4", nokkel: "f", akk: ["C", "G/H", "Am", "C/G"], navn: true, b: 460 }), t: "♪ Hør på nettsiden, og legg merke til hvor mye mer retning den andre har. Notene viser bassen i trapp." },
    `### Samme akkord, fire mønstre

En akkord kan ligge i fire slag, slås an på hvert slag, deles opp nedenfra (**brutt akkord**) eller spilles i mønsteret *dyp–lys–midt–lys*. Det siste heter **albertibass** og er vanlig hos Mozart. Brutte akkorder gir bevegelse uten å bli tungt, og de sparer deg for å slå tre toner samtidig.

Bach skrev et helt stykke der *alt* er brutte akkorder. Det er ingen melodi å synge. Likevel hører du tydelig hvor det går, fordi akkordene bytter for hver takt.`,
    ...sang("preludium_c", { akk: true, deler: [[1, 4]], av: "Johann Sebastian Bach, 1722 (død 1750). De fire første taktene.", t: " ♪ Hør på nettsiden. Hver takt er én akkord, spilt to ganger. Legg merke til takt 2 til 4: Dm7, G7 og hjem til C.", gjor: "1. Spill hver takt som én samlet akkord først: alle tonene på én gang. Da finner hånda fram.\n2. Del den opp: to toner i venstre hånd, tre i høyre, nedenfra og opp.\n3. Hold jevnt tempo. Lytt etter tonen øverst i hver takt. Den er nesten en melodi.\n4. Uten piano: Del akkordene mellom fem stemmer eller fem telefoner med en piano-app. Hver tar sin tone." }),
    { feil: "Å tråkke ned høyre pedal og bli stående. Pedalen løfter demperne, så alle toner klinger videre, også de fra forrige akkord. Løft foten *idet* du slår an den nye akkorden, og tråkk ned igjen med en gang." }
  ], oppg: [
    O(1, "Hvilken tone ligger nederst når G-dur (G–H–D) er i 1. omvending?", "H."),
    O(2, "Hvilke toner har Am (A–C–E) og F (F–A–C) felles?", "A og C."),
    O(3, "Hånda ligger på E–G–C. Finn den nærmeste F-akkorden, og skriv hvor mange halvtoner hver finger flytter seg.", "F–A–C: E går opp én, G går opp to, og C blir liggende. Det er F i grunnstilling."),
    O(4, "Finn en vei gjennom G – Em – C – D (verset i «Under gata») der hånda flytter seg så lite som mulig. Skriv tonene i hver akkord nedenfra og opp.", "For eksempel G–H–D, G–H–E, G–C–E og Fiss–A–D. Mellom de tre første flytter bare én finger seg om gangen."),
    O(5, "Skriv en basslinje til C – G – Am – Em – F – C – F – G som går mest mulig trinnvis nedover, med skråstreker der det trengs. Forklar hva du oppnår.", "C – G/H – Am – Em/G – F – C/E – F/D eller Dm – G. Bassen går C–H–A–G–F–E–D og hopper så til G. Det gir retning, fordi øret følger den dypeste linja nedover.")
  ] },
  { navn: "Bass og trommer som låser", ferd: ["mu8-bassogtrommer"], km: "KM13730", antall: [1, 1, 1, 1, 0], inn: [
    `Juni spiller trommer med begge armer, et bein og alt hun har. Sanna spiller bass med så mange toner som får plass. Begge er flinke. Sammen høres det ut som en flytting.

Synne skrur ned alt. «Juni, bare basstromma. Sanna, bare én tone. Treff hverandre.»

### Bygg nedenfra

En **groove** er mønsteret som bass og trommer lager sammen, og følelsen av at det svinger. Du bygger den lettest nedenfra:

1. **Basstromma** gir tyngde. Den slår nesten alltid på eneren.
2. **Bassen** treffer de samme slagene som basstromma, og spiller som regel *grunntonen* i akkorden på eneren.
3. **Skarptromma** slår på 2 og 4. Det heter **backbeat**.
4. **Hi-haten** fyller inn med jevne åttedeler og viser hvor tett rytmen er.

Når bassen og basstromma treffer samtidig, sier vi at de **låser**. Da høres de ut som ett stort instrument.`,
    { f: F.trommer({ basstromme: "x.....x.x.......", skarptromme: "....x.......x...", hihat: "x.x.x.x.x.x.x.x." }, { spill: true, bpm: 80 }) + F.noter("G2:1.5 G2:.5 G2 B2", { takt: "4/4", nokkel: "f", akk: ["G"], b: 460 }), t: "♪ Hør på nettsiden. Grooven i «Under gata». Basstromma slår i rute 1, 7 og 9. Bassen slår på akkurat de samme stedene og legger til en tone på fireren." },
    `### Bassen

En elbass har fire strenger: **E, A, D og G**. Det er de samme navnene som på de fire dypeste gitarstrengene, bare en oktav lavere. Hvert bånd er en halvtone. Vil du spille C, går du til A-strengen og teller tre bånd: *B – H – C*.`,
    { tab: [["Streng", "Åpen", "3. bånd", "5. bånd"], ["G (tynnest)", "G", "B", "C"], ["D", "D", "F", "G"], ["A", "A", "C", "D"], ["E (tykkest)", "E", "G", "A"]], t: "Femte bånd gir samme tone som neste åpne streng. Slik kan du stemme bassen etter seg selv." },
    `Bassen er **limet** i bandet. Den har både rytme, som trommene, og tone, som gitaren. Bytter bassen tone for tidlig, tror alle at akkorden har skiftet.

Her er tre basslinjer som er laget til Skolen. De er i tre ulike stiler, men alle begynner takten på grunntonen.`,
    { f: F.sang("bass_garasjen", { b: 600, maks: 640 }) + F.sang("bass_lavvann", { b: 600, maks: 640 }) + F.sang("bass_trappehopp", { b: 600, maks: 640 }), t: "♪ Hør på nettsiden. «Garasjen» (rock) har jevne åttedeler. «Lavvann» (hiphop) har lange toner og mye luft. «Trappehopp» (funk) er korte toner og små hull." },
    { gjor: "**Uten instrumenter:** Del dere i tre. Gruppe 1 tramper basstromma på rute 1, 7 og 9 (si «dum … du-dum»). Gruppe 2 klapper på 2 og 4. Gruppe 3 synger basstonene på «dom», akkurat sammen med trampet.\n\n**Med instrumenter:** Spill «Garasjen» sakte, 80 bpm. Trommisen spiller bare basstromme på 1 og 3 og skarptromme på 2 og 4. Bassisten legger seg inntil. Når det sitter, økes tempoet til 116.\n\n**Lytteprøven:** Ta bort skarptromma og hi-haten. Sitter det fortsatt, låser dere.", navn: "Slik gjør dere", f: F.trommer({ basstromme: "X.......X.X.....", skarptromme: "....X.......X...", hihat: "x.x.x.x.x.x.x.x." }, { spill: true, bpm: 100 }) },
    `### Når bassen forlater grunntonen

Holder du deg på grunntonen, kan ingenting gå galt. Det kan heller ingenting skje. Etter noen takter vil du videre, og da finnes det tre trygge veier:

- **Kvinten.** Fra C er den G. Den ligger på nabostrengen, to bånd opp, og passer til både dur og moll.
- **Oktaven.** Samme tone, men lysere: to strenger og to bånd opp. Den gir sprett uten å endre harmonien.
- **Ledetonen.** På det siste slaget før akkorden bytter, spiller du en tone rett over eller under den neste grunntonen. Fra C til F kan du gå innom E. Øret hører at noe er på vei, og eneren kjennes som en landing.

Alt annet er krydder. Skriver låta en skråstrek i besifringen, er det likevel den tonen du skal ha, og ikke grunntonen.

`,
    { eks: "Lag en basslinje til G – Em – C – D som låser med basstromma i rute 1, 7 og 9.", los: ["**Grunntonene først:** G (E-strengen, 3. bånd), E (åpen), C (A-strengen, 3. bånd) og D (åpen).", "**Rytmen:** Rute 1, 7 og 9 er slag 1, «og» etter 2 og slag 3. Tonene varer 1½, ½ og 1 slag. Da er det ett slag igjen i takten.", "**Ledetonen på slag 4:** Til E går du fra tonen rett over eller under. Fiss passer. Til C: H. Til D: Ciss. Til G igjen: Fiss.", "**Tell:** 1½ + ½ + 1 + 1 = 4. Takten går opp.", "Spill den først uten det siste slaget, så med. Forskjellen er at linja nå har en retning."], f: F.noter("G2:1.5 G2:.5 G2 F#2 | E2:1.5 E2:.5 E2 B2 | C3:1.5 C3:.5 C3 C#3 | D3:1.5 D3:.5 D3 F#2", { takt: "4/4", nokkel: "f", toneart: 1, akk: ["G", "", "", "", "Em", "", "", "", "C", "", "", "", "D"], b: 640, navn: true }) },
    `### Energi uten å øke tempoet

Refrenget skal løfte seg, men pulsen skal være den samme. Trommisen har andre midler enn fart:

- **Lukket hi-hat → ride.** Cymbalen klinger ut og åpner lyden.
- **Kantslag → fullt slag** på skarptromma.
- **Et brekk** i den siste takten før refrenget varsler at noe kommer.
- **Et crash** på eneren i refrenget setter punktum bak verset.

Mange band øker farten i brekket uten å merke det. Ta opp en øving på telefonen, spør de andre først, og tell bpm i verset og i refrenget. Er det ti slag forskjell, vet dere hva dere skal øve på.`,
    { feil: "Å fylle alle hullene. Pausene er en del av rytmen. En bassist som spiller færre toner, blir hørt mer, ikke mindre." }
  ], oppg: [
    O(1, "Hva heter de fire strengene på en elbass, fra tykkest til tynnest?", "E, A, D og G."),
    O(2, "Hvilken tone er 2. bånd på D-strengen? Og 1. bånd på A-strengen?", "E, og B (halvtonen under H)."),
    O(3, "Basstromma slår i rute 1, 4 og 11. I hvilke ruter bør bassen spille for å låse, og hvilken tone er tryggest i rute 1?", "I rute 1, 4 og 11. Grunntonen i akkorden er tryggest i rute 1."),
    O(4, "Et band klager over at refrenget «ikke løfter seg». Trommisen spiller allerede så sterkt hen kan. Foreslå tre ting som ikke er å spille sterkere eller fortere.", "For eksempel: Spill verset svakere og med færre trommer. Bytt til ride i refrenget. Legg inn et brekk eller en hel stopp før refrenget. La bassen spille lengre toner i verset og åttedeler i refrenget."),
    O(5, "Lag en groove på to takter: basstromme, skarptromme og en basslinje med høyst tre ulike toner. Tegn den i ruter og skriv tonene under. Marker hvor bass og basstromme treffer, og forklar ett sted der de med vilje *ikke* gjør det.", "Et godt svar har felles slag på eneren og minst ett til. Et sted uten treff kan være en tone på fireren som leder over i neste akkord, slik bassen i «Under gata» gjør.")
  ] },
  { navn: "Fra ark til låt, og spor 1", oppg: [
    O(1, "Hva kalles det å slippe lufta jevnt ut med hjelp av muskler i mage og rygg?", "Støtte."),
    O(2, "Hvilken akkord er D–G–H, og hvilken omvending er det?", "G-dur i 2. omvending, med D nederst."),
    O(2, "Grepet er Am, og capoen står i 2. bånd. Hvilken akkord klinger, og hvilken tone bør bassen spille på eneren?", "Hm. Bassen spiller H."),
    O(3, "En sang går i G-dur fra D til høy C. En sanger når bare opp til A. Hvor mye må sangen flyttes, og hvilken toneart blir det?", "Tre halvtoner ned (C – H – B – A). G-dur blir E-dur. Da går melodien fra H til A."),
    O(4, "Kari spiller refrenget feil hver gang hun kommer fra verset, men riktig når hun begynner på refrenget. Hva er det egentlig hun ikke kan? Lag en øvelse på to minutter.", "Overgangen. Hun skal øve på siste takt i verset og første takt i refrenget, sakte, med tre riktige på rad før hun øker tempoet."),
    O(5, "Lag et arrangement av de fire første taktene i refrenget på «Under gata» for bass, trommer og ett akkordinstrument. Skriv hva hver spiller, og hvorfor det passer sammen.", "For eksempel: Bassen spiller grunntonene G, D, E og C i rytmen til basstromma (rute 1, 7 og 9). Trommene har backbeat. Pianoet holder G–H–D, Fiss–A–D, G–H–E og G–C–E, så bare få fingre flytter seg.")
  ], inn: [
    `Det er lett å tro at et band blir godt når alle er flinke. Det viktigste er noe annet: at alle vet hva de *ikke* skal spille. Komiteen har et ark med melodi og grep, og fire folk som vil bli hørt. Slik gjør de arket om til en låt.

### Steg 1: Finn tonearten

Syng refrenget før noen spiller. Er toppen anstrengt, flytter dere låta ned med capo eller nye grep. Gjør det **først**. Ingenting er kjedeligere enn å lære tolv akkorder og så bytte toneart.

`,
    { eks: "Refrenget i «Under gata» går opp til høy E uten capo. Eirik når behagelig til høy C. Hvilken toneart bør de velge?", los: ["Fra E ned til C er det fire halvtoner. Låta må altså ned minst fire.", "G ned fire: Fiss, F, E, **Ess**. Akkordene blir Ess – B – Cm – Ass. Det er barrégrep nesten hele veien.", "G ned fem blir **D**. Akkordene blir D – A – Hm – G. Bare Hm er barré.", "Toppen blir H, og bunnen, som var D, blir A. Eirik må prøve om han når så dypt.", "Gjør han det, er D-dur svaret. Gjør han det ikke, er låta for vid for ham, og en annen tar de dypeste linjene."] },
    `### Steg 2: Fordel plassen

Lyd har plass i dypet, i midten og i toppen. Ligger alle i midten, hører ingen seg selv, og alle skrur opp. Gi hver sin plass:`,
    { tab: [["Hvem", "Plass", "Oppgave"], ["Basstromme og bass", "dypt", "puls og grunntone"], ["Gitar", "midten", "akkorder i jevn rytme"], ["Piano", "litt over", "omvendinger, lange toner"], ["Sang", "øverst i lydbildet", "melodi og tekst"], ["Hi-hat", "lysest", "åttedelene"]] },
    `### Steg 3: Lag forskjell på delene

Er alle med hele tida, låter verset og refrenget likt. Bestem hvem som tier i verset. En enkel plan er *vers: gitar, sang og basstromme. Refreng: alle.* Skriv planen på ett ark som henger på veggen, så slipper dere å diskutere den hver gang.

### Steg 4: Øv i riktig rekkefølge

1. Hver for seg: Alle kan sin egen del i sakte tempo.
2. To og to: bass med trommer, gitar med sang.
3. Alle sammen, bare **overgangene**: siste takt i verset og første takt i refrenget.
4. Hele låta, uten stopp. Skriv ned hva som gikk galt, og gå tilbake til punkt 3.

De fleste band begynner på punkt 4. Det er derfor de fleste band slutter i mai.

### Steg 5: Hør etter

Ta opp øvingen på en telefon som ligger midt i rommet. Alle må ha sagt ja først, og opptaket slettes når dere er ferdige med det. Hør på det uten instrument i hendene. Still tre spørsmål: Hører vi teksten? Holder vi tempoet? Er det noe som aldri tier?

Velg **én** ting å rette til neste gang, ikke fem. Kutt også ut det dere ikke rekker å lære. En låt med tre deler som sitter, er bedre enn en låt med fem deler som nesten gjør det. Et band som blir litt bedre på én ting hver uke, er ugjenkjennelig etter et halvt år.

### Spor 1

Eirik har spilt låta fra arket, Sanna har lagt på bassen, og Juni har funnet grooven.

«Den er god», sier Ravi. «Det er det irriterende.»

Så begynner de å tenke. Personen som spiller om natta, synger selv, og på arket står det at tonearten passer stemmen. Da må hele melodien få plass i den stemmen. Kortene sier ingenting om stemmer. Men Borghild har jo målt alle.`,
    { f: omfang([["Skrevet", "D4", "E5", "#e3c37a"], ["Med capo", "F4", "G5", "#d99a8f"]], { fra: 48, til: 84 }), t: "Den dypeste og den lyseste tonen i melodien, slik den er skrevet, og slik den klinger. Man kan alltid synge den en oktav eller to lavere." },
    { tenk: "**Spor 1.** Tell halvtonene i melodien. Sammenlign med figuren der omfanget til de seks står. Gjør det noen forskjell at capoen flytter alt opp? Hvem kan du stryke? Skriv navnet og begrunnelsen i notatene dine.", svar: "Tell fra D til høy E: Det er 14 halvtoner, med eller uten capo. Finn den stemmen som ikke har plass til det i noen toneart. Komiteens eget svar kommer i kapittel 7." }
  ] }
  ],
  sam: ["Øv på det du ikke kan: Finn stedet, senk tempoet, gjør det riktig flere ganger, og sett det inn igjen.", "Et mål som kan sjekkes, sier hva, hvor godt og når. Korte økter mange dager virker best.", "Stemmeskiftet skjer hos alle. En sang kan være for høy (flytt den) eller for vid (velg en annen).", "Hvert bånd på gitar og bass er en halvtone. Capo og barré flytter alt like langt.", "En omvending har de samme tonene med en annen tone nederst. Hold fellestonen, og flytt resten kort.", "Bass og basstromme låser når de treffer samtidig. Pausene er en del av grooven."]
}
]);
}
