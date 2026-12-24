/* Engelsk 10: «In Other Words». Live (15) skal tolke på et lite møte på øya Ternvær i Nord-Troms, mandag 9. til lørdag 14. august 2027. Møtet skal bli enig om teksten på en ny minneplate under en gammel stein. Plata har plass til 25 ord.
   Dette er ikke en gåte og ikke en klokke, men en forhandling om ord. Hvert kapittel åpner med det siste utkastet og hvor mange av de 25 ordene det bruker.
   LØSNINGEN (ikke røp den i titler, ordliste, figurer eller på baksiden):
   a) FEILTOLKNINGEN (avsløres sist i kapittel 5). Berit (14 i 1916) skrev «De vilde ikke indenfor muren.» Live tolket det mandag som «They did not want them inside the wall» (bygda sa nei). Riktig: «They did not want to lie inside the wall» (de overlevende sjøfolkene ønsket det selv).
      Hint: I heftet er «we» alltid bygda og «they» alltid sjøfolkene · «We dug where they showed us» · Live kunne ikke lese linja over og sa det ikke · hun svarer «Of course» når Hodan spør om hun er sikker · gravene ligger «skjevt».
      Gravene er dreid ca. 24 grader fra øst-vest (qibla fra 70° N 20° Ø er ca. 156°), fordi de døde ligger på høyre side med ansiktet mot Mekka. Presten hadde tilbudt dem plass innenfor.
   b) «AH, HARDY» (kapittel 6): Det Idris' familie har sagt til barn som faller, i fire generasjoner, og tror betyr «be tough». Det er nordnorsk «Æ har dæ» («I've got you»), som Berit sa til Ali Hassan. Anton (Berits sønn) kjenner det igjen. Han er ikke til stede når Idris sier det mandag.
   c) NAVNENE (kapittel 6): Den siste sida i heftet, som Live kalte «a list of sounds», er navnene på de elleve, skrevet etter gehør og uten mellomrom. Mannskapslista har dem med kontoristens stavemåte. Platen: «The others were» + elleve navn på to ord = 3 + 22 = 25.
   Ulykken (oppdiktet): S.S. Good Intent av Cardiff, dampskip med kull til Arkhangelsk, gikk på grunn i snøstorm natt til tirsdag 14. november 1916. 27 om bord, 14 reddet, 13 døde: kaptein Henry Rowe, styrmann Walter Daniels og 11 fyrbøtere og lempere. Gravlagt fredag 17. november. Presten Edvard Lund skrev til rederiet 20. november 1916, 8. januar og 5. mars 1917. Svaret kom 12. april 1917. Steinen kom i 1921.
   De elleve: Ahmed Yusuf, Ali Farah, Said Nasser, Abdi Jama, Mohamed Saleh, Nur Osman, Omar Ismail, Salim Juma, Musa Hersi, Hassan Elmi, Qasim Ali. Overlevende: Ali Hassan (23, født 1893).
   Folkene (alle er funnet på): Live Nygård (15, Lillestrøm, sommer hos onkelen), Hodan Warsame (51, tolk), Idris Hassan (16, Butetown i Cardiff, tippoldebarn av Ali Hassan), Sahra Jama (17, Berbera, Jama er farens fornavn), Saleh Nasser (71, South Shields, bestefarens bror var Said Nasser),
     Philippa Grant (44, London, MPG Logistics, tidligere Marlow & Penn), Anton Berntsen (84, født 1943, sønn av Berit, 1902–1991), Geir Moen (57, kultursjef), Ørjan (Lives onkel, graverer gravsteiner og pokaler).
   Utkastene: 1 mandag (19 ord, Geir) · 2 tirsdag (18, Idris) · 3 onsdag (21, Philippa) · 4 torsdag (15, Sahra) · 5 fredag (0) · 6 lørdag (25). Epilog juni 2028: Lives muntlige eksamen.
   Tekstene er på engelsk. ut() setter {en:…} rundt engelske linjer av seg selv; i norske linjer markeres engelsk med <…>. */
{
const V = {};
const verktoy = () => {
  if (V.klar) return V;
  /* ---------- Farger og former ---------- */
  const FAG = "#b0245f", NATT = "#1d2f3f", GRAA = "#5a6872", LYSGRAA = "#d8dfe3", KREM = "#faf6ec", GULL = "#dfa22e", GRAN = "#2f5d4a", MOSE = "#7b9360", HIMMEL = "#b5d3de", HAV = "#4f8296", BLAA = "#2b6285", RUST = "#ad4b2c", LILLA = "#6a5a94", HVIT = "#ffffff", BLEKK = "#1c2a33", TRE = "#c9a273", BUNN = "#f3f6f7";
  const p = (d, f, x = "") => `<path d="${d}" fill="${f}" ${x}/>`, s = (d, f, w = 4, x = "") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const c = (x, y, R, f, u = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(R)}" fill="${f}" ${u}/>`, el = (x, y, a, b, f, u = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}" ${u}/>`;
  const r = (x, y, b, h, f, rx = 0, u = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${rx}" fill="${f}" ${u}/>`;
  const g = (x, y, k, inni, { snu = 0, speil = false } = {}) => `<g transform="translate(${rd(x)} ${rd(y)})${snu ? ` rotate(${snu})` : ""} scale(${speil ? -k : k} ${k})">${inni}</g>`;
  const FONT = `font-family="'Schibsted Bok',system-ui,sans-serif"`, SERIF = `font-family="'Kildeserif',Georgia,serif"`;
  const tx = (x, y, t, { s = 24, f = BLEKK, a = "middle", v = 700, font = FONT, u = "" } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${rd(s)}" font-weight="${v}" text-anchor="${a}" fill="${f}" ${font} style="white-space:pre" ${u}>${escT(t)}</text>`;
  const linjer = (x, y, l, o = {}) => l.map((t, i) => tx(x, y + i * (o.mellom || (o.s || 24) * 1.3), t, o)).join("");
  let nr = 0; const klipp = (form, inni) => { const id = "e10k" + (++nr); return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
  const fig = (b, h, inni, alt = "", maks, rx = 6) => F.svg(b, h, klipp(`<rect width="${b}" height="${h}" rx="${rx}"/>`, inni), { alt, maks: maks || b });
  const bland = (f, k, m = 0) => "#" + [1, 3, 5].map(i => { const q = parseInt(f.slice(i, i + 2), 16); return Math.round(q + (m - q) * k).toString(16).padStart(2, "0"); }).join("");
  const mork = (f, k = .2) => bland(f, k, 0), lys = (f, k = .82) => bland(f, k, 255);
  const pil = (x1, y1, x2, y2, f = BLEKK, w = 4, u = "") => { const a = Math.atan2(y2 - y1, x2 - x1), q = (v, l) => `${rd(x2 + l * Math.cos(a + v))} ${rd(y2 + l * Math.sin(a + v))}`; return s(`M${rd(x1)} ${rd(y1)}L${rd(x2)} ${rd(y2)}`, f, w, u) + s(`M${q(2.6, 15)}L${rd(x2)} ${rd(y2)}L${q(-2.6, 15)}`, f, w); };
  const tilf = fro => { let q = fro; return () => { q = (q * 9301 + 49297) % 233280; return q / 233280; }; };
  const bredde = (t, st) => [...t].reduce((n, ch) => n + (/[mwMW]/.test(ch) ? .88 : /[ilj.,'’!|I ]/.test(ch) ? .31 : /[frt?]/.test(ch) ? .44 : /[A-ZÆØÅ]/.test(ch) ? .73 : .57), 0) * st;
  // Deler en tekst i linjer som får plass på b
  const brekk = (t, b, st) => { const u = []; let l = ""; for (const w of t.split(" ")) { const n = l ? l + " " + w : w; if (bredde(n, st) > b && l) { u.push(l); l = w; } else l = n; } if (l) u.push(l); return u; };

  /* ---------- Stedet ---------- */
  const fjellrad = (l, y, f, sno) => p(`M${l[0][0]} ${y}L${l.map(q => q.join(" ")).join("L")}L${l[l.length - 1][0]} ${y}Z`, f) + (sno ? l.slice(1, -1).filter((q, i) => l[i][1] > q[1] && l[i + 2][1] > q[1]).map(([x, yy]) => p(`M${x} ${yy}L${x - 22} ${yy + 32}L${x - 9} ${yy + 24}L${x + 3} ${yy + 36}L${x + 12} ${yy + 24}L${x + 25} ${yy + 33}Z`, sno)).join("") : "");
  const bolger = (x1, x2, y, f, n = 6, fro = 3) => { const t = tilf(fro); return [...Array(n)].map(() => { const x = x1 + t() * (x2 - x1 - 60), yy = y + t() * 44; return s(`M${rd(x)} ${rd(yy)}q9 -6 18 0t18 0t18 0`, f, 2.4); }).join(""); };
  // Hvit trekirke med tårn, 110 bred, står på y = 0
  const kirke = (x, y, k, m = false) => g(x, y, k, r(0, -46, 86, 46, m ? "#c9d0d4" : "#f7f5ee") + p("M-6 -44L43 -80L92 -44Z", "#4b565c") + r(82, -74, 30, 74, m ? "#d5dbde" : "#ffffff") + p("M78 -72L97 -128L116 -72Z", "#4b565c") + s("M97 -128V-142M91 -136H103", "#4b565c", 3) + [12, 34, 56].map(q => r(q, -34, 9, 20, "#7d94a0", 4)).join("") + r(91, -26, 12, 26, "#7a4b3a", 1) + r(92, -58, 10, 12, "#7d94a0", 5));
  const hus = (x, y, b, h, f, tak = "#4b565c", vin = 2) => r(x, y - h, b, h, f) + p(`M${x - 5} ${y - h + 2}L${x + b / 2} ${y - h - b * .42}L${x + b + 5} ${y - h + 2}Z`, tak) + [...Array(vin)].map((_, i) => r(x + b * (i + .5) / vin - 5, y - h * .66, 10, 12, "#f4e3b0", 1)).join("");
  // Forsamlingshuset: langt, hvitt, med rekke av vinduer og dør
  const hall = (x, y, k, l = false) => g(x, y, k, r(0, -62, 210, 62, "#f1e4c4") + p("M-8 -60L18 -98H192L218 -60Z", "#7e3a2a") + [18, 52, 124, 158].map(q => r(q, -46, 20, 26, l ? "#ffd978" : "#8fb0bd", 1) + s(`M${q + 10} -46V-20M${q} -33H${q + 20}`, "#ffffff", 2)).join("") + r(88, -44, 24, 44, "#7e3a2a", 1) + p("M78 -44L100 -64L122 -44Z", "#7e3a2a") + s("M190 -98V-150", "#8a979e", 3));
  const mur = (x1, x2, y, h = 22, fro = 7) => { const t = tilf(fro); let u = r(x1, y - h, x2 - x1, h, "#8f9490"); for (let rad = 0; rad < 2; rad++) for (let x = x1 - rad * 11; x < x2; ) { const b = 18 + t() * 18; u += r(Math.max(x1, x + 1), y - h + rad * h / 2 + 1, Math.min(b - 2, x2 - Math.max(x1, x + 1)), h / 2 - 2, ["#a7aca7", "#989d98", "#b3b7b1", "#8a8f8b"][Math.floor(t() * 4)], 4); x += b; } return u; };
  const kors = (x, y, k = 1, f = "#e9e6dc") => g(x, y, k, r(-2.5, -26, 5, 26, f) + r(-9, -20, 18, 5, f)), gravst = (x, y, k = 1, f = "#9aa19f") => g(x, y, k, p("M-10 0V-20Q-10 -30 0 -30Q10 -30 10 -20V0Z", f) + s("M-5 -19H5M-5 -13H5", "#6f7674", 2));
  // Dampskip fra 1916 på 230 x 100, vannlinja på y = 0
  const damper = (x, y, k, { royk = true, speil = false } = {}) => g(x, y, k, (royk ? p("M112 -92Q100 -120 60 -122Q20 -126 -30 -110Q10 -140 64 -138Q112 -136 126 -92Z", "#6f7780", `opacity=".55"`) : "") + r(110, -92, 18, 44, "#24303a") + r(110, -82, 18, 8, "#b5512c") + r(84, -62, 62, 26, "#e9e2d0") + [90, 104, 126, 138].map(q => c(q, -50, 3.4, "#33454f")).join("") + s("M44 -36V-98M190 -36V-94M44 -92L18 -42M44 -92L78 -42M190 -88L160 -42M190 -88L214 -42", "#4a4238", 2.6) + p("M-6 -44H236Q232 -10 214 6H18Q2 -14 -6 -44Z", "#2a323a") + p("M2 -8H227L214 6H18Q8 -2 2 -8Z", "#8c3c2a") + s("M-4 -38H234", "#e9e2d0", 2.4), { speil });
  const ferge = (x, y, k) => g(x, y, k, r(30, -40, 120, 26, HVIT, 3) + r(96, -58, 40, 20, HVIT, 3) + [38, 54, 70, 86].map(q => r(q, -34, 10, 10, "#33566b", 1)).join("") + r(102, -52, 28, 8, "#33566b", 1) + r(48, -52, 12, 14, "#b0245f") + p("M0 -18H176L160 6H14Z", "#23465a") + r(4, -14, 168, 4, "#e2a52b"));
  const maake = (x, y, k = 1, f = "#5a6872") => s(`M${x - 12 * k} ${y - 5 * k}Q${x - 5 * k} ${y - 9 * k} ${x} ${y}Q${x + 5 * k} ${y - 9 * k} ${x + 12 * k} ${y - 5 * k}`, f, 2.4);
  // En person sett bakfra eller forfra uten ansikt: hode, hår eller skaut, overkropp
  const folk = (x, y, k, { hud = "#e3b999", haar = "#5a3f2c", kl = BLAA, skaut = "", hs = false } = {}) => g(x, y, k, p("M-27 40Q-27 4 0 4Q27 4 27 40Z", kl) + r(-6, -8, 12, 16, mork(hud, .1)) + (skaut ? p("M-17 -20Q-17 -40 0 -40Q17 -40 17 -20Q18 0 24 12Q0 22 -24 12Q-18 0 -17 -20Z", skaut) + el(0, -19, 10, 12, hud) : c(0, -20, 14, hud) + p("M-15 -20Q-16 -37 0 -37Q16 -37 15 -20Q11 -29 0 -29Q-11 -29 -15 -20Z", haar)) + (hs ? s("M-15 -20Q-15 -41 0 -41Q15 -41 15 -20", "#26333b", 3.6) + r(-19, -24, 7, 13, "#26333b", 3) + r(12, -24, 7, 13, "#26333b", 3) + s("M-15 -12Q-12 -5 -4 -7", "#26333b", 2.4) : ""));

  /* ---------- Sceneriet som åpner hvert kapittel, 900 x 330 ---------- */
  const SCENE = {
    1: () => r(0, 0, 900, 330, "#cfe2e6") + c(150, 76, 30, "#fdf3cf") + fjellrad([[-20, 210], [70, 96], [150, 150], [260, 60], [360, 160], [470, 110], [580, 190], [700, 120], [800, 176], [920, 110]], 216, "#8ba7b3", "#ffffff") + fjellrad([[-20, 216], [100, 170], [240, 200], [420, 168], [600, 206], [760, 172], [920, 206]], 220, "#64838c") + r(0, 212, 900, 118, HAV) + bolger(30, 470, 232, "#86aebc", 9, 5) + p("M470 330Q500 236 640 226Q760 214 900 220V330Z", MOSE) + p("M470 330Q500 262 610 250L620 330Z", "#a19a86") + hall(590, 250, 1.05, true) + kirke(812, 232, .56) + hus(506, 262, 46, 34, "#a5472d") + hus(548, 256, 40, 30, "#d9b15c") + r(300, 268, 230, 9, "#8a7458") + [310, 360, 410, 460].map(x => r(x, 274, 7, 44, "#6f5c45")).join("") + ferge(122, 292, 1.05) + maake(400, 90, 1.2) + maake(440, 122) + maake(352, 134, .9),
    2: () => r(0, 0, 900, 330, "#e9dcc0") + [...Array(30)].map((_, i) => r(i * 30, 0, 2, 250, "#dccda9")).join("") + r(0, 250, 900, 80, "#a9804f") + [...Array(12)].map((_, i) => s(`M${450 + (i - 5.5) * 50} 250L${450 + (i - 5.5) * 118} 330`, "#8f6a3f", 2.4)).join("") + [60, 700].map(x => r(x, 44, 130, 120, "#a9cfe0") + p(`M${x} 164V126L${x + 40} 92L${x + 76} 124L${x + 104} 104L${x + 130} 122V164Z`, "#7d9ba6") + s(`M${x + 65} 44V164M${x} 104H${x + 130}`, HVIT, 5) + r(x - 6, 38, 142, 132, "none", 2, `stroke="#ffffff" stroke-width="8"`)).join("") + s("M240 62Q450 84 660 62", "#6f5c45", 2.6) + [0, 1, 2, 3].map(i => g(286 + i * 96, 70, 1, r(-3, -10, 6, 18, "#b98a55") + r(46, -8, 6, 18, "#b98a55") + r(-10, 2, 70, 92, i ? "#fffdf6" : "#f3e3ea", 2) + [18, 32, 46, 60].map((q, j) => s(`M0 ${q}H${[50, 42, 48, 26][(i + j) % 4]}`, "#9aa5ab", 3)).join("") + (i === 1 ? s("M-2 32H48M4 44L40 62", FAG, 4) : ""), { snu: [-2, 1.4, -1, 2][i] })).join("") + r(170, 236, 560, 16, "#7a5636", 3) + [[210, "#e3b999", "#c9c4ba", "#4b5a63"], [300, "#8a5a3c", "#201a17", "#2f5d4a"], [390, "#7a4d33", "", "#6a5a94", "#e0b04c"], [480, "#a5714d", "#d9d5cc", "#8c3c2a"], [570, "#edc9ad", "#a8743f", "#2b3f52"], [660, "#e7bf9f", "#8f8a80", "#7c6a3a"]].map(([x, hud, haar, kl, skaut]) => folk(x, 210, 1.05, { hud, haar, kl, skaut })).join("") + r(170, 236, 560, 16, "#7a5636", 3) + r(190, 252, 12, 60, "#61432a") + r(698, 252, 12, 60, "#61432a") + [250, 350, 450, 545, 630].map(x => r(x, 222, 34, 14, HVIT, 1) + s(`M${x + 6} 229H${x + 24}`, "#9aa5ab", 2)).join(""),
    3: () => r(0, 0, 900, 330, "#d9ccb0") + [...Array(30)].map((_, i) => r(i * 30, 0, 2, 280, "#cdbd99")).join("") + r(0, 280, 900, 50, "#a9804f") + r(230, 40, 440, 250, TRE, 3) + r(230, 40, 440, 250, "none", 3, `stroke="#8a6238" stroke-width="7"`) + s("M250 240H650M250 262H650M300 210V286M600 210V286", "#b38a59", 3) + r(262, 72, 376, 132, "#22323c", 3) + r(262, 176, 376, 28, "#3a4d58") + folk(366, 168, 1.35, { hud: "#7a4d33", kl: "#33454f", skaut: "#2f5d4a", hs: true }) + folk(536, 168, 1.35, { hud: "#edc9ad", haar: "#c8a15c", kl: FAG, hs: true }) + r(262, 188, 376, 16, "#8a6238") + [330, 574].map(x => s(`M${x} 188Q${x} 164 ${x + 14} 158`, "#10181d", 4) + c(x + 16, 156, 6, "#10181d")).join("") + c(450, 180, 6, "#e0483a") + g(450, 24, 1, r(-96, -4, 192, 34, HVIT, 3, `stroke="#8a6238" stroke-width="3"`) + tx(0, 21, "INTERPRETERS", { s: 22, v: 800 })) + [90, 160, 740, 812].map((x, i) => r(x - 26, 226, 52, 10, "#7a5636", 2) + r(x - 24, 236, 6, 60, "#61432a") + r(x + 18, 236, 6, 60, "#61432a") + r(x - 26, 176, 52, 40, "#8c6a45", 4) + (i % 3 === 0 ? s(`M${x - 11} 222Q${x - 11} 204 ${x} 204Q${x + 11} 204 ${x + 11} 222`, "#26333b", 4) + r(x - 15, 216, 8, 11, "#26333b", 2) + r(x + 7, 216, 8, 11, "#26333b", 2) : "")).join(""),
    4: () => r(0, 0, 900, 330, "#dbe4e3") + el(200, 60, 170, 20, "#eef2f0") + el(690, 44, 190, 16, "#eef2f0") + fjellrad([[-20, 170], [90, 96], [190, 142], [330, 70], [450, 150], [600, 90], [740, 156], [920, 80]], 176, "#9db3b9") + r(0, 170, 900, 40, "#7fa3ae") + p("M0 206Q300 178 900 196V330H0Z", "#8fa56f") + kirke(150, 226, 1.15) + [[330, 236], [370, 230], [412, 240], [456, 234], [80, 250], [116, 262]].map(([x, y], i) => i % 2 ? gravst(x, y, .9) : kors(x, y, 1)).join("") + mur(-10, 560, 284, 26, 9) + p("M0 284H562Q700 270 900 270V330H0Z", "#7f9761") + g(660, 288, 1.25, p("M-22 0V-44Q-22 -62 0 -62Q22 -62 22 -44V0Z", "#a4aaa7") + s("M-13 -42H13M-13 -33H13M-13 -24H13M-13 -15H5", "#6d7472", 2.6)) + [...Array(26)].map((_, i) => { const t = tilf(i * 37 + 5); t(); const x = 580 + t() * 320, y = 292 + t() * 34; return s(`M${rd(x)} ${rd(y)}q-2 -8 -5 -12M${rd(x)} ${rd(y)}q1 -9 4 -14`, "#5f7a48", 2.2); }).join("") + [[610, 306], [742, 298], [820, 312], [700, 320], [866, 296]].map(([x, y]) => c(x, y, 3.6, HVIT) + c(x, y, 1.5, GULL)).join("") + maake(560, 70, 1.2) + maake(600, 98),
    5: () => r(0, 0, 900, 330, "#3c2f28") + p("M250 0H640L760 330H130Z", "#f7dfa0", `opacity=".17"`) + r(0, 230, 900, 100, "#7a5636") + r(0, 230, 900, 8, "#936a45") + g(446, 60, 1, s("M0 -60V-8", "#1c1512", 5) + p("M-56 30Q-50 -10 0 -10Q50 -10 56 30Z", GRAN) + el(0, 30, 56, 8, "#fff0c4")) + g(330, 262, 1, p("M-150 0L-128 -74Q-60 -92 0 -72Q60 -92 128 -74L150 0Q70 -20 0 0Q-70 -20 -150 0Z", "#f4ead0") + s("M0 -72V0", "#c9b88e", 3) + [0, 1, 2, 3].map(i => s(`M${-118 - i * 4} ${-62 + i * 14}Q-64 ${-76 + i * 14} -16 ${-62 + i * 14}`, "#8b7a5b", 2.4)).join("") + [0, 1, 2].map(i => s(`M16 ${-62 + i * 14}Q64 ${-76 + i * 14} ${118 + i * 4} ${-62 + i * 14}`, "#8b7a5b", 2.4)).join("")) + g(600, 246, 1, r(-46, -50, 98, 66, "#fffdf6", 1) + [0, 1, 2, 3].map(i => s(`M-36 ${-38 + i * 13}H${[40, 28, 36, 12][i]}`, "#9aa5ab", 3)).join(""), { snu: 6 }) + g(748, 262, 1, c(0, -26, 26, "none", `stroke="#d9b15c" stroke-width="7"`) + c(0, -26, 22, "#bcd3da", `opacity=".5"`) + s("M18 -8L44 20", "#7e3421", 9)) + g(136, 268, 1, r(-22, -44, 44, 44, HVIT, 4) + s("M22 -34Q40 -32 38 -18Q36 -8 22 -10", HVIT, 6) + el(0, -44, 22, 6, "#4a2f1f")),
    6: () => r(0, 0, 900, 330, "#d8cdb9") + el(660, 60, 220, 24, "#c6b9a2") + el(230, 88, 190, 18, "#c6b9a2") + fjellrad([[-20, 190], [140, 130], [320, 166], [520, 118], [700, 160], [920, 126]], 200, "#a89d8b") + [[30, 70, 96], [96, 54, 74], [146, 84, 112], [660, 60, 88], [716, 92, 118], [806, 70, 84]].map(([x, b, h], i) => r(x, 222 - h, b, h, ["#8c5a45", "#a37055", "#7a4b3a"][i % 3]) + [...Array(Math.floor(h / 26))].map((_, j) => [...Array(Math.floor(b / 20))].map((_, q) => r(x + 7 + q * 19, 230 - h + j * 25, 9, 14, "#e6d3a4", 1)).join("")).join("")).join("") + r(232, 60, 16, 166, "#5d5349") + r(300, 60, 16, 166, "#5d5349") + s("M240 84L308 128M308 84L240 128M240 142L308 188M308 142L240 188", "#5d5349", 5) + p("M224 78H330L372 112V124L324 96H224Z", "#4a4238") + r(0, 220, 900, 110, "#6f8a90") + bolger(10, 880, 250, "#98adb0", 12, 11) + damper(330, 268, 1.12) + damper(700, 246, .62, { speil: true }) + r(0, 300, 210, 30, "#8a7f70") + r(0, 296, 214, 8, "#6f665a") + [40, 100, 160].map(x => r(x, 284, 10, 14, "#3a3630", 2)).join("") + maake(520, 60, 1.2) + maake(566, 84) + maake(470, 96, .9),
    7: () => r(0, 0, 900, 330, "#eef0ea") + [36, 336, 636].map(x => r(x, 26, 228, 150, "#cbe3e6") + p(`M${x} 176V138Q${x + 60} 112 ${x + 120} 132T${x + 228} 122V176Z`, "#9db983") + s(`M${x + 176} 176V84`, "#f5f3ec", 7) + el(x + 176, 80, 34, 40, "#86a86b") + s(`M${x + 114} 26V176`, HVIT, 6) + r(x - 5, 21, 238, 160, "none", 2, `stroke="#ffffff" stroke-width="10"`)).join("") + r(0, 206, 900, 124, "#d6cab2") + [0, 1, 2, 3, 4].map(i => g(100 + i * 176, 270, 1, r(-62, -26, 124, 12, "#c39a68", 2) + r(-54, -14, 6, 62, "#6b757b") + r(48, -14, 6, 62, "#6b757b") + (i === 2 ? r(-24, -58, 50, 32, "#33454f", 2) + r(-20, -54, 42, 24, "#dbe9ee") + r(-30, -28, 62, 4, "#7c8a92", 1) + r(38, -46, 10, 20, "#b5d9e2", 2) : r(-22, -30, 34, 4, HVIT)) + s("M-20 48V8H22V48", "#8a979e", 5))).join("") + c(450, 200, 0, HVIT) + g(450, 196, .62, c(0, 0, 25, HVIT, `stroke="#33454f" stroke-width="5"`) + s("M0 0V-15M0 0H11", "#33454f", 4))
  };
  const ALT = { 1: "En ferge legger til ved en liten øy. Et gult forsamlingshus med lys i vinduene, en hvit kirke, røde naust og fjell.", 2: "Seks personer ved et langbord i en sal. Over bordet henger flere ark i klesklyper på en snor. Ett av arkene er rettet med rød strek.", 3: "En hjemmelaget tolkekabin av kryssfiner midt i salen. To tolker med hodetelefoner sitter bak et vindu.", 4: "En hvit kirke med gravsteiner innenfor en steinmur. Utenfor muren står en stein for seg selv i gresset.", 5: "Et bord i lampelys med en stor gammel brevbok, løse ark, et forstørrelsesglass og en kopp kaffe.", 6: "En kullhavn for over hundre år siden, med dampskip, kran og mursteinshus.", 7: "Et klasserom med pulter foran store vinduer. Det er sommer ute, og på én av pultene står en datamaskin." };
  const scene = n => fig(900, 330, SCENE[n](), ALT[n]);

  /* ---------- Utkastet på snora, med ett felt for hvert av de 25 ordene ---------- */
  const utkast = (n, dag, tekst, { av = "", ord } = {}) => {
    const st = 31, l = tekst ? brekk(tekst, 520, st) : [], antall = ord === undefined ? tekst.replace(/[.,]/g, " ").trim().split(/\s+/).filter(Boolean).length : ord, H = Math.max(300, 128 + l.length * 42 + (av ? 66 : 30));
    return fig(900, H, r(0, 0, 900, H, "#e9dcc0") + s("M0 26Q450 44 900 26", "#6f5c45", 3) + r(40, 40, 600, H - 62, "#fffdf6", 3) + r(96, 22, 13, 34, "#b98a55", 2) + r(570, 22, 13, 34, "#b98a55", 2) + tx(72, 92, `DRAFT ${n}`, { s: 27, a: "start", v: 800, f: FAG }) + tx(610, 92, dag, { s: 22, a: "end", v: 600, f: GRAA }) + (l.length ? linjer(72, 142, l, { s: st, a: "start", v: 400, font: SERIF, mellom: 42 }) : s(`M72 ${H / 2 + 30}H300`, LYSGRAA, 3)) + (av ? tx(72, H - 40, av, { s: 20, a: "start", v: 600, f: GRAA }) : "") + g(676, H / 2 - 112, 1, [...Array(25)].map((_, i) => r((i % 5) * 38, Math.floor(i / 5) * 34, 32, 28, i < antall ? FAG : "#fffdf6", 3, i < antall ? "" : `stroke="#b9a67c" stroke-width="2"`)).join("") + tx(92, 206, `${antall} of 25 words`, { s: 24, v: 750 })), `Utkast ${n}, ${dag}: ${tekst || "et tomt ark"}. ${antall} av 25 ord er brukt.`);
  };
  // Den gamle steinen
  const stein = ({ maks = 560 } = {}) => fig(640, 430, r(0, 0, 640, 430, "#dbe4e3") + r(0, 340, 640, 90, "#7f9761") + p("M120 400V120Q120 24 320 24Q520 24 520 120V400Z", "#a9afac") + p("M120 400V120Q120 24 320 24Q340 24 352 25Q150 40 150 130V400Z", "#bcc2bf") + linjer(322, 116, ["IN MEMORY OF", "CAPTAIN HENRY ROWE", "FIRST MATE WALTER DANIELS", "AND 11 OTHERS", "S.S. GOOD INTENT", "14 NOVEMBER 1916"], { s: 25, v: 600, font: SERIF, f: "#2f3836", mellom: 45 }) + [...Array(30)].map((_, i) => { const t = tilf(i * 53 + 9); t(); const x = 90 + t() * 470; return s(`M${rd(x)} ${rd(400 + t() * 14)}q-3 -16 -8 -24M${rd(x)} ${rd(402)}q2 -18 7 -28`, "#5f7a48", 3); }).join(""), "En gammel gravstein med teksten: In memory of Captain Henry Rowe, First Mate Walter Daniels and 11 others, S.S. Good Intent, 14 November 1916.", maks);
  // Navneskilt. l: [[navn, linje, farge], …]
  const skilt = (l, { kol = 4 } = {}) => { const B = 900 / kol, rad = Math.ceil(l.length / kol); return fig(900, rad * 168 + 16, r(0, 0, 900, rad * 168 + 16, BUNN) + l.map(([n, u, f, x], i) => g((i % kol) * B + 10, Math.floor(i / kol) * 168 + 14, 1, r(0, 0, B - 20, 150, HVIT, 8, `stroke="${f}" stroke-width="3"`) + r(0, 0, B - 20, 40, f, 8) + r(0, 26, B - 20, 14, f) + tx((B - 20) / 2, 29, "GOOD INTENT 2027", { s: 18, f: HVIT, v: 700 }) + tx((B - 20) / 2, 84, n, { s: Math.min(27, (B - 40) / bredde(n, 1)), v: 800 }) + linjer((B - 20) / 2, 112, [u, x || ""], { s: 18, v: 550, f: GRAA, mellom: 24 }))).join(""), "Navneskilt: " + l.map(q => q.slice(0, 2).join(", ") + (q[3] ? " " + q[3] : "")).join(". ")); };

  /* ---------- Figurer som brukes flere steder ---------- */
  // Bokser med piler mellom. l: [[overskrift, linje under, farge], …]
  const kjede = (l, { h = 150, piler = [], alt = "", st = 24 } = {}) => { const n = l.length, gap = 44, B = (860 - gap * (n - 1)) / n; return fig(900, h, r(0, 0, 900, h, BUNN) + l.map(([t, u, f], i) => { const x = 20 + i * (B + gap), a = brekk(t, B - 20, st), b = u ? brekk(u, B - 18, 20) : [], y0 = h / 2 - (a.length * st * 1.2 + b.length * 25) / 2 + st * .9; return r(x, 16, B, h - 32, f, 6) + linjer(x + B / 2, y0, a, { s: st, f: [HVIT, LYSGRAA, KREM, GULL].includes(f) ? BLEKK : HVIT, mellom: st * 1.2, v: 750 }) + linjer(x + B / 2, y0 + a.length * st * 1.2 - 2, b, { s: 20, v: 550, f: [HVIT, LYSGRAA, KREM, GULL].includes(f) ? BLEKK : HVIT, mellom: 25 }) + (i ? pil(x - gap + 7, h / 2, x - 9, h / 2, GRAA, 4) + (piler[i - 1] ? tx(x - gap / 2, h / 2 - 14, piler[i - 1], { s: 18 }) : "") : ""); }).join(""), alt || l.map(q => q[0] + (q[1] ? ` (${q[1]})` : "")).join(", deretter ")); };
  // Bokser i et rutenett uten piler. l: [[overskrift, tekst, farge], …]
  const felt = (l, { kol = 3, h = 128, st = 25, alt = "" } = {}) => { const B = (880 - 10 * (kol - 1)) / kol, rad = Math.ceil(l.length / kol); return fig(900, rad * (h + 10) + 10, r(0, 0, 900, rad * (h + 10) + 10, BUNN) + l.map(([t, u, f], i) => { const x = 10 + (i % kol) * (B + 10), y = 10 + Math.floor(i / kol) * (h + 10), b = brekk(u || "", B - 30, 21); return r(x, y, B, h, HVIT, 5, `stroke="${f}" stroke-width="2.4"`) + r(x, y, 9, h, f, 3) + tx(x + 24, y + 36, t, { s: Math.min(st, (B - 36) / bredde(t, 1)), a: "start", v: 800, f: mork(f, .1) }) + linjer(x + 24, y + 66, b, { s: 21, a: "start", v: 500, mellom: 26 }); }).join(""), alt || l.map(q => q[0] + ": " + (q[1] || "")).join(". ")); };
  // Vektskål eller to spalter med ord. a og b: [overskrift, [ord …], farge]
  const spalter = (l, { h, st = 24, alt = "", strek = false } = {}) => { const n = l.length, B = (880 - 14 * (n - 1)) / n, m = Math.max(...l.map(q => q[1].length)), H = h || 74 + m * 40; return fig(900, H + 16, r(0, 0, 900, H + 16, BUNN) + l.map(([t, o, f], i) => { const x = 10 + i * (B + 14); return r(x, 8, B, H, lys(f, .86), 5) + r(x, 8, B, 46, f, 5) + tx(x + B / 2, 39, t, { s: Math.min(24, (B - 16) / bredde(t, 1)), f: f === GULL ? BLEKK : HVIT }) + o.map((w, j) => tx(x + B / 2, 88 + j * 40, w, { s: Math.min(st, (B - 16) / bredde(w, 1)), v: 550 })).join("") ; }).join("") + (strek ? l.slice(1).map((q, i) => q[1].map((_, j) => { const x = 10 + (i + 1) * (B + 14) - 7; return s(`M${x - 34} ${80 + j * 40}H${x + 34}`, GRAA, 2.6, `stroke-dasharray="2 8"`); }).join("")).join("") : ""), alt || l.map(q => q[0] + ": " + q[1].join(", ")).join(". ")); };
  // Tidslinje. l: [[år, tekst, farge], …]: annenhver over og under
  const tidslinje = (l, { h = 300, alt = "" } = {}) => { const n = l.length, B = 860 / n, W = B * 1.72; return fig(900, h, r(0, 0, 900, h, BUNN) + r(20, h / 2 - 3, 860, 6, GRAA, 3) + l.map(([aar, t, f], i) => { const x = Math.min(900 - W / 2 - 8, Math.max(W / 2 + 8, 20 + (i + .5) * B)), px = 20 + (i + .5) * B, opp = i % 2 === 0, b = brekk(t, W - 18, 20); return c(px, h / 2, 10, f || FAG) + s(`M${px} ${h / 2 + (opp ? -12 : 12)}V${h / 2 + (opp ? -26 : 26)}`, f || FAG, 3) + (opp ? tx(x, h / 2 - 38 - b.length * 25, aar, { s: 25, v: 800, f: f || FAG }) + linjer(x, h / 2 - 34 - (b.length - 1) * 25, b, { s: 20, v: 550, mellom: 25 }) : tx(x, h / 2 + 50, aar, { s: 25, v: 800, f: f || FAG }) + linjer(x, h / 2 + 76, b, { s: 20, v: 550, mellom: 25 })); }).join(""), alt || l.map(q => q[0] + ": " + q[1]).join(". ")); };
  // Liggende søyler. l: [[navn, verdi, vist tall, farge], …]
  const soyler = (l, { v0 = 270, alt = "", fot = "" } = {}) => { const m = Math.max(...l.map(q => q[1])), H = l.length * 58 + 26 + (fot ? 30 : 0); return fig(900, H, r(0, 0, 900, H, BUNN) + l.map(([n, v, t, f], i) => tx(v0 - 14, 48 + i * 58, n, { s: 22, a: "end", v: 600 }) + r(v0, 20 + i * 58, Math.max(5, (900 - v0 - 190) * v / m), 40, f || BLAA, 3) + tx(v0 + Math.max(5, (900 - v0 - 190) * v / m) + 12, 48 + i * 58, t, { s: 22, a: "start", v: 750 })).join("") + (fot ? tx(20, H - 14, fot, { s: 18, a: "start", v: 500, f: GRAA }) : ""), alt || l.map(q => `${q[0]}: ${q[2]}`).join(". ")); };
  // Tonefall: ord med høyde fra 0 (dypt) til 1 (lyst), og en kurve gjennom dem. rader: [[ [ord, høyde, sterkt], … ], merknad]
  const melodi = (rader, { alt = "" } = {}) => fig(900, rader.length * 118 + 10, r(0, 0, 900, rader.length * 118 + 10, BUNN) + rader.map(([l, m], i) => { const st = 28, w = l.map(([t]) => bredde(t, st) + 26), tot = w.reduce((a, b) => a + b, 0), z = Math.min(1, 600 / tot); let x = 24; const Y = i * 118 + 6, pkt = l.map(([t, h, k], j) => { const q = [x + w[j] * z / 2, Y + 58 - h * 42, t, k]; x += w[j] * z; return q; }); return r(10, Y + 2, 880, 110, HVIT, 5) + s("M" + pkt.map((q, j) => j ? `Q${rd((pkt[j - 1][0] + q[0]) / 2)} ${rd(pkt[j - 1][1])} ${rd(q[0])} ${rd(q[1])}` : `${rd(q[0])} ${rd(q[1])}`).join(""), lys(FAG, .45), 5) + pkt.map(([a, b, , k]) => c(a, b, k ? 9 : 5, k ? FAG : GRAA)).join("") + pkt.map(([a, , t, k]) => tx(a, Y + 98, t, { s: st * z, v: k ? 800 : 500, f: k ? FAG : BLEKK })).join("") + linjer(880 - 14, Y + 56 - (brekk(m, 220, 20).length - 1) * 12, brekk(m, 220, 20), { s: 20, a: "end", v: 600, f: GRAA, mellom: 25 }); }).join(""), alt || rader.map(q => q[0].map(z => z[0]).join(" ") + ": " + q[1]).join(". "));
  // Berits hefte: gulnet ark med linjer og håndskrift i kursiv
  const HAAND = `font-family="'Kildeserif',Georgia,serif" font-style="italic"`;
  const hefte = (l, { h, st = 29, alt = "", topp = "" } = {}) => { const H = h || 74 + l.length * 48 + 26; return fig(900, H, r(0, 0, 900, H, "#6b5a4a") + r(24, 14, 852, H - 28, "#f1e4c3", 3) + [...Array(Math.floor((H - 70) / 48))].map((_, i) => s(`M50 ${82 + i * 48}H850`, "#d5c59d", 2)).join("") + s(`M112 14V${H - 14}`, "#d9a79a", 2) + (topp ? tx(850, 44, topp, { s: 18, a: "end", v: 600, f: "#8a7a58" }) : "") + l.map((t, i) => typeof t === "string" ? tx(132, 74 + i * 48, t, { s: Math.min(st, 710 / bredde(t, 1) * 1.08), a: "start", v: 400, f: "#2b3350", font: HAAND }) : t.flekk ? el(330, 62 + i * 48, 230, 21, "#b9a477", `opacity=".85"`) + el(480, 68 + i * 48, 170, 18, "#a8936a", `opacity=".6"`) + tx(132, 74 + i * 48, t.flekk, { s: st, a: "start", v: 400, f: "#8d8263", font: HAAND, u: `opacity=".3"` }) : "").join(""), alt || "En side i et gammelt hefte: " + l.map(t => typeof t === "string" ? t : "en linje med flekker").join(" ")); };
  // Kart
  const kartet = (navn, o) => F.kart(navn, o);

  /* ---------- Tekst ---------- */
  // Engelske linjer får {en:…} av seg selv. I norske linjer blir <engelsk> til {en:engelsk}, i kursiv når det står inne i linja
  const ENG = /\b(the|of|and|is|are|was|were|to|a|an|in|you|your|that|it|he|she|they|we|this|with|for|not|what|who|how|why|which|don't|do|did|has|have|be|on|at|by|as|or|if|but|than|from|word|one|write|say|read)\b/gi, NOR = /\b(og|ikke|er|det|som|til|av|jeg|på|med|du|den|de|å|en|et|når|eller|men|fra|har|kan|skal|ord|uttale|norsk|engelsk|hva|være|noe|noen|brukes|betyr|her)\b/gi;
  const norsk = t => { const u = t.replace(/<[^<>]*>/g, ""), a = (u.match(ENG) || []).length, b = (u.match(NOR) || []).length; return b > a || (a === 0 && b === 0 && /[æøåÆØÅ]/.test(u) && !/Ternvær|Ørjan|Berøy|Nygård/.test(u)); };
  const PRE = /^(\s*(?:[a-h]\) |- |\d+\. |### |> )?)([\s\S]*?)(\s*)$/;
  const eDel = d => {
    if (d.includes("<")) { const no = /[a-zæøå]{2}/i.test(d.replace(/<[^<>]+>|\/[^/ ]+\/|For example:/g, "").replace(/^\s*(?:[a-h]\)|- |\d+\. )/, "")); return d.replace(/<([^<>]+)>/g, (m, t, i) => { const fet = (d.slice(0, i).match(/\*\*/g) || []).length % 2, sitat = /[«“]$/.test(d.slice(0, i)); return no && !fet && !sitat ? `*{en:${t}}*` : `{en:${t}}`; }); }
    const m = PRE.exec(d); return !m || !/[a-z]{2}|\bI\b/i.test(m[2]) || /[{}]/.test(m[2]) || norsk(m[2]) ? d : `${m[1]}{en:${m[2]}}${m[3]}`;
  };
  const e = t => typeof t !== "string" ? t : t.split("\n").map(l => l.split(/(?=(?:^|\s)[a-h]\) )/).map(eDel).join("")).join("\n");
  const en = t => /[<{]/.test(t) ? t.replace(/<([^<>]+)>/g, "{en:$1}") : `{en:${t}}`;
  const HODE = "font-family:var(--bhode)";
  const boks = (inni, { bunn = "#fffdf6", kant = NATT, x = "" } = {}) => `<div style="border:1.6px solid ${kant};border-radius:.25em;background:${bunn};color:${BLEKK};padding:.75em 1.1em .85em;break-inside:avoid;${x}">${inni}</div>`;
  // Ordhjelpen står til høyre for teksten, i biter, så en lang tekst kan fortsette på neste side
  const ordRad = q => { const [a, b] = q.split("=").map(z => z.trim()); return `<div style="margin:.26em 0 0;padding-left:.8em;text-indent:-.8em;break-inside:avoid"><b>${T(`{en:${a}}`)}</b> ${T(b)}</div>`; };
  const ORDH = []; // alle ordhjelpene, til kontroll av ordlista
  const ordhjelp = (o, { tittel = "Ordhjelp", bred = false } = {}) => { ORDH.push(o); const l = o.split(";").map(ordRad), stil = `background:var(--kort);border-left:3px solid var(--f);font-size:.82em;line-height:1.36;${HODE}`, hode = `<b style="color:var(--fs)">${tittel}</b>`;
    if (bred) return `<style>.b-les:has(.e10bred)>p{max-width:none}</style><div class="e10bred" style="columns:3 9em;column-gap:1.4em;margin:0 0 .9em;padding:.5em .8em .6em;${stil}">${hode}${l.join("")}</div>`;
    const n = 5, biter = []; for (let i = 0; i < l.length; i += n) biter.push(l.slice(i, i + n)); if (biter.length > 1 && biter[biter.length - 1].length < 2) biter[biter.length - 2].push(...biter.pop());
    return `<style>.b-fig:has(>.e10ord){break-inside:auto}.b-les:has(.e10ord){display:flow-root}.b-les>h4,.b-les>.b-av,.b-les>.b-fig:has(.e10ord){break-after:avoid}</style>` + biter.map((q, i) => `<div class="e10ord" style="float:right;clear:right;width:min(12.2em,44%);margin:${i ? "0" : ".1em"} 0 ${i === biter.length - 1 ? ".8em" : "0"} 1.3em;padding:${i ? "0" : ".5em"} .8em ${i === biter.length - 1 ? ".6em" : "0"};break-inside:avoid;${stil}">${i ? "" : hode}${q.join("")}</div>`).join(""); };
  const avsn = t => t.trim().split(/\n\s*\n/).map(a => { const l = a.trim().split("\n").map(z => z.trim()); return /^(- |\d+\. )/.test(l[0]) ? l.map(z => z.replace(/^(- |\d+\. )(.*)$/, "$1{en:$2}")).join("\n") : /^###/.test(l[0]) ? l.join(" ").replace(/^### (.*)$/, "### {en:$1}") : `{en:${l.join(" ")}}`; }).join("\n\n");
  const Les = (tittel, av, tekst, ord, { f = "", bred, dikt } = {}) => { const t = dikt ? tekst.trim().split(/\n\s*\n/).map(v => v.split("\n").map(l => `{en:${l.trim()}}`).join("\n")).join("\n\n") : avsn(tekst), l = t.split("\n\n"), hT = l.reduce((n, a) => n + Math.ceil(a.length / 52) + .45, 0) * 1.65, hO = ord ? ord.split(";").reduce((n, a) => n + .2 + Math.ceil(a.length / 25), 1.4) * 1.12 + 1.4 : 0; return { les: `{en:${tittel}}`, av: av && e(av), f: f + (ord ? ordhjelp(ord, { bred: bred === undefined ? hO > hT * .8 : bred }) : "") || undefined, tekst: t, ...(dikt ? { dikt: true } : {}) }; };
  // En del av fortellingen, med dag, sted og utkast øverst
  const Del = (tittel, dag, merke, tekst, ord, x = {}) => Les(tittel, "", tekst, ord, { ...x, f: `<p style="margin:0 0 .8em;${HODE};font-size:.86em;font-weight:650;color:var(--fs);display:flex;flex-wrap:wrap;gap:0 1.4em;border-bottom:1.4px solid var(--strek);padding-bottom:.35em"><span>${T(`{en:${dag}}`)}</span><span style="margin-left:auto">${T(`{en:${merke}}`)}</span></p>` + (x.f || "") });
  const Spm = (...l) => ({ tenk: (l[0] && typeof l[0] === "string" ? l.shift() : "Check your understanding.") + l.map(([q], i) => `\n\n${l.length > 1 ? "abcdefgh"[i] + ") " : ""}${q}`).join(""), svar: l.map(([, a], i) => (l.length > 1 ? "abcdefgh"[i] + ") " : "") + a).join(" ") });
  const epost = ({ fra, til, emne, dato, tekst }) => boks(`<div style="border-bottom:1.4px solid ${GRAA};margin:0 0 .6em;padding:0 0 .4em;font-size:.86em;${HODE}">${[["From", fra], ["To", til], ["Date", dato], ["Subject", emne]].filter(x => x[1]).map(([a, b]) => `<p style="margin:0;line-height:1.45"><span style="display:inline-block;min-width:4.6em;color:#566074">${a}:</span><b>${T(en(b))}</b></p>`).join("")}</div>${tekst.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .55em">${a.trim().split("\n").map(q => T(en(q.trim()))).join("<br>")}</p>`).join("")}`, { bunn: "#f7f9fa", kant: "#8a979e" });
  // Oppslagsark: liste med linjer. Array gir to eller tre spalter, "-" en strek
  const ark = (tittel, l, { f = NATT, bunn = "#fffdf6", under = "", min = 5 } = {}) => `<div style="border:1.6px solid ${f};border-radius:.25em;background:${bunn};color:${BLEKK};break-inside:avoid;overflow:hidden"><p style="margin:0;background:${f};color:#fff;padding:.35em 1em;${HODE};font-weight:800;font-size:1.02em">${T(en(tittel))}</p><div style="padding:.6em 1em .75em">${under ? `<p style="margin:0 0 .4em;font-size:.88em">${T(en(under))}</p>` : ""}${l.map(t => t === "-" ? `<hr style="border:0;border-top:1.4px dashed ${f};margin:.45em 0">` : Array.isArray(t) ? `<div style="padding:.16em 0;display:flex;gap:1em;align-items:baseline;border-bottom:1px solid #1d243322"><b style="flex:none;width:${min}em;${HODE};font-size:.94em">${T(en(t[0]))}</b><span style="flex:1">${T(en(t[1]))}</span>${t[2] ? `<span style="flex:none;font-size:.86em">${T(en(t[2]))}</span>` : ""}</div>` : `<p style="margin:.18em 0">${T(en(t))}</p>`).join("")}</div></div>`;
  // Tekst med merknader i margen. l: [[avsnitt, merknad], …]
  const merket = (tittel, l, { bunn = "#fffdf6", kant = NATT, hode = "" } = {}) => `<div style="border:1.6px solid ${kant};border-radius:.25em;background:${bunn};color:${BLEKK};overflow:hidden"><p style="margin:0;background:${kant};color:#fff;padding:.3em 1em;${HODE};font-weight:750">${T(en(tittel))}</p>${hode ? `<p style="margin:0;padding:.6em 1em 0;font-size:.88em">${T(en(hode))}</p>` : ""}${l.map(([a, m], i) => `<div style="display:flex;flex-wrap:wrap;gap:.2em 1.2em;padding:.5em 1em;${i ? "border-top:1px solid #1d243320" : ""};break-inside:avoid"><div style="flex:1 1 17em">${a.trim().split("\n").map(q => T(en(q.trim()))).join("<br>")}</div>${m ? `<div style="flex:0 1 12.5em;${HODE};font-size:.82em;line-height:1.38;color:#8f1d4d;border-left:3px solid #b0245f;padding-left:.7em;align-self:flex-start">${T(e(m))}</div>` : ""}</div>`).join("")}</div>`;
  // Replikker. l: [["Live", "Hello."], …]
  const samtale = (l, { bunn = "var(--kort)", b = 5.2 } = {}) => `<div style="border-left:3px solid var(--strek);background:${bunn};padding:.55em 1em .65em">${l.map(([n, t]) => n ? `<div style="display:flex;gap:.9em;margin:.24em 0;line-height:1.45;break-inside:avoid"><b style="flex:none;width:${b}em;${HODE};font-size:.86em;padding-top:.12em;color:var(--fs)">${n}</b><span style="flex:1">${T(en(t))}</span></div>` : `<p style="margin:.3em 0;font-size:.88em;color:var(--svak)"><i>${T(en(t))}</i></p>`).join("")}</div>`;
  // Siste ruta i hvert sammendrag: spørsmål å svare høyt på
  const hoyt = l => boks(`<p style="margin:0 0 .3em;${HODE};font-weight:800;font-size:1.05em">Say it out loud</p><p style="margin:0 0 .4em;font-size:.92em">${T("{en:Answer in English, in whole sentences, without looking back.}")}</p><ol style="margin:0;padding-left:1.3em">${l.map(q => `<li style="margin:.22em 0">${T(en(q))}</li>`).join("")}</ol>`, { bunn: "#f5f7f8", kant: "#8a979e" });
  // Siste side i kapitlet: spørsmålene og én eller flere figurer med en kort overskrift. l: [[overskrift, figur], …]
  const sluttside = (sp, ...l) => `<div style="display:grid;gap:1em;width:100%">${hoyt(sp)}${l.map(([t, f]) => `<div style="break-inside:avoid"><p style="margin:0 0 .3em;${HODE};font-weight:750;font-size:.95em">${T(en(t))}</p>${f}</div>`).join("")}</div>`;
  // Klosser med tekst på rad. l: [[tekst, farge, navn under], …]
  const klosser = (l, { s: st = 28, y = 0, hoyde = 62, luft = 10 } = {}) => { let x = 0; const inni = l.map(([t, f, n]) => { const w = Math.max(60, bredde(t, st) + 34, n ? n.length * 11.5 + 8 : 0), h = r(x, y, w, hoyde, f, 5) + tx(x + w / 2, y + hoyde / 2 + st * .34, t, { s: st, f: [HVIT, LYSGRAA, KREM, GULL].includes(f) ? BLEKK : HVIT }) + (n ? tx(x + w / 2, y + hoyde + 27, n, { s: 20, v: 600 }) : ""); x += w + luft; return h; }).join(""); return { inni, b: x - luft }; };
  const setning = (rader, { b = 860, bunn = BUNN, s: st = 28, alt = "", maks } = {}) => { const H = rader.some(l => l.some(x => x[2])) ? 108 : 82; return fig(b, rader.length * H + 24, r(0, 0, b, rader.length * H + 24, bunn) + rader.map((l, i) => { const k = klosser(l, { s: st }), z = Math.min(1, (b - 40) / k.b); return g((b - k.b * z) / 2, 20 + i * H, z, k.inni); }).join(""), alt || rader.map(l => l.map(x => x[0] + (x[2] ? ` (${x[2]})` : "")).join(" ")).join(". "), maks || b); };
  // Trykket i ordet: stor prikk for den sterke stavelsen. l: [["PHO", 1], ["to", 0], ["graph", 0]]
  const trykk = (ord, { kol = 3 } = {}) => { const B = 900 / kol, rad = Math.ceil(ord.length / kol); return fig(900, rad * 116 + 14, r(0, 0, 900, rad * 116 + 14, BUNN) + ord.map((l, i) => { const st = 28, w = l.map(([t]) => Math.max(30, t.length * st * .58 + 8)), tot = w.reduce((a, b) => a + b, 0); let x = (i % kol) * B + (B - tot) / 2; const y = Math.floor(i / kol) * 116 + 14; return l.map(([t, v], j) => { const m = x + w[j] / 2; x += w[j]; return c(m, y + 30, v ? 15 : 6, v ? FAG : GRAA) + tx(m, y + 86, t, { s: st, v: v ? 800 : 500, f: v ? FAG : BLEKK }); }).join(""); }).join(""), "Trykket i ord: " + ord.map(l => l.map(([t, v]) => v ? t.toUpperCase() : t).join("-")).join(", ")); };
  // Skala med ord fra svakt til sterkt. l: [[ord, forklaring], …]
  const skala = (l, { f = BLAA, alt = "" } = {}) => { const n = l.length, B = 860 / n; return fig(900, 190, r(0, 0, 900, 190, BUNN) + l.map(([t, no], i) => { const h = 34 + i * 74 / (n - 1), k = .72 - i * .72 / (n - 1); return r(20 + i * B + 5, 128 - h, B - 10, h, lys(f, k), 4) + tx(20 + (i + .5) * B, 128 - h / 2 + 9, t, { s: Math.min(27, (B - 20) / bredde(t, 1)), f: k > .4 || f === GULL ? BLEKK : HVIT }) + tx(20 + (i + .5) * B, 162, no, { s: Math.min(20, (B - 6) / bredde(no, 1)), v: 550 }); }).join(""), alt || "Fra svakt til sterkt: " + l.map(q => q[0]).join(", ")); };

  /* ---------- Oppgaver ---------- */
  const O = (grad, sp, svar, x = {}) => ({ grad, sp, svar, ...x });
  const W = (grad, sp, eks, x = {}) => ({ grad, sp, svar: "For example: " + eks, ...x });
  const rens = h => h.replace(/<span[^>]*lang="en"[^>]*>((?:[^<]|<\/?b>)*)<\/span>/g, (m, t) => `{en:${t.replace(/<\/?b>/g, "**")}}`).replace(/<\/?b>/g, "**").replace(/<[^>]*>/g, "").replace(/&quot;/g, "\u201d").replace(/&amp;/g, "&").trim();
  const PO = (grad, sp, type, o, x = {}) => { const [h, sv] = PAPIR[type]({ type, trinn: 10, ...o }, tilfeldig(sp.length * 137 + grad * 19 + (x.fro || 0)), 10); return { grad, sp, f: (x.fig || "") + h, svar: rens(sv), ...(x.bred ? { bred: true } : {}) }; };
  const Par = (grad, sp, l, x) => PO(grad, sp, "par", { par: l.map(q => q.map(e)) }, x);
  const Sorter = (grad, sp, k, x) => PO(grad, sp, "sorter", { kurver: Object.keys(k).map(e), ting: Object.values(k).flatMap((l, i) => l.map(w => [e(w), i])) }, x);
  const Rekke = (grad, sp, l, x) => PO(grad, sp, "rekke", { svar: l.map(e) }, x);
  // De faste boksene
  const Feil = (feil, rett, x = {}) => ({ feil, rett, ...x }), Regel = (regel, x = {}) => ({ regel, navn: "In short", ...x }), Note = (visste, x = {}) => ({ visste, navn: "Side note", ...x }), Gjor = (gjor, x = {}) => ({ gjor, navn: "Try it", ...x }), To = (snakk, x = {}) => ({ snakk, navn: "Talk", ...x }), Eks = (eks, los, x = {}) => ({ eks, los: los.map(t => typeof t === "string" ? { t } : t), ...x });
  // Alt innholdet i et kapittel går gjennom denne, men ikke figurene og navnene
  const ut = x => typeof x === "string" ? e(x) : Array.isArray(x) ? x.map(ut) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, /^(f|samf|ferd|km|navn|les|av|tekst|dikt|side|stor|bred|grad|antall)$/.test(k) ? v : k === "rad" ? v.map(q => ({ ...q, t: e(q.t || "") })) : ut(v)])) : x;
  return Object.assign(V, { klar: 1, FAG, NATT, GRAA, LYSGRAA, KREM, GULL, GRAN, MOSE, HIMMEL, HAV, BLAA, RUST, LILLA, HVIT, BLEKK, TRE, BUNN, p, s, c, el, r, g, tx, linjer, FONT, SERIF, HAAND, klipp, fig, mork, lys, pil, tilf, brekk, bredde, fjellrad, bolger, kirke, hus, hall, mur, kors, gravst, damper, ferge, maake, folk, scene, utkast, stein, skilt, kjede, felt, spalter, tidslinje, soyler, melodi, hefte, e, en, HODE, boks, ordhjelp, ORDH, Les, Del, Spm, epost, ark, merket, samtale, hoyt, sluttside, klosser, setning, trykk, skala, O, W, PO, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut });
};
/* ---------- Ordlista ---------- */
const ORD = Object.fromEntries(`access to = tilgang til /ÆKK-sess/
accessible = tilgjengelig /økk-SESS-ø-bøl/
accident = ulykke, uhell
according to = ifølge
accusation = anklage /ækk-ju-ZEI-sjøn/
accuse = anklage /ø-KJUUZ/
admission = inngangspenger, det å slippe inn
admit = innrømme
admittedly = riktignok
advice = råd (alltid i entall)
affect = påvirke (verb) /ø-FEKT/
allergic to = allergisk mot /ø-LØØ-djikk/
although = selv om /ål-DHÅU/
amused = moret /ø-MJUUZD/
apologise for = be om unnskyldning for /ø-PÅLL-ø-djaiz/
apology = unnskyldning /ø-PÅLL-ø-dji/
application = søknad
apply for = søke på /ø-PLAI/
approve = godkjenne /ø-PRUUV/
archive = arkiv /AA-kaiv/
argue = argumentere, krangle /AA-gju/
argument = argument, krangel
ashamed = skamfull /ø-SJEIMD/
ashore = i land
asylum seeker = asylsøker /ø-SAI-løm sii-kø/
at sight = rett fra papiret, uten forberedelse
at stake = som står på spill
attitude = holdning
author = forfatter /ÅÅ-thø/
avoid = unngå
awareness = bevissthet /ø-WEØ-nøs/
badge = navneskilt, merke /bædj/
ban = forby, forbud
be behind with = ligge etter med
beg = tigge, be innstendig
behalf: on behalf of = på vegne av /bi-HAAF/
belong = høre til
belonging = tilhørighet
besides = dessuten
boarding house = pensjonat, losjihus
booth = tolkekabin, bås /buudh/ eller /buuth/
borrow = låne (av noen)
brave = modig
breath = pust /breth/
breathe = puste /briidh/
bucket = bøtte
bury = begrave /BERR-i/
campaign = kampanje /kæm-PEIN/
cause = årsak, forårsake /kååz/
century = århundre /SENN-sjø-ri/
ceremony = seremoni
chase = jage /tsjeis/
chief = høvding /tsjiif/
churchyard = kirkegård (ved kirken)
claim = påstå, påstand
clerk = kontorist, skriver /klaak/
climate = klima /KLAI-møt/
clue = spor, hint
coach = turbuss, trener /kåutsj/
coffin = kiste /KÅFF-in/
colony = koloni /KÅLL-ø-ni/
commemorate = minnes, hedre minnet om /kø-MEMM-ø-reit/
comment on = kommentere
committee = komité, utvalg /kø-MITT-i/
company = selskap, firma /KAMM-pø-ni/
compare = sammenligne
complain = klage
complaint = klage
comrade = kamerat
conclusion = konklusjon /kønn-KLUU-zjøn/
confident = trygg, sikker
confirm = bekrefte
consent = samtykke /kønn-SENT/
consider = vurdere, regne som
contribution = bidrag
council = kommune, råd /KAUN-søl/
court = domstol /kååt/
crew = mannskap /kruu/
criticise = kritisere /KRITT-i-saiz/
crooked = skjev /KRUKK-id/ (u som i «bukk»)
crowd = folkemengde /kraud/
curious = nysgjerrig /KJU-ri-øs/
custom = skikk
customer = kunde
decide = bestemme /di-SAID/
decision = avgjørelse /di-SI-zjøn/
decline = synke, takke nei /di-KLAIN/
deserve = fortjene /di-ZØØV/
despite = til tross for /di-SPAIT/
development = utvikling /di-VELL-øp-mønt/
diary = dagbok /DAI-ø-ri/
disagree = være uenig
disappointed = skuffet
discover = oppdage
discuss = drøfte /di-SKASS/
displaced = drevet på flukt
diversity = mangfold /dai-VØØ-sø-ti/
divide = dele /di-VAID/
domain loss = domenetap /dø-MEIN låss/
doubt = tvil, tvile /daut/
draft = utkast /draaft/
drown = drukne /draun/
duty = plikt /DJUU-ti/
edit = redigere, rette
editor = redaktør
effect = virkning (substantiv) /i-FEKT/
embarrassing = flaut /im-BÆRR-ø-sing/
emigrant = utvandrer
emissions = utslipp
empire = imperium, kolonirike /EMM-paiø/
engine room = maskinrom /ENN-djin/
engrave = gravere
enquire about = spørre om, forhøre seg om /in-KWAIØ/
environment = miljø /in-VAI-rønn-mønt/
essay = skoletekst der man drøfter noe /ESS-ei/
evidence = bevis, belegg /EVV-i-døns/
examiner = sensor /ig-ZÆMM-in-ø/
excuse = unnskyldning, dårlig grunn /ikk-SKJUUS/
expect = vente, regne med
experience = erfaring, oppleve /ikk-SPI-ri-øns/
fair = rettferdig
fall apart = gå i oppløsning
false friend = ord som ligner, men betyr noe annet
fireman = fyrbøter på et skip, ellers brannmann
flee (fled) = flykte
fluent = flytende /FLUU-ønt/
for instance = for eksempel
foreigner = utlending /FÅRR-ø-nø/
forgive (forgave) = tilgi
formal = formell
found = stifte, grunnlegge
fraction = brøk, brøkdel
furthermore = dessuten
gap = åpning, mellomrom
generation = generasjon
goods = varer
government = regjering /GAVV-øn-mønt/
gradually = gradvis /GRÆDD-ju-ø-li/
grant = stipend, tilskudd /graant/
grateful = takknemlig
gravestone = gravstein
great-great-grandfather = tippoldefar
greenhouse gas = klimagass
handwriting = håndskrift
hardly ever = nesten aldri
hardy = hardfør /HAA-di/
harm = skade
headline = overskrift
headset = hodetelefoner
heritage = arv, kulturarv /HERR-it-idj/
hint = antyde, vink
holy = hellig
honest = ærlig /ÅNN-ist/
however = imidlertid
identity = identitet /ai-DENN-tø-ti/
idiom = fast uttrykk /IDD-i-øm/
immigrant = innvandrer
impressive = imponerende
in advance = på forhånd
in case = i tilfelle
indigenous peoples = urfolk /in-DIDJ-ø-nøs/
inequality = ulikhet /inn-i-KWÅLL-ø-ti/
interpret = tolke /in-TØØ-prit/
interpreter = tolk /in-TØØ-pri-tø/
introduction = innledning
invent = finne på, oppfinne
irony = ironi /AI-rø-ni/
judge = dommer, dømme /djadj/
justice = rettferdighet /DJASS-tis/
label = merkelapp /LEI-bøl/
land rights = landrettigheter
language = språk /LÆNG-gwidj/
lantern = lykt
lawyer = advokat /LÅI-ø/
layer = lag
lead (led) = lede, ledet /liid/, /ledd/
leaflet = brosjyre
legal = lovlig, juridisk /LII-gøl/
linking word = bindeord
lost property = hittegods
main idea = hovedtanke
margin = marg /MAA-djin/
matter = bety noe, sak
mean (meant) = bety, mene å si /miin/, /ment/
measure = måle, tiltak /MEZJ-ø/
mend = reparere
merchant = kjøpmann
migrant = person som flytter mellom land /MAI-grønt/
misunderstand = misforstå
mood = stemning, humør
mosque = moské /måsk/
narrator = forteller /nø-REI-tø/
necessary = nødvendig /NESS-ø-sø-ri/
neutral = nøytral /NJUU-trøl/
notebook = notatbok
notice = legge merke til, oppslag /NÅU-tis/
objection = innvending
obvious = opplagt /ÅBB-vi-øs/
occasion = anledning /ø-KEI-zjøn/
official = offentlig, offisiell /ø-FISJ-øl/
on the other hand = på den andre siden
opinion = mening
order = orden, rekkefølge, bestille
otherwise = ellers
ought to = burde /ÅÅT tø/
outspoken = frittalende
own = eie, egen /åun/
paragraph = avsnitt
paraphrase = gjengi med egne ord /PÆRR-ø-freiz/
parliament = nasjonalforsamling /PAA-lø-mønt/
passive = passiv
pasture = beite /PAAS-tsjø/
pause = stans, tenkepause /pååz/
persecution = forfølgelse
plaque = minneplate /plaak/ eller /plækk/
plot = handling i en fortelling
plywood = kryssfiner
point of view = synsvinkel, synspunkt
politeness = høflighet /pø-LAIT-nøs/
port = havn, havneby
power = makt
prayer = bønn /preø/
prefer = foretrekke /pri-FØØ/
prejudice = fordom /PREDJ-ø-dis/
preserve = bevare
pretend = late som
pride = stolthet
priest = prest /priist/
pronounce = uttale (verb) /prø-NAUNS/
pronunciation = uttale (substantiv) /prø-nann-si-EI-sjøn/
prophet = profet
protection = beskyttelse
proud = stolt /praud/
prove = bevise /pruuv/
proverb = ordtak /PRÅVV-øøb/
publish = publisere
punctuation = tegnsetting
punish = straffe
purpose = formål, hensikt /PØØ-pøs/
quarrel = krangle /KWÅRR-øl/
quay = kai /kii/
queue = kø /kjuu/
quiet = stille /KWAI-øt/
quite = ganske, helt /kwait/
quote = sitat, sitere /kwåut/
raise = heve, reise
rather = heller, ganske /RAA-dhø/
recognise = kjenne igjen, anerkjenne /REKK-øg-naiz/
recommend = anbefale
refugee = flyktning /reff-ju-DJII/
refuse = nekte /ri-FJUUZ/
register = språknivå, hvor formelt språket er
regret = angre, beklage
reliable = pålitelig /ri-LAI-ø-bøl/
remain = forbli
remove = fjerne
representative = representant
research = forskning
resident = innbygger
respect = respekt
responsibility = ansvar
reveal = avsløre
Reverend = pastor (tittel)
revise = omarbeide, repetere /ri-VAIZ/
rhyme = rim /raim/
rhythm = rytme /RIDH-øm/
rude = uhøflig
scenery = kulisser, landskap /SII-nø-ri/
secretary = sekretær
self-government = selvstyre
separate = skille, atskilt
settle = slå seg ned
shame = skam, synd
share = dele
sharply = brått, kraftig
shipping company = rederi
shipwreck = forlis
sigh = sukke, sukk /sai/
silence = stillhet /SAI-løns/
sincerely: Yours sincerely = med vennlig hilsen (i formelle brev) /sinn-SIØ-li/
slavery = slaveri
smudged = utvisket, tilsølt /smadjd/
society = samfunn /sø-SAI-ø-ti/
source = kilde /såås/
sovereignty = suverenitet, øverste makt /SÅVV-rin-ti/
spare part = reservedel
speech = tale
state = stat, tilstand, slå fast
statement = påstand, uttalelse
steamer = dampskip
stereotype = fastlåst bilde av en gruppe /STERR-i-ø-taip/
stranger = fremmed /STREIN-djø/
stress = trykk
strike (struck) = slå, gå på grunn
subject = subjekt, emne, fag
subtle = fin, nesten umerkelig /SATT-øl/
sue = saksøke /suu/
suggest = foreslå, tyde på /sø-DJEST/
suitable = egnet /SUU-tø-bøl/
sum up = oppsummere
supposed to = skulle egentlig
Supreme Court = høyesterett /suu-PRIIM kååt/
surrounded = omringet /sø-RAUN-did/
survive = overleve /sø-VAIV/
survivor = overlevende
suspect = mistenke
swallow = svelge
syllable = stavelse /SILL-ø-bøl/
take for granted = ta for gitt
task = oppgave /taask/
tea towel = kjøkkenhåndkle
tense = verbtid
theme = tema, det teksten egentlig handler om /thiim/
therefore = derfor
thesis = hovedpåstand i en tekst, avhandling /THII-sis/
threat = trussel /thrett/
throughout = gjennom hele /thruu-AUT/
tone = tone, tonefall
topic = emne
tough = tøff /taff/
trade = handel, handle
trader = handelsmann
tragic = tragisk /TRÆDJ-ikk/
translate = oversette
translation = oversettelse
treat = behandle /triit/
treaty = traktat, avtale /TRII-ti/
trial = rettssak /TRAI-øl/
trust = stole på, tillit
turn out = vise seg
unfortunately = dessverre /ann-FÅÅ-tsjø-nøt-li/
urgent = som haster /ØØ-djønt/
violate = krenke, bryte /VAI-ø-leit/
violence = vold /VAI-ø-løns/
vote = stemme
wages = lønn /WEI-djiz/
warning = advarsel
waste = avfall, kaste bort /weist/
weigh = veie /wei/
whereas = mens, derimot /weø-RÆZ/
whether = om /WEDH-ø/
whisper = hviske
wonder = undre seg, lure på /WANN-dø/
workshop = verksted
worth = verdt /wøøth/
wrap = pakke inn /ræpp/
wreck = forlis, vrak /rekk/`.split("\n").map(l => { const [a, ...b] = l.split(" = "); return [a.trim(), b.join(" = ").trim()]; }));

/* ---------- Forsiden ---------- */
const FORSIDE = () => {
  const { r, c, p, s, g, tx, linjer, fig, tilf, fjellrad, bolger, kirke, mur, maake, SERIF, FAG, HVIT } = verktoy();
  return fig(1000, 1000, r(0, 0, 1000, 1000, "#f0d9c0") + r(0, 0, 1000, 300, "#e9c3ae") + p("M0 300Q500 240 1000 300V200Q500 150 0 200Z", "#eecfb6") + c(770, 262, 54, "#fff3d6") + fjellrad([[-40, 380], [90, 210], [190, 290], [330, 170], [470, 320], [600, 250], [740, 350], [880, 240], [1040, 350]], 400, "#8a7f94", "#f7ebe0") + fjellrad([[-40, 400], [160, 330], [340, 384], [560, 336], [760, 390], [1040, 344]], 410, "#6a6480") + r(0, 396, 1000, 130, "#7d93a4") + bolger(20, 980, 416, "#b3bfc8", 14, 21) + p("M0 520Q400 470 1000 500V1000H0Z", "#6f8258") + kirke(70, 552, 1.35) + mur(-10, 420, 610, 40, 5) + p("M0 606H420Q700 560 1000 580V1000H0Z", "#5f7449")
    + p("M330 940V500Q330 330 620 330Q910 330 910 500V940Z", "#a9aeb0") + p("M330 940V500Q330 330 620 330Q650 330 668 331Q370 350 370 510V940Z", "#bfc4c4") + linjer(626, 450, ["IN MEMORY OF", "CAPTAIN HENRY ROWE", "FIRST MATE WALTER DANIELS"], { s: 36, v: 600, font: SERIF, f: "#2f3836", mellom: 58 }) + tx(626, 636, "AND 11 OTHERS", { s: 58, v: 700, font: SERIF, f: "#232b2a" }) + s("M438 660Q520 672 626 662T816 658", FAG, 8) + r(430, 726, 392, 154, "#8c6a3c", 6) + r(442, 738, 368, 130, "#a8834f", 4) + [0, 1].map(i => s(`M480 ${784 + i * 40}H${i ? 640 : 772}`, "#6d5130", 5)).join("") + [[452, 748], [800, 748], [452, 858], [800, 858]].map(([x, y]) => c(x, y, 5, "#6d5130")).join("") + g(700, 846, 1, p("M0 0L16 -34L118 -112L142 -84L40 -8Z", FAG) + p("M0 0L16 -34L40 -8Z", "#f3dcc0") + p("M0 0L5 -11L12 -3Z", "#1c2a33") + p("M118 -112L142 -84L152 -92Q158 -108 146 -118Q136 -124 128 -120Z", "#e9c3d2"))
    + [...Array(60)].map((_, i) => { const t = tilf(i * 71 + 13); t(); const x = t() * 1000, y = 930 + t() * 60; return s(`M${x.toFixed(1)} ${y.toFixed(1)}q-4 -22 -12 -34M${x.toFixed(1)} ${y.toFixed(1)}q3 -24 11 -38`, "#48603a", 4.5); }).join("") + maake(480, 120, 1.8, "#6a6480") + maake(560, 160, 1.4, "#6a6480"), "En gammel gravstein i gresset utenfor en kirkemur. På steinen står det «and 11 others» med strek under. Under teksten er det en tom plate og en blyant.", 1000);
};
bok("engelsk-10", {
  navn: "Engelsk 10", under: "In Other Words", fag: ["engelsk"], trinn: 10, sett: ["engelsk-10"],
  om: "Ternvær, mandag 9. august 2027. Seks personer har seks dager på seg til å bli enige om en tekst på høyst tjuefem ord. Den skal graveres på en minneplate.\n\nLive er femten år og har toppkarakter i engelsk. Tolken mistet båten, så nå er det Live som tolker. Idris fra Cardiff stiller det første spørsmålet, og det er for godt til at noen svarer. Philippa fra London har to advokater på telefonen. Og Anton på åttifire kommer inn med morens notatbok, pakket i et kjøkkenhåndkle.\n\nPå den gamle steinen står det to navn «and 11 others».\n\nEngelsk 10 har fortellingen om plata, og dessuten noveller, dikt, taler, reportasjer, brev og essay. Boka handler om nyanser: hva ett ord kan gjøre, og hva som blir borte på veien fra ett språk til et annet. Det siste kapitlet øver på eksamen, både skriftlig og muntlig.\n\n*Names are words. Numbers are words. A comma is free.*",
  bruk: "**Plata.** Hvert kapittel åpner med en bit av fortellingen og slutter med *In the hall*, der den går videre. Underveis henger utkastene på en snor. Hver fylte rute er et ord, og det er plass til tjuefem. Les hele teksten før du ser på ordhjelpen. Noen ting blir ikke forklart med det samme. Legg merke til dem.\n\n**Hva er funnet på?** Øya, skipet og alle personene er oppdiktet, og det er de unge menneskene i kapittel 6 også. Det boka forteller om sjøfolkene fra Cardiff og South Shields, om språk, lover og urfolk, er ekte. Når det står navn og årstall under et dikt eller et sitat, er det også ekte. Tall som endrer seg, har årstall.\n\n**Boksene.** *In short* er regelen i kortform. *En vanlig feil* viser noe mange norske elever gjør. *Side note* er noe du ikke trenger å kunne. *Try it* og *Talk* er ting å gjøre og snakke om. *Say it out loud* i sammendraget er spørsmål du svarer på muntlig, uten å bla.\n\n**Uttale** står mellom skråstreker med norske bokstaver, og trykket er i store bokstaver: *society* /sø-SAI-ø-ti/. *W* sies med runde lepper, som i *water*. *Th* er uten stemme, som i *think*, og *dh* er med stemme, som i *this*. *Z* er en s med stemme, som ei bie. *Ø* i en svak stavelse er bare et kort pust. Det er en hjelp, ikke en fasit. Hør på ordentlig engelsk så ofte du kan, og øv med stemmene på skuff.no.\n\n**Britisk engelsk.** Boka skriver britisk. Eldre tekster og amerikanske forfattere har sin egen skrivemåte. Alt er riktig, men hold deg til én variant i samme tekst.\n\n**Oppgavene** har fem grader, og fasiten står bakerst. Står det *For example*, finnes det flere gode svar.\n\n### English instructions\n\n- *match* = finn det som hører sammen · *rewrite* = skriv om\n- *explain* = forklar · *compare* = sammenlign · *give reasons* = begrunn\n- *discuss* = drøft, se saken fra flere sider · *comment on* = kommenter\n- *sum up* = gi et sammendrag · *in your own words* = med dine egne ord\n- *evidence* = det i teksten som viser at du har rett",
  ord: ORD, verktoy,
  forside: () => FORSIDE()
}, () => []);
}
