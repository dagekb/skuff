/* ============================================================
   Musikk 6: Det fjerde sporet (lærebok i musikk for 6. trinn)

   RAMMEN (løsningen skal ikke stå i ordlista, i alt-tekster, på baksiden, i kapittelnavn eller i figurer før kapittel 6)
   Sted: Lauvsund, et oppdiktet tettsted ved kysten. Bandet i 6A heter Siste rest. Musikklærer: Eskil.
     Alma (bass), Idris (trommer), Teo (tangenter), Hedda (sang), Milan (lyd og opptak, vil ikke stå på scenen). Alle er elleve år.
   Kofferten: Kvarts 4, en oppdiktet trommemaskin fra 1980-årene med fire spor og bare én utgang (mono). Minnet er tomt. Fire sporark på papir.
   Låta: «Fire på gulvet». Vers: Am F C G to ganger. Refreng: F G Am Am F G C C. Spor 1 Toni, spor 2 Kim, spor 3 Lo, spor 4 J.
   DATOER   lørdag 17. oktober 1987: låta skulle spilles i ungdomsklubben Kjelleren. Uvær, båten gikk ikke, J. kom ikke. Klubben stengte i 1990.
            lørdag 5. september 2026: loppemarkedet. Øving hver onsdag. Lørdag 12. desember 2026: konserten.
            (17. oktober var lørdag i 1981, 1987, 1992 og 1998.)
   ALDER    1987: Toni 15, Kim 15, Lo 16, J. 15. 2026: alle er midt i femtiåra (skriv ikke nøyaktig alder).
   LØSNINGEN  Spor 4 er fotspor: V og H er venstre og høyre fot, pilene er retningen, ↻ er å snurre og prikken er å samle føttene. J. er Jarle, en døv danser som gikk på
            internatskole i en annen by. Derfor var alt på papir og kom i posten, derfor sto høyttaleren på gulvet, og derfor var det fritt gulv 4 x 4 meter.
   SPORENE  1A «Kassetten kan dere beholde. Send arkene!»   1C bokstavene bytter alltid: V H V H, og V er ingen tone   2B merkene står bare der basstromma slår
            3A trommeslagerens hender er opptatt, og basstromma spilles med foten   3D brevet: kjenner, ser, nikk meg inn, vi sees, høyttaleren på gulvet, fyller ut spor 4 selv
            4B maskinen har bare én utgang   5A Beethoven måtte snus for å se applausen   5B programmet: fritt gulv 4 x 4 meter   5C året regnes ut
            6A gulvkartet med V og H   6C ingen har sagt han eller hun om de fire
   TEORIENE A melodi (H er tonen H), strykes i 1C. B venstre og høyre hånd på tromme, strykes i 3A. D «ble aldri ferdig», strykes i 3D. C venstre og høyre høyttaler, strykes i 4B.
   Ingen skriver han eller hun om Toni, Kim, Lo og J. før 6C. Toni og Kim er kvinner, Lo og Jarle er menn. Trinnene er laget til boka.
   Navnet på eieren av siden og barnet deres skal aldri stå her.
   ============================================================ */
{
const lag = () => {
const S = "#23263a", BL = "#2c3f8f", rd = x => Math.round(x * 100) / 100, esk = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const SERIF = "Georgia,'Times New Roman',serif";
const P = (d, f, w = 0, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const R = (x, y, b, h, f, r = 0, w = 0, s = S, e = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${e}/>`;
const C = (x, y, r, f, w = 0, s = S, e = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${e}/>`;
const E = (x, y, a, b, f, w = 0, s = S, e = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${e}/>`;
const G = (x, y, s, i, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? `rotate(${v})` : ""}${s === 1 ? "" : `scale(${s})`}">${i}</g>`;
const TX = (x, y, t, { s = 18, f = S, a = "middle", v = 700, k = "" } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.2)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}" ${k}>${esk(l)}</text>`).join("");
const HA = { v: 400, f: BL, k: `font-family="${SERIF}" font-style="italic"` };   // håndskriften i kofferten
const strek = (d, f = S, w = 2.4, x = "") => P(d, "none", w, f, x);
const pil = (x, y, v, l = 20, f = S, w = 3) => G(x, y, 1, strek(`M${-l / 2} 0H${l / 2 - 3}`, f, w) + P(`M${l / 2} 0l-9 -6v12Z`, f), v);
const fig = (b, h, i, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${i}</g>`, { alt, maks: maks || b });
const inn = (svg, x, y, b, h) => svg.replace(/^[\s\S]*?<svg[^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}">`).replace(/<\/svg>[\s\S]*$/, "</svg>");
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
let nr = 0; const flate = (x, y, b, h, l, r = 0) => { const i = "mu6" + (++nr).toString(36); return `<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1">${l.map((c, k) => `<stop offset="${rd(k / (l.length - 1))}" stop-color="${c}"/>`).join("")}</linearGradient><rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="url(#${i})"/>`; };

/* ---------- Folkene ---------- hodet har origo midt i ansiktet */
const FOLK = {
  alma: { navn: "Alma", hud: "#f3cfae", haar: "#7a3d22", fris: "lang", gen: "#c9472f" }, idris: { navn: "Idris", hud: "#7d4d31", haar: "#17110f", fris: "krus", gen: "#1d7a72" },
  teo: { navn: "Teo", hud: "#e6b78c", haar: "#2a1d18", fris: "bust", gen: "#5a55b4", briller: 1 }, hedda: { navn: "Hedda", hud: "#f8dcc6", haar: "#e2bd68", fris: "kort", gen: "#d58a12" },
  milan: { navn: "Milan", hud: "#d9a67c", haar: "#3b2a22", fris: "hette", gen: "#46566e" }, eskil: { navn: "Eskil", hud: "#efc6a2", haar: "#8f5a33", fris: "skalle", gen: "#2f6b3f", skjegg: 1 }
};
const FRIS = {
  lang: ["M-24 -4C-34 24 -30 44 -34 56H-14L-12 10H12L14 56H34C30 44 34 24 24 -4Z", "M-22 2C-27 -28 -12 -35 1 -34C17 -34 27 -24 22 3C17 -8 10 -15 -2 -20C-8 -14 -17 -10 -22 2Z"], kort: ["", "M-23 6C-31 -26 -12 -38 3 -36C24 -36 31 -14 23 8L18 -6C8 -8 -2 -13 -8 -20C-10 -10 -17 -6 -23 6Z"],
  bust: ["", "M-22 -1L-27 -14L-20 -15L-22 -28L-11 -26L-7 -38L3 -29L13 -37L14 -26L26 -25L21 -13L27 -8L22 0C15 -11 8 -16 -2 -16C-12 -15 -18 -9 -22 -1Z"], hette: ["M-34 30C-40 -30 -22 -44 0 -44C22 -44 40 -30 34 30Z", "M-21 -4C-22 -26 -10 -31 0 -31C10 -31 22 -26 21 -4C12 -16 4 -18 -4 -19C-10 -18 -16 -12 -21 -4Z"], skalle: ["", "M-22 2C-24 -8 -23 -14 -19 -19L-16 -8ZM22 2C24 -8 23 -14 19 -19L16 -8Z"]
};
const hode = n => { const p = FOLK[n], h = p.haar, q = FRIS[p.fris] || ["", ""];
  return (q[0] ? P(q[0], p.fris === "hette" ? p.gen : h, 2) : "") + E(-20.5, 2, 3.4, 5, p.hud, 1.8) + E(20.5, 2, 3.4, 5, p.hud, 1.8) + E(0, 0, 20.5, 24, p.hud, 2.2) + (p.skjegg ? P("M-20 3C-19 34 19 34 20 3C12 9 7 7 0 7C-7 7 -12 9 -20 3Z", h, 1.8) : "")
    + (p.fris === "krus" ? [[-19, -9, 8], [-16, -20, 9], [-6, -28, 10], [7, -28, 10], [17, -19, 9], [20, -8, 7]].map(c => C(...c, h)).join("") : P(q[1], h, 2)) + C(-7.5, -1, 2.5, S) + C(7.5, -1, 2.5, S) + strek("M-1 1L-2.500 6.500H1.500", S, 1.5) + P("M-6.500 12q6.500 6.500 13 0Z", "#fff", 1.8) + (p.briller ? C(-7.5, -1, 6.8, "none", 1.8) + C(7.5, -1, 6.8, "none", 1.8) + strek("M-.8 -2H.8", S, 1.6) : ""); };
const byste = (n, x, y, s = 1) => G(x, y, s, P("M-44 66C-42 38 -24 28 0 28C24 28 42 38 44 66Z", FOLK[n].gen, 2.4) + P("M-9 20V31C-4 37 4 37 9 31V20Z", FOLK[n].hud, 2) + hode(n));
const gjeng = () => { const l = [["alma", "bass"], ["idris", "trommer"], ["teo", "tangenter"], ["hedda", "sang"], ["milan", "lyd og kabler"], ["eskil", "musikklærer"]];
  return fig(720, 206, flate(0, 0, 720, 206, ["#dfe7f2", "#b9c8de"], 14) + l.map(([n, t], i) => { const x = 66 + i * 117.6; return byste(n, x, 66, 1.05) + R(x - 54, 137, 108, 56, "#fdfdf8", 8, 1.6, "#7f8ba4") + TX(x, 160, FOLK[n].navn, { s: 18 }) + TX(x, 181, t, { s: 15, v: 500 }); }).join(""), "Alma, Idris, Teo, Hedda, Milan og læreren Eskil", 720); };

/* ---------- Maskinen, kofferten og arkene ---------- */
const maskin = (x, y, s = 1) => G(x, y, s, R(0, 0, 330, 176, "#8d929c", 10, 3) + R(8, 8, 314, 22, "#5d626d", 5) + TX(18, 25, "KVARTS 4", { s: 17, f: "#fff", a: "start", v: 800 }) + TX(312, 25, "4 SPOR", { s: 15, f: "#f6c453", a: "end", v: 800 })
  + [0, 1, 2, 3].map(i => R(20 + i * 74, 42, 62, 44, i === 3 ? "#d8dbe2" : "#e9682d", 6, 2.4) + TX(51 + i * 74, 72, i + 1, { s: 24, f: i === 3 ? S : "#fff", v: 800 })).join("") + seri(16, i => R(18 + i * 18.5, 104, 14, 22, i % 4 ? "#f1efe6" : "#f6c453", 2, 1.4)) + C(36, 152, 11, "#33363f", 2) + strek("M36 152V143", "#fff", 2) + C(72, 152, 11, "#33363f", 2) + strek("M72 152L79 146", "#fff", 2) + TX(246, 157, "START / STOPP", { s: 14, f: "#fff" }) + R(98, 141, 74, 22, "#33363f", 4));
const kofferten = () => fig(700, 330, flate(0, 0, 700, 330, ["#e9dcc2", "#cbb58d"], 14) + E(350, 306, 300, 18, "#8d7752", 0, S, 'opacity=".5"') + P("M96 130L132 14H568L604 130Z", "#5c4632", 3) + P("M118 122L148 28H552L582 122Z", "#93484a", 2)
  + P("M80 128H620V276Q620 300 596 300H104Q80 300 80 276Z", "#6d5439", 3.4) + R(98, 140, 504, 146, "#a45456", 8, 2) + maskin(116, 128, .98)
  + [[462, 150, -4], [474, 158, 3], [480, 168, -2], [488, 178, 5]].map(([x, y, v], i) => G(x, y, 1, R(0, 0, 96, 108, "#fbf8ec", 3, 1.6, "#a39a80") + R(6, 6, 84, 13, "#c7d0dc", 2) + TX(48, 74, i === 3 ? "4" : "", { ...HA, s: 40 }), v)).join("") + G(262, 62, 1, R(0, 0, 176, 44, "#f7e27b", 2, 1.4, "#b39a35") + TX(88, 28, "Siste rest: 50 kr", { ...HA, s: 19, f: "#7a2622" }), -3) + R(300, 288, 100, 12, "#d8b04a", 4, 2), "En åpen koffert med en grå trommemaskin og en bunke papirark. På lokket sitter en lapp: Siste rest, 50 kroner.", 640);
// Ett sporark. deler: [[«Vers», tegning(x0, y0) som gir [svg, høyde]], …]
const ark = (n, av, deler, alt, maks = 640) => { let y = 112, u = ""; deler.forEach(([t, f]) => { const [s, h] = f(0, y + 26); u += TX(24, y + 13, t, { s: 18, a: "start", v: 800 }) + s; y += 26 + h + 18; });
  const H = y + 26; return fig(640, H, R(0, 0, 640, H, "#fbf9ef", 6, 2, "#9a927c") + R(0, 0, 640, 34, "#c7d0dc", 6) + TX(20, 24, "KVARTS 4 · SPORARK", { s: 18, a: "start", v: 800 }) + TX(24, 66, "Låt:", { s: 16, a: "start", v: 500 }) + TX(62, 66, "Fire på gulvet", { ...HA, s: 23, a: "start" }) + TX(300, 66, "Spor:", { s: 16, a: "start", v: 500 }) + TX(350, 66, n, { ...HA, s: 26 }) + TX(420, 66, "Laget av:", { s: 16, a: "start", v: 500 }) + TX(494, 66, av, { ...HA, s: 23, a: "start" }) + strek("M58 74H270M336 74H372M490 74H616", "#9a927c", 1.2)
    + TX(320, 95, "Hver rute er en sekstendel. Fire ruter er ett slag.", { s: 14, v: 500, f: "#6a6552" }) + u + TX(320, H - 12, "HUSK Å SKRIVE NED! BATTERIET VARER IKKE EVIG.", { s: 14, v: 700, f: "#a03a28" }), alt, maks); };
const X0 = 116, RB = 31;
const slagtall = y => seri(16, i => i % 4 ? "" : TX(X0 + (i + .5) * RB, y, i / 4 + 1, { s: 14, v: 600, f: "#6a6552" }));
const trommedel = rader => (x, y) => [slagtall(y - 5) + rader.map(([navn, m], j) => TX(X0 - 10, y + j * 28 + 19, navn, { s: 15, a: "end", v: 600 }) + seri(16, i => R(X0 + i * RB + 1, y + j * 28 + 1, RB - 2, 26, i % 8 < 4 ? "#fff" : "#edf0f3", 2, 1, "#a9aeb8") + (m[i] === "x" ? P(`M${X0 + i * RB + 8} ${y + j * 28 + 7}l15 14m0 -14l-15 14`, "none", 2.8, BL) : ""))).join(""), rader.length * 28];
// Spor 4: fire takter under hverandre. Trinnene er «V↑»: bokstav og retning. o bak, f fram, v og h til sidene, s samle, r snurre
const RET = { f: -90, b: 90, v: 180, h: 0 };
const tegnR = (r, x, y, f = BL) => r === "s" ? C(x, y, 4, f) : r === "r" ? strek(`M${x + 4.5} ${y - 3}A5.500 5.500 0 1 0 ${x + 4.5} ${y + 4}`, f, 2.2) + P(`M${x + 8.5} ${y - 6}l-1 8l-7 -4Z`, f) : pil(x, y, RET[r], r === "f" || r === "b" ? 20 : 15, f, 2.4);
const TRINN = { vers: [["Vf", "Hf", "Vs"], ["Hb", "Vb", "Hs"], ["Vv", "Hs", "Vs"], ["Hh", "Vs", "Hs"]], refreng: [["Vf", "Hf", "Vf", "Hs"], ["Vb", "Hb", "Vb", "Hs"], ["Vv", "Hh", "Vh", "Hv"], ["Vr", "Hr", "Vr", "Hs"]] };
const STED = { vers: [0, 8, 10], refreng: [0, 4, 8, 12] };
const trinndel = d => (x, y) => [slagtall(y - 5) + TRINN[d].map((t, j) => TX(X0 - 10, y + j * 30 + 21, "takt " + (j + 1), { s: 15, a: "end", v: 600 }) + seri(16, i => { const k = STED[d].indexOf(i), q = k >= 0 ? t[k] : ""; return R(X0 + i * RB + 1, y + j * 30 + 1, RB - 2, 28, i % 8 < 4 ? "#fff" : "#edf0f3", 2, 1, "#a9aeb8") + (q ? TX(X0 + i * RB + 9.5, y + j * 30 + 21, q[0], { ...HA, s: 19 }) + tegnR(q[1], X0 + i * RB + 22, y + j * 30 + 15) : ""); })).join(""), 120];
const TR = { vers: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x.......x.x....." }, refreng: { hihataapen: "..x...x...x...x.", skarptromme: "....x.......x...", basstromme: "x...x...x...x..." } };
const NAVNT = { hihat: "hi-hat", hihataapen: "åpen hi-hat", skarptromme: "skarptromme", basstromme: "basstromme" };
const spor1 = () => ark("1", "Toni", ["vers", "refreng"].map(d => [d === "vers" ? "Vers" : "Refreng", trommedel(Object.entries(TR[d]).map(([k, m]) => [NAVNT[k], m]))]), "Spor 1, trommene. I verset slår basstromma på 1, 3 og midt mellom 3 og 4. I refrenget slår den på alle fire slag.");
const spor4 = () => ark("4", "J.", [["Vers", trinndel("vers")], ["Refreng", trinndel("refreng")]], "Spor 4: bokstavene V og H med piler, prikker og runde piler. I verset står de på 1, 3 og midt mellom 3 og 4. I refrenget står de på alle fire slag.");
// Basstab: fire strenger, G øverst. [[streng, bånd, tid i slag], …], takt på fire slag
const STR = ["G", "D", "A", "E"];
const tablinjer = (l, x0, y, b, { akk = [], takter = 4, f = S, tall = {} } = {}) => { const L = 22, B = (b - 26) / (takter * 4), xs = q => x0 + 26 + (q + .5) * B * (1 - .02); return STR.map((s, i) => TX(x0 + 6, y + i * L + 5, s, { s: 15 }) + strek(`M${x0 + 18} ${y + i * L}H${x0 + b}`, "#6b7080", 1.2)).join("") + seri(takter + 1, i => i ? strek(`M${x0 + 26 + i * 4 * B - 2} ${y}V${y + 3 * L}`, "#6b7080", 1.6) : "") + akk.map((a, i) => TX(xs(i * 4), y - 14, a, { s: 17, v: 800, f: "#a3341f" })).join("") + l.map(([s, n, q]) => { const x = xs(q), yy = y + STR.indexOf(s) * L; return R(x - 8, yy - 9, 16, 18, "#fbf9ef", 3) + TX(x, yy + 6, n, { s: 17, v: 800, f, ...tall }); }).join(""); };
const BASSV = [["E", 5], ["E", 1], ["A", 3], ["E", 3]].flatMap(([s, n], i) => [0, 2, 2.5].map(q => [s, n, i * 4 + q]));
const BASSR = [["E", 1, "D", 3], ["E", 3, "D", 5], ["E", 5, "D", 7], ["E", 5, "D", 7]].flatMap(([s, n, s2, n2], i) => [0, 1, 2, 3].flatMap(q => [[s, n, i * 4 + q], [s2, n2, i * 4 + q + .5]]));
const tabdel = (l, akk) => (x, y) => [tablinjer(l, 22, y + 34, 596, { akk, f: BL, tall: HA }), 112];
const spor2 = () => ark("2", "Kim", [["Vers", tabdel(BASSV, ["Am", "F", "C", "G"])], ["Refreng, takt 1–4", tabdel(BASSR, ["F", "G", "Am", "Am"])]], "Spor 2, basslinja i tabulatur. Verset har grunntonene A, F, C og G. Refrenget hopper i oktaver.");
const RIFFTALL = [[0, 3, 5, 3, 0], [3, 0], [7, 5, 3, 7], [5, 7, 5, 10]];
const riffdel = (x, y) => [["Am", "F", "C", "G"].map((a, i) => { const x0 = 24 + i * 148; return R(x0, y, 144, 78, "#fff", 3, 1.2, "#a9aeb8") + TX(x0 + 12, y + 24, a, { ...HA, s: 23, a: "start" }) + strek(`M${x0 + 8} ${y + 34}H${x0 + 136}`, "#d5d8de", 1) + RIFFTALL[i].map((t, k, l) => TX(x0 + 8 + (k + .5) * 128 / l.length, y + 62, t, { ...HA, s: 22 })).join(""); }).join("") + TX(30, y + 104, "Riff: 0 = A. Tell halve trinn oppover!", { ...HA, s: 19, a: "start" }), 112];
const akkdel = (x, y) => [["F", "G", "Am", "Am", "F", "G", "C", "C"].map((a, i) => R(24 + i * 74, y, 70, 38, "#fff", 3, 1.2, "#a9aeb8") + TX(59 + i * 74, y + 27, a, { ...HA, s: 23 })).join(""), 38];
const spor3 = () => ark("3", "Lo", [["Vers: akkorder og riff (to ganger)", riffdel], ["Refreng: bare akkorder", akkdel]], "Spor 3: akkordene Am, F, C og G med riffet skrevet som tall, og akkordene i refrenget.");

const tabfig = (l, akk, { takter = 4, alt = "Basslinje i tabulatur", b = 620 } = {}) => fig(b, 124, R(0, 0, b, 124, "#fbf9ef", 6, 1.6, "#9a927c") + tablinjer(l, 10, 40, b - 24, { akk, takter }), alt, 640);

/* ---------- Tavla med teoriene ---------- */
const TEORI = { A: "En melodi. H er tonen H,\nog pilene er opp og ned.", B: "En ekstra tromme. V og H er\nvenstre og høyre hånd.", C: "Lydretning. V og H er venstre\nog høyre høyttaler.", D: "Rot. J. ble aldri ferdig,\nså det mangler ingenting." };
const tavle = (stroket = "", alt) => fig(640, 306, R(0, 0, 640, 306, "#8a6a46", 10, 3) + flate(12, 12, 616, 282, ["#28493f", "#1f3a33"], 4) + TX(320, 46, "Hva er spor 4?", { s: 25, f: "#fdf6d8" }) + Object.entries(TEORI).map(([b, t], i) => { const x = 32 + (i % 2) * 298, y = 70 + Math.floor(i / 2) * 112, s = stroket.includes(b); return R(x, y, 280, 96, "none", 8, 1.8, s ? "#8fb1a4" : "#fdf6d8") + TX(x + 24, y + 37, b, { s: 25, f: "#f6c453" }) + TX(x + 46, y + 37, t, { s: 16, f: s ? "#b9cfc6" : "#fff", a: "start", v: 500 }) + (s ? strek(`M${x + 10} ${y + 86}L${x + 270} ${y + 10}`, "#ff9b84", 4) : ""); }).join(""), alt || (stroket ? `Tavla med fire teorier. Strøket: ${[...stroket].join(", ")}.` : "Tavla med fire teorier om spor 4"), 640);

/* ---------- Musikk ---------- */
const RIFF = "A4 C5:.5 D5:.5 C5 A4 | C5:2 A4:2 | E5 D5:.5 C5:.5 E5:2 | D5 E5:.5 D5:.5 G5:2";
const O = (grad, sp, f, svar, m = {}) => ({ grad, sp, f, svar, ...m });
const V2 = "<style>.b-les:has(.m6-vers) .b-dikt{display:grid;grid-template-columns:repeat(auto-fit,minmax(15em,1fr));gap:.2em 1.4em;max-width:none}.b-les:has(.m6-vers) .b-dikt p{margin:.35em 0;break-inside:avoid}</style><i class=\"m6-vers\" hidden></i>";
// En hel sang: notene, alle versene, opphavet, uttale og oversettelse, og «Slik gjør dere»
const sang = (id, { akk = true, b = 620, t, gjor, navn = "Slik gjør dere", over = true, noter = {}, foran, uten, deler } = {}) => { const s = F.SANGER[id], v = ((s.vers || []).length === 1 && s.tx ? [] : s.vers || []).map(q => q.replace(/ ?:\|/g, " (to ganger)")), nm = v.length > 1; let k = 0;
  const l = [{ les: s.t, dikt: v.length > 0, tekst: v.map(q => /^(Refreng|Omkved)/.test(q) || !nm ? q : `**${++k}.** ${q}`).join("\n\n"), av: s.o, f: (foran || "") + (uten ? "" : F.sang(id, { b, maks: 640, akk, ...noter, ...(deler ? { takter: deler[0], t: "Hør" } : {}) })) + (nm ? V2 : ""), t }];
  if (deler) { const v0 = l[0].tekst, m = l[0].dikt; l[0].tekst = ""; l[0].dikt = false; l[0].f = l[0].f.replace(V2, ""); deler.slice(1).forEach(d => l.push({ f: F.sang(id, { b, maks: 640, akk, ...noter, takter: d }) })); if (m) l.push({ les: nm ? "Versene" : "Teksten", dikt: true, tekst: v0, f: nm ? V2 : "" }); }
  if (over && (s.oversatt || s.uttale)) l.push({ f: `<div style="font-size:.94em">${F.sangtekst(id, { vers: [], uttale: true, oversatt: true, tittel: false }).replace('class="sangtekst"', 'class="sangtekst" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(14em,1fr));gap:.4em 1.4em;align-items:start;max-width:none"')}</div>` });
  if (gjor) l.push({ gjor, navn }); return l; };
const tommelinjer = (n = 2, takter = 4, o = {}) => { const e = F.noter(Array(takter).fill("r:4").join(" | "), { takt: "4/4", b: 620, maks: 640, tom: true, ...o }); return Array(n).fill(e).join(""); };
const tommeruter = (rader, takter = 1, o = {}) => F.trommer(Object.fromEntries(rader.map(r => [r, ".".repeat(16 * takter)])), o);
return { S, BL, rd, esk, P, R, C, E, G, TX, HA, strek, pil, fig, inn, seri, flate, FOLK, hode, byste, gjeng, maskin, kofferten, ark, spor1, spor2, spor3, spor4, tegnR, TRINN, STED, TR, tablinjer, BASSV, BASSR, tabfig, tavle, RIFF, RIFFTALL, O, sang, tommelinjer, tommeruter };
};
const V = () => { const b = BOKER["musikk-6"]; return b.v || (b.v = lag()); };
/* ---------- Forsiden ---------- */
const forsida = () => { const { S, P, R, C, E, G, TX, HA, strek, fig, flate, maskin, byste, seri } = V();
  const papir = (x, y, v, s, i) => G(x, y, s, R(-80, -56, 160, 112, "#fbf9ef", 4, 2.4, "#9a927c") + R(-80, -56, 160, 18, "#c7d0dc", 4) + i, v);
  return fig(1000, 880, flate(0, 0, 1000, 880, ["#1f2745", "#33406f", "#c86a4a"], 26) + seri(4, i => strek(`M0 ${300 + i * 46}C240 ${220 + i * 46} 420 ${420 + i * 30} 1000 ${190 + i * 58}`, ["#f6c453", "#ef8354", "#7cc6bd", "#ffffff"][i], i === 3 ? 7 : 9, i === 3 ? 'stroke-dasharray="4 26"' : 'opacity=".85"'))
    + papir(170, 170, -14, 1.35, seri(16, i => R(-72 + i * 9, -20, 7, 12, i % 4 ? "#dfe4ea" : "#ef8354") + R(-72 + i * 9, 0, 7, 12, i % 8 === 4 ? "#ef8354" : "#dfe4ea")) + TX(0, 46, "1", { ...HA, s: 26 })) + papir(422, 124, 7, 1.25, seri(4, i => strek(`M-66 ${-22 + i * 13}H66`, "#6b7080", 1.6)) + TX(-30, 22, "5", { ...HA, s: 20 }) + TX(16, 8, "3", { ...HA, s: 20 }) + TX(0, 48, "2", { ...HA, s: 26 })) + papir(650, 156, -6, 1.25, TX(-42, 0, "Am", { ...HA, s: 28 }) + TX(30, 0, "F", { ...HA, s: 28 }) + TX(0, 46, "3", { ...HA, s: 26 })) + papir(856, 196, 13, 1.4, TX(0, 24, "?", { ...HA, s: 76 }))
    + E(500, 846, 470, 40, "#1b1f38", 0, S, 'opacity=".45"') + byste("alma", 150, 640, 2.3) + byste("milan", 850, 640, 2.3) + byste("idris", 310, 560, 2.2) + byste("hedda", 690, 560, 2.2) + byste("teo", 500, 530, 2.2)
    + P("M190 690H810V820Q810 850 780 850H220Q190 850 190 820Z", "#6d5439", 5) + R(214, 706, 572, 130, "#a45456", 10, 3) + maskin(286, 640, 1.3), "Fem elever rundt en koffert med en gammel trommemaskin. Fire papirark svever over dem, og på det siste er det et spørsmålstegn."); };

const ORD = {
  "ABAB": "Rimmønster der annenhver linje rimer. I AABB rimer linje 1 og 2, og linje 3 og 4.", "akkord": "Tre eller flere toner som klinger sammen.", "andrestemme": "En stemme som synges sammen med melodien, ofte en ters under eller over.",
  "arrangement": "Planen for hvem som spiller hva i en låt, og når.", "backbeat": "Sterke slag på 2 og 4, oftest på skarptromma.", "basslinje": "Rekken av dype toner som bassen spiller.", "beat": "Trommemønsteret eller grunnrytmen i en låt.",
  "besifring": "Bokstaver og tall over melodien som sier hvilke akkorder som skal spilles.", "blues": "Musikkform fra svarte amerikanere i sørstatene i USA, ofte med tolv takter i hver runde.", "blåtoner": "Toner som ligger litt lavt, for eksempel tersen og septimen i blues.",
  "bordun": "En lang tone som klinger under melodien hele tiden.", "bpm": "Slag per minutt. Tallet sier hvor fort musikken går.", "bro": "En del av en låt som er annerledes enn resten, ofte før siste refreng.", "bånd": "Metallstripene på halsen til en gitar eller bass. Hvert bånd er ett halvt trinn.",
  "clave": "Et rytmemønster på fem slag som holder sammen mye musikk fra Cuba. Også navnet på de to trestykkene det spilles på.", "cover": "En ny innspilling av en låt noen andre har laget eller gjort kjent.", "disco": "Dansemusikk fra 1970-årene med basstromme på alle fire slag.",
  "dur": "Skala eller akkord med stor ters. Mange synes dur klinger lyst.", "ekko": "Lyd som kommer tilbake som tydelige gjentakelser.", "EQ": "Verktøy som gjør de dype, de midterste eller de lyse delene av en lyd sterkere eller svakere.",
  "fader": "Glider på en mikser som stiller styrken til ett spor.", "fill": "En liten trommefigur som fører fra én del av låta til den neste.", "four on the floor": "Basstromme på alle fire slag i takten.", "F-nøkkel": "Notenøkkel for dype toner. De to prikkene står rundt linja for F.",
  "fører": "Den i et par som foreslår retning og figurer i dansen.", "følger": "Den i et par som svarer på det føreren foreslår.", "gangtoner": "Toner som bygger bro mellom to akkordtoner.", "groove": "Et mønster i trommer og bass som gjentas og får kroppen til å ville bevege seg.",
  "grunntone": "Tonen en skala eller akkord har navn etter.", "halvt trinn": "Avstanden til den aller nærmeste tangenten, hvit eller svart.", "hook": "Den biten av en låt som setter seg fast i hodet.", "improvisere": "Å finne på musikk mens du spiller den.",
  "inntelling": "Tellingen som viser tempoet før alle begynner.", "intervall": "Avstanden mellom to toner.", "jazz": "Musikk som vokste fram blant svarte musikere i New Orleans omkring 1900, med mye improvisasjon.",
  "kanon": "Sang der flere grupper synger det samme, men begynner etter hverandre.", "klang": "Lyden av et rom som henger igjen etter at tonen er slutt. Også det som gjør at instrumenter låter ulikt.", "klipping": "Stygg, skurrende lyd fordi signalet er for sterkt for utstyret.",
  "komp": "Det bandet spiller under melodien eller soloen.", "kraftakkord": "Bare grunntone og kvint. Kalles også power chord.", "kvart": "Intervall på fire tonenavn, fem halve trinn.", "kvint": "Intervall på fem tonenavn, sju halve trinn.",
  "lindy hop": "Pardans som ble til i Harlem i New York omkring 1928.", "loop": "Et lydklipp som går i ring.", "maqam": "Tonesystem i arabisk musikk. Noen av tonene ligger mellom tangentene på pianoet.", "moll": "Skala eller akkord med liten ters. Mange synes moll klinger mørkt.",
  "mono": "Lyd i bare én kanal. Alle høyttalere spiller det samme.", "motiv": "En kort musikalsk idé på noen få toner.", "mime": "Å bevege munnen som om man synger, mens et opptak spilles.", "nasjonalromantikk": "Kunst på 1800-tallet som brukte folkemusikk, natur og sagn for å vise fram et land.", "oktav": "Intervall på åtte tonenavn, tolv halve trinn. De to tonene har samme navn.",
  "one drop": "Trommemønster i reggae der slag 1 er tomt, og tyngden ligger på 3.", "opphavsrett": "Loven som sier at den som har laget et verk, bestemmer over det.", "ostinat": "Et kort mønster som gjentas mange ganger.",
  "panorering": "Å plassere en lyd mellom venstre og høyre høyttaler.", "pentaton": "Skala med fem toner.", "polyrytme": "To eller flere ulike rytmer som går samtidig.", "programmusikk": "Musikk uten ord som skildrer noe, for eksempel en elv eller en storm.", "raga": "I indisk musikk: et sett av toner, vendinger og en stemning som musikeren improviserer over.",
  "refreng": "Den delen av låta som kommer igjen med samme tekst.", "remiks": "En ny utgave av en låt, laget av sporene i det gamle opptaket.", "riff": "Et kort melodimønster som gjentas og kjennetegner låta.", "rubato": "Å strekke og skynde på tempoet litt for å gi uttrykk.",
  "rytmeseksjon": "Instrumentene som holder pulsen og akkordene sammen: trommer, bass og ofte gitar og tangenter.", "sample": "En bit av et opptak som brukes i ny musikk.", "sekvens": "Et motiv som gjentas høyere eller lavere.", "septim": "Intervall på sju tonenavn. En liten septim gjør C til C7.",
  "skala": "Toner i rekkefølge fra grunntone til grunntone.", "skeiv takt": "Takt der slagene er ulikt lange, for eksempel 2 + 2 + 3.", "sekst": "Intervall på seks tonenavn, åtte eller ni halve trinn.", "sekund": "Intervall på to tonenavn, ett eller to halve trinn.", "samtykke": "Å si ja til noe, frivillig og på forhånd. Den som har sagt ja, kan ombestemme seg.", "spor": "Ett av flere lag i et opptak. Hvert instrument har gjerne sitt eget.",
  "stereo": "Lyd i to kanaler, én til venstre og én til høyre.", "stereotypi": "Et forenklet bilde av en gruppe mennesker, som om alle i gruppa var like.", "storband": "Stort jazzband med saksofoner, trompeter, tromboner og rytmeseksjon.", "storyboard": "Tegnet plan for en film, bilde for bilde.",
  "svingte åttedeler": "Åttedeler der den første er lengre enn den andre.", "synkope": "Trykk på et sted der du ikke venter det, for eksempel mellom slagene.", "tabulatur": "Linjer for strengene og tall for båndene. Kalles tab.", "tala": "I indisk musikk: en rytme som går i ring.",
  "ters": "Intervall på tre tonenavn. Stor ters er fire halve trinn, liten ters er tre.", "tolvtaktersblues": "Fast rekke på tolv takter med tre akkorder.", "transponere": "Å flytte en melodi med akkorder til en annen grunntone.", "treklang": "Akkord med tre toner: grunntone, ters og kvint.", "unisont": "Når alle synger eller spiller den samme melodien.", "vers": "Delen av låta der teksten er ny hver gang, mens melodien er den samme.",
  "utsnitt": "Det kameraet tar med i bildet.", "walking bass": "Basslinje i jazz med én tone på hvert slag, som om bassen går tur."
};

bok("musikk-6", {
  navn: "Musikk 6", under: "Det fjerde sporet", fag: ["musikk"], trinn: 6, sett: ["musikk-7"], tegn: ["musikk", "sanger", "instrumenter", "musikkliv"],
  om: "Fem i 6A kjøper en gammel trommemaskin på loppemarked. I kofferten ligger en låt fra 1980-årene, skrevet på fire papirark. Tre av dem kan spilles med en gang. Det fjerde er fullt av tegn ingen skjønner. Hvem laget det, og hva mangler?\n\nUnderveis lærer du skalaer, akkorder, bass og groove. Du lager egne låter, klipper i lyd og danser swing og salsa. Og du kan løse gåten før klassen gjør det.",
  forside: forsida,
  bruk: "Boka er både lærebok og låtbok. Les, spill og syng, og løs oppgavene etterpå. Du trenger ikke dyrt utstyr. Bord, lår, stemme og et ark med tegnet klaviatur kommer du langt med.\n\nPå nettsiden kan du høre notene, trommene og sangene. I papirboka står det alltid hva du skal lytte etter, så du kan høre etter når noen spiller.\n\nTonen etter A heter **H** i Norge. Halvtonen under heter **B**. I mange andre land heter de B og B♭. Det møter du på nettet og i engelske sangbøker.\n\nLauvsund, Kvarts 4 og folkene i fortellingen er funnet på. Musikken, historien og artistene ellers er virkelige. Bakerst, i kapittel 8, står skalaene, intervallene, akkordene og grepene samlet.",
  ord: ORD
}, () => { const { kofferten, gjeng, tavle, spor1, spor2, spor3, spor4, RIFF, O, sang, tommelinjer, fig, TX, R, C, P, strek, seri, S, HA } = V();
// Trinnene i en skala som trapp: tonenavn, og hele og halve trinn imellom
const trapp = (toner, trinn, alt, gr = "#f6c453") => { const B = 68, H = [0]; trinn.forEach(t => H.push(H[H.length - 1] + t)); const h = H[H.length - 1] * 13 + 60; return fig(B * toner.length + 8, h + 30, toner.map((t, i) => R(4 + i * B, h - H[i] * 13 - 34, B - 2, H[i] * 13 + 34, i === 0 || i === toner.length - 1 ? gr : "#cfdcef", 3, 1.4) + TX(3 + (i + .5) * B, h - H[i] * 13 - 11, t, { s: 20, v: 800 })).join("") + trinn.map((t, i) => TX(4 + (i + 1) * B, h + 22, t === 1 ? "½" : t === 2 ? "1" : "1½", { s: 18, f: t === 1 ? "#b03422" : S })).join(""), alt, 560); };
return [
/* ================= 1 ================= */
{ navn: "Riffet i kofferten", f: kofferten(), laer: ["bygge skalaer i dur, moll og pentaton fra ulike grunntoner", "sette navn på avstanden mellom to toner", "lese besifring og bygge akkordene selv", "bruke skalaer og akkorder til å tolke et musikkark"],
  inn: [
    `Lørdag 5. september 2026 er det loppemarked på skolen i Lauvsund. Klokka er fem på tre, og det meste er solgt. Under bordet med ødelagte lamper står en brun koffert. På lapper det står *Siste rest: 50 kr*.

– Den sto på loftet i gamle Kjelleren, sier mannen bak bordet. – Ungdomsklubben, vet du. De stengte i 1990. Ingen har åpnet den siden.

Alma har trettiåtte kroner. Hedda har tolv.`,
    { f: gjeng(), stor: true, t: "Fem elever i 6A og musikklæreren deres. Bandet har øvd siden i vår, men har ikke noe navn. Fra i dag heter det Siste rest." },
    `På musikkrommet åpner de lokket. Der ligger en grå maskin med fire store knapper. *Kvarts 4*, står det, og *4 spor*. Teo setter i støpselet. Det lyser et rødt lys, og så skjer det ingenting.

– Det er en trommemaskin, sier læreren Eskil. – Du legger inn musikken rute for rute, ett lag om gangen. Hvert lag er et **spor**. Men minnet er tomt. Batteriet døde sikkert for tretti år siden.

Milan løfter ut maskinen. Under den ligger fire ark.`,
    { f: spor1(), stor: true, t: "Spor 1. Kryssene er trommeslag." },
    `– Noen har skrevet ned hele låta! sier Idris. – Dette er trommer. Det kan jeg spille *nå*.

Spor 2 er bass. Spor 3 er akkorder og et riff. Og så er det spor 4.`,
    { f: spor4(), stor: true, t: "Spor 4. Ingen på musikkrommet har sett noe slikt før." },
    `Alma snur arket opp ned. Det hjelper ikke. Inni lokket finner Hedda en gul lapp med samme håndskrift:`,
    { regel: "Hei!\n\nKassetten kan dere beholde. **Send arkene!**\n\nJ.", navn: "Lappen i lokket" },
    `– Hvem *er* J.? spør Hedda. – Og hvem sier nei takk til en kassett?

Eskil peker på kalenderen. Lørdag 12. desember er det konsert i kulturhuset, og Siste rest har fått ti minutter. – Da har dere fjorten uker på å finne ut hva dette er, sier han.

De skriver fire teorier på tavla.`,
    { f: tavle(), t: "Hvilken teori tror du på? Se på spor 4 en gang til før du svarer. Du kan løse gåten før klassen gjør det." }
  ],
  del: [
  { navn: "Skalaer", ferd: ["mu6-skalaer"], km: "KM13723", antall: [2, 1, 2, 2, 2], inn: [
    `De begynner med det de kanskje kan klare. På spor 3 står det bokstaver, og under dem står det tall: *0 3 5 3 0*. Nederst har noen skrevet: *0 = A. Tell halve trinn oppover!*`,
    { f: spor3(), stor: true, t: "Spor 3. Tallene i verset er et riff, en kort melodi som gjentas." },
    `For å lese tallene må du vite hva et halvt trinn er.

### Hele og halve trinn

Se på et klaviatur. Går du fra én tangent til den aller nærmeste, hvit eller svart, har du gått ett **halvt trinn**. To halve trinn er ett **helt trinn**. Fra C til D er det et helt trinn, for det ligger en svart tangent imellom. Fra E til F er det bare et halvt. Det samme gjelder fra H til C.`,
    { f: F.klaver({ fra: "C4", til: "C5", navn: true, merk: ["E4", "F4", "B4", "C5"] }), t: "To steder mangler den svarte tangenten: mellom E og F, og mellom H og C. Der er det halve trinn mellom to hvite." },
    `En **skala** er toner i rekkefølge, fra en tone og opp til den neste med samme navn. Den første tonen er **grunntonen**, og den gir skalaen navn. Det er ikke grunntonen alene som avgjør hvordan skalaen klinger, men mønsteret av hele og halve trinn.

### Dur

Durskalaen har dette mønsteret: **1 – 1 – ½ – 1 – 1 – 1 – ½**. Begynner du på C, får du bare hvite tangenter.`,
    { f: trapp(["C", "D", "E", "F", "G", "A", "H", "C"], [2, 2, 1, 2, 2, 2, 1], "C-durskalaen som trapp. De halve trinnene er mellom E og F og mellom H og C."), t: "C-dur som trapp. De lave trinnene er de halve." },
    `Begynner du på en annen tone, må du bruke svarte tangenter for å få det samme mønsteret. Et kryss (♯) hever tonen et halvt trinn, og navnet får *-iss* til slutt: F blir Fiss. En ♭ senker tonen et halvt trinn, og navnet får *-ess*: D blir Dess. E blir Ess, A blir Ass, og H blir B.`,
    { eks: "Bygg durskalaen fra G.", los: ["Mønsteret er 1 – 1 – ½ – 1 – 1 – 1 – ½. Fra G går vi et helt trinn til A og et helt til H.", "Så et halvt trinn: fra H til C.", "Så tre hele: fra C til D, fra D til E, og fra E til … ikke F! Det er bare et halvt trinn. Et helt trinn fra E er Fiss.", "Til slutt et halvt trinn fra Fiss til G. G-dur er G, A, H, C, D, E, Fiss, G."], f: F.klaver({ fra: "F4", til: "A5", navn: true, merk: ["G4", "A4", "B4", "C5", "D5", "E5", "F#5", "G5"] }) },
    { feil: "G-dur er G, A, H, C, D, E, Gess, G.", rett: "Fiss og Gess er samme tangent, men en skala bruker hver bokstav én gang. Etter E kommer en F, altså Fiss." },
    `### Moll

Mollskalaen har mønsteret **1 – ½ – 1 – 1 – ½ – 1 – 1**. Fra A blir det bare hvite tangenter: A, H, C, D, E, F, G, A. Mange synes at moll klinger mørkere eller mer alvorlig enn dur. Men det er ikke en regel. Det finnes glade låter i moll og triste låter i dur. Tempo, rytme og tekst betyr minst like mye.`,
    { f: trapp(["A", "H", "C", "D", "E", "F", "G", "A"], [2, 1, 2, 2, 1, 2, 2], "A-mollskalaen som trapp. De halve trinnene er mellom H og C og mellom E og F."), t: "A-moll som trapp. Sammenlign med C-dur: De to halve trinnene har flyttet seg." },
    `Har du lagt merke til noe? C-dur og a-moll har akkurat de samme sju tonene. Forskjellen er hvilken tone som kjennes som *hjemme*. Hver durskala har en slik mollskala, og du finner den tre halve trinn under. G-dur hører sammen med e-moll.`,
    { eks: "Bygg mollskalaen fra D, og finn ut hvilken durskala den hører sammen med.", los: ["Mønsteret er 1 – ½ – 1 – 1 – ½ – 1 – 1. Et helt trinn fra D er E, og et halvt trinn fra E er F.", "Så to hele: F til G og G til A.", "Så et halvt trinn fra A. Det er den svarte tangenten rett over A. Neste bokstav er H, og en senket H heter B.", "Til slutt to hele: B til C og C til D. D-moll er D, E, F, G, A, B, C, D.", "Durskalaen ligger tre halve trinn over: D–Ess–E–F. D-moll hører sammen med F-dur."], f: F.klaver({ fra: "C4", til: "E5", navn: true, merk: ["D4", "E4", "F4", "G4", "A4", "Bb4", "C5", "D5"] }) },
    `### Pentaton: fem toner

*Penta* betyr fem på gresk. En **pentaton** skala har fem toner, og ingen av dem ligger et halvt trinn fra hverandre. Derfor skurrer det sjelden, og derfor passer den så godt når du skal finne på noe selv. Slike skalaer brukes over hele verden, i folkesanger, blues, rock og pop.`,
    { tab: [["Skala", "Toner fra C", "Toner fra A"], ["dur", "C D E F G A H", "A H Ciss D E Fiss Giss"], ["moll", "C D Ess F G Ass B", "A H C D E F G"], ["durpentaton", "C D E G A", "A H Ciss E Fiss"], ["mollpentaton", "C Ess F G B", "A C D E G"]], t: "Ta dur, og stryk tone nummer 4 og 7. Da har du durpentaton. Ta moll, og stryk nummer 2 og 6. Da har du mollpentaton." },
    { eks: "Lag mollpentaton fra D.", los: ["Begynn med hele mollskalaen: 1 D, 2 E, 3 F, 4 G, 5 A, 6 B, 7 C.", "Stryk nummer 2 og nummer 6. E og B går ut.", "Igjen står D, F, G, A, C.", "Sjekk: Ligger noen av dem et halvt trinn fra hverandre? D–F er tre halve, F–G to, G–A to, A–C tre og C–D to. Det stemmer."] },
    `C-durpentaton og a-mollpentaton har også de samme tonene: C, D, E, G og A.

Nå kan Teo lese tallene. 0 er A. Tre halve trinn over A er C. Fem over A er D.`,
    { tenk: "Regn ut resten: Hvilke toner er 7 og 10? Skriv av tallene fra spor 3, og sett tonenavnet under hvert tall. Hvilken skala er riffet laget av?", svar: "7 er E, og 10 er G. Takt 1: A C D C A. Takt 2: C A. Takt 3: E D C E. Takt 4: D E D G. Riffet bruker A, C, D, E og G. Det er a-mollpentaton.", f: F.klaver({ fra: "A4", til: "A5", navn: true }) },
    { gjor: "1. Fire elever legger a-mollpentaton på klokkespill, tangenter eller gitar: A, C, D, E, G.\n2. To spiller A og E som et jevnt teppe, ett slag hver.\n3. De to andre finner på hver sin melodi på fire takter. Begynn og slutt på A.\n4. Prøv det samme med C som hjemmetone. Begynn og slutt på C, og la teppet være C og G. Hva skjedde med stemningen?", navn: "To hjem, samme toner" },
    ...sang("amazing_grace", { t: "Hele melodien er durpentaton fra G. Finn ut om det stemmer: Tonene skal være G, A, H, D og E.", gjor: "1. Syng melodien på «no» først, så alle hører hvor den går.\n2. Den er i tre. Kjenn ett tungt slag og to lette i hver takt.\n3. La noen holde G og D som en lang bordun under. Det passer hele veien, fordi melodien er pentaton.\n4. Teksten er kristen. Synger dere ikke den, kan dere nynne eller spille." }),
    { visste: "John Newton, som skrev teksten, var kaptein på skip som fraktet slaver. Seinere ble han prest og skrev mot slavehandelen. I USA ble sangen viktig også for folk som var etterkommere av slaver. En og samme sang kan bety svært ulike ting for dem som synger den." }
  ], oppg: [
    O(1, "Hva heter tonen et halvt trinn over E? Og et halvt trinn over H?", "", "F og C."),
    O(2, "Skriv mønsteret for dur og mønsteret for moll med hele og halve trinn. Hvor er forskjellen på de tre første trinnene?", "", "Dur: 1–1–½–1–1–1–½. Moll: 1–½–1–1–½–1–1. I dur kommer det halve trinnet som nummer tre, i moll som nummer to. Derfor er tone 3 lavere i moll.", { linjer: 3 }),
    O(3, "Bygg mollskalaen fra E. Bruk mønsteret, og skriv tonene.", "", "E, Fiss, G, A, H, C, D, E."),
    O(4, "Lag et riff på fire takter i a-mollpentaton. Skriv det med tall slik Lo gjorde: 0 = A, og tell halve trinn. Bytt ark med en annen, og spill riffet til hverandre.", "", "Bare tallene 0, 3, 5, 7, 10 og 12 passer. Hører du noe annet enn det som var ment, sjekk tellingen: C er 3, D er 5, E er 7, G er 10.", { linjer: 3 }),
    O(5, "Mollpentaton fra A har tallene 0, 3, 5, 7 og 10. Finn tonene i mollpentaton fra E, og forklar hvorfor en gitarist kan bruke de samme tallene fra alle grunntoner.", "", "E, G, A, H, D. Tallene måler avstander i halve trinn. Avstandene i skalaen er like uansett hvor du begynner.", { linjer: 3 })
  ] },
  { navn: "Intervaller", ferd: ["mu6-intervaller"], km: "KM13723", antall: [1, 2, 2, 1, 2], inn: [
    `Teo spiller riffet fra begynnelsen. Fra A til C, videre til D, og ned igjen.

– Det hopper, sier Hedda. – Kan vi ikke bare si hvor langt?

Det kan vi. Avstanden mellom to toner heter et **intervall**, og hvert intervall har et navn. Navnet kommer av hvor mange tonenavn du teller. Du teller med både den første og den siste. Fra C til E teller du C, D, E. Det er tre, så intervallet er en **ters**.`,
    { tab: [["Intervall", "Tonenavn", "Halve trinn", "Fra C", "Slik begynner"], ["prim", "1", "0", "C–C", "«Bæ, bæ, lille lam»"], ["sekund", "2", "1 eller 2", "C–D", "«Fader Jakob»"], ["ters", "3", "3 eller 4", "C–E", "«When the Saints»"], ["kvart", "4", "5", "C–F", "«Amazing Grace»"], ["kvint", "5", "7", "C–G", "«Blinke, blinke, stjerne liten» (3. tone)"], ["sekst", "6", "8 eller 9", "C–A", "«My Bonnie»"], ["septim", "7", "10 eller 11", "C–H", "ikke lett å synge"], ["oktav", "8", "12", "C–C", "bassen i disco"]], t: "En sang du kan godt, er den beste hjelpen til å huske et intervall." },
    { f: F.noter("C4 C4 | C4 D4 | C4 E4 | C4 F4 | C4 G4 | C4 A4 | C4 B4 | C4 C5", { takt: "2/4", b: 640, maks: 640, tekst: "prim _ se- kund ters _ kvart _ kvint _ sekst _ sep- tim ok- tav" }), t: "Alle intervallene fra C. For hvert steg flytter den øverste noten seg én plass opp." },
    `### Stor og liten

To terser kan være ulikt store. C–E er fire halve trinn, og det er en **stor ters**. A–C er tre halve trinn, og det er en **liten ters**. Den lille forskjellen er grunnen til at C-dur og c-moll klinger så ulikt. Også sekunder, sekster og septimer finnes i stor og liten utgave.

Kvarten og kvinten kaller vi *rene*. En ren kvart er alltid fem halve trinn, en ren kvint er alltid sju. Mellom F og H er det seks halve trinn. Det kalles tritonus, og det klinger spent og uferdig.`,
    { rad: [{ f: F.klaver({ fra: "C4", til: "G4", navn: true, merk: ["C4", "E4"] }), t: "**Stor ters:** C–E, fire halve trinn." }, { f: F.klaver({ fra: "A4", til: "E5", navn: true, merk: ["A4", "C5"] }), t: "**Liten ters:** A–C, tre halve trinn." }] },
    { eks: "Hva heter intervallet fra D opp til B (norsk B, tonen under H)?", los: ["Tell tonenavnene: D, E, F, G, A, B. B regnes som en H med ♭ foran, så det blir seks navn. Det er en sekst.", "Tell de halve trinnene: D–Ess–E–F–Fiss–G–Ass–A–B. Det er åtte.", "En sekst på åtte halve trinn er en liten sekst."] },
    { eks: "Hvilken tone ligger en stor ters *under* G?", los: ["En ters er tre tonenavn. Tell nedover: G, F, E. Tonen må hete noe med E.", "En stor ters er fire halve trinn: G–Fiss er ett, Fiss–F er to, F–E er tre, E–Ess er fire.", "Tonen er Ess. Hadde vi stoppet på E, var det en liten ters."] },
    { feil: "Fra C til G er det fire steg, så det er en kvart.", rett: "Tell tonene, ikke mellomrommene: C, D, E, F, G. Det er fem, altså en kvint." },
    `### Intervallene i riffet

Nå kan vi svare Hedda. Et intervall har det samme navnet enten melodien går opp eller ned.`,
    { f: F.noter("A4 C5:.5 D5:.5 C5 A4 | C5:2 A4:2", { takt: "4/4", b: 460, maks: 500, navn: true }), t: "Takt 1 og 2 i riffet. A–C er en liten ters opp, C–D en stor sekund opp, D–C en stor sekund ned, og C–A en liten ters ned." },
    `Riffet er altså bare små steg og små hopp. Det er en av grunnene til at det er lett å huske.

### Intervaller du kjenner igjen

Kvinten er åpen og stødig. Gitaristen bruker den i en **kraftakkord**, som bare er grunntone og kvint. Der er det ingen ters, så akkorden er verken dur eller moll.

Oktaven er så lik at de to tonene har samme navn. Når alle i klassen synger den samme melodien, synger noen gjerne en oktav under de andre uten å tenke over det. Den dype tonen svinger nøyaktig halvparten så fort som den lyse.

Se på refrenget i spor 2, bassarket. Det spretter mellom to steder på halsen hele tiden. Hvert sprett er en oktav.`,
    { f: F.noter("F2:.5 F3:.5 F2:.5 F3:.5 F2:.5 F3:.5 F2:.5 F3:.5 | G2:.5 G3:.5 G2:.5 G3:.5 G2:.5 G3:.5 G2:.5 G3:.5", { takt: "4/4", nokkel: "f", b: 520, maks: 560, akk: ["F", "", "", "", "", "", "", "", "G"] }), t: "De to første taktene i refrenget: oktaver på F og på G." },
    { gjor: "1. Én synger eller spiller en tone. Den andre skal finne tersen over, så kvinten, så oktaven.\n2. Hjelp øret: Syng begynnelsen av sangen fra tabellen inni deg.\n3. Bytt. Etter fem riktige kan dere prøve nedover.", navn: "Intervallsjakk for to" },
    ...sang("greensleeves", { deler: [[1, 8], [9, 16]], t: "Melodien har ingen tekst her. Den begynner med en liten ters, A–C. Noter med prikk er halvannen gang så lange.", gjor: "1. Takten er 6/8: to store gyng i hver takt, og hvert gyng har tre åttedeler. Gyng med kroppen før dere spiller.\n2. Del melodien i to: Takt 1–8 er rolige, takt 9–16 begynner høyt oppe.\n3. Let etter terser: A–C opp i begynnelsen og igjen fra takt 4 til takt 5, og D–H og H–G ned i takt 2.\n4. Bassgruppa spiller grunntonen i akkorden på det første slaget i hver takt." })
  ], oppg: [
    O(1, "Tell tonenavnene, og skriv hva intervallet heter: a) C–F b) D–F c) G–A d) A–A en oktav over", "", "a) kvart b) ters c) sekund d) oktav"),
    O(2, "Riffet i takt 3 begynner med E–D–C–E. Hva heter hvert av de tre intervallene?", "", "E–D er en sekund, D–C er en sekund, og C–E er en ters (stor)."),
    O(3, "Er tersen stor eller liten? Tell halve trinn: a) D–F b) F–A c) E–G d) G–H", "", "a) liten (3) b) stor (4) c) liten (3) d) stor (4)"),
    O(4, "En kvart og en kvint etter hverandre blir en oktav. Vis det med halve trinn, og gi et eksempel fra C.", "", "5 + 7 = 12 halve trinn, og det er en oktav. Fra C: C–F er en kvart, og F–C er en kvint.", { linjer: 2 }),
    O(4, "Finn begynnelsen på tre sanger du kan. Hva heter det første intervallet i hver av dem?", "", "Svarene varierer. Syng de to første ulike tonene, finn dem på et klaviatur, og tell tonenavnene.", { linjer: 3 }),
    O(5, "Lo skrev riffet med tall som teller halve trinn. Skriv de fem tallene 3, 5, 7, 10 og 12 som intervaller fra A.", "", "3 er liten ters (A–C), 5 er kvart (A–D), 7 er kvint (A–E), 10 er liten septim (A–G), 12 er oktav (A–A).", { linjer: 3 })
  ] },
  { navn: "Besifring og akkorder", ferd: ["mu6-besifring"], km: "KM13723", antall: [1, 1, 2, 1, 2], inn: [
    `Over tallene på spor 3 står det bokstaver: *Am*, *F*, *C*, *G*. Det kalles **besifring**. Du møter den i nesten alle sangbøker. Bokstavene sier hvilken akkord som passer, men ikke hvordan du skal spille den. Det bestemmer du.

### Slik bygger du en treklang

En **akkord** er tre eller flere toner som klinger sammen. Den vanligste typen heter treklang. Den har **grunntone**, **ters** og **kvint**. Ta grunntonen, hopp over ett tonenavn, ta neste, hopp over ett til, og ta neste. Fra C blir det C, E, G. Fra A blir det A, C, E.

- Bare en stor bokstav betyr **dur**: grunntone, fire halve trinn opp, tre halve trinn opp.
- En liten *m* etter bokstaven betyr **moll**: grunntone, tre halve trinn opp, fire halve trinn opp.`,
    { rad: [{ f: F.klaver({ fra: "A4", til: "G5", navn: true, merk: ["A4", "C5", "E5"] }), t: "**Am:** A C E" }, { f: F.klaver({ fra: "F4", til: "E5", navn: true, merk: ["F4", "A4", "C5"] }), t: "**F:** F A C" }] },
    { rad: [{ f: F.klaver({ fra: "C4", til: "B4", navn: true, merk: ["C4", "E4", "G4"] }), t: "**C:** C E G" }, { f: F.klaver({ fra: "G4", til: "F5", navn: true, merk: ["G4", "B4", "D5"] }), t: "**G:** G H D" }], t: "De fire akkordene i verset. Tonene kan stå i hvilken rekkefølge og hvilken oktav du vil. C E G og E G C er begge akkorden C." },
    { eks: "Hvilke toner er i D, og hvilke er i Dm?", los: ["Navnene er D, F og A i begge. Vi sjekker tersen.", "Dur trenger fire halve trinn: D–Ess–E–F–Fiss. Akkorden D er D, Fiss, A.", "Moll trenger tre: D–Ess–E–F. Akkorden Dm er D, F, A.", "Kvinten er A i begge. Bare tersen skiller dur fra moll."] },
    `### Tall og skråstreker

Noen ganger står det mer etter bokstaven.

- **C7** er C med en tone til: den lille septimen, B. Akkorden er C, E, G, B. Den er spent og vil videre, ofte til F.
- **G7** er G, H, D og F. Den vil gjerne til C.
- **Cmaj7** er C, E, G og H, med stor septim. Den er mykere, og er vanlig i jazz og rolig pop.
- **C/E** betyr at akkorden er C, men at bassen spiller E. Du leser den «C med E i bassen».`,
    { eks: "Hvilke toner er i E7?", los: ["Begynn med akkorden E. Fire halve trinn over E er Giss: E–F–Fiss–G–Giss. Tre til er H: Giss–A–B–H.", "Tallet 7 gir en liten septim, ti halve trinn over grunntonen. Snarvei: Gå en oktav opp og to halve trinn ned. Fra E til Ess til D.", "E7 er E, Giss, H, D. Den vil gjerne til A eller Am, og det hører du i «Vinden blåser» i kapittel 2."] },
    { regel: "Bokstaven alene er dur, *m* er moll, *7* er en liten septim til, og tonen etter skråstreken er basstonen.", navn: "Slik leser du besifring" },
    { visste: "Kommer besifringen fra et engelsk nettsted, betyr **B** det vi kaller H, og **B♭** det vi kaller B. *Bm* på engelsk er altså Hm på norsk. Står det både B og H i den samme sangen, er den skrevet på norsk måte. Står det B♭, er den skrevet på engelsk måte.", navn: "Pass på B og H" },
    `### Hvilken akkord passer?

Når du skal sette akkorder til en melodi, begynner du med tonene på de tunge slagene. Er de A og C, passer Am eller F, for begge har A og C. Prøv dem, og hør hvilken som gir den stemningen du vil ha. Tonene på de lette slagene trenger ikke være med i akkorden.`,
    { eks: "Sett akkorder til melodien. Velg mellom C, F, G og Am.", f: F.noter("E4 G4 C5 G4 | A4 G4 F4 A4 | B4 A4 G4 D4 | C4:4", { takt: "4/4", b: 560, maks: 600, navn: true }), los: ["Fire slag i takten har de tunge på 1 og 3. I takt 1 er det E og C. Både C (C E G) og Am (A C E) har begge. Melodien har G på 2 og 4 også, og da passer C best.", "Takt 2 har A på slag 1 og F på slag 3. F (F A C) har begge.", "Takt 3 har H og G. G (G H D) har begge. A-en på slag 2 er bare på gjennomreise.", "Takt 4 er en lang C. F, Am og C har den alle, men melodien skal slutte. C er hjemme.", "Svaret er C – F – G – C. Bytter du den siste til Am, får du en slutt som henger litt i lufta."] },
    `Mange låter bruker de samme akkordene i den samme rekkefølgen. Am, F, C, G er en av de vanligste i pop. Ingen eier en akkordrekke. Melodien og teksten er det som gjør låta til din.`,
    { rad: ["Am", "F", "C", "G"].map(a => ({ f: F.grep("ukulele", a), t: "" })), t: "De samme fire akkordene på ukulele. Tallet på strengen er båndet, og prikken viser hvor fingeren skal stå. Åpen ring er løs streng." },
    { rad: ["Am", "C", "G", "Em"].map(a => ({ f: F.grep("gitar", a), t: "" })), t: "På gitar er F tung å ta i begynnelsen. Alle grepene du trenger i denne boka, står i kapittel 8." },
    { gjor: "1. Del klassen i fire grupper. Hver gruppe får én akkord fra verset: Am, F, C, G.\n2. Bruk det dere har: tangenter, ukulele, klokkespill eller boomwhackers med akkordtonene.\n3. Eskil sier: Fire slag hver, og aldri stopp. Den som dirigerer, peker på neste gruppe på slag 4.\n4. Når det sitter, spiller to elever riffet over. Da er spor 3 levende igjen.", navn: "Spor 3 våkner" },
    { f: F.noter(RIFF, { takt: "4/4", b: 620, maks: 640, akk: ["Am", "", "", "", "", "F", "", "C", "", "", "", "G"], tekst: "0 3 5 3 0 3 0 7 5 3 7 5 7 5 10" }), t: "Riffet fra spor 3 skrevet med noter. Tallene til Lo står under." },
    `Onsdag etter skoletid spiller de det for første gang. Trommer, bass, akkorder og riff. Det er *bra*. Det er nesten irriterende bra.

– Men er spor 4 melodien? spør Alma. – Teori A. H kan jo være tonen H.

De ser på arket sammen. Hvilken tone er V? Det finnes ingen. Og H er ikke med i verken Am, F eller C. Hedda følger bokstavene med fingeren. *V, H, V. H, V, H.* Den samme bokstaven kommer aldri to ganger på rad, ikke én gang på hele arket.

– Ingen melodi er sånn, sier hun. Teo stryker teori A.`,
    { f: tavle("A"), t: "Tavla onsdag 23. september." },
    ...sang("auld_lang_syne", { deler: [[1, 8], [9, 16]], t: "Bokstaven B over notene er den norske B-akkorden: B, D, F. I en engelsk sangbok står den som B♭.", gjor: "1. Melodien begynner med en kvart opp, fra C til F. Det er en opptakt, så «Should» kommer før det første tunge slaget.\n2. Fire akkorder holder: F, C, B og C7. Bytt der bokstaven står.\n3. Finn hvor tonen B kommer i C7. Hør hvordan akkorden «vil hjem» til F.\n4. Mange steder i verden synges sangen nyttårsaften, i ring med kryssede armer." })
  ], oppg: [
    O(1, "Skriv tonene i akkordene. Hvilken tone er felles for C, Am og F? a) C b) Am c) F d) G", "", "a) C E G b) A C E c) F A C d) G H D. Tonen C er felles for C, Am og F."),
    O(2, "Hva forteller tegnene etter bokstaven? a) Em b) D7 c) G/H", "", "a) e-moll: E G H b) D med liten septim: D Fiss A C c) akkorden G med H i bassen"),
    O(3, "Melodien har tonene E og G på de tunge slagene. Hvilke to av akkordene Am, F, C og Em passer best?", "", "C (C E G) og Em (E G H) har begge tonene. Am har bare E, og F har ingen av dem."),
    O(4, "En sangbok fra England viser akkordene G, Bm, C og D. Skriv dem slik de står i en norsk sangbok, og skriv tonene i den andre akkorden.", "", "G, Hm, C, D. Hm er H, D, Fiss."),
    O(5, "Sett akkorder til melodien. Velg én akkord per takt av Am, F, C og G, og begrunn hver av dem med tonene på slag 1 og 3.", F.noter("A4 B4 C5 B4 | A4 G4 F4 G4 | G4 F4 E4 D4 | D4 E4 G4:2", { takt: "4/4", b: 520, maks: 560 }), "Ett godt svar er Am (A og C), F (A og F), C (G og E), G (D og G). Andre valg kan også fungere hvis tonene på de tunge slagene er med i akkorden.", { linjer: 3, bred: true })
  ] }
  ], sam: ["Et halvt trinn er avstanden til nærmeste tangent. To halve er et helt.", "Dur har mønsteret 1–1–½–1–1–1–½, og moll har 1–½–1–1–½–1–1.", "En pentaton skala har fem toner. A-mollpentaton er A, C, D, E, G.", "Intervaller telles med både første og siste tone. Stor ters er fire halve trinn, liten ters er tre.", "En treklang er grunntone, ters og kvint. Bokstaven alene er dur, og *m* er moll.", "Riffet på spor 3 er laget av a-mollpentaton. Spor 4 er ikke en melodi."] }
]; });
}
