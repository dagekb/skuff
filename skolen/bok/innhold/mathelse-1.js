/* Mat og helse 1: «Skjea som ble igjen». Klasse 1B har kjøkkendag hver uke. Det blir alltid en porsjon til overs, og Una setter den i kjøleskapet med lappen «Til den som er sulten».
   Neste morgen er skåla tom og vasket, og det ligger ei liten treskje i den. Alle skjeene har det samme merket: en ring med én prikk utenfor.
   Gåten: ringen er et bord sett ovenfra, og prikken er en som sitter der alene (Mira finner det ut i 4B). Toppen på skjeene er ulik og viser at den som spikker dem, kjenner barna:
   1 flette (Una), 2 krøll (Leo), 3 briller (Mira), 4 hjul (Omar), 5 sel (Selma). Sporene ellers: lukt av tre og kaffe, nøkler som klirrer, spon, og bordet i kjelleren (5C).
   Det er vaktmesteren Gerd, og det får vi vite i 6A. Gerd er med på alle de store kapittelbildene (raker, reparerer takrenna, henger opp lys, bærer stigen, kjører trillebår), men teksten
   sier det ikke før i kapittel 6. Ikke røp det i ordlista, på baksiden, i navnene på kapitlene eller i fasiten før det.
   Boka er kokebok også: fjorten oppskrifter med bilde av hvert steg. Bakterier, måling, plantedeler, umami og brødskala kommer i bøkene for 2. og 3. trinn og læres ikke bort her.
   Tegnesakene ligger i V og brukes av mathelse-1b.js og videre gjennom BOKER["mathelse-1"].v(). De lages først når boka åpnes, for F.folk lastes etter denne filen. */
{
let lager;
const V = () => lager || (lager = lagTegnesaker());
function lagTegnesaker() {
const FF = F.folk, { S, P, C, E, R, G, lem, TX, EM, fig, klipp, FOLK, hode, person, selma, selhode, ark, tegn, scene, boble, sol, sky, tre, gran, hus, blokk, baat, bolge, maake, lin, rute } = FF;
/* ---------- Ferdige tegninger inne i en scene ----------  x, y er øverste venstre hjørne, b er bredden */
const boksen = svg => /viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/.exec(svg).slice(1).map(Number);
const N = (svg, x, y, b, { speil = false, snu = 0 } = {}) => {
  const [, , vb, vh] = boksen(svg), h = b * vh / vb, s = svg.replace(/^<svg [^>]*?(viewBox="[^"]*")[^>]*>/, `<svg $1 x="0" y="0" width="${rd(b)}" height="${rd(h)}" overflow="hidden">`);
  return `<g transform="translate(${rd(x)} ${rd(y)})${snu ? ` rotate(${snu} ${rd(b / 2)} ${rd(h / 2)})` : ""}${speil ? ` translate(${rd(b)} 0) scale(-1 1)` : ""}">${s}</g>`;
};
// Midt i (x, y), så stort at det får plass i en rute på b x h. q: ferdig figur, emoji eller funksjon (x, y, b, h)
const midt = (q, x, y, b, h = b) => { if (typeof q === "function") return q(x, y, b, h); if (/^<svg/.test(q)) { const [, , vb, vh] = boksen(q), k = Math.min(b / vb, h / vh); return N(q, x - vb * k / 2, y - vh * k / 2, vb * k); } return EM(x, y + Math.min(b, h) * .28, q, rd(Math.min(b, h) * .82)); };
// Mat, retter, redskap og dyr som står med bunnen i (x, y)
const staa = (svg, x, y, b, o = {}, luft = 0) => { const [, , vb, vh] = boksen(svg); return N(svg, x - b / 2, y - b * vh / vb * (1 - luft), b, o); };
const mat = (id, x, y, b = 80, o = {}) => staa(F.mat(id, { skygge: false }), x, y, b, o, .08), rett = (id, x, y, b = 120, o = {}) => staa(F.rett(id, { skygge: false }), x, y, b, o, .08), red = (id, x, y, b = 90, o = {}) => staa(F.redskap(id), x, y, b, o, .06), dyr = (id, x, y, b, o = {}) => staa(F.dyr(id, { tett: true, skygge: false }), x, y, b, o);
const strek = (d, f = S, w = 3, u = "") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${u}/>`;
const flate = (d, f, u = "") => `<path d="${d}" fill="${f}" ${u}/>`, felt0 = (x, y, b, h, f, u = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" fill="${f}" ${u}/>`;
const damp = (x, y, s = 1) => [-14, 0, 14].map((d, i) => strek(`M${x + d * s} ${y}q${8 * s} ${-9 * s} 0 ${-18 * s}t0 ${-18 * s}`, "#b9c6d6", 4 * s, `opacity="${i === 1 ? 1 : .75}"`)).join("");
/* ---------- Folkene ---------- */
const VO = { voksen: true }, U = { ...FOLK,
  gerd: { hud: "#eec3a2", haar: "#b4b8c4", fris: "kort", genser: "#3f74b8", bukse: "#3f74b8", sko: "#4a3527", ...VO },
  noor: { hud: "#c98f5c", haar: "#2a1c17", fris: "bob", genser: "#ef7f3a", bukse: "#3f5f8f", sko: "#f2f2f2" }, jonas: { hud: "#f3cfae", haar: "#d9a54a", fris: "kort", genser: "#d9573f", bukse: "#2f3b57", sko: "#4f9a5a" },
  ailo: { hud: "#f0c9a4", haar: "#4a3020", fris: "kort", genser: "#2f5fa8", bukse: "#3a3f55", sko: "#8a5c38" }, linh: { hud: "#f3d3b0", haar: "#1d1614", fris: "luggbob", genser: "#ff8fb3", bukse: "#4c4660", sko: "#fff" },
  samuel: { hud: "#6f4630", haar: "#1d1614", fris: "kort", genser: "#8fd0b8", bukse: "#3a3f55", sko: "#ffc93c" }, ida: { hud: "#f7d9c2", haar: "#e8c46a", fris: "hale", genser: "#4f8fcf", bukse: "#7a5a3c", sko: "#d8432a" }
};
// Kjeledressen til Gerd: lomme, seler og nøkkelknippe. Tegnes over kroppen
const nokler = (x, y, s = 1) => G(x, y, s, C(0, 0, 7, "none", 2.4) + P("M-3 6L-8 22H-3L0 8Z", "#e3b23c", 1.8) + P("M3 6L4 24H9L8 6Z", "#c9ced8", 1.8));
const dress = () => R(-13, -132, 26, 20, "#3a69a6", 3, 2) + strek("M-13 -132L-19 -152M13 -132L19 -152", S, 2) + C(-13, -132, 2.4, "#e3b23c", 1.4) + C(13, -132, 2.4, "#e3b23c", 1.4) + nokler(17, -92, .8);
const gerd = (o = {}) => person(U.gerd, { ...o, over: dress() + (o.over || "") });
const pp = (n, o) => n === "gerd" ? gerd(o) : person(typeof n === "string" ? U[n] : n, o);
const hodet = (n, o = {}) => (x, y, b, h) => G(x, y + 4, Math.min(b, h) / 78, hode(typeof n === "string" ? U[n] : n, o)), SELM = (o = {}) => (x, y, b, h) => G(x, y + 6, Math.min(b, h) / 84, selhode({ lue: null, ...o }));
const folk = (n, o = {}, y = 0) => (x, y0, b, h) => G(x, y0 + h * .46 + y, Math.min(b / 110, h / 172), pp(n, o));
/* Et barn (eller en voksen) bak en benk: overkroppen for seg og armene for seg, så hendene kan ligge foran maten. (0, 0) er midt på benkekanten. Ermene er brettet opp, og barnet har forkle */
const kokk = (n, x, y, s, { v = [-34, 4], h = [34, 4], forkle = "#c6e3f4", lange = false, flekk = "", ...o } = {}) => {
  const p = typeof n === "string" ? U[n] : n, V2 = p.voksen, sk = V2 ? -86 : p.stol ? -54 : -62, br = V2 ? 25 : 21, d = `M${-br + 3} ${sk}Q0 ${sk - 8} ${br - 3} ${sk}L${br + 2} 30H${-br - 2}Z`;
  const bak = (p.stol ? R(-29, sk + 2, 58, 80, p.stol, 9) : "") + P(d, p.genser) + (p.stripe ? klipp(`<path d="${d}"/>`, [0, 1, 2, 3, 4].map(i => `<rect x="-40" y="${sk + 9 + i * 15}" width="80" height="6" fill="${p.stripe}"/>`).join("")) + P(d) : "") + (forkle ? P(`M-11 ${sk + 14}H11L${br - 2} ${sk + 34}V30H${-br + 2}V${sk + 34}Z`, forkle, 2) + strek(`M-11 ${sk + 14}L-15 ${sk}M11 ${sk + 14}L15 ${sk}`, S, 2) : "") + G(0, sk - 30, 1, hode(p, o));
  const arm = ([hx, hy], side) => { const ax = side * (br - 3), ay = sk + 9, mx = (ax + hx) / 2 + side * 11, my = (ay + hy) / 2 + 8, qx = (ax + mx) / 2, qy = (ay + my) / 2, ex = (qx + (mx + hx) / 2) / 2, ey = (qy + (my + hy) / 2) / 2; return lem(`M${rd(ax)} ${ay}Q${rd(mx)} ${rd(my)} ${hx} ${hy}`, 9.5, p.hud) + C(hx, hy, 8.5, p.hud) + (flekk ? [[-3, -2], [3, 3], [2, -4]].map(([a, b]) => `<circle cx="${hx + a}" cy="${hy + b}" r="2" fill="${flekk}"/>`).join("") : "") + (lange ? lem(`M${rd(ax)} ${ay}Q${rd(mx)} ${rd(my)} ${rd(hx + (mx - hx) * .16)} ${rd(hy + (my - hy) * .16)}`, 13, p.genser) : lem(`M${rd(ax)} ${ay}Q${rd(qx)} ${rd(qy)} ${rd(ex)} ${rd(ey)}`, 12, p.genser)); };
  return [G(x, y, s, bak), G(x, y, s, (v ? arm(v, -1) : "") + (h ? arm(h, 1) : ""))];
};
/* ---------- Stegbildene i oppskriftene ----------  300 x 240: vegg, benk, barnet bak benken, tingene, hendene og det som er foran hendene */
const FL = { gul: ["#fff3d9", "#e0b56a"], blaa: ["#e3f1fa", "#86b4d2"], gronn: ["#e8f5e2", "#8fc28a"], rosa: ["#fdeae7", "#e0a097"], lilla: ["#eee9f8", "#ab9bd3"] };
const benken = (b, y, h) => felt0(0, y, b, h - y, "#e8b777") + felt0(0, y, b, 9, "#f4cf98") + strek(`M0 ${y}H${b}`, S, 2.6) + strek(`M${b * .1} ${y + 26}h${b * .22}M${b * .55} ${y + 44}h${b * .3}M${b * .2} ${y + 60}h${b * .16}`, "#cf9a5a", 2.4);
let snr = 0;
const steg = (n, o, ting = "", foran = "", { farge = "gul", benk = 160, s = 1.08, x = 150, alt = "Bilde av steget", bak = "" } = {}) => {
  const [f, k] = FL[farge], [kr, ar] = n ? kokk(n, x, benk, s, o) : ["", ""];
  return fig(300, 240, klipp('<rect x="2" y="2" width="296" height="236" rx="18"/>', felt0(0, 0, 300, 240, f) + bak + kr + benken(300, benk, 240) + ting + ar + foran) + `<rect x="2" y="2" width="296" height="236" rx="18" fill="none" stroke="${k}" stroke-width="4"/>`, alt, 300);
};
// Klokke med minuttene på. Feltet fylles etter tallet: 20 er en tredel av skiva, og en time er hele
const klokke = (t, x = 254, y = 46, r = 32) => { const n = parseFloat(t) || 15, q = r - 5, a = n * Math.PI / 30; return C(x, y, r, "#fff", 4) + (/t/.test(t) ? `<circle cx="${x}" cy="${y}" r="${q}" fill="#bcd3f3"/>` : flate(`M${x} ${y}V${y - q}A${q} ${q} 0 ${n > 30 ? 1 : 0} 1 ${rd(x + q * Math.sin(a))} ${rd(y - q * Math.cos(a))}Z`, "#bcd3f3")) + TX(x, y + 10, t, { s: 27 }); };
const pil = (d, f = "#d8432a", id = "mh1p" + (++snr)) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.4" markerHeight="4.4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="${f}"/></marker></defs><path d="${d}" fill="none" stroke="${f}" stroke-width="5" stroke-linecap="round" marker-end="url(#${id})"/>`;
/* ---------- Skåla og skjeene ---------- */
const BLAA = "#3f86c9";
// Skåla: bunnen i (0, 0), 120 bred. lokk, lapp, inni (svg over kanten)
const skaal = ({ lokk = false, lapp = false, inni = "" } = {}) => P("M-22 0H22L18 -8H-18Z", "#2f6fae") + (inni ? E(0, -62, 58, 13, "#e9f3fb") + inni : lokk ? "" : E(0, -62, 58, 13, "#dcebf7")) + P("M-59 -62C-56 -24 -34 -6 0 -6C34 -6 56 -24 59 -62C46 -46 -46 -46 -59 -62Z", BLAA) + strek("M-44 -44C-38 -30 -30 -22 -20 -18", "#9cc6ea", 5) + (lokk ? P("M-62 -58C-60 -84 60 -84 62 -58C40 -46 -40 -46 -62 -58Z", "#5fa3dd") + R(-12, -90, 24, 13, "#2f6fae", 6) + strek("M-42 -66C-30 -74 -14 -76 0 -76", "#bcdcf5", 4) : "") + (lapp ? `<g transform="translate(0 -38) rotate(-4)">` + R(-50, -17, 100, 38, "#fff9d8", 3, 2.2) + TX(0, -1, "Til den som", { s: 15, v: 600 }) + TX(0, 15, "er sulten", { s: 15, v: 600 }) + "</g>" : "");
// Merket: en ring med prikker utenfor. n prikker
const merke = (x, y, r, { n = 1, f = "#5b3417", w = 3 } = {}) => C(x, y, r, "none", 0, `stroke="${f}" stroke-width="${w}"`) + [...Array(n)].map((_, i) => { const a = Math.PI / 2 + i * 2 * Math.PI / n, q = r + w * 2.4 + r * .1; return `<circle cx="${rd(x + q * Math.cos(a))}" cy="${rd(y + q * Math.sin(a))}" r="${rd(w * 1.25)}" fill="${f}"/>`; }).join("");
const TRE = "#d9a466", TREM = "#8a5a2c";
const TOPP = {
  flette: () => [0, 1, 2].map(i => P(`M0 ${-6 - i * 13}C-17 ${-12 - i * 13} -14 ${-24 - i * 13} 0 ${-21 - i * 13}C14 ${-24 - i * 13} 17 ${-12 - i * 13} 0 ${-6 - i * 13}Z`, TRE) + strek(`M0 ${-8 - i * 13}Q-6 ${-14 - i * 13} -2 ${-19 - i * 13}`, TREM, 1.8)).join("") + P("M-7 -46Q0 -62 7 -46Z", TRE),
  kroll: () => strek("M0 -2C-2 -14 -20 -16 -20 -32C-20 -50 6 -56 14 -40C20 -26 2 -18 -5 -28C-9 -36 0 -41 4 -36", S, 14) + strek("M0 -2C-2 -14 -20 -16 -20 -32C-20 -50 6 -56 14 -40C20 -26 2 -18 -5 -28C-9 -36 0 -41 4 -36", TRE, 8.6),
  briller: () => P("M-5 0V-22H5V0Z", TRE) + C(-16, -32, 15, TRE) + C(16, -32, 15, TRE) + C(-16, -32, 8, "#fff6e5", 2.2) + C(16, -32, 8, "#fff6e5", 2.2),
  hjul: () => C(0, -28, 27, TRE) + C(0, -28, 17.5, "#fff6e5", 2.2) + strek("M0 -45V-11M-17 -28H17M-12 -40L12 -16M12 -40L-12 -16", S, 7) + strek("M0 -45V-11M-17 -28H17M-12 -40L12 -16M12 -40L-12 -16", TRE, 3.4) + C(0, -28, 5.5, TRE, 2.2),
  sel: () => C(0, -28, 25, TRE) + C(-9, -32, 3, S, 0) + C(9, -32, 3, S, 0) + P("M-4 -25H4L0 -20Z", S, 0) + strek("M0 -20V-16M0 -16Q-5 -11 -9 -15M0 -16Q5 -11 9 -15", S, 2) + strek("M-10 -22L-21 -25M-10 -19L-21 -17M10 -22L21 -25M10 -19L21 -17", TREM, 1.8),
  tom: () => `<circle cx="0" cy="-28" r="26" fill="#fffaf0" stroke="${S}" stroke-width="2.6" stroke-dasharray="6 6"/>`
};
// Skjea: toppen av skaftet i (0, 0), bladet nederst. 200 høy. n: antall prikker rundt ringen
const skje = (topp, { n = 1, s = 1, x = 0, y = 0, snu = 0, hull = false } = {}) => `<g transform="translate(${rd(x)} ${rd(y)})${snu ? ` rotate(${snu})` : ""} scale(${s})">` + P("M-5 -4L-6.500 88H6.500L5 -4Z", TRE) + E(0, 118, 26, 34, TRE) + E(0, 119, 19, 27, "#c98f4f", 1.6) + merke(0, 115, 9, { n, w: 2.6 }) + (TOPP[topp] || TOPP.tom)() + (hull ? C(0, 12, 2.4, S, 0) : "") + "</g>";
const REKKE = ["flette", "kroll", "briller", "hjul", "sel"];
// Knaggrekka med skjeene som henger der til nå
const rekka = (x, y, n, { s = .42, d = 62, knagger = 6 } = {}) => R(x, y - 6, d * knagger, 14, "#b9793f", 5, 2.4) + [...Array(knagger)].map((_, i) => { const k = x + d * (i + .5); return strek(`M${k} ${y + 6}v7q0 6 -6 6`, S, 4) + (i < n ? skje(REKKE[i], { s, x: k, y: y + 34 * s + 18 }) : ""); }).join("");
const skjerekke = n => fig(1000, 330, `<rect width="1000" height="330" rx="22" fill="#fdf1da"/>` + R(40, 34, 920, 28, "#b9793f", 10, 3) + [...Array(6)].map((_, i) => { const k = 118 + i * 153; return strek(`M${k} 62v12q0 10 -10 10`, S, 7) + (i < n ? skje(REKKE[i], { x: k, y: 138, s: 1.08 }) : ""); }).join(""), "Knaggrekke med " + n + (n === 1 ? " treskje" : " treskjeer"), 640);
/* ---------- Skolekjøkkenet ----------  1000 x 620. nr: antall skjeer på knaggrekka. tid: året utenfor vinduet. ute: svg i vinduet (320 x 196, bakken på 150) */
const AAR = { host: ["#bfe0f2", "#a9c46a", "#e08a2c"], sein: ["#c9d3dd", "#b39a62", "#b5752c"], jul: ["#33416f", "#e6edf8", ""], vinter: ["#cfe2f4", "#f4f8fd", ""], var: ["#bfe6fa", "#9fd07a", "#8fcf6a"], sommer: ["#a9dcf5", "#8cc860", "#4fa65a"] };
const trekrone = (x, y, s, f) => G(x, y, s, f ? tre(f) : P("M-9 0C-6 -30 -7 -50 -3 -78M9 0C6 -30 7 -50 3 -78", "none", 3) + strek("M0 -4V-90M0 -60L-26 -100M0 -72L26 -112M-14 -80L-32 -78M14 -94L34 -92M0 -90L-8 -124", "#8a6a4c", 9));
const snofnugg = (b, h, n = 26) => [...Array(n)].map((_, i) => `<circle cx="${(i * 137) % b}" cy="${(i * 83 + i * i * 5) % h}" r="${2.2 + i % 3}" fill="#fff"/>`).join("");
const vindu = (x, y, tid, ute = "", b = 320, h = 196) => { const [him, mark, krone] = AAR[tid]; return R(x - 10, y - 10, b + 20, h + 20, "#fff", 6, 3) + klipp(`<rect x="${x}" y="${y}" width="${b}" height="${h}"/>`, `<g transform="translate(${x} ${y})">` + felt0(0, 0, b, h, him) + (tid === "jul" ? snofnugg(b, 150, 18) : G(52, 40, .8, sky())) + flate(`M0 150Q${b * .3} 134 ${b * .6} 148T${b} 142V${h}H0Z`, mark) + strek(`M0 150Q${b * .3} 134 ${b * .6} 148T${b} 142`, S, 2) + trekrone(b - 44, 172, .95, krone) + ute + (tid === "vinter" ? snofnugg(b, h, 20) : "") + "</g>") + R(x, y, b, h, "none", 2, 3) + strek(`M${x + b / 2} ${y}V${y + h}`, S, 9) + strek(`M${x + b / 2} ${y}V${y + h}`, "#fff", 4.4) + R(x - 20, y + h + 8, b + 40, 13, "#fff", 4, 3); };
const kjokken = ({ nr = 0, tid = "host", ute = "", folka = "", bord = "", foran = "", hylle = "", alt = "Skolekjøkkenet til klasse 1B" } = {}) => scene(1000, 620,
  felt0(0, 0, 1000, 620, tid === "jul" ? "#f6dfb4" : "#fdeecb") + felt0(0, 268, 1000, 170, "#dbeee4") + strek([...Array(17)].map((_, i) => `M${30 + i * 60} 268V430`).join("") + "M0 268H1000M0 322H1000M0 376H1000", "#f2faf5", 3)
  + staa(F.redskap("kjoleskap"), 96, 436, 330) + vindu(330, 34, tid, ute) + rekka(686, 48, nr, { s: .5, d: 48 })
  + (hylle || R(690, 190, 270, 12, "#b9793f", 4, 2.6) + mat("honning", 724, 192, 52) + mat("salt", 776, 192, 50) + mat("havregryn", 846, 192, 66) + mat("kanel", 920, 192, 56))
  + staa(F.redskap("komfyr"), 896, 452, 196) + folka + felt0(0, 430, 1000, 190, "#d9a05f") + felt0(0, 430, 1000, 16, "#f0c58a") + strek("M0 430H1000", S, 3) + strek("M60 486h180M420 520h240M740 480h150M180 566h200M600 588h220", "#c08643", 3) + bord + foran, alt);
/* ---------- Oppgaveark ----------  1000 brede. Et bilde er en ferdig figur, en emoji eller en funksjon (x, y, b, h) */
const ramme = (x, y, b, h, f = "#fff", w = 2.4) => R(x, y, b, h, f, 16, w);
const linjer2 = (x, y, t, s, lh = s * 1.16, o = {}) => String(t).split("\n").map((q, i, a) => TX(x, y + (i - (a.length - 1) / 2) * lh, q, { s, ...o })).join("");
// Kort i rader. l: [bilde, navn]. rute: tom rute til et tall eller et kryss
const kort = (l, { kol = Math.min(l.length, 4), h = 230, rute: ru = false, f = "#fff", s = 34, alt = "Bilder i ruter" } = {}) => { const b = 1000 / kol, r = Math.ceil(l.length / kol); return ark(1000, r * h, l.map((q, i) => { const [p, t] = Array.isArray(q) ? q : [q], x = (i % kol) * b, y = Math.floor(i / kol) * h, n = t ? String(t).split("\n").length : 0, nn = n * s * 1.16 + (n ? 14 : 0), rr = ru ? 60 : 0; return ramme(x + 6, y + 6, b - 12, h - 12, Array.isArray(f) ? f[i % f.length] : f) + midt(p, x + b / 2, y + 14 + (h - 28 - nn - rr) / 2, b - 40, h - 34 - nn - rr) + (n ? linjer2(x + b / 2, y + h - 22 - rr - (n - 1) * s * .58, t, s) : "") + (ru ? rute(x + b / 2 - 25, y + h - 68, 50) : ""); }).join(""), alt); };
// Strek fra det øverste til det nederste. rekke: rekkefølgen nederst. t@ foran = tekst
const strekark = (l, rekke, { h = 400, s = 32, b0 = 180, h0 = 130 } = {}) => { const n = l.length, b = 1000 / n, B = 1000 / rekke.length, ett = (q, x, y, bb) => typeof q === "string" && /^t@/.test(q) ? linjer2(x, y + 12, q.slice(2), s) : midt(q, x, y, Math.min(b0, bb - 16), h0); return ark(1000, h, l.map((q, i) => ett(q[0], b * (i + .5), 72, b) + C(b * (i + .5), 158, 8, S, 0)).join("") + rekke.map((k, i) => C(B * (i + .5), h - 158, 8, S, 0) + ett(typeof k === "number" ? l[k][1] : k, B * (i + .5), h - 72, B)).join(""), "Bilder øverst og nederst. Det går en strek mellom dem som hører sammen."); };
// Ting øverst og kasser nederst: strek til riktig kasse
const kasser = (l, kas, { h = 390, s = 34, kol = l.length } = {}) => { const r = Math.ceil(l.length / kol), b = 1000 / kol, B = 1000 / kas.length, y0 = r * 140; return ark(1000, y0 + h - 140, l.map((q, i) => midt(q, b * (i % kol + .5), 66 + Math.floor(i / kol) * 140, Math.min(150, b - 20), 116)).join("") + kas.map(([t, p, f = "#fff6e5"], i) => { const x = B * i + 14, y = y0 + 90; return P(`M${x} ${y}H${x + B - 28}L${x + B - 48} ${y + 146}H${x + 20}Z`, f, 3) + (p ? midt(p, x + 78, y + 72, 96, 96) + linjer2(x + 136 + (B - 184) / 2, y + 84, t, s) : linjer2(B * (i + .5), y + 84, t, s)); }).join(""), "Ting øverst og kasser nederst"); };
// Ja eller nei: bilde, setning (høyst to linjer) og to ruter
const jn = (l, { h = 112, s = 36, ja = "ja", nei = "nei" } = {}) => { const lang = Math.max(ja.length, nei.length) > 3; return ark(1000, l.length * h, l.map(([p, t], i) => { const y = i * h; return (i ? strek(`M20 ${y}H980`, "#d9dce8", 2) : "") + (p ? midt(p, 76, y + h / 2, 124, h - 16) : "") + linjer2(p ? 154 : 24, y + h / 2 + 12, t, s, 41, { a: "start", v: 600 }) + [[ja, lang ? 668 : 772], [nei, lang ? 836 : 888]].map(([o, x]) => R(x, y + h / 2 - 18, 36, 36, "#fff", 6, 2.6) + TX(x + 46, y + h / 2 + 12, o, { s: 32, a: "start" })).join(""); }).join(""), "Setninger med to ruter å velge mellom"); };
// Tomme rammer å tegne i, med en liten tekst (og et bilde) i hjørnet
const felt = (l, { kol = l.length, h = 340, s = 30 } = {}) => { const b = 1000 / kol; return ark(1000, Math.ceil(l.length / kol) * h, l.map((q, i) => { const [t, p] = Array.isArray(q) ? q : [q], x = (i % kol) * b, y = Math.floor(i / kol) * h; return ramme(x + 5, y + 5, b - 10, h - 10) + (p ? midt(p, x + 52, y + 50, 74, 74) : "") + linjer2(x + (p ? 98 : 24), y + 54, t, s, s * 1.2, { a: "start", f: "#5b6078" }); }).join(""), "Tomme rammer å tegne i"); };
const m = (id, o = {}) => F.mat(id, { skygge: false, ...o }), rt = (id, o = {}) => F.rett(id, { skygge: false, ...o }), k = id => F.redskap(id), bilde = (id, u, o = {}) => F.bilde(id, { utsnitt: u, anim: false, ...o });
/* ---------- Oppskriftskortet ----------  bildeoppskrift for dem som ikke kan lese ennå: bilde av hver ting og hvert steg. Bruker klassene til F.oppskrift.
   ting: [mengde, enhet, navn, bilde]. utstyr: [navn, bilde]. steg: [tekst, bilde] */
const bilderute = (svg, t, hoy) => `<div style="flex:1 1 4.4em;max-width:7.6em;text-align:center;line-height:1.25"><div style="height:${hoy}em;display:flex;align-items:flex-end;justify-content:center">${svg.replace(/^<svg /, '<svg height="100%" width="100%" preserveAspectRatio="xMidYMax meet" ').replace(/max-width:\d+px/, "max-width:100%;max-height:100%")}</div><span style="font-size:.92em">${t}</span></div>`;
const oppskrift = ({ tittel, til = 4, enhet = "porsjoner", tid, voksen = "", bilde: bi, ting, utstyr = [], steg: l, tips = "" }) => {
  const to = l.length === 4 || l.length === 2, bb = to ? 164 : l.length > 5 ? 146 : 158, rad = (l2, hoy) => `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:.35em .4em;margin-bottom:.45em">${l2.map(x => bilderute(x[1], x[0], hoy)).join("")}</div>`;
  return `<div class="fopp" style="overflow:clip;container-type:normal;-webkit-box-decoration-break:clone;box-decoration-break:clone;font-size:${l.length > 4 ? ".84em" : ".88em"}"><div class="fopp-t" style="padding:8px 18px"><div class="fopp-b" style="max-width:120px">${bi}</div><div><b class="fopp-h">${T(tittel)}</b><div class="fopp-f"><span><small>til</small> <b>${F.mengde(til)}</b> ${enhet}</span><span><small>tid</small> <b>${tid}</b></span></div>${voksen ? `<p class="fopp-v">Sammen med en voksen${voksen === true ? "" : " " + voksen}</p>` : ""}</div></div><div class="fopp-i" style="padding:10px 18px 4px"><b class="fopp-o" style="margin-bottom:0">Vask hendene, og finn fram</b>${rad(ting.map(([a, e, n, b]) => [(a !== "" ? `<b>${typeof a === "number" ? F.mengde(a) : a}${e ? " " + e : ""}</b> ` : "") + n, b]), 2.6)}${utstyr.length ? rad(utstyr, 2.1) : ""}</div><div class="fopp-g" style="padding:12px 18px 10px;border-top:2px dashed color-mix(in srgb,var(--f) 45%,var(--kort))"><div style="display:grid;grid-template-columns:${to ? "repeat(2,minmax(0,1fr))" : "repeat(auto-fit,minmax(min(45%,160px),1fr))"};gap:.6em 1.1em">${l.map(([t, b], i) => `<div style="break-inside:avoid"><div style="max-width:${bb}px;margin:0 auto .25em">${b}</div><div class="fopp-l"><em>${i + 1}</em><span style="flex:1;min-width:0;padding-top:.15em;line-height:1.3">${T(t)}</span></div></div>`).join("")}</div></div>${tips ? `<p class="fopp-tips" style="padding:8px 18px"><b>Kan byttes:</b> ${T(tips)}</p>` : ""}</div>`;
};
// Ting som ikke finnes i tegn/mat.js: et beger smøreost og ei flaske sirup
const smoreost = () => fig(90, 70, P("M12 26L20 62Q45 70 70 62L78 26Z", "#cfe6f7", 3) + P("M17 44Q45 52 73 44L71 54Q45 62 19 54Z", "#8fc0e2", 0) + E(45, 26, 34, 10, "#eef6fc", 3) + E(45, 25, 27, 7, "#fffdf3", 2) + P("M30 24Q32 12 44 10Q58 8 56 18Q62 22 54 27Q42 30 30 24Z", "#fffdf3", 2.4) + strek("M38 20Q44 14 51 17", "#e2dcc4", 2.4), "Tegning av en matvare", 90);
const sirup = () => fig(60, 90, P("M22 18V28C12 34 10 40 10 48V78Q10 86 18 86H42Q50 86 50 78V48C50 40 48 34 38 28V18Z", "#8a4a1c", 3) + strek("M17 48V74", "#c98545", 4) + R(18, 6, 24, 13, "#f2c230", 3, 3) + R(16, 50, 32, 24, "#fff6df", 3, 2) + P("M32 54Q40 64 32 68Q24 64 32 54Z", "#8a4a1c", 0), "Tegning av en matvare", 60);
return { oppskrift, smoreost, sirup, ramme, linjer2, kort, strekark, kasser, jn, felt, m, rt, k, bilde, AAR, trekrone, snofnugg, vindu, kjokken, S, P, C, E, R, G, lem, TX, EM, fig, klipp, FOLK, hode, person, selma, selhode, ark, tegn, scene, boble, sol, sky, tre, gran, hus, blokk, baat, bolge, maake, lin, rute,
  boksen, N, midt, staa, mat, rett, red, dyr, strek, flate, felt0, damp, U, gerd, pp, hodet, SELM, folk, kokk, FL, benken, steg, klokke, pil, nokler, skaal, merke, TOPP, skje, REKKE, rekka, skjerekke, BLAA };
}
/* ---------- Forsiden ----------  den blå skåla med skjea, barna rundt bordet og mat som flyr */
const forsida = () => { const { C, G, P, fig, klipp, felt0, strek, kokk, skaal, skje, mat, selma, sky, rekka, trekrone } = V();
  const l = [["mira", 178, { v: [-22, 6], h: [30, -34], munn: "ler" }], ["leo", 366, { v: [-26, 8], h: [28, 6], munn: "tunge" }], ["una", 634, { v: [-28, 6], h: [26, 8], munn: "ler" }], ["omar", 826, { v: [-32, -30], h: [24, 6], munn: "smil" }]].map(([n, x, o], i) => kokk(n, x, 470, 1.75, o));
  return fig(1000, 860, klipp('<rect width="1000" height="860" rx="26"/>', felt0(0, 0, 1000, 860, "#fbe3b0") + `<circle cx="500" cy="430" r="400" fill="#fff3d2"/>`
    + [["gulrot", 90, 190, 140, -20], ["eple", 250, 130, 116, 10], ["brokkoli", 420, 116, 120, -6], ["blabaer", 586, 120, 112, 8], ["paprika", 752, 134, 112, 12], ["egg", 912, 196, 116, -8], ["jordbaer", 50, 330, 92, 14], ["tomat", 952, 334, 96, -10]].map(([m, x, y, b, r]) => mat(m, x, y, b, { snu: r })).join("")
    + l.map(q => q[0]).join("") + felt0(0, 470, 1000, 400, "#d9a05f") + felt0(0, 470, 1000, 22, "#f2c98f") + strek("M0 470H1000", "#1d1a2f", 4) + strek("M60 550h180M740 540h200M90 800h200M640 830h180", "#c08643", 5) + l.map(q => q[1]).join("")
    + `<g transform="translate(478 806) scale(2.55)">` + `<g transform="rotate(24 26 -70)">${skje("flette", { x: 34, y: -170, s: .72 })}</g>` + skaal({ lapp: true }) + "</g>" + G(868, 838, 1.42, selma({ lue: null, munn: "nam", se: -2, v: [-66, -96], h: [48, -40] })) + mat("knekkebrod", 140, 770, 160, { snu: -6 })), "Fire barn og en sel rundt et bord med en blå skål. På skåla står det: Til den som er sulten.");
};
/* ---------- Boka ---------- */
bok("mathelse-1", {
  navn: "Mat og helse 1", under: "Skjea som ble igjen", fag: ["mathelse"], trinn: 1, sett: ["mathelse-4"], tegn: ["folk", "mat", "kjokken", "matvei", "dyr"], v: V,
  forside: forsida,
  om: "Klasse 1B lager mat, og det blir en porsjon til overs. Una setter den i kjøleskapet med en lapp: «Til den som er sulten.» Neste morgen er skåla tom og vasket. Oppi ligger det ei liten treskje med et rart merke. Hvem har lagt den der?\n\nBli med Leo, Mira, Omar, Una og selen Selma gjennom et helt år på skolekjøkkenet. Dere lærer å gjøre klar hendene, bruke redskapene, smake, dekke bord, sortere avfall og finne ut hvor maten kommer fra.\n\nBoka er også en kokebok. Den har fjorten oppskrifter med bilde av hvert steg, forsøk med kanel og nese, og god plass til å tegne.",
  bruk: "Boka er laget for å leses og kokes sammen. En voksen leser høyt, og barnet ser, svarer, tegner, smaker og rører. Fem minutter er ofte nok.\n\n- **Oppskriftene** har bilde av hvert steg. Står det «sammen med en voksen», skal en voksen være med hele tiden.\n- **Allergi er alvor.** Spør alltid om noen ikke tåler noe. Nederst på oppskriftene står det hva dere kan bytte.\n- **Små søsken:** Del druer og små tomater på langs. Barn under tre år skal ikke ha hele nøtter, og barn under ett år skal ikke ha honning.\n- **Alle hjem og alle matpakker er ulike.** Snakk om hva dere liker, og ikke om hvem som spiser riktig.\n- **Oppgavene** har fem nivåer. Hopp gjerne over noen, og ta dem senere. Står det «Tall» under et bilde, skriver barnet tallet som står ved det riktige på bildet.",
  ord: {
    råvare: "Mat slik den er før vi lager noe av den, som en gulrot eller et egg.",
    redskap: "Ting vi bruker når vi lager mat, som visp, sleiv og rivjern.",
    såpe: "Får skitten til å slippe, så vannet kan skylle den bort.",
    oppskrift: "Forteller hva du trenger, og hva du skal gjøre, steg for steg.",
    allergi: "Når kroppen ikke tåler en bestemt mat. Da kan man bli syk av selv en liten bit.",
    matgruppe: "Mat som ligner på hverandre og hører sammen, som grønnsaker eller fisk.",
    porsjon: "Så mye mat som passer til én person.",
    sans: "Syn, hørsel, lukt, smak og følelse er de fem sansene.",
    bittert: "En smak som er litt skarp og lite søt. Du kan kjenne den i grapefrukt og ruccola.",
    lokal: "Mat som kommer fra et sted i nærheten.",
    meieri: "Stedet der melk blir til ost, yoghurt og smør.",
    mølle: "Stedet der korn blir malt til mel.",
    matavfall: "Skall, skrell og rester som ikke kan spises. Det kan bli til biogass og gjødsel.",
    bidos: "Samisk festmat: suppe med reinkjøtt, potet og gulrot.",
    gáhkku: "Rundt, flatt samisk brød som kan stekes på bål eller i panne. Ordet er nordsamisk."
  }
}, () => {
const T1 = V(), { oppskrift, S, P, C, E, R, G, lem, TX, EM, fig, klipp, person, selma, selhode, ark, tegn, scene, boble, midt, N, mat, rett, red, dyr, strek, flate, felt0, damp, U, gerd, pp, hodet, SELM, folk, kokk, steg, klokke, pil, skaal, skje, skjerekke, merke, kjokken, vindu, benken, kort, strekark, kasser, jn, felt, linjer2, m, rt, k, bilde, FL, smoreost } = T1;
/* ---------- Bilder til kapittel 1 ---------- */
const kap1 = () => { const l = [["mira", 230, { v: [-30, 14], h: [30, 10], oye: "ned" }], ["leo", 410, { v: [-34, 16], h: [24, -6], munn: "tunge" }], ["una", 600, { v: [-26, 12], h: [36, 8], munn: "ler" }], ["omar", 780, { v: [-30, 12], h: [34, 8] }]].map(([n, x, o]) => kokk(n, x, 430, 1.32, o));
  return kjokken({ nr: 0, tid: "host", ute: G(110, 182, .78, gerd({ v: [-26, -84], h: [34, -70], over: strek("M-52 -8L46 -92", "#8a5c38", 5) + strek("M-52 -8l-16 6M-52 -8l-10 12M-52 -8l-2 14", "#d8432a", 4) })) + [[20, 180], [44, 186], [70, 176], [180, 186], [210, 178], [232, 188]].map(([x, y]) => P(`M${x} ${y}q8 -10 16 0q-8 8 -16 0Z`, "#e08a2c", 1.6)).join(""),
    folka: l.map(q => q[0]).join(""), bord: red("rivjern", 372, 520, 120) + mat("gulrot", 250, 520, 110) + mat("eple", 160, 560, 90) + red("bakebolle", 600, 540, 180) + red("sitronpresse", 790, 520, 110) + mat("appelsin", 850, 570, 96) + l.map(q => q[1]).join(""), foran: G(938, 612, .9, selma({ lue: null, munn: "nam" })), alt: "Fire barn og en sel lager mat på skolekjøkkenet. Utenfor vinduet er det høst, og en voksen i blå kjeledress raker løv." }); };
const mark = (x, y, f = "#e2808a") => strek(`M${x} ${y}q6 -9 12 0t12 0t12 0`, S, 10) + strek(`M${x} ${y}q6 -9 12 0t12 0t12 0`, f, 5.6);
const leograver = () => scene(1000, 400, felt0(0, 0, 1000, 400, "#cdeaf7") + felt0(0, 250, 1000, 150, "#8fc47a") + strek("M0 250H1000", S, 2.6) + G(120, 70, .9, T1.sky()) + G(880, 252, 1.05, T1.trekrone(0, 0, 1, "#e0a23c")) + E(420, 356, 130, 26, "#8a5c38") + E(420, 350, 96, 16, "#6d4527", 0) + mark(380, 342) + mark(440, 356) + mark(330, 366)
  + G(330, 372, 1.35, person("leo", { munn: "ler", v: [-40, -98], h: [44, -92], over: [[-40, -98], [44, -92]].map(([x, y]) => C(x, y, 9, "#7a5030") + `<circle cx="${x - 3}" cy="${y - 2}" r="2.400" fill="#4b2f1c"/><circle cx="${x + 4}" cy="${y + 3}" r="2" fill="#4b2f1c"/>`).join("") + G(44, -106, .7, mark(-18, 0)) }))
  + G(650, 374, 1.35, person("mira", { munn: "rolig", oye: "stor", v: [-46, -74], h: [30, -56] })) + boble(690, 50, 270, 84, "Vask, Leo!", { til: [-20, 34], s: 34 }) + boble(80, 60, 210, 84, "Rene!", { til: [40, 34], s: 34 }), "Leo har jord på hendene. Mira ser på.");
const kanel = () => { const haand = (f, prikk, skum) => (x, y, b, h) => G(x, y + 4, h / 128, P("M-24 60V20C-34 8 -44 -2 -40 -12C-34 -18 -26 -8 -20 -2V-46C-20 -56 -7 -56 -7 -46V-54C-7 -64 7 -64 7 -54V-48C7 -58 20 -58 20 -48V-36C20 -45 33 -45 33 -36V16C33 34 26 44 24 60Z", f) + strek("M-7 -46V-12M7 -48V-12M20 -40V-10", S, 2) + [...Array(prikk)].map((_, i) => `<circle cx="${-16 + (i * 17) % 42}" cy="${-44 + (i * 29) % 92}" r="${2.2 + i % 3}" fill="#9a5a22"/>`).join("") + (skum ? [[-22, 24, 9], [-10, 34, 11], [6, 28, 12], [22, 34, 9], [28, 8, 7], [-18, 2, 6]].map(q => C(...q, "#fff", 2)).join("") : "")); return kort([[haand("#f0c9a4", 30), "olje og kanel"], [haand("#f0c9a4", 17), "bare vann"], [haand("#f0c9a4", 2, true), "vann og såpe"]], { h: 260, f: "#eef7fc", s: 32, alt: "Tre hender: med kanel, skylt i vann og vasket med såpe" }); };
const FEM = [["hår", "#ffd98a"], ["ermer", "#bfe3f5"], ["ringer", "#dccff7"], ["forkle", "#ffc9b8"], ["hender", "#cdeabf"]];
// Hånda med sjekklista. tom: bare tomme ruter
const femhand = (tom = false) => { const X = [[176, 306], [306, 122], [492, 62], [686, 112], [846, 226]]; return ark(1000, 560, P("M330 560C326 500 300 470 250 420C214 384 176 344 190 318C212 292 262 330 306 372L318 180C322 134 384 136 386 182L396 320L446 140C454 96 524 92 528 142L524 320L612 176C628 136 690 150 680 196L640 350L752 262C782 236 828 268 800 306L688 432C664 470 668 520 672 560Z", "#fdf1da", 4) + X.map(([x, y], i) => R(x - 88, y - 40, 176, 72, tom ? "#fff" : FEM[i][1], 18, 3) + (tom ? "" : TX(x, y + 8, FEM[i][0], { s: 38 })) + C(x - 88, y - 40, 20, "#fff", 2.6) + TX(x - 88, y - 30, i + 1, { s: 26 })).join(""), "En hånd med én ting på hver finger", tom ? 0 : 560); };
const selmaklar = () => scene(1000, 380, felt0(0, 0, 1000, 380, "#fdeecb") + felt0(0, 300, 1000, 80, "#d9a05f") + strek("M0 300H1000", S, 2.6) + G(250, 356, 1.55, selma({ lue: null, munn: "ler", v: [-60, -110], h: [54, -112], over: P("M-16 -88H16L30 -56V-14H-30V-56Z", "#c6e3f4", 2.4) + strek("M-16 -88L-20 -100M16 -88L20 -100M-30 -52L-46 -58M30 -52L48 -60", S, 2.4) })) + boble(380, 40, 250, 84, "Ferdig!", { til: [-60, 30], s: 36 }) + G(720, 356, 1.3, person("una", { munn: "ler", v: [-22, -96], h: [30, -118], over: "" })) + G(880, 356, 1.3, person("omar", { munn: "smil", v: [-30, -62], h: [36, -70] })), "Selma har på seg et forkle som er altfor lite. Una og Omar ler.");
const fjes = (x, y, s = 1, l = 9) => G(x, y, s, R(-46, -58, 92, 116, "#d9a566", 8, 3) + (l > 0 ? P("M-40 -48Q0 -58 40 -48V46Q0 56 -40 46Z", "#fff6e0", 2) : [...Array(20)].map((_, i) => `<circle cx="${-34 + (i % 4) * 23}" cy="${-44 + Math.floor(i / 4) * 22}" r="2.600" fill="#a8743c"/>`).join("")) + (l > 1 ? C(-17, -14, 11, "#a9d77a") + C(17, -14, 11, "#a9d77a") + C(-17, -14, 5, "#3f4a9c", 1.6) + C(17, -14, 5, "#3f4a9c", 1.6) + C(0, 8, 7, "#f0803a", 2) + strek("M-22 24Q0 46 22 24", S, 9) + strek("M-22 24Q0 46 22 24", "#e0432f", 5.4) : "") + (l > 2 ? [-32, -20, -8, 4, 16, 28].map((q, i) => strek(`M${q} -40q${i % 2 ? 6 : -5} -14 2 -30`, S, 7) + strek(`M${q} -40q${i % 2 ? 6 : -5} -14 2 -30`, "#f0803a", 4)).join("") : ""));
const skiver = (l, x, y) => l.map(([f, i], j) => C(x + j * 20, y - (j % 2) * 9, 12, f, 2.2) + C(x + j * 20, y - (j % 2) * 9, 5, i, 0)).join("");
const FJES = [
  steg("laerer", { oye: "ned", v: [-30, 24], h: [22, 14] }, red("skjaerefjol", 150, 236, 170) + mat("agurk", 112, 206, 72) + skiver([["#a9d77a", "#dff0c0"], ["#a9d77a", "#dff0c0"], ["#f0803a", "#ffb27a"]], 188, 204) + [0, 1, 2].map(i => R(143 + i * 11, 190, 7, 17, "#d8432a", 3, 2)).join(""), red("gronnsakskniv", 188, 212, 76), { s: .96, farge: "gronn", alt: "En voksen skjærer agurk, gulrot og paprika" }),
  steg("una", { oye: "ned", v: [-26, 30], h: [30, 8] }, fjes(146, 200, .62, 1), red("smorekniv", 204, 184, 62), { farge: "gul", alt: "Una smører ost på knekkebrødet" }),
  steg("omar", { oye: "ned", munn: "tunge", v: [-34, 34], h: [28, 24] }, fjes(150, 200, .62, 2) + mat("blabaer", 250, 216, 56), "", { farge: "blaa", alt: "Omar lager øyne, nese og munn" }),
  steg("leo", { munn: "ler", v: [-42, 6], h: [42, 6] }, fjes(98, 196, .6, 3) + fjes(204, 200, .6, 3), "", { farge: "rosa", alt: "To knekkebrød med ansikt og hår" })
];
const selmahatt = () => scene(1000, 380, felt0(0, 0, 1000, 380, "#e3f1fa") + felt0(0, 300, 1000, 80, "#d9a05f") + strek("M0 300H1000", S, 2.6) + G(300, 362, 1.6, selma({ lue: null, munn: "ler", v: [-66, -100], h: [62, -104], over: G(0, -152, 1, N(F.redskap("dorslag"), -52, -58, 104, { speil: false, snu: 180 })) + G(64, -128, 1, N(F.redskap("visp"), -30, -36, 74)) })) + G(640, 362, 1.35, person("mira", { munn: "o", v: [-40, -88], h: [26, -118] })) + G(820, 362, 1.35, person("leo", { munn: "ler", v: [-26, -66], h: [34, -60] })) + boble(420, 36, 200, 78, "Hatt?", { til: [-50, 34], s: 34 }), "Selma har et dørslag på hodet og en visp i luffen");
const REDS = [["rivjern", "river"], ["skreller", "skreller"], ["visp", "visper"], ["sleiv", "rører"], ["dorslag", "lar vannet\nrenne ut"], ["slikkepott", "skraper\nbollen ren"], ["ostehovel", "høvler ost"], ["skjaerefjol", "passer på\nbenken"]];
const redskapene = () => kort(REDS.map(([i, t]) => [k(i), `${F.REDSKAP[i].navn}\n${t}`]), { kol: 4, h: 268, s: 28, f: ["#fff6e0", "#eaf5fb", "#f0f8ea", "#fdeeea"], alt: "Åtte redskaper med navn og hva de gjør" });
const maal = () => kort([[k("desilitermal"), "1 dl = desiliter"], [k("spiseskje"), "1 ss = spiseskje"], [k("teskje"), "1 ts = teskje"]], { h: 220, s: 30, alt: "Tre mål: desilitermål, spiseskje og teskje" });
const strimler = (x, y, n = 14, f = "#f0803a", b = 60) => [...Array(n)].map((_, i) => strek(`M${x - b / 2 + (i * 23) % b} ${y - (i * 7) % 14}q6 -6 13 0`, f, 4)).join("");
const RAAKOST = [
  steg("mira", { oye: "ned", v: [-30, 26], h: [36, 14] }, mat("gulrot", 150, 214, 110), red("skreller", 190, 194, 62), { farge: "gul", alt: "Mira skreller en gulrot" }),
  steg("leo", { oye: "ned", v: [-46, 18], h: [16, -12] }, red("rivjern", 128, 228, 116) + strimler(212, 224, 18), mat("gulrot", 164, 156, 60, { snu: 40 }), { x: 158, farge: "blaa", alt: "Leo river en gulrot på rivjernet" }),
  steg("una", { oye: "ned", v: [-40, 6], h: [40, -4] }, red("bakebolle", 150, 236, 130) + strimler(150, 164, 16, "#f0803a", 80), mat("juice", 206, 172, 54, { snu: -50 }) + strek("M186 146Q172 150 166 162", "#f5a623", 5), { farge: "gronn", alt: "Una heller appelsinjuice i bollen" }),
  steg("omar", { munn: "ler", v: [-40, 22], h: [26, -2] }, rett("rakost", 146, 232, 150), red("sleiv", 186, 178, 74), { farge: "rosa", alt: "Omar rører i råkosten" })
];
const unalapp = () => scene(1000, 440, felt0(0, 0, 1000, 440, "#fdeecb") + felt0(0, 360, 1000, 80, "#d9a05f") + strek("M0 360H1000", S, 2.6) + R(500, 20, 330, 392, "#e9f3fb", 14, 4) + R(522, 40, 286, 348, "#f8fcff", 8, 2.6) + strek("M522 150H808M522 268H808", "#9fb6cc", 6) + P("M830 20L962 62V430L830 412Z", "#d7e4f0", 4) + mat("melk", 570, 150, 88) + mat("yoghurt", 660, 150, 76) + mat("hvitost", 752, 150, 88) + mat("smor", 740, 268, 88) + G(610, 266, 1.02, skaal({ lokk: true, lapp: true })) + mat("salat", 592, 384, 100) + mat("gulrot", 712, 384, 100)
  + G(380, 420, 1.62, person("una", { munn: "smil", v: [-30, -64], h: [96, -108] })) + G(150, 420, 1.5, person("omar", { v: [-34, -58], h: [38, -74] })), "Una setter ei blå skål med lokk og lapp i kjøleskapet");
const skjefunn = () => scene(1000, 460, felt0(0, 0, 1000, 460, "#fdeecb") + strek([...Array(17)].map((_, i) => `M${30 + i * 60} 0V250`).join("") + "M0 60H1000M0 122H1000M0 184H1000", "#f6dfae", 3) + felt0(0, 250, 1000, 210, "#d9a05f") + felt0(0, 250, 1000, 14, "#f0c58a") + strek("M0 250H1000", S, 3) + G(300, 400, 2.1, skaal()) + `<g transform="translate(436 238) rotate(38)">${skje("flette", { s: 1.15 })}</g>` + R(420, 380, 122, 46, "#fff9d8", 3, 2.4) + TX(481, 400, "Til den som", { s: 17, v: 600 }) + TX(481, 418, "er sulten", { s: 17, v: 600 })
  + C(770, 232, 190, "#fffaf0", 5) + klipp('<circle cx="770" cy="232" r="187"/>', E(770, 232, 128, 172, "#d9a466", 5) + E(770, 236, 100, 142, "#c98f4f", 3) + merke(770, 218, 46, { w: 11 })) , "En tom blå skål med ei treskje oppi. Ved siden av er skjea forstørret: på bladet er det en ring med en prikk under.");
const EGG = [
  steg("laerer", { oye: "ned", v: [-36, 0], h: [36, 4] }, felt0(64, 214, 172, 14, "#2b2f3a") + felt0(90, 210, 120, 5, "#ff7a3a") + red("kasserolle", 150, 224, 128) + damp(140, 146, .8), "", { s: .96, farge: "rosa", alt: "En voksen koker opp vann i en kjele" }),
  steg("mira", { oye: "ned", v: [-52, 20], h: [22, -12] }, felt0(64, 214, 172, 14, "#2b2f3a") + felt0(90, 210, 120, 5, "#ff7a3a") + red("kasserolle", 150, 224, 128), red("ose", 176, 170, 66, { snu: 30 }) + E(166, 150, 11, 14, "#fbe3c8", 2.4), { x: 170, farge: "blaa", alt: "Mira legger et egg forsiktig i kjelen med ei øse. Den voksne er ved siden av." , bak: kokk("laerer", 66, 160, .92, { v: [-24, 10], h: [30, 6] })[0] }),
  steg("", {}, felt0(64, 214, 172, 14, "#2b2f3a") + felt0(90, 210, 120, 5, "#ff7a3a") + red("kasserolle", 130, 224, 138) + damp(120, 130, 1), klokke("10", 236, 70, 44), { farge: "gul", alt: "Kjelen koker, og klokka viser ti minutter" }),
  steg("laerer", { oye: "ned", v: [-6, 16], h: [42, 0] }, red("bakebolle", 176, 232, 140) + E(150, 176, 12, 9, "#fbe3c8", 2.2) + E(182, 178, 12, 9, "#fbe3c8", 2.2), strek("M216 60V166", "#8fcbe9", 14) + strek("M216 60V166", "#cbe9f7", 6) + P("M300 30H212Q204 30 204 40V60H229V50H300Z", "#aeb8c6", 3), { s: .96, x: 116, farge: "blaa", bak: "", alt: "Eggene kjøles i kaldt vann" }),
  steg("omar", { munn: "ler", v: [-36, 18], h: [40, 10] }, mat("koktegg", 150, 226, 120) + mat("salt", 236, 222, 50), "", { farge: "gronn", alt: "Omar har skrelt egget og delt det" })
];
const brent = () => bilde("forstehjelp", [0, 0, 195, 196], { navn: true });
const klarhvem = () => { const ett = (n, o) => (x, y, b, h) => { const q = kokk(n, x, y + h / 2, 1.25, o); return klipp(`<rect x="${x - b / 2 - 8}" y="${y - h / 2 - 4}" width="${b + 16}" height="${h + 10}"/>`, q[0] + q[1]); }; return kort([[ett("mira", { v: [-34, -20], h: [34, -20] })], [ett("jonas", { v: [-34, -20], h: [34, -20], forkle: null, lange: true })], [ett("leo", { v: [-34, -20], h: [34, -20], flekk: "#4b2f1c" })]], { h: 260, alt: "Tre barn: ett med forkle og rene hender, ett uten forkle og med lange ermer, og ett med skitne hender" }); };
const haandtak = () => fig(620, 300, `<rect width="620" height="300" rx="18" fill="#fdeecb"/>` + felt0(60, 150, 430, 150, "#eef1f6") + strek("M60 300V150H490V300", S, 4) + [130, 210, 290, 370].map(x => C(x, 188, 13, "#fff", 3) + strek(`M${x} 188v-9`, S, 3)).join("") + strek("M110 232H440", "#9aa3b5", 7) + felt0(340, 140, 150, 12, "#2b2f3a") + felt0(360, 137, 110, 5, "#ff7a3a") + N(F.redskap("kasserolle"), 352, 10, 170) + damp(420, 40, .9), "En kjele damper på en komfyr. Se på håndtaket", 420);
return [
{ navn: "Den første skjea",
  laer: ["Vaske hendene skikkelig.", "Gjøre deg klar til å lage mat.", "Kjenne navnet på noen redskaper.", "Passe på når noe er varmt eller skarpt."],
  inn: [
    { f: kap1(), t: "Torsdag i september. Hva er det 1B lager?" },
    "Klasse 1B har fått lov til å bruke **skolekjøkkenet**. Hver torsdag er det kjøkkendag.\n\nLeo smaker på alt. Mira vil at det skal bli riktig. Omar finner på nye ting. Una skriver lapper.\n\nOg så er det Selma. Selma er en sel og går egentlig ikke i 1B. Men Selma kan lukte mat helt ned til fjorden.",
    { regel: "- Barnet ser på bildene. Den voksne leser.\n- **Vask hendene**, og finn fram alt dere trenger, før dere begynner.\n- Står det **sammen med en voksen**, skal en voksen være med hele tiden.\n- Tåler ikke alle maten? Se nederst på oppskriften. Der står det hva dere kan bytte.", navn: "Slik bruker dere oppskriftene" },
    { f: maal(), t: "Disse måler vi med. Den voksne hjelper til." }
  ],
  del: [
  { navn: "Rene hender", ferd: ["mh1-haandvask"], km: "KM13616", antall: [0, 1, 0, 0, 0],
    inn: [
      "Leo har gravd etter meitemark i friminuttet. Leo fant sju. Nå skal Leo lage mat.",
      { f: leograver() },
      "«Se», sier Leo og børster hendene på buksa. «Rene!»\n\n«Hendene ble rene», sier Mira. «Men se på buksa.»\n\nMira ser på hendene til Leo en gang til. De er ikke så rene heller.\n\n### Det vi ikke ser\n\nJord kan vi se. Men på hendene sitter det også **bakterier**. De er så små at ingen kan se dem. Noen av dem kan gjøre oss syke hvis de havner i maten. Derfor vasker vi hendene før vi lager mat.",
      { f: F.bilde("handvask", { navn: true, anim: false }), t: "Seks steg til rene hender. Begynn øverst til venstre." },
      "**Såpa** får skitten til å slippe. **Vannet** skyller den bort. Tell sakte til tjue mens du gnir, så rekker såpa å gjøre jobben sin.\n\nTre steder er lette å glemme: tommelen, mellom fingrene og helt ytterst på fingertuppene.",
      { regel: "- **før** du lager mat, og før du spiser\n- **etter** at du har vært på do\n- **etter** at du har nyst eller pusset nesa\n- **etter** at du har klappet dyr eller lekt ute", navn: "Vask hendene" },
      { feil: "Hendene ser rene ut. Da trenger jeg ikke å vaske dem.", rett: "Bakterier er for små til å se. Vask hendene likevel." },
      { gjor: "**Dere trenger:** litt matolje, kanel, såpe og vann.\n\n1. Gni en dråpe olje utover hendene, og dryss på litt kanel. Nå er kanelen skitt på liksom.\n2. Skyll hendene i **bare vann**. Se på dem.\n3. Ta **såpe**. Gni mens dere teller til tjue, og skyll igjen.\n\n**Se etter:** Når forsvant kanelen?\n\n**Hvorfor?** Olje og vann vil ikke blande seg. Såpa får tak i begge to. Da slipper oljen, og kanelen blir med.", navn: "Kanel på hendene", f: kanel() },
      "«Jeg bader hele dagen», sier Selma og holder fram luffene. «Jeg er alltid ren.»\n\n«Med såpe?» spør Mira.\n\nSelma ser ned i gulvet. Så går Selma og stiller seg i kø ved vasken.",
      { les: "Les selv", tekst: "Jeg har såpe.\n\nJeg har vann.\n\nSe! Jeg er ren." }
    ],
    oppg: [
      { grad: 1, sp: "Når må du vaske hendene? Sett ring rundt fire bilder.", svar: "Når du har vært på do, når du har nyst, når du har klappet hunden, og før du spiser.", f: kort([["🚽", "på do"], ["📖", "lese"], ["🤧", "nyse"], ["🐕", "klappe hund"], ["🍽️", "før du spiser"], ["🛏️", "før du sover"]], { kol: 3, h: 190, s: 30 }) },
      { grad: 2, sp: "Hva kommer først? Skriv 1, 2, 3 og 4 i rutene.", svar: "Fra venstre: 2, 4, 1, 3. Først skyll, så såpe, så gni mellom fingrene, og til slutt skyll og tørk.", f: kort([F.bildesteg("handvask", 2), F.bildesteg("handvask", 6), F.bildesteg("handvask", 1), F.bildesteg("handvask", 3)].map(f => [f]), { h: 300, rute: true }), bred: true },
      { grad: 3, sp: "Tegn rundt hånda di i ramma. Fargelegg de tre stedene som er lette å glemme når du vasker hendene.", svar: "Tommelen, mellom fingrene og fingertuppene.", f: tegn(560, "Hånda mi"), bred: true },
      { grad: 4, sp: "Una gnir hendene og teller til tjue. Jonas gnir og teller til fire. Hvem får reneste hender? Forklar hvorfor.", svar: "Una. Såpa trenger litt tid for å få skitten til å slippe." },
      { grad: 5, sp: "Lag en plakat som kan henge ved vasken hjemme. Tegn tre ting alle må huske når de vasker hendene.", svar: "For eksempel: bruk såpe, tell til tjue, husk tommelen, tørk godt.", f: felt(["1", "2", "3"], { h: 380, s: 40 }), bred: true }
    ] },
  { navn: "Klar på fem fingre", ferd: ["mh1-kledd"], km: "KM13616", antall: 0,
    inn: [
      "Før et fly letter, går piloten gjennom ei liste for å se at alt er klart. Kokken har også ei liste. Den sitter på hånda!",
      { f: femhand(), t: "Tell på fingrene før dere lager mat." },
      "1. **Hår.** Samle langt hår. Ingen vil ha hår i suppa.\n2. **Ermer.** Brett dem opp, så de ikke henger ned i maten.\n3. **Ringer.** Ta dem av. Skitt gjemmer seg under ringer.\n4. **Forkle.** Da havner tomatsausen på forkleet og ikke på genseren.\n5. **Hender.** Vask dem til slutt.",
      { tenk: "Hvorfor er det lurt å vaske hendene **til slutt**, og ikke først?", svar: "Når du tar på håret, ringene og klærne, kan hendene bli skitne igjen." },
      { f: selmaklar(), t: "«Hår? Nei. Ermer? Nei. Ringer? Nei», sier Selma. Men forkleet rekker ikke rundt." },
      { regel: "- Har du et **sår** på fingeren? Sett på plaster.\n- Må du **nyse**? Snu deg bort, nys i albuen, og vask hendene etterpå.\n- Er **benken** rotete? Rydd den, og tørk av med en ren klut.", navn: "Litt til" },
      { f: oppskrift({ tittel: "Fjes på knekkebrød", til: 4, enhet: "fjes", tid: "15 min", voksen: "med kniven og rivjernet", bilde: fig(160, 170, fjes(80, 92, 1.16, 3), "Knekkebrød med ansikt av grønnsaker", 160), ting: [[4, "", "knekkebrød", m("knekkebrod")], [4, "ss", "smøreost", smoreost()], [.5, "", "agurk", m("agurk")], [1, "", "gulrot", m("gulrot")], [1, "", "rød paprika", m("paprika")], [8, "", "blåbær", m("blabaer")]], utstyr: [["skjærefjøl", k("skjaerefjol")], ["kniv til den voksne", k("gronnsakskniv")], ["rivjern", k("rivjern")], ["smørekniv", k("smorekniv")]], steg: [["Den voksne skjærer agurk, paprika og litt av gulrota i biter, og river resten.", FJES[0]], ["Smør ost på knekkebrødet, helt ut til kanten.", FJES[1]], ["Lag øyne, nese og munn.", FJES[2]], ["Lag hår av revet gulrot. Hils på fjeset før du spiser det.", FJES[3]]], tips: "Bruk glutenfritt knekkebrød, eller hummus i stedet for ost, hvis noen trenger det." }) },
      { snakk: "Er fjeset ditt glad, sint, trøtt eller overrasket? Hvordan ser munnen ut da? La de andre gjette." }
    ],
    oppg: [
      { grad: 1, sp: "Hvem er klar til å lage mat? Sett ring rundt barnet.", svar: "Det første barnet. Det andre mangler forkle og har lange ermer. Det tredje har skitne hender.", f: klarhvem() },
      { grad: 2, sp: "Hva hjelper? Trekk strek.", svar: "Langt hår: hårstrikk. Sår på fingeren: plaster. Skitne hender: såpe. Skitten benk: klut.", f: strekark([["t@langt\nhår", "🎀"], ["t@sår på\nfingeren", "🩹"], ["t@skitne\nhender", k("sape")], ["t@skitten\nbenk", k("klut")]], [2, 0, 3, 1]) },
      { grad: 3, sp: "Hva sitter på fingrene? Skriv eller tegn de fem tingene du gjør før du lager mat.", svar: "Hår, ermer, ringer, forkle og hender.", f: femhand(true), bred: true },
      { grad: 4, sp: "Una har gjort alle de fem tingene. Så faller en hårlokk ned i øynene, og Una stryker den bort med hånda. Hva må Una gjøre nå?", svar: "Vaske hendene en gang til, for Una tok på håret." },
      { grad: 5, sp: "Selma har verken hår, ermer eller ringer. Lag ei egen liste til Selma. Hva bør en sel gjøre før matlagingen?", svar: "For eksempel: vaske luffene, tørke halen, ta på et stort forkle og ikke slikke på sleiva.", linjer: 3 }
    ] },
  { navn: "Redskapene våre", ferd: ["mh1-redskap"], km: "KM13621", antall: [0, 1, 0, 0, 0],
    inn: [
      "Selma er først i skuffen.",
      { f: selmahatt(), t: "Hva er det Selma har på hodet?" },
      "«Det er et dørslag», sier Mira. «Når pastaen er kokt, heller vi alt oppi. Vannet renner ut, og pastaen blir igjen.»\n\n«Og hvis det regner?» spør Selma. «Da blir det ikke en god hatt», sier Mira.\n\nTing vi bruker når vi lager mat, kaller vi **redskaper**. Hvert redskap har sin jobb.",
      { f: redskapene(), t: "Åtte redskaper og jobben de gjør." },
      "Mange redskaper heter det de gjør. En **visp** visper. En **skreller** skreller. Et **rivjern** river. Kan du finne på hva en **potetstapper** gjør?",
      { regel: "- Bruk redskapet til det det er laget for.\n- Bruk rent redskap til maten som er ferdig.\n- Vask det, tørk det, og legg det tilbake der det bor.", navn: "Når vi er ferdige" },
      "I dag skal alle redskapene på jobb. 1B lager **råkost**. Det er revet gulrot og eple som ikke skal kokes.",
      { f: oppskrift({ tittel: "Råkost", tid: "15 min", voksen: "ved rivjernet", bilde: rt("rakost"), ting: [[4, "", "gulrøtter", m("gulrot")], [1, "", "eple", m("eple")], [2, "ss", "appelsinjuice", m("juice")]], utstyr: [["skreller", k("skreller")], ["rivjern", k("rivjern")], ["bolle", k("bakebolle")], ["sleiv", k("sleiv")]], steg: [["Vask gulrøttene og eplet. Skrell gulrøttene.", RAAKOST[0]], ["Riv gulrøttene og eplet på den grove siden. Den voksne river den siste, lille biten.", RAAKOST[1]], ["Hell over appelsinjuicen.", RAAKOST[2]], ["Rør godt. Smak med en ren skje.", RAAKOST[3]]], tips: "Tåler noen ikke eple, bruker dere bare gulrot, eller litt ananas i stedet." }) },
      "Alle får råkost. Det knaser i hele rommet. Men da alle er mette, er det en porsjon igjen.\n\n«Vi kan ikke kaste den», sier Omar.\n\nUna finner den blå skåla med lokk. Så finner Una en lapp og en blyant.",
      { f: unalapp(), t: "Una skriver: «Til den som er sulten.» Så setter Una skåla i kjøleskapet." },
      "Læreren slår av lyset, og alle går hjem. Kjøkkenet blir helt stille."
    ],
    oppg: [
      { grad: 1, sp: "Hva hører hjemme på kjøkkenet? Sett ring rundt fire ting.", svar: "Rivjern, visp, sleiv og dørslag.", f: kort([[k("rivjern")], ["🪁"], [k("visp")], [k("sleiv")], ["⚽"], [k("dorslag")]], { kol: 3, h: 180 }) },
      { grad: 2, sp: "Hva trenger du? Trekk strek fra maten til redskapet.", svar: "Ost: ostehøvel. Brød: brødkniv. Potet: skreller. Suppe: øse.", f: strekark([[m("hvitost"), k("ostehovel")], [m("grovbrod"), k("brodkniv")], [m("potet"), k("skreller")], [rt("suppe"), k("ose")]], [3, 0, 2, 1]) },
      { grad: 3, sp: "Hvem er jeg? «Jeg har et langt skaft. Jeg skraper den siste røra ut av bollen, så ingenting blir kastet.» Sett ring rundt.", svar: "Slikkepotten.", f: kort([[k("kjevle")], [k("slikkepott")], [k("ostehovel")], [k("sil")]], { h: 190 }) },
      { grad: 4, sp: "Gå på jakt på kjøkkenet hjemme. Finn ett redskap til hver jobb, og tegn det.", svar: "For eksempel: måle med desilitermål, røre med sleiv, øse med øse og rive med rivjern.", f: felt(["måle", "røre", "øse", "rive"], { h: 260 }), bred: true },
      { grad: 5, sp: "Finn opp et redskap som ikke finnes. Tegn det. Hva heter det, og hvilken jobb gjør det?", svar: "Her er det bare fantasien som bestemmer. Et godt navn forteller hva redskapet gjør.", f: tegn(400), linjer: 1, bred: true }
    ] },
  { navn: "Varmt og skarpt", ferd: ["mh1-trygt"], km: "KM13616 KM13621", antall: 0,
    inn: [
      "Neste morgen er Una først inn på kjøkkenet. Den blå skåla står på benken. Den er tom. Den er **vasket**. Og oppi ligger det ei lita skje.",
      { f: skjefunn(), t: "Una ser på skjea med lupe. Merket er skåret inn i treet." },
      "Skjea er av tre. Øverst er skaftet flettet, akkurat som håret til Una. Og på bladet er det et merke: en **ring med én prikk utenfor**.\n\n«Et speilegg», sier Leo.\n\n«En snegl som har mistet huset», sier Omar.\n\n«En fisk», sier Selma. Selma sier alltid fisk.\n\nPå veggen henger det ei rekke med knagger. Una henger skjea på den første.",
      { snakk: "Hva tror **du** at merket er? Og hvorfor har noen lagt ei skje i skåla? Tegn eller fortell. Husk hva du gjettet!" },
      "### Finn det som er farlig\n\nNeste torsdag skal 1B koke egg. Da blir noe varmt, og noe er skarpt. Derfor ser de seg godt rundt først.",
      { tenk: "Her er det **sju ting** som ikke er trygge. Klarer du å finne alle?", f: F.bilde("sikkerkjokken", { anim: false }), svar: "Løst hår. Håndtaket på kjelen stikker ut. Et håndkle ligger ved plata. Det er vann på gulvet. En skuff står åpen. En kniv ligger i oppvaskvannet. En ledning ligger ved vannet." },
      { regel: "- En plate er varm **lenge** etter at den er slått av.\n- Snu håndtaket **inn over** komfyren.\n- Bruk **tørre** grytekluter.\n- Pass deg for **dampen** når noen løfter på lokket.", navn: "Når noe er varmt" },
      { regel: "- Skjær bare når en voksen er ved siden av.\n- Hold i **skaftet**, og ha maten på skjærefjøla.\n- Stå rolig. Se på det du skjærer, ikke på den du prater med.\n- Legg aldri kniven i oppvaskvannet. Der kan ingen se den.", navn: "Når noe er skarpt" },
      { regel: "1. Rop på en voksen med en gang.\n2. Hold det som er brent, under **lunkent, rennende vann** i 20 minutter.", navn: "Hvis noen brenner seg", f: `<div style="max-width:170px;margin:auto">${brent()}</div>` },
      { f: oppskrift({ tittel: "Kokt egg", til: 4, enhet: "egg", tid: "15 min", voksen: "ved komfyren", bilde: m("koktegg"), ting: [[4, "", "egg", m("egg")], ["", "", "vann", m("vann")], ["litt", "", "salt", m("salt")]], utstyr: [["kjele", k("kasserolle")], ["øse", k("ose")], ["klokke", k("minuttur")], ["bolle", k("bakebolle")]], steg: [["Den voksne koker opp vann i en kjele.", EGG[0]], ["Senk eggene ned med øsa sammen, ett om gangen.", EGG[1]], ["La dem koke i 10 minutter. Følg med på klokka.", EGG[2]], ["Den voksne heller av det varme vannet og fyller på med kaldt.", EGG[3]], ["Skrell eggene når de er kalde nok til å holde i.", EGG[4]]], tips: "Den som ikke tåler egg, kan ha hummus eller avokado på brødskiva." }) },
      { rad: [{ f: F.bildesteg("eggkoking", 2, { b: 170 }), t: "6 minutter" }, { f: F.bildesteg("eggkoking", 4, { b: 170 }), t: "10 minutter" }], t: "Klokka bestemmer hvordan plommen blir." },
      "Det blir ett egg til overs. Una ser på skåla. Una ser på knaggene. Det er fem ledige.\n\n«Vi prøver en gang til», sier Una og skriver en ny lapp.",
      { f: skjerekke(1), t: "Den første skjea henger på veggen." }
    ],
    oppg: [
      { grad: 1, sp: "Hva kan bli veldig varmt? Sett ring rundt tre ting.", svar: "Komfyren, vannkokeren og brødristeren.", f: kort([[k("komfyr")], [k("glass")], [k("vannkoker")], [k("kjoleskap")], [k("brodrister")], [k("skjaerefjol")]], { kol: 3, h: 190 }) },
      { grad: 2, sp: "Er det lurt? Sett kryss.", svar: "Ja, nei, ja, nei.", f: jn([["💧", "Vi tørker opp vann på gulvet."], [k("kjokkenhandkle"), "Håndkleet ligger ved\nden varme plata."], [k("grytekluter"), "Vi bruker tørre grytekluter."], [k("kokkekniv"), "Vi legger kniven i\noppvaskvannet."]]), bred: true },
      { grad: 3, sp: "Hva er farlig her? Hva kan skje, og hva må vi gjøre?", svar: "Håndtaket stikker ut fra komfyren. Noen kan dulte borti det, så kjelen velter og det varme vannet renner over dem. Vi må snu håndtaket inn.", f: haandtak() },
      { grad: 4, sp: "Jonas tar på ei plate som nettopp er slått av, og brenner fingeren. Hva skal Jonas gjøre først? Hva skal Jonas gjøre etterpå, og hvor lenge?", svar: "Først rope på en voksen. Så holde fingeren under lunkent, rennende vann i 20 minutter.", f: felt(["1. først", "2. etterpå"], { h: 300 }) },
      { grad: 5, sp: "Tegn kjøkkenet hjemme. Sett **rød** ring rundt alt som kan bli varmt, og **blå** ring rundt alt som er skarpt. Er det noe som bør flyttes?", svar: "For eksempel rødt på komfyr, stekeovn og vannkoker, og blått på kniver, rivjern og saks.", f: tegn(480, "Kjøkkenet hjemme"), bred: true }
    ] }
  ],
  sam: ["Vi vasker hendene med **såpe** før vi lager mat, og teller til tjue mens vi gnir.", "Hår, ermer, ringer, forkle, hender: fem fingre, fem ting.", "Hvert **redskap** har sin jobb.", "Varmt og skarpt gjør vi sammen med en voksen."] }
];
});
}
