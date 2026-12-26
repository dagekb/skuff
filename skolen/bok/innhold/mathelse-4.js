/* Mat og helse 4: «Matvogna». 4B låner ei gammel, rød matvogn av Tordis og har seks uker på å gjøre den klar til høstmarkedet på brygga i Havna.
   Bak kjøleskapet finner de en lapp: nr. 31, 14. juni, «Som vanlig. Men til to i dag!», betalt, men aldri hentet. Gåten: Hvem bestilte, hva, og hvem var den andre porsjonen til?
   Tordis tegnet kundene sine i stedet for å skrive navn. Tavla har sju faste kunder med hver sin rett. Ett spor i hvert kapittel stryker noen av dem:
     1B temperaturloggen: fiskeskapet var ødelagt 14. juni, fisken ble kastet      → anker (fiskekaker) ut
     2A redskapstavla: pannekakepanna var lånt bort til korpset til 16. juni       → fiolin (pannekaker) ut
     3A Gunvald sto bak i køen: det var noe søtt                                   → konvolutt (eggerøre) og nøkkel (grønnsakssuppe) ut
     4D den avrevne biten av lappen: «Den andre tåler ikke egg»                    → sykkel (arme riddere, 3 egg) ut. (Pannekaker og eggerøre var alt ute.)
     5B Målfrid i eplehagen: tilslørte bondepiker bare når det var epler, og lageret var tomt til jul → hatt ut
   Igjen: garnnøstet, scones med syltetøy (ingen egg i oppskriften i 2B). Kunden er áhkku til Una, som sitter og strikker på mange av bildene. Den andre er Tordis: hun sier i åpningen at hun ikke tåler egg,
   og at hun aldri satte seg. Svaret kommer i 6E. Ikke røp det før, verken i tekst, figur, alt-tekst, ordliste, fasit (bortsett fra garnnøstet etter spor 5) eller baksidetekst.
   Tordis er hos søsteren sin i Vadsø hele tiden, og kommer hjem på markedsdagen. Hun sluttet for tjue år siden, etter tjueto år i luka. 14. juni stengte hun klokka to fordi søsteren var blitt syk. Lappen skulle hentes klokka tre.
   Læreren er Tiril. Havna er funnet på. Boka sier ikke hvilket år det er. Markedet er siste lørdag i september, og det 4B selger, er grønnsakssuppe, scones og fruktvann (bestemmes i 2D og 2E).
   Mengdene i oppskriftene er de samme som i øvingsdelen. Tegnesakene hentes med BOKER["mathelse-4"].v() i mathelse-4b.js og videre, og lages først når boka åpnes. */
{
let V;
const v = () => V || (V = lagV());
function lagV() {
const { S, LF, st, P, C, E, R, G, lem, TX, EM, fig, klipp, hode, person, selma, selvann, selhode, FOLK, ark, scene, sky, sol, tre, gran, hus, blokk, baat, boble, maake, katt, fisk, serie, kake } = F.folk;
const FA = { rod: "#d2402f", rodm: "#a52c20", krem: "#fff3d6", gul: "#ffc93c", gronn: "#5aa67c", gronnl: "#dcefd9", bla: "#4f82b8", blal: "#dcebf7", tre: "#d9a566", trem: "#8a5c38", himmel: "#cdeaf7", sjo: "#7fc0e0", sjom: "#4a97c4", papir: "#fffdf5", lapp: "#ffe98a", rosa: "#fbe0dc", gress: "#9ccb86", gressm: "#76b26a", svak: "#5b6078", graa: "#eef1f6" };
const rekt = (x, y, b, h, f, u = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" fill="${f}" ${u}/>`;
const strek = (d, f = S, w = 3, x = "") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const flate = (d, f, u = "") => `<path d="${d}" fill="${f}" ${u}/>`;
const vri = (x, y, a, inn) => `<g transform="translate(${rd(x)} ${rd(y)}) rotate(${a})">${inn}</g>`;
const TL = (x, y, l, o = {}) => (Array.isArray(l) ? l : String(l).split("\n")).map((t, i) => TX(x, y + i * (o.lh || (o.s || 28) * 1.24), t, o)).join("");
const nr = (n, x, y, r = 20, f = "#fff") => C(x, y, r, f, 3) + TX(x, y + r * .42, n, { s: r * 1.2 });
const pil = (x1, y1, x2, y2, f = S, w = 6) => { const a = Math.atan2(y2 - y1, x2 - x1), L = w * 3, bx = x2 - Math.cos(a) * L * .8, by = y2 - Math.sin(a) * L * .8; return strek(`M${rd(x1)} ${rd(y1)}L${rd(bx)} ${rd(by)}`, f, w) + flate(`M${rd(x2)} ${rd(y2)}L${rd(x2 - Math.cos(a - .45) * L)} ${rd(y2 - Math.sin(a - .45) * L)}L${rd(x2 - Math.cos(a + .45) * L)} ${rd(y2 - Math.sin(a + .45) * L)}Z`, f); };
const merkelapp = (x, y, t, { s = 28, f = "#fff", a = "middle", c = S } = {}) => { const b = t.length * s * .57 + 24, x0 = a === "start" ? x : a === "end" ? x - b : x - b / 2; return R(x0, y - s * 1.04, b, s * 1.5, f, 9, 2.4) + TX(x0 + b / 2, y + s * .08, t, { s, f: c }); };
const korn = (x, y, b, h, n, f, fro = 7, r = 2.2) => { let s = fro, u = ""; const q = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 9; i++) q(); for (let i = 0; i < n; i++) u += `<circle cx="${rd(x + q() * b)}" cy="${rd(y + q() * h)}" r="${rd(r * (.5 + q()))}" fill="${f}"/>`; return u; };
let teller = 0;

/* ---------- Tegningene fra mat.js og kjokken.js inni våre egne ark: midten i (x, y) ---------- */
const renn = s => s.replace(/ role="img"| aria-label="[^"]*"/g, "");
const mat = (n, x = 0, y = 0, b = 96, o = {}) => renn(F.mat(n, { b, x: rd(x - b / 2), y: rd(y - b * 100 / 240), ...o }));
const rett = (n, x = 0, y = 0, b = 120, o = {}) => renn(F.rett(n, { b, x: rd(x - b / 2), y: rd(y - b * 120 / 320), ...o }));
const red = (n, x = 0, y = 0, b = 90, o = {}) => renn(F.redskap(n, { b, x: rd(x - b / 2), y: rd(y - b / 2), ...o }));
// En ferdig figur (hele SVG-en) klippet inn i en firkant
const inni = (svg, x, y, b, h, r = 12) => { const vb = /viewBox="([^"]+)"/.exec(svg)[1], id = "mh4c" + (++teller), kropp = svg.slice(svg.indexOf(">", svg.indexOf("<svg")) + 1, svg.lastIndexOf("</svg>")); return `<clipPath id="${id}"><rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}"/></clipPath><g clip-path="url(#${id})"><svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet">${kropp}</svg></g>`; };

/* ---------- Folkene ---------- */
const VO = { voksen: true }, U = { ...FOLK,
  tordis: { hud: "#f3cdb0", haar: "#e6e3e6", fris: "kroll", genser: "#d2402f", stripe: "#fff3d6", bukse: "#3a4463", sko: "#8a4a2a", ...VO },
  gunvald: { hud: "#eab690", haar: "#d9d9de", fris: "kort", skjegg: true, genser: "#223a63", bukse: "#5a5348", sko: "#1f1f2b", lue: "#2f6f8f", ...VO },
  maalfrid: { hud: "#eec3a2", haar: "#9a5a34", fris: "hale", genser: "#6a9a4a", bukse: "#4a5a7a", sko: "#3a2a22", ...VO },
  arjun: { hud: "#a8734c", haar: "#211a1c", fris: "kort", genser: "#e2603f", bukse: "#3a3f55", sko: "#ffd23f" }, shirin: { hud: "#e2b48c", haar: "#2a1c17", fris: "bob", genser: "#3f7fbf", bukse: "#6b4a86", sko: "#d8432a" },
  nora: { hud: "#f7d9c2", haar: "#8c3b2a", fris: "bob", genser: "#ffd23f", bukse: "#4a6fa5", sko: "#d8432a" }, adam: { hud: "#6f4630", haar: "#1d1614", fris: "kort", genser: "#f0a63a", bukse: "#4a6fa5", sko: "#2bb3a3" } };
const utse = n => { const u = typeof n === "string" ? U[n] : n; if (!u) throw new Error("Ukjent figur: " + n); return u; };
const pp = (n, o = {}) => n === "selma" ? selma({ munn: "smil", ...o }) : person(utse(n), o);
const hd = (n, o = {}) => n === "selma" ? selhode(o) : hode(utse(n), o);
const forkle = (f = "#fff3d6", ned = -50) => P(`M-15 ${ned - 42}H15L19 ${ned + 14}H-19Z`, f, 2.2) + strek(`M-12 ${ned - 42}L-8 ${ned - 58}M12 ${ned - 42}L8 ${ned - 58}`, S, 2.2);

/* ---------- Ansiktsprat: hoder med bobler. l: [[navn, tekst, valg], …] ---------- */
const prat = (l, { h = 300, bak = "#eaf3fa", s = 30 } = {}) => scene(1000, h, rekt(0, 0, 1000, h, bak) + l.map(([n, t, o = {}], i) => { const d = 1000 / l.length, x = d * (i + .5), li = t.split("\n"), z = Math.min(s, (d - 46) / Math.max(...li.map(q => q.length * .53))), hh = 26 + li.length * z * 1.22, vo = n !== "selma" && utse(n).voksen; return G(x, h + (n === "omar" ? 6 : vo ? 80 : 34), 1.06, pp(n, { munn: "ler", v: [-30, -86], h: [30, -86], ...o })) + boble(x - d / 2 + 14, 16, d - 28, hh, t, { s: z, til: [0, 24] }); }).join(""), l.map(([n, t]) => `${({ laerer: "Læreren", far: "Far", ahkku: "Áhkku", tordis: "Tordis", gunvald: "Gunvald", maalfrid: "Målfrid" })[n] || n[0].toUpperCase() + n.slice(1)}: ${t.replace(/\n/g, " ")}`).join(" "));

/* ---------- Oppgaveark og kort ---------- */
const O = (grad, sp, svar, mer = {}) => ({ grad, sp, svar, ...mer });
// kort([[tegning, "tekst"], …]): ruter med bilde over og tekst under. Tegningen har midten i (0, 0) og får være ca. 130 høy
const kort = (l, { kol = l.length, h = 220, s = 30, bs = 1, f = ["#fff"], nummer = false, alt = "Bilder med navn under" } = {}) => { const d = 1000 / kol, r = Math.ceil(l.length / kol); return ark(1000, r * h, l.map(([p, t], i) => { const x = (i % kol) * d, y = Math.floor(i / kol) * h, q = t ? String(t).split("\n") : [], z = Math.min(s, (d - 34) / Math.max(1, ...q.map(k => k.length * .54))); return R(x + 7, y + 6, d - 14, h - 13, f[i % f.length], 16, 2.4) + G(x + d / 2, y + (h - 14 - q.length * z * 1.2) / 2 + 6, bs, p) + TL(x + d / 2, y + h - 24 - (q.length - 1) * z * 1.2, q, { s: z }) + (nummer ? nr(typeof nummer === "string" ? nummer[i] : i + 1, x + 32, y + 32, 19) : ""); }).join(""), alt); };

/* ---------- Vogna ----------  bakken i (0, 0), ca. 520 bred og 390 høy */
const vogn = ({ aapen = true, inne = "", foran = "", skilt = "Tordis på hjul", stov = false, hylle = true, lyspynt = false } = {}) => {
  const hj = x => C(x, -40, 40, "#3a3f4c", 3.4) + C(x, -40, 24, "#e6dfcc", 3) + [0, 60, 120].map(a => vri(x, -40, a, strek("M0 -22V22", S, 3))).join("") + C(x, -40, 6, FA.gul, 2.4);
  const luke = R(-164, -274, 328, 124, "#6a4632", 6, 3.2) + (hylle ? rekt(-162, -226, 324, 6, "#8a5c38") + [[-140, "#e2a13a"], [-112, "#9fc3d8"], [-84, "#c9605a"], [92, "#9fc3d8"], [118, "#e2a13a"], [142, "#7fa86a"]].map(([x, c]) => R(x - 10, -252, 20, 26, c, 4, 2) + R(x - 11, -258, 22, 7, "#f4f1ea", 2, 1.6)).join("") : "");
  return strek("M-240 -72L-322 -62M-322 -62V-6M-334 -4H-310", S, 11) + strek("M-240 -72L-322 -62M-322 -62V-6", "#8d93a8", 5) + R(158, -404, 30, 64, "#8d93a8", 3) + P("M148 -404H198L190 -416H156Z", "#5b6478")
    + R(-242, -304, 484, 250, FA.rod, 18, 3.6) + rekt(-240, -92, 480, 22, FA.krem) + strek("M-241 -92H241M-241 -70H241", S, 2.4)
    + (aapen ? klipp(`<rect x="-162" y="-272" width="324" height="121" rx="5"/>`, luke + inne) + R(-164, -274, 328, 124, "none", 6, 3.4) : R(-164, -274, 328, 118, FA.rodm, 6, 3.4) + strek("M-120 -274V-252M120 -274V-252", S, 8) + strek("M-150 -196H150", "#00000033", 3) + R(-13, -176, 26, 22, FA.gul, 4, 2.6) + strek("M-8 -176V-184Q0 -194 8 -184V-176", S, 3.4))
    + R(-186, -158, 372, 17, FA.tre, 5, 3)
    + (aapen ? klipp(`<path d="M-180 -302H180L190 -262${[...Array(8)].map((_, i) => `Q${rd(190 - 47.5 * i - 23.75)} -240 ${rd(190 - 47.5 * (i + 1))} -262`).join("")}Z"/>`, [...Array(9)].map((_, i) => rekt(-200 + i * 47.5, -304, 23.75, 70, "#fff") + rekt(-176.25 + i * 47.5, -304, 23.75, 70, FA.gul)).join("")) + P(`M-180 -302H180L190 -262${[...Array(8)].map((_, i) => `Q${rd(190 - 47.5 * i - 23.75)} -240 ${rd(190 - 47.5 * (i + 1))} -262`).join("")}Z`, "none", 3) : "")
    + P("M-264 -302Q-264 -344 -204 -348H204Q264 -344 264 -302Z", FA.krem, 3.6)
    + (skilt ? R(-150, -138, 300, 44, FA.krem, 8, 2.8) + TX(0, -106, skilt, { s: 31, f: FA.rodm }) : "") + hj(-146) + hj(146) + R(206, -258, 5, 26, S, 1, 0) + P("M196 -232Q196 -252 208 -252Q221 -252 221 -232Z", FA.gul, 2.6) + C(208.500, -229, 4, FA.gul, 2)
    + (stov ? korn(-238, -340, 476, 280, 90, "#8b7a63", 11, 3) + [[-190, -120], [204, -180], [-206, -230]].map(([x, y], i) => E(x, y, 26, 16, "#7b6a52", 0, 'opacity=".45"')).join("") + strek("M-162 -274Q-130 -262 -120 -232M-162 -250Q-142 -246 -134 -274M-162 -232Q-124 -240 -108 -274", "#f3f3f3", 2) : "")
    + (lyspynt ? strek("M-262 -304Q-196 -272 -130 -304Q-65 -272 0 -304Q65 -272 130 -304Q196 -272 262 -304", S, 2.4) + [-224, -170, -92, -38, 38, 92, 170, 224].map((x, i) => C(x, -285, 7, [FA.gul, "#ffffff", FA.gronn][i % 3], 2)).join("") : "") + foran;
};
// En person som står i luka: midt på i x, med føttene på gulvet i vogna
const iluka = (n, x, o = {}, s = .96) => G(x, n === "omar" ? -66 : utse(n).voksen ? -36 : -62, s, pp(n, { v: [-26, -88], h: [26, -88], ...o }));

/* ---------- Brygga i Havna ---------- */
const kai = (b, h, y, { bygd = true, brygge = true } = {}) => rekt(0, 0, b, h, FA.himmel) + flate(`M0 ${y - 96}Q${b * .16} ${y - 190} ${b * .34} ${y - 116}T${b * .7} ${y - 130}T${b} ${y - 104}V${y}H0Z`, "#a9cbb0") + (bygd ? [[.06, "#d8432a", 54], [.13, "#f3e3b8", 46], [.86, "#4f82b8", 50], [.93, "#e9a13a", 46]].map(([x, f, w]) => G(b * x, y - 84, .62, hus({ farge: f, b: w * 2, h: 80 }))).join("") : "") + rekt(0, y - 84, b, 86, FA.sjo) + [...Array(Math.round(b / 130))].map((_, i) => strek(`M${i * 130 + 20} ${y - 60 + (i % 3) * 16}q14 -8 28 0t28 0`, "#ffffff", 3, 'opacity=".8"')).join("") + (brygge ? rekt(0, y, b, h - y, "#d8b185") + strek(`M0 ${y}H${b}`, S, 3) + [...Array(Math.ceil((h - y) / 26))].map((_, i) => strek(`M0 ${y + 26 * (i + 1)}H${b}`, "#b98d5c", 2.4)).join("") + [...Array(Math.round(b / 150))].map((_, i) => strek(`M${i * 150 + 70} ${y + (i % 2) * 26}v26`, "#b98d5c", 2.4)).join("") : "");

/* ---------- Strikketøyet ---------- */
const garn = (r = 22, f = "#2d7f86", f2 = "#7fc4c8") => C(0, 0, r, f, 2.6) + [[-.75, -.3, .1, -.9, .8, -.2], [-.85, .1, 0, -.5, .85, .2], [-.6, .6, .1, 0, .7, .6], [-.2, -.9, .5, 0, 0, .9]].map(([a, b, c, d, e, g]) => strek(`M${rd(a * r)} ${rd(b * r)}Q${rd(c * r)} ${rd(d * r)} ${rd(e * r)} ${rd(g * r)}`, f2, r * .1)).join("");
const strikk = () => strek("M-24 -74L8 -56M24 -74L-8 -56", "#c9a06a", 4) + P("M-13 -62H13L15 -28Q0 -22 -15 -28Z", "#2d7f86", 2.2) + strek("M-9 -54H9M-10 -46H10M-11 -38H11", "#7fc4c8", 2.4) + strek("M12 -30C30 -10 46 -30 54 -6", "#2d7f86", 3) + G(60, 6, .62, garn());
const ahkku = (o = {}) => R(-62, -44, 124, 10, FA.trem, 3) + strek("M-50 -34V0M50 -34V0", S, 8) + pp("ahkku", { sitt: true, v: [-16, -64], h: [16, -64], oye: "ned", over: strikk(), ...o });

/* ---------- De sju kundene ----------  midten i (0, 0), ca. 80 høye */
const KUNDE = {
  anker: strek("M0 -28V32M-15 -13H15M-28 9C-26 28 -11 35 0 35C11 35 26 28 28 9", S, 7) + `<circle cx="0" cy="-36" r="8" fill="none" stroke="${S}" stroke-width="6"/>` + flate("M-36 13L-28 -3L-19 11ZM36 13L28 -3L19 11Z", S),
  fiolin: vri(0, 0, 32, P("M0 -14C16 -16 20 0 11 9C22 15 20 38 0 38C-20 38 -22 15 -11 9C-20 0 -16 -16 0 -14Z", "#c87a3a", 2.8) + R(-3.500, -46, 7, 50, "#4a2f22", 2, 2) + strek("M-7 -44H7M-7 -38H7", S, 3) + strek("M-2 -40V28M2 -40V28", "#fff3d6", 1.2) + rekt(-7, 24, 14, 5, "#4a2f22")) + strek("M-36 -30L30 38", "#8a5c38", 4),
  konvolutt: R(-40, -26, 80, 54, "#fffdf5", 5, 3) + strek("M-39 -25L0 8L39 -25M-39 27L-12 -1M39 27L12 -1", S, 3) + R(18, -20, 15, 17, "#d2402f", 1, 1.6),
  nokkel: `<circle cx="-22" cy="0" r="16" fill="none" stroke="${S}" stroke-width="13"/><circle cx="-22" cy="0" r="16" fill="none" stroke="#e2a13a" stroke-width="8"/>` + strek("M-6 0H40M30 0V16M40 0V13", S, 13) + strek("M-6 0H40M30 0V16M40 0V13", "#e2a13a", 7),
  sykkel: `<circle cx="-24" cy="12" r="19" fill="none" stroke="${S}" stroke-width="4"/><circle cx="25" cy="12" r="19" fill="none" stroke="${S}" stroke-width="4"/>` + strek("M-24 12L-11 -14H14L1 12ZM-11 -14L1 12L25 12L13 -24H24M-18 -17H-4", FA.bla, 5) + C(1, 12, 4, "#fff", 2),
  garn: G(-4, 4, 1, garn(30)) + strek("M22 20C36 30 38 10 46 26", "#2d7f86", 4) + strek("M-34 -34L20 26M30 -34L-20 28", "#c9a06a", 5) + C(-35, -35, 4, "#c9a06a", 2) + C(31, -35, 4, "#c9a06a", 2),
  hatt: E(0, 20, 42, 10, "#2f3b57", 2.8) + P("M-26 18V-30Q0 -38 26 -30V18Q0 26 -26 18Z", "#2f3b57", 2.8) + flate("M-26 4Q0 12 26 4V14Q0 22 -26 14Z", "#d2402f")
};

/* ---------- Retter vi tegner selv ----------  midten i (0, 0), ca. 130 brede */
const fatet = (a = 58, f = "#fff") => E(0, 26, a, a * .3, "#2a2140", 0, 'opacity=".13"') + E(0, 20, a, a * .33, f, 2.2) + `<ellipse cx="0" cy="19" rx="${rd(a * .76)}" ry="${rd(a * .23)}" fill="none" stroke="#c9d6e6" stroke-width="1.8"/>`;
const scone = (x, y, s = 1) => G(x, y, s, P("M-21 8C-24 -4 -18 -14 0 -15S24 -4 21 8Q0 15 -21 8Z", "#edca8c", 2.2) + flate("M-17 -5C-14 -13 -7 -14 0 -14S14 -12 17 -5Q0 0 -17 -5Z", "#d99a4a") + strek("M-15 3Q0 8 15 3", "#c98a3c", 2));
const bringe = (x, y, r = 5) => C(x, y, r, "#dc3d63", 1.2) + C(x - r * .3, y - r * .3, r * .3, "#f59bb2", 0), blaa = (x, y, r = 4.6) => C(x, y, r, "#4a56b0", 1.2) + C(x - r * .3, y - r * .3, r * .3, "#aab4f0", 0);
const jordb = (x, y, s = 1) => G(x, y, s, P("M0 11C-9 5 -11 -4 -7 -8C-4 -11 4 -11 7 -8C11 -4 9 5 0 11Z", "#e2364a", 1.4) + P("M-7 -8L-2 -10L0 -14L2 -10L7 -8L0 -6Z", "#5aa348", 1.1));
const sitron = (x, y, r = 12, a = 0) => vri(x, y, a, C(0, 0, r, "#f7cf3a", 1.8) + C(0, 0, r * .8, "#fff8cf", 0) + [0, 60, 120].map(q => vri(0, 0, q, strek(`M0 ${rd(-r * .74)}V${rd(r * .74)}`, "#f4d04a", 2))).join(""));
const krukke = (inn, b = 44, h = 70) => R(-b / 2, -h / 2, b, h, "#f4fbfe", 9, 2.2) + klipp(`<rect x="${-b / 2 + 2}" y="${-h / 2 + 2}" width="${b - 4}" height="${h - 4}" rx="7"/>`, inn) + R(-b / 2, -h / 2, b, h, "none", 9, 2.4) + strek(`M${-b / 2 + 7} ${-h / 2 + 12}V${h / 2 - 16}`, "#fff", 3, 'opacity=".7"');
const RT = {
  scones: () => fatet(60) + scone(-26, 8, .95) + scone(22, 9, .95) + scone(-3, -10, 1) + G(50, -14, .62, krukke(rekt(-24, -18, 48, 56, "#c8294a"), 40, 50) + R(-22, -34, 44, 11, "#f4f1ea", 3, 2)),
  riddere: () => fatet(60) + vri(-16, 4, -8, R(-28, -18, 56, 30, "#f0bf62", 9, 2.4) + rekt(-20, -11, 40, 15, "#e0a040", 'rx="6"')) + vri(18, 6, 9, R(-28, -18, 56, 30, "#f0bf62", 9, 2.4) + rekt(-20, -11, 40, 15, "#dc9838", 'rx="6"')) + bringe(-6, -16) + bringe(8, -20) + blaa(1, -8) + blaa(18, -11) + bringe(24, -4),
  bondepiker: () => E(0, 44, 34, 6, "#2a2140", 0, 'opacity=".13"') + klipp('<path d="M-30 -36H30L22 40H-22Z"/>', rekt(-32, -38, 64, 80, "#fff") + rekt(-32, 18, 64, 24, "#f1d58a") + rekt(-32, 6, 64, 13, "#a8662e") + rekt(-32, -10, 64, 17, "#f1d58a") + rekt(-32, -20, 64, 11, "#a8662e") + korn(-30, 7, 60, 10, 26, "#7a4522", 5) + korn(-30, -19, 60, 9, 26, "#7a4522", 8)) + P("M-30 -36L-22 40H22L30 -36", "none", 2.6) + P("M-30 -26C-34 -44 -14 -46 -12 -44C-8 -58 12 -56 12 -46C22 -52 36 -40 30 -26Q0 -18 -30 -26Z", "#fffdf6", 2.4) + korn(-18, -44, 36, 14, 12, "#a8662e", 3),
  fruktvann: () => E(0, 46, 40, 7, "#2a2140", 0, 'opacity=".13"') + strek("M28 -22C52 -24 52 18 28 18", S, 11) + strek("M28 -22C52 -24 52 18 28 18", "#dff2fa", 6) + klipp('<path d="M-30 -44H30V42H-30Z"/>', rekt(-32, -30, 64, 74, "#cfeaf7") + sitron(-13, -6, 13, 20) + sitron(12, 20, 13, 50) + C(14, -12, 11, "#a9d28a", 1.8) + C(14, -12, 7, "#e6f3d0", 0) + bringe(-16, 24) + blaa(-4, 14) + bringe(2, -22) + blaa(-20, 10)) + P("M-30 -44H30L36 -50M30 -44V42H-30V-44", "none", 2.8),
  glassgrot: () => E(0, 42, 32, 6, "#2a2140", 0, 'opacity=".13"') + krukke(rekt(-30, -14, 60, 60, "#f3e6c8") + korn(-26, -10, 52, 48, 40, "#d6b27a", 9, 2.6) + rekt(-30, -26, 60, 14, "#fbf6ea") + blaa(-14, -24) + bringe(-2, -26) + blaa(9, -23) + bringe(17, -25), 56, 78),
  rullelefse: () => fatet(60) + [[-24, 4, -12], [24, 4, 12]].map(([x, y, a]) => vri(x, y, a, R(-17, -24, 34, 42, "#ecd3a0", 9, 2.4) + E(0, -24, 17, 9, "#f7e8c6", 2.4) + flate("M-11 -26Q-5 -31 0 -27T11 -26Q6 -19 0 -21T-11 -26Z", "#6fae52") + C(-4, -23, 3.4, "#d2402f", 1) + C(5, -24, 3.2, FA.gul, 1) + korn(-13, -14, 26, 28, 9, "#c99a5a", 4, 2.4))).join(""),
  staver: () => fatet(62) + [...Array(6)].map((_, i) => vri(-42 + i * 6, 2, -34 + i * 7, R(-4, -22, 8, 36, "#f08a2c", 2, 1.6))).join("") + [...Array(5)].map((_, i) => vri(20 + i * 7, 2, 4 + i * 9, R(-4, -22, 8, 36, i % 2 ? "#a9d28a" : "#d2402f", 2, 1.6))).join("") + P("M-24 0C-22 24 22 24 24 0Z", FA.bla, 2.4) + E(0, 0, 24, 8, "#fffdf6", 2.2) + korn(-15, -3, 30, 6, 9, "#5aa348", 6, 1.8),
  smor: () => fatet(58) + G(20, 2, 1, P("M-26 0V14L6 22L26 10V-4L-6 -12Z", "#f7dd7a", 2.4) + strek("M-26 0L6 8L26 -4M6 8V22", S, 2.2)) + G(-32, -8, .74, krukke(rekt(-24, 6, 48, 34, "#fffdf6") + E(0, 4, 17, 10, "#f7dd7a", 1.8), 44, 62) + R(-24, -42, 48, 13, FA.bla, 3, 2.2)),
  kylling: () => fatet(62) + flate("M-50 14C-56 -8 -30 -18 -14 -8C-8 -18 4 -6 -4 10Q-28 22 -50 14Z", "#8fc45f") + strek("M-44 8Q-32 -6 -18 2M-26 12Q-14 0 -6 4", "#4f8f3f", 2.4) + C(-34, 2, 6, "#d2402f", 1.8) + C(-18, 9, 5.500, "#d2402f", 1.8) + [[12, 2, -10], [32, 6, 8], [20, 14, -4], [40, -4, 14]].map(([x, y, a]) => vri(x, y, a, R(-17, -6, 34, 12, "#e2a653", 6, 2) + strek("M-9 -1H-2M4 -1H11", "#a8662e", 2.6))).join(""),
  smakstest: () => G(-4, 4, 1.1, hode(U.leo, { munn: "o", oye: "lukket" }) + P("M-29 -11H29V3H-29Z", FA.bla, 2.4) + P("M27 -8L44 -16L42 -4L46 6L27 0Z", FA.bla, 2.4)) + G(48, 26, .5, sitron(0, 0, 18)) + vri(-52, 26, -20, R(-13, -7, 26, 14, "#f08a2c", 4, 2))
};
// Bildet på oppskriftskortet
const bilde = n => F.svg(140, 110, G(70, 54, 1, RT[n]()), { alt: "Tegning av retten", maks: 190 });

/* ---------- Tavla med de sju kundene ----------  strok: nøkler som er strøket */
const TAVLE = [["anker", "Fiskekaker\ni brød", () => rett("fiskekaker", 0, 0, 122)], ["fiolin", "Pannekaker", () => rett("pannekaker", 0, 0, 122)], ["konvolutt", "Eggerøre\npå grovt brød", () => rett("eggerore", 0, 0, 122)], ["nokkel", "Grønnsaks-\nsuppe", () => rett("suppe", 0, 0, 122)], ["sykkel", "Arme\nriddere", RT.riddere], ["garn", "Scones med\nsyltetøy", RT.scones], ["hatt", "Tilslørte\nbondepiker", RT.bondepiker]];
const tavla = (strok = [], { alt } = {}) => { const d = 238, X = i => i < 4 ? 31 + i * d : 150 + (i - 4) * d, Y = i => i < 4 ? 92 : 392; return fig(1000, 708, R(4, 4, 992, 700, "#7a5236", 22, 4) + R(16, 16, 968, 676, "#f4e4c1", 14, 2.6) + TX(500, 68, "FASTE KUNDER", { s: 42, f: FA.rodm }) + TAVLE.map(([k, t, r], i) => { const x = X(i), y = Y(i), li = t.split("\n"); return R(x, y, d - 14, 284, "#fffaf0", 12, 2.6) + G(x + 112, y + 56, .92, KUNDE[k]) + G(x + 112, y + 150, 1, r()) + TL(x + 112, y + (li.length > 1 ? 232 : 250), li, { s: 29, lh: 33 }) + (strok.includes(k) ? strek(`M${x + 14} ${y + 268}L${x + 210} ${y + 16}`, FA.rod, 11, 'opacity=".85"') : ""); }).join(""), alt || "Tavle med sju tegninger og sju retter: anker og fiskekaker, fiolin og pannekaker, konvolutt og eggerøre, nøkkel og grønnsakssuppe, sykkel og arme riddere, garnnøste og scones, hatt og tilslørte bondepiker." + (strok.length ? " Noen av dem er strøket ut." : ""), 720); };

/* ---------- Den gule lappen ---------- */
const REV = "M0 0H560V318L530 330L498 312L462 334L424 314L386 332L350 312L308 334L270 316L228 332L192 314L150 334L110 314L72 330L38 312L0 328Z";
const lappen = ({ del2 = false } = {}) => fig(1000, del2 ? 560 : 420, rekt(0, 0, 1000, 600, "#eef3f8") + G(214, 40, 1, vri(4, 4, -1.500, flate(REV, "#00000022") + P(REV, FA.lapp, 3) + C(280, 22, 8, "#eef3f8", 2.4) + TX(36, 76, "Nr. 31", { s: 46, a: "start" }) + TX(524, 74, "14. juni", { s: 34, a: "end" }) + strek("M32 98H528", "#c9a63a", 3) + TX(280, 158, "Som vanlig.", { s: 42 }) + TX(280, 210, "Men TIL TO i dag!", { s: 42 }) + TX(36, 276, "Hentes kl. 15", { s: 32, a: "start" }) + vri(420, 262, -8, R(-92, -30, 184, 56, "none", 6, 0) + `<rect x="-92" y="-30" width="184" height="56" rx="6" fill="none" stroke="${FA.rod}" stroke-width="5"/>` + TX(0, 12, "BETALT", { s: 38, f: FA.rod }))) + (del2 ? vri(8, 372, 1.500, P("M0 12L38 -4L72 14L110 -2L150 18L192 -2L228 16L270 0L308 18L350 -4L386 16L424 -2L462 18L498 -4L530 14L560 2V104H0Z", FA.lapp, 3) + TX(280, 68, "Husk: Den andre tåler ikke egg!", { s: 34 })) : "")), "Gul bestillingslapp med revet kant nederst. Nummer 31, 14. juni. Som vanlig, men til to i dag. Hentes klokka 15. Betalt." + (del2 ? " På biten under står det: Husk, den andre tåler ikke egg." : ""), 620);

/* ---------- Kalenderen med de seks ukene ---------- */
const uker = n => { const l = ["Vaske vogna", "Måle og\nplanlegge", "Smake", "Tenke på\nkroppen", "Finne\nråvarene", "Dekke\nbordet"]; return ark(1000, 200, l.map((t, i) => { const x = 6 + i * 165.500, na = i + 1 === n, li = t.split("\n"); return R(x, 8, 158, 184, na ? FA.gul : i + 1 < n ? FA.gronnl : "#fff", 12, na ? 4 : 2.4) + rekt(x + 2, 10, 154, 44, FA.rod, 'rx="10"') + TX(x + 79, 42, `Uke ${i + 1}`, { s: 28, f: "#fff" }) + (i + 1 < n ? strek(`M${x + 52} 118l20 22l36 -48`, "#2f7a4a", 9) : TL(x + 79, li.length > 1 ? 112 : 130, li, { s: 23.500, lh: 31 })); }).join(""), "Kalender med seks uker fram til høstmarkedet"); };

/* ---------- Forsiden ---------- */
const forsida = () => fig(1000, 830, klipp('<rect x="6" y="6" width="988" height="818" rx="34"/>', kai(1000, 830, 590) + G(890, 100, .9, sol()) + G(210, 120, 1, sky()) + G(520, 712, 1.5, vogn({ skilt: "Matvogna", lyspynt: true, inne: iluka("leo", -92, { munn: "ler" }) + iluka("una", 0, { munn: "ler" }) + iluka("mira", 92, { munn: "ler" }) })) + G(520, 473, 1, G(-196, -6, .9, RT.scones()) + G(66, -26, .55, RT.fruktvann()) + rett("suppe", 200, -8, 112)) + G(150, 800, 1.16, pp("omar", { munn: "ler", h: [46, -110] })) + G(890, 806, 1.02, selma({ munn: "nam", h: [30, -62], over: G(34, -66, .9, scone(0, 0)) }))) + R(6, 6, 988, 818, "none", 34, 6), "Ei rød matvogn på brygga. Leo, Una og Mira står i luka, Omar er foran vogna, og selen Selma smaker på en scones.");

return { S, LF, st, P, C, E, R, G, lem, TX, EM, fig, klipp, hode, person, selma, selvann, selhode, FOLK, ark, scene, sky, sol, tre, gran, hus, blokk, baat, boble, maake, katt, fisk, serie, kake, FA, rekt, strek, flate, vri, TL, nr, pil, merkelapp, korn, renn, mat, rett, red, inni, U, utse, pp, hd, forkle, prat, O, kort, vogn, iluka, kai, garn, strikk, ahkku, KUNDE, fatet, scone, bringe, blaa, jordb, sitron, krukke, RT, bilde, tavla, lappen, uker, forsida };
}
bok("mathelse-4", { navn: "Mat og helse 4", under: "Matvogna", fag: ["mathelse"], trinn: 4, sett: ["mathelse-4"], tegn: ["folk", "mat", "kjokken", "matvei", "kropp", "stoff"], forside: () => v().forsida(),
  om: "Leo, Mira, Omar og Una får låne ei gammel, rød matvogn. Om seks uker er det høstmarked på brygga, og da skal luka opp. Men bak kjøleskapet ligger en gul lapp: en bestilling som er betalt, men aldri hentet. Hvem fikk ikke maten sin? Denne boka er både lærebok og kokebok. Du lærer å lage trygg mat, bruke redskap og mål, smake til en rett, spise så kroppen får det den trenger, følge maten fra jord og hav til bordet og gjøre måltidet trivelig for alle. Her er det oppskrifter med noe å lære i hver, forsøk du kan gjøre på kjøkkenet, tavler med mål og koketider, og fem spor du må finne. Klarer du å løse saken før luka åpner?",
  ord: {
    "allergi": "Når kroppen reagerer på en bestemt mat. Noen blir alvorlig syke av bare en liten smule.",
    "árran": "Ildstedet midt i lávvuen. Ordet er nordsamisk.",
    "bakterier": "Levende ting som er så små at vi må ha mikroskop for å se dem. Noen er nyttige, og noen kan gjøre oss syke.",
    "best før": "Datoen maten er på sitt beste til. Den er ofte god lenge etterpå. Se, lukt og smak.",
    "bidos": "Samisk gryte med reinkjøtt, potet og gulrot. Den hører til fest og store dager.",
    "biogass": "Gass som blir laget av matavfall. Den kan brukes i busser og biler.",
    "boaššu": "Plassen innerst i lávvuen, der maten står. Ordet er nordsamisk.",
    "brødskalaen": "Merket på brødposen som viser hvor grovt brødet er.",
    "cøliaki": "En sykdom som gjør at tarmen blir skadd av gluten.",
    "dal": "Gryte av linser. Mange i India, Nepal, Pakistan og Bangladesh spiser den ofte.",
    "desiliter (dl)": "Et mål for hvor mye plass noe tar. Ti desiliter er én liter.",
    "diwali": "Lysfesten til hinduer, sikher og jainer.",
    "egg (på kniven)": "Den skarpe siden av knivbladet.",
    "emalje": "Det harde laget utenpå tanna.",
    "emballasje": "Det varen ligger i når vi kjøper den, som boks, pose eller kartong.",
    "farlig avfall": "Avfall som kan skade mennesker og natur, som batterier og maling.",
    "fiber": "Det i grønnsaker og grovt korn som metter lenge og er bra for magen.",
    "foredling": "Når en råvare blir gjort om til noe nytt, som når melk blir til ost.",
    "gáffevuostá": "Kaffeost. En mild ost som mange har i kaffen. Ordet er nordsamisk.",
    "gáhkku": "Mykt, flatt samisk brød som kan stekes i panne eller på bål. Ordet er nordsamisk.",
    "gjær": "Bitte små levende celler som lager gass i deigen, så brød og pizza hever.",
    "gluten": "Et stoff i hvete, rug og bygg. Det gjør deigen seig og holder på lufta.",
    "grunnsmaker": "De fem smakene tunga kjenner: søtt, surt, salt, bittert og umami.",
    "halal": "Mat som er tillatt i islam.",
    "hygiene": "Alt vi gjør for å holde oss og maten rene, så ingen blir syke.",
    "id": "Festen når fastemåneden ramadan er over.",
    "kalsium": "Et stoff i melk og yoghurt som skjelettet og tennene trenger.",
    "kosher": "Mat som er tillatt etter jødiske regler.",
    "kostråd": "Råd om hva det er lurt å spise ofte, og hva vi bør ha av og til.",
    "kraft": "Vann som har fått smak av grønnsaker, kjøtt eller bein. Brukes i suppe og gryte.",
    "kryddermål (krm)": "Det minste målet på kjøkkenet. Ett kryddermål er 1 milliliter.",
    "lávvu": "Samisk telt med åpning i toppen, der røyken slipper ut. Ordet er nordsamisk.",
    "ledd": "Ett steg i en kjede, for eksempel mølla i kjeden fra korn til brød.",
    "lokal mat": "Mat som er dyrket, fisket eller laget i nærheten.",
    "matsvinn": "Mat som kunne vært spist, men som blir kastet.",
    "nouruz": "Nyttårsfest når våren kommer. Den feires i blant annet Iran, Afghanistan og Kurdistan.",
    "pasteurisering": "Når melk blir varmet fort opp og kjølt ned igjen, så bakteriene dør.",
    "porsjon": "Så mye mat som passer til én person.",
    "produksjonskjede": "Alle stedene maten er innom på veien fra jord eller hav til bordet.",
    "protein": "Byggesteinene kroppen bruker til muskler og annet. Det er mye av det i fisk, egg, bønner, linser, melk og kjøtt.",
    "rammen": "Alt rundt måltidet som ikke er mat: bordet, lyset, stemmene og menneskene.",
    "råvare": "Mat som ikke er gjort noe med ennå, som korn, melk og poteter.",
    "Samefolkets dag": "6. februar. Samenes nasjonaldag.",
    "Sápmi": "Området der samene har bodd lenge. Det ligger i Norge, Sverige, Finland og Russland.",
    "sesong": "Den tida på året da en råvare er moden og fersk.",
    "siste forbruksdag": "Siste dag maten er trygg å spise. Etter den skal den ikke spises.",
    "småkoke": "Koke rolig, med små bobler.",
    "smake til": "Smake på maten, tenke og rette litt på smaken før den serveres.",
    "smaksløker": "Bitte små knopper på tunga som kjenner smak.",
    "stabbur": "Hus på stolper der folk på gården lagret mat.",
    "syrne": "La maten bli sur på en måte som gjør at den holder seg.",
    "umami": "Den fyldige grunnsmaken i blant annet ost, sopp, tomat og kjøttkraft.",
    "urfolk": "Et folk som bodde i et område før grensene mellom landene ble laget.",
    "åpent spørsmål": "Et spørsmål som ikke kan besvares med bare ja eller nei."
  } }, () => {
const { S, st, P, C, E, R, G, TX, scene, sky, sol, boble, fig, klipp, FA, rekt, strek, flate, vri, TL, nr, pil, merkelapp, korn, mat, rett, red, inni, pp, hd, forkle, prat, O, kort, vogn, iluka, kai, ahkku, bilde, tavla, lappen, uker, ark, selvann, hus } = v();
const skum = (x, y, r = 14, n = 7) => [...Array(n)].map((_, i) => C(x + Math.cos(i * 2.4) * r * (.5 + i / n), y + Math.sin(i * 2.4) * r * (.4 + i / n * .6), r * (.35 + (i % 3) * .16), "#fff", 1.6)).join("");
// Under presenningen: Tordis viser fram vogna. Áhkku sitter og strikker litt unna
const laana = () => scene(1000, 540, kai(1000, 540, 400) + G(560, 478, .98, vogn({ aapen: false, stov: true })) + G(780, 160, 1, P("M-40 -40C40 -70 130 -30 150 40C170 150 160 260 190 330H120C100 220 60 60 -40 -40Z", FA.bla, 3) + strek("M40 -40C100 60 120 200 150 320M100 -30C140 60 140 200 168 300", "#3a6592", 3)) + G(90, 520, .96, ahkku()) + G(246, 516, 1, pp("tordis", { munn: "ler", h: [60, -140] })) + G(700, 524, 1, pp("leo", { munn: "o", oye: "stor" })) + G(790, 530, 1, pp("mira", { munn: "ler" })) + G(882, 530, 1, pp("omar", { munn: "ler", h: [44, -110] })) + G(956, 516, .94, pp("una", { munn: "smil" })), "Tordis viser fram ei støvete, rød matvogn på brygga. Leo, Mira, Omar og Una ser på. Bak sitter áhkku og strikker.");
const vaske = () => scene(1000, 560, kai(1000, 560, 400) + G(890, 80, .8, sol()) + G(470, 484, 1, vogn({ inne: iluka("una", 60, { munn: "ler", h: [40, -120], over: G(40, -122, .5, red("klut", 0, 0, 90)) }) })) + skum(300, 250, 26, 9) + skum(640, 410, 24, 9) + skum(360, 410, 20, 8) + skum(680, 220, 18, 7) + G(196, 540, 1, pp("leo", { munn: "ler", h: [62, -120], over: red("svamp", 72, -126, 54) })) + G(760, 540, 1, pp("mira", { munn: "ler", v: [-60, -110], over: red("oppvaskkost", -72, -122, 74) })) + G(620, 548, 1, pp("omar", { munn: "ler", v: [-44, -96] })) + G(886, 410, .92, ahkku()) + rekt(840, 470, 0, 0, "#fff") + G(70, 392, .8, selvann({ munn: "ler" })) + [[110, 250, 14], [140, 206, 9], [84, 214, 11], [270, 180, 12], [720, 150, 10]].map(([x, y, r]) => C(x, y, r, "#ffffff", 1.6, 'opacity=".75"')).join(""), "Barna vasker den røde matvogna med svamp, kost og klut. Selma ser på fra sjøen, og áhkku sitter på en benk.");
// Loggboka: temperaturen i de to kjøleskapene
const logg = () => { const rad = [["11. juni", "4 °C", "3 °C", ""], ["12. juni", "4 °C", "4 °C", ""], ["13. juni", "3 °C", "4 °C", ""], ["14. juni", "4 °C", "14 °C!", "Skapet er i stykker.\nAll fisken er kastet."]], X = [40, 212, 450, 588]; return fig(1000, 440, rekt(0, 0, 1000, 440, "#eef3f8") + R(16, 12, 968, 416, "#fffdf5", 14, 3.4) + rekt(18, 14, 964, 62, "#cfe2f1") + strek("M18 76H982", S, 3) + ["Dato", "Melk og smør", "Fisk", "Beskjed"].map((t, i) => TX(X[i], 56, t, { s: 32, a: "start" })).join("") + rad.map((r, i) => { const y = 132 + i * 78; return strek(`M30 ${y + 24}H970`, "#b9cfe2", 2.4) + r.slice(0, 3).map((t, k) => TX(X[k], y, t, { s: 34, a: "start", f: k === 2 && i === 3 ? FA.rod : S })).join("") + TL(X[3], y - 14, r[3], { s: 30, a: "start", lh: 36, f: FA.rodm }); }).join(""), "Side fra loggboka. Melk og smør holdt 3 til 4 grader alle dagene. Fiskeskapet holdt 14 grader den 14. juni. Beskjed: Skapet er i stykker, all fisken er kastet.", 700); };
// Bakterier som deler seg: 1, 2, 4, 8, 64
const doble = () => { const l = [["Klokka 12.00", 1], ["12.20", 2], ["12.40", 4], ["13.00", 8], ["14.00", 64]]; return ark(1000, 236, l.map(([t, n], i) => { const x = 100 + i * 200, r = n > 8 ? 5.200 : n > 4 ? 9 : 11, k = Math.ceil(Math.sqrt(n)); return C(x, 96, 72, "#fff6e5", 3) + `<circle cx="${x}" cy="96" r="62" fill="none" stroke="#e7d5b0" stroke-width="2"/>` + [...Array(n)].map((_, j) => { const cx = x + ((j % k) - (k - 1) / 2) * r * 2.500, cy = 96 + (Math.floor(j / k) - (Math.ceil(n / k) - 1) / 2) * r * 2.500; return C(cx, cy, r, "#8a5bd0", n > 8 ? 1.2 : 2.2); }).join("") + TX(x, 202, t, { s: 27 }) + TX(x, 230, n === 1 ? "1 bakterie" : n + " bakterier", { s: 23, v: 500 }) + (i < 4 ? pil(x + 78, 96, x + 122, 96, FA.svak, 5) : ""); }).join(""), "Én bakterie blir til to, fire, åtte og etter to timer 64."); };
const klar4 = () => scene(1000, 540, rekt(0, 0, 1000, 540, "#fff3dc") + rekt(0, 470, 1000, 70, "#e9d2a6") + G(500, 520, 2.75, pp("mira", { munn: "ler", v: [-56, -112], h: [56, -112], over: forkle("#4f82b8") + strek("M-38 -98L-28 -88M38 -98L28 -88", "#e9fbf6", 7) + vri(56, -120, -20, R(-6, -3, 12, 6, "#f3b98a", 3, 1.4)) })) + [[["Samlet hår"], 170, 80, 420, 92], [["Rene hender,", "korte negler"], 150, 190, 322, 206], [["Ingen ringer", "eller klokke"], 150, 372, 330, 236], [["Oppbrettede", "ermer"], 846, 366, 594, 270], [["Plaster", "på sår"], 850, 190, 676, 196], [["Rent forkle"], 800, 486, 556, 392]].map(([l, x, y, x2, y2]) => strek(`M${x < 500 ? x + 112 : x - 112} ${y}L${x2} ${y2}`, S, 3) + C(x2, y2, 6, S, 0) + R(x - 116, y - 16 - l.length * 15, 232, l.length * 38 + 18, "#fff", 12, 2.6) + TL(x, y + 8 - (l.length - 1) * 18, l, { s: 32, lh: 38 })).join(""), "Mira er klar kokk: samlet hår, rene hender med korte negler, ingen ringer eller klokke, oppbrettede ermer, plaster på sår og rent forkle.");

return [
{ navn: "Trygt og rent", f: vaske(), laer: ["å vaske hendene så bakteriene blir borte", "hvorfor rått kjøtt skal ligge for seg", "hvilke temperaturer som gjør maten trygg", "hvor maten skal stå i kjøleskapet"],
inn: [
  "Dette er både ei lærebok og ei kokebok. Du skal følge klasse 4B i seks uker.\n\n- **Oppskriftene** står i egne rammer. Les alt før du begynner. Rutene kan du krysse av når varen står på benken.\n- Står det **«Sammen med en voksen»**, skal en voksen være på kjøkkenet. Det gjelder kniv, komfyr og ovn.\n- **Spør** alltid om noen ikke tåler noe. Under oppskriftene står det hva du kan bytte.\n- **Kokkens notat** forteller hva du øver på, og hvordan du ser at maten er ferdig.\n- Det er også **en sak** som må løses. Den begynner med en gang.",
  { f: uker(1), t: "Seks uker til høstmarkedet." },
  { les: "Det som sto under presenningen", f: laana(), tekst: "Om seks uker er det høstmarked på brygga i Havna. Hver klasse skal ha en bod. På lista står det: *Plass 14. Klasse 4B. Ta med egen bod.*\n\n«Vi har ingen bod,» sier Omar.\n\n«Jeg har en,» sier Tordis.\n\nTordis er gammel og har mel på jakka, enda det er lenge siden hun bakte. Bak naustet hennes står noe stort under en blå presenning. Hun drar i et tau. Der står det ei rød vogn med luke, skorstein og flate hjul.\n\n«Den heter Tordis på hjul,» sier hun. «Her sto jeg i tjueto år. For tjue år siden stengte jeg tidlig en dag i juni, og så ble det aldri til at jeg åpnet igjen. Dere kan låne den hvis dere vasker den.»\n\n«Hva solgte du?» spør Leo.\n\n«Sju retter. Jeg har stekt tusenvis av pannekaker i den luka og aldri smakt en eneste. Jeg tåler ikke egg.» Hun gir nøkkelen til Mira. «Navn glemmer jeg fort. Men jeg glemmer aldri hva folk spiser.»\n\nSå må hun gå. Hun skal til søsteren sin i Vadsø og kommer ikke hjem før den dagen markedet åpner.\n\nPå benken sitter áhkku til Una og strikker. Áhkku betyr bestemor på nordsamisk. Hun ser på vogna over brillene. Lenge. Så teller hun masker igjen." }
],
del: [
{ navn: "Vasken kommer først", ferd: ["mh4-hygiene"], km: "KM13616", antall: [1, 1, 1, 0, 0], inn: [
  { les: "Bak kjøleskapet", tekst: "Vogna lukter støv og gammel kaffe. Una finner tre døde fluer, en såpebit og en spiker. Omar tørker av skapdøra. Så stopper han.\n\n«Se her!»\n\nPå innsiden av døra henger ei tavle med sju tegninger.\n\n«Tordis husker ikke navn,» sier Mira. «Hun har tegnet kundene i stedet. Og under står det hva de alltid spiste.»" },
  { f: tavla(), t: "Tavla på skapdøra. Hver kunde hadde sin faste rett.", stor: true },
  { les: "Den gule lappen", tekst: "Leo skyver på kjøleskapet for å vaske bak. Noe gult faller ned på gulvet.\n\n«En bestilling,» sier han. «Betalt. Men de andre lappene i boksen har strek over seg. Denne har ikke det.»\n\n«Da fikk de aldri maten sin,» sier Una.\n\nDet blir stille i vogna.\n\n«Vi finner ut hva det var,» sier Omar. «Så lager vi den, og leverer den på markedet. Tjue år for seint.»" },
  { f: lappen(), t: "Lappen som lå bak kjøleskapet. Noe er revet av nederst." },
  { regel: "Sju kunder, sju retter. En av dem bestilte til to den 14. juni. Hvem? Hva? Og hvem skulle ha den andre porsjonen?\n\nI hvert av de fem første kapitlene finner du **ett spor**. Stryk dem på tavla som ikke passer. Til slutt står én igjen.", navn: "Saken" },
  "Men først må vogna bli ren. Et kjøkken kan se helt rent ut og likevel være fullt av **bakterier**. De er så små at du må ha mikroskop for å se dem. De fleste er ufarlige, og mange er nyttige. Men noen få kan gjøre oss syke i magen.\n\nFire regler holder dem unna. De to første lærer du her:\n\n1. **Rene hender og ren benk.**\n2. **Rått kjøtt for seg.**\n3. Varm nok mat.\n4. Kaldt kjøleskap.",
  "### Rene hender",
  { f: F.bilde("handvask", { navn: true, anim: false }), t: "Seks steg. Hele vasken skal ta 40 til 60 sekunder." },
  "Hvorfor holder det ikke med vann? Bakteriene sitter fast i **fett** på huden, og vann renner av fett. Såpen løsner fettet. Da kan vannet skylle bort både fettet og det som satt fast i det.",
  { tab: [["Vask hendene før du …", "Vask hendene etter at du …"], ["lager mat", "har vært på do"], ["spiser", "har nyst eller pusset nesen"], ["dekker på bordet", "har klappet et dyr eller brukt mobilen"], ["", "har tatt i rått kjøtt, rå fisk eller rå egg"]], t: "Når skal hendene vaskes?" },
  { gjor: "Bakterier kan du ikke se. Men kanel kan du se, og den sitter fast i fett akkurat som dem.\n\n1. Gni en halv teskje matolje inn i hendene. Dryss kanel på.\n2. Vask med **bare vann** i 20 sekunder. Se nøye etter. Hvor sitter kanelen?\n3. Vask så med **såpe** etter de seks stegene.\n4. Skriv opp: Hvilke tre steder ble rene sist?\n\nMange finner kanel mellom fingrene, rundt neglene og på tommelen. Det er der du må gni lengst.", navn: "Kanelprøven" },
  "### Rått kjøtt for seg\nRått kjøtt, og særlig kylling, kan ha bakterier vi blir syke av. Når kjøttet blir stekt, dør de. Men salaten skal ikke stekes. Hvis kjøttsaft kommer på salaten, spiser du bakteriene levende.",
  { eks: "Omar skal lage kylling og salat. Han har bare én fjøl og én kniv. I hvilken rekkefølge gjør han det?", los: ["**Hva skal ikke stekes?** Salaten. Den må ikke komme nær rått kjøtt.", "**Først:** Han skyller salaten, kutter den og setter bollen langt unna.", "**Så:** Han kutter kyllingen på den samme fjøla.", "**Til slutt:** Han vasker fjøl, kniv, benk og hender med såpe og varmt vann.", "Salat først, kjøtt sist. Da kan ingenting fra kjøttet havne i salaten."] },
  { f: F.bilde("korshygiene", { navn: true, anim: false }), t: "Øverst flytter bakteriene seg med kniven og fjøla. Nederst er alt holdt for seg." },
  { feil: "Rå kylling må skylles i vasken før den stekes.", rett: "Nei. Vannet spruter bakteriene ut over benken, kranen og deg. Det er varmen som gjør kyllingen trygg. Frukt og grønnsaker skal du derimot skylle." },
  "### Kluten\nEn klut er våt, lun og full av matrester. Bedre blir det ikke for en bakterie. Bytt klut ofte, gjerne hver dag, og vask den på **60 grader** eller mer. Kluten til gulvet skal aldri brukes på benken.",
  { f: klar4(), t: "Slik ser en klar kokk ut." },
  { tenk: "Una har et lite sår på fingeren. Hva gjør hun før hun lager mat til andre, og hvorfor?", svar: "Hun vasker hendene og setter på et rent plaster. Det kan være bakterier i såret, og de skal ikke komme i maten. En hanske utenpå plasteret er enda bedre." }
], oppg: [
  O(1, "Hva skal du skylle i vann før du bruker det? Skriv ja eller nei. a) En gulrot. b) Rå kylling. c) Druer. d) Salat.", "a) Ja. b) Nei. c) Ja. d) Ja."),
  O(2, "Sett i riktig rekkefølge når du bare har én fjøl: vaske fjøla og hendene – kutte kjøttet – skylle salaten – kutte salaten.", "Skylle salaten, kutte salaten, kutte kjøttet, vaske fjøla og hendene."),
  O(3, "Mira vasker hendene i ti sekunder med bare vann og sier: «Nå er de rene.» Skriv to grunner til at hun tar feil.", "Hun vasket for kort, for det skal ta 40 til 60 sekunder. Hun brukte ikke såpe, og da sitter fettet og bakteriene igjen.", { linjer: 2 }),
  O(4, "Finn fem feil: «Jonas kom rett inn fra kaninburet. Håret hang ned i øynene. Han kuttet kyllingen, tørket kniven på buksa og kuttet agurken med den. Kluten hadde de brukt hele uka.»", "Han vasket ikke hendene etter kaninen. Håret var ikke samlet. Kniven ble ikke vasket mellom kylling og agurk. Han tørket den på buksa, som ikke er ren. Kluten var brukt for lenge. (Han burde også kuttet agurken først.)", { linjer: 4 }),
  O(5, "I matvogna finnes det ikke vann i springen, bare en dunk med kran. Åtte barn skal bytte på å lage mat. Hvordan kan alle holde hendene rene? Lag en plan.", "For eksempel: Dunken får fast plass ved døra, med såpe, papir og ei bøtte under krana. Alle vasker seg i 40 til 60 sekunder når de kommer, og på nytt når de har tatt i penger, søppel eller rått kjøtt. Én tar imot penger, og de andre lager mat. Noen har ansvar for å fylle dunken med rent vann.", { linjer: 4 })
] },
{ navn: "Kaldt og varmt", ferd: ["mh4-temperatur"], km: "KM13616", antall: [1, 1, 1, 0, 0], inn: [
  { les: "Boka i snora", tekst: "I vogna står det to kjøleskap. På det ene står det MELK OG SMØR. På det andre står det FISK. Mellom dem henger ei loggbok i ei snor. Tordis skrev opp temperaturen hver eneste morgen.\n\n«Hvorfor gadd hun det?» spør Leo.\n\n«Se på melka,» sier læreren, Tiril, og holder opp en kartong. «Er den fire grader eller ti?»\n\nLeo ser. Han ser på baksiden også.\n\n«Akkurat,» sier Tiril. «Det kan du ikke se. Derfor målte hun.»" },
  { f: logg(), t: "Fire dager i loggboka til Tordis." },
  "**Kaldt skal være kaldt, og varmt skal være varmt.** Bakterier trives best når det er lunkent. Da deler hver bakterie seg i to, så i fire, så i åtte. I mat som er god og lun, kan det gå bare 20 minutter mellom hver gang.",
  { f: doble(), t: "Slik kan det gå på to timer i lunken mat. Etter fire timer kan den ene være blitt til over 4000." },
  { regel: "- **4 grader** eller kaldere i kjøleskapet. Der går det sakte.\n- **60 grader** eller mer når maten skal holdes varm.\n- **75 grader** helt inne i kylling, kjøttdeig og rester som varmes opp. Da dør bakteriene.", navn: "Tre tall å huske" },
  { f: F.bilde("temperaturer", { navn: true, anim: false }), t: "Temperaturer på kjøkkenet. I det røde området mellom 8 og 60 grader vokser bakteriene fort. Det kalles faresonen." },
  "### Alt har sin hylle\nMelka står på sin hylle, og restene står på en annen. Det rå kjøttet står langt nede, under alt som er klart til å spises. Hvorfor? Hvis kjøttet lekker, drypper det **nedover**. Sto det øverst, ville kjøttsafta havnet på osten og restene. Grønnsakene ligger i en egen skuff, og der er de trygge.",
  { f: F.bilde("kjoleskapet", { navn: true, anim: false }), t: "Fast plass til alt. Da finner du maten fort, og døra står åpen kortere." },
  "I **fryseren** er det 18 minusgrader. Der sover bakteriene, men de dør ikke. Når maten tiner, våkner de. Derfor tiner vi kjøtt og fisk i kjøleskapet, helst over natta. På benken blir kjøttet lunkent utenpå lenge før det er tint inni.",
  "### Varmt helt inn\nEt kjøttstykke kan være brunt og fint utenpå og rått i midten. Øynene holder ikke. Du må måle. Stikk termometeret inn der maten er **tykkest**, for der blir den varm sist.\n\nI kjøttdeig er bakteriene blandet helt inn. Derfor må burgere og kjøttkaker stekes helt gjennom. På en hel biff sitter de bare utenpå, så den kan være rosa inni.",
  { rad: [{ f: F.steketermometer({ grader: 58, ting: "kylling", alt: "Termometeret viser 58 grader" }), t: "58 °C. Ikke ferdig. Vent litt til." }, { f: F.steketermometer({ grader: 75, ting: "kylling", alt: "Termometeret viser 75 grader" }), t: "75 °C. Nå er den trygg." }] },
  "### Når middagen er over\nFerdig mat skal ikke stå på bordet lenger enn **to timer**. Del resten i små bokser. Da blir den fort kald. La den dampe av seg litt, sett den i kjøleskapet, og spis den innen to til fire dager.",
  { eks: "Suppa var ferdig og satt på bordet klokka 16.30. Når må resten være i kjøleskapet?", los: ["Regelen er høyst to timer.", "16.30 pluss to timer er 18.30.", "Resten må i kjøleskapet **senest klokka 18.30**. Jo før, jo bedre."] },
  { f: F.oppskrift({ tittel: "Kyllingstrimler og salat", porsjoner: 4, tid: "35 min", ovn: "220 °C", voksen: "ved kniv og ovn", bilde: bilde("kylling"), ting: ["Salaten", [1, "", "liten salat"], [0.5, "", "agurk"], [2, "", "tomater"], "Kyllingen", [500, "g", "kyllingfilet"], [2, "ss", "rapsolje"], [1, "ts", "paprikapulver"], [0.5, "ts", "salt"]], utstyr: ["kniv og fjøl", "bolle", "langpanne", "bakepapir", "steketermometer"], steg: ["Sett ovnen på 220 °C. Vask hendene.", "Skyll grønnsakene, kutt dem og legg dem i bollen. Sett bollen langt unna.", "Legg bakepapir i langpanna. Ha på olje, paprika og salt.", "Kutt kyllingen i strimler, like tykke som en finger. Vend dem i olja, og spre dem.", "Vask hender, kniv, fjøl og benk med såpe.", "Stek midt i ovnen i 12–15 minutter.", "Stikk termometeret inn i den tykkeste biten. Er det under 75 °C, steker dere i tre minutter til og måler på nytt."], tips: "Spiser dere ikke kjøtt? Bruk fast tofu. Den trenger dere ikke måle." }) },
  { regel: "- **Du øver på:** salat og krydder først og kjøtt sist, og å måle temperaturen. Er alt målt opp på forhånd, tar du ikke i flaskene med kylling på hendene.\n- **Ferdig når:** termometeret viser 75 °C, og kjøttet er hvitt tvers igjennom.\n- **Din vri:** Bytt paprika med karri, eller rull alt inn i en lefse.\n- **Gikk det galt?** Tørr kylling har stått for lenge. Mål litt tidligere neste gang.", navn: "Kokkens notat" },
  { gjor: "Har dere det kaldt nok hjemme?\n\n1. Sett et glass vann midt i kjøleskapet om kvelden. Legg et termometer i vannet.\n2. Les av neste morgen, med en gang du åpner døra.\n3. Skriv tallet i ei loggbok, slik Tordis gjorde. Gjør det i tre dager.\n\nEr det varmere enn fire grader? Da kan dere skru kjøleskapet litt kaldere. Hvorfor måler vi i vann og ikke i lufta? Lufta blir varm hver gang noen åpner døra. Vannet forandrer seg sakte, akkurat som maten.", navn: "Loggbok hjemme" },
  { regel: "Bla tilbake til loggboka. Lappen er fra **14. juni**. Hva skjedde med det ene kjøleskapet den dagen?", navn: "Spor 1" },
  { tenk: "Hvilken kunde på tavla kan dere stryke? Forklar hvorfor.", svar: "Ankeret, som alltid spiste fiskekaker i brød. Fiskeskapet var 14 grader den 14. juni, og Tordis kastet all fisken. Da kunne hun ikke selge fiskekaker." }
], oppg: [
  O(1, "Skriv riktig tall. a) Kjøleskapet skal holde ___ grader eller kaldere. b) Kylling skal bli ___ grader inni. c) Ferdig mat skal ikke stå på bordet i mer enn ___ timer.", "a) 4. b) 75. c) 2."),
  O(2, "Hvor i kjøleskapet skal det stå? a) Rå kjøttdeig. b) Gulrøtter. c) Resten av suppa fra i går.", "a) Nederst på hyllene, under maten som er klar til å spises. b) I grønnsaksskuffen. c) På en hylle over det rå kjøttet, gjerne øverst."),
  O(3, "En bakterie i lun mat deler seg hvert 20. minutt. Klokka 12.00 er det 3 bakterier. Hvor mange er det klokka 13.00? Vis hvordan du tenker.", "24. Klokka 12.20 er det 6, klokka 12.40 er det 12, og klokka 13.00 er det 24.", { linjer: 2 }),
  O(4, "Pappaen til Leo tar en frossen kylling ut av fryseren og legger den på benken om morgenen. «Den er tint til middag,» sier han. Hva vil du si til ham, og hva er en bedre måte?", "Kyllingen blir lunken utenpå lenge før den er tint inni, og da vokser bakteriene fort. Det er bedre å legge den i kjøleskapet dagen før. Der er den kald hele tida.", { linjer: 3 }),
  O(5, "På markedet skal 4B selge varm suppe i fire timer. Hvordan kan de holde den trygg hele tida? Lag en plan med temperatur, og si hva de skal måle, og når.", "For eksempel: Suppa må holde minst 60 grader hele tida, så den må stå på varm plate med lokk. De kan måle med termometer hver halve time og skrive tallene i loggboka. Synker den under 60, må den varmes til 75 igjen. Rester etter markedet må kjøles ned fort i små bokser.", { linjer: 5 })
] }
],
sam: ["Vask hendene med såpe i 40 til 60 sekunder, før du lager mat og etter at du har tatt i rått kjøtt.", "Kutt salaten først og kjøttet sist. Vask fjøl, kniv og hender etterpå.", "Kjøleskapet skal være 4 grader eller kaldere. Rått kjøtt står under ferdig mat.", "Kylling, kjøttdeig og oppvarmede rester skal bli 75 grader i midten.", "Ferdig mat skal stå på bordet i høyst to timer."] }
]; });
BOKER["mathelse-4"].v = v;
}
