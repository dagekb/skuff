/* Mat og helse 6: «Bakeriet på hjørnet». Hjørnebakeriet i Tangvik har hatt skiltet «Stengt i dag. Åpner igjen lørdag» på døra i tretti år. 6B får åpne det for én dag, hvis de finner ut hvorfor det aldri ble tatt ned.
   Bakeriet, byen og folkene er funnet på (boka sier det selv i kapittel 1). Maten, reglene og tallene om kropp og mat er virkelige. Priser, butikker og merker er tenkte.

   DATOER (kontrollert mot kalenderen): torsdag 10. oktober 1996 ble skiltet hengt opp, og lørdag 10. oktober 2026 er åpningsdagen, nøyaktig tretti år etter.
     Skolestart mandag 17. august 2026. Brevet kommer torsdag 20. august (51 dager før åpningen). Kjøkkendagen er torsdag: 20/8 og 27/8 (kap. 1), 3/9 (kap. 2), 10/9 (kap. 3), 17/9 (kap. 4), 24/9 (kap. 5),
     høstferie uke 40, 28/9–2/10 (kap. 6), 8/10, fredag 9/10 og lørdag 10/10 (kap. 7).
   LØSNINGEN (står først i 7B, og skal ikke røpes i ordliste, bakside, forside, kapittelnavn eller figur): Vaktmester Tolle er bakermester Torolf Vang. Han fikk bakerastma: Lungene tålte ikke melstøvet. Skiltet ble hengende
     fordi han mente det den lørdagen, og så den neste. Mange bakere med bakerastma tåler å spise brød (det støver ikke), og derfor har Tolle brødskiver i matboksen.
     Torolf Vang: født 1960, i lære 1977, svennebrev 1980 (20 år), overtok bakeriet 1987 (27 år), syk fra høsten 1995, stengte 1996 (36 år), vaktmester på Tangvik skole fra januar 1997, 66 år i 2026.
     Bakeriet er fra 1932. Ovnen, Bjørnen, ble kjøpt i 1988. Han eier huset. To ganger i året har han gått inn bakdøra, vasket med våt klut og smurt låsen i døra mot gata.
   SPOR: 1 nysmurt lås og lukt av grønnsåpe, svennebrevet til Torolf Vang, temperaturlista ført til siste dag, Tolle blir stående utenfor. 2 salget gikk opp, men melinnkjøpene ned, og kokos, mandler og poteter opp.
     3 på alle bildene fra 1996 står bakeren ute, og han sluttet å plystre. 4 han prøvde tran, C-vitamin og jern uten at det hjalp, men var frisk i ferien. 5 Rima (cøliaki) og Tolle går begge ut når melposen åpnes; hun skriver
     svaret på et ark i en konvolutt. 6 Tolle spiser brød hver dag, så det er ikke brødet. 7 konvolutten åpnes.
   TEORIENE på tavla: A ingen kjøpte (strykes i kap. 2) · B ovnen røk (kap. 1) · C noen ble syke av maten (kap. 1) · D bakeren ble lei (kap. 3) · E «det var noe med bakeren» (kommer til i kap. 3, blir stående).
   KLASSEN: 6B, 24 elever. Vanja (allergisk mot melk), Yosef (regner, familien er fra Eritrea), Rima (cøliaki), Márjá (samisk, áhkku i Kautokeino), Bastian (har dårlig tid). Lærer Frøydis. Vaktmester Tolle.
   Kapittel 1 står her, og kapittel 2–7 i mathelse-6b.js … mathelse-6g.js. Tegnesakene deles gjennom BOKER["mathelse-6"].v. */
{
const S = "#1d1a2f", SERIF = "Kildeserif,Georgia,serif";
const P = (d, f = "none", w = 2.4, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.4, s = S, k = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.4, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 4, w = 2.4, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${Array.isArray(s) ? s.join(" ") : s})` : ""}">${inni}</g>`;
const TX = (x, y, t, { s = 20, f = S, a = "middle", v = 700, k = "", serif = false, halo = "" } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.18)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${serif ? ` font-family="${SERIF}"` : ""}${halo ? ` stroke="${halo}" stroke-width="${rd(s * .24)}" stroke-linejoin="round" paint-order="stroke"` : ""} ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.4, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 3) => { const v = Math.atan2(y2 - y1, x2 - x1), l = 6 + w * 2.6, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
// Litt luft rundt, så en ramme helt ute i kanten ikke havner nederst på forrige side
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
// Et ferdig bilde fra tegn/ inne i en annen tegning
const inn = (svg, x, y, b, h, ekstra = "") => svg.replace(/^[\s\S]*?<svg[^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}" ${ekstra}>`).replace(/<\/svg>[\s\S]*$/, "</svg>");
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
let nr = 0; const id = () => "mh6" + (++nr).toString(36);
const flate = (x, y, b, h, l, r = 0) => { const i = id(); return `<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1">${l.map((c, k) => `<stop offset="${rd(k / (l.length - 1))}" stop-color="${c}"/>`).join("")}</linearGradient><rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="url(#${i})"/>`; };
const klipp = (form, inni) => { const i = id(); return `<clipPath id="${i}">${form}</clipPath><g clip-path="url(#${i})">${inni}</g>`; };
const HAND = { serif: true, v: 400, f: "#2c3f73", k: 'font-style="italic"' };

/* ---------- Folkene i 6B ---------- hode med origo midt i ansiktet (omtrent 44 x 60), og byste */
const FOLK = {
  vanja: { navn: "Vanja", hud: "#f5d2b4", haar: "#e3b657", fris: "kort", gen: "#d9512c" }, yosef: { navn: "Yosef", hud: "#8a5638", haar: "#1f1613", fris: "krus", gen: "#2b7a63", briller: 1 },
  rima: { navn: "Rima", hud: "#e0ae82", haar: "#2b1b16", fris: "hale", gen: "#6a4bb8" }, marja: { navn: "Márjá", hud: "#efc6a0", haar: "#5a3a26", fris: "fletter", gen: "#1f6fb2" },
  bastian: { navn: "Bastian", hud: "#f7d8bf", haar: "#b8542a", fris: "bust", gen: "#e0a21f" }, froydis: { navn: "Frøydis", hud: "#efc8a6", haar: "#b9bcc6", fris: "knute", gen: "#9c2f4f", briller: 1 },
  tolle: { navn: "Tolle", hud: "#eec19c", haar: "#8d8f98", fris: "lue", gen: "#3f5a78", skjegg: 1 }
};
const hode = n => {
  const p = FOLK[n], h = p.haar, w = 2.2;
  const bak = { hale: P("M14 -16C40 -22 42 12 32 34C26 20 26 4 12 -4Z", h, w), fletter: P("M-20 2C-34 16 -28 36 -32 52L-22 54C-16 38 -14 22 -12 12ZM20 2C34 16 28 36 32 52L22 54C16 38 14 22 12 12Z", h, w) + strek("M-33 46H-22M33 46H22", "#d8432a", 3.4), knute: C(0, -32, 10, h, w) }[p.fris] || "";
  const foran = { kort: P("M-22 -2C-28 -30 -12 -36 4 -34C22 -34 28 -18 22 2C18 -8 12 -14 4 -16C-6 -12 -16 -10 -22 -2Z", h, w), krus: [[-18, -10, 8], [-15, -20, 9], [-5, -27, 10], [8, -26, 10], [17, -17, 9], [20, -7, 7]].map(q => C(...q, h, 0)).join(""),
    hale: P("M-22 -2C-26 -28 -10 -34 2 -33C20 -32 26 -18 21 0C16 -14 6 -18 -2 -19C-12 -17 -18 -10 -22 -2Z", h, w), fletter: P("M-22 0C-26 -28 -10 -34 0 -34C10 -34 26 -28 22 0C20 -14 10 -20 0 -24C-10 -20 -20 -14 -22 0Z", h, w),
    bust: P("M-22 0L-28 -12L-21 -14L-24 -27L-13 -25L-10 -38L2 -30L12 -38L14 -26L25 -26L21 -14L28 -10L22 1C16 -10 8 -15 -2 -15C-12 -14 -18 -8 -22 0Z", h, w), knute: P("M-22 0C-26 -26 -10 -32 0 -32C12 -32 26 -26 22 0C18 -14 8 -19 0 -19C-10 -18 -18 -12 -22 0Z", h, w),
    lue: P("M-24 -7C-28 -38 28 -38 24 -7Z", "#2f3b52", w) + P("M-25 -14H25V-4H-25Z", "#46597c", w) }[p.fris];
  return bak + E(0, 0, 20.5, 23.5, p.hud, w) + E(-20.5, 2, 3.6, 5, p.hud, 1.8) + E(20.5, 2, 3.6, 5, p.hud, 1.8) + (p.skjegg ? P("M-19.500 4C-18 32 18 32 19.500 4C10 10 6 7 0 7C-6 7 -10 10 -19.500 4Z", "#b9bcc6", 1.8) : "") + foran
    + `<circle cx="-7.500" cy="-1" r="2.500" fill="${S}"/><circle cx="7.500" cy="-1" r="2.500" fill="${S}"/>` + strek("M-1 1L-2.500 6.500H1.500", S, 1.6) + (p.skjegg ? strek("M-6 13q6 4 12 0", S, 2) : P("M-7 11q7 7.500 14 0Z", "#fff", 1.8)) + (p.briller ? C(-7.5, -1, 6.6, "none", 1.8) + C(7.5, -1, 6.6, "none", 1.8) + strek("M-1 -2H1M-14 -2L-20 -3M14 -2L20 -3", S, 1.6) : "");
};
const byste = (n, x, y, s = 1) => G(x, y, s, P(`M-44 66C-42 38 -24 28 0 28C24 28 42 38 44 66Z`, FOLK[n].gen, 2.4) + P("M-9 20V31C-4 37 4 37 9 31V20Z", FOLK[n].hud, 2) + hode(n));
const gjeng = () => { const l = [["vanja", "tåler ikke melk"], ["yosef", "teller alt"], ["rima", "har cøliaki"], ["marja", "har áhkku i\nKautokeino"], ["bastian", "har dårlig tid"], ["froydis", "lærer"], ["tolle", "vaktmester"]];
  return fig(760, 214, flate(0, 0, 760, 214, ["#fdf1dc", "#f7e0bb"], 14) + l.map(([n, t], i) => { const x = 60 + i * 107; return byste(n, x, 66, 1.02) + R(x - 52, 133, 104, 76, "#fffaf0", 8, 1.6, "#c9a873") + TX(x, 153, FOLK[n].navn, { s: 17.5 }) + TX(x, 173, t, { s: 14, v: 500 }); }).join(""), "Vanja, Yosef, Rima, Márjá, Bastian, læreren Frøydis og vaktmester Tolle", 760); };

/* ---------- Bakeriet ---------- */
const kringle = (x, y, s) => { const d = "M-16 36C-66 34 -66 -38 -26 -38C6 -38 20 8 44 32M16 36C66 34 66 -38 26 -38C-6 -38 -20 8 -44 32"; return G(x, y, s, strek(d, S, 24) + strek(d, "#e9b23a", 17) + strek("M-52 -8C-50 -24 -40 -34 -28 -35M52 -8C50 -24 40 -34 28 -35", "#fbe09a", 4)); };
const skiltflate = (x, y, s, o = {}) => G(x, y, s, strek("M-70 -2L0 -46L70 -2", "#7a5a34", 3) + C(0, -46, 5, "#c9ccd6", 2) + R(-112, 0, 224, 118, "#f7ecd0", 6, 3.4, "#7a5a34") + R(-103, 9, 206, 100, "none", 3, 1.4, "#b89a63") + TX(0, 44, "Stengt i dag", { s: 27, serif: true, f: "#5b3a1c" }) + TX(0, 74, "Åpner igjen", { s: 21, v: 400, serif: true, f: "#5b3a1c" }) + TX(0, 99, "lørdag", { s: 22, serif: true, f: "#5b3a1c" }), o.v || 0);
const skiltet = () => fig(520, 330, flate(0, 0, 520, 330, ["#2f4a46", "#3f625c"], 12) + R(70, 20, 380, 310, "#27403c", 6, 3) + klipp(`<rect x="92" y="40" width="336" height="250" rx="4"/>`, flate(92, 40, 336, 250, ["#2a2433", "#4a3b39"]) + E(260, 300, 190, 60, "#6b5140", 0) + strek("M110 190H410", "#7b5f45", 6) + strek("M110 250H410", "#7b5f45", 6) + P("M92 40H200L120 290H92Z", "#ffffff", 0, S, 'opacity=".07"')) + R(92, 40, 336, 250, "none", 4, 3, "#1b2d2a") + skiltflate(260, 112, 1.24, { v: -2 }) + C(446, 200, 12, "#d8b04a", 2.6), "Skiltet i døra: Stengt i dag. Åpner igjen lørdag.", 400);
const barnbak = (x, y, s, jakke, haar, sekk, o = "") => G(x, y, s, P("M-34 120C-40 50 -26 30 0 30C26 30 40 50 34 120Z", jakke, 3) + R(-24, 48, 48, 60, sekk, 12, 3) + R(-16, 74, 32, 26, "#ffffff33", 6, 2) + P("M-22 124V176H-4V130H4V176H22V124Z", "#33405a", 3) + C(0, 6, 25, haar, 3) + o);
const forside = () => {
  const vindu = (x, y, b, h, varer) => R(x - 12, y - 12, b + 24, h + 40, "#5a3520", 4, 3) + flate(x, y, b, h, ["#ffe3a0", "#ffc860"]) + varer + P(`M${x} ${y}H${x + b * .34}L${x + b * .1} ${y + h}H${x}Z`, "#fff", 0, S, 'opacity=".22"') + R(x, y, b, h, "none", 2, 3) + R(x - 20, y + h + 14, b + 40, 16, "#7a4a2c", 3, 3);
  const markise = (x, y, b) => seri(8, i => P(`M${x + i * b / 8} ${y}H${x + (i + 1) * b / 8}L${x - 14 + (i + 1) * (b + 28) / 8} ${y + 52}q${-(b + 28) / 16} 20 ${-(b + 28) / 8} 0Z`, i % 2 ? "#fff6e6" : "#c8372d", 2.6));
  const hylle = (x, y, b) => R(x, y, b, 9, "#8a5a34", 2, 2.2), v = (f, x, y, b) => inn(f, x, y, b, b);
  return fig(1000, 800, klipp(`<rect width="1000" height="800" rx="22"/>`, `<g transform="translate(0 -84)">` + flate(0, 0, 1000, 900, ["#28305e", "#6b4f86", "#e58f6b", "#f7c98c"]) + seri(30, i => C(20 + (i * 173) % 960, 94 + (i * 67) % 120, i % 3 ? 1.8 : 3, "#fff", 0, S, 'opacity=".8"'))
    + P("M-10 520V300H90V230H170V330H210V520ZM800 520V260H870V200L920 160L970 200V300H1010V520Z", "#4a3a63", 0) + [[30, 340], [110, 270], [130, 300], [830, 300], [900, 240], [950, 330]].map(([x, y]) => R(x, y, 16, 22, "#ffd98a", 2, 0)).join("")
    + flate(150, 130, 700, 650, ["#e7b75e", "#d99c48"]) + R(150, 130, 700, 650, "none", 0, 4) + P("M120 134L160 98H840L880 134Z", "#7c3a34", 4) + seri(9, i => strek(`M${160 + i * 85} 98L${120 + i * 95} 134`, "#5d2823", 2.4)) + R(130, 130, 740, 22, "#f6e3bd", 2, 3.4)
    + [220, 410, 600].map((x, i) => R(x - 8, 182, 146, 142, "#fff2d6", 3, 3) + flate(x, 190, 130, 126, i === 1 ? ["#ffdf98", "#ffc55c"] : ["#3f4f7a", "#6a6fa0"]) + strek(`M${x + 65} 190V316M${x} 246H${x + 130}`, "#fff2d6", 7) + R(x, 190, 130, 126, "none", 2, 2.6)).join("")
    + R(190, 352, 620, 62, "#3b2030", 6, 3.6) + TX(500, 396, "HJØRNEBAKERIET", { s: 44, f: "#ffe2a4", k: 'letter-spacing="5"', serif: true })
    + vindu(196, 482, 188, 180, hylle(196, 548, 188) + hylle(196, 624, 188) + v(F.mat("grovbrod"), 200, 490, 60) + v(F.mat("grovbrod"), 258, 490, 60) + v(F.mat("rundstykke"), 322, 496, 54) + v(F.rett("boller"), 202, 562, 74) + v(F.rett("muffins"), 296, 562, 74))
    + vindu(616, 482, 188, 180, hylle(616, 548, 188) + hylle(616, 624, 188) + v(F.mat("rundstykke"), 622, 496, 54) + v(F.mat("loff"), 676, 488, 62) + v(F.mat("grovbrod"), 740, 490, 60) + v(F.rett("hveteboller"), 626, 562, 74) + v(F.rett("vafler"), 716, 562, 74))
    + markise(184, 430, 212) + markise(604, 430, 212)
    + R(414, 440, 172, 340, "#5a3520", 4, 4) + R(430, 456, 140, 324, "#2f625a", 3, 3) + flate(444, 472, 112, 196, ["#ffdc92", "#ffbf57"]) + R(444, 472, 112, 196, "none", 2, 3) + R(446, 690, 108, 74, "#28544d", 3, 2.6) + C(558, 706, 8, "#f0c44e", 2.6) + skiltflate(500, 560, .5, { v: -3 })
    + P("M390 780H610L640 812H360Z", "#c9c2bd", 3) + strek("M500 418V436", S, 5)
    + flate(0, 806, 1000, 94, ["#5e5468", "#443c52"]) + seri(14, i => strek(`M${i * 78 - 20} 806L${i * 92 - 90} 900`, "#3a3347", 2)) + strek("M0 850H1000", "#3a3347", 2)
    + strek("M500 414V330", S, 0) + strek("M852 304H926V324", S, 7) + kringle(926, 356, .78)
    + barnbak(300, 678, 1.04, "#d9512c", "#e3b657", "#2b4a7a") + barnbak(394, 700, .98, "#2b7a63", "#1f1613", "#e0a21f", seri(5, i => C(-20 + i * 10, -12, 9, "#1f1613", 0))) + barnbak(660, 684, 1.04, "#1f6fb2", "#5a3a26", "#c43c5a", strek("M-20 20C-28 36 -24 50 -28 62M20 20C28 36 24 50 28 62", "#5a3a26", 9)) + barnbak(752, 698, .98, "#6a4bb8", "#2b1b16", "#f0c44e", strek("M0 0C10 20 4 36 6 54", "#2b1b16", 13))
    + [[90, 700, 20], [160, 838, -30], [880, 760, 40], [830, 850, 10], [560, 846, 70], [60, 600, 60], [930, 560, 15]].map(([x, y, v]) => G(x, y, 1.1, P("M0 -14C12 -8 12 8 0 16C-12 8 -12 -8 0 -14Z", "#e8792e", 2) + strek("M0 -10V22", S, 1.6), v)).join("") + "</g>") + R(2, 2, 996, 796, "none", 22, 5), "Et bakeri på et gatehjørne om kvelden. I døra henger et skilt.", 1000);
};
// Grunnplanen av bakeriet, sett ovenfra
const plan = () => fig(700, 400, R(0, 0, 700, 400, "#eef1f5", 12, 0) + R(30, 24, 640, 340, "#fff8ea", 2, 7, "#5b4636")
  + R(30, 24, 226, 340, "#fdeccb", 0, 0) + R(256, 24, 268, 340, "#fff8ea", 0, 0) + R(524, 24, 146, 170, "#dcebf6", 0, 0) + R(524, 194, 146, 170, "#efe2f4", 0, 0) + R(30, 24, 640, 340, "none", 2, 7, "#5b4636") + strek("M256 24V150M256 214V364M524 24V96M524 146V250M524 300V364M524 194H670", "#5b4636", 6)
  + R(110, 20, 120, 8, "#a8d8ef", 0, 2) + R(26, 150, 8, 150, "#a8d8ef", 0, 2) + strek("M30 46V112", "#fdeccb", 9) + strek("M30 46C74 48 94 74 94 112", "#8a6d4a", 2.4, 'stroke-dasharray="6 5"') + strek("M670 226V286", "#efe2f4", 9)
  + R(150, 96, 46, 150, "#c98f55", 4, 2.6) + TX(173, 176, "disk", { s: 16, f: "#fff" }) + TX(142, 292, "Butikken", { s: 21 }) + TX(40, 132, "døra", { s: 15, v: 500, a: "start" }) + TX(170, 48, "vindu", { s: 15, v: 500 }) + TX(66, 230, "vindu", { s: 15, v: 500 })
  + R(280, 42, 128, 82, "#2b2833", 6, 3) + R(290, 52, 108, 18, "#f08a2c", 3, 2) + R(290, 76, 108, 18, "#f08a2c", 3, 2) + R(290, 100, 108, 14, "#f08a2c", 3, 2) + TX(344, 146, "Bjørnen (ovnen)", { s: 16 }) + R(318, 208, 150, 62, "#d9a868", 5, 2.6) + TX(393, 245, "bakebordet", { s: 16 }) + C(478, 82, 26, "#cfd6e0", 2.6) + C(478, 82, 15, "#eef2f7", 2) + TX(478, 130, "eltemaskin", { s: 14, v: 500 }) + R(284, 316, 62, 34, "#bfe0ee", 4, 2.4) + TX(315, 338, "vask", { s: 15, v: 500 }) + TX(430, 326, "Bakerommet", { s: 21 })
  + TX(597, 68, "Kjølerommet", { s: 19 }) + inn(F.redskap("kjoleskap"), 566, 78, 62, 82) + TX(597, 222, "Lageret", { s: 19 }) + [[556, 296], [596, 296], [576, 268]].map(([x, y]) => P(`M${x - 17} ${y}C${x - 21} ${y + 14} ${x - 19} ${y + 34} ${x - 15} ${y + 38}H${x + 15}C${x + 19} ${y + 34} ${x + 21} ${y + 14} ${x + 17} ${y}C${x + 6} ${y - 5} ${x - 6} ${y - 5} ${x - 17} ${y}Z`, "#f3ead6", 2.2)).join("") + TX(632, 326, "mel", { s: 15, v: 500 }) + TX(350, 392, "Gatene møtes i hjørnet øverst til venstre. Bakgården ligger til høyre.", { s: 16, v: 500 }), "Bakeriet sett ovenfra: butikk med disk og vinduer, bakerom med ovn, eltemaskin og bakebord, kjølerom og lager", 700);
// En side i ovnsboka til bakeren: linjer, marg og håndskrift
const ovnsbok = (dato, linjer, o = {}) => { const b = o.b || 600, lh = 34, h = 84 + linjer.length * lh + 14; return fig(b + 10, h + 10, R(9, 10, b, h, "#00000022", 4, 0) + R(2, 2, b, h, "#fbf6e6", 4, 2.4, "#a08a5c") + seri(linjer.length + 1, i => strek(`M14 ${76 + i * lh}H${b - 10}`, "#c9d6e6", 1.4)) + strek(`M52 2V${h + 2}`, "#e39a92", 1.8) + seri(Math.floor(h / 44), i => C(26, 26 + i * 44, 6, "#e6dcc0", 1.4, "#a08a5c")) + TX(68, 34, o.bok || "Ovnsboka", { s: 15, a: "start", f: "#9b8a62", v: 500 }) + TX(68, 66, dato, { ...HAND, s: 24, a: "start", v: 700 }) + linjer.map((l, i) => TX(68, 100 + i * lh, l, { ...HAND, s: 23, a: "start" })).join("") + [[.82, .22, 9], [.88, .3, 5], [.76, .34, 4]].map(([x, y, r]) => C(b * x, h * y, r, "#fff", 0, S, 'opacity=".9"')).join(""), `${o.bok || "Ovnsboka"}, ${dato}: ${linjer.join(" ")}`, o.maks || Math.min(b, 560)); };
// Tavla med teoriene. stroken: bokstavene som er strøket
const TEORI = [["A", "Ingen kjøpte noe, og pengene tok slutt."], ["B", "Ovnen røk."], ["C", "Noen ble syke av maten."], ["D", "Bakeren ble lei."]];
const tavle = (stroken = "", ekstra = [], alt = "") => { const l = [...TEORI, ...ekstra], h = 78 + l.length * 40 + 12; return fig(640, h + 20, R(0, 0, 640, h + 18, "#8a5a34", 8, 3) + R(12, 12, 616, h - 6, "#26403a", 4, 2.4) + TX(320, 48, "Hvorfor åpnet ikke bakeriet den lørdagen?", { s: 23, f: "#fff8e0" }) + l.map(([b, t], i) => { const y = 90 + i * 40, u = stroken.includes(b), w = 46 + t.length * 10.4; return TX(44, y, b, { s: 23, a: "start", f: "#ffd66b" }) + TX(80, y, t, { s: 21, a: "start", v: 500, f: u ? "#9fb8b0" : "#fff" }) + (u ? strek(`M36 ${y - 5}Q${w / 2 + 30} ${y - 12} ${Math.min(596, w + 40)} ${y - 7}`, "#ff9b84", 3.6) : ""); }).join("") + R(470, h + 2, 60, 9, "#fff", 4, 1.6), alt || `Tavle med teorier. Strøket: ${stroken || "ingen"}.`, 560); };
// Rader av varer med navn under: [[svg, "navn"], …]
const rad = (l, { b = 110, bunn = "#fdf3e2", s = 16, alt = "" } = {}) => fig(l.length * b, b + 34, R(0, 0, l.length * b, b + 34, bunn, 12, 0) + l.map(([f, t], i) => inn(f, i * b + 12, 8, b - 24, b - 24) + TX(i * b + b / 2, b + 8, t, { s })).join(""), alt || l.map(x => x[1]).join(", "));
// Et enkelt linjediagram. serier: [{ navn, farge, d: [y, …] }], x: etikettene
const linjer = ({ x, serier, maks, steg, tittel = "", y = "", b = 640, h = 300, alt = "", vei = 0 }) => { const l = 62, t = 46, bw = b - l - 24, bh = h - t - 44, px = i => l + 14 + i * (bw - 28) / (x.length - 1), py = v => t + bh - v / maks * bh; return fig(b, h, R(0, 0, b, h, "#fffdf8", 10, 1.6, "#cfc6b4") + (tittel ? TX(b / 2, 27, tittel, { s: 18 }) : "") + seri(Math.round(maks / steg) + 1, i => strek(`M${l} ${rd(py(i * steg))}H${b - 24}`, i ? "#dfe3ea" : S, i ? 1.4 : 2.2) + TX(l - 10, py(i * steg) + 5, i * steg, { s: 15, a: "end", v: 500 })) + x.map((n, i) => TX(px(i), t + bh + 22, n, { s: 14.5, v: 500 })).join("") + (y ? TX(14, t - 8, y, { s: 14.5, a: "start", v: 500 }) : "") + serier.map((r, k) => strek("M" + r.d.map((v, i) => `${rd(px(i))} ${rd(py(v))}`).join("L"), r.farge, 4) + r.d.map((v, i) => k % 2 ? R(px(i) - 5, py(v) - 5, 10, 10, r.farge, 1, 1.6, "#fff") : C(px(i), py(v), 5.6, r.farge, 1.6, "#fff")).join("") + TX(px(r.ved ?? 1), py(r.d[r.ved ?? 1]) + (r.dy || -14), r.navn, { s: 16.5, f: r.farge, halo: "#fffdf8" })).join(""), alt, b); };
const V = { S, P, C, E, R, G, TX, strek, pil, fig, inn, seri, flate, klipp, HAND, FOLK, hode, byste, gjeng, kringle, skiltflate, skiltet, forside, plan, ovnsbok, tavle, rad, linjer };

const ORD = {
  "allergen": "Et stoff i maten som noen kan reagere på. Etter reglene skal fjorten av dem framheves på ingredienslista.",
  "allergi": "Når immunforsvaret reagerer på noe som er ufarlig for de fleste, for eksempel melk eller nøtter.",
  "anretning": "Måten maten er lagt opp på tallerkenen eller fatet.",
  "bakepulver": "En blanding av natron, noe surt og litt stivelse. Den lager gass når den blir våt og varm.",
  "bakterie": "En levende organisme med bare én celle. De fleste er ufarlige, og noen lager mat for oss.",
  "béchamel": "Hvit saus av smør, mel og melk.",
  "belgvekster": "Bønner, linser, erter og kikerter.",
  "bidos": "Samisk rett av reinkjøtt, poteter og gulrøtter, kokt lenge i samme gryte. På nordsamisk skrives den biđus.",
  "blindtest": "En smaksprøve der de som smaker, ikke vet hva som er hva.",
  "bruning": "Når overflaten av maten blir brun og får ny smak. Det begynner ved omtrent 140 grader.",
  "cøliaki": "En sykdom der tarmen blir skadet av gluten.",
  "duodji": "Samisk håndverk. Ordet er nordsamisk.",
  "eggedosis": "Egg og sukker som er pisket til det er lyst og luftig.",
  "enhetspris": "Prisen for én kilo eller én liter. Da kan du sammenligne pakker av ulik størrelse.",
  "etterheving": "Den andre hevingen, etter at brødene eller bollene er formet.",
  "faresonen": "Temperaturene mellom 8 og 60 grader. Der formerer bakterier seg fort.",
  "fenalår": "Lammelår som er saltet og hengt til tørk.",
  "folat": "Et B-vitamin som kroppen trenger når den lager nytt blod.",
  "forholdet": "Hvor mye det er av én ting sammenlignet med en annen, for eksempel én del ris og to deler vann.",
  "frese": "Å varme noe i litt fett på middels varme, til det blir blankt og mykt.",
  "garnityr": "Spiselig pynt som legges på maten til slutt.",
  "gjær": "En bitte liten sopp som spiser sukker og lager gass.",
  "gluten": "Et seigt nett av proteiner som blir til når mel av hvete, rug eller bygg blandes med vann.",
  "graving": "Å legge rå fisk i salt, sukker og dill noen dager.",
  "halal": "Mat som er tillatt etter reglene i islam.",
  "hjell": "Stativ av tre der fisk henger til tørk.",
  "iftar": "Måltidet etter solnedgang under ramadan, når dagens faste er over.",
  "immunforsvaret": "Kroppens forsvar mot smitte.",
  "impulskjøp": "Noe du kjøper uten å ha planlagt det.",
  "ingredienslista": "Lista over alt en vare er laget av. Det er mest av det som står først.",
  "injera": "Mykt, surt flatbrød fra Eritrea og Etiopia. Det er tradisjonelt laget av teff.",
  "jern": "Et mineral som trengs for å frakte oksygen i blodet.",
  "jevne": "Å gjøre en saus eller suppe tykkere, for eksempel med mel.",
  "jod": "Et mineral som styrer stoffskiftet. Det finnes i hvit fisk, melk og egg.",
  "kalsium": "Et mineral som bygger bein og tenner.",
  "karbondioksid": "Gassen som lager boblene i brød og kaker når de hever.",
  "kimen": "Den lille delen av kornet som kan spire til en ny plante.",
  "kjernetemperatur": "Temperaturen midt inne i maten.",
  "klippfisk": "Fisk som er saltet og tørket.",
  "konservere": "Å gjøre maten slik at den holder seg lenge.",
  "kosher": "Mat som er tillatt etter reglene i jødedommen.",
  "laktose": "Melkesukker. Den som er laktoseintolerant, har vansker med å fordøye det.",
  "lávvu": "Samisk telt av stenger og duk. Ordet er nordsamisk.",
  "ledning": "Når varmen går rett fra en ting til en annen som den ligger inntil.",
  "matavfall": "Alt som blir igjen av mat og ikke kan spises, som skrell, bein og kaffegrut.",
  "matsvinn": "Mat som kunne vært spist, men som blir kastet.",
  "mikrober": "Små levende ting som bakterier, gjær og mugg.",
  "mineraler": "Stoffer fra stein og jord som kroppen trenger litt av, som jern, kalsium og jod.",
  "målgruppe": "De som en reklame er laget for.",
  "natron": "Et hvitt pulver som lager gass når det møter noe surt.",
  "nøkkelhullet": "Et merke på varer som er sunnere enn andre i samme gruppe.",
  "porsjonspris": "Det maten koster for én person.",
  "rasp": "Fine smuler av tørt brød.",
  "sammalt mel": "Mel der hele kornet er malt med, også skallet og kimen.",
  "siktet mel": "Mel der skallet og kimen er siktet bort. Det er lysere og har mindre fiber.",
  "skjørbuk": "En sykdom folk får når de mangler vitamin C lenge.",
  "småkoke": "Å koke så rolig at det bare kommer noen bobler av gangen.",
  "spe": "Å helle i litt væske om gangen mens du rører.",
  "spekemat": "Kjøtt som er saltet og tørket, og som spises uten å bli stekt.",
  "stivelse": "Det hvite, melete stoffet i korn og poteter. Det sveller i varmt vann.",
  "stoffskiftet": "Hvor fort kroppen bruker energien den får.",
  "strømning": "Når varmen følger med vann eller luft som beveger seg.",
  "stråling": "Varme som går gjennom lufta uten at noe berører maten, som fra glør.",
  "sukkerarter": "Alt sukkeret i en vare lagt sammen, også det som finnes naturlig i melk og frukt.",
  "suovas": "Reinkjøtt som er lett saltet og røykt, på samisk vis.",
  "svelle": "Å suge til seg væske og bli større.",
  "syrning": "Når bakterier gjør maten sur, så den holder seg.",
  "tandoor": "Rund leirovn der brød stekes på innsiden av veggen.",
  "teff": "Et lite korn uten gluten. Det dyrkes mest i Etiopia og Eritrea.",
  "tekstur": "Hvordan maten kjennes i munnen: sprø, myk, kremet eller seig.",
  "tørrfisk": "Torsk som er tørket ute i vind og kulde, uten salt.",
  "umami": "En av de fem grunnsmakene. Den finnes i moden ost, sopp, kjøttkraft og tomat.",
  "urfolk": "Et folk som har levd i et område siden før dagens statsgrenser ble trukket, og som har egen kultur og ofte eget språk.",
  "varmluft": "Ovn med vifte, så den varme lufta blåser rundt.",
  "vitamin": "Et stoff kroppen trenger litt av, og som den må få gjennom maten."
};

// Oppskriftskort over hele bredden
const O = o => ({ f: F.oppskrift(o), stor: true });
V.O = O;

/* ---------- Figurer til kapittel 1 ---------- */
// Sommerfugl med tolv brødskiver på et stekebrett: slik så Bjørnen ut inni
const ovnskart = () => { const f = ["#4b2a18", "#8c5024", "#c98d4c", "#e6c083", "#6b3a1c", "#a8682f", "#d9a868", "#ecd0a0", "#4b2a18", "#8c5024", "#c98d4c", "#efd9b0"]; return fig(560, 372, R(0, 0, 560, 372, "#e9edf2", 12, 0) + R(40, 44, 480, 292, "#5b616d", 14, 3) + R(54, 58, 452, 264, "#7b828f", 8, 1.6) + f.map((c, i) => { const x = 74 + (i % 4) * 108, y = 70 + Math.floor(i / 4) * 82; return P(`M${x + 6} ${y + 28}C${x - 6} ${y + 4} ${x + 12} ${y} ${x + 44} ${y}C${x + 76} ${y} ${x + 94} ${y + 4} ${x + 82} ${y + 28}V${y + 70}H${x + 6}Z`, c, 2.6) + TX(x + 44, y + 46, i + 1, { s: 21, f: i % 4 < 2 ? "#fff" : S }); }).join("") + TX(280, 30, "innerst i ovnen", { s: 17, v: 500 }) + TX(280, 361, "ved ovnsdøra", { s: 17, v: 500 }), "Et stekebrett med tolv brødskiver. Skivene til venstre er mørke, og de til høyre er lyse.", 440); };
// Tre potetbiter av samme vekt: hele, delt i to, delt i åtte
const poteter = () => { const kub = (x, y, s, n) => { const d = s * .34, l = s / n; let u = P(`M${x} ${y}h${s}v${s}h${-s}Z`, "#f0d98c", 2.6) + P(`M${x} ${y}l${d} ${-d}h${s}l${-d} ${d}Z`, "#f8e9b4", 2.6) + P(`M${x + s} ${y}l${d} ${-d}v${s}l${-d} ${d}Z`, "#d9b85c", 2.6); for (let i = 1; i < n; i++) u += strek(`M${x + i * l} ${y}v${s}M${x} ${y + i * l}h${s}M${x + i * l} ${y}l${d} ${-d}M${x + i * d / n} ${y - i * d / n}h${s}M${x + s} ${y + i * l}l${d} ${-d}M${x + s + i * d / n} ${y - i * d / n}v${s}`, S, 2); return u; };
  return fig(600, 214, R(0, 0, 600, 214, "#f3ecdc", 12, 0) + kub(54, 66, 84, 1) + kub(254, 66, 84, 2) + kub(454, 66, 84, 4) + TX(110, 184, "1 bit", { s: 18 }) + TX(110, 205, "25–30 minutter", { s: 15.5, v: 500 }) + TX(310, 184, "8 biter", { s: 18 }) + TX(310, 205, "rundt 15 minutter", { s: 15.5, v: 500 }) + TX(510, 184, "64 biter", { s: 18 }) + TX(510, 205, "rundt 8 minutter", { s: 15.5, v: 500 }), "Like mye potet delt i én, åtte og sekstifire biter. Jo mindre biter, jo kortere koketid.", 600); };
// Tre glass med deig: kjøleskap, benk, lunkent vannbad
const treglass = () => { const gl = (x, hoyde, t, u, f) => R(x, 40, 96, 170, "#ffffff", 8, 0) + klipp(`<rect x="${x}" y="40" width="96" height="170" rx="8"/>`, P(`M${x} ${210 - hoyde}C${x + 20} ${198 - hoyde} ${x + 76} ${198 - hoyde} ${x + 96} ${210 - hoyde}V212H${x}Z`, "#f3dcae", 2.4) + seri(Math.round(hoyde / 9), i => C(x + 12 + (i * 37) % 74, 204 - (i * 23) % Math.max(20, hoyde - 12), 2 + hoyde / 34, "#fff6df", 1.2, "#c9a873"))) + R(x, 40, 96, 170, "none", 8, 3, "#8aa4b8") + strek(`M${x - 6} 150H${x + 102}`, "#d8432a", 3, 'stroke-dasharray="7 5"') + TX(x + 48, 236, t, { s: 18 }) + TX(x + 48, 257, u, { s: 15.5, v: 500 }) + R(x + 20, 14, 56, 24, f, 12, 0); return fig(560, 268, R(0, 0, 560, 268, "#eef4f8", 12, 0) + gl(60, 66, "kjøleskapet", "4 grader", "#8fc3ee") + gl(232, 104, "benken", "21 grader", "#f5cf72") + gl(404, 156, "vannbadet", "37 grader", "#f08a5a"), "Tre glass med like mye deig etter 45 minutter. Deigen i vannbadet på 37 grader står høyest, deigen i kjøleskapet lavest.", 480); };
// Klokker etter hverandre: hvor lenge bakingen tar
const tidslist = (l, start) => { let t = start, x = 30, forrige = -99, opp = 0; const kl = m => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, "0")}`, px = 560 / l.reduce((a, q) => a + q[1], 0), smal = l.some(q => q[1] * px < 48);
  const klokke = (v = 500) => { opp = x - forrige < 40 && !opp ? 1 : 0; forrige = x; return strek(`M${rd(x)} ${opp ? 30 : 46}V56`, S, 2) + TX(x, opp ? 22 : 38, kl(t), { s: 14.5, v }); };
  const b = l.map(([n, m, f]) => { const w = m * px, trang = w < 48, u = klokke() + R(x, 56, w, 58, f, 6, 2.4) + (trang ? strek(`M${rd(x + w / 2)} 108V122`, S, 1.6) + TX(x + w / 2, 137, `${n} ${m} min`, { s: 14.5, v: 500 }) : TX(x + w / 2, 82, n, { s: 15.5 }) + TX(x + w / 2, 102, m + " min", { s: 14, v: 500 })); x += w; t += m; return u; }).join(""), h = smal ? 148 : 130;
  const slutt = klokke(700); return fig(620, h, R(0, 0, 620, h, "#fdf3e2", 10, 0) + b + slutt, "Tidslinje for bakingen fra " + kl(start) + " til " + kl(t), 620); };
Object.assign(V, { tidslist });

bok("mathelse-6", {
  navn: "Mat og helse 6", under: "Bakeriet på hjørnet", fag: ["mathelse"], trinn: 6, sett: ["mathelse-7"], tegn: ["mat", "kjokken", "matvei"], v: V, forside,
  om: "«Stengt i dag. Åpner igjen lørdag.» Skiltet har hengt på døra til Hjørnebakeriet i tretti år. Nå får 6B nøkkelen og 51 dager på seg til å åpne for én eneste lørdag.\n\nDu blir med på alt som må til: fyre opp en ovn som har stått stille, regne en bolleoppskrift om fra 24 til 96, lese det som står bak på pakka, og lage mat som alle rundt bordet kan spise. Boka har 30 oppskrifter, med forsøk og smaksprøver, og tabeller du kan slå opp i mens du lager mat.\n\nUnderveis samler klassen spor. For hvorfor kom den lørdagen aldri?",
  bruk: "Boka er både lærebok og kokebok. Les forklaringen, lag maten, og løs oppgavene etterpå.\n\nOppskriftene er til fire når det ikke står noe annet. Les hele oppskriften før du begynner, og finn fram alt utstyret. Der det står «Sammen med en voksen», gjelder det varme plater, ovn og skarpe kniver, helt til du har lært det skikkelig.\n\nHjørnebakeriet, Tangvik og menneskene i boka er funnet på. Det er butikkene, merkene og prisene også. Maten og reglene for trygg mat er virkelige. Tåler noen rundt bordet ikke en matvare, står det ofte et bytte nederst på kortet. Har du allergi selv, følger du alltid rådene du har fått fra legen.\n\nBakerst, i kapittel 7, ligger tabellene du trenger oftest: mål, vekt, temperaturer og hvor lenge maten holder. På skuff.no/skolen finner du mange flere oppgaver til hver del.",
  ord: ORD
}, () => [
/* ================= 1 BJØRNEN VÅKNER ================= */
{ navn: "Bjørnen våkner", f: skiltet(), laer: ["bruke termometer til å lage trygg mat", "forklare hvordan varmen kommer inn i maten, og velge riktig metode", "bake med gjær, bakepulver, pisket luft og damp", "lage saus og suppe uten klumper, og redde dem som er blitt feil"],
  inn: [
    `Nøkkelen er lang som en finger. Bastian får lov til å prøve først. Han har gledet seg til at det skulle knirke, men låsen går rundt med en gang. Den er nysmurt.

Innenfor er det halvmørkt og stille. Vanja har veddet på at det lukter mugg. Det gjør det ikke. Det lukter grønnsåpe.

Slik begynner det, torsdag 20. august 2026. Frøydis, som har 6B i mat og helse, har fått et brev i skolens postkasse. Det er skrevet på maskin, og det mangler navn nederst.`,
    { regel: "Til 6B.\n\nDere kan få låne Hjørnebakeriet lørdag 10. oktober. Det koster ingenting. Jeg har to krav.\n\n**1.** Alle som handler, skal kunne stole på maten. *Alle.*\n\n**2.** Finn ut hvorfor skiltet aldri ble tatt ned. Skriv svaret på baksiden av det.\n\nNøkkelen ligger ved. Hilsen eieren", navn: "Brevet" },
    `Skiltet i døra ble hengt opp torsdag 10. oktober 1996. *Stengt i dag. Åpner igjen lørdag.* Den lørdagen kom det folk og tok i døra. Det var låst. Det har det vært siden.

– Halve byen vet hvorfor, sier Frøydis. – Jeg også. Men vi har lovet å tie til dere har funnet det ut selv. Spør om hva dere vil, bortsett fra akkurat det.

Yosef teller på fingrene. Lørdag 10. oktober 2026 er det tretti år siden, på dagen. Til da er det 51 dager.`,
    { f: gjeng(), stor: true, t: "Fem av de 24 i klassen, læreren deres og vaktmesteren. *Áhkku* er bestemor på nordsamisk." },
    `Klassen går fra rom til rom. Alt står på plass: bakebordet, eltemaskinen, hyllene. På veggen henger et innrammet svennebrev til bakermester Torolf Vang, fra 1980. Og innerst står ovnen. Den er høy som en voksen, svart, og har tre luker over hverandre. På et messingskilt står det *Bjørnen*.`,
    { f: plan(), stor: true, t: "Hjørnebakeriet sett ovenfra." },
    `Vaktmester Tolle har fulgt klassen over gata med en kasse verktøy. Han rekker den inn gjennom døra.

– Kommer du ikke inn? spør Márjá.

– Jeg har skitne sko, sier Tolle.

Den kvelden henger Frøydis opp ei tavle i klasserommet. Alle får foreslå én grunn til at bakeriet aldri åpnet. Så skal teoriene prøves, én etter én, mot det klassen finner.`,
    { f: tavle(), t: "Fire teorier. Hvilken tror du mest på akkurat nå?" }
  ],
  del: [
  { navn: "Mellom 8 og 60", ferd: ["mh6-trygg"], km: "KM13625", antall: [2, 1, 2, 1, 2], inn: [
    `Ved siden av kjølerommet henger ei liste i et plastomslag. Noen har skrevet i den hver eneste morgen.`,
    { f: ovnsbok("Oktober 1996", ["Tirsdag 8.: kjøl 4°, frys −19°. T.V.", "Onsdag 9.: kjøl 3°, frys −19°. T.V.", "Torsdag 10.: kjøl 3°, frys −20°. T.V."], { bok: "Temperaturliste" }), t: "Lista ble ført til og med den siste dagen." },
    `– Han *målte*, sier Yosef. – Hver dag. Til og med den siste.

Hvorfor er det så viktig? Fordi du ikke kan se, smake eller lukte om det er farlige bakterier i maten. Men du kan måle om de har det bra.

### Der bakterier trives

Bakterier er levende, og de deler seg. Én blir til to, og to blir til fire. Hvor fort det går, avhenger mest av temperaturen.`,
    { f: F.bilde("temperaturer", { navn: true }), t: "Den røde delen er faresonen, fra 8 til 60 grader." },
    `- I **fryseren**, ved −18 grader, tar bakteriene pause. De dør ikke. Når maten tiner, våkner de.
- I **kjøleskapet**, ved 4 grader, går det svært langsomt.
- Mellom **8 og 60 grader** deler de seg fort. Dette kaller vi **faresonen**.
- Over **60 grader** vokser de ikke lenger. Mat som holdes varm på et bord, må derfor være varmere enn det.
- Ved **75 grader** dør de farlige bakteriene raskt.

Tabellen viser hvor fort det kan gå i lunken kjøttsaus på benken.`,
    { tab: [["Timer på benken", "Bakterier i ett gram"], ["0", "100"], ["2", "600"], ["4", "4000"], ["6", "25 000"]], t: "Omtrentlige tall. Etter seks timer er det 250 ganger så mange." },
    { regel: "Mat som skal være kald, står høyst **to timer** framme. Mat som skal være varm, holdes over **60 grader**. Rester settes i kjøleskapet samme kveld og spises innen **2–4 dager**.", navn: "Totimersregelen" },
    `### Hvorfor midten er viktigst

På en hel biff sitter bakteriene utenpå. Stekepanna tar dem. Kvernes kjøttet, blir det som var utenpå, blandet inn overalt. Derfor må kjøttdeig, farse og fugl ha **75 grader i midten**, for midten er den delen som blir varm sist. Den temperaturen kalles **kjernetemperaturen**.

Et steketermometer har målepunktet ytterst i spissen. Stikk den inn i den tykkeste delen, og stopp midt i. Treffer du et bein, måler du beinet, og det kan være varmere enn kjøttet. Mål gjerne to steder, og vask spissen med såpe mellom rå og ferdig mat.`,
    { rad: [{ f: F.steketermometer({ grader: 61, ting: F.mat("kyllinglar", { b: 100, x: 4, y: 0 }) }), t: "Ikke ferdig, selv om skinnet er brunt." }, { f: F.steketermometer({ grader: 75, ting: F.mat("kyllinglar", { b: 100, x: 4, y: 0 }) }), t: "Ferdig og trygg." }] },
    { feil: "Mange tror at de kan se på kjøttet om det er ferdig.", rett: "Farge lurer oss. Kjøttdeig kan bli brun før den er varm nok, og kylling kan være litt rosa ved beinet selv om den er trygg. Mål." },
    `### Kaldt, men fort

Middagen i dag kan bli en fin lunsj i morgen, hvis restene kommer seg gjennom faresonen i tide. Mat som skal spares, må ned **fra 60 til 10 grader på høyst to timer**. En stor gryte med lokk klarer ikke det. Den kan være lunken neste morgen.`,
    { gjor: "**Du trenger:** 2 liter varmt vann fra springen, en liten, høy kjele, en langpanne, et steketermometer og en klokke.\n\n**Gjett først:** Hvor varmt er vannet i kjelen etter en time? Og i langpanna?\n\n1. Hell én liter i kjelen og én liter i langpanna. Sett begge på benken.\n2. Mål begge med en gang, og så hvert tiende minutt i en time.\n3. Skriv tallene i en tabell.\n\n**Se etter:** Det tynne laget faller fortest, for det har mye større overflate mot lufta.\n\n**Bruk det:** Hvor ville du hatt en stor porsjon kjøttsaus?", navn: "Forsøk: grunt eller dypt" },
    O({ tittel: "Kylling og rotgrønnsaker i én form", porsjoner: 4, tid: "1 ¼ time", ovn: "180 grader", voksen: "med kniven og ved ovnen", bilde: F.mat("kyllinglar", { b: 130 }), ting: [[4, "", "kyllinglår (ca. 1 kg)"], [600, "g", "poteter"], [3, "", "gulrøtter"], [1, "", "løk"], [2, "ss", "rapsolje"], [1, "ts", "salt"], [2, "ts", "paprikapulver"], [1, "ts", "tørket timian"]], utstyr: ["langpanne", "skjærefjøl", "grønnsakskniv", "liten bolle", "steketermometer", "grytekluter"], steg: ["Sett ovnen på 180 grader over- og undervarme.", "Vask og kutt grønnsakene først. Potetene i biter på 3 cm, gulrøttene litt mindre, løken i båter.", "Bland grønnsakene med 1 ss olje og halvparten av saltet i langpanna.", "Rør resten av olje, salt, paprika og timian i en bolle. Smør blandingen på kyllingen, og legg den oppå grønnsakene med skinnet opp.", "Vask hender, benk, bolle og fjøl med såpe. Skyll aldri rå kylling. Da spruter bakteriene utover kjøkkenet.", "Stek midt i ovnen i 45–50 minutter.", "Mål i den tykkeste delen, uten å komme borti beinet. Er det 75 grader?"], tips: "Uten kjøtt: Bruk to bokser kikerter i stedet. Stek alt på 200 grader i omtrent 40 minutter, til potetene er møre. Kikertene blir sprø utenpå." }),
    `### Slik vet du at den er ferdig

Termometeret viser 75, og gaffelen går lett inn i potetene. Er kyllingen ferdig, men potetene harde, var bitene for store. Ta ut kyllingen, og la grønnsakene stå ti minutter til. Er skinnet blekt, kan du sette på grillelementet de siste to minuttene og bli stående og passe på.

### Rester, ris og frossen mat

Blir det noe til overs, bruker du det forsøket viste: Legg maten i en grunn form. Vil du ha det enda raskere, setter du formen i kaldt vann i vasken og bytter vannet når det blir lunkent. Rør av og til. Lokket legger du på først når maten er kald, for et lokk holder på varmen.

Ris og pasta må også fort i kjøleskapet. En bakterie som kan leve i dem, lager en gift som *tåler koking*. Da hjelper det ikke å varme opp maten etterpå.

Og frossen mat? Den tiner i kjøleskapet, på et fat nederst. På benken er utsiden i faresonen lenge før midten er tint.`,
    { snakk: "Klassen skal ta med pastasalat på tur. Bussen går klokka 9, og dere spiser klokka 13. Hva må dere tenke på fra salaten lages, til den siste har forsynt seg?" },
    { visste: "Før i tida satte folk grøtgryta i ei kasse med høy. Høyet holdt på varmen, og grøten ble ferdig av seg selv mens de arbeidet ute. Prøv selv: En kjele med lokk, pakket inn i et teppe, er fortsatt varm etter en time." }
  ], oppg: [
    { grad: 1, sp: "Hva er riktig temperatur? a) i kjøleskapet b) i fryseren c) i midten av en kjøttkake", svar: "a) 4 grader eller litt mindre b) −18 grader eller kaldere c) minst 75 grader" },
    { grad: 2, sp: "Tabellen viser bakterier i kjøttsaus på benken. Hvor mange ganger så mange er det etter fire timer som ved starten?", svar: "4000 : 100 = 40 ganger så mange." },
    { grad: 4, sp: "Yosef har laget en stor gryte linsesuppe. Den er 90 grader klokka 17.00. Skriv nøyaktig hva han bør gjøre, i rekkefølge, for at resten skal være trygg i morgen.", linjer: 4, svar: "For eksempel: Hell suppa i to eller tre grunne former. Sett dem i kaldt vann uten lokk, rør og bytt vannet. Når den er under omtrent 10 grader, og senest etter to timer, legges lokket på, og formen settes i kjøleskapet. Spis innen 2–4 dager, og varm opp til 75 grader." },
    { grad: 5, sp: "Teori C på tavla er at noen ble syke av maten fra bakeriet. Klassen bruker temperaturlista som bevis mot teorien. Hva beviser lista, og hva beviser den *ikke*?", linjer: 4, svar: "Lista viser at kjøleskap og fryser hadde riktig temperatur, og at bakeren var nøye helt til siste dag. Den viser ikke om maten ble varmet nok, eller om noen glemte å vaske hendene. Teorien er altså mye mindre sannsynlig, men ikke umulig. Flere bevis hjelper, for eksempel om noen i byen husker at folk ble syke." }
  ] },
  { navn: "Tre veier inn i maten", ferd: ["mh6-varme"], km: "KM13625", antall: [1, 2, 1, 1, 2], inn: [
    `Mandag kom det en elektriker for å se på Bjørnen. Han skiftet et par pakninger og støvsugde bak. Ellers var det ingenting galt. Torsdag 27. august vrir Frøydis bryteren. Det brummer dypt nede i ovnen, og så begynner lukene å tikke mens metallet utvider seg.

– Da var det ikke *ovnen*, sier Vanja. Hun gleder seg til å stryke teori B.

De har kjøpt tolv skiver loff og legger dem tett på et stekebrett. Ikke for å spise dem. De skal lage et kart.`,
    { f: ovnskart(), t: "Tolv like brødskiver etter åtte minutter på 200 grader i den midterste luka." },
    { tenk: "Hva forteller brettet om Bjørnen? Hva må de gjøre når de steker boller?", svar: "Den er varmest på venstre side og kaldest til høyre. De kan snu brettet når halve steketiden er gått, og la være å sette det som brenner lett, helt til venstre." },
    `Ingen ovn er helt jevn. Den hjemme hos deg er det heller ikke. Prøv gjerne det samme der. Da vet du hvor kaken bør stå.

### Ledning, strømning og stråling

Varme går alltid fra det varme til det kalde. Den har tre måter å komme fram på.`,
    { f: F.bilde("varmeoverforing", { navn: true }), t: "I ovnen er ofte alle tre med." },
    `**Ledning** er varme som går rett fra en ting til en annen som den ligger inntil: fra plata til panna, og fra panna til egget. Metall leder godt. Tre, luft og tørr klut leder dårlig, og derfor holder du i en tørr gryteklut. Er kluten våt, leder den godt, og da brenner du deg.

**Strømning** er varme som blir med noe som flytter på seg. I en kjele med vann stiger det varme vannet, og det kalde synker ned. Slik blir hele kjelen varm. I en ovn med varmluft blåser ei vifte lufta rundt. Da går det fortere, og du setter ovnen omtrent **20 grader lavere** enn det står i en oppskrift for over- og undervarme.

**Stråling** er varme som går gjennom lufta uten at noe berører maten. Det er den du kjenner i ansiktet foran et bål, og den som lager brun skorpe under grillelementet.`,
    { gjor: "**Du trenger:** en metallskje, en tresleiv, en plastskje, tre like små klatter kaldt smør, tre tørre erter og en høy kopp eller et glass som tåler kokende vann.\n\n1. Fest en ert øverst på hvert skaft med en smørklatt.\n2. En voksen heller varmt vann i koppen. Sett skjeene ned i, med skaftet opp.\n3. Hvilken ert faller først? Gjett før du ser.\n\n**Hvorfor?** Varmen går oppover skaftet ved ledning. I metall går det fort, så smøret smelter der først. Erten på tresleiven blir ofte sittende.", navn: "Forsøk: ertekappløpet" },
    `### Vannet stopper på hundre

Vann blir aldri varmere enn omtrent 100 grader i en vanlig kjele. Får det mer varme, blir det til damp i stedet. Potetene blir altså ikke ferdige fortere om det fosskoker. De bare smuldrer opp. Når vannet koker, skrur du ned og legger på lokk. Det sparer strøm, og kjøkkenet slipper å bli en badstue.

Pass på dampen når du løfter lokket. Vipp det opp på den siden som vender *bort* fra deg.

### Brunt smaker mer

Kokt potet er hvit og mild. Stekt potet er brun, sprø og smaker mye mer. Forskjellen kommer ved omtrent **140 grader**. Da blir protein og sukker i overflaten til mange nye smaker og en brun farge. Det kalles bruning.`,
    { f: F.bilde("bruning", { navn: true, maks: 330 }), t: "Når skiva er svart, er de gode smakene borte igjen." },
    `Så lenge overflaten er våt, holder vannet den nede på 100 grader. Det er forklaringen på tre gode råd:

- Tørk maten med kjøkkenpapir før du steker den.
- La panna bli varm først.
- Legg ikke bitene oppå hverandre. Da damper de.`,
    `### Små biter blir fort ferdige

Varmen må gå fra utsiden og helt inn til midten. Halverer du veien, går det mye fortere. Like store biter blir ferdige samtidig.`,
    { f: poteter(), stor: true, t: "Samme mengde potet i kokende vann, delt på tre måter. Tidene er omtrentlige." },
    `### Hvilken metode velger du?`,
    { tab: [["Metode", "Varmen kommer fra", "Passer til", "Smak"], ["Koke", "vann, 100 grader", "poteter, pasta, egg, supper", "mild, saftig"], ["Dampe", "damp, 100 grader", "brokkoli, fisk", "mild, frisk farge"], ["Steke i panne", "panna", "fisk, egg, kjøtt i skiver", "brun skorpe"], ["Bake i ovn", "luft og stråling", "brød, rotgrønnsaker, hele stykker", "skorpe rundt, saftig inni"], ["Woke", "svært varm panne", "tynne strimler som røres hele tida", "sprøtt og litt svidd"]] },
    O({ tittel: "Sprø potetbåter", porsjoner: 4, tid: "50 min", ovn: "225 grader", voksen: "med kniven og ved ovnen", bilde: F.mat("potet", { b: 130 }), ting: [[1, "kg", "faste poteter"], [3, "ss", "rapsolje"], [1, "ts", "salt"], [1, "ts", "paprikapulver"], [1, "krm", "pepper"]], utstyr: ["grønnsaksbørste", "skjærefjøl", "kokkekniv", "rent kjøkkenhåndkle", "stekebrett", "bakepapir"], steg: ["Sett ovnen på 225 grader. Skrubb potetene. Skallet skal være på.", "Del hver potet i to på langs. Legg den flate siden ned, og del hver halvdel i tre eller fire båter.", "Skyll båtene i kaldt vann. Da går det løse, hvite stivelsesmelet av.", "Tørk dem helt tørre i håndkleet. Dette er det viktigste steget.", "Vend dem i olje, salt og krydder. Legg dem i ett lag på brettet, med en flat side ned.", "Stek midt i ovnen i 30–35 minutter. Snu dem når halve tiden er gått."], tips: "Søtpotet blir ferdig på omtrent 25 minutter og blir mykere, for den har mer sukker og mindre stivelse." }),
    { rad: [{ f: F.bilde("tunnelgrep", { navn: true }), t: "Tunnelgrepet når du deler potetene i to." }, { f: F.bilde("skjaereteknikk", { navn: true }), t: "Bjørneklo når du skjærer båter og skiver." }] },
    `**Myke og bleke båter?** Da var de for våte, eller de lå for tett. Bruk to brett neste gang. **Brune utenpå og harde inni?** Da var båtene for tykke.`,
    { eks: "Bastian skal ha kokte poteter på bordet klokka 17.00. De er store og hele, og han har glemt tida. Klokka er 16.35. Vannet bruker 8 minutter på å koke opp. Rekker han det?", los: ["Hele, store poteter trenger omtrent 25–30 minutter. 16.35 + 8 minutter = 16.43. Så 30 minutter til: 17.13. **Det rekker han ikke.**", "Deler han hver potet i to, tar kokingen omtrent 18 minutter: 16.43 + 18 minutter = 17.01.", "I terninger på 2 cm trenger de omtrent 8 minutter: ferdig 16.51. Da rekker han å lage potetmos også."], navn: "Eksempel: potetene er sene" },
    `### Når du brenner deg

Fett i ei panne kan bli nesten dobbelt så varmt som kokende vann, og damp gir fra seg mye varme når den treffer huden. Hvis noen brenner seg: Skyll med **lunkent, rennende vann i 20 minutter** med en gang. Ikke is, og ikke smør. Er brannsåret stort, i ansiktet eller på hendene, skal en voksen ringe lege eller 113. Tar det fyr i en kjele, roper du på en voksen, legger på lokket og skrur av plata. **Hell aldri vann på brennende fett.**`,
    { f: F.bilde("brann", { navn: true }), t: "Lokket tar fra ilden lufta den trenger." }
  ], oppg: [
    { grad: 1, sp: "Hva er lurest: å løfte en varm langpanne med en tørr eller en våt gryteklut? Hvorfor?", svar: "En tørr. Vann leder varme godt, så gjennom en våt klut brenner du deg." },
    { grad: 3, sp: "I en oppskrift står det «200 grader over- og undervarme». Du har en varmluftsovn. a) Hva stiller du ovnen på? b) Hvorfor?", svar: "a) Omtrent 180 grader. b) Vifta blåser den varme lufta mot maten hele tida, så varmen kommer fortere inn." },
    { grad: 4, sp: "Vanja steker sopp. Panna er full, soppen blir grå, og det står vann i bunnen. Forklar hva som har skjedd, og skriv to ting hun kan gjøre annerledes.", linjer: 3, svar: "Det er for mye i panna, så vannet fra soppen koker i stedet for å fordampe. Da kommer ikke overflaten over 100 grader, og soppen blir ikke brun. Hun kan steke litt om gangen, la panna bli varmere først, og vente med saltet." },
    { grad: 5, sp: "Lag et ovnskart hjemme eller på skolen, slik klassen gjorde. Tegn brettet med tolv ruter. Skriv hvor mørk hver skive ble fra 1 til 5, og skriv et råd til den som skal steke boller i ovnen din. (Skivene kan bli krutonger etterpå.)", linjer: 5, svar: "Rutenettet skal vise hvor ovnen er varmest og kaldest. Et godt råd bruker målingene, for eksempel: «Innerst til høyre er det varmest. Snu brettet etter halve tida, og sett aldri kaken helt inntil bakveggen.»" }
  ] },
  { navn: "Fire måter å løfte en deig på", ferd: ["mh6-bakst"], km: "KM13625", antall: [2, 1, 2, 1, 2], inn: [
    `Melsekken på ti kilo lander på bakebordet med et dump, og ei hvit sky står opp av den.

– Jeg går ut, sier Rima og tar jakka si. Hun har **cøliaki** og kan ikke spise hvete, rug eller bygg. Melstøv legger seg på hender, håndklær og leppene, og hun vil ikke ha det i munnen. Klassen har gjort en avtale: Når melet er fram, tar hun jobben ved kassa eller ute.

Tolle, som holder på med et lys over døra, finner ut at han må flytte bilen.

Et brød er mest hull. Hullene er gass som er fanget i deigen, og bakerens jobb er å lage gassen, fange den og steke deigen før den slipper ut. Det finnes fire måter å gjøre det på.`,
    { f: F.bilde("heving", { navn: true }), t: "Alle fire lager små hull. Forskjellen er hva som fyller dem." },
    `### 1. Gjær

**Gjær** er en sopp, så liten at det er milliarder av dem i en pakke. Den spiser sukker fra melet og slipper ut gass. Den liker seg best når det er lunkent, rundt 37 grader. Er væsken over 50 grader, dør gjæren, og da hever ingenting. Kald væske går fint, men da må deigen få lengre tid.

Gassen må også holdes fast. Når hvetemel blir vått, henger to av proteinene i melet seg sammen til **gluten**, et seigt nett. Når du elter, blir nettet sterkt og strekkbart, som mange små ballonger.`,
    { f: F.bilde("gluten", { navn: true }), t: "Nettet av gluten, før og etter elting." },
    { gjor: "**Du trenger:** 3 dl hvetemel, 1 ts tørrgjær, 1 ts sukker, 2 dl lunkent vann, tre like, høye glass, en tusj og en bolle med vann på 37 grader.\n\n1. Rør alt til en tykk røre. Fordel den likt i de tre glassene, og sett en strek ved overflaten.\n2. Sett ett glass i kjøleskapet, ett på benken og ett i den lunkne bollen.\n3. **Gjett** hvor høyt hver røre står etter 45 minutter.\n4. Mål hvert kvarter. Fyll på lunkent vann i bollen når den blir kald.\n\n**Hvorfor bruker vi like mye i alle glassene?** Fordi bare temperaturen skal være forskjellig. Ellers vet vi ikke hva som gjorde utslaget.", navn: "Forsøk: tre temperaturer", f: treglass(), bred: true },
    { f: F.bilde("korn", { navn: true }), side: true, t: "Et hvetekorn i snitt, og de to slagene mel." },
    `### Fint eller sammalt?

Mel er malte korn. I **sammalt mel** er hele kornet med. I **siktet** hvetemel er skallet og kimen siktet bort, og bare den hvite kjernen er igjen. Sammalt mel har mer fiber og smaker mer, men skallet er som små skår som skjærer hull i glutennettet. Derfor blander bakeren de to.`,
    O({ tittel: "Hjørnebrødet", porsjoner: 2, enhet: "brød", tid: "3 timer", ovn: "250 og 200 grader", voksen: "ved ovnen", bilde: F.mat("grovbrod", { b: 130 }), ting: [[500, "g", "sammalt hvetemel"], [200, "g", "hvetemel"], [10, "g", "salt (½ ss)"], [0.5, "pk.", "gjær"], [5.5, "dl", "lunkent vann"]], utstyr: ["kjøkkenvekt", "stor bolle", "sleiv", "to brødformer", "rent kjøkkenhåndkle", "steketermometer", "rist"], steg: ["Rør gjæren ut i vannet. Ha i alt melet og saltet.", "Elt i 10 minutter i maskin eller 15 minutter for hånd. Deigen skal være klissete.", "Dekk bollen, og la deigen heve i 1 time, til den er dobbelt så stor.", "Del deigen i to. Form to brød med litt mel på hendene, og legg dem i smurte former.", "La dem etterheve i 40 minutter. Sett ovnen på 250 grader imens.", "Sett brødene nederst i ovnen, og skru ned til 200 grader med en gang.", "Stek i 40–45 minutter. Avkjøl på rist, uten form."], tips: "Hvorfor så varmt først? Gassen utvider seg fort, og dampen løfter brødet en siste gang før skorpa blir hard." }),
    `### Slik vet du at det er ferdig

Bank på undersiden. Det skal høres hult ut, som om du banker på en dør. Et termometer i midten viser omtrent 96 grader. Vent til brødet er kaldt før du skjærer. Mens det er varmt, holder stivelsen fortsatt på å sette seg, og skiva blir klissete.

*Fingerprøven* forteller når deigen er ferdig hevet. Trykk en finger lett i den. Spretter gropen rett ut, trenger den mer tid. Fylles den sakte, er den klar. Blir gropen stående, har den hevet for lenge.`,
    { tab: [["Hva ble galt?", "Hva var grunnen?", "Neste gang"], ["Flatt og tungt", "Død gjær, for kort heving eller for lite elting", "Kjenn på vannet, og gi deigen tid"], ["Falt sammen i ovnen", "Etterhevet for lenge", "Bruk fingerprøven"], ["Tørt og smuldrete", "For mye mel", "Vei melet, og la deigen være klissete"], ["Rå stripe i bunnen", "For kort steketid", "Mål 96 grader i midten"]], t: "Feilsøking for gjærbakst." },
    { eks: "Klassen begynner å elte klokka 9.10. Når er Hjørnebrødet ferdig?", f: tidslist([["elte", 15, "#f7d9a4"], ["heve", 60, "#cfe8c6"], ["forme", 10, "#f7d9a4"], ["etterheve", 40, "#cfe8c6"], ["steke", 45, "#f3b08e"]], 550), los: ["Legg sammen tidene: 15 + 60 + 10 + 40 + 45 = 170 minutter.", "170 minutter er 2 timer og 50 minutter.", "9.10 + 2 timer og 50 minutter = **12.00**. Så må brødet bli kaldt."], navn: "Eksempel: når kan vi spise?" },
    `### 2. Bakepulver

Bakepulver er natron, noe surt og litt stivelse. I boksen er det tørt, og ingenting skjer. Når det blir vått, begynner natronet og syra å lage gass, og i varmen lager de enda mer. Det er ferdig på minutter. Derfor rører du **lite**, og setter bakverket **rett i ovnen**.

Bakepulver har ikke tid til å lage smak, slik gjæren gjør. Til gjengjeld kan du spise nybakt en halvtime etter at du begynte.`,
    O({ tittel: "Scones på en halvtime", porsjoner: 8, enhet: "scones", tid: "30 min", ovn: "230 grader", voksen: "ved ovnen", bilde: F.mat("rundstykke", { b: 130 }), ting: [[6, "dl", "hvetemel (gjerne halvparten sammalt)"], [3, "ts", "bakepulver"], [0.5, "ts", "salt"], [50, "g", "kaldt smør"], [4, "dl", "kefir"]], utstyr: ["bolle", "sleiv", "stekebrett", "bakepapir", "spiseskje"], steg: ["Sett ovnen på 230 grader. Legg bakepapir på brettet.", "Bland mel, bakepulver og salt i bollen.", "Smuldre smøret inn med fingertuppene til det ligner grove brødsmuler.", "Hell i kefiren. Rør bare til melet er borte. Det skal være klumpete og klissete.", "Legg åtte topper på brettet med ei skje.", "Stek midt i ovnen i omtrent 12 minutter, til de er gylne. Spis dem lune."], tips: "Uten melk: Bruk margarin uten melk og 3 ½ dl havredrikk med 1 ss sitronsaft. Syra setter fart i bakepulveret." }),
    `Ble de tunge og seige? Da rørte du for lenge. Eltingen som gjør brød godt, gjør scones til gummi.

### 3. Pisket luft og 4. damp

I sukkerbrød er det ikke noe hevemiddel i det hele tatt. Der pisker du egg og sukker til en lys, luftig **eggedosis**. Luftboblene er hevingen, så melet må vendes forsiktig inn.

**Damp** er den sterkeste av de fire. En dråpe vann som blir til damp, tar over tusen ganger så stor plass. I en ovnspannekake er røra så våt, og ovnen så varm, at dampen løfter den opp i bobler langs kanten. Oppskriften er nøyaktig den samme som for pannekaker i panne. Bare varmen er en annen.`,
    O({ tittel: "Ovnspannekake", porsjoner: 4, tid: "45 min", ovn: "225 grader", voksen: "ved ovnen", bilde: F.rett("pannekaker"), ting: [[3, "dl", "hvetemel"], [0.5, "ts", "salt"], [6, "dl", "melk"], [3, "", "egg"], [1, "ss", "smør til langpanna"], "Oppå", [2, "", "epler i tynne båter"], [1, "ts", "kanel"]], utstyr: ["bolle", "visp", "liten langpanne eller stor form", "grytekluter"], steg: ["Sett ovnen på 225 grader.", "Visp mel, salt og halvparten av melken helt glatt. Ha i resten av melken og eggene.", "Smør langpanna godt, også oppover kantene.", "Hell i røra. Spre eplebåtene utover, og dryss kanel på.", "Stek midt i ovnen i 25 minutter uten å åpne døra.", "Kanten har blåst seg opp. Den synker når dampen slipper ut, og det skal den gjøre."], tips: "Bytt eplene med brokkoli, løk og litt ost, så har du middag i stedet." }),
    { tenk: "I skapet i bakeriet står det en boks bakepulver som gikk ut på dato i mars 1997. Hvordan kan klassen finne ut om det virker ennå, uten å bake med det?", svar: "Rør en teskje av det i litt varmt vann, og gjør det samme med nytt bakepulver. Det nye bruser kraftig. Har det gamle vært fuktig, har det alt brukt opp gassen, og da skjer det nesten ingenting." }
  ], oppg: [
    { grad: 1, sp: "Hva løfter bakverket? Velg mellom gjær, bakepulver, pisket luft og damp. a) ovnspannekake b) sukkerbrød c) hveteboller d) muffins", svar: "a) damp b) pisket luft c) gjær d) bakepulver" },
    { grad: 2, sp: "Hvor grovt er Hjørnebrødet? Det er 500 g sammalt mel av 700 g mel til sammen. Regn ut prosenten.", svar: "500 : 700 ≈ 0,71, altså omtrent 71 %." },
    { grad: 4, sp: "Bastian vil spare tid. Han lager scones-røra klokka 8 og steker den klokka 10. Hva går galt, og hvorfor går det bra å gjøre det samme med en gjærdeig?", linjer: 3, svar: "Bakepulveret begynner å lage gass med en gang det blir vått. Etter to timer er mye av gassen borte, og sconesene blir flate. Gjæren lever og lager ny gass hele tida, og glutennettet holder på den. En gjærdeig kan til og med stå i kjøleskapet over natta." },
    { grad: 5, sp: "Planlegg et forsøk som viser om salt gjør at gjærdeig hever saktere. Skriv hva du endrer, hva du holder likt, hva du måler, og hva du tror.", linjer: 5, svar: "Endre bare mengden salt, for eksempel ingen, ½ ts og 2 ts i tre like deiger. Hold mel, vann, gjær, temperatur, glass og tid likt. Mål høyden hvert kvarter. Mye salt bremser gjæren, så den salteste deigen hever saktest." }
  ] },
  { navn: "Tykt, tynt og klumper", ferd: ["mh6-saus"], km: "KM13625", antall: [1, 2, 1, 2, 2], inn: [
    `På lørdagen skal det være suppe til dem som er sultne på ordentlig. Frøydis setter ei gryte på plata, og Yosef drysser en skje potetmel rett i den varme suppa. Det blir ikke tykt. Det blir fjorten hvite kuler.

– Fint, sier Frøydis. – Da vet vi hvordan vi *ikke* gjør det.

### Hva er det som skjer?

Mel, potetmel og maizena er fulle av **stivelse**. Stivelseskornene er bitte små og harde. I varm væske suger de til seg vann. Fra omtrent 65 grader **sveller** de til mange ganger størrelsen, og til slutt lekker de ut tråder som gjør væsken tykk. Å gjøre noe tykt på denne måten heter å **jevne**.`,
    { f: F.bilde("jevning", { navn: true }), stor: true, t: "Det samme skjer med risgrøt og havregrøt." },
    `Heller du tørt mel i kokende væske, sveller de ytterste kornene med en gang og lager et skall. Inni er melet tørt, og det kommer ikke vann inn. Der har du klumpen. Kornene må altså skilles fra hverandre *før* de blir varme. Du kan velge mellom to måter:

1. Rør melet ut i **kaldt vann**, og hell blandingen i mens du rører.
2. Rør melet inn i **smeltet smør**, så hvert korn får et lag fett rundt seg.

### Hvit saus, mor til mange

Den andre måten gir hvit saus, som på fransk heter *béchamel*. Til fire: **2 ss smør, 3 ss hvetemel og 5 dl melk**. Smelt smøret, og rør inn melet. **Spe** med melken, litt om gangen, og visp hver gang til det er jevnt. La sausen småkoke i omtrent fem minutter, så melsmaken blir borte. Smak til med salt og litt pepper.`,
    { f: F.bilde("sausesteg", { navn: true }), stor: true, t: "Hvit saus i seks steg." },
    `Når du kan den, kan du mange: Med revet ost blir det ostesaus til blomkål. Med karri blir det karrisaus til fisk. Med dill og sitron passer den til laks. Tykkere blir den fyll i lasagne.

Potetmel virker litt annerledes. Det tykner fortere, blir gjennomsiktig og skal bare **så vidt** koke opp. Koker det lenge, blir sausen tynn og seig igjen.`,
    { gjor: "**Du trenger:** 2 ts potetmel, to glass, kaldt vann og kokende vann. En voksen heller det kokende.\n\n1. **Glass A:** Ha 1 ts potetmel rett i glasset, og hell på 1 dl kokende vann. Rør.\n2. **Glass B:** Rør 1 ts potetmel ut i 2 ss kaldt vann. Hell på 1 dl kokende vann mens du rører.\n3. Hell begge gjennom en sil.\n\n**Se etter:** Hvor mange klumper ligger igjen? Del en av dem i to. Er den våt eller tørr inni?", navn: "Forsøk: klumper med vilje" },
    { regel: "Fres løken først. Ha i det som trenger **lengst tid**, først, og det som blir fort ferdig, til slutt. Friske urter går i når gryta er av plata, for de mister smaken når de koker.", navn: "Suppe av hva som helst" },
    O({ tittel: "Hjørnesuppa", porsjoner: 4, tid: "35 min", voksen: "med kniven og ved komfyren", bilde: F.rett("suppe"), ting: [[1, "", "løk"], [4, "", "gulrøtter (ca. 400 g)"], [1, "ss", "rapsolje"], [1, "ts", "malt spisskummen"], [1, "ts", "paprikapulver"], [3, "dl", "røde linser"], [1, "l", "vann"], [1, "", "terning grønnsaksbuljong"], [0.5, "", "sitron"], ["", "", "persille på toppen"]], utstyr: ["stor gryte", "skjærefjøl", "grønnsakskniv", "sil", "sleiv", "stavmikser"], steg: ["Hakk løken. Skrell gulrøttene, og kutt dem i like tykke skiver.", "Fres løken i oljen på middels varme i 5 minutter. Den skal bli blank, ikke brun.", "Rør inn krydderet i et halvt minutt. Fettet drar smaken ut av det.", "Skyll linsene i silen. Ha dem i gryta med gulrøtter, vann og buljong.", "Kok opp, skru ned, og la det småkoke under lokk i 15–20 minutter.", "Ta gryta av plata. Hold stavmikseren helt nede i suppa før du slår den på.", "Smak til med sitronsaft og pepper. Dryss persille over."], tips: "Her er det ikke mel. Linsene koker ut, og stivelsen i dem jevner suppa. Les på buljongen: Noen har selleri, melk eller hvete i seg." }),
    { eks: "Du lager grønnsakssuppe som skal være ferdig klokka 17.00. Poteter i terninger trenger 10 minutter, gulrot i skiver 12, brokkoli 5 og frosne erter 2. Når skal hver av dem i?", los: ["Regn baklengs fra 17.00, for alt skal være ferdig samtidig.", "Gulrot: 17.00 − 12 minutter = **16.48**. Poteter: **16.50**.", "Brokkoli: **16.55**. Erter: **16.58**.", "Skriv klokkeslettene på et ark ved siden av gryta. Slik gjør kokker det også."], navn: "Eksempel: ferdig samtidig" },
    `### Først smake, så salte

En buljongterning er nesten halvt salt. Koker suppa lenge uten lokk, forsvinner vannet, mens saltet blir igjen. Derfor salter du **til slutt**, og bare etter at du har smakt. Bruk to skjeer: Hell litt fra den ene over i den andre, og smak av den. Da kommer det ikke spytt i gryta.

Mangler det noe, er det ikke alltid salt. Litt sitronsaft gjør smaken friskere. Er suppa for sur, hjelper en klype sukker eller en skvett fløte.`,
    { tab: [["Hva er galt?", "Slik redder du den"], ["Klumper", "Hell sausen gjennom en sil, eller bruk stavmikseren"], ["For tykk", "Spe med litt vann, melk eller kraft"], ["For tynn", "Småkok uten lokk, eller jevn med litt mel i kaldt vann"], ["For salt", "Ha i mer vann og flere grønnsaker eller poteter"], ["Svidd i bunnen", "Hell over i en ren kjele med en gang. Ikke skrap i bunnen"]], t: "Nesten alt kan reddes. Svidd smak er vanskeligst." },
    `Til bollene på lørdag trenger klassen noe gult og blankt i midten. Vaniljekrem er også en jevnet saus, bare søt og så tykk at skjea nesten står.`,
    O({ tittel: "Vaniljekrem", porsjoner: 24, enhet: "skoleboller", tid: "20 min + avkjøling", voksen: "ved komfyren", bilde: F.mat("egg", { b: 120 }), ting: [[5, "dl", "melk"], [2, "", "egg"], [4, "ss", "sukker"], [4, "ss", "maizena"], [2, "ts", "vaniljesukker"]], utstyr: ["kjele", "visp", "slikkepott", "skål", "bakepapir"], steg: ["Visp egg, sukker, maizena og 1 dl kald melk helt glatt i kjelen.", "Visp inn resten av melken.", "Varm opp på middels varme. Visp hele tida, også i hjørnene av bunnen.", "Når kremen tykner og det bobler så vidt, teller du til tretti mens du visper. Ta kjelen av plata.", "Rør inn vaniljesukkeret. Hell kremen i ei grunn skål.", "Legg bakepapir rett på overflaten, så det ikke blir snerk. Avkjøl fort, og sett den i kjøleskapet."], tips: "Vanja bruker havredrikk i stedet for melk. Det blir like tykt, for det er maizenaen og egget som jevner." }),
    `Kommer det små egge-trevler i kremen, har den kokt for hardt. Press den gjennom silen mens den er varm. Kremen er full av egg og melk, og bakterier liker den like godt som vi gjør. Den spises innen to dager.

### To streker over tavla

– Nå vet vi to ting, sier Vanja. Hun går fram til tavla.

Ovnen virker. Og en som skriver opp temperaturen i kjølerommet samme dag som han stenger for godt, har neppe slurvet med maten. Frøydis kan fortelle at ingen ble syke. *Det* var et spørsmål hun hadde lov til å svare på.`,
    { f: tavle("BC"), t: "Etter to torsdager." }
  ], oppg: [
    { grad: 1, sp: "Hvorfor skal melet røres ut i kaldt vann før det helles i den varme sausen?", svar: "Da skilles stivelseskornene fra hverandre før de sveller. Ellers blir det klumper." },
    { grad: 3, sp: "Oppskriften på hvit saus har 2 ss smør, 3 ss mel og 5 dl melk til fire. Hvor mye trenger du til åtte?", svar: "4 ss smør, 6 ss mel og 1 liter (10 dl) melk." },
    { grad: 3, sp: "Ordne arbeidet med ei suppe: *smake til med salt · frese løk · ha i persille · koke gulrøtter · ha i frosne erter*.", svar: "Frese løk, koke gulrøtter, ha i frosne erter, smake til med salt, ha i persille." },
    { grad: 5, sp: "Du skal lage ostesaus til en som ikke tåler gluten. Skriv en oppskrift til fire, med mengder og framgangsmåte. Hvilke ingredienser må du bytte, og hvorfor virker byttet?", linjer: 6, svar: "For eksempel: Rør 2 ss maizena ut i 1 dl kald melk. Varm 4 dl melk, visp inn blandingen, og la det så vidt koke opp til det tykner. Rør inn 2 dl revet ost og litt pepper. Hvetemelet er byttet med maizena, som er stivelse fra mais og ikke har gluten. Den jevner omtrent dobbelt så godt som hvetemel, så du trenger mindre." }
  ] }
  ],
  sam: ["**Faresonen** er fra 8 til 60 grader. Kjøleskapet skal ha 4 grader, fryseren −18.", "Kylling, kjøttdeig og oppvarmede rester skal ha **75 grader i midten**. Mål i den tykkeste delen.", "Mat som skal spares, skal fra 60 til 10 grader på høyst to timer. Bruk grunne former.", "Varme kommer fram ved **ledning**, **strømning** og **stråling**. Bruning begynner rundt 140 grader og trenger en tørr overflate.", "Deig løftes av **gjær**, **bakepulver**, **pisket luft** eller **damp**. Gluten er nettet som holder på gassen.", "Stivelse må skilles i **kaldt vann eller smeltet smør** før den varmes opp. Ellers blir det klumper.", "Smak før du salter."] }
]);
}
