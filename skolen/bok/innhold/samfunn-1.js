/* Samfunnsfag 1: Gåten i naustet. Selen Selma flytter inn i det gamle naustet i Havna og finner et bilde på veggen: tre barn og en sel, for lenge siden.
   Hvem er de? Leo, Mira, Omar, Una og Selma lager Spørreklubben, og hvert kapittel gir et nytt spor:
     1 bildet (svart-hvitt, naustet i bakgrunnen), 2 føflekken på haka, 3 baksiden («A + E + G»), 4 Arne har alltid bodd her, 5 kartet og esken ved brønnen, 6 svaret og festen.
   Barna på bildet er Arne (naboen med hanen Hugo), Elle (áhkku til Una) og Grete. Áhkku har føflekk på haka på alle tegningene, så barnet kan oppdage det selv.
   Boka leses høyt av en voksen. Tegnesakene står først og hentes med BOKER["samfunn-1"].v() i samfunn-1b.js og videre. De lages først når boka åpnes, for F.folk lastes etter denne filen. */
{
let V;
const v = () => V || (V = lagV());
function lagV() {
const FF = F.folk, { S, LF, st, P, C, E, R, G, lem, TX, EM, fig, klipp, hode, person, selma, selvann, selhode, FOLK, luen, ark, scene, bg, bolge, sjo, brygge, hus, blokk, baat, tre, gran, sky, sol, buss, sekk, boka, kake, blomst, maake, katt, hund, hane, boble, bilder, velg, strekTil, jaNei, tegn, bilde, rute, lin, sopp, telt } = FF;
const FA = { rod: "#d8432a", gul: "#ffc93c", gronn: "#6fb98a", bla: "#5b86b8", hvit: "#fffdf5", tre: "#c98f55", tremork: "#8a5c38", himmel: "#cdeaf7", gress: "#8fc47a", vei: "#8d93a3", sjo: "#5fb3d9", papir: "#fffdf5", sand: "#f1dcae", svak: "#5b6078" };
const rk = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
// Tekst over flere linjer
const TL = (x, y, l, o = {}) => (Array.isArray(l) ? l : String(l).split("\n")).map((t, i) => TX(x, y + i * (o.lh || (o.s || 30) * 1.24), t, o)).join("");
const rekt = (x, y, b, h, f) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="${f}"/>`;
const strek = (d, f = S, w = 3, x = "") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
// Alle fargene blir grå, som på et gammelt bilde
const graa = s => s.replace(/#([0-9a-f]{6})\b/gi, (m, h) => { const n = parseInt(h, 16), l = .3 * (n >> 16) + .59 * (n >> 8 & 255) + .11 * (n & 255), q = Math.round(28 + l * .86); return "#" + [q, q, q - 4].map(z => Math.max(0, Math.min(255, z)).toString(16).padStart(2, "0")).join(""); });

/* ---------- Folkene i Havna ---------- */
const VO = { voksen: true }, U = { ...FOLK,
  arne: FOLK.nabo, mpappa: { hud: "#f0c9a4", haar: "#5a3722", fris: "kort", genser: "#6fb98a", bukse: "#3a3f55", sko: "#5b3b24", ...VO },
  omarfar: { hud: "#c98f5c", haar: "#211a1c", fris: "kort", skjegg: true, genser: "#8e5bb0", bukse: "#2f3b57", sko: "#1f1f2b", ...VO }, yasmin: { hud: "#d7a172", haar: "#211a1c", fris: "hale", genser: "#ff8fb3", bukse: "#3a3f55", sko: "#f2f2f2" }, adam: { hud: "#d7a172", haar: "#211a1c", fris: "kort", genser: "#f0a63a", bukse: "#4a6fa5", sko: "#d8432a" },
  ella: { hud: "#e2b48c", haar: "#2a1c17", fris: "fletter", genser: "#ffb03a", bukse: "#6b4a86", sko: "#2bb3a3" }, mams: { hud: "#8a5838", haar: "#1d1614", fris: "afro", genser: "#2bb3a3", bukse: "#3a3f55", sko: "#d8432a", ...VO }, mamma2: { hud: "#f7d9c2", haar: "#b5521a", fris: "luggbob", genser: "#7a5bd0", bukse: "#4a4f63", sko: "#5b3b24", ...VO },
  kim: { hud: "#e0b48a", haar: "#3a2a22", fris: "luggbob", genser: "#ef7f3a", bukse: "#3f78c4", sko: "#5a4a3c" }, berit: { hud: "#f3cfae", haar: "#b8b2b8", fris: "bob", genser: "#c0567a", bukse: "#4c4660", sko: "#3a2a22", ...VO }, odd: { hud: "#e8bd98", haar: "#a08a78", fris: "krans", skjegg: true, genser: "#4f8f63", bukse: "#4a4238", sko: "#3a2a22", ...VO },
  linh: { hud: "#efcba0", haar: "#1d1614", fris: "bob", genser: "#d8432a", bukse: "#2f3b57", sko: "#ffc93c" }, linhmor: { hud: "#efcba0", haar: "#1d1614", fris: "hale", genser: "#3f78c4", bukse: "#2f3b57", sko: "#1f1f2b", ...VO }, linhfar: { hud: "#e6bd90", haar: "#1d1614", fris: "kort", genser: "#f0a63a", bukse: "#3a3f55", sko: "#1f1f2b", ...VO },
  ba: { hud: "#efcba0", haar: "#d5d5dc", fris: "knute", genser: "#a8557f", bukse: "#4c4660", sko: "#3a2a22", ...VO }, ong: { hud: "#e6bd90", haar: "#c9c9d2", fris: "krans", genser: "#6b7f4a", bukse: "#4a4238", sko: "#3a2a22", briller: "#3c3a52", ...VO },
  grete: { hud: "#f3cfae", haar: "#e6e2ea", fris: "bob", genser: "#d9573f", bukse: "#3a3f55", sko: "#8a4a2a", ...VO },
  arne7: { hud: "#f0bfa0", haar: "#b9a08a", fris: "kort", genser: "#7f8fa8", bukse: "#4a4f63", sko: "#3a2a22" }, elle7: { hud: "#f2d2b8", haar: "#4a3a30", fris: "fletter", genser: "#b0483a", bukse: "#4c4660", sko: "#3a2a22" }, grete7: { hud: "#f3cfae", haar: "#e0c890", fris: "bob", genser: "#d9d2c0", bukse: "#7a6a60", sko: "#3a2a22" }
};
// En person fra listen over. Áhkku (Elle) har alltid en føflekk på haka
const pp = (n, o = {}) => { const q = U[n], rull = !!q.stol && !o.gaa, ned = rull || o.sitt, hy = (ned ? -42 : q.voksen ? -88 : -58) - (q.voksen ? 66 : 50) - 30; return person(q, n === "ahkku" || n === "elle7" ? { ...o, over: C(13, hy + 19, 2.6, "#4a2c1c", 0) + (o.over || "") } : o); };
const hodet = (n, o = {}) => hode(U[n], o) + (n === "ahkku" || n === "elle7" ? C(13, 19, 2.6, "#4a2c1c", 0) : "");
// Et portrett: hode og skuldre i en ramme, midten i (0, 0), 130 bredt
const portrett = (n, { f = "#dff0f8", b = 130, h = 150, o = {} } = {}) => klipp(`<rect x="${-b / 2}" y="${-h / 2}" width="${b}" height="${h}" rx="14"/>`, rekt(-b / 2, -h / 2, b, h, f) + G(0, 8, 1.42, P("M-46 80C-46 44 -26 32 0 32C26 32 46 44 46 80Z", U[n].genser) + hodet(n, o))) + R(-b / 2, -h / 2, b, h, "none", 14, 3);
const baby = (f = "#ffd98a", hud = "#efcba0") => P("M-30 6C-34 -16 -14 -26 6 -24C30 -22 40 -8 36 6C30 18 -24 18 -30 6Z", f) + C(-26, -12, 17, hud) + P("M-34 -13Q-31 -9 -28 -13M-22 -13Q-19 -9 -16 -13", "none", 2) + P("M-28 -5Q-24 -2 -20 -5", "none", 2) + P("M-26 -29Q-20 -34 -22 -27", "none", 2.4);

/* ---------- Følelser ---------- */
const FOL = { glad: { munn: "ler" }, lei: { munn: "trist", x: P("M-14 5C-18 12 -14 17 -11 16C-7 15 -8 9 -14 5Z", "#7cc4f0", 1.8) }, sint: { munn: "sur", x: E(-16, 8, 7, 5, "#e2402a", 0, 'opacity=".5"') + E(16, 8, 7, 5, "#e2402a", 0, 'opacity=".5"') + strek("M-18 -14L-5 -9M18 -14L5 -9", S, 3.6) }, redd: { munn: "o", oye: "stor", x: strek("M-17 -14Q-11 -20 -5 -18M17 -14Q11 -20 5 -18", S, 2.8) }, over: { munn: "o", oye: "stor", x: strek("M-18 -17Q-10 -23 -4 -17M18 -17Q10 -23 4 -17", S, 2.8) }, flau: { munn: "rolig", oye: "ned", x: E(-15, 8, 8, 5.5, "#e2402a", 0, 'opacity=".55"') + E(15, 8, 8, 5.5, "#e2402a", 0, 'opacity=".55"') }, stolt: { munn: "smil", oye: "lukket" }, trott: { munn: "o", oye: "lukket", x: TX(36, -18, "z", { s: 20, f: "#3f78c4" }) + TX(48, -32, "z", { s: 26, f: "#3f78c4" }) }, rolig: { munn: "smil", oye: "lukket" } };
const FOLNAVN = { glad: "glad", lei: "lei seg", sint: "sint", redd: "redd", over: "overrasket", flau: "flau", stolt: "stolt", trott: "trøtt", rolig: "rolig" };
const fjes = (n, f) => { const { x = "", ...o } = FOL[f]; return hodet(n, o) + x; };

/* ---------- Ting i Havna ---------- */
const planker = (x, y, b, h, n = 8) => rk(1, n - 1).map(i => `<path d="M${rd(x + b * i / n)} ${y}V${y + h}" stroke="${S}" stroke-width="1.6" opacity=".55"/>`).join("");
// Naustet: bunnen i (0, 0), 230 bredt og 230 høyt. inni: det man ser i den åpne døra
const naust = ({ apen = true, inni = "", skilt = "", f = "#a5482f" } = {}) => P("M-115 0V-130L0 -224L115 -130V0Z", f) + klipp('<path d="M-115 0V-130L0 -224L115 -130V0Z"/>', planker(-115, -230, 230, 230, 11)) + P("M-132 -118L0 -230L132 -118", "none", 12) + strek("M-131 -118L0 -229L131 -118", "#5b5166", 7) + (apen ? R(-66, -112, 132, 112, "#4b3324", 2) + klipp('<rect x="-64" y="-110" width="128" height="110"/>', inni) + P("M-66 -112L-104 -102V6L-66 0Z", "#7f3422") + P("M66 -112L104 -102V6L66 0Z", "#7f3422") : R(-66, -112, 132, 112, "#7f3422", 2) + planker(-66, -112, 132, 112, 6) + strek("M0 -112V0", S, 3) + C(-9, -54, 4, "#ffc93c", 2) + C(9, -54, 4, "#ffc93c", 2)) + C(0, -160, 15, "#cfeaf7") + strek("M0 -175V-145M-15 -160H15", S, 2) + (skilt ? R(-58, -138, 116, 24, "#fff6e5", 4, 2.2) + TX(0, -120, skilt, { s: 18 }) : "");
const lokt = () => P("M-9 -26Q0 -38 9 -26", "none", 2.4) + R(-9, -26, 18, 24, "#ffe08a", 3, 2.2) + R(-12, -4, 24, 5, "#5b5166", 2, 1.8);
const koffert = (f = "#c98f55") => P("M-12 -44V-54H12V-44", "none", 5) + R(-34, -46, 68, 46, f, 7) + strek("M-20 -46V0M20 -46V0", "#8a5c38", 5) + C(4, -20, 9, "#5fb3d9", 1.8);
const benk = (f = "#c98f55") => strek("M-44 0V-26M44 0V-26", S, 6) + R(-56, -32, 112, 10, f, 3) + R(-56, -58, 112, 9, f, 3) + R(-56, -46, 112, 9, f, 3) + strek("M-46 -58V-30M46 -58V-30", S, 4);
const skiltstang = (inni, h = 150) => R(-4, -h, 8, h, "#aab1bd", 2, 2.2) + G(0, -h, 1, inni);
const buske = (f = "#4fa65a") => P("M-50 0C-66 -20 -46 -38 -34 -32C-30 -52 2 -54 8 -38C26 -50 50 -34 42 -20C58 -14 54 0 46 0Z", f);
const fugl = (f = "#5b86b8") => P("M-20 -4C-16 -18 6 -20 16 -8L30 -12L20 2C8 12 -14 10 -20 -4Z", f, 2.2) + C(-10, -7, 2, S, 0) + P("M-20 -5L-30 -2L-19 1Z", "#f0b429", 1.8);
const sykkel = (f = "#d8432a") => C(-34, -22, 22, "none", 4) + C(34, -22, 22, "none", 4) + strek("M-34 -22L-12 -56H20L34 -22M-12 -56L2 -22L20 -56M-34 -22H2M-16 -64L-10 -50M-24 -66H-8M20 -56L16 -70H28", S, 8) + strek("M-34 -22L-12 -56H20L34 -22M-12 -56L2 -22L20 -56M-34 -22H2", f, 4.4) + C(2, -22, 5, "#ddd", 2);
const bil = (f = "#3f78c4", { snu = false } = {}) => G(0, 0, 1, P("M-84 -16V-40C-84 -48 -74 -50 -62 -52L-42 -78C-38 -84 24 -84 32 -78L54 -52C74 -50 86 -46 86 -34V-16Z", f) + P("M-52 -52L-36 -74H-6V-52ZM4 -52V-74H24L42 -52Z", "#cfeaf7") + R(76, -40, 10, 10, "#ffe08a", 3, 2) + [-48, 48].map(x => C(x, -14, 17, "#3c3a52") + C(x, -14, 7, "#dfe5ec")).join(""), { speil: snu });
const forstorr = (f = "#5b3b24") => strek("M16 16L44 44", S, 13) + strek("M16 16L44 44", f, 8) + C(0, 0, 24, "rgba(207,234,247,.55)", 5) + strek("M-12 -8Q-8 -15 0 -16", "#fff", 4);
// Spørreboka til klubben: linjer med håndskrift
const notat = (l, { b = 1000, h, tittel = "Spørreboka", s = 34, alt = "En side i Spørreboka" } = {}) => { const H = h || 118 + l.length * 62; return fig(b, H, R(6, 6, b - 12, H - 12, "#fffdf0", 16, 3) + rekt(26, 9, 40, H - 18, "#e9d9bd") + rk(0, Math.floor((H - 60) / 46)).map(i => C(46, 40 + i * 46, 7, "#fff", 2.2)).join("") + rk(0, l.length - 1).map(i => `<path d="M96 ${134 + i * 62}H${b - 40}" stroke="#b9cbe0" stroke-width="2"/>`).join("") + TX(96, 66, tittel, { s: 38, a: "start", f: "#94620a" }) + l.map((t, i) => (typeof t === "string" ? TX(104, 124 + i * 62, t, { s, a: "start", v: 400 }) : (t[0] ? R(100, 98 + i * 62, 28, 28, "#fff", 5, 2.4) + (t[2] ? strek(`M${106} ${112 + i * 62}l7 8l14 -20`, "#2f9e5b", 5) : "") : "") + TX(t[0] ? 144 : 104, 124 + i * 62, t[1], { s, a: "start", v: 400 }))).join(""), alt); };

/* ---------- Det gamle bildet ----------  620 x 450 med ramme. Tre barn, en sel og naustet, for over seksti år siden */
const fotoInni = ({ ny = false } = {}) => {
  const bak = rekt(0, 0, 580, 410, "#d9e6ec") + P("M-10 170C90 120 200 150 300 128C420 104 500 140 600 120V260H-10Z", "#a9bfa3", 2) + rekt(0, 226, 580, 60, "#8fb0bf") + G(476, 250, .74, naust({ apen: false })) + rekt(0, 250, 580, 160, "#9fbccb") + bolge(30, 268, 90) + bolge(300, 274, 90) + brygge(-10, 330, 610, 90);
  if (ny) return bak + G(120, 334, 1.02, pp("arne", { munn: "ler", h: [44, -120] })) + G(246, 334, 1.02, pp("ahkku", { munn: "ler" })) + G(372, 334, 1.02, pp("grete", { munn: "ler", v: [-40, -118] })) + G(500, 338, .84, selma({ lue: null, munn: "ler", v: [-50, -100] }));
  return graa(bak + G(116, 334, 1.12, pp("arne7", { munn: "ler", h: [50, -84] })) + G(238, 334, 1.12, pp("elle7", { munn: "smil", h: [34, -56] })) + G(356, 334, 1.12, pp("grete7", { munn: "ler", v: [-48, -84] })) + G(486, 338, .86, selma({ lue: null, munn: "smil" })));
};
const fotokort = (o = {}) => R(0, 0, 620, 450, "#fbf6e8", 4, 3) + `<svg x="20" y="20" width="580" height="410" viewBox="0 0 580 410">${fotoInni(o)}</svg>` + R(20, 20, 580, 410, "none", 0, 1.6);
const foto = (o = {}) => fig(660, 490, `<g transform="translate(24 20) rotate(${o.ny ? 1 : -1.5} 310 225)">${fotokort(o)}</g>`, o.ny ? "Et nytt bilde: Arne, áhkku, Grete og Selma på brygga foran naustet" : "Et gammelt svart-hvitt bilde av tre barn og en sel på en brygge. Bak dem står et naust.", 560);

return { ...FF, FA, rk, TL, rekt, strek, graa, U, pp, hodet, portrett, baby, FOL, FOLNAVN, fjes, planker, naust, lokt, koffert, benk, skiltstang, buske, fugl, sykkel, bil, forstorr, notat, fotoInni, fotokort, foto };
}

bok("samfunn-1", { navn: "Samfunnsfag 1", under: "Gåten i naustet", fag: ["samfunn"], trinn: 1, sett: ["samfunn-2"], tegn: ["folk"], om: "x", ord: {} }, () => [
{ navn: "Auto", laer: ["x"], sam: ["x"], del: [{ navn: "x", ferd: ["sf1-folelser"], inn: ["x"] }] }
]);
BOKER["samfunn-1"].v = v;
}
