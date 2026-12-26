/* Musikk 1: «Lyden klokka fire». Hver dag klokka fire kommer det en lyd i Havnegata: duu, duu, duu, duu. Så er det stille like lenge. Så kommer den igjen, tre ganger.
   Gåten: lyden er begynnelsen på «Fader Jakob». Tora ligger ved brygga med båten EKKO og spiller tuba. Hun venter på svar fra Jakob, som hun lekte denne leken med da de var sju.
   Jakob er bakeren. Han sover klokka fire, for han står opp klokka tre om natta for å bake. Sangen spør altså om det som er sant: «Fader Jakob, sover du?»
   Bitene (alle i samme puls, fire slag lyd og fire slag stille til den som svarer):
     1 Fader Jakob (F G A F)   2 Sover du (A B C, den siste er lang)   3 Hører du ei klokken (C D C B korte, A F)   4 Ding, dang, dong (F, dyp C, F lang)
   Hva barna finner ut, dag for dag:
     uke 1: 1A mandag, 1B tirsdag (det er ingen stemme), 1C onsdag (sterkest på brygga), 1D torsdag (mørk: opp, opp og ned), 1E fredag (fire like lange, ikke ferdig)
     uke 2: 2A mandag (stille i fire slag), 2B tirsdag (samme tempo), 2C onsdag (Una svarer, og bit 2 kommer. Tora, båten heter EKKO), 2D torsdag (bit 3)
     uke 3: 3A mandag (bit 4 og hele sangen), 3B tirsdag (de leter etter Jakob med sangleker), 3C onsdag (dans, Tora forteller om vennen)
     uke 4: 4A mandag (tubaen under teppet), 4B tirsdag (Tora er trist), 4C onsdag (lydfortellingen: snorkingen klokka fire), 5A (Jakob våkner), 5B lørdag (konserten)
   Spor til bakeren: lys i bakeriet om natta og dunk i deigen (1A), gjespet (1B), øreproppene (1C), STENGT med en måne på døra (1C, 2B), gardinene og skiltet J. LUND (3B),
     «alltid oppe før sola», «glad i boller» og «spilte trompet» (3C, 4A), snorkingen (4C). Tora kjente ham ikke igjen, for han har fått skjegg.
   Ikke røp tuba, Tora, Jakob eller sangen i ordlista, på baksiden, i navnene på kapitlene eller i alt-tekster før de kommer.
   Tegnesakene ligger i V og brukes av musikk-1b.js og videre gjennom BOKER["musikk-1"].v(). De lages først når boka åpnes, for F.folk lastes etter denne filen. */
{
let lager;
const V = () => lager || (lager = lagTegnesaker());
function lagTegnesaker() {
const FF = F.folk, { S, P, C, E, R, G, lem, TX, EM, fig, klipp, FOLK, hode, person, selma, selhode, selvann, ark, tegn, scene, boble, sol, sky, tre, gran, hus, blokk, baat, bolge, maake, hund, katt, brygge, sjo } = FF;
const boksen = svg => /viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/.exec(svg).slice(1).map(Number);
// En ferdig figur inne i en tegning. x, y er øverste venstre hjørne, b er bredden
const N = (svg, x, y, b, { speil = false, snu = 0 } = {}) => { const [, , vb, vh] = boksen(svg), h = b * vh / vb, s = svg.replace(/^<svg [^>]*?(viewBox="[^"]*")[^>]*>/, `<svg $1 x="0" y="0" width="${rd(b)}" height="${rd(h)}" overflow="visible">`); return `<g transform="translate(${rd(x)} ${rd(y)})${snu ? ` rotate(${snu} ${rd(b / 2)} ${rd(h / 2)})` : ""}${speil ? ` translate(${rd(b)} 0) scale(-1 1)` : ""}">${s}</g>`; };
// Midt i (x, y), så stort at det får plass på b x h. q: ferdig figur, emoji eller funksjon (x, y, b, h)
const midt = (q, x, y, b, h = b) => { if (typeof q === "function") return q(x, y, b, h); if (/^<svg/.test(q)) { const [, , vb, vh] = boksen(q), k = Math.min(b / vb, h / vh); return N(q, x - vb * k / 2, y - vh * k / 2, vb * k); } return EM(x, y + Math.min(b, h) * .28, q, rd(Math.min(b, h) * .82)); };
const strek = (d, f = S, w = 3, u = "") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${u}/>`;
const flate = (d, f, u = "") => `<path d="${d}" fill="${f}" ${u}/>`, felt0 = (x, y, b, h, f, u = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" fill="${f}" ${u}/>`;
const prikk = (x, y, r, f, u = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}" ${u}/>`;
/* ---------- Folkene ---------- */
const VO = { voksen: true }, U = { ...FOLK,
  tora: { hud: "#e8bd98", haar: "#cfd2db", fris: "fletter", genser: "#2f6fae", stripe: "#eef4fb", bukse: "#3a3f55", sko: "#ffc93c", ...VO },
  baker: { hud: "#f0c9a4", haar: "#a9adb8", fris: "kort", skjegg: true, genser: "#f4f6fa", bukse: "#8fa3bd", sko: "#3a3f55", ...VO },
  noor: { hud: "#c98f5c", haar: "#2a1c17", fris: "bob", genser: "#ef7f3a", bukse: "#3f5f8f", sko: "#f2f2f2" }, jonas: { hud: "#f3cfae", haar: "#d9a54a", fris: "kort", genser: "#d9573f", bukse: "#2f3b57", sko: "#4f9a5a" },
  ailo: { hud: "#f0c9a4", haar: "#4a3020", fris: "kort", genser: "#2f5fa8", bukse: "#3a3f55", sko: "#8a5c38" }, linh: { hud: "#f3d3b0", haar: "#1d1614", fris: "luggbob", genser: "#ff8fb3", bukse: "#4c4660", sko: "#fff" },
  samuel: { hud: "#6f4630", haar: "#1d1614", fris: "kort", genser: "#8fd0b8", bukse: "#3a3f55", sko: "#ffc93c" }, ida: { hud: "#f7d9c2", haar: "#e8c46a", fris: "hale", genser: "#4f8fcf", bukse: "#7a5a3c", sko: "#d8432a" }
};
const bakerhue = (x = 0, y = -199) => G(x, y, 1, P("M-22 -8C-44 -14 -38 -42 -18 -38C-12 -54 14 -54 18 -38C38 -42 44 -14 22 -8Z", "#fff") + R(-24, -12, 48, 13, "#fff", 4));
const nattlue = (x = 0, y = -204) => G(x, y, 1, P("M-26 0C-28 -34 6 -48 44 -14C36 -14 24 -12 26 0Z", "#7fb0dd") + strek("M-14 -22L-6 -2M4 -30L8 -2", "#fff", 5) + R(-29, -5, 58, 12, "#fff", 6) + C(46, -10, 9, "#fff"));
const baker = ({ over = "", hatt = true, forkle = true, klaer = {}, ...o } = {}) => person({ ...U.baker, ...klaer }, { ...o, over: (forkle ? P("M-15 -140H15L22 -108V-62H-22V-108Z", "#ffe9b8", 2.4) + strek("M-15 -140L-18 -152M15 -140L18 -152", S, 2) : "") + (hatt ? bakerhue() : "") + over });
const pp = (n, o = {}) => n === "baker" ? baker(o) : n === "selma" ? selma({ lue: null, ...o }) : person(typeof n === "string" ? U[n] : n, o);
const hodet = (n, o = {}) => (x, y, b, h) => G(x, y + 4, Math.min(b, h) / 80, n === "selma" ? selhode({ lue: null, ...o }) : hode(typeof n === "string" ? U[n] : n, o));
const folk = (n, o = {}, y = 0) => (x, y0, b, h) => G(x, y0 + h * .47 + y, Math.min(b / 112, h / (U[n] && U[n].voksen || n === "selma" ? 196 : 172)), pp(n, o));
/* ---------- Lyd som buer ---------- */
const lydbuer = (x, y, r = 26, { n = 3, vei = 0, f = "#d9480f", w = 5, d = 15 } = {}) => [...Array(n)].map((_, i) => { const q = r + i * d, a = Math.PI / 180, p = v => `${rd(x + q * Math.cos((vei + v) * a))} ${rd(y + q * Math.sin((vei + v) * a))}`; return strek(`M${p(-34)}A${q} ${q} 0 0 1 ${p(34)}`, f, w); }).join("");
const zz = (x, y, s = 1, f = "#5a6fb0") => [[0, 0, 34], [30, -30, 44], [66, -66, 56]].map(([a, b, q]) => TX(x + a * s, y + b * s, "Z", { s: q * s, f })).join("");
/* ---------- Havnegata ---------- */
const klokkeskive = (x, y, r, t = 4, m = 0) => C(x, y, r, "#fff", r > 24 ? 4 : 3) + [...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return strek(`M${rd(x + r * .8 * Math.sin(a))} ${rd(y - r * .8 * Math.cos(a))}L${rd(x + r * .9 * Math.sin(a))} ${rd(y - r * .9 * Math.cos(a))}`, S, r > 24 ? 3 : 1.6); }).join("") + [[(t + m / 60) * 30, .5, r > 24 ? 6 : 3.4], [m * 6, .72, r > 24 ? 4.4 : 2.6]].map(([g, l, w]) => { const a = g * Math.PI / 180; return strek(`M${x} ${y}L${rd(x + r * l * Math.sin(a))} ${rd(y - r * l * Math.cos(a))}`, S, w); }).join("") + C(x, y, r * .08, S, 0);
// Bakeriet: midt på bunnen i (0, 0), 200 bredt og 290 høyt. gardin: trukket for. navn: J. LUND på skiltet
const bakeri = ({ gardin = false, navn = true, lys = false, stengt = false, vindu = "" } = {}) => P("M-114 -214L0 -290L114 -214Z", "#a94b34", 3) + R(-100, -214, 200, 214, "#ffd98a", 3, 3)
  + (vindu || R(-34, -204, 68, 58, lys ? "#fff3b0" : "#bfe0f2", 3, 3) + (gardin ? P("M-34 -204H34V-146H-34Z", "#7a8fd0", 3) + strek("M-22 -200V-150M-10 -200V-150M12 -200V-150M24 -200V-150", "#5a6fb0", 3) + strek("M0 -204V-146", S, 3) : strek("M0 -204V-146M-34 -176H34", S, 3)))
  + R(-92, -138, 184, navn ? 48 : 34, "#fff", 5, 3) + TX(0, navn ? -116 : -112, "BAKERI", { s: navn ? 22 : 26 }) + (navn ? TX(0, -96, "J. LUND", { s: 20 }) : "")
  + R(-86, -78, 104, 58, lys ? "#fff3b0" : "#dff0f8", 3, 3) + (stengt ? "" : EM(-58, -30, "🍞", 34) + EM(-22, -30, "🥐", 32)) + [...Array(7)].map((_, i) => P(`M${-92 + i * 17} -90H${-75 + i * 17}V-74Q${-83.5 + i * 17} -64 ${-92 + i * 17} -74Z`, i % 2 ? "#fff" : "#d8432a", 2)).join("")
  + R(34, -84, 52, 84, "#8a5c38", 3, 3) + C(76, -40, 3, "#ffc93c", 1.6) + (stengt ? R(40, -74, 40, 30, "#fff", 3, 2) + flate("M64 -70A11 11 0 1 0 68 -52A9 9 0 0 1 64 -70Z", "#e0a21e") : "");
// Båten: midt i vannlinja er (0, 0), 280 bred. gull: det blinker i vinduet
const ekko = ({ tora = "", gull = true, luke = false, tekst = true } = {}) => strek("M104 -56V-206", S, 7) + strek("M104 -56V-206", "#c98f55", 3) + P("M104 -204H152L141 -190L152 -176H104Z", "#ffc93c", 2.6) + P("M112 -138C112 -154 130 -154 130 -138L134 -126H108Z", "#e3b23c", 2.6) + C(121, -122, 4, "#a97d1e", 1.6) + strek("M121 -152L104 -162", S, 3)
  + R(-84, -138, 118, 88, "#fff6e5", 6, 3) + R(-96, -150, 142, 15, "#d8432a", 5, 3) + tora + [-54, 4].map((x, i) => C(x, -96, 21, i && luke ? "#5b3b24" : "#8ec6e6", 3.4) + (i && gull ? klipp(`<circle cx="${x}" cy="-96" r="19"/>`, E(x + 8, -88, 17, 12, "#e3b23c", 2.4) + E(x + 8, -91, 12, 7, "#a97d1e", 0) + strek(`M${x - 5} -108l4 -4M${x - 1} -100l6 -6`, "#fff", 3)) + C(x, -96, 21, "none", 3.4) : "")).join("")
  + P("M-138 -54H142C136 -14 112 16 84 16H-90C-116 12 -132 -16 -138 -54Z", "#2f6fae", 3) + strek("M-134 -42H138", "#fff", 5) + (tekst ? TX(0, -2, "EKKO", { s: 40, f: "#fff" }) : "");
const HIM = { dag: "#bfe4f7", natt: "#26305c", kveld: "#f7cfa0" };
// Hele gata: 1000 x 520. Skolen, blokka, bakeriet, brygga og båten. Bakken er på 400
const gata = ({ tid = "dag", folka = "", foran = "", b: bk = {}, e = {}, klokka = null, h = 520, alt = "Havnegata med skole, blokk, bakeri og brygge", vann = "", baat: bt = true } = {}) => { const natt = tid === "natt"; return scene(1000, h,
  felt0(0, 0, 1000, h, HIM[tid]) + (natt ? [...Array(26)].map((_, i) => prikk((i * 173) % 1000, 14 + (i * 67) % 170, 2 + i % 2, "#fff6c8")).join("") + flate("M120 40A38 38 0 1 0 150 98A30 30 0 0 1 120 40Z", "#ffe9a0") : G(74, 66, .9, sol()) + G(300, 60, .9, sky()) + G(640, 46, .7, sky()))
  + flate("M0 330L110 200L200 290L330 170L470 300L620 180L760 300L880 220L1000 310V420H0Z", natt ? "#39457a" : "#9cc3b0") + strek("M0 330L110 200L200 290L330 170L470 300L620 180L760 300L880 220L1000 310", natt ? "#2b3566" : "#7aa893", 4)
  + felt0(640, 404, 360, h - 404, natt ? "#2f5f8f" : "#5fb3d9") + bolge(700, 452, 120) + bolge(860, 486, 120) + (bt ? G(850, 430, 1, ekko(e)) : "")
  + P(`M-4 400H652V${h + 4}H-4Z`, natt ? "#59607e" : "#d6cdbd", 3) + strek("M30 " + (h - 52) + "h90M210 " + (h - 30) + "h120M430 " + (h - 56) + "h90", natt ? "#474d6b" : "#bdb29e", 4)
  + brygge(600, 398, 118, 60)
  + G(104, 402, 1, P("M-96 -150L0 -200L96 -150Z", "#5b5166", 3) + R(-88, -150, 176, 150, "#d8694a", 3, 3) + [-62, 34].map(x => R(x, -118, 28, 34, natt ? "#33406e" : "#cfeaf7", 2, 2.4) + R(x, -66, 28, 34, natt ? "#33406e" : "#cfeaf7", 2, 2.4)).join("") + R(-20, -58, 40, 58, "#fff6e5", 2, 2.6) + R(-46, -146, 92, 26, "#fff", 4, 2.4) + TX(0, -126, "SKOLE", { s: 22 }) + klokkeskive(0, -90, 21, klokka ?? 4))
  + G(294, 402, 1, blokk({ et: 5, kol: 3, farge: natt ? "#a59c8c" : "#e9d9bd" })) + G(486, 402, 1, bakeri(bk)) + folka + (vann ? vann : "") + foran, alt); };
const kai = ({ h = 460, folka = "", foran = "", himmel = "#bfe4f7", skala = 1.5, bx = 740, e = {}, bak = "", alt = "Brygga i Havnegata" } = {}) => scene(1000, h, felt0(0, 0, 1000, h, himmel) + G(90, 70, .8, sol()) + G(420, 60, 1, sky()) + flate(`M0 ${h * .52}L150 ${h * .3}L330 ${h * .5}L520 ${h * .28}L760 ${h * .5}L1000 ${h * .36}V${h}H0Z`, "#a9cdbb") + felt0(0, h * .55, 1000, h, "#5fb3d9") + bolge(60, h * .62, 160) + bolge(420, h * .6, 120) + bak + G(bx, h - 120, skala, ekko(e)) + felt0(0, h - 86, 1000, 90, "#c98f55") + strek(`M0 ${h - 86}H1000`, S, 3.4) + strek([...Array(12)].map((_, i) => `M${40 + i * 86} ${h - 84}l-14 84`).join(""), "#9a6a42", 3) + folka + foran, alt);
/* ---------- Oppgaveark ----------  1000 brede. Et bilde er en ferdig figur, en emoji eller en funksjon (x, y, b, h) */
const ramme = (x, y, b, h, f = "#fff", w = 2.4) => R(x, y, b, h, f, 16, w);
const linjer2 = (x, y, t, s, lh = s * 1.16, o = {}) => String(t).split("\n").map((q, i, a) => TX(x, y + (i - (a.length - 1) / 2) * lh, q, { s, ...o })).join("");
const kort = (l, { kol = Math.min(l.length, 4), h = 230, rute: ru = false, f = "#fff", s = 34, alt = "Bilder i ruter", maks } = {}) => { const b = 1000 / kol, r = Math.ceil(l.length / kol); return ark(1000, r * h, l.map((q, i) => { const [p, t] = Array.isArray(q) ? q : [q], x = (i % kol) * b, y = Math.floor(i / kol) * h, n = t ? String(t).split("\n").length : 0, nn = n * s * 1.16 + (n ? 14 : 0), rr = ru ? 60 : 0; return ramme(x + 6, y + 6, b - 12, h - 12, Array.isArray(f) ? f[i % f.length] : f) + midt(p, x + b / 2, y + 14 + (h - 28 - nn - rr) / 2, b - 40, h - 34 - nn - rr) + (n ? linjer2(x + b / 2, y + h - 22 - rr - (n - 1) * s * .58, t, s) : "") + (ru ? FF.rute(x + b / 2 - 25, y + h - 68, 50) : ""); }).join(""), alt, maks); };
const strekark = (l, rekke, { h = 400, s = 32, b0 = 180, h0 = 130 } = {}) => { const n = l.length, b = 1000 / n, B = 1000 / rekke.length, ett = (q, x, y, bb) => typeof q === "string" && /^t@/.test(q) ? linjer2(x, y + 12, q.slice(2), s) : midt(q, x, y, Math.min(b0, bb - 16), h0); return ark(1000, h, l.map((q, i) => ett(q[0], b * (i + .5), 72, b) + C(b * (i + .5), 158, 8, S, 0)).join("") + rekke.map((k, i) => C(B * (i + .5), h - 158, 8, S, 0) + ett(typeof k === "number" ? l[k][1] : k, B * (i + .5), h - 72, B)).join(""), "Bilder øverst og nederst. Det går en strek mellom dem som hører sammen."); };
const kasser = (l, kas, { h = 390, s = 34, kol = l.length } = {}) => { const r = Math.ceil(l.length / kol), b = 1000 / kol, B = 1000 / kas.length, y0 = r * 140; return ark(1000, y0 + h - 140, l.map((q, i) => midt(q, b * (i % kol + .5), 66 + Math.floor(i / kol) * 140, Math.min(150, b - 20), 116)).join("") + kas.map(([t, p, f = "#fff6e5"], i) => { const x = B * i + 14, y = y0 + 90; return P(`M${x} ${y}H${x + B - 28}L${x + B - 48} ${y + 146}H${x + 20}Z`, f, 3) + (p ? midt(p, x + 78, y + 72, 96, 96) + linjer2(x + 136 + (B - 184) / 2, y + 84, t, s) : linjer2(B * (i + .5), y + 84, t, s)); }).join(""), "Ting øverst og kasser nederst"); };
const jn = (l, { h = 112, s = 36, ja = "ja", nei = "nei" } = {}) => { const lang = Math.max(ja.length, nei.length) > 3; return ark(1000, l.length * h, l.map(([p, t], i) => { const y = i * h; return (i ? strek(`M20 ${y}H980`, "#d9dce8", 2) : "") + (p ? midt(p, 76, y + h / 2, 124, h - 16) : "") + linjer2(p ? 154 : 24, y + h / 2 + 12, t, s, 41, { a: "start", v: 600 }) + [[ja, lang ? 668 : 772], [nei, lang ? 836 : 888]].map(([o, x]) => R(x, y + h / 2 - 18, 36, 36, "#fff", 6, 2.6) + TX(x + 46, y + h / 2 + 12, o, { s: 32, a: "start" })).join(""); }).join(""), "Setninger med to ruter å velge mellom"); };
const felt = (l, { kol = l.length, h = 340, s = 30 } = {}) => { const b = 1000 / kol; return ark(1000, Math.ceil(l.length / kol) * h, l.map((q, i) => { const [t, p] = Array.isArray(q) ? q : [q], x = (i % kol) * b, y = Math.floor(i / kol) * h; return ramme(x + 5, y + 5, b - 10, h - 10) + (p ? midt(p, x + 52, y + 50, 74, 74) : "") + linjer2(x + (p ? 98 : 24), y + 54, t, s, s * 1.2, { a: "start", f: "#5b6078" }); }).join(""), "Tomme rammer å tegne i"); };
/* ---------- Musikktegn for de yngste ---------- */
const BL = "#1c62b8", OR = "#d9480f", GR = "#1b7f3b";
// Bitene: [høyde, lengde i slag]. Fargede streker er lyden, og de tomme rutene er stillheten
const BIT = { 1: [[0, 1], [1, 1], [2, 1], [0, 1]], 2: [[2, 1], [3, 1], [4, 2]], 3: [[4, .5], [5, .5], [4, .5], [3, .5], [2, 1], [0, 1]], 4: [[0, 1], [-3, 1], [0, 2]] };
const stykke = (nr, { i = "tuba", okt = 2, gj = 1, svar = false } = {}) => { const T0 = { 1: "F G A F", 2: "A Bb C+:2", 3: "C+:.5 D+:.5 C+:.5 Bb:.5 A F", 4: "F C F:2" }[nr].split(" ").map(t => { const [, n, p, d = ""] = /^([A-Gb]+)(\+?)(:.*)?$/.exec(t); return n + (okt + (p ? 1 : 0)) + d; }).join(" "); return { n: Array(gj).fill(T0 + (svar ? " " + T0 : " r:4")).join(" "), i, bpm: 92 }; };
// Lydstreken: x0 og b er plassen, y er bunnlinja (høyde 0), t er hvor mye ett trinn løfter
const lydstrek = (l, x0, y, b, { t = 22, f = BL, w = 26, slag = 4, tom = false } = {}) => { let p = 0; return l.map(([h, d]) => { const x = x0 + p / slag * b, q = d / slag * b; p += d; return tom ? R(x + 5, y - h * t - w / 2, q - 10, w, "#fff", w / 2, 2.4, 'stroke-dasharray="7 6"') : R(x + 5, y - h * t - w / 2, q - 10, w, f, w / 2, 2.4); }).join(""); };
const hjertet = (x, y, s = 1, f = "#d8432a") => G(x, y, s, P("M0 14C-30 -6 -22 -30 -6 -24C-2 -22 0 -18 0 -16C0 -18 2 -22 6 -24C22 -30 30 -6 0 14Z", f, 2.4));
const bitfig = (nr, { stille = true, ord = "", maks, h = 250, puls = false } = {}) => { const l = BIT[nr], lav = Math.min(...l.map(q => q[0])), b = stille ? 470 : 940, t = 26, y = h - 82 + Math.min(0, lav) * t; return ark(1000, h, [0, 1, 2, 3].map(i => felt0(30 + i * b / 4, 16, b / 4, h - 76, i % 2 ? "#eef4fb" : "#f7fafe")).join("") + (stille ? [0, 1, 2, 3].map(i => R(506 + i * b / 4, 18, b / 4 - 8, h - 80, "#fff", 10, 2, 'stroke-dasharray="8 7"')).join("") : "") + lydstrek(l, 30, y, b, { t }) + (puls || stille ? [...Array(stille ? 8 : 4)].map((_, i) => hjertet(30 + (i + .5) * b / 4 + (i > 3 ? 4 : 0), h - 28, .8)).join("") : "") + (ord ? TX(30 + b / 2, h - 22, ord, { s: 34 }) : ""), "Lyden tegnet som streker. Lyse toner står høyt og mørke lavt.", maks); };
// Baller: t = ta (én stor), i = ti-ti (to små), . = stille, _ = tom ramme. ord: ett ord under hver rute
const baller = (s, { ord = [], r = 108, maks, f = "#fff", kol = 8 } = {}) => { const l = s.replace(/\s/g, "").split(""), k = Math.min(kol, l.length), hh = r + (ord.length ? 50 : 8), rad = Math.ceil(l.length / k), W = k * r + 8; return fig(W, rad * hh, l.map((c, i) => { const x = 4 + (i % k) * r, y = 4 + Math.floor(i / k) * hh, m = r / 2; return R(x + 3, y, r - 6, r - 6, f, 14, 2.6, c === "." ? 'stroke-dasharray="8 7"' : "") + (c === "t" ? C(x + m, y + m - 3, r * .3, BL, 2.4) : c === "i" ? C(x + m - r * .2, y + m - 3, r * .155, OR, 2.4) + C(x + m + r * .2, y + m - 3, r * .155, OR, 2.4) : "") + (ord[i] ? TX(x + m, y + r + 30, ord[i], { s: 31 }) : ""); }).join(""), "Rytme tegnet med baller", maks || Math.min(680, W * .7)); };
const ballbilde = s => baller(s, { r: 100 });
// Lange og korte lyder: - er lang, . er kort, _ er tom rute
const langkort = (s, { maks, h = 100 } = {}) => { const l = s.split(""), b = l.map(c => c === "-" ? 190 : c === "_" ? 118 : 78), W = b.reduce((a, q) => a + q, 0) + 24; let x = 12; return fig(W, h, `<rect width="${W}" height="${h}" rx="16" fill="#fff"/>` + l.map((c, i) => { const q = c === "-" ? R(x + 8, h / 2 - 17, 174, 34, GR, 17, 2.4) : c === "." ? C(x + 39, h / 2, 18, OR, 2.4) : R(x + 5, 8, 108, h - 16, "#fff", 12, 2.4, 'stroke-dasharray="8 7"'); x += b[i]; return q; }).join(""), "Lange streker og korte prikker", maks || Math.min(680, W * .62)); };
// Pulsen som hjerter: jevn, eller med avstandene i lista
const hjerte = hjertet;
const puls = (l, { h = 100, maks = 640, s = 1.1 } = {}) => { const sum = l.reduce((a, q) => a + q, 0), W = 1000; let x = 0; return fig(W, h, `<rect width="${W}" height="${h}" rx="16" fill="#fff"/>` + l.map(q => { const m = 20 + (x + q / 2) / sum * 960; x += q; return hjerte(m, h / 2 + 5, s); }).join(""), "En rad med hjerter", maks); };
// Rutenett å fylle: rader [bilde, navn, "x...x..."]. x er fylt
const rutenett = (rader, { h = 104, f = [BL, OR, GR], tall = true, maks } = {}) => { const n = rader[0][2].length, x0 = 170, b = (1000 - x0 - 8) / n, topp = tall ? 44 : 8; return ark(1000, topp + rader.length * h + 4, (tall ? [...Array(n)].map((_, i) => TX(x0 + (i + .5) * b, 34, i + 1, { s: 32, f: "#5b6078" })).join("") : "") + rader.map(([p, navn, s], r) => { const y = topp + r * h; return midt(p, 82, y + (navn ? 34 : h / 2), 130, navn ? 66 : h - 16) + (navn ? TX(82, y + h - 12, navn, { s: 28 }) : "") + [...s].map((c, i) => R(x0 + i * b + 3, y + 4, b - 6, h - 10, c === "x" ? f[r % f.length] : i % 4 > 1 ? "#f1eee6" : "#fff", 10, 2.4)).join(""); }).join(""), "Ruter til en rytme", maks); };
const kr = id => F.kropp(id, { navn: false, anim: false }), dz = (p, hvem = 0) => F.danser(p, { navn: false, anim: false, hvem }), ins = id => F.instrument(id, { skygge: false }), lm = id => F.lydmerke(id);
const KTEGN = { k: ["klapp", "klapp"], t: ["tramp", "tramp"], l: ["laar", "lår"], n: ["knips", "knips"], b: ["bryst", "bryst"] };
const kropprad = (s, o = {}) => { const l = s.replace(/\s/g, "").split(""); return kort(l.map(c => c === "?" ? [(x, y, b, h) => TX(x, y + 30, "?", { s: 90, f: "#8a90a6" }), " "] : [kr(KTEGN[c][0]), KTEGN[c][1]]), { kol: Math.min(l.length, 8), h: l.length > 6 ? 210 : 250, s: 30, f: ["#fff6e0"], alt: "Kroppslyder på rad", ...o }); };
/* ---------- Sanger ----------  gir to blokker: teksten med bilde, og «Slik gjør dere». knapp: melodien kan høres på nettsiden */
// Versene står ved siden av hverandre når det er plass. del: [4, 4] deler ett langt vers i strofer
const SPALTER = "<style>.b-les:has(.m1-vers) .b-dikt{display:grid;grid-template-columns:repeat(auto-fit,minmax(13em,1fr));gap:.2em 1.4em;max-width:none}.b-les:has(.m1-vers) .b-dikt p{margin:.35em 0;break-inside:avoid}@media print{.b-les:has(.m1-lang,.m1-vers) .b-dikt{font-size:.88em;line-height:1.5}.b-les:has(.m1-vers) .b-dikt{display:block;columns:2;column-gap:1.1em}.b-les:has(.m1-vers) .b-dikt p{margin:0 0 .5em}.b-les:has(.m1-lang,.m1-vers){margin:.9em 0;padding:.8em 1.2em .6em}.b-les:has(.m1-lang,.m1-vers) .b-fig{margin:.6em 0}.b-les:has(.m1-lang,.m1-vers) .b-av{margin:.2em 0 .5em}}</style>";
const strofer = (v, del) => { const l = v.split("\n"); let i = 0; return del.map(n => l.slice(i, i += n).join("\n")); };
const rydd = v => v.replace(/ ?:\|/g, " (to ganger)");
const sang = (id, { f = "", t, vers, foran = "", gjor, gf, bred, navn = "Slik gjør dere", knapp = true, del, sp } = {}) => { const s = F.SANGER[id], v0 = (vers ? vers.map(i => s.vers[i - 1]) : s.vers || []).map(rydd).map(x => x.replace(/imseledimsim, simseledimsim …/, "imseledimsim …")), v = del ? strofer(v0[0], del) : v0, spill = knapp && s.n && /[A-H]/.test(s.n) ? F.lyd(F.sangstykke(id), { t: "Hør melodien", sakte: true }) : "";
  const l = [{ les: s.t, dikt: true, tekst: v.join("\n\n"), av: s.o, f: f + spill + (v.length > 1 || sp != null ? SPALTER + `<i class="${sp ?? Math.max(...v.join("\n").split("\n").map(q => q.length)) < 28 ? "m1-vers" : "m1-lang"}" hidden></i>` : ""), t }]; const g = gjor || (s.lek || []).map((q, i) => `${i + 1}. ${q}`).join("\n"); if (g.trim()) l.push({ gjor: foran + g, navn, ...(gf ? { f: gf, bred: bred ?? true } : {}) }); return l; };
// Unas lydbok: siden der barna skriver det de har funnet ut. l: [bilde, tekst]
const lydbok = (tittel, l, { h = 118 } = {}) => { const H = 116 + l.length * h; return fig(1000, H, R(14, 10, 972, H - 20, "#fffdf3", 16, 3.4) + R(14, 10, 58, H - 20, "#7a5bd0", 16, 3.4) + [...Array(Math.floor(H / 62))].map((_, i) => C(72, 44 + i * 62, 8, "#fff", 2.6)).join("") + TX(530, 74, tittel, { s: 46, f: "#5a3fa0" }) + strek("M250 92H810", "#5a3fa0", 4) + l.map(([p, t], i) => { const y = 112 + i * h; return midt(p, 190, y + h / 2 - 6, 200, h - 18) + linjer2(312, y + h / 2 + 6, t, 40, 46, { a: "start", v: 600 }); }).join(""), "En side i Unas lydbok", 640); };
return { S, P, C, E, R, G, lem, TX, EM, fig, klipp, FOLK, hode, person: pp, selma, selhode, selvann, ark, tegn, scene: (b, h, inni, alt, m) => m ? fig(b, h, klipp(`<rect width="${b}" height="${h}" rx="22"/>`, inni) + R(1.8, 1.8, b - 3.6, h - 3.6, "none", 22, 3.6), alt, m) : scene(b, h, inni, alt), boble, sol, sky, tre, gran, hus, blokk, baat, bolge, maake, hund, katt, brygge, sjo, boksen, N, midt, strek, flate, felt0, prikk, U, bakerhue, nattlue, baker, pp, hodet, folk, lydbuer, zz, klokkeskive, bakeri, ekko, gata, kai,
  ramme, linjer2, kort, strekark, kasser, jn, felt, BL, OR, GR, BIT, stykke, lydstrek, bitfig, baller, ballbilde, langkort, hjerte, puls, rutenett, kr, dz, ins, lm, kropprad, sang, lydbok };
}
/* ---------- Forsiden ----------  gata, barna og en lyd på vei gjennom lufta */
const forsida = () => { const { C, G, P, R, S, TX, fig, klipp, felt0, strek, prikk, person, selvann, blokk, bakeri, ekko, maake, klokkeskive, flate, bolge, sky, BL } = V();
  const lyd = (x, y, b, f = "#ffc93c") => R(x, y, b, 40, f, 20, 4);
  return fig(1000, 860, klipp('<rect width="1000" height="860" rx="26"/>', felt0(0, 0, 1000, 860, "#fbd7a2") + `<circle cx="500" cy="470" r="400" fill="#ffe9c4"/>` + flate("M0 470L160 300L330 440L520 270L700 430L860 320L1000 420V600H0Z", "#9fbfa9") + strek("M0 470L160 300L330 440L520 270L700 430L860 320L1000 420", "#7ca58c", 5)
    + felt0(0, 560, 1000, 300, "#4a9dc9") + bolge(60, 700, 160) + bolge(700, 760, 200) + bolge(380, 800, 160)
    + P("M-4 560H560V640H-4Z", "#d6cdbd", 3.4) + G(120, 562, 1.15, blokk({ et: 5, kol: 3 })) + G(398, 562, 1.25, bakeri({ gardin: true, stengt: true })) + G(794, 640, 1.32, ekko())
    + `<g transform="translate(20 24)">` + [[60, 176, 150], [250, 132, 150], [440, 88, 150], [630, 176, 150]].map(([x, y, b], i) => lyd(x, y, b, ["#1c62b8", "#1b7f3b", "#d9480f", "#7a5bd0"][i])).join("") + "</g>" + C(900, 92, 66, "#fff", 5) + klokkeskive(900, 92, 60) + G(560, 60, .9, maake()) + G(118, 74, .7, maake())
    + R(-10, 716, 640, 30, "#c98f55", 4, 4) + strek("M70 720v22M170 720v22M270 720v22M370 720v22M470 720v22M570 720v22", S, 3) + [40, 210, 390, 560].map(x => R(x, 746, 24, 130, "#8a5c38", 2, 3.4)).join("")
    + G(98, 718, 1.28, person("omar", { munn: "o", v: [-34, -60], h: [36, -118], se: 2 })) + G(246, 718, 1.28, person("una", { munn: "smil", v: [-28, -66], h: [30, -66], se: 2, over: R(-20, -82, 44, 30, "#7a5bd0", 4, 2.4) })) + G(390, 718, 1.28, person("leo", { munn: "ler", v: [-40, -112], h: [44, -108], se: 2 })) + G(530, 718, 1.28, person("mira", { munn: "o", v: [-28, -64], h: [34, -128], se: 2 }))
    + G(800, 800, 1.5, selvann({ lue: null, munn: "o", oye: "stor" }))), "Fire barn på ei brygge og en sel i vannet lytter til noe i lufta. Klokka er fire.");
};
/* ---------- Boka ---------- */
bok("musikk-1", {
  navn: "Musikk 1", under: "Lyden klokka fire", fag: ["musikk"], trinn: 1, sett: ["musikk-2"], tegn: ["folk", "musikk", "sanger", "instrumenter", "musikkliv", "dyr"], v: V,
  forside: forsida,
  om: "Hver dag klokka fire kommer det en lyd i Havnegata: duu, duu, duu, duu. Så blir det helt stille. Hvem lager den? Og hvorfor stopper den midt i?\n\nBli med Leo, Mira, Omar, Una og selen Selma på lydjakt. Dere hører etter, klapper, synger, danser og spiller dere fram til svaret.\n\nI boka finner dere over tjue hele sanger, regler, sangleker og danser, med bilder av bevegelsene. Dere lager instrumenter av esker, flasker og gummistrikk, finner på egne rytmer og danser, og holder konsert til slutt.",
  bruk: "Boka er laget for å synges, klappes og leses sammen. En voksen leser høyt, og barnet hører, svarer, tegner og beveger seg. Ti minutter er nok på én gang.\n\n- **Dere trenger ingen instrumenter.** Stemmen, kroppen og det som ligger i kjøkkenskuffen, er nok.\n- **Alle kan synge.** Syng gjerne selv, også når det blir litt feil. Barn lærer sanger av folk de er glad i.\n- **♪ betyr at noe kan høres** når dere leser boka på nettsiden. I den trykte boka står det alltid hva dere skal lytte etter.\n- **Tilpass alt.** En som sitter, kan danse med armene, og den som ikke vil holde i hånda, kan holde i et skjerf.\n- **Oppgavene** har fem nivåer. Hopp gjerne over noen, og ta dem senere. Mange av dem skal gjøres med stemmen og hendene.",
  ord: {
    lydjakt: "Å være stille, høre etter og finne ut hva som lager lydene.",
    stemmebånd: "To små bånd i halsen. De svinger når du snakker og synger.",
    sterk: "En lyd med mye kraft. Den høres langt.",
    svak: "En lyd med lite kraft. Du må være nær for å høre den.",
    lys: "En tone som en fugl kan lage. Den kalles også høy.",
    mørk: "En tone som en bjørn kan lage. Den kalles også dyp eller lav.",
    puls: "Det jevne slaget i musikken, som et hjerte.",
    tempo: "Farten i musikken. Den kan være langsom eller rask.",
    rytme: "Korte og lange lyder etter hverandre.",
    mønster: "Noe som kommer igjen og igjen på samme måte.",
    ekko: "Når en lyd treffer en vegg eller et fjell og kommer tilbake.",
    melodi: "Tonene i en sang. Du kan nynne den uten ord.",
    vers: "En del av en sang. Neste vers har nye ord og samme melodi.",
    sanglek: "En lek med sang, der alle gjør det sangen sier.",
    instrument: "Noe vi spiller på for å lage musikk.",
    lydfortelling: "En historie med lyder i.",
    konsert: "Når noen spiller og synger for andre som hører på."
  }
}, () => {
const { S, P, C, E, R, G, TX, EM, fig, klipp, person, selma, selvann, ark, tegn, scene, boble, sol, sky, blokk, maake, hund, katt, N, midt, strek, flate, felt0, prikk, baker, pp, hodet, folk, lydbuer, zz, bakeri, ekko, gata, kai, ramme, linjer2, kort, strekark, kasser, jn, felt, BL, OR, GR, stykke, bitfig, lydstrek, langkort, kr, dz, ins, lm, sang, lydbok, klokkeskive } = V();
const barna = (y = 494, s = .92, o = {}) => [["leo", 372], ["mira", 462], ["omar", 556], ["una", 648]].map(([n, x]) => G(x, y, s, person(n, { se: 2, munn: "o", ...(o[n] || {}) }))).join("");
const kap1 = () => gata({ b: { gardin: true, stengt: true }, folka: barna(500, 1, { leo: { h: [38, -112] }, una: { munn: "rolig" }, omar: { oye: "stor" } }), vann: G(764, 500, .8, selvann({ lue: null, munn: "smil" })), alt: "Fire barn stopper i Havnegata og lytter. Klokka på skolen viser fire." });
// Rader med navn til venstre og bilder til høyre
const rader = (l, { h = 150 } = {}) => ark(1000, l.length * h + 8, l.map(([t, f, b], i) => { const y = i * h + 6; return ramme(6, y, 988, h - 8, f) + linjer2(134, y + h / 2 + 6, t, 34) + b.map((q, j) => midt(q, 330 + j * (640 / b.length) + 20, y + h / 2 - 4, 640 / b.length - 24, h - 36)).join(""); }).join(""), "Rader med bilder");
const lytter = () => scene(1000, 400, felt0(0, 0, 1000, 400, "#dff1fb") + felt0(0, 300, 1000, 100, "#9fd07a") + strek("M0 300H1000", S, 2.6) + [["leo", 250], ["mira", 410], ["omar", 580], ["una", 740]].map(([n, x]) => G(x, 372, 1.32, person(n, { oye: "lukket", munn: "rolig" }))).join("")
  + G(96, 104, 1, maake()) + lydbuer(150, 100, 26, { vei: 20 }) + G(890, 128, 1.05, hund({ munn: "ler" })) + lydbuer(826, 80, 22, { vei: 180 }) + G(100, 330, .82, FF_baat()) + lydbuer(150, 268, 20, { vei: -30 }) + EM(890, 288, "🚲", 96) + lydbuer(816, 244, 20, { vei: 200 }), "Fire barn med lukkede øyne. Rundt dem er det lyder.");
const FF_baat = () => F.folk.baat("#d8432a", false) + R(-16, -56, 34, 32, "#fff6e5", 3) + R(-6, -76, 12, 20, "#5b5166", 2);
// Boksharpa: en eske uten lokk med fire gummistrikker
const harpe = (b = 420) => fig(420, 270, `<rect width="420" height="270" rx="18" fill="#fdf1da"/>` + P("M60 92L96 58H338L362 92Z", "#8a5c38", 3) + R(60, 92, 302, 128, "#c98f55", 6, 3.4) + P("M74 92H348L330 66H104Z", "#5b3b24", 2.6) + ["#d8432a", "#1c62b8", "#1b7f3b", "#7a5bd0"].map((f, i) => { const x = 118 + i * 62, q = i === 1 ? 14 : 0; return strek(`M${x} 218V92Q${x + q} 78 ${x} 62`, S, 8) + strek(`M${x} 218V92Q${x + q} 78 ${x} 62`, f, 4.6); }).join("") + lydbuer(186, 40, 12, { vei: -90, n: 2, d: 12, w: 4 }) + P("M196 78C206 60 224 48 246 44L254 60C236 64 222 74 212 86Z", "#f0c9a4", 2.6), "En eske uten lokk med fire gummistrikker rundt", b);
const plask = () => scene(1000, 330, felt0(0, 0, 1000, 330, "#cfd9e4") + felt0(0, 246, 1000, 90, "#a9b48a") + strek([...Array(34)].map((_, i) => `M${(i * 97) % 1000} ${(i * 53) % 210}l-8 26`).join(""), "#6f9cc4", 4) + E(330, 292, 150, 24, "#7fb6da", 3) + E(700, 292, 130, 22, "#7fb6da", 3) + G(330, 286, 1.25, person({ ...F.folk.FOLK.leo, sko: "#1b7f3b" }, { munn: "ler", v: [-44, -112], h: [44, -114] })) + strek("M210 268q-20 -34 -46 -34M236 256q-10 -40 -30 -56M446 268q24 -34 50 -34M424 256q10 -40 28 -56", "#3f86b8", 6) + G(700, 288, 1.2, person("una", { munn: "ler", v: [-40, -98], h: [34, -60], over: G(-40, -98, 1, strek("M0 0V-60", S, 5) + P("M-62 -58C-52 -112 52 -112 62 -58C44 -66 24 -66 20 -58C8 -66 -8 -66 -20 -58C-26 -66 -46 -66 -62 -58Z", "#d8432a")) })), "To barn hopper i vannpytter i regnet");

return [
{ navn: "Hva var det?",
  laer: ["Høre etter lyder, og lage lyder selv.", "Bruke stemmen på mange måter.", "Høre om en lyd er sterk eller svak, lys eller mørk, lang eller kort."],
  inn: [
    { f: kap1(), t: "Mandag klokka fire i Havnegata." },
    "Klokka er fire. Leo, Mira, Omar og Una er på vei hjem gjennom Havnegata.\n\nDa kommer det en lyd.\n\n**Duu. Duu. Duu. Duu.**\n\nSå blir det helt stille. Så kommer den igjen. Og én gang til. Og så er det slutt.\n\n«Hva var det?» sier Leo.\n\n«En ku?» sier Omar.\n\n«Her bor det ingen kuer», sier Mira.\n\nSelma stikker hodet opp av vannet. Selma er en sel og bor under brygga. «Den kom i går også», sier Selma. «Klokka fire. Tre ganger. Så ble det stille.»\n\nUna tar opp ei lita lilla bok og en blyant. Øverst på siden skriver Una:",
    { f: lydbok("HVA ER DET?", [["🕓", "Den kommer klokka 4."], [(x, y) => [0, 1, 2, 3].map(i => R(x - 92 + i * 47, y - 13, 41, 26, BL, 13, 2.4)).join(""), "Fire lyder på rad."], [(x, y) => TX(x, y + 26, "?", { s: 80, f: "#d8432a" }), "Hvem lager den?"]]) },
    { f: F.lyd(stykke(1, { gj: 3 }), { t: "Hør lyden klokka fire" }), t: "Lyden er mørk og rolig: fire toner, og så like lang stillhet." }
  ],
  del: [
  { navn: "Lydjakt", ferd: ["mu1-lydjakt"], km: "KM13713", antall: 0,
    inn: [
      "«Vi må høre bedre etter», sier Una.\n\nMen det er så mange lyder på en gang! Måkene skriker. En hund bjeffer. Leo hopper på ett bein.\n\n«Hysj!» sier Mira. «Lukk øynene. Nå teller vi til ti inni oss.»",
      { f: lytter(), t: "Med lukkede øyne hører du mer." },
      "Etterpå sier alle hva de hørte. Leo hørte måka. Omar hørte en båt. Una hørte sykkelen til postbudet. Og Mira hørte magen til Leo.",
      { regel: "1. Vær helt stille.\n2. Lukk øynene.\n3. Tell sakte til ti.\n4. Si hva du hørte. Pek dit lyden kom fra.\n\nPrøv tre steder: på kjøkkenet, ute, og der det er helt stille.", navn: "Slik går du på lydjakt" },
      "### Hvor kommer lyden fra?\n\nNoen lyder kommer fra naturen. Noen kommer fra maskiner. Og noen lager vi selv.",
      { f: rader([["Fra naturen", "#eaf5e4", [(x, y, b, h) => G(x, y + 34, .92, maake()), "🌧️", "🐝", "🌊"]], ["Fra maskiner", "#eaf1fb", ["🚗", "🚂", "⏰", "🚁"]], ["Fra oss selv", "#fdeee4", [(x, y) => G(x, y + 6, 1.2, F.folk.hode(F.folk.FOLK.leo, { munn: "ler" })), "👏", "🤧", "👣"]]]) },
      { visste: "Selma hører godt under vann. Lyden går mer enn fire ganger så fort i vann som i luft." },
      "### Ting som later som\n\nPå kjøkkenet til Omar står det ei matboks med litt ris i. Omar vipper den sakte fram og tilbake. Sssjjjj.\n\n«Det regner!» sier Una og ser ut av vinduet. Men ute skinner sola.",
      { f: kort([["🍚", "ris i en boks\n= regn"], ["🥥", "to kokosskall\n= en hest"], ["📄", "krølle papir\n= et bål"], ["🥄", "skje mot glass\n= ei klokke"]], { h: 260, s: 30, f: ["#eaf1fb", "#fdf1da", "#fdeee4", "#eaf5e4"], alt: "Fire ting og lyden de kan late som" }) },
      { gjor: "Én gjemmer seg bak et teppe og lager en lyd. De andre gjetter hva det er.\n\nSlå, rist, krøll, blås og skrap. Prøv papir, nøkler, en boks og ei børste.", navn: "Gjett lyden" },
      { gjor: "**Dere trenger:** en eske uten lokk og fire gummistrikker.\n\n1. Tre strikkene rundt esken.\n2. Klimpre på én strikk om gangen.\n3. Se på strikken mens den lager lyd.\n\n**Se etter:** Strikken står ikke stille. Den svinger fort fram og tilbake.\n\n**Hvorfor?** Alt som lager lyd, svinger. Esken svinger med, og da blir lyden sterkere.\n\nTa vare på harpa. Dere trenger den flere ganger.", navn: "Lag ei strikkharpe", f: harpe(), bred: false },
      "### Ta vare på en lyd\n\nEn telefon kan ta opp lyd. Spør en voksen om å få låne en. Ta opp regnet, trappa eller latteren til noen. Men spør alltid først når du vil ta opp stemmen til en annen.\n\n«Jeg tar vare på lyder i hodet», sier Selma. «Om natta, når måkene sover, sier det **dunk, dunk, dunk** i bakeriet. Så lukter det boller helt ned til havbunnen.»",
      ...sang("plask_i_en_pytt", { f: plask(), foran: "Finn to ting som kan være regnet: noe med en **lys** klang til «pling» og noe **mørkt** til «plong». Et glass og en gryte passer fint.\n\n", gjor: "1. Tromm med fingertuppene på bordet. Nå regner det!\n2. Syng, og slå på glasset på «pling» og på gryta på «plong».\n3. La regnet bli svakere og svakere til slutt." }),
    ],
    oppg: [
      { grad: 1, sp: "Hvilke lyder kommer fra naturen? Sett ring rundt tre bilder.", svar: "Regnet, bølgene og bia.", f: kort([["🌧️", "regn"], ["🚗", "bil"], ["🌊", "bølger"], ["🚂", "tog"], ["🐝", "bie"], ["⏰", "vekkerklokke"]], { kol: 3, h: 190, s: 30 }) },
      { grad: 2, sp: "Hva kan tingen late som? Trekk strek fra tingen til lyden.", svar: "Kokosskallene: hesten. Risen i boksen: regnet. Papiret: bålet. Skjea mot glasset: klokka.", f: strekark([["🥥", "🐎"], ["🍚", "🌧️"], ["📄", "🔥"], ["🥄", "🔔"]], [2, 0, 3, 1]), bred: true },
      { grad: 3, sp: "Gå på lydjakt hjemme. Tegn tre lyder du hørte.", svar: "Alle svar er riktige når du har hørt lyden på ordentlig.", f: felt(["inne", "ute", "den svakeste"], { h: 320 }), bred: true },
      { grad: 4, sp: "Mira lukker øynene på kjøkkenet og hører: «Sssss. Klikk. Blubb, blubb, blubb. Klikk. Slurp.» Hva skjer?", svar: "Noen fyller vann, slår på kjelen, vannet koker, kjelen slår seg av, og noen drikker." },
      { grad: 5, sp: "Lag en lydgåte. Tegn tre ting du skal bruke, og lag lydene bak ryggen på noen. Gjettet de riktig?", svar: "For eksempel nøkler, ei bok som blir bladd i, og en ball som spretter.", f: felt(["1", "2", "3"], { h: 280, s: 38 }), bred: true }
    ] },
  ...BOKER["musikk-1"].kap1b()
  ],
  sam: ["Lukk øynene og vær stille. Da hører du mer.", "**Stemmen** kan hviske, snakke, synge og rope. Alle kan synge.", "En lyd kan være **sterk** som en løve eller **svak** som ei mus.", "En lyd kan være **lys** som en kylling eller **mørk** som en bjørn.", "En lyd kan være **lang** som møøø eller **kort** som pip."],
  samf: lydbok("LYDEN KLOKKA FIRE", [["🕓", "Hver dag. Tre ganger."], [lm("sterk"), "Sterkest på brygga."], [lm("mork"), "Mørk. Altså noe stort?"], [(x, y) => lydstrek([[0, 1], [1, 1], [2, 1], [0, 1]], x - 96, y + 26, 192, { t: 24, w: 20 }), "Opp, opp, og ned igjen."], [(x, y) => TX(x, y + 26, "?", { s: 80, f: "#d8432a" }), "Den er ikke ferdig!"]], { h: 104 }) }
];
});
}
