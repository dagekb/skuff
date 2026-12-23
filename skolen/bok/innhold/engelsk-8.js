/* Engelsk 8: «Side B». Synne fra Florø bor et år i Glasgow og hjelper til i en bruktbutikk. I en gammel kassettspiller ligger et bånd uten navn: Side B har sju stemmer, seks minutter hver.
   GÅTEN (ikke røp den før 7C): Stemmen på Track 1 er Moira McPhee, sjefen i butikken. Hun ble døv da hun var nitten. De tre elevene spør hele verden, men aldri henne, for «det er bare lyd».
   Sporene: «Nothing you'd …» / «It's just sound» (kap. 1, 3, 5), hun er 53 (kap. 1) = 14 i november 1987 (jevngammel med hip-hop, 11. aug. 1973), gran kalte stemmen «Wireless» (Track 1) og en gammel kunde hilser «Morning, Wireless» (3C),
   «We flitted in '88» (1G), paraplyen på J-kortet (4C) og på «Back in 5 minutes»-skiltet (kap. 1 og 5), «Dreich» er det første ordet hun lærer Synne (1C), underskriften Moira McPhee (6B), bølgen til slutt på Side A (5B-figuren),
   «two up, left» (Mr Kerr) og adressen på esken fra leiligheten under (Flat 1/1, kap. 1).
   Side A: De hører ti minutter sus og slår av. Etter 38 minutter kommer Mr Kerr (april 1989): «This is for the McPhee lassie, two up, left. You'd flitted.» Han døde i 2026, og båndet lå i spilleren.
   Datoene er for 2027: lør 9. jan esken, lør 16. jan avspilling av Side A, lør 6. feb Track 2 løst, … lør 12. juni Moira leser utskriften. Synne er 13 (S2), Ailsa og Zain 14 (S3), Moira 53.
   Sporene på båndet: 1 Glasgow nov. 1987 (dreich), 2 Dublin jan. 1988 (banjaxed), 3 Bombay mai 1988 (prepone), 4 Cooke City, Montana 14. sept. 1988 (uff da), 5 Jamaica okt. 1988 etter orkanen Gilbert 12. sept. (likkle more),
   6 Nanyuki, Kenya des. 1988 (pole), 7 østkysten av New Zealand feb. 1989 etter syklonen Bola 7. mars 1988 (tūrangawaewae). Tilbake i Glasgow i april 1989. 7 x 6 = 42 minutter, så tre står tomme.
   Navnene: Moira McPhee, Aoife Nolan, Rohan Desai, Dale Lund, Marcia Bennett, Peter Mwangi, Hine Paki. Alle er funnet på. <engelsk> i tekstene blir {en:engelsk} i ut(). */
{
const V = {};
const verktoy = () => {
  if (V.klar) return V;
  /* ---------- Farger og former ---------- */
  const FAG = "#b0245f", MORK = "#1d2433", GRAA = "#5f6b7a", LYSGRAA = "#d9dee6", KREM = "#fbf7ee", ARKF = "#f4efe3", TEAL = "#1f7a78", SENNEP = "#c98a12", BLAA = "#2f5f94", GRONN = "#3c7350", RUST = "#b84f2e", LILLA = "#6b5a9c", HVIT = "#ffffff";
  const SPORF = [null, BLAA, GRONN, SENNEP, RUST, TEAL, LILLA, FAG];
  const p = (d, f, x = "") => `<path d="${d}" fill="${f}" ${x}/>`, s = (d, f, w = 4, x = "") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const c = (x, y, R, f, u = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${R}" fill="${f}" ${u}/>`, el = (x, y, a, b, f, u = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${a}" ry="${b}" fill="${f}" ${u}/>`;
  const r = (x, y, b, h, f, rx = 0, u = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${rx}" fill="${f}" ${u}/>`;
  const g = (x, y, k, inni, { snu = 0, speil = false } = {}) => `<g transform="translate(${rd(x)} ${rd(y)})${snu ? ` rotate(${snu})` : ""} scale(${speil ? -k : k} ${k})">${inni}</g>`;
  const FONT = `font-family="'Schibsted Bok',system-ui,sans-serif"`, SERIF = `font-family="'Kildeserif',Georgia,serif"`, MONO = `font-family="ui-monospace,'DejaVu Sans Mono',monospace"`;
  const tx = (x, y, t, { s = 24, f = MORK, a = "middle", v = 700, font = FONT, u = "" } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}" ${font} style="white-space:pre" ${u}>${escT(t)}</text>`;
  const linjer = (x, y, l, o = {}) => l.map((t, i) => tx(x, y + i * (o.mellom || (o.s || 24) * 1.3), t, o)).join("");
  let nr = 0; const klipp = (form, inni) => { const id = "e8k" + (++nr); return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
  const fig = (b, h, inni, alt = "", maks, rx = 8) => F.svg(b, h, klipp(`<rect width="${b}" height="${h}" rx="${rx}"/>`, inni), { alt, maks: maks || b });
  const mork = (f, k = .82) => "#" + [1, 3, 5].map(i => Math.round(parseInt(f.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
  const lys = (f, k = .82) => "#" + [1, 3, 5].map(i => { const q = parseInt(f.slice(i, i + 2), 16); return Math.round(q + (255 - q) * k).toString(16).padStart(2, "0"); }).join("");
  const pil = (x1, y1, x2, y2, f = MORK, w = 4) => { const a = Math.atan2(y2 - y1, x2 - x1), q = (v, l) => `${rd(x2 + l * Math.cos(a + v))} ${rd(y2 + l * Math.sin(a + v))}`; return s(`M${x1} ${y1}L${x2} ${y2}M${q(2.6, 15)}L${x2} ${y2}L${q(-2.6, 15)}`, f, w); };

  /* ---------- Båndet ---------- */
  const nav = (x, y, R) => c(x, y, R, HVIT) + c(x, y, R * .62, "#171c28") + [0, 60, 120, 180, 240, 300].map(v => g(x, y, 1, r(-R * .1, -R * .74, R * .2, R * .3, HVIT, 1), { snu: v })).join("");
  // Kassett, 600 x 380. fyll: hvor mye bånd som er igjen på venstre spole
  const kassett = (x, y, k, { side = "B", linje = "", fyll = .8, farge = KREM, f = FAG } = {}) => g(x, y, k, r(0, 0, 600, 380, "#2a3040", 22) + r(8, 8, 584, 364, "#333b4e", 16) + r(40, 34, 520, 236, farge, 12) + r(40, 112, 520, 118, f) + r(40, 242, 520, 6, f) + tx(74, 88, side, { s: 52, a: "start", v: 800 }) + (linje ? tx(330, 82, linje, { s: 30, v: 600, font: SERIF }) : s("M130 88H526", "#c9c2b2", 3)) + tx(524, 218, "90", { s: 34, f: HVIT, a: "end", v: 800 })
    + klipp(`<rect x="150" y="124" width="300" height="94" rx="47"/>`, r(150, 124, 300, 94, "#171c28") + c(204, 171, 40 + 62 * fyll, "#5b4334") + c(396, 171, 40 + 62 * (1 - fyll), "#5b4334") + r(268, 124, 64, 94, "#10141d")) + nav(204, 171, 32) + nav(396, 171, 32)
    + p("M120 372L146 296H454L480 372Z", "#262c3a") + c(196, 344, 11, "#10141d") + c(404, 344, 11, "#10141d") + r(262, 330, 26, 22, "#10141d", 4) + r(312, 330, 26, 22, "#10141d", 4) + [[24, 24], [576, 24], [24, 356], [576, 356]].map(([a, b]) => c(a, b, 8, "#1b202c")).join(""));
  // Kassettspilleren fra 1980-tallet, 620 x 400
  const spiller = (x, y, k, { side = "B", rec = false, spiller: spiller2 = true } = {}) => g(x, y, k, s("M110 24V-26Q110 -46 130 -46H490Q510 -46 510 -26V24", "#8b939f", 14) + r(0, 20, 620, 370, "#3a4152", 26) + r(12, 32, 596, 346, "#454d61", 20) + r(34, 56, 210, 212, "#2a3040", 12) + [...Array(8)].map((_, i) => [...Array(8)].map((_, j) => c(56 + j * 24, 78 + i * 24, 6, "#5d667b")).join("")).join("") + r(268, 56, 318, 212, "#1d222e", 12) + kassett(283, 70, .48, { side, fyll: .62 }) + r(268, 56, 318, 212, "#9fc3d6", 12, 'opacity=".12"')
    + ["REC", "PLAY", "REW", "FF", "STOP"].map((t, i) => r(34 + i * 112, 296, 100, 44, i === 1 ? "#e9ecf1" : i ? "#c3c9d3" : "#cf4633", 7) + tx(84 + i * 112, 326, t, { s: 20, f: i ? MORK : HVIT, v: 800 })).join("") + c(564, 362, 0, "#000") + (rec ? c(588, 40, 8, "#ff4b36") : ""));
  // Stripen over hvert spor: hele Side B i 45 minutter, med dette sporet farget
  const tid = m => String(Math.floor(m)).padStart(2, "0") + ":00";
  const stripe = (n) => { const q = m => 30 + m * 580 / 45; return `<div style="margin:0 0 .7em">${F.svg(640, 62, r(q(0), 12, 580, 20, LYSGRAA, 4) + [1, 2, 3, 4, 5, 6, 7].map(i => r(q((i - 1) * 6) + 1, 12, 580 * 6 / 45 - 2, 20, i === n ? SPORF[i] : i < n ? lys(SPORF[i], .55) : LYSGRAA, 3)).join("") + tx(Math.max(52, q((n - 1) * 6)), 54, tid((n - 1) * 6), { s: 17, f: "var(--ink)", v: 600, font: MONO }) + tx(q(n * 6) + 6, 54, tid(n * 6), { s: 17, f: "var(--ink)", v: 600, font: MONO }), { alt: `Side B: track ${n} varer fra ${(n - 1) * 6} til ${n * 6} minutter`, maks: 640 })}</div>`; };
  // Hele Side B: sju blokker og tre tomme minutter. navn: tekst under hver blokk
  const bandet = (navn = [], { b = 900, tittel = "SIDE B", siste = "?" } = {}) => { const q = m => 30 + m * (b - 60) / 45; return fig(b, 190, r(0, 0, b, 190, KREM) + tx(30, 36, tittel, { s: 20, a: "start", v: 800, f: FAG }) + tx(b - 30, 36, "45 minutes", { s: 19, a: "end", v: 600, f: GRAA }) + [1, 2, 3, 4, 5, 6, 7].map(i => r(q((i - 1) * 6) + 2, 54, (b - 60) * 6 / 45 - 4, 66, SPORF[i], 5) + tx(q(i * 6 - 3), 98, String(i), { s: 34, f: HVIT, v: 800 }) + tx(q(i * 6 - 3), 150, navn[i - 1] || "?", { s: 18, v: 650 })).join("") + r(q(42) + 2, 54, (b - 60) * 3 / 45 - 4, 66, HVIT, 5, `stroke="${GRAA}" stroke-width="2.5" stroke-dasharray="7 6"`) + tx(q(43.5), 98, siste, { s: 26, f: GRAA }) + tx(q(43.5), 150, "3 min", { s: 17, f: GRAA, v: 600 }) + tx(30, 178, "6 minutes each", { s: 17, a: "start", v: 550, f: GRAA }), "Side B er 45 minutter lang. Sju spor på seks minutter hver, og tre tomme minutter til slutt."); };
  // Lydbølge i søyler. l: høyder 0-1
  const bolge = (x, y, b, h, l, f, luft = .3) => l.map((v, i) => { const w = b / l.length, H = Math.max(3, v * h); return r(x + i * w + w * luft / 2, y - H / 2, w * (1 - luft), H, f, Math.min(2.5, w * .35)); }).join("");
  const stoy = (n, fro, fn = () => 1) => { let q = fro; return [...Array(n)].map((_, i) => { q = (q * 9301 + 49297) % 233280; return Math.max(.02, Math.min(1, fn(i / n) * (.35 + .65 * q / 233280))); }); };

  /* ---------- De sju tegningene på J-kortet ---------- */
  const paraply = (x, y, k, f = MORK, w = 5) => g(x, y, k, s("M-46 0A46 46 0 0 1 46 0M-46 0Q-38 -11 -30.500 0Q-23 -11 -15 0Q-7.500 -11 0 0Q7.500 -11 15 0Q23 -11 30.500 0Q38 -11 46 0M0 -46V-54M0 0V40Q0 54 -12 54Q-22 54 -22 44", f, w));
  const melkeflaske = (x, y, k, f = MORK, w = 5) => g(x, y, k, s("M-10 -52H10V-34Q26 -22 26 -2V44Q26 54 16 54H-16Q-26 54 -26 44V-2Q-26 -22 -10 -34ZM-26 6H26M-26 34H26", f, w));
  const dabba = (x, y, k, f = MORK, w = 5) => g(x, y, k, s("M-30 -22H30V54H-30ZM-30 3H30M-30 28H30M-30 -22Q-30 -34 -20 -34H20Q30 -34 30 -22M-38 44V-40Q-38 -54 -24 -54H24Q38 -54 38 -40V44", f, w));
  const gran = (x, y, k, f = MORK, w = 5) => g(x, y, k, s("M0 -54L-20 -26H-10L-28 0H-14L-34 28H34L14 0H28L10 -26H20ZM0 28V54M-46 -44h.1M44 -46h.1M-44 2h.1M46 -8h.1M40 44h.1M-42 46h.1", f, w));
  const tak = (x, y, k, f = MORK, w = 5) => g(x, y, k, s("M-44 6V52H44V6M-56 -6L-20 -44M-14 -30L8 -42L60 -30M-56 -6L-50 6M-10 52V26H10V52M30 -54q10 -8 20 0t18 0", f, w));
  const fjell = (x, y, k, f = MORK, w = 5) => g(x, y, k, s("M-56 46L-14 -30L-4 -44L8 -28L16 -36L56 46ZM-20 -18L-8 -6L2 -20L12 -4L24 -20M-56 58H56", f, w));
  const bolgen = (x, y, k, f = MORK, w = 5) => g(x, y, k, s("M-56 46Q-34 46 -26 18Q-14 -24 18 -26Q42 -26 44 -6Q32 -16 20 -6Q8 6 20 26Q30 46 56 46M-46 -40A14 14 0 1 1 -45.900 -40M-32 -64v-6M-56 -52l-5 -4M-8 -52l5 -4", f, w));
  const DOODLE = [null, paraply, melkeflaske, dabba, gran, tak, fjell, bolgen];

  /* ---------- Kart ---------- */
  const STEDER = [null, ["Glasgow", 55.86, -4.25], ["Dublin", 53.35, -6.26], ["Mumbai", 18.96, 72.82], ["Cooke City", 45.02, -109.93], ["Kingston", 18, -76.8], ["Nanyuki", .02, 37.07], ["Gisborne", -38.66, 178.02]];
  const rute = n => n === 2 ? F.kart("europa", { utsnitt: [49.6, -13, 61, 5], punkt: [["1 Glasgow", 55.86, -4.25, "rod"], ["2 Dublin", 53.35, -6.26, "rod", "v"]], linje: [{ p: [[55.86, -4.25], [53.35, -6.26]], farge: "rod", pil: true }], alt: "Kart over De britiske øyer med ruta fra Glasgow til Dublin" }) : F.kart("verden", { punkt: STEDER.slice(1, n + 1).map(([, b, l], i) => [String(i + 1), b, l, "rod", i === 1 ? "v" : undefined]), linje: STEDER.slice(1, n).map((x, i) => ({ p: [[x[1], x[2]], [STEDER[i + 2][1], STEDER[i + 2][2]]], farge: "rod", pil: true })), alt: "Verdenskart med ruta til båndet: " + STEDER.slice(1, n + 1).map((x, i) => `${i + 1} ${x[0]}`).join(", ") });

  /* ---------- Tekst ---------- */
  // <engelsk> blir {en:engelsk}, og i kursiv når det står inne i en norsk linje
  const eLinje = l => l.split(/(?=(?:^|\s)[a-h]\) )/).map(d => { const norsk = /[a-zæøå]{2}/i.test(d.replace(/<[^<>]+>|\/[^/ ]+\/|For eksempel:/g, "").replace(/^\s*(?:[a-h]\)|- |\d+\. )/, "")); return d.replace(/<([^<>]+)>/g, (m, t, i) => { const fet = (d.slice(0, i).match(/\*\*/g) || []).length % 2, sitat = /[«“]$/.test(d.slice(0, i)); return norsk && !fet && !sitat ? `*{en:${t}}*` : `{en:${t}}`; }); }).join("");
  const e = t => typeof t === "string" && t.includes("<") ? t.split("\n").map(eLinje).join("\n") : t, en = t => /[<{]/.test(t) ? t.replace(/<([^<>]+)>/g, "{en:$1}") : `{en:${t}}`;
  const HODE = "font-family:var(--bhode)";
  const boks = (inni, { bunn = "#fffdf6", kant = MORK, x = "" } = {}) => `<div style="border:1.6px solid ${kant};border-radius:.35em;background:${bunn};color:#1d2433;padding:.75em 1.1em .85em;break-inside:avoid;${x}">${inni}</div>`;
  // Ordhjelpen står til høyre for teksten. Den er delt i biter, så en lang tekst kan fortsette på neste side
  const ordRad = q => { const [a, b] = q.split("=").map(z => z.trim()); return `<div style="margin:.26em 0 0;padding-left:.8em;text-indent:-.8em;break-inside:avoid"><b>${T(`{en:${a}}`)}</b> ${T(b)}</div>`; };
  const ordhjelp = (o, { tittel = "Ordhjelp", bred = false } = {}) => { const l = o.split(";").map(ordRad), stil = `background:var(--kort);border-left:3px solid var(--f);font-size:.82em;line-height:1.36;${HODE}`, hode = `<b style="color:var(--fs)">${tittel}</b>`;
    if (bred) return `<style>.b-les:has(.e8bred)>p{max-width:none}</style><div class="e8bred" style="columns:3 9em;column-gap:1.4em;margin:0 0 .9em;padding:.5em .8em .6em;${stil}">${hode}${l.join("")}</div>`;
    const n = 5, biter = []; for (let i = 0; i < l.length; i += n) biter.push(l.slice(i, i + n)); if (biter.length > 1 && biter[biter.length - 1].length < 2) biter[biter.length - 2].push(...biter.pop());
    return `<style>.b-fig:has(>.e8ord){break-inside:auto}.b-les:has(.e8ord){display:flow-root}</style>` + biter.map((q, i) => `<div class="e8ord" style="float:right;clear:right;width:min(12.2em,44%);margin:${i ? "0" : ".1em"} 0 ${i === biter.length - 1 ? ".8em" : "0"} 1.3em;padding:${i ? "0" : ".5em"} .8em ${i === biter.length - 1 ? ".6em" : "0"};break-inside:avoid;${stil}">${i ? "" : hode}${q.join("")}</div>`).join(""); };
  const avsn = t => t.trim().split(/\n\s*\n/).map(a => { const l = a.trim().split("\n").map(z => z.trim()); return /^(- |\d+\. )/.test(l[0]) ? l.map(z => z.replace(/^(- |\d+\. )(.*)$/, "$1{en:$2}")).join("\n") : /^###/.test(l[0]) ? l.join(" ") : `{en:${l.join(" ")}}`; }).join("\n\n");
  const Les = (tittel, av, tekst, ord, { f = "", bred, dikt } = {}) => { const t = dikt ? tekst.trim().split(/\n\s*\n/).map(v => v.split("\n").map(l => `{en:${l.trim()}}`).join("\n")).join("\n\n") : avsn(tekst), l = t.split("\n\n"), hT = l.reduce((n, a) => n + Math.ceil(a.length / 52) + .45, 0) * 1.65, hO = ord ? ord.split(";").reduce((n, a) => n + .2 + Math.ceil(a.length / 25), 1.4) * 1.12 + 1.4 : 0; return { les: tittel, av: av && e(av), f: f + (ord ? ordhjelp(ord, { bred: bred === undefined ? hO > hT * .8 : bred }) : "") || undefined, tekst: t, ...(dikt ? { dikt: true } : {}) }; };
  // Et spor på båndet, med stripen over
  const Spor = (n, tekst, ord, x = {}) => Les(`Track ${n}`, `Side B, ${tid((n - 1) * 6)}–${tid(n * 6)}. Voice number ${["one", "two", "three", "four", "five", "six", "seven"][n - 1]}, name unknown.`, tekst, ord, { f: stripe(n), ...x });
  const Spm = (...l) => ({ tenk: (l[0] && typeof l[0] === "string" ? l.shift() : "Check your understanding.") + l.map(([q], i) => `\n\n${"abcdefgh"[i]}) ${q}`).join(""), svar: l.map(([, a], i) => `${"abcdefgh"[i]}) ${a}`).join(" ") });
  const epost = ({ fra, til, emne, dato, tekst }) => boks(`<div style="border-bottom:1.4px solid ${GRAA};margin:0 0 .6em;padding:0 0 .4em;font-size:.86em;${HODE}">${[["From", fra], ["To", til], ["Date", dato], ["Subject", emne]].filter(x => x[1]).map(([a, b]) => `<p style="margin:0;line-height:1.45"><span style="display:inline-block;min-width:4.6em;color:#566074">${a}:</span><b>${T(en(b))}</b></p>`).join("")}</div>${tekst.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .55em">${a.trim().split("\n").map(q => T(en(q.trim()))).join("<br>")}</p>`).join("")}`, { bunn: "#f8f9fb", kant: "#8b95a3" });
  // Oppslagsark: liste med linjer. Array gir to eller tre spalter, "-" en strek
  const ark = (tittel, l, { f = MORK, bunn = "#fffdf6", under = "", min = 5 } = {}) => `<div style="border:1.6px solid ${f};border-radius:.35em;background:${bunn};color:#1d2433;break-inside:avoid;overflow:hidden"><p style="margin:0;background:${f};color:#fff;padding:.35em 1em;${HODE};font-weight:800;font-size:1.02em">${T(en(tittel))}</p><div style="padding:.6em 1em .75em">${under ? `<p style="margin:0 0 .4em;font-size:.88em">${T(en(under))}</p>` : ""}${l.map(t => t === "-" ? `<hr style="border:0;border-top:1.4px dashed ${f};margin:.45em 0">` : Array.isArray(t) ? `<div style="padding:.16em 0;display:flex;gap:1em;align-items:baseline;border-bottom:1px solid #1d243322"><b style="flex:none;width:${min}em;${HODE};font-size:.94em">${T(en(t[0]))}</b><span style="flex:1">${T(en(t[1]))}</span>${t[2] ? `<span style="flex:none;font-size:.86em">${T(en(t[2]))}</span>` : ""}</div>` : `<p style="margin:.18em 0">${T(en(t))}</p>`).join("")}</div></div>`;
  // Saksmappa: hva de tre vet så langt
  const logg = (dato, l) => ark(`The case so far, ${dato}`, l, { f: FAG, min: 6.5 });
  // Replikker i en samtale. l: [["Synne", "Hello."], …]
  const TALE = { Synne: BLAA, Ailsa: FAG, Zain: TEAL, Moira: "#3a4152" };
  const samtale = (l, { bunn = "var(--kort)" } = {}) => `<div style="border-left:3px solid var(--strek);background:${bunn};padding:.55em 1em .65em;break-inside:avoid">${l.map(([n, t]) => n ? `<div style="display:flex;gap:.9em;margin:.2em 0;line-height:1.45"><b style="flex:none;width:5em;${HODE};font-size:.86em;padding-top:.12em;color:var(--fs)">${n}</b><span style="flex:1">${T(en(t))}</span></div>` : `<p style="margin:.3em 0;font-size:.88em;color:var(--svak)"><i>${T(en(t))}</i></p>`).join("")}</div>`;
  const oppslag = (ord, lyd, l) => `<div style="break-inside:avoid;border-left:3px solid var(--f);padding:.05em 0 .1em .9em;margin:.55em 0;text-align:left"><p style="margin:0"><b style="font-size:1.14em">${T(`{en:${ord}}`)}</b>${lyd ? ` <span style="color:var(--svak)">${lyd}</span>` : ""}</p>${l.map(([k, m]) => `<p style="margin:.08em 0 0"><i>${k}</i> ${m.map((q, i) => (m.length > 1 ? `<b style="color:var(--fs)">${i + 1}</b> ` : "") + T(e(q))).join(" &nbsp;")}</p>`).join("")}</div>`;
  // Siste ruta i hvert sammendrag: spørsmål å svare høyt på
  const hoyt = l => boks(`<p style="margin:0 0 .3em;${HODE};font-weight:800;font-size:1.05em">Say it out loud</p><p style="margin:0 0 .4em;font-size:.92em">Answer in English without looking back. If you get stuck, rewind to that page.</p><ol style="margin:0;padding-left:1.3em">${l.map(q => `<li style="margin:.22em 0">${T(en(q))}</li>`).join("")}</ol>`, { bunn: "#f6f7f9", kant: "#8b95a3" });
  // Klosser med tekst på rad. l: [[tekst, farge, navn under], …]
  const klosser = (l, { s: st = 28, y = 0, hoyde = 62, under = true, luft = 10 } = {}) => { const bredde = t => Math.max(60, [...t].reduce((n, ch) => n + (/[mwMW]/.test(ch) ? .88 : /[ilj.,'’!|I ]/.test(ch) ? .31 : /[frt?]/.test(ch) ? .44 : .59), 0) * st + 34); let x = 0; const inni = l.map(([t, f, n]) => { const w = Math.max(bredde(t), n && under ? n.length * 11.5 + 8 : 0), h = r(x, y, w, hoyde, f, 6) + tx(x + w / 2, y + hoyde / 2 + st * .34, t, { s: st, f: f === HVIT || f === LYSGRAA || f === ARKF ? MORK : HVIT }) + (n && under ? tx(x + w / 2, y + hoyde + 27, n, { s: 20, v: 600 }) : ""); x += w + luft; return h; }).join(""); return { inni, b: x - luft }; };
  const setning = (rader, { b = 860, bunn = "#f6f7f9", s: st = 28, alt = "", maks } = {}) => { const H = 108; return fig(b, rader.length * H + 24, r(0, 0, b, rader.length * H + 24, bunn) + rader.map((l, i) => { const k = klosser(l, { s: st }), z = Math.min(1, (b - 40) / k.b); return g((b - k.b * z) / 2, 20 + i * H, z, k.inni); }).join(""), alt || rader.map(l => l.map(x => x[0] + (x[2] ? ` (${x[2]})` : "")).join(" ")).join(". "), maks || b); };
  // To ord for samme ting: britisk (blått) og amerikansk (rødt)
  const toland = (l) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13em),1fr));gap:.45em">${l.map(([a, b, no]) => `<div style="break-inside:avoid;border-radius:.35em;overflow:hidden;${HODE};font-size:.88em;text-align:center"><div style="display:flex"><span style="flex:1;background:${BLAA};color:#fff;padding:.25em .3em">${T(`{en:${a}}`)}</span><span style="flex:1;background:${RUST};color:#fff;padding:.25em .3em">${T(`{en:${b}}`)}</span></div><div style="background:var(--fl);color:var(--ink);padding:.12em">${no}</div></div>`).join("")}</div>`;
  // Trykket i ordet: stor prikk for den sterke stavelsen. l: [["PHO", 1], ["to", 0], ["graph", 0]]
  const trykk = (ord, { kol = 3 } = {}) => { const B = 900 / kol, rad = Math.ceil(ord.length / kol); return fig(900, rad * 116 + 14, r(0, 0, 900, rad * 116 + 14, "#f6f7f9") + ord.map((l, i) => { const st = 30, w = l.map(([t]) => Math.max(34, t.length * st * .58 + 8)), tot = w.reduce((a, b) => a + b, 0); let x = (i % kol) * B + (B - tot) / 2; const y = Math.floor(i / kol) * 116 + 14; return l.map(([t, v], j) => { const m = x + w[j] / 2; x += w[j]; return c(m, y + 30, v ? 15 : 6, v ? FAG : GRAA) + tx(m, y + 86, t, { s: st, v: v ? 800 : 500, f: v ? FAG : MORK }); }).join(""); }).join(""), "Trykket i ord: " + ord.map(l => l.map(([t, v]) => v ? t.toUpperCase() : t).join("-")).join(", ")); };

  /* ---------- Oppgaver ---------- */
  const O = (grad, sp, svar, x = {}) => ({ grad, sp, svar, ...x });
  const W = (grad, sp, eks, x = {}) => ({ grad, sp, svar: "For eksempel: " + eks, ...x });
  const rens = h => h.replace(/<span[^>]*lang="en"[^>]*>((?:[^<]|<\/?b>)*)<\/span>/g, (m, t) => `{en:${t.replace(/<\/?b>/g, "**")}}`).replace(/<\/?b>/g, "**").replace(/<[^>]*>/g, "").replace(/&quot;/g, "\u201d").replace(/&amp;/g, "&").trim();
  const PO = (grad, sp, type, o, x = {}) => { const [h, sv] = PAPIR[type]({ type, trinn: 8, ...o }, tilfeldig(sp.length * 131 + grad * 17 + (x.fro || 0)), 8); return { grad, sp, f: (x.fig || "") + h, svar: rens(sv), ...(x.bred ? { bred: true } : {}) }; };
  const Par = (grad, sp, l, x) => PO(grad, sp, "par", { par: l.map(q => q.map(e)) }, x);
  const Bygg = (grad, sp, t, x = {}) => { const [svar, ekstra] = t.split("|"); return PO(grad, sp, "bygg", { svar: svar.split(" / ").map(q => `{en:${q.trim()}}`), ekstra: ekstra ? ekstra.split(" / ").map(q => `{en:${q.trim()}}`) : [], skille: " " }, x); };
  const Sorter = (grad, sp, k, x) => PO(grad, sp, "sorter", { kurver: Object.keys(k).map(e), ting: Object.values(k).flatMap((l, i) => l.map(w => [e(w), i])) }, x);
  const Rekke = (grad, sp, l, x) => PO(grad, sp, "rekke", { svar: l.map(e) }, x);
  const Valg = (grad, sp, svar, feil, x) => PO(grad, sp, "valg", { svar: e(svar), feil: feil.map(e) }, x);
  // De faste boksene
  const Feil = (feil, rett, x = {}) => ({ feil, rett, ...x }), Regel = (regel, x = {}) => ({ regel, navn: "Kort sagt", ...x }), Note = (visste, x = {}) => ({ visste, navn: "Side note", ...x }), Gjor = (gjor, x = {}) => ({ gjor, navn: "Try it", ...x }), To = (snakk, x = {}) => ({ snakk, navn: "Talk", ...x }), Eks = (eks, los, x = {}) => ({ eks, los, ...x });
  // Alt innholdet i et kapittel går gjennom denne: <engelsk> blir {en:engelsk}, men ikke i figurene
  const ut = x => typeof x === "string" ? e(x) : Array.isArray(x) ? x.map(ut) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, /^(f|samf|ferd|km)$/.test(k) ? v : k === "rad" ? v.map(q => ({ ...q, t: e(q.t || "") })) : ut(v)])) : x;
  return Object.assign(V, { klar: 1, FAG, MORK, GRAA, LYSGRAA, KREM, ARKF, TEAL, SENNEP, BLAA, GRONN, RUST, LILLA, HVIT, SPORF, p, s, c, el, r, g, tx, linjer, FONT, SERIF, MONO, klipp, fig, mork, lys, pil, kassett, spiller, stripe, bandet, bolge, stoy, paraply, DOODLE, STEDER, rute, tid, e, en, boks, HODE, ordhjelp, Les, Spor, Spm, epost, ark, logg, samtale, oppslag, hoyt, klosser, setning, toland, trykk, O, W, PO, Par, Bygg, Sorter, Rekke, Valg, Feil, Regel, Note, Gjor, To, Eks, ut });
};
/* ---------- Ordlista ---------- */
const ORD = {};
bok("engelsk-8", {
  navn: "Engelsk 8", under: "Side B", fag: ["engelsk"], trinn: 8, sett: ["engelsk-10"],
  om: "", bruk: "", ord: ORD, verktoy
}, () => []);
}
