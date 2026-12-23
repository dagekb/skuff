/* Engelsk 9: «Minutes Late». Sondre (14) fra Narvik og bestefaren Arvid tar toget The Canadian fra Toronto til Vancouver. En av de andre passasjerene, Comfort Mensah, skal bli kanadisk statsborger torsdag 1. juli 2027.
   Dette er ikke en gåte, men en klokke som går: Toget skal være framme kl. 08.00, hun må være registrert kl. 10.00, og veien dit tar en halv time. Hun tåler altså 90 minutters forsinkelse. Tavla i vogna viser hvor mange minutter toget er for sent.
   SLUTTEN (ikke røp den før 6E): Toget er 94 minutter for sent. Sondre, som fryser når noen snakker til ham på engelsk, ringer kontoret for henne, og de holder av én stol til kvart over ti. Spørsmålet fra kapittel 1 («And what do you do, Sondre?» «Yes.») får svaret «I make phone calls.»
   Hvorfor hun ikke flyr: øreoperasjon 2. juni 2027, ikke fly på seks uker. Hvorfor hun ikke kan ringe selv: hun hører for dårlig i telefonen på et tog som rister.
   Tidene (rutetabellen for 2027 fra seat61.com, lokal tid; forsinkelsene er funnet på og regnet ut med et skript):
     Toronto søn 27. juni 09.55 (0) · Sudbury Jct 17.22 (25) · Capreol 18.32 (40) · står i skogen ved Nakina man 28. juni 05.40–10.05 (60 → 325) · Sioux Lookout 18.20 (325) · Winnipeg tir 29. juni 01.35–02.05 (305 → 215)
     Saskatoon 14.50 (180) · Edmonton ons 30. juni 00.20–01.05 (150 → 66) · Jasper 09.50–11.05 (200 → 95) · står ved Blue River ca. 15.50–19.25 (130 → 345) · Kamloops tor 1. juli 00.48 (345) · Boston Bar 04.45 (279) · Vancouver 09.34 (94)
   Tidssoner om sommeren: Toronto UTC−4, Winnipeg −5, Saskatchewan og Alberta −6, Vancouver −7. Lengde 4466 km.
   Folkene (alle er funnet på): Sondre Lien (14, født man 8. april 2013, dagsnavn Kojo), Arvid Lien (71, kjørte malmtog 1978–2019), Comfort Esi Mensah (41, sykepleier fra Cape Coast), dattera Efua (9) og mannen Kwame i Vancouver, Thandi Mokoena (15, Durban, går på som passasjer i Sudbury med faren),
   Ged Whittaker (68, Yorkshire, har skrevet 412 klagebrev), Tilly Nguyen (22, Perth, går av i Kamloops for å plukke kirsebær), Doreen McKay (74, anishinaabe, pensjonert språklærer, på i Sioux Lookout), Marcus Bell (33, trommeslager og musikklærer fra Atlanta, på i Winnipeg), Loretta Pike (Newfoundland, leder om bord).
   <engelsk> i tekstene blir {en:engelsk} i ut(). */
{
const V = {};
const verktoy = () => {
  if (V.klar) return V;
  /* ---------- Farger og former ---------- */
  const FAG = "#b0245f", NATT = "#16313d", GRAA = "#5a6872", LYSGRAA = "#d8dfe3", KREM = "#faf6ec", GULL = "#e2a52b", KORN = "#d9b15c", GRAN = "#2f5d4a", MOSE = "#6d8a55", HIMMEL = "#a9cbd8", BLAA = "#2b6285", RUST = "#b5512c", STAAL = "#c3ccd1", LILLA = "#6a5a94", HVIT = "#ffffff", BLEKK = "#1c2a33";
  const p = (d, f, x = "") => `<path d="${d}" fill="${f}" ${x}/>`, s = (d, f, w = 4, x = "") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const c = (x, y, R, f, u = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(R)}" fill="${f}" ${u}/>`, el = (x, y, a, b, f, u = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}" ${u}/>`;
  const r = (x, y, b, h, f, rx = 0, u = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${rx}" fill="${f}" ${u}/>`;
  const g = (x, y, k, inni, { snu = 0, speil = false } = {}) => `<g transform="translate(${rd(x)} ${rd(y)})${snu ? ` rotate(${snu})` : ""} scale(${speil ? -k : k} ${k})">${inni}</g>`;
  const FONT = `font-family="'Schibsted Bok',system-ui,sans-serif"`, SERIF = `font-family="'Kildeserif',Georgia,serif"`, MONO = `font-family="ui-monospace,'DejaVu Sans Mono',monospace"`;
  const tx = (x, y, t, { s = 24, f = BLEKK, a = "middle", v = 700, font = FONT, u = "" } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}" ${font} style="white-space:pre" ${u}>${escT(t)}</text>`;
  const linjer = (x, y, l, o = {}) => l.map((t, i) => tx(x, y + i * (o.mellom || (o.s || 24) * 1.3), t, o)).join("");
  let nr = 0; const klipp = (form, inni) => { const id = "e9k" + (++nr); return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
  const fig = (b, h, inni, alt = "", maks, rx = 6) => F.svg(b, h, klipp(`<rect width="${b}" height="${h}" rx="${rx}"/>`, inni), { alt, maks: maks || b });
  const bland = (f, k, m = 0) => "#" + [1, 3, 5].map(i => { const q = parseInt(f.slice(i, i + 2), 16); return Math.round(q + (m - q) * k).toString(16).padStart(2, "0"); }).join("");
  const mork = (f, k = .2) => bland(f, k, 0), lys = (f, k = .82) => bland(f, k, 255);
  const pil = (x1, y1, x2, y2, f = BLEKK, w = 4, u = "") => { const a = Math.atan2(y2 - y1, x2 - x1), q = (v, l) => `${rd(x2 + l * Math.cos(a + v))} ${rd(y2 + l * Math.sin(a + v))}`; return s(`M${rd(x1)} ${rd(y1)}L${rd(x2)} ${rd(y2)}`, f, w, u) + s(`M${q(2.6, 15)}L${rd(x2)} ${rd(y2)}L${q(-2.6, 15)}`, f, w); };
  const tilf = fro => { let q = fro; return () => { q = (q * 9301 + 49297) % 233280; return q / 233280; }; };

  /* ---------- Toget: vogner på 170 x 60, hjulene står på y = 0 ---------- */
  const boggi = x => c(x - 11, -5, 6.5, "#26343b") + c(x + 11, -5, 6.5, "#26343b") + r(x - 21, -12, 42, 5, "#3a4a52", 2);
  const vindu = (x, y, b, h, l) => r(x, y, b, h, l ? "#ffd978" : "#31495a", 2);
  const VOGN = {
    lok: l => p("M4 -12V-44Q5 -56 22 -58L44 -66H168V-12Z", GULL) + r(46, -40, 122, 13, NATT) + p("M14 -50L40 -60V-44H12Z", l ? "#ffe9ae" : "#31495a") + r(60, -60, 98, 8, mork(GULL, .22), 2) + c(9, -26, 5, l ? "#fffbe0" : "#f5efd8"),
    sove: l => r(0, -60, 170, 48, STAAL, 5) + s("M3 -50H167M3 -22H167M3 -17H167", "#98a5ac", 1.6) + r(0, -61, 170, 5, "#dfe5e8", 2) + [12, 40, 68, 96, 124, 148].map(x => vindu(x, -45, 14, 16, l)).join(""),
    spise: l => r(0, -60, 170, 48, STAAL, 5) + s("M3 -50H167M3 -22H167M3 -17H167", "#98a5ac", 1.6) + r(0, -61, 170, 5, "#dfe5e8", 2) + [14, 46, 78, 110].map(x => vindu(x, -46, 26, 19, l)).join("") + r(144, -47, 12, 35, "#aab5bb", 1),
    dome: l => r(0, -60, 170, 48, STAAL, 5) + s("M3 -50H167M3 -22H167M3 -17H167", "#98a5ac", 1.6) + p("M44 -59L54 -82Q58 -86 64 -86H116Q124 -86 127 -82L136 -59Z", l ? "#ffe19a" : "#5b7c90") + s("M44 -59L54 -82Q58 -86 64 -86H116Q124 -86 127 -82L136 -59M74 -86V-60M92 -86V-60M110 -86V-60", "#dfe5e8", 3) + [10, 142].map(x => vindu(x, -45, 16, 16, l)).join("") + [40, 66, 92, 116].map(x => vindu(x, -42, 16, 13, l)).join(""),
    park: l => p("M5 -60H138Q170 -56 170 -24V-12H5Q0 -12 0 -17V-55Q0 -60 5 -60Z", STAAL) + s("M3 -50H158M3 -22H168M3 -17H168", "#98a5ac", 1.6) + p("M30 -59L40 -82Q44 -86 50 -86H98Q106 -86 109 -82L118 -59Z", l ? "#ffe19a" : "#5b7c90") + s("M30 -59L40 -82Q44 -86 50 -86H98Q106 -86 109 -82L118 -59M60 -86V-60M78 -86V-60M94 -86V-60", "#dfe5e8", 3) + [14, 44, 72, 100].map(x => vindu(x, -44, 18, 15, l)).join("") + p("M128 -46H148Q160 -44 162 -29H128Z", l ? "#ffd978" : "#31495a")
  };
  const tog = (x, y, k, l, { lys: tent = false, speil = false } = {}) => g(x, y, k, l.map((t, i) => g(i * 176, 0, 1, (i ? r(-7, -22, 8, 8, "#26343b") : "") + boggi(32) + boggi(138) + VOGN[t](tent))).join(""), { speil });
  // Godstog: lok og containervogner
  const gods = (x, y, k, n, { speil = false, lys: tent = false } = {}) => { const F2 = [RUST, BLAA, GRAN, "#7a4b3a", GULL, "#4b5a63", LILLA]; return g(x, y, k, r(0, -58, 150, 46, "#a8322b", 4) + p("M6 -58L22 -70H60V-58Z", "#a8322b") + p("M14 -56L26 -66H40V-52H12Z", tent ? "#ffe9ae" : "#31495a") + c(5, -30, 5, tent ? "#fffbe0" : "#e9dcc5") + r(56, -44, 92, 8, HVIT) + boggi(30) + boggi(120) + [...Array(n)].map((_, i) => { const X = 158 + i * 128; return r(X - 8, -20, 132, 7, "#3a4a52") + r(X, -48, 118, 29, F2[i % 7], 2) + r(X + 6, -76, 106, 28, F2[(i * 3 + 2) % 7], 2) + boggi(X + 18) + boggi(X + 100); }).join(""), { speil }); };
  const skinne = (x1, x2, y, f = "#4b565c") => { let h = ""; for (let x = x1; x < x2; x += 22) h += r(x, y + 4, 12, 5, "#7d6a55"); return h + r(x1, y, x2 - x1, 4, f); };
  const grantre = (x, y, h, f) => p(`M${rd(x)} ${rd(y - h)}L${rd(x - h * .2)} ${rd(y - h * .5)}H${rd(x - h * .09)}L${rd(x - h * .28)} ${rd(y)}H${rd(x + h * .28)}L${rd(x + h * .09)} ${rd(y - h * .5)}H${rd(x + h * .2)}Z`, f);
  const skog = (x1, x2, y, h, f, fro, tett = 26) => { const t = tilf(fro); let u = ""; for (let x = x1; x < x2; x += tett * (.6 + t() * .8)) u += grantre(x, y, h * (.6 + t() * .6), f); return u; };
  const fjellrad = (l, y, f, sno) => p(`M${l[0][0]} ${y}L${l.map(q => q.join(" ")).join("L")}L${l[l.length - 1][0]} ${y}Z`, f) + (sno ? l.slice(1, -1).filter((q, i) => l[i][1] > q[1] && l[i + 2][1] > q[1]).map(([x, yy]) => p(`M${x} ${yy}L${x - 24} ${yy + 34}L${x - 9} ${yy + 27}L${x + 3} ${yy + 39}L${x + 13} ${yy + 26}L${x + 27} ${yy + 36}Z`, sno)).join("") : "");

  /* ---------- Sceneriet som åpner hvert kapittel, 900 x 330 ---------- */
  const SCENE = {
    1: () => r(0, 0, 900, 330, "#cfe1e6") + r(0, 190, 900, 140, "#b6c3c4") + [[40, 90, 60], [110, 60, 46], [166, 120, 70], [250, 80, 50], [560, 70, 54], [622, 108, 74], [706, 50, 44], [760, 96, 60], [830, 72, 50]].map(([x, y, b], i) => r(x, y, b, 200 - y, i % 2 ? "#8ea6b0" : "#a2b8c0") + [...Array(Math.floor((186 - y) / 18))].map((_, j) => r(x + 8, y + 10 + j * 18, b - 16, 6, "#c7d8dd")).join("")).join("") + p("M414 200L424 60H432L442 200Z", "#7f98a3") + el(428, 72, 21, 9, "#6d8692") + r(426, 8, 4, 54, "#7f98a3") + r(0, 196, 900, 52, "#8a9698") + r(0, 196, 900, 6, "#6f7c7f") + [90, 270, 450, 630, 810].map(x => r(x, 164, 5, 34, "#56646a")).join("") + r(0, 158, 900, 8, "#56646a") + r(0, 292, 900, 38, "#a39781") + skinne(0, 900, 292) + tog(26, 292, .98, ["lok", "sove", "spise", "dome", "park"]),
    2: () => r(0, 0, 900, 330, "#dfe6e2") + c(700, 92, 34, "#f6ecd0") + skog(-10, 910, 190, 92, "#b4c6bf", 11, 24) + r(0, 188, 900, 142, "#93a98f") + skog(-10, 910, 214, 120, "#7f9c8d", 5, 30) + r(0, 212, 900, 118, "#7d9470") + r(0, 236, 900, 18, "#998d77") + skinne(0, 900, 240) + gods(-60, 240, .74, 9) + r(0, 294, 900, 36, "#8f836d") + skinne(0, 900, 298) + tog(150, 298, .92, ["lok", "sove", "dome", "sove", "park"], { lys: true }) + grantre(60, 326, 170, "#39604f") + grantre(850, 330, 150, "#39604f"),
    3: () => r(0, 0, 900, 330, "#bcdbe8") + el(170, 70, 110, 20, "#f4f8f8") + el(240, 54, 80, 18, "#ffffff") + el(640, 96, 150, 16, "#f4f8f8") + el(740, 40, 70, 12, "#ffffff") + r(0, 218, 900, 112, "#e0bd62") + p("M0 218H900V232Q600 222 300 234T0 230Z", "#c9b45c") + [...Array(46)].map((_, i) => s(`M${450 + (i - 23) * 14} 234L${450 + (i - 23) * 60} 330`, i % 2 ? "#cfa648" : "#ecd08a", 3)).join("") + g(720, 220, 1, r(0, -96, 56, 96, "#a5472d") + p("M0 -96L28 -120L56 -96Z", "#7e3421") + r(16, -134, 24, 26, "#a5472d") + p("M12 -134L28 -146L44 -134Z", "#7e3421") + r(56, -40, 38, 40, "#8c3c26") + p("M56 -40L94 -28V-40Z", "#7e3421")) + r(0, 268, 900, 18, "#a39781") + skinne(0, 900, 270) + tog(60, 270, .74, ["lok", "sove", "spise", "dome", "sove", "park"]),
    4: () => r(0, 0, 900, 330, "#14283a") + [...Array(54)].map((_, i) => { const t = tilf(i * 91 + 7); t(); return c(t() * 900, t() * 150, 1 + t() * 1.6, "#e8eef0"); }).join("") + c(770, 62, 26, "#f1e8c9") + c(782, 54, 23, "#14283a") + fjellrad([[-20, 260], [60, 170], [130, 210], [240, 100], [330, 190], [420, 130], [520, 206], [640, 96], [740, 190], [820, 140], [920, 240]], 262, "#27465a", "#9fb8c4") + skog(-10, 910, 268, 60, "#1b3a3f", 21, 22) + r(0, 266, 900, 64, "#16302f") + skinne(0, 900, 300, "#39515a") + tog(30, 300, .94, ["lok", "sove", "dome", "sove", "park"], { lys: true }),
    5: () => r(0, 0, 900, 330, "#d5e4e8") + fjellrad([[-30, 250], [80, 60], [170, 150], [290, 30], [400, 160], [500, 80], [620, 190], [760, 50], [930, 210]], 260, "#8ea9b5", "#ffffff") + p("M560 260L700 96L900 40V330H560Z", "#7f7a70") + p("M640 260L752 130L900 96V330H640Z", "#6c675f") + [[690, 176, 24], [780, 152, 19], [740, 222, 28], [830, 210, 21], [668, 238, 17]].map(([x, y, q]) => p(`M${x - q} ${y + q * .5}L${x - q * .5} ${y - q * .7}L${x + q * .5} ${y - q * .6}L${x + q} ${y + q * .3}L${x + q * .4} ${y + q * .8}Z`, "#8e887d")).join("") + skog(-10, 560, 268, 84, "#41695b", 33, 26) + r(0, 264, 900, 66, "#7f8f6a") + r(0, 290, 900, 24, "#998d77") + skinne(0, 900, 296) + tog(560, 296, .82, ["lok", "sove", "dome", "park"], { speil: true }) + g(716, 296, 1, p("M-44 0L-40 -46L-14 -64L24 -60L46 -30L40 0Z", "#5e5951") + p("M-40 -46L-14 -64L24 -60L2 -40Z", "#787269") + p("M60 0L64 -18L82 -22L94 -6L90 0Z", "#5e5951") + p("M-74 0L-70 -12L-56 -14L-50 0Z", "#787269")) + p("M0 330V318Q280 306 560 320L900 312V330Z", "#7f8f6a"),
    6: () => r(0, 0, 900, 330, "#f1cda6") + r(0, 0, 900, 90, "#f6dcb8") + c(452, 116, 32, "#fff0cc") + p("M0 30L110 60L190 120L300 150L360 210L330 330H0Z", "#5f5f78") + p("M0 110L120 130L210 190L290 214L330 330H0Z", "#45485f") + p("M900 10L790 50L700 130L600 150L540 206L570 330H900Z", "#5f5f78") + p("M900 90L800 120L690 190L620 214L590 330H900Z", "#45485f") + p("M360 330Q430 260 410 214Q400 180 452 158Q500 184 486 216Q470 262 560 330Z", "#d99f78") + p("M396 330Q446 262 430 216Q440 188 454 174Q474 190 466 218Q456 262 520 330Z", "#f4d9b4") + r(0, 262, 330, 9, "#26343b") + tog(4, 262, .5, ["lok", "sove", "dome", "park"], { lys: true }) + r(588, 262, 312, 9, "#26343b") + gods(596, 262, .5, 5, { lys: true }) + skog(-10, 330, 326, 46, "#2d3a45", 8, 22) + skog(590, 910, 326, 46, "#2d3a45", 9, 22)
  };
  const ALT = { 1: "Toget The Canadian ved en plattform i Toronto. Høyhus og et høyt tårn i bakgrunnen.", 2: "Et passasjertog med lys i vinduene står stille i skogen. På sporet ved siden av står et langt godstog.", 3: "Toget på prærien, under en stor himmel, med kornåkrer og en rød kornsilo.", 4: "Toget om natta foran fjellene, med lys i alle vinduene.", 5: "Toget står stille foran en stor stein på sporet i fjellet.", 6: "En trang elvedal ved soloppgang. Passasjertoget på den ene siden, et godstog på den andre." };
  const scene = n => fig(900, 330, SCENE[n](), ALT[n]);

  /* ---------- Tavla og servietten ---------- */
  // Tavla ved enden av vogna
  const tavle = (n, sted = "") => fig(900, 190, r(0, 0, 900, 190, "#dfe5e8") + r(12, 12, 876, 166, HVIT, 10, `stroke="#8e9ba2" stroke-width="5"`) + tx(44, 60, "TRAIN 1 · THE CANADIAN", { s: 28, a: "start", v: 800, f: BLAA }) + tx(44, 100, sted, { s: 25, a: "start", v: 550, f: BLEKK }) + tx(44, 152, "Minutes late:", { s: 34, a: "start", v: 700, f: BLEKK }) + tx(300, 158, String(n), { s: 62, a: "start", v: 800, f: n > 90 ? "#b5301f" : BLAA, font: SERIF }) + g(800, 142, 1, r(-60, 0, 120, 14, "#8e9ba2", 4) + r(-34, -10, 56, 11, "#b5301f", 5) + r(20, -9, 14, 9, "#3a3a3a", 3)), `Tavla om bord. ${sted}. Minutter for sent: ${n}.`, 620);
  // Arvids serviett: forsinkelsen, punkt for punkt, og streken ved 90
  const PKT = [["Toronto", 0, 0, "Sun"], ["Capreol", 7.95, 40], ["", 19.75, 60, "Mon"], ["stuck", 24.17, 325], ["Sioux Lookout", 28, 325], ["Winnipeg", 35.58, 305], ["", 37.58, 215, "Tue"], ["Saskatoon", 51.92, 180], ["Edmonton", 61.92, 150], ["", 64.07, 66, "Wed"], ["Jasper", 70.58, 200], ["", 73.58, 95], ["stuck again", 78.9, 130], ["", 82.5, 345], ["Kamloops", 84.13, 345, "Thu"], ["", 88.08, 279], ["", 91.2, 234], ["Vancouver", 98.65, 94]];
  const serviett = (n, { alt = "" } = {}) => { const X = t => 74 + t * 7.9, Y = m => 300 - m * .66, l = PKT.slice(0, n), hand = `font-family="'Kildeserif',Georgia,serif" font-style="italic"`; return fig(900, 360, r(0, 0, 900, 360, "#fdfcf8") + [...Array(18)].map((_, i) => [...Array(7)].map((_, j) => c(26 + i * 50, 28 + j * 51, 2.2, "#ebe7dc")).join("")).join("") + s("M74 40V300H862", "#5a6872", 4) + [100, 200, 300].map(m => s(`M68 ${Y(m)}H80`, "#5a6872", 4) + tx(60, Y(m) + 7, String(m), { s: 20, a: "end", v: 600, f: GRAA })).join("") + tx(60, 306, "0", { s: 20, a: "end", v: 600, f: GRAA }) + s(`M74 ${Y(90)}H862`, "#b5301f", 4, 'stroke-dasharray="14 9"') + tx(X(28), Y(90) - 10, "90", { s: 26, a: "middle", f: "#b5301f", v: 800 }) + [["Sunday", 0], ["Monday", 14.08], ["Tuesday", 37], ["Wednesday", 61.6], ["Thursday", 83.33]].map(([d, t], i) => (i ? s(`M${X(t)} 300V312`, GRAA, 3) : "") + tx(X(t) + 6, 332, d, { s: 20, a: "start", v: 600, f: GRAA })).join("") + s("M" + l.map(q => `${rd(X(q[1]))} ${rd(Y(q[2]))}`).join("L"), BLAA, 6) + l.map(q => c(X(q[1]), Y(q[2]), 7, BLAA)).join("") + l.filter(q => q[0] && q[0] !== "Toronto").map(q => { const M = { Capreol: [10, 22, "start"], stuck: [-14, 4, "end"], "Sioux Lookout": [4, -18, "start"], Winnipeg: [14, 6, "start"], Saskatoon: [2, -18, "middle"], Edmonton: [-10, 34, "end"], Jasper: [2, -18, "middle"], "stuck again": [6, 40, "middle"], Kamloops: [-4, -18, "middle"], Vancouver: [-4, 34, "end"] }[q[0]] || [0, -18, "middle"]; return tx(X(q[1]) + M[0], Y(q[2]) + M[1], q[0], { s: 21, v: 600, f: BLEKK, a: M[2], font: SERIF }); }).join("") + g(846, 316, 1, ""), alt || `Arvids tegning på servietten: hvor mange minutter toget har vært for sent, fra Toronto til ${[...l].reverse().find(q => q[0])[0]}. Siste punkt: ${l[l.length - 1][2]} minutter. En rød strek står ved 90.`); };

  /* ---------- Ruta ---------- */
  const STED = [["Toronto", 43.65, -79.38], ["Capreol", 46.71, -80.92], ["Sioux Lookout", 50.1, -91.92], ["Winnipeg", 49.89, -97.13], ["Saskatoon", 52.13, -106.67], ["Edmonton", 53.55, -113.49], ["Jasper", 52.87, -118.08], ["Kamloops", 50.67, -120.33], ["Vancouver", 49.27, -123.1]];
  const VEI = [[43.65, -79.38], [45.35, -80.03], [46.71, -80.92], [48.25, -82.42], [49.21, -84.77], [50.18, -86.71], [50.3, -89.03], [50.1, -91.92], [49.89, -97.13], [50.93, -102.81], [52.13, -106.67], [52.83, -110.86], [53.55, -113.49], [53.58, -116.43], [52.87, -118.08], [52.1, -119.3], [50.67, -120.33], [50.72, -121.28], [49.86, -121.44], [49.38, -121.44], [49.27, -123.1]];
  const ruta = ({ maks = 760 } = {}) => F.kart("nordamerika", { utsnitt: [40, -126, 60, -72], maks, punkt: STED.map(([, b, l]) => ["", b, l, "rod"]), tekst: [["Vancouver", 47.1, -121.2, null, 10], ["Kamloops", 51.7, -124, null, 10], ["Jasper", 54.6, -120.6, null, 10], ["Edmonton", 55.2, -111.6, null, 10], ["Saskatoon", 50.1, -106.4, null, 10], ["Winnipeg", 47.9, -97.4, null, 10], ["Sioux Lookout", 51.6, -91.5, null, 10], ["Capreol", 47.8, -77.6, null, 10], ["Toronto", 42.2, -77.8, null, 10]], linje: [{ p: VEI, farge: "rod", pil: false }], alt: "Kart over ruta fra Toronto i øst til Vancouver i vest" });

  /* ---------- Tekst ---------- */
  // <engelsk> blir {en:engelsk}, og i kursiv når det står inne i en norsk linje
  const eLinje = l => l.split(/(?=(?:^|\s)[a-h]\) )/).map(d => { const norsk = /[a-zæøå]{2}/i.test(d.replace(/<[^<>]+>|\/[^/ ]+\/|For eksempel:/g, "").replace(/^\s*(?:[a-h]\)|- |\d+\. )/, "")); return d.replace(/<([^<>]+)>/g, (m, t, i) => { const fet = (d.slice(0, i).match(/\*\*/g) || []).length % 2, sitat = /[«“]$/.test(d.slice(0, i)); return norsk && !fet && !sitat ? `*{en:${t}}*` : `{en:${t}}`; }); }).join("");
  const e = t => typeof t === "string" && t.includes("<") ? t.split("\n").map(eLinje).join("\n") : t, en = t => /[<{]/.test(t) ? t.replace(/<([^<>]+)>/g, "{en:$1}") : `{en:${t}}`;
  const HODE = "font-family:var(--bhode)";
  const boks = (inni, { bunn = "#fffdf6", kant = NATT, x = "" } = {}) => `<div style="border:1.6px solid ${kant};border-radius:.25em;background:${bunn};color:${BLEKK};padding:.75em 1.1em .85em;break-inside:avoid;${x}">${inni}</div>`;
  // Ordhjelpen står til høyre for teksten, i biter, så en lang tekst kan fortsette på neste side
  const ordRad = q => { const [a, b] = q.split("=").map(z => z.trim()); return `<div style="margin:.26em 0 0;padding-left:.8em;text-indent:-.8em;break-inside:avoid"><b>${T(`{en:${a}}`)}</b> ${T(b)}</div>`; };
  const ordhjelp = (o, { tittel = "Ordhjelp", bred = false } = {}) => { const l = o.split(";").map(ordRad), stil = `background:var(--kort);border-left:3px solid var(--f);font-size:.82em;line-height:1.36;${HODE}`, hode = `<b style="color:var(--fs)">${tittel}</b>`;
    if (bred) return `<style>.b-les:has(.e9bred)>p{max-width:none}</style><div class="e9bred" style="columns:3 9em;column-gap:1.4em;margin:0 0 .9em;padding:.5em .8em .6em;${stil}">${hode}${l.join("")}</div>`;
    const n = 5, biter = []; for (let i = 0; i < l.length; i += n) biter.push(l.slice(i, i + n)); if (biter.length > 1 && biter[biter.length - 1].length < 2) biter[biter.length - 2].push(...biter.pop());
    return `<style>.b-fig:has(>.e9ord){break-inside:auto}.b-les:has(.e9ord){display:flow-root}</style>` + biter.map((q, i) => `<div class="e9ord" style="float:right;clear:right;width:min(12.2em,44%);margin:${i ? "0" : ".1em"} 0 ${i === biter.length - 1 ? ".8em" : "0"} 1.3em;padding:${i ? "0" : ".5em"} .8em ${i === biter.length - 1 ? ".6em" : "0"};break-inside:avoid;${stil}">${i ? "" : hode}${q.join("")}</div>`).join(""); };
  const avsn = t => t.trim().split(/\n\s*\n/).map(a => { const l = a.trim().split("\n").map(z => z.trim()); return /^(- |\d+\. )/.test(l[0]) ? l.map(z => z.replace(/^(- |\d+\. )(.*)$/, "$1{en:$2}")).join("\n") : /^###/.test(l[0]) ? l.join(" ") : `{en:${l.join(" ")}}`; }).join("\n\n");
  const Les = (tittel, av, tekst, ord, { f = "", bred, dikt } = {}) => { const t = dikt ? tekst.trim().split(/\n\s*\n/).map(v => v.split("\n").map(l => `{en:${l.trim()}}`).join("\n")).join("\n\n") : avsn(tekst), l = t.split("\n\n"), hT = l.reduce((n, a) => n + Math.ceil(a.length / 52) + .45, 0) * 1.65, hO = ord ? ord.split(";").reduce((n, a) => n + .2 + Math.ceil(a.length / 25), 1.4) * 1.12 + 1.4 : 0; return { les: tittel, av: av && e(av), f: f + (ord ? ordhjelp(ord, { bred: bred === undefined ? hO > hT * .8 : bred }) : "") || undefined, tekst: t, ...(dikt ? { dikt: true } : {}) }; };
  // En del av fortellingen, med klokkeslett, sted og forsinkelse øverst
  const Del = (tittel, tid, sent, tekst, ord, x = {}) => Les(tittel, "", tekst, ord, { ...x, f: `<p style="margin:0 0 .8em;${HODE};font-size:.86em;font-weight:650;color:var(--fs);display:flex;flex-wrap:wrap;gap:0 1.4em;border-bottom:1.4px solid var(--strek);padding-bottom:.35em"><span>${T(`{en:${tid}}`)}</span><span style="margin-left:auto">${T(`{en:${sent} minutes late}`)}</span></p>` + (x.f || "") });
  const Spm = (...l) => ({ tenk: (l[0] && typeof l[0] === "string" ? l.shift() : "Check your understanding.") + l.map(([q], i) => `\n\n${"abcdefgh"[i]}) ${q}`).join(""), svar: l.map(([, a], i) => `${"abcdefgh"[i]}) ${a}`).join(" ") });
  const epost = ({ fra, til, emne, dato, tekst }) => boks(`<div style="border-bottom:1.4px solid ${GRAA};margin:0 0 .6em;padding:0 0 .4em;font-size:.86em;${HODE}">${[["From", fra], ["To", til], ["Date", dato], ["Subject", emne]].filter(x => x[1]).map(([a, b]) => `<p style="margin:0;line-height:1.45"><span style="display:inline-block;min-width:4.6em;color:#566074">${a}:</span><b>${T(en(b))}</b></p>`).join("")}</div>${tekst.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .55em">${a.trim().split("\n").map(q => T(en(q.trim()))).join("<br>")}</p>`).join("")}`, { bunn: "#f7f9fa", kant: "#8a979e" });
  // Oppslagsark: liste med linjer. Array gir to eller tre spalter, "-" en strek
  const ark = (tittel, l, { f = NATT, bunn = "#fffdf6", under = "", min = 5 } = {}) => `<div style="border:1.6px solid ${f};border-radius:.25em;background:${bunn};color:${BLEKK};break-inside:avoid;overflow:hidden"><p style="margin:0;background:${f};color:#fff;padding:.35em 1em;${HODE};font-weight:800;font-size:1.02em">${T(en(tittel))}</p><div style="padding:.6em 1em .75em">${under ? `<p style="margin:0 0 .4em;font-size:.88em">${T(en(under))}</p>` : ""}${l.map(t => t === "-" ? `<hr style="border:0;border-top:1.4px dashed ${f};margin:.45em 0">` : Array.isArray(t) ? `<div style="padding:.16em 0;display:flex;gap:1em;align-items:baseline;border-bottom:1px solid #1d243322"><b style="flex:none;width:${min}em;${HODE};font-size:.94em">${T(en(t[0]))}</b><span style="flex:1">${T(en(t[1]))}</span>${t[2] ? `<span style="flex:none;font-size:.86em">${T(en(t[2]))}</span>` : ""}</div>` : `<p style="margin:.18em 0">${T(en(t))}</p>`).join("")}</div></div>`;
  // Tekst med merknader i margen. l: [[avsnitt, merknad], …]
  const merket = (tittel, l, { bunn = "#fffdf6", kant = NATT, hode = "" } = {}) => `<div style="border:1.6px solid ${kant};border-radius:.25em;background:${bunn};color:${BLEKK};overflow:hidden"><p style="margin:0;background:${kant};color:#fff;padding:.3em 1em;${HODE};font-weight:750">${T(en(tittel))}</p>${hode ? `<p style="margin:0;padding:.6em 1em 0;font-size:.88em">${T(en(hode))}</p>` : ""}${l.map(([a, m], i) => `<div style="display:flex;flex-wrap:wrap;gap:.2em 1.2em;padding:.5em 1em;${i ? "border-top:1px solid #1d243320" : ""};break-inside:avoid"><div style="flex:1 1 17em">${a.trim().split("\n").map(q => T(en(q.trim()))).join("<br>")}</div>${m ? `<div style="flex:0 1 12.5em;${HODE};font-size:.82em;line-height:1.38;color:#8f1d4d;border-left:3px solid #b0245f;padding-left:.7em;align-self:flex-start">${T(e(m))}</div>` : ""}</div>`).join("")}</div>`;
  // Replikker. l: [["Sondre", "Hello."], …]
  const samtale = (l, { bunn = "var(--kort)", b = 5.2 } = {}) => `<div style="border-left:3px solid var(--strek);background:${bunn};padding:.55em 1em .65em">${l.map(([n, t]) => n ? `<div style="display:flex;gap:.9em;margin:.24em 0;line-height:1.45;break-inside:avoid"><b style="flex:none;width:${b}em;${HODE};font-size:.86em;padding-top:.12em;color:var(--fs)">${n}</b><span style="flex:1">${T(en(t))}</span></div>` : `<p style="margin:.3em 0;font-size:.88em;color:var(--svak)"><i>${T(en(t))}</i></p>`).join("")}</div>`;
  // Siste ruta i hvert sammendrag: spørsmål å svare høyt på
  const hoyt = l => boks(`<p style="margin:0 0 .3em;${HODE};font-weight:800;font-size:1.05em">Say it out loud</p><p style="margin:0 0 .4em;font-size:.92em">Answer in English, in whole sentences, without looking back.</p><ol style="margin:0;padding-left:1.3em">${l.map(q => `<li style="margin:.22em 0">${T(en(q))}</li>`).join("")}</ol>`, { bunn: "#f5f7f8", kant: "#8a979e" });
  // Klosser med tekst på rad. l: [[tekst, farge, navn under], …]
  const bredde = (t, st) => [...t].reduce((n, ch) => n + (/[mwMW]/.test(ch) ? .88 : /[ilj.,'’!|I ]/.test(ch) ? .31 : /[frt?]/.test(ch) ? .44 : .59), 0) * st;
  const klosser = (l, { s: st = 28, y = 0, hoyde = 62, luft = 10 } = {}) => { let x = 0; const inni = l.map(([t, f, n]) => { const w = Math.max(60, bredde(t, st) + 34, n ? n.length * 11.5 + 8 : 0), h = r(x, y, w, hoyde, f, 5) + tx(x + w / 2, y + hoyde / 2 + st * .34, t, { s: st, f: [HVIT, LYSGRAA, KREM, GULL, KORN].includes(f) ? BLEKK : HVIT }) + (n ? tx(x + w / 2, y + hoyde + 27, n, { s: 20, v: 600 }) : ""); x += w + luft; return h; }).join(""); return { inni, b: x - luft }; };
  const setning = (rader, { b = 860, bunn = "#f3f6f7", s: st = 28, alt = "", maks } = {}) => { const H = rader.some(l => l.some(x => x[2])) ? 108 : 82; return fig(b, rader.length * H + 24, r(0, 0, b, rader.length * H + 24, bunn) + rader.map((l, i) => { const k = klosser(l, { s: st }), z = Math.min(1, (b - 40) / k.b); return g((b - k.b * z) / 2, 20 + i * H, z, k.inni); }).join(""), alt || rader.map(l => l.map(x => x[0] + (x[2] ? ` (${x[2]})` : "")).join(" ")).join(". "), maks || b); };
  // Trykket i ordet: stor prikk for den sterke stavelsen. l: [["PHO", 1], ["to", 0], ["graph", 0]]
  const trykk = (ord, { kol = 3 } = {}) => { const B = 900 / kol, rad = Math.ceil(ord.length / kol); return fig(900, rad * 116 + 14, r(0, 0, 900, rad * 116 + 14, "#f3f6f7") + ord.map((l, i) => { const st = 30, w = l.map(([t]) => Math.max(34, t.length * st * .58 + 8)), tot = w.reduce((a, b) => a + b, 0); let x = (i % kol) * B + (B - tot) / 2; const y = Math.floor(i / kol) * 116 + 14; return l.map(([t, v], j) => { const m = x + w[j] / 2; x += w[j]; return c(m, y + 30, v ? 15 : 6, v ? FAG : GRAA) + tx(m, y + 86, t, { s: st, v: v ? 800 : 500, f: v ? FAG : BLEKK }); }).join(""); }).join(""), "Trykket i ord: " + ord.map(l => l.map(([t, v]) => v ? t.toUpperCase() : t).join("-")).join(", ")); };
  // Skala med ord fra svakt til sterkt. l: [[ord, norsk], …]
  const skala = (l, { f = BLAA, alt = "" } = {}) => { const n = l.length, B = 860 / n; return fig(900, 190, r(0, 0, 900, 190, "#f3f6f7") + l.map(([t, no], i) => { const h = 34 + i * 74 / (n - 1), k = .72 - i * .72 / (n - 1); return r(20 + i * B + 5, 128 - h, B - 10, h, lys(f, k), 4) + tx(20 + (i + .5) * B, 128 - h / 2 + 9, t, { s: Math.min(27, (B - 20) / bredde(t, 1)), f: k > .4 || f === GULL ? BLEKK : HVIT }) + tx(20 + (i + .5) * B, 162, no, { s: 20, v: 550 }); }).join(""), alt || "Fra svakt til sterkt: " + l.map(q => q[0]).join(", ")); };

  /* ---------- Oppgaver ---------- */
  const O = (grad, sp, svar, x = {}) => ({ grad, sp, svar, ...x });
  const W = (grad, sp, eks, x = {}) => ({ grad, sp, svar: "For eksempel: " + eks, ...x });
  const rens = h => h.replace(/<span[^>]*lang="en"[^>]*>((?:[^<]|<\/?b>)*)<\/span>/g, (m, t) => `{en:${t.replace(/<\/?b>/g, "**")}}`).replace(/<\/?b>/g, "**").replace(/<[^>]*>/g, "").replace(/&quot;/g, "\u201d").replace(/&amp;/g, "&").trim();
  const PO = (grad, sp, type, o, x = {}) => { const [h, sv] = PAPIR[type]({ type, trinn: 9, ...o }, tilfeldig(sp.length * 137 + grad * 19 + (x.fro || 0)), 9); return { grad, sp, f: (x.fig || "") + h, svar: rens(sv), ...(x.bred ? { bred: true } : {}) }; };
  const Par = (grad, sp, l, x) => PO(grad, sp, "par", { par: l.map(q => q.map(e)) }, x);
  const Sorter = (grad, sp, k, x) => PO(grad, sp, "sorter", { kurver: Object.keys(k).map(e), ting: Object.values(k).flatMap((l, i) => l.map(w => [e(w), i])) }, x);
  const Rekke = (grad, sp, l, x) => PO(grad, sp, "rekke", { svar: l.map(e) }, x);
  // De faste boksene
  const Feil = (feil, rett, x = {}) => ({ feil, rett, ...x }), Regel = (regel, x = {}) => ({ regel, navn: "Kort sagt", ...x }), Note = (visste, x = {}) => ({ visste, navn: "Side note", ...x }), Gjor = (gjor, x = {}) => ({ gjor, navn: "Try it", ...x }), To = (snakk, x = {}) => ({ snakk, navn: "Talk", ...x }), Eks = (eks, los, x = {}) => ({ eks, los: los.map(t => typeof t === "string" ? { t } : t), ...x });
  // Alt innholdet i et kapittel går gjennom denne: <engelsk> blir {en:engelsk}, men ikke i figurene
  const ut = x => typeof x === "string" ? e(x) : Array.isArray(x) ? x.map(ut) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, /^(f|samf|ferd|km)$/.test(k) ? v : k === "rad" ? v.map(q => ({ ...q, t: e(q.t || "") })) : ut(v)])) : x;
  return Object.assign(V, { klar: 1, FAG, NATT, GRAA, LYSGRAA, KREM, GULL, KORN, GRAN, MOSE, HIMMEL, BLAA, RUST, STAAL, LILLA, HVIT, BLEKK, p, s, c, el, r, g, tx, linjer, FONT, SERIF, MONO, klipp, fig, mork, lys, pil, tilf, tog, gods, skinne, grantre, skog, fjellrad, scene, tavle, serviett, PKT, ruta, STED, VEI, e, en, HODE, boks, ordhjelp, Les, Del, Spm, epost, ark, merket, samtale, hoyt, bredde, klosser, setning, trykk, skala, O, W, PO, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut });
};
/* ---------- Ordlista ---------- */
const ORD = Object.fromEntries(`accent = aksent, uttale som viser hvor du er fra /ÆKK-sønt/
according to = ifølge
acknowledgement = det å si noe høyt og anerkjenne det /øk-NÅLL-idj-mønt/
action = handling
admit = innrømme
adult = voksen /ÆDD-alt/
advert = reklame, annonse
advice = råd (kan ikke telles) /ød-VAIS/
afford = ha råd til
agree = være enig
aimed at = rettet mot
aisle = midtgang /ail/
allowed = tillatt /ø-LAUD/
aloud = høyt, med stemmen
although = selv om /ål-DhÅU/
angry with = sint på (noen)
announcement = kunngjøring
annoyed = irritert
anyway = uansett, nåja
apartment = leilighet (amerikansk)
apologise for = be om unnskyldning for /ø-PÅLL-ø-djaiz/
apology = unnskyldning /ø-PÅLL-ø-dji/
application = søknad
apply for = søke på
appointment = time, avtale
apprentice = lærling
argue = krangle, argumentere
argue that = hevde at
arrive at = komme fram til (et sted)
arrogant = overlegen
article = artikkel
as a result = derfor, som følge av det
as if = som om
as usual = som vanlig
ashamed of = skamfull over
asleep = i søvn
at once = samtidig, med en gang
attach = legge ved (i e-post)
auntie = tante
autumn = høst
badge = navneskilt /bædj/
bake = bake
ban = forby
bar = strek, stang
battle = kjempe
beat = slag, takt
belong to = tilhøre
bench = benk
berth = køye /bøøth/
biased = farget, partisk /BAI-øst/
bite (bit) = bite, matbit
blanket = teppe
blink = blunke
block letters = trykkbokstaver
blooming = fordømt (mildt, britisk)
board = tavle, også: gå om bord
bold = dristig
border = grense
bossy = sjefete
brackets = parentes
brake = bremse
brass band = korps
brave = modig
break down = gå i stykker, bryte sammen
breathe = puste /briidh/
broken = ødelagt
brush = visp (til trommer), børste
bucket = bøtte
byline = linjen som sier hvem som har skrevet
cabin = kupé, lugar
calf (calves) = kalv /kaaf/
call it a day = ta kvelden
call off = avlyse
calm = rolig /kaam/
calm down = roe seg ned
cancel = avlyse
canyon = trang elvedal, gjel
capacity = kapasitet, plass
caption = bildetekst
career = yrkesliv, karriere /kø-RIØ/
careful = forsiktig
carry on = fortsette
cattle station = stor kvegfarm (australsk)
ceiling = tak (inne) /SII-ling/
ceremony = seremoni /SERR-i-mø-ni/
certainly = helt sikkert
chair = stol, også: den som leder et møte
cheat = jukse
cheek = kinn
cheque = sjekk /tsjekk/
chew = tygge /tsjuu/
childish = barnslig
citizen = statsborger /SITT-i-zøn/
citizenship = statsborgerskap
claim = påstå, kreve
clap = klappe
clickbait = overskrift som skal lokke deg til å klikke
climb = klatre /klaim/
cloth = klut, duk
clothes = klær /klåudhz/
coach = togvogn (britisk)
collapse = rase sammen /kø-LÆPS/
come across = komme over, finne tilfeldig
comfortable = behagelig /KAMF-tø-bøl/
comma splice = to setninger med bare komma imellom
company = selskap
complain about = klage på
complaint = klage
conclude = avslutte, trekke en slutning
conclusion = konklusjon
conditional = vilkårs-, betinget
confident = selvsikker
constitution = grunnlov
content = innhold, også: tilfreds
contract = kontrakt
controller = togleder
convinced = overbevist
correction = rettelse
corridor = gang, korridor
cost an arm and a leg = koste skjorta
counter = disk
counter-argument = motargument
county = fylke
court = domstol
creep (crept) = krype, snegle seg
crew = mannskap
culprit = den skyldige
cupboard = skap /KABB-ød/
curb = fortauskant (amerikansk)
curious = nysgjerrig /KJU-ri-øs/
curve = sving
deadline = frist
decide = bestemme
decision = avgjørelse /di-SIZJ-øn/
deductions = trekk (i lønna)
defence = forsvar
deserve = fortjene /di-ZØØV/
desk = pult
determined = bestemt, som ikke gir seg /di-TØØ-mind/
dig (dug) = grave
disagree = være uenig
disappear = forsvinne
discuss = diskutere, drøfte
dishwasher = oppvaskmaskin
diversity = mangfold /dai-VØØ-sø-ti/
dome car = vogn med glasstak
draft = utkast /draaft/
draw (drew, drawn) = tegne
drumstick = trommestikke
earn = tjene (penger) /øøn/
edge = kant /edj/
edit = rette språket i en tekst
editor = redaktør /EDD-itø/
elbow = albue
elderly = eldre
elect = velge (ved valg)
election = valg
elevator = heis (amerikansk)
emergency = nødsituasjon /i-MØØ-djøn-si/
employer = arbeidsgiver
enclose = legge ved (i brev)
engineer = lokfører (amerikansk), ellers ingeniør
enquire = forespørre, spørre (formelt)
envelope = konvolutt /ENN-vø-låup/
every few years = med noen års mellomrom
evidence = bevis, det som viser at du har rett
exaggerate = overdrive /ig-ZÆDJ-ø-reit/
exception = unntak
exhibition = utstilling /ek-si-BISJ-øn/
exist = finnes
expense = utgift
explanation = forklaring
express train = hurtigtog
fair = rettferdig
fall = høst (amerikansk)
false teeth = gebiss
fault = skyld, feil
favour = tjeneste
feed = mate
fence = gjerde
few = få
field = jorde, bane
find out = finne ut
firstly = for det første
flag = flagg
flash = blinke, blink
flat = leilighet (britisk)
flattery = smiger
fold = brette
folder = mappe
folding chair = klappstol
fragment = bit av en setning
free = gratis, fri
freight train = godstog /freit/
fridge = kjøleskap
fuel = drivstoff /FJU-øl/
furious = rasende /FJU-ri-øs/
furthermore = dessuten
fussy = kresen
get a joke = skjønne en vits
get along with = komme overens med
get off = gå av
get on = gå på
get stuck = sette seg fast
get wrong = misforstå
give up = gi opp
glance = kaste et blikk
government = regjering /GAVV-øn-mønt/
grain = korn
grateful = takknemlig
greet = hilse
guarantee = garanti /gæ-røn-TII/
guess = gjette /gess/
guest = gjest
hand in = levere inn
hand out = dele ut
handshake = håndtrykk
handwriting = håndskrift
hang on = vent litt
hang up = legge på
harmonica = munnspill
have a say = få være med og bestemme
head of state = statsoverhode
headlamp = hodelykt
headline = overskrift
headphones = hodetelefoner
heaps of = massevis av (australsk)
height = høyde /hait/
hire = ansette
hold on = vente (i telefonen)
homophone = ord som låter likt /HÅMM-ø-fåun/
horizon = horisont /hø-RAI-zøn/
hose = slange (til vann)
however = imidlertid, likevel /hau-EVV-ø/
humble = beskjeden
hunt = jakte
hurry = skynde seg
idiom = fast uttrykk /IDD-i-øm/
imagined = tenkt, innbilt
in charge = den som bestemmer
in conclusion = til slutt, alt i alt
in time = tidsnok
inconvenience = ulempe
Indigenous = urfolks- /in-DIDJ-ø-nøs/
indoors = innendørs
information = opplysninger (kan ikke telles)
insist = stå på sitt
insult = fornærme
interrupt = avbryte
introduce yourself = presentere seg
invent = finne opp, dikte opp
invite = invitere
join = slå sammen, bli med
judge = dommer, dømme /djadj/
knitting = strikketøy /NITT-ing/
know by heart = kunne utenat
labourer = arbeider
ladder = stige
lamp post = lyktestolpe
late = sen, for sent ute
law = lov /låå/
lead = innledning (i en artikkel) /liid/
leaflet = brosjyre
lean = lene seg
leave out = utelate
leisure = fritid, ro /LEZJ-ø/
let go = slippe, si opp
lift = heis (britisk), løfte
limp = halte
line = linje, strek
loan = lån
look after = passe på, ta vare på
look for = lete etter
look forward to = glede seg til
look up to = se opp til
loose = løs /luus/
lorry = lastebil (britisk)
lost property = hittegods
lower = senke
luggage = bagasje /LAGG-idj/
main point = hovedpoeng
make do with = klare seg med
make up = dikte opp
maple leaf = lønneblad
mark = karakter
marker = tusj
match = fyrstikk, kamp, også: passe sammen
mean = gjerrig, slem, også: bety, mene
mean to = ha tenkt å
measure = måle /MEZJ-ø/
mention = nevne
metaphor = språklig bilde uten «som» /METT-ø-få/
might = kan hende, kanskje /mait/
mind = ha noe imot
mirror = speil
miss = gå glipp av, savne
mistake = feil
moose = elg (nordamerikansk)
mug = krus
nail = spiker, negl
napkin = serviett
nation = nasjon, folk /NEI-sjøn/
neighbour = nabo /NEI-bø/
nephew = nevø /NEFF-juu/
news = nyheter (entall på engelsk)
nod = nikke
northern lights = nordlys
nosy = nysgjerrig på en ubehagelig måte
note = merke seg, lapp
notebook = notatbok
notice = legge merke til /NÅU-tis/
nowhere = ingen steder
oath = ed, høytidelig løfte /åuth/
off = av sted, også: litt feil
on purpose = med vilje /PØØ-pøs/
on time = presis
once in a blue moon = en gang hvert jubelår
opinion = mening
ore = malm /åå/
out of order = i ustand
overtime = overtid
pack = pakke
paragraph = avsnitt /PÆRR-ø-graaf/
paraphrase = gjengi med egne ord /PÆRR-ø-freiz/
parliament = nasjonalforsamling, storting /PAA-lø-mønt/
pass a law = vedta en lov
passport = pass
patient = tålmodig, pasient /PEI-sjønt/
pavement = fortau (britisk)
pay slip = lønnsslipp
peace = fred
peaceful = fredelig
perfectly = perfekt
personification = å gi ting menneskelige trekk /pø-sånn-i-fi-KEI-sjøn/
persuade = overtale /pø-SWEID/
pick up = ta opp, hente
piece = stykke, bit
plain = slette
plait = flette /plætt/
plank = planke
platform = perrong
pocket money = lommepenger
policy = plan, linje, regler /PÅLL-ø-si/
polite = høflig /pø-LAIT/
politician = politiker /påll-i-TISJ-øn/
politics = politikk /PÅLL-i-tiks/
port = havn
postpone = utsette
poverty = fattigdom
practise = øve
prairie = prærie /PRÆÆ-ri/
praise = rose, ros
prime minister = statsminister
probably = sannsynligvis
promise = love, løfte
promote = forfremme
proud = stolt /praud/
province = provins
pupil = elev
purchase = kjøpe (formelt) /PØØ-tsjøs/
purpose = hensikt
put off = utsette
put up with = finne seg i
queue = kø /kjuu/
quit = si opp, slutte
quite = helt, ganske /kwait/
quotation = sitat
quote = sitere
rail = skinne
raise = heve, løfte /reiz/
rather = heller, ganske
reach = nå
receipt = kvittering /ri-SIIT/
receive = motta /ri-SIIV/
reckless = uforsiktig, dumdristig
recommend = anbefale
reconciliation = forsoning /rekk-øn-sill-i-EI-sjøn/
referee = dommer (i idrett) /reff-ø-RII/
reference = attest, person som kan gå god for deg
refugee = flyktning /reff-ju-DJII/
refund = pengene tilbake
refuse = nekte /ri-FJUUZ/
registration = registrering
reliable = pålitelig
remind = minne på
replace = erstatte
reply = svar, svare
report = rapport, melde fra om
require = kreve
residential school = internatskole for urfolksbarn i Canada
responsible for = ansvarlig for
rest = hvile
retire = gå av med pensjon
retired = pensjonert
review = anmeldelse /ri-VJUU/
revise = forbedre innholdet i en tekst
rhyme = rim /raim/
rhythm = rytme /RIDhm/
right = rettighet, riktig
rise (rose, risen) = stige /raiz/
rough = grov, røff /raff/
row = rad /råu/
rub out = viske ut
rucksack = ryggsekk
ruler = linjal
rumour = rykte /RUU-mø/
run out of = gå tom for
rush = skynde seg
safety = sikkerhet
salary = lønn (fast)
satisfied = fornøyd
scarf = skjerf
score = få poeng
scoreboard = resultattavle
scream = hyle
seal = sel
seat = sete, mandat
secret = hemmelighet
set off = dra av sted
shake (shook) = skjelve
shame = synd, skam
shelf = hylle
shelter = hjem for dyr uten eier
shift = vakt
shiver = skjelving /SJIVV-ø/
shovel = spade /SJAVV-øl/
shrug = trekke på skuldrene
sidewalk = fortau (amerikansk)
siding = sidespor
sigh = sukk /sai/
silence = stillhet
simile = sammenlikning med «som» /SIMM-ili/
simply = rett og slett
skinny = mager
sled = slede
sleeve = erme
slim = slank
snowshoe = truge
solve = løse
source = kilde /sååss/
spell = stave
spelling = rettskriving
spend (spent) = bruke (tid eller penger)
spill = søle
stare = stirre
steady = jevn /STEDD-i/
stereotype = stereotypi /STERR-i-ø-taip/
stranger = fremmed /STREIN-djø/
stretch = strekke, strekning
stroll = spasere rolig
stubborn = sta /STABB-øn/
suggest = foreslå /sø-DJEST/
suggestion = forslag
suitcase = koffert /SUUT-keis/
sum up = oppsummere
survive = overleve
swallow = svelge /SWÅLL-åu/
take over = overta
take part in = delta i
target group = målgruppe
tax = skatt
tell which is which = se forskjell på
theory = teori /THIØ-ri/
therefore = derfor
thief = tyv
thrifty = sparsommelig
throw away = kaste
tick off = krysse av
tie together = binde sammen
timetable = rutetabell, timeplan
tin = blikk, boks
tip = tips, drikkepenger
tire = bildekk (amerikansk)
tolerate = tåle, finne seg i
topic sentence = setningen som sier hva avsnittet handler om
torch = lommelykt (britisk)
toss a coin = slå mynt og krone
track = jernbanespor
traffic jam = trafikkork
trapper = pelsjeger
treaty = traktat, avtale mellom folk /TRII-ti/
tribe = stamme
truck = lastebil, pickup
truth = sannhet
tune = melodi /tjuun/
turn down = takke nei til, skru ned
turn into = gjøre om til, bli til
turn off = slå av
turn round = snu seg
twin = tvilling
unceded = aldri gitt fra seg ved avtale /ann-SII-did/
underneath = under
unemployed = arbeidsløs
unfortunately = dessverre /ann-FÅÅ-tsjø-nøt-li/
unless = med mindre, hvis ikke
upstairs = i etasjen over
variety = variant, mangfold
vegetable = grønnsak /VEDJ-tø-bøl/
view = utsikt, syn /vjuu/
village = landsby /VILL-idj/
visitor = gjest, besøkende
voice message = talemelding
volunteer = frivillig /våll-øn-TIØ/
vote = stemme
voter = velger
voucher = gavekort, kupong /VAU-tsjø/
wage = lønn
walking stick = spaserstokk
warn = advare /wåån/
warning sign = varseltegn
watermelon = vannmelon
wave = vinke, bølge
Wednesday = onsdag /WENZ-dei/
Welsh = walisisk
wheat = hvete
wheel = hjul
whether = om (dette eller det) /WEDh-ø/
whisper = hviske
whistle = plystre /WISS-øl/
whoever = den som, hvem som enn
whose = hvem sin, hvis /huuz/
willing = villig
win (won) = vinne
wipe = tørke av
wish = ønske
witness = vitne
workshop = verksted
worried = bekymret /WARR-id/
worry = bekymre seg
yellow = gul`.split("\n").map(l => { const [a, ...b] = l.split(" = "); return [a.trim(), b.join(" = ").trim()]; }));

/* ---------- Forsiden ---------- */
const FORSIDE = () => {
  const { r, c, p, s, g, tx, tog, skog, skinne, fjellrad, fig, tilf, GULL, SERIF, FAG } = verktoy();
  return fig(1000, 1000, r(0, 0, 1000, 1000, "#f3c98f") + r(0, 0, 1000, 420, "#e98f5f") + p("M0 420Q500 330 1000 420V300Q500 210 0 300Z", "#eea56b") + p("M0 520Q500 430 1000 520V400Q500 320 0 400Z", "#f2b57d") + c(690, 470, 118, "#fff1cf") + c(690, 470, 92, "#fff9e8")
    + fjellrad([[-40, 640], [90, 500], [170, 560], [300, 420], [420, 570], [520, 510], [640, 600], [790, 470], [900, 580], [1040, 520]], 660, "#7c5a72", "#f7dfc6") + fjellrad([[-40, 690], [140, 590], [330, 660], [520, 600], [700, 676], [880, 600], [1040, 680]], 720, "#553f5b") + skog(-20, 1020, 740, 96, "#33344a", 17, 30) + r(0, 736, 1000, 264, "#2a2f40")
    + p("M0 820Q500 790 1000 830V1000H0Z", "#1e2433") + skinne(0, 1000, 806, "#6f7a88") + tog(38, 806, 1.05, ["lok", "sove", "dome", "sove", "park"], { lys: true })
    + g(500, 905, 1, r(-300, -44, 600, 96, "#f7f8f6", 8) + tx(-268, 18, "Minutes late:", { s: 46, a: "start", v: 700, f: "#1c2a33" }) + s("M92 24H196", "#1c2a33", 5) + s("M224 24q8 -16 16 -26t18 -14l12 10q-10 10 -20 18t-26 12Z", FAG, 5)), "Et tog med lys i vinduene kjører mot fjellene i solnedgangen. Under toget henger en hvit tavle der det står «Minutes late:» og en tom strek.", 1000);
};
bok("engelsk-9", {
  navn: "Engelsk 9", under: "Minutes Late", fag: ["engelsk"], trinn: 9, sett: ["engelsk-10"],
  om: "Toronto, søndag 27. juni 2027, fem på ti. Et tog med 4466 kilometer foran seg kjører fra plattformen. På en hvit tavle i vogn 14 står det: *Minutes late: 0*.\n\nOm bord er en gutt fra Narvik som kan skrive engelsk, men ikke får fram et ord når noen spør ham om noe. Bestefaren hans har kjørt tog hele livet og snakker engelsk uten å bry seg om at det blir feil. Og så er det Comfort, som må være i Vancouver torsdag morgen. Hun tåler nitti minutter. Ikke mer.\n\nFire døgn, tre fjell og prærier uten mobildekning, og ett bord i spisevogna der verden sitter tettere enn den pleier.\n\nEngelsk 9 har fortellingen om toget, og dessuten noveller, dikt, reportasjer, debatter, klagebrev og intervjuer. Grammatikken er forklart på norsk, og oppgavene går fra Start til Ekspert.\n\n*By Winnipeg there aren't any strangers.*",
  bruk: "**Toget.** Hvert kapittel åpner med en bit av reisen og slutter med *On board*, der fortellingen går videre. Øverst står dag, klokkeslett og hvor mange minutter toget er for sent. Les hele teksten før du ser på ordhjelpen. Du trenger ikke forstå hvert ord for å forstå hva som skjer.\n\n**Hva er funnet på?** Alle personene er oppdiktet, og det er forsinkelsene og alt som hender underveis også. Toget finnes: *The Canadian* går mellom Toronto og Vancouver, og stasjonene og tidene følger rutetabellen for 2027. Det boka forteller om Canada, urfolkene, skolene, lovene og språkene, er ekte. Tall som endrer seg, har årstall.\n\n**Boksene.** *Kort sagt* er regelen i kortform. *En vanlig feil* viser noe mange norske elever gjør. *Side note* er noe du ikke trenger å kunne. *Say it out loud* i sammendraget er spørsmål du svarer på muntlig, uten å bla.\n\n**Uttale** står mellom skråstreker med norske bokstaver, og trykket er i store bokstaver: *comfortable* /KAMF-tø-bøl/. *W* sies med runde lepper, som i *water*. *Dh* er th med stemme, som i *this*. *Z* er en s med stemme, som ei bie. *Ø* i en svak stavelse er bare et kort pust. En r til slutt høres sjelden i England, men godt i Canada og USA. Det er en hjelp, ikke en fasit. Hør på ordentlig engelsk så ofte du kan.\n\n**Britisk, amerikansk, kanadisk?** Boka skriver britisk. Noen av tekstene er skrevet av kanadiere og amerikanere, og da følger de sin egen skrivemåte. Alt er riktig, men hold deg til én variant i samme tekst.\n\n**Oppgavene** har fem grader, og fasiten står bakerst. Står det «for eksempel», finnes det flere gode svar.\n\n### English instructions\n\n- *match* = finn det som hører sammen · *rewrite* = skriv om\n- *explain* = forklar · *compare* = sammenlign · *complete* = fyll ut\n- *discuss* = drøft, se saken fra flere sider · *argue for* = begrunn\n- *sum up* = gi et sammendrag · *in your own words* = med dine egne ord\n- *evidence* = bevis, det i teksten som viser at du har rett",
  ord: ORD, verktoy,
  forside: () => FORSIDE()
}, () => []);
}
