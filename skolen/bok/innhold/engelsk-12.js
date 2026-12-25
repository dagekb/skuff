/* Engelsk 1 (VG2): «Two Lines». Et lite undertekstkontor over en låsesmed i Larvik (oppdiktet) lager engelske og norske undertekster til dokumentarserien «Go Ahead, Caller» (oppdiktet): åtte episoder om folk som svarer telefoner i åtte engelskspråklige land. To linjer, 42 tegn, noen få sekunder.
   Leseren er ikke med i laget, men ser det de ser. Fortellingen står i korte åpninger og avslutninger, utskrifter med tidskoder, e-poster og forsøk på samme replikk.
   LØSNINGEN (ikke røp den i titler, ordliste, figurer, innledninger eller på baksiden før kapittel 6):
   a) Replikken «I'll let you go now.» (20 tegn, ligger ute i 3,4 sekunder, 5,9 tegn i sekundet) er TO stemmer. Han sier «I'll let you go.» (en høflig måte å avslutte en samtale på, i Irland og Skottland). Hun sier «Now.» (irsk engelsk: ferdig, der var det gjort). Den automatiske utskriften hadde satt NUALA foran hele linja, og ingen kontrollerte merkelappen.
   b) «They have me down for Tuesdays in the [inaudible]»: kjelen koker, dampen dekker den første lyden, og laget hører bare «-ed» og tror det er «bed» (sykehus). Det er «Shed», Men's Shed. Han slutter å ringe fordi han har fått noe å gå til. Jobben er gjort.
   c) Beviset: stemmen på telefonlinja har ingen lyd under 300 og over 3400 Hz. «Now» har begge deler. Det er sagt i rommet. To lydspor: linja (han) og mikrofonen (hun). Hennes stemme er dyp, hans er lys, så gjennom telefonen er de lette å forveksle, og alle hadde lest merkelappen først.
   d) Undertekstene: «–I'll let you go.» (kursiv, stemme på telefon) / «–Now.» Norsk: «–Da skal jeg ikke hefte deg lenger.» / «–Sånn.»
   e) «Now.» er også ordet hun sa som telefonist når hun hadde satt over en samtale: «Now. You're through.»
   SPORENE: kap. 1: bildet viser hånda, ikke munnen; 3,4 sekunder er for lenge; Nuala sier «Now.» når hun setter fra seg noe. Kap. 1: hennes stemme er dyp og hans så lys at Simen lurte på om det var en mann. Kap. 2: pausen (1,6 s) etter «go»; «a pause always belongs to somebody»; to som snakker kan dele en undertekst, og telefonstemmer står i kursiv. Kap. 3: «Up-Hill» er et dikt med to stemmer uten navn; artikkelen om telefonlyd (300–3400 Hz); utskriften skriver «the wide doors of the beds» der Joyce har «sheds» (mannen leser «Eveline» for Nuala); kjelen over «-ed»; Mei synes hun kommer nærmere mikrofonen på det siste ordet. Kap. 4: «now» står i lista over irske trekk; den som sier «I'll let you go», er den som vil legge på; Men's Sheds i episoden fra Australia. Kap. 5: hvem sier at det er Nuala? Bare utskriften. De ber om lydsporene hver for seg og sender et brev til Nuala. Kap. 6: svaret.
   Folkene (alle er funnet på): Tora Lindvik (51, leder kontoret, tid og regler), Struan Geddes (44, fra Fraserburgh i Nordøst-Skottland, engelske tekster), Mei Tan (29, fra Singapore, lyd), Simen Eikeland (26, norske tekster, for glad i ordspill). Dara Nolan er produsent i Galway. Nuala er 73 (født i mars 1953), telefonist fra 1970 til sentralen i Carrowmoyle (oppdiktet) ble automatisk i 1986. Hun er frivillig på The Evening Line (oppdiktet). «The Tuesday man» ringte siste gang tirsdag 1. desember 2026.
   Ukene i 2027: 1: 1. februar · 2: 8. februar · 3: 15. februar · 4: 22. februar · 5: 1. mars · 6: 8.–12. mars. Premiere onsdag 17. mars.
   Episodene: 1 Irland, 2 Skottland (fergekai), 3 USA (nabolagshus i Philadelphia), 4 Nigeria (radio i Lagos), 5 Jamaica (drosjesentral), 6 India (togopplysning), 7 Singapore (nøkler og klokker), 8 Australia (Men's Shed).
   Reglene for undertekster (42 tegn, to linjer, 5/6 til 7 sekunder, 20 tegn i sekundet på engelsk og 17 på norsk for voksne) er fra Netflix sine åpne stilguider. Tegn og tid i figurene regnes ut i maal().
   Alt er på engelsk. ut() setter {en:…} rundt engelske linjer av seg selv; i norske linjer markeres engelsk med <…>. Ordforklaringene er også på engelsk.
   Litteratur (falt i det fri, ordlyd fra Project Gutenberg): Joyce «Eveline» (hel), Mansfield «Miss Brill» (hel), Keats «When I have fears», Rossetti «Up-Hill», Owen «Dulce et Decorum est», Dunbar «Sympathy», Edward Thomas «Adlestrop». Taler: Lincoln i Gettysburg (Bliss-utgaven, hel), Pankhurst i Hartford 1913 (utdrag). */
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
  let nr = 0; const klipp = (form, inni) => { const id = "e12k" + (++nr); return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
  const fig = (b, h, inni, alt = "", maks, rx = 6) => F.svg(b, h, klipp(`<rect width="${b}" height="${h}" rx="${rx}"/>`, inni), { alt, maks: maks || b });
  const bland = (f, k, m = 0) => "#" + [1, 3, 5].map(i => { const q = parseInt(f.slice(i, i + 2), 16); return Math.round(q + (m - q) * k).toString(16).padStart(2, "0"); }).join("");
  const mork = (f, k = .2) => bland(f, k, 0), lys = (f, k = .82) => bland(f, k, 255);
  const pil = (x1, y1, x2, y2, f = BLEKK, w = 4, u = "") => { const a = Math.atan2(y2 - y1, x2 - x1), q = (v, l) => `${rd(x2 + l * Math.cos(a + v))} ${rd(y2 + l * Math.sin(a + v))}`; return s(`M${rd(x1)} ${rd(y1)}L${rd(x2)} ${rd(y2)}`, f, w, u) + s(`M${q(2.6, 15)}L${rd(x2)} ${rd(y2)}L${q(-2.6, 15)}`, f, w); };
  const tilf = fro => { let q = fro; return () => { q = (q * 9301 + 49297) % 233280; return q / 233280; }; };
  const bredde = (t, st) => [...t].reduce((n, ch) => n + (/[mwMW]/.test(ch) ? .88 : /[ilj.,'’!|I ]/.test(ch) ? .31 : /[frt?]/.test(ch) ? .44 : /[A-ZÆØÅ]/.test(ch) ? .73 : .57), 0) * st;
  // Deler en tekst i linjer som får plass på b
  const brekk = (t, b, st) => { const u = []; let l = ""; for (const w of t.split(" ")) { const n = l ? l + " " + w : w; if (bredde(n, st) > b && l) { u.push(l); l = w; } else l = n; } if (l) u.push(l); return u; };
  // En person sett forfra uten ansikt: hode, hår eller skaut, overkropp
  const folk = (x, y, k, { hud = "#e3b999", haar = "#5a3f2c", kl = BLAA, skaut = "", hs = false } = {}) => g(x, y, k, p("M-27 40Q-27 4 0 4Q27 4 27 40Z", kl) + r(-6, -8, 12, 16, mork(hud, .1)) + (skaut ? p("M-17 -20Q-17 -40 0 -40Q17 -40 17 -20Q18 0 24 12Q0 22 -24 12Q-18 0 -17 -20Z", skaut) + el(0, -19, 10, 12, hud) : c(0, -20, 14, hud) + p("M-15 -20Q-16 -37 0 -37Q16 -37 15 -20Q11 -29 0 -29Q-11 -29 -15 -20Z", haar)) + (hs ? s("M-15 -20Q-15 -41 0 -41Q15 -41 15 -20", "#26333b", 3.6) + r(-19, -24, 7, 13, "#26333b", 3) + r(12, -24, 7, 13, "#26333b", 3) : ""));

  const palme = (x, y, k = 1) => g(x, y, k, s("M0 0Q8 -40 2 -78", "#7a5c3e", 6) + [[-36, -88], [-30, -66], [38, -90], [34, -64], [2, -112]].map(([a, b]) => s(`M2 -78Q${a * .5} ${b - 12} ${a} ${b + 10}`, "#3f6b4a", 6)).join(""));
  const bolger = (x1, x2, y, f, n = 6, fro = 3, h = 44) => { const t = tilf(fro); return [...Array(n)].map(() => { const x = x1 + t() * (x2 - x1 - 60), yy = y + t() * h; return s(`M${rd(x)} ${rd(yy)}q9 -6 18 0t18 0t18 0`, f, 2.4); }).join(""); };
  /* ---------- Bildene: ett fra hver episode, 900 x 400 ---------- */
  const tlf = (x, y, k, f = "#23303a", roer = true) => g(x, y, k, p("M-70 40Q-66 -6 -30 -12H30Q66 -6 70 40Z", f) + c(0, 16, 24, "#e9e4d6") + [...Array(10)].map((_, i) => c(17 * Math.cos(i * .56 - 1.2), 16 + 17 * Math.sin(i * .56 - 1.2), 3.4, f)).join("") + c(0, 16, 7, f) + (roer ? p("M-84 -14Q-84 -42 -52 -42H52Q84 -42 84 -14Q84 -4 72 -4Q58 -4 56 -20H-56Q-58 -4 -72 -4Q-84 -4 -84 -14Z", mork(f, .15)) : ""));
  const hand = (x, y, k, hud = "#e6bfa1", erme = GRAN, u = {}) => g(x, y, k, p("M-46 30Q-150 60 -260 128L-214 186Q-120 122 -30 92Z", erme) + p("M-50 28Q-56 64 -34 92L-20 88V26Z", mork(erme, .15)) + p("M-40 24Q-20 -14 30 -20H86Q98 -18 96 -8Q94 0 82 0H44L46 8H110Q122 10 121 20Q120 30 106 30H48V37H112Q123 39 122 48Q120 58 106 58H46V64H98Q109 66 107 75Q105 84 94 84H14Q-14 88 -34 88Q-48 60 -40 24Z", hud) + s("M44 2H80M48 32H104M46 61H100", mork(hud, .14), 3), u);
  const kopp = (x, y, k = 1, f = HVIT) => g(x, y, k, p("M-24 -34H24L19 0H-19Z", f) + s("M22 -28Q42 -28 38 -14Q34 -4 19 -8", f, 5) + el(0, -34, 24, 5, "#7a4a2a"));
  const bakrygg = (x, y, k, { haar = "#5a3f2c", kl = BLAA, hud = "#e3b999", hs = false, knute = false } = {}) => g(x, y, k, p("M-86 150Q-86 34 -26 26H26Q86 34 86 150Z", kl) + r(-15, 2, 30, 34, mork(hud, .08)) + el(0, -26, 34, 41, haar) + (knute ? c(0, -60, 17, mork(haar, .1)) : "") + el(-34, -20, 6, 11, hud) + el(34, -20, 6, 11, hud) + (hs ? s("M-37 -24Q-37 -72 0 -72Q37 -72 37 -24", "#1c262d", 6) + r(-45, -36, 14, 30, "#1c262d", 6) + r(31, -36, 14, 30, "#1c262d", 6) : ""));
  const TV = {
    irland: () => r(0, 0, 900, 400, "#6f8a7a") + r(0, 0, 900, 262, "#8fa893") + r(560, 26, 230, 190, "#c9d7dc") + p("M560 150Q620 118 690 146T790 134V216H560Z", "#7f9f86") + s("M675 26V216M560 118H790", "#efe9da", 8) + r(556, 22, 238, 198, "none", 0, `stroke="#efe9da" stroke-width="12"`) + r(0, 262, 900, 138, "#8a5f3c") + r(0, 262, 900, 8, "#a87b52") + r(60, 60, 190, 116, "#7a5537", 3) + [0, 1, 2, 3].map(i => r(76 + i * 42, 82, 30, 46, ["#e9dcc0", "#b9c9cc", "#e2c0a8", "#cfd7b8"][i], 3)).join("") + r(60, 128, 190, 8, "#5f4029") + tlf(392, 300, 1.35, "#1f2b33") + hand(372, 238, .92, "#e4bfa4", "#7b3f55") + g(700, 344, 1.25, p("M-46 -52Q-52 0 -34 4H34Q52 0 46 -52Z", "#b4552f") + el(0, -52, 46, 10, "#8f4122") + s("M46 -36Q80 -40 74 -8", "#b4552f", 9) + p("M-44 -30L-82 -52L-70 -8Z", "#b4552f") + c(0, -64, 7, "#8f4122")) + kopp(820, 356, 1.1),
    skottland: () => r(0, 0, 900, 400, "#9fb0b8") + r(0, 0, 900, 200, "#b9c6cb") + p("M0 190Q160 120 320 176T640 160T900 186V236H0Z", "#7d919a") + r(0, 214, 900, 186, "#5e7c88") + bolger(10, 880, 232, "#93aeb8", 26, 4, 110) + g(640, 214, 1, p("M-150 0H150L128 46H-126Z", "#22303a") + r(-108, -34, 206, 34, HVIT) + r(-70, -62, 116, 28, HVIT) + r(-6, -96, 26, 34, "#a8322a") + r(-6, -96, 26, 9, "#22303a") + [0, 1, 2, 3, 4, 5].map(i => c(-88 + i * 34, -17, 7, "#7fa0ad")).join("")) + p("M0 330H330V400H0Z", "#6f6253") + r(0, 322, 338, 12, "#8d7d69") + r(40, 140, 210, 182, "#e8e1d0") + p("M24 144L145 84L266 144Z", "#4a5a63") + r(70, 186, 84, 66, "#5c7480") + s("M70 219H154M112 186V252", HVIT, 5) + r(176, 204, 52, 118, GRAN) + r(56, 268, 104, 34, "#23405a", 3) + tx(108, 292, "FERRIES", { s: 20, f: HVIT }) + [...Array(46)].map((_, i) => s(`M${i * 20 + 6} ${(i * 67) % 330}l-7 26`, "#dfe8ec", 2.2, `opacity=".7"`)).join(""),
    usa: () => r(0, 0, 900, 400, "#8d5a48") + [...Array(11)].map((_, i) => s(`M0 ${20 + i * 36}H900` + [...Array(10)].map((_, j) => `M${j * 96 + (i % 2 ? 48 : 0)} ${20 + i * 36}v36`).join(""), "#7a4b3b", 3)).join("") + r(0, 300, 900, 100, "#4e3b30") + r(70, 46, 330, 170, "#f4efe1", 3) + [0, 1, 2, 3, 4].map(i => s(`M96 ${88 + i * 26}H${[360, 330, 372, 300, 350][i]}`, "#a9a08a", 4)).join("") + r(96, 58, 150, 14, FAG) + bakrygg(570, 250, 1.35, { haar: "#1d1614", kl: "#d59a2c", hud: "#7d5238", knute: true }) + r(60, 316, 780, 84, "#8f6840", 4) + r(60, 316, 780, 10, "#b08656", 4) + tlf(220, 314, 1, "#b4442f") + r(700, 262, 100, 56, "#26333b", 4),
    nigeria: () => r(0, 0, 900, 400, "#2b2442") + [...Array(9)].map((_, i) => r(i * 100, 0, 96, 250, i % 2 ? "#372e55" : "#322a4d")).join("") + r(0, 296, 900, 104, "#1a1629") + r(336, 60, 228, 60, "#a8232f", 8) + tx(450, 104, "ON AIR", { s: 42, f: HVIT, v: 800 }) + bakrygg(300, 262, 1.25, { haar: "#151011", kl: "#1f8a5f", hud: "#6a4430", hs: true }) + g(560, 210, 1, s("M150 120V20L40 -20", "#8a93a0", 9) + r(-30, -40, 78, 44, "#12161c", 20) + s("M-16 -40V4M0 -40V4M16 -40V4", "#5a6470", 3)) + r(480, 296, 380, 104, "#3b4657", 5) + [...Array(9)].map((_, i) => r(506 + i * 38, 312, 12, 72, "#1c2430", 4) + r(500 + i * 38, 326 + (i * 23) % 40, 24, 14, ["#e8b13c", "#d0dbe2"][i % 2], 3)).join(""),
    jamaica: () => r(0, 0, 900, 400, "#7cc0cf") + p("M0 170Q170 60 360 130T700 90T900 140V240H0Z", "#4f8f72") + r(0, 226, 900, 174, "#c9b48a") + r(0, 300, 900, 100, "#77736c") + s("M20 350H880", "#e8dfc6", 6, `stroke-dasharray="46 34"`) + palme(92, 298, 1.7) + palme(830, 296, 1.4) + r(180, 112, 250, 178, "#f0cf62") + r(166, 100, 278, 20, "#c2492f") + r(212, 158, 96, 70, "#3b5a66") + r(336, 158, 64, 132, "#2b6285") + r(196, 240, 128, 34, HVIT, 3) + tx(260, 264, "TAXI", { s: 27, f: BLEKK }) + g(640, 330, 1.2, p("M-150 0V-34Q-146 -48 -100 -52L-66 -88H50L92 -52Q146 -48 150 -26V0Z", "#e9e4d6") + p("M-54 -54L-34 -78H-2V-54Z M10 -54V-78H42L70 -54Z", "#3b5a66") + r(-150, -34, 300, 9, "#c2492f") + c(-92, 2, 24, "#23282d") + c(92, 2, 24, "#23282d") + c(-92, 2, 10, "#b9c0c4") + c(92, 2, 10, "#b9c0c4")),
    india: () => r(0, 0, 900, 400, "#dfe3da") + r(0, 296, 900, 104, "#8b7a63") + r(60, 34, 780, 116, "#17212a", 4) + [0, 1, 2].map(i => tx(90, 72 + i * 32, ["12657   MAIL        22.45   ON TIME", "16526   EXPRESS   23.10   LATE 40 MIN", "12028   EXPRESS   23.25   ON TIME"][i], { s: 24, a: "start", f: i === 1 ? "#f2a63b" : "#e6d36b", v: 650 })).join("") + r(110, 178, 680, 146, "#b98a4e", 4) + r(110, 178, 680, 14, "#8f6630") + r(150, 204, 600, 82, "#cfe0e4", 3) + s("M350 204V286M550 204V286", "#8f6630", 8) + g(450, 238, .66, p("M-60 74Q-60 20 0 14Q60 20 60 74Z", "#2b6285") + r(-10, -4, 20, 24, "#99683f") + c(0, -28, 26, "#a5714d") + p("M-27 -26Q-28 -58 0 -58Q28 -58 27 -26Q18 -44 0 -44Q-18 -44 -27 -26Z", "#1c1614") + s("M-28 -30Q-28 -62 0 -62Q28 -62 28 -30", "#1c262d", 5) + r(-33, -36, 10, 22, "#1c262d", 4)) + r(380, 300, 140, 24, HVIT, 3) + tx(450, 319, "ENQUIRY", { s: 20 }),
    singapore: () => r(0, 0, 900, 400, "#c7d9cf") + [...Array(8)].map((_, i) => r(20 + i * 112, 0, 96, 92, "#e9ece4") + r(34 + i * 112, 20, 30, 40, "#8fa7a6") + r(72 + i * 112, 20, 30, 40, "#a9bdba")).join("") + r(0, 92, 900, 40, "#b4442f") + tx(450, 122, "KEYS  ·  WATCHES  ·  REPAIRS", { s: 29, f: HVIT }) + r(0, 132, 900, 268, "#6b7f7b") + [...Array(26)].map((_, i) => g(60 + (i % 13) * 62, 158 + Math.floor(i / 13) * 66, .8, c(0, 0, 12, "none", `stroke="${i % 3 ? "#d9b45a" : "#dfe5e8"}" stroke-width="6"`) + r(-3, 12, 6, 34, i % 3 ? "#d9b45a" : "#dfe5e8") + r(3, 32, 9, 5, i % 3 ? "#d9b45a" : "#dfe5e8"))).join("") + r(0, 300, 900, 100, "#46403a") + r(0, 300, 900, 10, "#6b6157") + bakrygg(250, 290, 1.05, { haar: "#23201f", kl: "#e4e0d5", hud: "#d9a983" }) + tlf(560, 304, 1, "#2f6b5e") + r(700, 256, 120, 48, "#e8e1d0", 4) + c(740, 280, 15, "#5a6872") + s("M740 280V270M740 280H748", HVIT, 3),
    australia: () => r(0, 0, 900, 400, "#e6c08a") + r(0, 0, 900, 210, "#9cc6d6") + c(760, 66, 34, "#fbe9b2") + r(0, 210, 900, 190, "#c98a52") + r(130, 96, 560, 236, "#a9b6b4") + [...Array(28)].map((_, i) => s(`M${140 + i * 20} 100V330`, "#93a19f", 3)).join("") + p("M104 104L410 34L716 104Z", "#7f3a26") + r(420, 156, 200, 176, "#33291f") + r(440, 176, 160, 156, "#4b3a29") + r(180, 170, 170, 84, HVIT, 3) + tx(265, 206, "THE", { s: 25 }) + tx(265, 238, "WORKSHOP", { s: 25 }) + r(450, 262, 140, 12, "#c9a273") + r(456, 274, 9, 58, "#c9a273") + r(574, 274, 9, 58, "#c9a273") + g(500, 262, 1, r(-20, -30, 60, 30, "#b4442f", 4) + s("M-10 -30V-46H30V-30", "#5a6872", 5)) + g(790, 334, 1, s("M0 0V-150", "#8a7a66", 12) + s("M0 -90L-40 -140M0 -110L36 -160", "#8a7a66", 8) + [[-44, -150, 34], [38, -170, 40], [0, -186, 42]].map(([a, b, R]) => el(a, b, R, R * .55, "#7b9360")).join(""))
  };
  const TVALT = { irland: "Et kjøkken i Irland. En hånd ligger på et gammelt telefonapparat ved siden av en tekanne. Ansiktet er ikke med i bildet.", skottland: "En liten fergekai i Skottland i regnvær. Fergen ligger ute på sjøen.", usa: "En kvinne med ryggen til ved en telefon foran en oppslagstavle i Philadelphia.", nigeria: "Et radiostudio i Lagos med skiltet ON AIR. Programlederen sitter med ryggen til.", jamaica: "En drosjesentral i Jamaica med en drosje på veien utenfor.", india: "Skranken for opplysning på en jernbanestasjon i India, under en tavle med togtider.", singapore: "En liten bod i Singapore som reparerer klokker og lager nøkler.", australia: "Et verksted av bølgeblikk i en liten australsk by." };
  // Et bilde fra episoden med undertekst. l: linjene. kursiv: linjenummer som står i kursiv
  const tv = (sted, l = [], { kursiv = [], kode = "", alt = "", s: st = 36, tom = 0 } = {}) => { const n = l.length + tom, Y = 372 - (n - 1) * 46; return fig(900, 400, TV[sted]() + (n ? r(0, Y - 52, 900, 400 - Y + 52, "#0b1014", 0, `opacity=".5"`) : "") + l.map((t, i) => { const z = Math.min(st, 850 / bredde(t, 1)); const k = kursiv.includes(i) ? ` font-style="italic"` : ""; return tx(450, Y + i * 46, t, { s: z, f: "#0b1014", v: 650, u: `stroke="#0b1014" stroke-width="6" stroke-linejoin="round"${k}` }) + tx(450, Y + i * 46, t, { s: z, f: HVIT, v: 650, u: k }); }).join("") + [...Array(tom)].map((_, i) => s(`M250 ${Y + (l.length + i) * 46 - 8}H650`, HVIT, 3, `stroke-dasharray="3 12"`)).join("") + (kode ? r(16, 14, 24 + bredde(kode, 22) * 1.02, 34, "#0b1014", 4, `opacity=".72"`) + tx(28, 38, kode, { s: 22, a: "start", f: HVIT, v: 600 }) : ""), alt || TVALT[sted] + (l.length ? ` Underteksten er: ${l.join(" / ")}` : "")); };
  // Måleren: tegn per linje mot 42, og tegn per sekund mot grensa. Alt regnes ut her
  const maal = (l, sek, { grense = 20, tittel = "" } = {}) => { const n = l.map(t => [...t].length), sum = n.reduce((a, b) => a + b, 0), cps = sum / sek, H = 40 + (tittel ? 34 : 0) + l.length * 84 + 92; let y = 24 + (tittel ? 34 : 0); const skal = 880 / 1000; return fig(900, H, r(0, 0, 900, H, BUNN) + (tittel ? tx(22, 38, tittel, { s: 22, a: "start", v: 800, f: GRAA }) : "") + l.map((t, i) => { const Y = y + i * 84, over = n[i] > 42; return tx(22, Y + 24, t, { s: Math.min(27, 730 / bredde(t, 1)), a: "start", v: 600 }) + tx(878, Y + 24, `${n[i]} / 42`, { s: 23, a: "end", v: 800, f: over ? "#a8322a" : GRAN }) + r(22, Y + 38, 856, 16, LYSGRAA, 3) + r(22, Y + 38, Math.min(856, 856 * n[i] / 42), 16, over ? "#a8322a" : GRAN, 3); }).join("") + (() => { const Y = y + l.length * 84, m = 30, ok = cps <= grense; return tx(22, Y + 22, `${String(sek).replace(/\.0$/, "")} seconds`, { s: 23, a: "start", v: 700 }) + tx(878, Y + 22, `${sum} characters in ${sek} s = ${cps.toFixed(1)} per second (limit ${grense})`, { s: 23, a: "end", v: 700, f: ok ? GRAN : "#a8322a" }) + r(22, Y + 36, 856, 16, LYSGRAA, 3) + r(22, Y + 36, Math.min(856, 856 * cps / m), 16, ok ? GRAN : "#a8322a", 3) + s(`M${22 + 856 * grense / m} ${Y + 30}V${Y + 58}`, BLEKK, 4); })(), `${l.map((t, i) => `${t}: ${n[i]} av 42 tegn`).join(". ")}. ${sum} tegn på ${sek} sekunder er ${cps.toFixed(1)} tegn i sekundet. Grensa er ${grense}.`); };
  // Utskrift av lyden med tidskoder. l: [[tid, hvem, tekst], …], tekst i hakeparentes blir grå
  const utskrift = (tittel, l, { bunn = "#f7f9fa" } = {}) => `<div style="border:1.6px solid ${NATT};border-radius:.25em;background:${bunn};color:${BLEKK};overflow:hidden"><p style="margin:0;background:${NATT};color:#fff;padding:.32em 1em;${HODE};font-weight:750;font-size:.94em">${T(en(tittel))}</p><div style="padding:.45em 1em .6em">${l.map(([k, n, t]) => `<div style="display:flex;gap:.8em;margin:.2em 0;line-height:1.42;break-inside:avoid"><span style="flex:none;width:4.7em;${HODE};font-size:.78em;padding-top:.22em;color:#5a6872;font-variant-numeric:tabular-nums">${k}</span><span style="flex:1">${n ? `<b style="${HODE};font-size:.84em;color:#8f1d4d">${n}</b> ` : ""}${t ? T(en(t)).replace(/\[[^\]]*\]/g, m => `<span style="color:#5a6872">${m}</span>`) : ""}</span></div>`).join("")}</div></div>`;
  // Forsøk på samme replikk. l: [[[linje1, linje2], hvem, merknad, "ok" | ""], …]
  const forsok = l => `<div style="display:grid;gap:.55em;width:100%">${l.map(([li, hvem, m, ok]) => `<div style="display:flex;flex-wrap:wrap;gap:.3em 1.1em;break-inside:avoid;align-items:center"><div style="flex:1 1 16em;background:#10181e;color:#fff;border-radius:.2em;padding:.5em .8em;text-align:center;${HODE};font-weight:600;line-height:1.35">${li.map(q => T(en(q))).join("<br>")}</div><div style="flex:1 1 14em;font-size:.88em;line-height:1.4;border-left:4px solid ${ok ? GRAN : RUST};padding-left:.8em"><b style="${HODE}">${hvem}</b><br>${T(e(m))}</div></div>`).join("")}</div>`;

  /* ---------- Sceneriet som åpner hvert kapittel, 900 x 330 ---------- */
  const lampe = (x, y, k = 1) => g(x, y, k, r(-26, -6, 52, 6, "#33454f", 2) + s("M0 -6L-18 -64L20 -104", "#33454f", 5) + p("M4 -118L52 -96L34 -66L-4 -96Z", FAG));
  const lydbolge = (x, y, b, n, f, fro, hoyde = 40, tyst = []) => { const t = tilf(fro); return [...Array(n)].map((_, i) => { const u = i / n, stille = tyst.some(([a, z]) => u >= a && u < z), h = stille ? 3 : 6 + t() * hoyde * (.45 + .55 * Math.abs(Math.sin(i * .31))); return r(x + i * b / n, y - h / 2, b / n * .62, h, f, 2); }).join(""); };
  const SCENE = {
    1: () => r(0, 0, 900, 330, "#31425a") + [...Array(26)].map((_, i) => c((i * 137) % 900, (i * 53) % 130, 1.8, "#c9d5e2")).join("") + r(0, 286, 900, 44, "#dfe6ea") + [[0, 170, "#4b4a58", 96], [170, 190, "#6b4f45", 40], [640, 260, "#4a5566", 70]].map(([x, b, f, y]) => r(x, y, b, 330 - y - 44, f) + r(x, y - 8, b, 12, "#e8eef1", 5) + [...Array(6)].map((_, i) => r(x + 22 + (i % 3) * (b / 3.2), y + 30 + Math.floor(i / 3) * 62, 26, 34, i === 4 ? "#f2cf7a" : "#2c3646", 2)).join("")).join("") + r(360, 34, 280, 252, "#c9b18b") + r(352, 26, 296, 14, "#eef3f5", 5) + [[392, 1], [512, 2]].map(([x, n]) => r(x, 66, 96, 84, "#fbe3a4", 2) + klipp(`<rect x="${x}" y="66" width="96" height="84"/>`, (n === 1 ? r(x + 40, 104, 52, 34, "#26333b", 3) + r(x + 45, 109, 42, 24, "#8fb4c4") + folk(x + 24, 140, .72, { kl: "#4a6a5c", haar: "#7a6a58" }) : folk(x + 30, 140, .72, { kl: "#7b3f55", haar: "#2a1d18" }) + folk(x + 72, 142, .68, { kl: "#2b6285", haar: "#231d1c", hud: "#d9a983", hs: true })) + s(`M${x + 48} 66V150`, HVIT, 4)) + r(x, 66, 96, 84, "none", 2, `stroke="#ffffff" stroke-width="7"`)).join("") + r(372, 170, 256, 34, "#23405a", 3) + tx(500, 195, "LÅSESMED", { s: 23, f: HVIT }) + r(388, 214, 120, 72, "#5c7480", 2) + [0, 1, 2, 3].map(i => g(408 + i * 26, 234, .52, c(0, 0, 12, "none", `stroke="#e0b04c" stroke-width="6"`) + r(-3, 12, 6, 34, "#e0b04c") + r(3, 34, 9, 6, "#e0b04c"))).join("") + r(540, 214, 64, 72, "#4a3527", 2) + c(594, 252, 3.5, "#e0b04c") + g(676, 176, 1, s("M-36 0H-8", "#26333b", 5) + c(12, 0, 16, "none", `stroke="#e0b04c" stroke-width="8"`) + r(8, 16, 8, 46, "#e0b04c") + r(16, 46, 14, 8, "#e0b04c")) + [...Array(40)].map((_, i) => c((i * 89) % 900, (i * 71) % 300, 2.6, HVIT, `opacity=".8"`)).join("") + g(120, 288, 1, s("M0 0V-120Q0 -138 20 -138H34", "#26333b", 6) + p("M26 -140H50L58 -124H18Z", "#f7dd90")),
    2: () => r(0, 0, 900, 330, "#1a242b") + r(24, 18, 852, 294, "#222f38", 6) + klipp(`<rect x="40" y="32" width="252" height="112"/>`, g(40, 32, .28, TV.irland())) + r(40, 32, 252, 112, "none", 0, `stroke="#4d626e" stroke-width="3"`) + r(312, 32, 546, 112, "#17202a", 3) + [0, 1, 2, 3].map(i => tx(330, 58 + i * 25, ["01   I'll put you on to himself.", "02   He's not long in.", "03   You'll have to wait, so.", "04   …"][i], { s: 20, a: "start", v: 500, f: i === 3 ? "#f3b7cc" : "#cfdbe1" })).join("") + [160, 214, 268].map((y, i) => r(40, y, 818, 44, "#2b3a45", 3)).join("") + lydbolge(48, 182, 802, 130, "#7fb0c2", 5, 34, [[.2, .24], [.47, .52], [.78, .86]]) + [[52, 146], [226, 178], [436, 118], [566, 136], [736, 78]].map(([x, b], i) => r(x, 220, b, 32, i === 4 ? FAG : "#5b7f6c", 3)).join("") + [[52, 146], [226, 178], [436, 118], [566, 136]].map(([x, b]) => r(x, 274, b, 32, "#a9803b", 3)).join("") + s("M782 150V312", "#ffffff", 3) + p("M774 146H790L782 158Z", HVIT),
    3: () => r(0, 0, 900, 330, "#8f979b") + r(0, 0, 900, 150, "#a5abad") + p("M330 210V70H352V120H420V52H446V120H620L660 164H880V250H330Z", "#2a3238") + [...Array(9)].map((_, i) => c(470 + i * 44, 196, 9, "#f2cf7a")).join("") + r(420, 28, 30, 30, "#2a3238") + el(470, 20, 60, 14, "#c6caca", `opacity=".8"`) + el(560, 8, 80, 12, "#c6caca", `opacity=".6"`) + r(0, 246, 900, 84, "#4e5558") + s("M0 250H900", "#6b7376", 5) + [...Array(13)].map((_, i) => { const x = 30 + i * 36, y = 300 - (i % 3) * 10; return g(x, y, .92, p("M-22 40Q-24 -6 0 -10Q24 -6 22 40Z", ["#1f262a", "#2c3438", "#262d2f"][i % 3]) + c(0, -22, 11, "#c7a88f") + p("M-15 -26Q-12 -38 0 -38Q12 -38 15 -26L20 -24H-20Z", "#1b2124")); }).join("") + g(560, 292, 1.15, p("M-26 46Q-26 -8 0 -12Q26 -8 26 46Z", "#6b2f46") + c(0, -26, 13, "#e3c2a6") + p("M-22 -30Q-14 -48 0 -46Q14 -48 22 -30Z", "#3a2430")) + s("M520 276H880M540 276V326M610 276V326M680 276V326M750 276V326M820 276V326", "#22292d", 7) + r(0, 0, 900, 330, "#c9cdcc", 0, `opacity=".2"`),
    4: () => r(0, 0, 900, 330, "#4a3423") + r(40, 18, 820, 236, "#6f4d31", 6) + r(54, 32, 792, 208, "#2b2623", 3) + [...Array(8)].map((_, i) => { const x = 104 + i * 99; return r(x - 38, 46, 76, 30, "#efe6cc", 2) + tx(x, 67, ["IRL", "SCO", "USA", "NGA", "JAM", "IND", "SGP", "AUS"][i], { s: 20 }) + c(x, 104, 15, "#c9a55a") + c(x, 104, 7, "#141210") + c(x, 152, 9, i === 0 ? "#f2674b" : "#5b2d25") + c(x, 200, 15, "#c9a55a") + c(x, 200, 7, "#141210"); }).join("") + [[104, 104, 302, 200, "#b4442f"], [401, 104, 599, 200, "#2f7f8f"], [698, 104, 203, 200, "#d0a03a"], [797, 104, 500, 200, "#5b8f66"]].map(([a, b, x, y, f]) => s(`M${a} ${b}C${a} ${b + 190} ${x} ${y + 120} ${x} ${y}`, f, 7) + c(a, b, 9, "#d9dde0") + c(x, y, 9, "#d9dde0")).join("") + r(0, 262, 900, 68, "#8a5f3c") + r(0, 262, 900, 8, "#a87b52") + [...Array(8)].map((_, i) => r(98 + i * 99, 282, 12, 34, "#c9a55a", 5) + c(104 + i * 99, 282, 9, ["#b4442f", "#2f7f8f", "#d0a03a", "#5b8f66"][i % 4])).join(""),
    5: () => r(0, 0, 900, 330, "#cbb796") + r(0, 0, 900, 330, "#b99b72") + [...Array(8)].map((_, i) => s(`M0 ${24 + i * 42}Q450 ${14 + i * 42} 900 ${28 + i * 42}`, "#a88a61", 3)).join("") + [[90, 36, -6], [250, 24, 3], [420, 40, -2]].map(([x, y, v], n) => g(x, y, 1, r(0, 0, 196, 266, "#fffdf6", 1, `stroke="#c9bfa4" stroke-width="1.6"`) + r(18, 18, 100 + n * 14, 11, n === 2 ? FAG : NATT) + [...Array(12)].map((_, i) => s(`M18 ${52 + i * 17}H${[176, 168, 178, 120, 172, 176, 160, 90, 174, 168, 176, 130][i]}`, "#a9b2b7", 3)).join("") + (n === 1 ? s("M14 86H180M14 154H120", FAG, 3) : "") + (n === 2 ? tx(150, 250, "✓", { s: 34, f: GRAN }) : ""), { snu: v })).join("") + g(720, 118, 1, s("M-62 30Q-66 -58 0 -58Q66 -58 62 30", "#1c262d", 12) + r(-84, 10, 34, 62, "#1c262d", 12) + r(50, 10, 34, 62, "#1c262d", 12) + s("M66 72Q90 140 30 150T-60 190", "#1c262d", 4)) + g(700, 262, 1, r(-90, -50, 180, 108, "#f6efdd", 3, `stroke="#b9ad8c" stroke-width="2"`) + s("M-90 -50L0 16L90 -50", "#b9ad8c", 3) + r(52, -40, 28, 34, GRAN, 1), { snu: 5 }) + kopp(850, 300, 1.2),
    6: () => r(0, 0, 900, 330, "#3c4a52") + r(96, 26, 420, 206, "#e0a56a") + r(96, 26, 420, 90, "#7f93a6") + c(330, 142, 26, "#fbe6b0") + r(96, 148, 420, 84, "#4b6a7a") + s("M250 164H410M276 180H384M296 196H364", "#f3d7a0", 4) + p("M96 160Q150 120 220 156L240 160H96Z", "#33454f") + s("M306 26V232M96 124H516", "#e9e2d0", 7) + r(90, 20, 432, 218, "none", 0, `stroke="#e9e2d0" stroke-width="13"`) + r(0, 264, 900, 66, "#6f4d31") + r(0, 264, 900, 8, "#8f6840") + tlf(690, 268, .95, "#1f2b33") + g(560, 290, .9, p("M-46 -52Q-52 0 -34 4H34Q52 0 46 -52Z", "#b4552f") + el(0, -52, 46, 10, "#8f4122") + s("M46 -36Q80 -40 74 -8", "#b4552f", 9) + p("M-44 -30L-82 -52L-70 -8Z", "#b4552f")) + kopp(828, 300, 1) + r(596, 60, 220, 120, "#f4efe1", 3) + tx(706, 98, "THE EVENING LINE", { s: 21 }) + s("M620 122H790M620 144H760", "#a9a08a", 4) + g(180, 310, 1, r(-60, -18, 120, 14, "#2b6285", 2) + r(-54, -32, 108, 14, "#b0245f", 2))
  };
  const ALT = { 1: "En gate i en norsk småby en vinterkveld. Over en låsesmed lyser det i to rom der noen sitter foran skjermer.", 2: "Skjermbildet i et program for undertekster: et bilde fra et kjøkken, en liste med replikker, en lydbølge og klosser for engelsk og norsk tekst.", 3: "En kai i tåke. Et stort skip ligger ved kaia, og en kvinne i rødt står for seg selv ved et rekkverk.", 4: "Et gammelt sentralbord med ledninger mellom hull merket med åtte land.", 5: "Et skrivebord sett ovenfra med tre utkast, hodetelefoner og et brev.", 6: "Et rom ved havet i solnedgang. Telefonen ligger på bordet ved siden av en tekanne." };
  const scene = n => fig(900, 330, SCENE[n](), ALT[n]);
  const HODE = "font-family:var(--bhode)";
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
  const HAAND = `font-family="'Kildeserif',Georgia,serif" font-style="italic"`;
  // Kart
  const kartet = (navn, o) => F.kart(navn, o);

  /* ---------- Tekst ---------- */
  // Engelske linjer får {en:…} av seg selv. I norske linjer blir <engelsk> til {en:engelsk}, i kursiv når det står inne i linja
  const ENG = /\b(the|of|and|is|are|was|were|to|a|an|in|you|your|that|it|he|she|they|we|this|with|for|not|what|who|how|why|which|don't|do|did|has|have|be|on|at|by|as|or|if|but|than|from|word|one|write|say|read)\b/gi, NOR = /\b(og|ikke|er|det|som|til|av|jeg|på|med|du|den|de|å|en|et|når|eller|men|fra|har|kan|skal|ord|uttale|norsk|engelsk|hva|være|noe|noen|brukes|betyr|her)\b/gi;
  const norsk = t => { const u = t.replace(/<[^<>]*>/g, ""), a = (u.match(ENG) || []).length, b = (u.match(NOR) || []).length; return b > a || (a === 0 && b === 0 && /[æøåÆØÅ]/.test(u)); };
  const PRE = /^(\s*(?:[a-h]\) |- |\d+\. |### |> )?)([\s\S]*?)(\s*)$/;
  const eDel = d => {
    if (d.includes("<")) { const no = /[a-zæøå]{2}/i.test(d.replace(/<[^<>]+>|\/[^/ ]+\/|For example:/g, "").replace(/^\s*(?:[a-h]\)|- |\d+\. )/, "")); return d.replace(/<([^<>]+)>/g, (m, t, i) => { const fet = (d.slice(0, i).match(/\*\*/g) || []).length % 2, sitat = /[«“]$/.test(d.slice(0, i)); return no && !fet && !sitat ? `*{en:${t}}*` : `{en:${t}}`; }); }
    const m = PRE.exec(d); return !m || !/[a-z]{2}|\bI\b/i.test(m[2]) || /[{}]/.test(m[2]) || norsk(m[2]) ? d : `${m[1]}{en:${m[2]}}${m[3]}`;
  };
  const e = t => typeof t !== "string" ? t : t.split("\n").map(l => l.split(/(?=(?:^|\s)[a-h]\) )/).map(eDel).join("")).join("\n");
  const en = t => /[<{]/.test(t) ? t.replace(/<([^<>]+)>/g, "{en:$1}") : `{en:${t}}`;
  const boks = (inni, { bunn = "#fffdf6", kant = NATT, x = "" } = {}) => `<div style="border:1.6px solid ${kant};border-radius:.25em;background:${bunn};color:${BLEKK};padding:.75em 1.1em .85em;break-inside:avoid;${x}">${inni}</div>`;
  // Ordhjelpen står til høyre for teksten, i biter, så en lang tekst kan fortsette på neste side
  const ordRad = q => { const [a, b] = q.split("=").map(z => z.trim()); return `<div style="margin:.26em 0 0;padding-left:.8em;text-indent:-.8em;break-inside:avoid"><b>${T(`{en:${a}}`)}</b> ${T(norsk(b) ? b : en(b))}</div>`; };
  const ORDH = []; // alle ordhjelpene, til kontroll av ordlista
  const ordhjelp = (o, { tittel = "Word help", bred = false } = {}) => { ORDH.push(o); const l = o.split(";").map(ordRad), stil = `background:var(--kort);border-left:3px solid var(--f);font-size:.82em;line-height:1.36;${HODE}`, hode = `<b style="color:var(--fs)">${tittel}</b>`;
    if (bred) return `<style>.b-les:has(.e12bred)>p{max-width:none}</style><div class="e12bred" style="columns:3 9em;column-gap:1.4em;margin:0 0 .9em;padding:.5em .8em .6em;${stil}">${hode}${l.join("")}</div>`;
    const n = 5, biter = []; for (let i = 0; i < l.length; i += n) biter.push(l.slice(i, i + n)); if (biter.length > 1 && biter[biter.length - 1].length < 2) biter[biter.length - 2].push(...biter.pop());
    return `<style>.b-fig:has(>.e12ord){break-inside:auto}.b-les:has(.e12ord){display:flow-root}.b-les>h4,.b-les>.b-av,.b-les>.b-fig:has(.e12ord){break-after:avoid}</style>` + biter.map((q, i) => `<div class="e12ord" style="float:right;clear:right;width:min(12.2em,44%);margin:${i ? "0" : ".1em"} 0 ${i === biter.length - 1 ? ".8em" : "0"} 1.3em;padding:${i ? "0" : ".5em"} .8em ${i === biter.length - 1 ? ".6em" : "0"};break-inside:avoid;${stil}">${i ? "" : hode}${q.join("")}</div>`).join(""); };
  const avsn = t => t.trim().split(/\n\s*\n/).map(a => { const l = a.trim().split("\n").map(z => z.trim()); return /^(- |\d+\. )/.test(l[0]) ? l.map(z => z.replace(/^(- |\d+\. )(.*)$/, "$1{en:$2}")).join("\n") : /^###/.test(l[0]) ? l.join(" ").replace(/^### (.*)$/, "### {en:$1}") : `{en:${l.join(" ")}}`; }).join("\n\n");
  const Les = (tittel, av, tekst, ord, { f = "", bred, dikt } = {}) => { const t = dikt ? tekst.trim().split(/\n\s*\n/).map(v => v.split("\n").map(l => `{en:${l.trim()}}`).join("\n")).join("\n\n") : avsn(tekst), l = t.split("\n\n"), hT = l.reduce((n, a) => n + Math.ceil(a.length / 52) + .45, 0) * 1.65, hO = ord ? ord.split(";").reduce((n, a) => n + .2 + Math.ceil(a.length / 25), 1.4) * 1.12 + 1.4 : 0; return { les: `{en:${tittel}}`, av: av && e(av), f: f + (ord ? ordhjelp(ord, { bred: bred === undefined ? hO > hT * .8 : bred }) : "") || undefined, tekst: t, ...(dikt ? { dikt: true } : {}) }; };
  // En del av fortellingen, med dag, sted og utkast øverst
  const Del = (tittel, dag, merke, tekst, ord, x = {}) => Les(tittel, "", tekst, ord, { ...x, f: `<p style="margin:0 0 .8em;${HODE};font-size:.86em;font-weight:650;color:var(--fs);display:flex;flex-wrap:wrap;gap:0 1.4em;border-bottom:1.4px solid var(--strek);padding-bottom:.35em"><span>${T(`{en:${dag}}`)}</span><span style="margin-left:auto">${T(`{en:${merke}}`)}</span></p>` + (x.f || "") });
  const Spm = (...l) => ({ tenk: (l[0] && typeof l[0] === "string" ? l.shift() : "Check your understanding.") + l.map(([q], i) => `\n\n${l.length > 1 ? "abcdefgh"[i] + ") " : ""}${q}`).join(""), svar: l.map(([, a], i) => (l.length > 1 ? "abcdefgh"[i] + ") " : "") + a).join(" ") });
  const epost = ({ fra, til, emne, dato, tekst }) => ({ f: boks(`<div style="border-bottom:1.4px solid ${GRAA};margin:0 0 .6em;padding:0 0 .4em;font-size:.86em;${HODE}">${[["From", fra], ["To", til], ["Date", dato], ["Subject", emne]].filter(x => x[1]).map(([a, b]) => `<p style="margin:0;line-height:1.45"><span style="display:inline-block;min-width:4.6em;color:#566074">${a}:</span><b>${T(en(b))}</b></p>`).join("")}</div>${tekst.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .55em">${a.trim().split("\n").map(q => T(en(q.trim()))).join("<br>")}</p>`).join("")}`, { bunn: "#f7f9fa", kant: "#8a979e" }) });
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
  // Ordbokoppslag slik det står trykt. l: linjer med tekst
  const oppslag = (ord, lyd, l, { under = "", tom = false } = {}) => `<div style="border-left:4px solid ${FAG};background:var(--kort);padding:.6em 1.1em .7em;break-inside:avoid"><p style="margin:0"><b style="font-size:1.25em">${ord}</b>${lyd ? ` <span style="font-size:.95em">${lyd}</span>` : ""}</p>${l.map(q => `<p style="margin:.18em 0 0">${T(en(q))}</p>`).join("")}${tom ? `<div style="height:1.5em"></div><p style="margin:0;color:var(--svak)"><b>left</b>, <i>adj.</i> …</p>` : ""}${under ? `<p style="margin:.5em 0 0;${HODE};font-size:.82em;color:var(--svak)">${T(en(under))}</p>` : ""}</div>`;
  // Maskinskrevet notat
  const MASKIN = "font-family:'Courier New',Courier,monospace";
  const notat = (linjene, { bunn = "#fbf6e8" } = {}) => `<div style="border:1.4px solid #c9bfa4;background:${bunn};color:#23282c;padding:.8em 1.1em .9em;${MASKIN};font-size:.92em;line-height:1.5;break-inside:avoid;overflow-wrap:anywhere">${linjene.map(q => q === "" ? `<div style="height:.7em"></div>` : Array.isArray(q) ? `<p style="margin:0;padding-left:2.4em;text-indent:-2.4em">${T(en(q[0]))}</p>` : `<p style="margin:0">${T(en(q))}</p>`).join("")}</div>`;
  // Samme innhold i tre registre: [[navn, tekst, farge], …]
  const tre = l => `<div style="display:grid;gap:.6em;width:100%">${l.map(([n, t, f]) => `<div style="border-left:6px solid ${f};background:var(--kort);padding:.5em 1em .6em;break-inside:avoid"><p style="margin:0;${HODE};font-weight:750;font-size:.86em;color:var(--fs)">${T(en(n))}</p><p style="margin:.15em 0 0">${T(en(t))}</p></div>`).join("")}</div>`;
  // Slektstre for ord. l: [[ord, språk, x, y, farge], …], strek: [[fra, til], …]
  const slekt = (l, strek, { h = 330, alt = "" } = {}) => fig(900, h, r(0, 0, 900, h, BUNN) + strek.map(([a, b, st]) => { const [, , x1, y1] = l[a], [, , x2, y2] = l[b]; return s(`M${x1} ${y1 + 34}C${x1} ${(y1 + y2) / 2 + 20} ${x2} ${(y1 + y2) / 2 - 10} ${x2} ${y2 - 40}`, GRAA, 3.4, st ? `stroke-dasharray="3 9"` : ""); }).join("") + l.map(([o, sp, x, y, f]) => { const w = Math.max(110, bredde(o, 25) + 26, bredde(sp, 18) + 20); return r(x - w / 2, y - 36, w, 70, f, 6) + tx(x, y - 5, o, { s: 25, f: [HVIT, LYSGRAA, KREM, GULL].includes(f) ? BLEKK : HVIT }) + tx(x, y + 21, sp, { s: 18, v: 500, f: [HVIT, LYSGRAA, KREM, GULL].includes(f) ? BLEKK : HVIT }); }).join(""), alt || l.map(q => `${q[0]} (${q[1]})`).join(", "));
  // Spenningskurve. l: [[navn, x 0–1, y 0–1, linje under], …]
  const bue = (l, { h = 330, alt = "" } = {}) => { const pk = l.map(([n, x, y, u]) => [60 + x * 780, h - 70 - y * (h - 150), n, u]); return fig(900, h, r(0, 0, 900, h, BUNN) + s(`M40 ${h - 46}H870`, LYSGRAA, 3) + s("M" + pk.map(([x, y], i) => i ? `C${rd((pk[i - 1][0] + x) / 2)} ${rd(pk[i - 1][1])} ${rd((pk[i - 1][0] + x) / 2)} ${rd(y)} ${rd(x)} ${rd(y)}` : `${rd(x)} ${rd(y)}`).join(""), FAG, 6) + pk.map(([x, y, n, u], i) => { const a = i === 0 ? "start" : i === pk.length - 1 ? "end" : "middle", X = i === 0 ? x - 16 : i === pk.length - 1 ? x + 16 : x; const ned = i === pk.length - 1 && pk[i - 1][1] < y; return c(x, y, 10, FAG) + tx(X, ned ? y + 36 : y - 22, n, { s: 22, a, v: 750 }) + (u ? linjer(X, y + (ned ? 60 : 34), brekk(u, 210, 18), { s: 18, a, v: 500, f: GRAA, mellom: 22 }) : ""); }).join(""), alt || "En spenningskurve: " + l.map(q => q[0]).join(", ")); };
  // Pyramide eller trapp av korte linjer brukes som sammendrag: [[stikkord, forklaring, farge], …]
  const trapp = (l, { alt = "" } = {}) => fig(900, l.length * 58 + 20, r(0, 0, 900, l.length * 58 + 20, BUNN) + l.map(([t, u, f], i) => r(10 + i * 14, 12 + i * 58, 236, 48, f, 5) + tx(128 + i * 14, 44 + i * 58, t, { s: Math.min(24, 220 / bredde(t, 1)), f: f === GULL ? BLEKK : HVIT }) + tx(262 + i * 14, 44 + i * 58, u, { s: Math.min(22, (620 - i * 14) / bredde(u, 1)), a: "start", v: 500 })).join(""), alt || l.map(q => q[0] + ": " + q[1]).join(". "));

  /* ---------- Oppgaver ---------- */
  const O = (grad, sp, svar, x = {}) => ({ grad, sp, svar, ...x });
  const W = (grad, sp, eks, x = {}) => ({ grad, sp, svar: "For example: " + eks, ...x });
  const rens = h => h.replace(/<span[^>]*lang="en"[^>]*>((?:[^<]|<\/?b>)*)<\/span>/g, (m, t) => `{en:${t.replace(/<\/?b>/g, "**")}}`).replace(/<\/?b>/g, "**").replace(/<[^>]*>/g, "").replace(/&quot;/g, "\u201d").replace(/&amp;/g, "&").trim();
  const PO = (grad, sp, type, o, x = {}) => { const [h, sv] = PAPIR[type]({ type, trinn: 12, ...o }, tilfeldig(sp.length * 137 + grad * 19 + (x.fro || 0)), 12); return { grad, sp, f: (x.fig || "") + h, svar: rens(sv), ...(x.bred ? { bred: true } : {}) }; };
  const Par = (grad, sp, l, x) => PO(grad, sp, "par", { par: l.map(q => q.map(e)) }, x);
  const Sorter = (grad, sp, k, x) => PO(grad, sp, "sorter", { kurver: Object.keys(k).map(e), ting: Object.values(k).flatMap((l, i) => l.map(w => [e(w), i])) }, x);
  const Rekke = (grad, sp, l, x) => PO(grad, sp, "rekke", { svar: l.map(e) }, x);
  // De faste boksene
  const Feil = (feil, rett, x = {}) => ({ feil, rett, navn: "A common mistake", ...x }), Regel = (regel, x = {}) => ({ regel, navn: "In short", ...x }), Note = (visste, x = {}) => ({ visste, navn: "Side note", ...x }), Gjor = (gjor, x = {}) => ({ gjor, navn: "Try it", ...x }), To = (snakk, x = {}) => ({ snakk, navn: "Talk", ...x }), Eks = (eks, los, x = {}) => ({ eks, navn: "Worked example", los: los.map(t => typeof t === "string" ? { t } : t), ...x });
  // Alt innholdet i et kapittel går gjennom denne, men ikke figurene og navnene
  const ut = x => typeof x === "string" ? e(x) : Array.isArray(x) ? x.map(ut) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, /^(f|samf|ferd|km|navn|les|av|tekst|dikt|side|stor|bred|grad|antall)$/.test(k) ? v : k === "rad" ? v.map(q => ({ ...q, t: e(q.t || "") })) : ut(v)])) : x;
  return Object.assign(V, { klar: 1, FAG, NATT, GRAA, LYSGRAA, KREM, GULL, GRAN, MOSE, HIMMEL, HAV, BLAA, RUST, LILLA, HVIT, BLEKK, TRE, BUNN, p, s, c, el, r, g, tx, linjer, FONT, SERIF, klipp, fig, mork, lys, pil, tilf, brekk, bredde, folk, palme, bolger, scene, oppslag, notat, tre, slekt, bue, trapp, kjede, felt, spalter, tidslinje, soyler, melodi, kartet, e, en, HODE, boks, ordhjelp, ORDH, Les, Del, Spm, epost, ark, merket, samtale, hoyt, sluttside, klosser, setning, trykk, skala, O, W, PO, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut, tlf, hand, kopp, bakrygg, TV, tv, maal, utskrift, forsok, lampe, lydbolge, HAAND });
};
/* ---------- Ordlista ---------- */
const ORD = Object.fromEntries(`
abide = stand, put up with
Aboriginal English = the varieties of English spoken by many Aboriginal Australians /ˌæbəˈrɪdʒənəl/
abreast = side by side
abruptness = ending something suddenly
accent = the way you pronounce a language /ˈæksənt/
account = a description of what happened
accurate = exact, without mistakes /ˈækjərət/
act = a law that has been passed by a parliament
add up = make sense
adjective = a word that describes a noun /ˈædʒɪktɪv/
admit = say that something unpleasant is true
adverb = a word that tells us how, when, where or how much
affairs = things you have to do; business
African American English = a variety with its own grammar, spoken by many Black Americans
alas = an old cry of sorrow /əˈlæs/
allegory = a story where everything stands for something else /ˈæləɡəri/
ambiguous = with more than one possible meaning /æmˈbɪɡjuəs/
anaphora = beginning several sentences with the same words /əˈnæfərə/
analogy = a comparison that explains one thing with another /əˈnælədʒi/
anguish = great pain of mind /ˈæŋɡwɪʃ/
antithesis = two opposites placed against each other /ænˈtɪθəsɪs/
APA = a system for referring to sources, used in this book
apostrophe = the sign in *it's* and *sisters'* /əˈpɒstrəfi/
appeal = ask a higher court to look at a case again
ardent = eager, passionate
argue = give reasons for an opinion; also: quarrel
aside = something said so that the other person can't hear it
assess = judge how good, true or useful something is
assume = believe without checking
astound = surprise very much
attitude = a way of feeling or thinking about something
audible = that can be heard
audience = the people who listen or watch /ˈɔːdiəns/
author = the person who has written something
aye = yes (Scottish) /aɪ/
ballad = a song or poem that tells a story
behold = see (old)
belayer = the person who controls the climber's rope /bɪˈleɪə/
bill = a proposal for a new law
billion = a thousand millions, 1,000,000,000 (Norwegian *milliard*)
bonnet = an old-fashioned hat for women
bosom = chest /ˈbʊzəm/
bough = a branch /baʊ/
bruised = hurt, with marks on the skin /bruːzd/
brute = a cruel person or animal
causation = when one thing leads to another
cease = stop /siːs/
census = an official count of the people in a country
certificate = an official paper that proves a skill /səˈtɪfɪkət/
chalice = a cup for wine in church; the cup of a flower /ˈtʃælɪs/
cinder = burnt coal
claim = something somebody says is true, without proof
clasp = hold tightly
cleft sentence = a sentence split in two to give weight to one part: *It was the kettle that …*
clumsy = awkward, not skilful /ˈklʌmzi/
clutch = hold hard
collocation = words that often stand together: *make a call* /ˌkɒləˈkeɪʃn/
colon = the sign : /ˈkəʊlən/
colony = a country ruled by another country
comma splice = two whole sentences joined by only a comma
composition = here: an artificial material
compulsory = that you must do /kəmˈpʌlsəri/
conceive = form in the mind; become pregnant with /kənˈsiːv/
concession = admitting that the other side has a point /kənˈseʃn/
conclude = end; decide after thinking
connotation = the feeling a word carries with it /ˌkɒnəˈteɪʃn/
consecrate = make holy /ˈkɒnsɪkreɪt/
consent = agree; permission
contraction = a short form such as *it's* or *can't*
convict = a person in prison for a crime /ˈkɒnvɪkt/
correlation = when two things rise or fall together /ˌkɒrəˈleɪʃn/
counterargument = an argument against your own view
court = go out with somebody you plan to marry (old); also: the place where cases are judged
court reporter = a person who writes down every word said in court
creak = make a noise like an old door
creole = a language that has grown out of several others and become a mother tongue /ˈkriːəʊl/
cretonne = heavy cotton cloth for curtains /kreˈtɒn/
crew = the people who work on a plane or ship, or on a film
cross = angry
cue = one numbered subtitle; a sign that it's somebody's turn /kjuː/
curiosity = a strange thing; also: the wish to know /ˌkjʊəriˈɒsəti/
dab = touch lightly
dangling participle = an *-ing* or *-ed* phrase that points at the wrong person
dashing = lively and stylish
defendant = the person accused in a case
dedicate = give for a special purpose
denotation = what a word means, without the feelings
detract = take away
device = a technique a writer uses to get an effect
devotion = deep love and loyalty
dialect = a variety with its own words and grammar /ˈdaɪəlekt/
directory = a book with everybody's telephone number
discourse = talk; here in *free indirect discourse*
dismay = worry and disappointment /dɪsˈmeɪ/
dismiss = tell somebody to leave their job
distress = great worry and suffering
domain loss = when a language is no longer used for certain subjects
draw lots = let chance decide
droop = hang down
drought = a long time without rain /draʊt/
dub = replace the voices in a film with voices in another language
Dutch = the language of the Netherlands
ecstasy = a state outside yourself, usually of joy /ˈekstəsi/
effect = what something does to the reader; a result
eiderdown = a thick, warm bed cover /ˈaɪdədaʊn/
elderly = old (polite)
electoral college = the people who formally elect the American president
embroidered = decorated with sewn patterns
emission = gas or other matter that is sent out into the air
emphasis = extra weight on a word /ˈemfəsɪs/
endure = last; stand something difficult
ermine = white fur, once a sign of wealth /ˈɜːmɪn/
essay = a text that tries to answer a question; from the French for *attempt*
et al. = and others (in references) /ˌet ˈæl/
euphemism = a mild expression for something unpleasant /ˈjuːfəmɪzəm/
evidence = facts that support a claim; no plural
examiner = a person who assesses an exam
exchange = here: the place where telephone lines are connected
executive order = an order from the American president that isn't a law /ɪɡˈzekjətɪv/
extended metaphor = a metaphor that goes on through a whole text
fatigue = extreme tiredness /fəˈtiːɡ/
feeble = weak
fervent = strong and sincere
flare = a light that is fired into the sky
fling = throw
flounder = struggle helplessly
formal = suited to official or serious situations
formula = a mathematical rule
frail = weak
free indirect discourse = when the narrator borrows a character's thoughts without saying *she thought*
frenzy = wild fear or excitement
frequency = the number of vibrations a second; also: a radio channel /ˈfriːkwənsi/
fumble = use your hands clumsily
giggle = laugh in a silly way
glean = gather the corn left in a field
gravely = seriously
gutter = flicker and go out, like a candle
habitual be = *be* used in African American English for what usually happens
hallow = make holy /ˈhæləʊ/
harbour = the place where boats are kept
harness = the belt a climber wears round the waist and legs
harvest = what is gathered from the fields
hedging = making a claim more careful with words like *may* and *seems*
helpline = a telephone number you can ring for help or company
hertz = a unit for frequency: vibrations a second
hesitate = stop for a moment because you're not sure /ˈhezɪteɪt/
hiss = make a long s-sound; speak in a low, angry whisper
hoarse = rough, as when you have a cold /hɔːs/
hobble = walk with difficulty
humiliation = deep shame /hjuːˌmɪliˈeɪʃn/
hyphen = the short line in *well-known* /ˈhaɪfn/
hypothesis = an idea that can be tested /haɪˈpɒθəsɪs/
imperialism = when a country rules others, or tries to /ɪmˈpɪəriəlɪzəm/
impulse = a sudden wish to act
in vain = for nothing
inaudible = that can't be heard /ɪnˈɔːdəbl/
indefinitely = with no end
inflation = when prices rise and money is worth less
insist = say something firmly and not give in
interpret = explain what something means; translate speech
invade = enter by force
invariable = the same every time
inversion = putting the verb before the subject
irony = saying one thing and meaning another /ˈaɪrəni/
irrelevant = that has nothing to do with the matter /ɪˈreləvənt/
italics = slanted letters, *like these* /ɪˈtælɪks/
jolt = a sudden shake
jury = ordinary people who decide a case in court
keen = sharp; also: eager
kettle = a pot for boiling water
label = a piece of text that says what something is
lame = unable to walk properly
lawsuit = a case that is taken to court
lean = bend your body in one direction
leading question = a question that puts the answer in somebody's mouth
lingua franca = a language used between people with different mother tongues /ˌlɪŋɡwə ˈfræŋkə/
linguist = a person who studies language /ˈlɪŋɡwɪst/
lodge = rent a room
log = notes made day by day
majority = more than half
make head or tail of = understand
manual = done by hand
maze = a place where you can't find the way
melancholy = sad /ˈmelənkəli/
metaphor = calling one thing another to show a likeness /ˈmetəfə/
minority = less than half; a smaller group
misleading = giving the wrong idea
mondegreen = a misheard line, especially from a song /ˈmɒndɪɡriːn/
mournful = very sad
muse = think deeply
narrator = the voice that tells a story /nəˈreɪtə/
native speaker = somebody who has grown up with a language
nausea = the feeling that you're going to be sick /ˈnɔːziə/
network effect = when a thing becomes more useful because more people use it
Nigerian Pidgin = a language spoken by many millions in Nigeria /ˈpɪdʒɪn/
nominalisation = turning a verb or an adjective into a noun: *decide*, *decision* /ˌnɒmɪnəlaɪˈzeɪʃn/
noun = a word for a thing, a person or an idea
odour = smell
official = decided by the authorities
outline = a plan with one line for each paragraph
outwith = outside (Scottish)
overhear = hear something that wasn't meant for you
paragraph = a part of a text with one main point
parallelism = using the same pattern several times /ˈpærəlelɪzəm/
paraphrase = say the same in your own words /ˈpærəfreɪz/
parliament = the assembly that makes the laws /ˈpɑːləmənt/
participle = a verb form such as *walking* or *walked*
patent = the right to be the only one to make something
penal servitude = prison with hard work
perch = the stick a bird sits on
perish = die, disappear
persuade = make somebody believe or do something /pəˈsweɪd/
phrase = a group of words that belong together
placebo = a pill without any active substance /pləˈsiːbəʊ/
plagiarism = using somebody else's words or ideas as your own /ˈpleɪdʒərɪzəm/
plea = an urgent request
plot = what happens in a story
porthole = a round window in a ship
prejudice = an opinion formed before you know the facts /ˈpredʒudɪs/
prepone = move to an earlier time (Indian English)
preposition = a small word such as *in*, *on* or *between*
primary source = a source from the time or the person itself
proposition = a statement, a claim
provisions = food
pun = a joke that uses two meanings of a word
quay = the place where ships are tied up /kiː/
quiver = shake slightly /ˈkwɪvə/
quotation = words taken exactly from a text or a speech
quote = use somebody's exact words
range = the area between two limits
rarely = not often
reclaim = take back, for example an insult that a group makes its own
reference = the information that lets a reader find your source
referendum = a vote on one question
register = the style that suits a situation /ˈredʒɪstə/
relish = pleasure
resolute = determined /ˈrezəluːt/
resolve = decide firmly
retell = tell again
rhetoric = the art of persuading /ˈretərɪk/
rogue = a person who behaves badly in a charming way /rəʊɡ/
root = here: the part of a word that others grow from
runway = the long strip where planes take off and land
sample = a small part that is studied
scarcely = hardly /ˈskeəsli/
schwa = the weak vowel /ə/, the most common in English /ʃwɑː/
Scots = a language spoken in Scotland, related to English
semantic prosody = the good or bad company a word usually keeps /sɪˈmæntɪk ˈprɒsədi/
semicolon = the sign ; /ˌsemiˈkəʊlən/
sentence = here also: the punishment a court decides
settlement = an agreement that ends a case
shabby = old and worn
significant = important; in statistics: unlikely to be chance
Singlish = everyday English in Singapore /ˈsɪŋɡlɪʃ/
slope = a hillside
sludge = thick mud
soap opera = a drama series with strong feelings and no end
solemn = very serious /ˈsɒləm/
speech = a talk to an audience; also: talking in general
squabble = a quarrel about small things
squander = waste
staff = the people who work in a place
standard English = the variety used in schools, news and formal writing
steam = the hot cloud from boiling water
steel man = the strongest version of the other side's argument
straw man = a weak version of the other side's argument, made to be knocked down
stress = the weight on a syllable or a word
strong form = the full pronunciation of a small word: *can* /kæn/
strut = walk proudly
subject = what a sentence is about; also: a school subject /ˈsʌbdʒɪkt/
sublime = grand and noble /səˈblaɪm/
submit = give in, obey; also: hand in
subtitle = text at the bottom of a film that shows what is said /ˈsʌbtaɪtl/
summarise = give the main points in a few words
summary = the main points, briefly
summary noun = a noun that sums up the sentence before: *this decision*
Supreme Court = the highest court in a country /suːˈpriːm/
survey = a study in which many people answer the same questions /ˈsɜːveɪ/
swap = exchange /swɒp/
syllable = a part of a word with one vowel sound /ˈsɪləbl/
tariff = a tax on imported goods /ˈtærɪf/
temporarily = for a limited time
tension = here: the feeling that something is about to happen
theory = in science: an explanation that has been tested many times /ˈθɪəri/
thesis = the main claim of an essay, in one sentence /ˈθiːsɪs/
throb = beat with pain
tidy = put in order
timetable = a list of times for trains, boats or lessons
tone = the feeling in a voice or a text
trace = follow back to the beginning; also: draw
trade = a job that needs special skills
transcript = a written version of something spoken /ˈtrænskrɪpt/
transcribe = write down what is said
treatment = medical care
tricolon = three parts of the same pattern in a row /traɪˈkəʊlən/
trillion = a thousand billions (Norwegian *billion*)
trudge = walk heavily
tumble = fall, roll
unconscious = not awake, unable to feel or think /ʌnˈkɒnʃəs/
undertaker = a person whose job is to arrange funerals
unreliable = that can't be trusted
utter = say
variable = something that can change and be measured
variety = a form of a language used by a group or in an area /vəˈraɪəti/
verdict = the decision of a jury
verify = check that something is true /ˈverɪfaɪ/
vibration = a very fast movement back and forth /vaɪˈbreɪʃn/
viewer = a person who watches
volunteer = a person who works without pay /ˌvɒlənˈtɪə/
vulnerable = easily hurt /ˈvʌlnərəbl/
wage war = fight a war
wayfarer = a traveller on foot
weak form = the short, unstressed pronunciation of a small word: *can* /kən/
wee = small (Scottish)
whiting = a cheap white fish
withhold = refuse to give
witness = a person who has seen something and tells a court about it
word family = all the words that grow from one root
wrestle = fight by holding and throwing /ˈresl/
writhe = twist in pain /raɪð/
yacht = a large, expensive boat /jɒt/
yea = yes (old) /jeɪ/
zest = enthusiasm
`.trim().split("\n").map(l => { const i = l.indexOf(" = "); return [`{en:${l.slice(0, i)}}`, `{en:${l.slice(i + 3).replace(/[ˈˌ]/g, "\u2060$&\u2060").replace(/ \/(?=\S)/g, " /\u2060")}}`]; }));
const FORSIDE = () => {
  const { r, c, p, s, g, tx, fig, klipp, TV, bredde, FAG } = verktoy();
  return fig(1000, 850, r(0, 0, 1000, 850, "#161e24") + r(50, 40, 900, 640, "#0b1014", 26) + klipp(`<rect x="86" y="76" width="828" height="568" rx="10"/>`, g(-110, 76, 1.42, TV.irland()) + r(86, 470, 828, 180, "#0b1014", 0, `opacity=".45"`))
    + tx(500, 548, "I'll let you go now.", { s: 62, f: "#0b1014", v: 650, u: `stroke="#0b1014" stroke-width="9" stroke-linejoin="round"` }) + tx(500, 548, "I'll let you go now.", { s: 62, f: "#ffffff", v: 650 }) + s("M250 606H750", "#ffffff", 5, `stroke-dasharray="4 18"`)
    + r(50, 712, 900, 104, "#222f38", 8) + [...Array(104)].map((_, i) => { const u = i / 104, h = (u > .47 && u < .62) || u > .9 ? 4 : 10 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * .6 + 1)) * 62; return r(66 + i * 8.4, 764 - h / 2, 5, h, "#7fb0c2", 2); }).join("") + s("M560 704V824", "#ffffff", 4) + p("M546 696H574L560 716Z", "#ffffff"), "En skjerm med et bilde fra et kjøkken: en hånd på et gammelt telefonapparat. Under står undertekstens første linje, I'll let you go now. Den andre linja er tom. Nederst går en lydbølge.", 1000);
};
bok("engelsk-12", {
  navn: "Engelsk 1", under: "Two Lines", fag: ["engelsk"], trinn: 12, sett: ["engelsk-e1"],
  om: "Larvik, Monday 1 February 2027. In two rooms above a locksmith's shop, four people make subtitles. They've got two lines, forty-two characters in each, and a few seconds before the picture moves on.\n\nNow they've been sent eight films about people who answer telephones, from a ferry office in Scotland to a railway enquiry desk in India. Everything has to be ready by Friday 12 March. One of the lines is only five words long. Every word in it is easy. None of them can work out what it means.\n\nYou'll follow them for six weeks, and on the way you'll learn what English 1 is about: a precise vocabulary, sentences that carry weight, short stories, poems and speeches, texts from other subjects, English in eight countries, political debates, essays, sources, a project of your own, and listening for what isn't said. The last chapter has a complete practice set for the exam, written and oral.\n\n*Listen before you write.*",
  bruk: "**The frame.** Each chapter follows one week at Two Lines, and it always contains one cue that they can't get right at once. (A *cue* is one subtitle with a number.) One of the cues follows them through the whole book. Everything you need to solve it is there before they do.\n\n**What is invented?** The office in Larvik and the people who work there, the series *Go Ahead, Caller*, everyone who appears in its eight episodes, the village of Carrowmoyle and the number called The Evening Line are made up. So are all emails, letters and transcripts, all answers from pupils, and every text marked “written for this book”. Everything else is real: laws, languages, figures, studies, writers and quotations. Figures that change have a year.\n\n**The literature.** Two short stories are printed whole: Katherine Mansfield's “Miss Brill” and James Joyce's “Eveline”. There are five poems, by John Keats, Christina Rossetti, Wilfred Owen, Paul Laurence Dunbar and Edward Thomas, two speeches, by Abraham Lincoln and Emmeline Pankhurst, and part of a sketch by Mark Twain. They're printed as they were written, with the spelling and the views of their time. Where those views need a comment, you'll find one.\n\n**Sources** are given in APA style: *(name, year)* in the text and the full entry in a list. The rules are in 5B. The limits for subtitles are the ones Netflix publishes in its open guidelines.\n\n**The boxes.** *In short* is the rule in a few lines. *A common mistake* shows something many Norwegian pupils write. *Side note* is extra. *Try it* and *Talk* are things to do, alone or with others. *Say it out loud* at the end of a chapter is good practice for the oral exam.\n\n**Word help** explains words in English, the way a dictionary does. Read the whole text first, and look afterwards. The word list at the back works in the same way.\n\n**Pronunciation** is written with the symbols you find in most dictionaries, between slashes: *hear* /hɪə/. The mark ˈ stands before the syllable with the main stress. The book shows a British pronunciation and says so when American English is different.\n\n**Spelling** is British, except in quotations. You may use British or American, but not both in the same text.\n\n**The exercises** have five levels, and the answers are at the back. *For example* means that other answers can be just as good. Where you write a longer text, you'll often find a checklist instead of an answer.\n\n### Words used in the tasks\n\n- *account for* = explain clearly what something is or why it happened\n- *analyse* = take apart, and show how it works and what effect it has\n- *assess* = judge how good, true or useful something is\n- *compare* = show likenesses and differences, point by point\n- *discuss* = look at a question from several sides before you conclude\n- *interpret* = say what something means, and show how you can see it\n- *paraphrase* = say the same in your own words\n- *reflect on* = think aloud, with questions and with your own experience",
  ord: ORD, verktoy,
  forside: () => FORSIDE()
}, () => []);
}
