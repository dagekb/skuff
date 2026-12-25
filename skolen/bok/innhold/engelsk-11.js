/* Engelsk VG1: «The Word Desk». Du er ny lærling i redaksjonen til The Aire Dictionary of English i Leeds (oppdiktet) og følger ett ord, «lefrum», fra mandag 6. september til fredag 15. oktober 2027. Da stenger høstoppdateringen, og ordet skal inn eller ut.
   Dette er ikke en gåte, men en bevissak: Hvert kapittel åpner med mappa slik den står (funn på en tidslinje, fire prøver og en foreløpig definisjon). Fortellingen står i dokumenter: e-poster, referat, båndutskrift, manus, notater.
   LØSNINGEN (ikke røp den i titler, ordliste, figurer, innledninger eller på baksiden før kapittel 8):
   a) «lefrum» = «lef' room» («leave room»), slitt sammen i talen på øya St Averil i Karibia (oppdiktet). Betydning: en plass som holdes av til en som kanskje ennå kommer, ved bordet, på benken eller i båten. IKKE for de døde. Det siste avgjøres av lappen fra 1971.
   b) FELLA: Notatet av 14. november 1977 fra Hubert Crossley (redaktør) ber om ELLEVE oppdiktede ord som skal avsløre kopister. Den maskinskrevne lista av 16. november har TOLV. Lista er merket HC/vj. vj = Verna Joseph, maskinskriver, født på St Averil 3. mars 1946, til Leeds august 1958 (12), ansatt september 1968 (22), pensjonist mars 2006 (60), død 4. oktober 2019 (73).
      Hun hadde levert ordet på en lapp 9. mars 1971; den ble avvist 16. mars: «No printed evidence. Spoken only.» I 1977 la hun sitt eget ord inn blant de falske, med en falsk betydning («a narrow strip of land left unploughed at the edge of a field»), og ba setteren om en blank linje under oppslaget (side 412).
      Hint: den blanke linja (kap. 1, 2, 5) · «My daughter look for it in the dictionary. It not in there» på båndet (kap. 3; taleren er Vernas mor Pearl, født 20. juni 1911, 62 år i 1974) · elleve mot tolv og HC/vj (kap. 5) · de som bruker ordet levende, kan ikke ha lært det av fella, for der står en annen betydning (kap. 6).
   c) KJEDE A (kopier av fella): Aire 1978 (2. utg. 1989, tatt ut ved digitaliseringen 1996) → Calder's Concise 1983 → kryssord 1994 → ordlistenettsted 2009. Alle sier «strip of land».
      KJEDE B (levende bruk): reiseboka «Eighteen Months in St Averil» (Edmund Tull, 1889, «leffrum», misforstår) · St Averil Gazette torsdag 20. september 1934 («lef' room» i en båt) · lappen 1971 · båndet 18. mai 1974 · filmen «Quay Lane» (2019, manus Dionne Clarke, mormor fra St Averil) · spillet «Nine Benches» (8. november 2024, av Kit Joseph, 32 år i 2027, Vernas barnebarn) · forum 2026 · skolen i Halifax 2027 (én elev har det fra oldemora, ikke fra spillet).
      I tillegg en nettliste (2025) og en KI-tjeneste som finner på latinsk opphav.
   d) SLUTTEN: Ordet har stått i boka siden 1978, bare med feil betydning. Setteren spør om den blanke linja under oppslaget. «Leave it,» sier Bronagh. Det er også ordet selv.
   Folkene (alle er funnet på): Bronagh Quinn (58, Newry i Nord-Irland, sjefredaktør, «Evidence, please.»), Ikenna Obi (34, Enugu i Nigeria, nye ord), Ngaire Rewi (41, Rotorua i New Zealand, uttale og opphav, snakker māori), Deepa Menon (29, Kochi i India, korpus og KI), Winnie Sorensen (63, Duluth i Minnesota, leser og samler belegg), Colleen Fraser (lærer i Halifax, Nova Scotia).
   Ukene: 1: 6. sept (kap. 1) · 2: 13. sept (kap. 2) · 3: 20. sept (kap. 3) · 4: 27. sept (kap. 4) · 5: 4. okt (kap. 5 og 6) · 6: 11.–15. okt (kap. 7 og 8).
   Alt er på engelsk. ut() setter {en:…} rundt engelske linjer av seg selv; i norske linjer markeres engelsk med <…>. Ordforklaringene er også på engelsk, som i en ordbok. */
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
  let nr = 0; const klipp = (form, inni) => { const id = "e11k" + (++nr); return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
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

  /* ---------- Sceneriet som åpner hvert kapittel, 900 x 330 ---------- */
  const skuffer = (x, y, kol, rad, aapen = -1) => [...Array(kol * rad)].map((_, i) => { const a = x + (i % kol) * 74, b = y + Math.floor(i / kol) * 40; return i === aapen ? r(a, b, 70, 36, "#5b3f28", 2) : r(a, b, 70, 36, "#b98a5a", 2, `stroke="#8f6840" stroke-width="1.6"`) + r(a + 17, b + 7, 36, 12, "#f6efdd", 1) + c(a + 35, b + 27, 3.4, "#e0b04c"); }).join("");
  const lapp = (x, y, k, v = 0, f = "#fffdf6", n = 4) => g(x, y, k, r(0, 0, 84, 56, f, 1, `stroke="#c9bfa4" stroke-width="1.4"`) + r(7, 7, 30, 6, NATT) + [...Array(n)].map((_, i) => s(`M8 ${22 + i * 9}H${[74, 66, 72, 40][i % 4]}`, "#a9b2b7", 2.4)).join(""), { snu: v });
  const lampe = (x, y, k = 1) => g(x, y, k, r(-26, -6, 52, 6, "#33454f", 2) + s("M0 -6L-18 -64L20 -104", "#33454f", 5) + p("M4 -118L52 -96L34 -66L-4 -96Z", GRAN));
  const kolonne = (x, y, b, n, fro, merk = -1) => { const t = tilf(fro); let u = "", Y = y; for (let i = 0; i < n; i++) { const l = 1 + Math.floor(t() * 3); if (i === merk) { u += r(x - 8, Y - 13, b + 16, 74, "#fbe3ec") + tx(x, Y + 8, "lefrum", { s: 23, a: "start", v: 700, font: SERIF, f: FAG }) + s(`M${x + 84} ${Y + 1}H${x + b}M${x} ${Y + 16}H${x + b * .72}`, "#8d979c", 3.4); Y += 88; continue; } u += r(x, Y - 4, 34 + t() * 30, 8, "#3b4a53") + s(`M${x + 74} ${Y}H${x + b}` + [...Array(l)].map((_, j) => `M${x + 8} ${Y + 14 + j * 13}H${rd(x + b * (j === l - 1 ? .3 + t() * .5 : 1))}`).join(""), "#a3adb2", 3.2); Y += 22 + l * 13; } return u; };
  const baat = (x, y, k, folkene = [], f = "#7a4b34") => g(x, y, k, folkene.map((m, i) => m ? c(-84 + i * 28, -34, 8, "#2a2f36") + p(`M${-95 + i * 28} -4Q${-95 + i * 28} -26 ${-84 + i * 28} -26Q${-73 + i * 28} -26 ${-73 + i * 28} -4Z`, "#2a2f36") : "").join("") + p("M-128 -12H128Q112 18 88 20H-86Q-114 16 -128 -12Z", f) + s("M-124 -6H124", "#e2c9a2", 3));
  const palme = (x, y, k = 1) => g(x, y, k, s("M0 0Q8 -40 2 -78", "#7a5c3e", 6) + [[-36, -88], [-30, -66], [38, -90], [34, -64], [2, -112]].map(([a, b]) => s(`M2 -78Q${a * .5} ${b - 12} ${a} ${b + 10}`, "#3f6b4a", 6)).join(""));
  const bolger = (x1, x2, y, f, n = 6, fro = 3, h = 44) => { const t = tilf(fro); return [...Array(n)].map(() => { const x = x1 + t() * (x2 - x1 - 60), yy = y + t() * h; return s(`M${rd(x)} ${rd(yy)}q9 -6 18 0t18 0t18 0`, f, 2.4); }).join(""); };
  const fabrikk = (x, y, b, h, l = "#e9d8a6") => r(x, y - h, b, h, "#94513c") + r(x, y - h, b, 5, "#6f3a2a") + [...Array(Math.floor((h - 14) / 27) * Math.floor(b / 25))].map((_, i) => { const n = Math.floor(b / 25); return r(x + 8 + (i % n) * 25, y - h + 14 + Math.floor(i / n) * 27, 12, 16, l, 1); }).join("");
  const SCENE = {
    1: () => r(0, 0, 900, 330, "#e4ddcd") + r(36, 28, 330, 176, "#cddbe1") + fabrikk(60, 172, 118, 92) + r(196, 62, 17, 110, "#7d4431") + fabrikk(226, 172, 116, 66) + r(36, 170, 330, 34, "#7d9aa5") + bolger(40, 360, 178, "#a9bfc7", 5, 4, 18) + s("M201 28V204M36 112H366", HVIT, 6) + r(30, 22, 342, 188, "none", 2, `stroke="#ffffff" stroke-width="11"`) + r(468, 16, 396, 252, "#8f6840", 3) + skuffer(478, 26, 5, 6, 12) + g(626, 106, 1, r(-6, 0, 82, 42, "#a87b4e", 2) + [0, 1, 2, 3].map(i => r(2 + i * 4, -26 + i * 7, 64, 30, ["#fffdf6", "#f3e3ea", "#fffdf6", "#eef2f4"][i], 1, `stroke="#c9bfa4" stroke-width="1.4"`)).join("") + r(-6, 12, 82, 34, "#c39a68", 2) + r(16, 20, 38, 13, "#f6efdd", 1) + tx(35, 31, "Le", { s: 13, v: 800 })) + r(0, 252, 900, 78, "#7a5636") + r(0, 252, 900, 7, "#94704a") + lampe(80, 268, 1.08) + lapp(170, 262, 1, -5) + lapp(212, 272, 1, 4, "#f3e3ea") + g(420, 268, 1, r(-78, -92, 156, 92, "#26333b", 5) + r(-71, -85, 142, 78, "#dce6ea") + [[-36, -58, "#e8c9ae", "#c9c4ba", GRAN], [36, -58, "#6b4430", "#1d1815", RUST], [-36, -20, "#a5714d", "#2a1c14", LILLA], [36, -20, "#8f5d3d", "#1b1513", BLAA]].map(([x, yy, hud, haar, kl]) => g(x, yy, 1, klipp(`<rect x="-34" y="-25" width="68" height="36"/>`, r(-34, -25, 68, 36, "#f3f6f7") + folk(0, 0, .56, { hud, haar, kl })))).join("") + p("M-96 0H96L104 10H-104Z", "#5a6872")) + g(760, 292, 1, r(-22, -34, 40, 34, HVIT, 4) + s("M18 -26Q34 -24 32 -14Q30 -6 18 -8", HVIT, 5) + el(-2, -34, 20, 5, "#4a2f1f")),
    2: () => r(0, 0, 900, 330, "#6a4b32") + p("M70 26Q260 6 450 34Q640 6 830 26V330H70Z", "#fdfaf0") + p("M450 34Q420 20 390 18V330H450Z", "#e9e3d2") + p("M450 34Q470 24 492 20V330H450Z", "#f4efe1") + s("M450 34V330", "#cfc6b0", 3) + tx(110, 66, "leeward", { s: 21, a: "start", v: 700, font: SERIF }) + tx(792, 66, "412", { s: 21, a: "end", v: 700, font: SERIF }) + s("M106 78H400M500 78H794", "#3b4a53", 1.6) + kolonne(110, 104, 132, 7, 5) + kolonne(264, 104, 132, 7, 13) + kolonne(506, 104, 132, 7, 23) + kolonne(660, 104, 132, 7, 31, 2) + g(716, 196, 1, c(0, 0, 84, "none", `stroke="#33454f" stroke-width="11"`) + s("M60 60L150 146", "#7a4b34", 20)),
    3: () => r(0, 0, 900, 330, "#26333b") + [...Array(75)].map((_, i) => { const h = 8 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * .73 + 1)) * 78 * (1 - Math.abs(i - 37) / 56); return r(6 + i * 12, 54 - h / 2, 6, h, i > 34 && i < 41 ? "#e58bae" : "#4d626e", 3); }).join("") + r(150, 108, 600, 222, "#8a6a4a", 10) + r(168, 124, 564, 206, "#c9ced0", 6) + [300, 600].map((x, i) => c(x, 214, 80, "#5c4a3c") + c(x, 214, 80, "none", `stroke="#eef1f2" stroke-width="7"`) + c(x, 214, i ? 58 : 34, "#c9ced0") + [0, 60, 120].map(v => g(x, 214, 1, r(-78, -8, 156, 16, "#eef1f2", 4), { snu: v + i * 20 })).join("") + c(x, 214, 17, "#33454f") + c(x, 214, 6, "#c9ced0")).join("") + s("M330 288Q380 312 418 306H482Q520 312 570 288", "#5c4a3c", 4) + r(414, 288, 72, 34, "#33454f", 4) + r(400, 142, 100, 44, "#fffdf6", 2) + tx(450, 161, "18 May 1974", { s: 15 }) + tx(450, 178, "Leeds", { s: 15, v: 500 }) + s("M700 150V200", "#8a979e", 10) + c(700, 160, 9, FAG),
    4: () => r(0, 0, 900, 330, "#14191d") + r(150, 16, 600, 222, "#2b4653", 2) + p("M150 16H750V96Q450 130 150 90Z", "#8ba0a6") + p("M150 100Q300 74 420 104T750 92V130H150Z", "#50707b") + r(150, 126, 600, 112, "#31525f") + bolger(160, 740, 142, "#6d8d98", 12, 8, 84) + baat(450, 196, 1.3, [1, 1, 1, 1, 0, 1, 1], "#5b3a2a") + p("M150 16H300V238H150Z", "#000000", `opacity=".12"`) + p("M0 250H900V330H0Z", "#0d1114") + [...Array(12)].map((_, i) => { const x = 38 + i * 75; return c(x, 268, 21, "#232b31") + p(`M${x - 34} 330Q${x - 34} 288 ${x} 288Q${x + 34} 288 ${x + 34} 330Z`, "#232b31"); }).join("") + p("M440 330L300 16H600L460 330Z", "#ffffff", `opacity=".045"`),
    5: () => r(0, 0, 900, 330, "#d5cbb8") + r(0, 236, 900, 94, "#7a5636") + r(0, 236, 900, 7, "#94704a") + g(330, 262, 1, r(-128, -240, 256, 196, "#fffdf6", 1, `stroke="#c9bfa4" stroke-width="2"`) + s("M-108 -216H-10", NATT, 6) + [...Array(12)].map((_, i) => r(-108, -200 + i * 11.6, 7, 7, i === 11 ? FAG : RUST) + s(`M-92 ${-196 + i * 11.6}h${[52, 64, 44, 58, 70, 48, 62, 54, 66, 46, 60, 50][i]}M${-6} ${-196 + i * 11.6}h${[94, 80, 102, 88, 70, 98, 84, 92, 76, 100, 86, 96][i]}`, "#9aa5ab", 3)).join("") + r(-160, -58, 320, 30, "#33454f", 8) + p("M-150 -30H150L186 46H-186Z", "#3d525e") + [0, 1, 2].map(i => [...Array(10)].map((_, j) => c(-130 + j * 29 + i * 5 - i * 6, -12 + i * 20, 8.5, "#e8ecee")).join("")).join("") + r(-70, 46 - 8, 140, 0, HVIT)) + lapp(620, 214, 1.5, 6, "#fffdf6") + g(760, 262, 1, s("M-44 0Q-44 -30 -14 -30H40Q60 -30 60 -12T40 6H-8Q-22 6 -22 -8T-6 -20H36", "#8a979e", 5)) + r(560, 262, 90, 14, "#b0245f", 2) + r(556, 276, 98, 14, "#2f5d4a", 2) + r(564, 290, 86, 14, "#2b6285", 2),
    6: () => r(0, 0, 900, 330, "#8a6a4a") + [...Array(9)].map((_, i) => s(`M0 ${20 + i * 38}Q450 ${10 + i * 38} 900 ${24 + i * 38}`, "#7d5f41", 3)).join("") + [[110, 30, -5, 0], [330, 22, 2, 1], [560, 36, 7, 2]].map(([x, y, v, n]) => g(x, y, 1, r(0, 0, 230, 300, "#fffdf6", 1, `stroke="#c9bfa4" stroke-width="1.6"`) + tx(20, 36, ["Draft 1", "Draft 2", "Draft 3"][n], { s: 20, a: "start", v: 800, f: FAG }) + [...Array(14)].map((_, i) => s(`M20 ${60 + i * 17}H${[204, 196, 208, 130, 200, 206, 190, 96, 204, 198, 206, 150, 202, 180][i]}`, "#a9b2b7", 3)).join("") + (n < 2 ? [2, 5, 6, 9].slice(0, n ? 2 : 4).map(i => s(`M16 ${60 + i * 17}H${n ? 120 : 200}`, FAG, 3.4)).join("") + s("M150 128Q176 108 206 116", FAG, 3) : ""), { snu: v })).join("") + g(836, 250, 1, s("M0 0L-90 -110", GULL, 13) + p("M6 8L-8 6L6 -8Z", "#33454f")) + g(74, 256, 1, c(0, 0, 40, HVIT) + c(0, 0, 32, "#4a2f1f") + s("M34 -20Q62 -26 56 0", HVIT, 9)),
    7: () => r(0, 0, 900, 330, "#d6e6e6") + c(724, 66, 30, "#fdf3cf") + p("M0 176Q110 60 250 116T520 92Q640 60 740 128T900 150V200H0Z", "#7fa07a") + p("M0 190Q160 126 330 160T640 152T900 176V210H0Z", "#5f8a62") + [...Array(26)].map((_, i) => s(`M${60 + i * 20} ${186 - (i % 3) * 5}v-12`, "#a9bd74", 4)).join("") + r(0, 196, 900, 134, "#4f8ea0") + bolger(10, 890, 212, "#8fbcc8", 20, 9, 106) + [[96, "#e9d8a6"], [150, "#c96f55"], [206, "#f3efe4"], [262, "#7fa8b5"], [640, "#e9d8a6"], [700, "#f3efe4"]].map(([x, f]) => r(x, 166, 42, 34, f) + p(`M${x - 5} 168L${x + 21} 146L${x + 47} 168Z`, "#7a4b34") + r(x + 16, 180, 10, 20, "#5a6872")).join("") + palme(74, 200, .8) + palme(320, 198, .95) + palme(780, 200, .9) + r(330, 206, 210, 8, "#8a7458") + [340, 400, 460, 520].map(x => r(x, 212, 7, 34, "#6f5c45")).join("") + baat(660, 276, .8, [1, 1, 0, 1, 0, 0, 0], "#b0245f") + baat(170, 288, .9, [0, 0, 1, 0, 1, 0, 0], "#2b6285"),
    8: () => r(0, 0, 900, 330, "#22323f") + r(40, 26, 250, 170, "#31475a") + fabrikk(60, 176, 104, 88, "#f2cf7a") + fabrikk(186, 176, 90, 64, "#f2cf7a") + r(40, 172, 250, 24, "#3d586c") + s("M165 26V196M40 108H290", "#dfe5e8", 6) + r(34, 20, 262, 182, "none", 2, `stroke="#dfe5e8" stroke-width="10"`) + r(0, 268, 900, 62, "#5b3f28") + g(590, 282, 1, r(-230, -262, 460, 246, "#10181d", 10) + r(-218, -250, 436, 222, "#fdfcf7") + klipp(`<rect x="-218" y="-250" width="436" height="222"/>`, kolonne(-198, -224, 186, 8, 41)) + s("M0 -240V-36", "#dcd6c6", 2) + kolonne(18, -224, 186, 3, 57) + s("M18 -92H18", FAG, 3) + r(16, -118, 3, 30, FAG) + r(-40, -18, 80, 10, "#10181d") + r(-86, -8, 172, 9, "#10181d", 3)) + lampe(250, 284, 1) + lapp(100, 268, .9, -4) + lapp(150, 276, .9, 5)
  };
  const ALT = { 1: "Ordbokredaksjonen: en vegg med små kortskuffer, der én står åpen med lapper i. Utenfor vinduet ligger gamle fabrikker ved ei elv.", 2: "En åpen ordbok på side 412. Et forstørrelsesglass ligger over oppslaget lefrum.", 3: "En gammel båndopptaker med to spoler, merket Leeds, 18 May 1974.", 4: "En kinosal. På lerretet ror noen mennesker en båt i skumringen.", 5: "En skrivemaskin med et ark der det står en liste med tolv linjer.", 6: "Tre utkast ligger på et bord. Det første har mange røde strøk, det siste ingen.", 7: "En liten karibisk havn med trebåter, palmer og hus i ulike farger.", 8: "Redaksjonen en høstkveld. På skjermen står en ordbokside som ikke er ferdig." };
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
    if (bred) return `<style>.b-les:has(.e11bred)>p{max-width:none}</style><div class="e11bred" style="columns:3 9em;column-gap:1.4em;margin:0 0 .9em;padding:.5em .8em .6em;${stil}">${hode}${l.join("")}</div>`;
    const n = 5, biter = []; for (let i = 0; i < l.length; i += n) biter.push(l.slice(i, i + n)); if (biter.length > 1 && biter[biter.length - 1].length < 2) biter[biter.length - 2].push(...biter.pop());
    return `<style>.b-fig:has(>.e11ord){break-inside:auto}.b-les:has(.e11ord){display:flow-root}.b-les>h4,.b-les>.b-av,.b-les>.b-fig:has(.e11ord){break-after:avoid}</style>` + biter.map((q, i) => `<div class="e11ord" style="float:right;clear:right;width:min(12.2em,44%);margin:${i ? "0" : ".1em"} 0 ${i === biter.length - 1 ? ".8em" : "0"} 1.3em;padding:${i ? "0" : ".5em"} .8em ${i === biter.length - 1 ? ".6em" : "0"};break-inside:avoid;${stil}">${i ? "" : hode}${q.join("")}</div>`).join(""); };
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

  /* ---------- Mappa: funnene på en tidslinje, fire prøver og en foreløpig definisjon ---------- */
  // Hvert funn: [år, rad (0 stripe av land, 1 noe tomt, 2 uklart), fra kapittel, til kapittel, faller bort i kapittel, antall]
  const FUNN = [[2026.5, 2, 2, 9, 0, 2], [2025, 1, 2, 4], [1978, 0, 3, 9, 6], [1983, 0, 3, 9, 6], [1994, 0, 3, 9, 6], [2009, 0, 3, 9, 6], [1974, 2, 4, 9], [2019, 1, 5, 9], [2024.5, 1, 5, 9, 0, 2], [1889, 1, 8, 9], [1934, 1, 8, 9]];
  const PROVE = { 1: [0, 0, 0, 0], 2: [1, 1, 0, 0], 3: [1, 2, 3, 2], 4: [1, 2, 3, 1], 5: [2, 2, 3, 1], 6: [1, 1, 0, 0], 7: [2, 2, 2, 2], 8: [2, 3, 3, 2] };
  const sak = (n, dag, def) => { const X = a => 214 + (a - 1880) * 4.25, rad = ["strip of land", "something empty", "not clear"].map((q, i) => FUNN.some(z => z[1] === i && z[2] <= n) ? q : "?"), F0 = [GULL, BLAA, GRAA], l = FUNN.filter(q => q[2] <= n && n <= q[3]), P = PROVE[n]; return fig(900, 372, r(0, 0, 900, 372, "#e3d5b6") + tx(18, 25, "LEFRUM", { s: 23, a: "start", v: 800, f: FAG }) + tx(880, 26, dag, { s: 21, a: "end", v: 650, f: GRAA }) + r(12, 42, 876, 318, "#fffdf6", 4)
    + rad.map((t, i) => tx(200, 84 + i * 54, t, { s: 21, a: "end", v: 700, f: mork(F0[i], i ? 0 : .35) }) + s(`M214 ${77 + i * 54}H872`, LYSGRAA, 3)).join("") + [1880, 1900, 1920, 1940, 1960, 1980, 2000, 2020].map(a => s(`M${X(a)} 60V206`, "#ece4d2", 2) + tx(X(a), 226, a, { s: 19, v: 550, f: GRAA })).join("")
    + rad.map((_, i) => { let sist = -99, opp = true; return l.filter(q => q[1] === i).sort((a, b) => a[0] - b[0]).map(([a, , , , bort, ant]) => { const x = X(a), y = 77 + i * 54; opp = x - sist < 46 ? !opp : true; sist = x; const d = bort && n >= bort; return c(x, y, 11, d ? HVIT : F0[i], `stroke="${d ? GRAA : mork(F0[i], .2)}" stroke-width="2.4"`) + (d ? s(`M${x - 6} ${y - 6}L${x + 6} ${y + 6}M${x + 6} ${y - 6}L${x - 6} ${y + 6}`, GRAA, 3) : ant ? tx(x, y + 6, ant, { s: 16, f: HVIT }) : ""); }).join(""); }).join("")
    + s("M26 240H874", LYSGRAA, 2) + ["Frequency", "Spread", "Time", "Meaning"].map((t, i) => tx(26 + i * 214, 270, t, { s: 21, a: "start", v: 650 }) + [0, 1, 2].map(j => c(153 + i * 214 + j * 19, 263, 7, j < P[i] ? GRAN : HVIT, `stroke="${GRAN}" stroke-width="2.2"`)).join("")).join("")
    + r(26, 288, 848, 60, "#f5f7f8", 4) + tx(40, 325, "So far:", { s: 21, a: "start", v: 700, f: GRAA }) + tx(122, 325, def, { s: Math.min(24, 738 / bredde(def, 1)), a: "start", v: 500, font: SERIF }),
    `Mappa for lefrum, ${dag}. ${n < 2 ? "Ingen funn ennå" : "Funn på tidslinja: " + rad.map((t, i) => `${t}: ${l.filter(q => q[1] === i).map(q => Math.floor(q[0])).sort().join(", ") || "ingen"}`).join(". ")}. Foreløpig definisjon: ${def}`); };
  // Beleggslapp: ett funn av ordet i bruk. {nr, sitat, kilde, sted, dato, st (stempel)}
  const slipp = ({ nr: n, sitat, kilde, sted = "", dato = "", st = "", ord = "lefrum" }) => `<div style="border:1.4px solid #c9bfa4;border-top:7px solid ${NATT};border-radius:.15em;background:#fffdf6;color:${BLEKK};padding:.5em .9em .65em;break-inside:avoid;flex:1 1 15.5em;box-sizing:border-box;position:relative"><p style="margin:0;display:flex;justify-content:space-between;align-items:baseline"><b style="font-family:var(--bsk,inherit);font-size:1.22em">${ord}</b><span style="${HODE};font-size:.8em;color:#5a6872">${n ? "Slip " + n : ""}</span></p><p style="margin:.25em 0 .4em">${T(en(sitat))}</p><p style="margin:0;${HODE};font-size:.82em;line-height:1.4;color:#46535c">${T(en(kilde))}${sted || dato ? "<br>" + T([sted, dato].filter(Boolean).join(", ")) : ""}</p>${st ? `<p style="margin:.4em 0 0;${HODE};font-weight:800;font-size:.8em;letter-spacing:.05em;color:#a8322a;border:1.6px solid #a8322a;border-radius:.2em;display:inline-block;padding:.05em .5em">${T(en(st))}</p>` : ""}</div>`;
  const slipper = l => `<div style="display:flex;flex-wrap:wrap;gap:.8em;width:100%">${l.map(slipp).join("")}</div>`;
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
  const bue = (l, { h = 330, alt = "" } = {}) => { const pk = l.map(([n, x, y, u]) => [60 + x * 780, h - 70 - y * (h - 150), n, u]); return fig(900, h, r(0, 0, 900, h, BUNN) + s(`M40 ${h - 46}H870`, LYSGRAA, 3) + s("M" + pk.map(([x, y], i) => i ? `C${rd((pk[i - 1][0] + x) / 2)} ${rd(pk[i - 1][1])} ${rd((pk[i - 1][0] + x) / 2)} ${rd(y)} ${rd(x)} ${rd(y)}` : `${rd(x)} ${rd(y)}`).join(""), FAG, 6) + pk.map(([x, y, n, u], i) => { const a = i === 0 ? "start" : i === pk.length - 1 ? "end" : "middle", X = i === 0 ? x - 16 : i === pk.length - 1 ? x + 16 : x; return c(x, y, 10, FAG) + tx(X, y - 22, n, { s: 22, a, v: 750 }) + (u ? linjer(X, y + 34, brekk(u, 210, 18), { s: 18, a, v: 500, f: GRAA, mellom: 22 }) : ""); }).join(""), alt || "En spenningskurve: " + l.map(q => q[0]).join(", ")); };
  // Pyramide eller trapp av korte linjer brukes som sammendrag: [[stikkord, forklaring, farge], …]
  const trapp = (l, { alt = "" } = {}) => fig(900, l.length * 58 + 20, r(0, 0, 900, l.length * 58 + 20, BUNN) + l.map(([t, u, f], i) => r(10 + i * 14, 12 + i * 58, 236, 48, f, 5) + tx(128 + i * 14, 44 + i * 58, t, { s: Math.min(24, 220 / bredde(t, 1)), f: f === GULL ? BLEKK : HVIT }) + tx(262 + i * 14, 44 + i * 58, u, { s: Math.min(22, (620 - i * 14) / bredde(u, 1)), a: "start", v: 500 })).join(""), alt || l.map(q => q[0] + ": " + q[1]).join(". "));

  /* ---------- Oppgaver ---------- */
  const O = (grad, sp, svar, x = {}) => ({ grad, sp, svar, ...x });
  const W = (grad, sp, eks, x = {}) => ({ grad, sp, svar: "For example: " + eks, ...x });
  const rens = h => h.replace(/<span[^>]*lang="en"[^>]*>((?:[^<]|<\/?b>)*)<\/span>/g, (m, t) => `{en:${t.replace(/<\/?b>/g, "**")}}`).replace(/<\/?b>/g, "**").replace(/<[^>]*>/g, "").replace(/&quot;/g, "\u201d").replace(/&amp;/g, "&").trim();
  const PO = (grad, sp, type, o, x = {}) => { const [h, sv] = PAPIR[type]({ type, trinn: 11, ...o }, tilfeldig(sp.length * 137 + grad * 19 + (x.fro || 0)), 11); return { grad, sp, f: (x.fig || "") + h, svar: rens(sv), ...(x.bred ? { bred: true } : {}) }; };
  const Par = (grad, sp, l, x) => PO(grad, sp, "par", { par: l.map(q => q.map(e)) }, x);
  const Sorter = (grad, sp, k, x) => PO(grad, sp, "sorter", { kurver: Object.keys(k).map(e), ting: Object.values(k).flatMap((l, i) => l.map(w => [e(w), i])) }, x);
  const Rekke = (grad, sp, l, x) => PO(grad, sp, "rekke", { svar: l.map(e) }, x);
  // De faste boksene
  const Feil = (feil, rett, x = {}) => ({ feil, rett, navn: "A common mistake", ...x }), Regel = (regel, x = {}) => ({ regel, navn: "In short", ...x }), Note = (visste, x = {}) => ({ visste, navn: "Side note", ...x }), Gjor = (gjor, x = {}) => ({ gjor, navn: "Try it", ...x }), To = (snakk, x = {}) => ({ snakk, navn: "Talk", ...x }), Eks = (eks, los, x = {}) => ({ eks, navn: "Worked example", los: los.map(t => typeof t === "string" ? { t } : t), ...x });
  // Alt innholdet i et kapittel går gjennom denne, men ikke figurene og navnene
  const ut = x => typeof x === "string" ? e(x) : Array.isArray(x) ? x.map(ut) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, /^(f|samf|ferd|km|navn|les|av|tekst|dikt|side|stor|bred|grad|antall)$/.test(k) ? v : k === "rad" ? v.map(q => ({ ...q, t: e(q.t || "") })) : ut(v)])) : x;
  return Object.assign(V, { klar: 1, FAG, NATT, GRAA, LYSGRAA, KREM, GULL, GRAN, MOSE, HIMMEL, HAV, BLAA, RUST, LILLA, HVIT, BLEKK, TRE, BUNN, p, s, c, el, r, g, tx, linjer, FONT, SERIF, klipp, fig, mork, lys, pil, tilf, brekk, bredde, folk, lapp, skuffer, baat, palme, bolger, fabrikk, scene, sak, slipp, slipper, oppslag, notat, tre, slekt, bue, trapp, kjede, felt, spalter, tidslinje, soyler, melodi, kartet, e, en, HODE, boks, ordhjelp, ORDH, Les, Del, Spm, epost, ark, merket, samtale, hoyt, sluttside, klosser, setning, trykk, skala, O, W, PO, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut });
};
/* ---------- Ordlista ---------- */
const ORD = Object.fromEntries(`
abandon = leave for good, give up
abandonment = the loss of control; also: being left alone
abolish = end a law or a system by a formal decision
account for = explain, be the reason for
accurate = exact, without mistakes
accusation = a claim that somebody has done something wrong
acknowledge = admit that something is true or important
ad hominem = an attack on the person instead of the argument /ˌæd ˈhɒmɪnem/
admit = say that something unpleasant is true
affect = have an influence on (compare *effect*)
afflicted with = suffering from
ailment = a small illness
aisle = the open way between rows of seats /aɪl/
alliteration = several words that begin with the same sound
alligator pear = an old name for avocado
amuse = make somebody smile
analyse = examine something in detail to show how it works /ˈænəlaɪz/
analysis = a detailed examination; plural *analyses* /əˈnæləsɪs/
apartheid = the South African system that separated people by race, 1948–1994
apostrophe = the sign ’ in *it’s* and *Winnie’s* /əˈpɒstrəfi/
appear to = seem to (used when you aren't quite certain)
apprenticeship = a time when you learn a trade; here also: forced work after 1834
aquiver = shaking slightly
archive = a place where old documents are kept /ˈɑːkaɪv/
argue = give reasons for an opinion; also: quarrel
arise = get up; also: begin to exist
aspect = one side or part of something
assess = judge how good, true or useful something is
assimilation = making a group become like the majority
assume = believe something without proof
at short notice = without time to prepare
bandwagon = the idea that something is right because many people do it
behave = act in a certain way
bench = a long seat for several people
benediction = blessing
bespeak = show, be a sign of
bias = a leaning to one side that affects your judgement /ˈbaɪəs/
bilingual = speaking two languages
bishop = a leader in some churches
bog = soft, wet ground
bolt = run away suddenly
borrow = take something for a while; about words: take over from another language
bow = bend the upper part of your body forward /baʊ/
breathe in = take in with the air
briefcase = a flat case for papers
briskly = quickly and cheerfully
bustle = move in a busy way
caller = visitor
caption = the text under a picture
cemetery = a place where the dead are buried /ˈsemətri/
census = an official count of everybody in a country
cereal = breakfast food such as cornflakes
chorus = the part of a song that comes back /ˈkɔːrəs/
church sale = a sale of used things to raise money for a church
circle back = return to something later (office slang)
citation = an example of a word in real use, with source and date; also: a reference to a source
claim = say that something is true; a statement that needs evidence
clasp = hold tightly
clause = a part of a sentence with its own subject and verb
cling = hold on tightly
close-up = a shot in which one thing or face fills the picture
collocation = words that usually go together, such as *heavy rain*
colony = an area that is ruled by another country
column = one of the blocks of text on a page; also: a regular article by one writer
committee = a group chosen to decide something /kəˈmɪti/
compensation = money paid to somebody for a loss or an injustice
complaint = a statement that you aren't satisfied
compliment = a kind remark
composedly = calmly
concession = admitting that the other side has a point
conclude = decide after thinking; also: finish
concrete = possible to see or touch, not abstract
confirmation bias = noticing only what supports what you already believe
consequence = a result of something
consist of = be made up of
consistent = always the same, without contradictions
constant = happening all the time
context = the situation or text around something
contradict = say or show the opposite
convent = a building where nuns live and work
convey = show, pass on
core = the middle, the innermost part
costume = clothes for playing a role
cottage = a small, simple house
council = a group of people chosen to run a town or an area
counterargument = an argument against what you say
coursing = running fast
credible = possible to believe
cricket = an insect that sings; also: a sport
criterion = a standard that you judge by; plural *criteria* /kraɪˈtɪəriən/
crucial = extremely important /ˈkruːʃəl/
cure = make healthy
current = happening or used now
dazed = confused, as if you had been hit
decline = become smaller; also: say no politely
definitely = without doubt
delusion = a false belief
demand = how much people want something; also: ask for strongly
deny = say that something isn't true
departure = the time when a bus or train leaves
device = a technique that a writer or director uses
dewy = wet with drops in the morning
dialect = a variety of a language from one area
dialogue = conversation in a text or a film
diegetic = (about sound) that the characters can hear /ˌdaɪəˈdʒetɪk/
dilemma = a choice between two things that are equally hard
ditch = a long hole beside a road
doctorate = the highest university degree
draft = a first version of a text
due to = because of
duly = as you should, as expected
dusk = the time when it gets dark
eaves = the edges of a roof
edition = all the copies of a book that are printed at the same time
elixir = a magic drink
elusive = hard to catch or describe
empire = a group of countries ruled by one of them
encyclopedia = a work with articles about many subjects
endeavour = try; an attempt
engulf = swallow up
enjambment = when a sentence runs over the end of a line of poetry /ɪnˈdʒæmbmənt/
enslaved people = people who have been forced into slavery
entry = the text about one word in a dictionary
essay = a text in which you discuss something
establish = find out for certain; also: start, set up
estimate = a careful guess about a number
ethos = making readers trust you /ˈiːθɒs/
eventually = in the end (not *eventuelt*)
evidence = facts that show that something is true (no plural)
examine = look at carefully
examiner = a person who marks an exam
exalted = lifted up, very happy
extract = a part of a longer text
fair = a market or festival; also: just, right
fallacy = a mistake in an argument /ˈfæləsi/
false dilemma = pretending that there are only two possibilities
false friend = a word that looks like one in your language but means something else
falteringly = with a voice that shakes
fancy = imagination
final reminder = the last letter before you get into trouble for not paying
flatter = say something nice about somebody in order to please them
fluently = easily, without stopping
footnote = a small note at the bottom of the page
forestall = do something before somebody else can
formal = suitable for official or serious situations
frame = one picture in a film; also: the edges of a picture
frequency = how often something happens
furthermore = in addition
gap = an empty space
gaze = look for a long time
generalisation = a claim about a whole group
genre = a type of text, film or music /ˈʒɒnrə/
ghastly = horrible
glade = an open place in a wood
glimmer = weak, shaking light
go off = explode; also: ring (about an alarm)
gradually = little by little
grain = the direction of the lines in wood; *against the grain*: against the natural direction
gross = very great and obvious; also: disgusting
habitation = the fact that somebody lives in a place
hasten = hurry /ˈheɪsən/
hasty = too quick
headlong = very fast, without thinking
headword = the word that an entry explains
hedging = showing how certain or uncertain you are
hesitate = wait a little because you are uncertain
hive = a house for bees
hoarse = rough (about a voice)
homesick = sad because you miss home
hostess = a woman who has guests
however = but, on the other hand (often with commas)
idiom = an expression with a meaning of its own, such as *bite the bullet*
illumination = light; also: sudden understanding
imminent = about to happen
implore = beg
importunities = requests that won't stop
impose = force something on somebody
imply = suggest without saying it directly /ɪmˈplaɪ/
in passing = while walking by; also: without giving it much attention
Indigenous = being the first people in an area /ɪnˈdɪdʒənəs/
infirmity = weakness, often in old age
informal = relaxed, as between friends
injustice = something that is unfair
instance = example
intelligence = the ability to think; in older texts also: news
interpret = explain the meaning of something; also: translate aloud
interpreter = a person who translates aloud what somebody says
irony = saying or showing the opposite of what is meant or expected
isle = island /aɪl/
jumper = a warm knitted top (British; American *sweater*)
keen = sharp, awake; also: eager
kettle = a pot for boiling water
label = a short note, such as *informal*, in a dictionary; also: a piece of cloth or paper with information
labour under a delusion = believe something that's wrong
laden = carrying a lot, heavy
landlord = a person who owns a house and rents it out
lap = (of water) touch the shore softly
latchkey = the key to a front door
layer = one of several levels on top of each other
lean = bend towards something
likewise = in the same way
lingua franca = a common language for people with different first languages /ˌlɪŋɡwə ˈfræŋkə/
linguist = a person who studies languages
linnet = a small bird
logos = using reason and evidence /ˈlɒɡɒs/
loss = losing somebody or something
mackintosh = raincoat
maintain = say firmly that something is true; also: keep up
majority = more than half
margin = the empty space at the edge of a page
marsh = soft, wet ground
memorial = something that helps us to remember the dead
metaphor = saying that one thing is another, as in *peace comes dropping slow* /ˈmetəfə/
middling = neither good nor bad, in the middle
minutes = a short, neutral report from a meeting
missionary = a person who travels to spread a religion
mock = laugh at in an unkind way
moor = open, wild land
moreover = in addition (formal)
mope = be sad and do nothing
mortified = extremely embarrassed
mountweazel = an invented entry in a reference work, put there to catch copyists
multimodal = using several ways of making meaning, such as words, pictures and sound
murmur = speak very quietly
narrator = the person who tells the story /nəˈreɪtə/
neutral = not taking sides
nevertheless = in spite of this
nominalisation = making a noun of a verb, as in *decide* and *decision*
non-diegetic = (about sound) that only the audience can hear
noon = twelve o'clock in the day
nun = a woman who lives in a convent
objection = a reason against something
obvious = easy to see or understand
on behalf of = for somebody, in their place
origin = where something comes from
overdraft = owing the bank money because you've taken out more than you had
overlook = not notice
paragraph = a part of a text about one point
paraphrase = say the same in your own words and with your own structure
parish = a district with its own church
participle = a verb form such as *running* or *written*
passive = a form that hides or plays down who did it, as in *It was decided*
pathos = appealing to feelings /ˈpeɪθɒs/
peddler = somebody who sells things in the street (British spelling: pedlar)
permanent = lasting for ever
persistence = going on without giving up
persuade = make somebody agree or do something /pəˈsweɪd/
plagiarism = presenting other people's words or ideas as your own /ˈpleɪdʒərɪzəm/
plausible = likely to be true
plot = what happens in a story
pod = the case that seeds grow in
point of view = the position that something is seen from
point out = make somebody notice a fact
polish = make something shine; also: improve the last details
politician = a person who works in politics
postpone = move to a later time
precise = exact
prefix = a part added to the beginning of a word, such as *un-*
prepone = move to an earlier time (Indian English)
presently = soon (in older British texts); also: now
presumably = probably, as far as we can tell
previous = coming before
primary source = a source from somebody who was there
principal = a head teacher; also: most important
principle = a basic rule or idea
profitable = earning money
proof = something that shows for certain that it's true; also: a test page before printing
prove = show that something is certainly true /pruːv/
punctuation = commas, full stops and other signs in a text
purpose = what you want to achieve
put up with = accept something or somebody annoying
qualified = with the training you need
quotation = somebody's exact words
quote = repeat somebody's exact words
raccoon = a North American animal with a black “mask”
rebuttal = an answer that tries to show that an argument is wrong
receive = get
rectory = the priest's house
reef = rocks just under the surface of the sea
refer to = mention, or be about
reference book = a book in which you look things up
refrain = the part of a poem or song that comes back
register = the level of language that suits a situation
regret = be sorry about
relevant = having to do with the question
reliable = possible to trust
reluctant = not very willing
repression = holding feelings back; also: controlling people by force
request = ask for politely; something you ask for
research = a careful study to find new knowledge (no plural)
reservation = a table or seat that has been booked in advance
resident = somebody who lives in a place
residential school = a boarding school where Indigenous children in Canada were sent
resistance = fighting against something
result in = lead to
retell = say again what happens
reveal = show something hidden
revise = change a text in order to improve it
rill = a small stream
rubbish = nonsense, something with no value (British)
run riot = go wild
run-on sentence = two sentences joined without a full stop, a semicolon or a linking word
schwa = the weak vowel /ə/, as in the first sound of *about* /ʃwɑː/
screen = hide; also: the surface on which you see a film
secondary source = a source that builds on other sources
segregation = keeping groups of people apart by law or custom
self-assertion = standing up for yourself
self-possessed = calm and sure of yourself
sequence = the order in which things come
setting = the time and place of a story
settlement = a place where people come to live; also: the act of settling there
shot = what we see between two cuts in a film
significant = important, large enough to matter
simile = a comparison with *like* or *as* /ˈsɪməli/
single out = choose one person for special (often bad) treatment
skipper = the captain of a small boat
slippery slope = the idea that one small step must lead to disaster
sloop = a small sailing ship
snipe = a small bird that lives in wet places
speaker = the voice in a poem; also: a person who speaks
spoiler = information that gives away the ending
stanza = a group of lines in a poem /ˈstænzə/
statement = something that you say or write as a fact or an opinion
stir = move round with a spoon
strap = a leather belt, used to hit children
straw man = a weaker version of somebody's argument, made up so that it's easy to attack
stray = wander, lose your way
stress = extra force on a syllable or a word
strive = try hard
submit = hand in, send in
substitution test = putting the definition in place of the word to see if it fits
subtitles = text at the bottom of the screen in a film
subtle = hard to notice /ˈsʌtəl/
sufficient = enough
suffix = a part added to the end of a word, such as *-less*
suggest = point towards; also: propose
summarise = give the main points in fewer words
superstition = belief in signs, ghosts and bad luck
support = help, back up with evidence
syllable = a part of a word with one vowel sound /ˈsɪləbəl/
symbol = a concrete thing that also stands for an idea
tend to = usually do something, but not always
terror = great fear
theme = what a text is really about, below the plot /θiːm/
thesaurus = a dictionary of words with similar meanings /θɪˈsɔːrəs/
thesis statement = the sentence that says what your essay will argue
thorough = careful and complete /ˈθʌrə/
though = although; however /ðəʊ/
threaten = say that you will hurt somebody; be a danger to
tone = the attitude that we hear in a text
trace = follow something back to where it began
trainee = a person who is learning a job
transcript = a written version of something that has been said
treacherous = dangerous without looking it /ˈtretʃərəs/
treaty = a written agreement between countries or peoples
tribunal = a kind of court
trivial = not important
tumultuously = wildly
twilight = the light between day and night
undergo = go through
unwittingly = without knowing it
vacant = empty
vague = not clear or exact /veɪɡ/
variety = a form of a language used by a group or in an area /vəˈraɪəti/
veiled = covered, not said openly
verdict = a decision, for example in a court
voice-over = a voice in a film from somebody we can't see speaking
vowel = a sound made without closing the mouth, such as /ɪ/ or /ɑː/
ward = a part of a hospital /wɔːd/
wares = things for sale
wattles = thin branches woven together to make a wall
whereas = while, in contrast to
whirlwind = a storm that turns round and round
widespread = found in many places or among many people
withdraw = take away, stop
witness = a person who saw or heard something; see or hear it happen
wreck = a ship that has been destroyed
yard = the area outside a house
yonder = over there
`.trim().split("\n").map(l => { const i = l.indexOf(" = "); return [`{en:${l.slice(0, i)}}`, `{en:${l.slice(i + 3).replace(/[ˈˌ]/g, "\u2060$&\u2060").replace(/ \/(?=\S)/g, " /\u2060")}}`]; }));
const FORSIDE = () => {
  const { r, c, p, s, g, tx, fig, tilf, SERIF, FONT, FAG, NATT, GRAA } = verktoy();
  const kort = (x, y, b, h, f, v) => g(x, y, 1, r(0, 0, b, h, f, 4, `stroke="#c4b793" stroke-width="3"`), { snu: v });
  return fig(1000, 850, r(0, 0, 1000, 850, "#24333f") + g(0, -128, 1, [...Array(4)].map((_, i) => [...Array(3)].map((_, j) => r(-30 + j * 360, -40 + i * 150, 340, 136, "#2e4250", 8) + r(75 + j * 360, -10 + i * 150, 130, 40, "#3a5262", 4) + c(140 + j * 360, 66 + i * 150, 11, "#4a6577")).join("")).join("")
    + kort(150, 220, 700, 560, "#d9cda9", -2.4) + kort(160, 236, 690, 560, "#e6dcbd", 1.6) + kort(140, 250, 720, 560, "#efe6cc", -.7)
    + r(140, 262, 720, 560, "#fffdf6", 5, `stroke="#c4b793" stroke-width="3"`) + r(140, 262, 720, 16, FAG, 5)
    + tx(190, 420, "lefrum", { s: 134, a: "start", v: 700, font: SERIF, f: "#1c2a33" }) + tx(196, 484, "noun", { s: 40, a: "start", v: 400, font: SERIF, f: GRAA, u: `font-style="italic"` })
    + [560, 620, 680].map((y, i) => s(`M196 ${y}H${[800, 800, 520][i]}`, "#b9ad8c", 4, `stroke-dasharray="3 15"`)).join("")
    + g(640, 520, 1, r(-14, -48, 214, 66, "none", 8, `stroke="#a8322a" stroke-width="6"`) + tx(93, -3, "IN OR OUT?", { s: 32, f: "#a8322a", v: 800 }), { snu: -8 })
    + r(60, 760, 880, 240, "#a87b4e", 10) + r(60, 760, 880, 16, "#c39a68", 8) + [...Array(14)].map((_, i) => s(`M${80 + i * 62} 790q${i % 2 ? 12 : -12} 90 0 200`, "#976c42", 3, `opacity=".5"`)).join("") + r(300, 812, 400, 92, "#e0b04c", 10) + r(316, 826, 368, 64, "#fffdf6", 4) + tx(500, 873, "Lea – Lei", { s: 46, v: 700, font: SERIF, f: "#1c2a33" }) + r(440, 926, 120, 26, "#e0b04c", 13) + r(456, 932, 88, 9, "#f3d78f", 5)), "En kortskuff i ei ordbokredaksjon. På det forreste kortet står ordet lefrum, noun. Linjene for forklaringen er tomme, og et rødt stempel spør: In or out?", 1000);
};
bok("engelsk-11", {
  navn: "Engelsk VG1", under: "The Word Desk", fag: ["engelsk"], trinn: 11, sett: ["engelsk-vg1"],
  om: "Leeds, Monday 6 September 2027. The Aire Dictionary of English has a word it can't explain. Eleven pupils in Nova Scotia used it in the same week. A game has made it famous without saying what it means. An old edition of the dictionary itself says something quite different.\n\nThe autumn update closes on Friday 15 October. Before then, five editors and one trainee have to decide whether *lefrum* goes in or stays out. The trainee is you.\n\nYou'll follow the word through letters, minutes, a tape from 1974, a film, a game and some very old paper. On the way there is everything the first year of upper secondary asks for: academic language, grammar that matters, pronunciation, short stories, poems and film, arguments and sources, essays, and the long and difficult story of how English came to be spoken all over the world. The last chapter prepares you for the exam, written and oral.\n\n*Evidence, please.*",
  bruk: "**The file.** Each chapter opens with the file on one word, as it stands that morning: what has been found, how strong the evidence is, and what the word seems to mean so far. Each chapter ends *On the desk*, where the story moves on. The people at the desk notice many things. They miss a few as well.\n\n**What is invented?** The Aire Dictionary, everyone who works there, the word *lefrum*, the island of St Averil, the film *Quay Lane*, the game *Nine Benches* and all the slips, letters and tapes about the word are made up. So are texts marked “written for this book”. Everything else is real: other dictionaries, laws, languages, numbers, writers and quotations. Numbers that change have a year.\n\n**The boxes.** *In short* is the rule in a few lines. *A common mistake* shows something many Norwegian pupils do. *Side note* is extra. *Try it* and *Talk* are things to do, alone or together. *Say it out loud* at the end of a chapter is good practice for an oral exam.\n\n**Word help** explains words in English, the way a dictionary does. Read the whole text first. Then look. The word list at the back works in the same way.\n\n**Pronunciation** is written with the symbols you find in most dictionaries, between slashes: *word* /wɜːd/. The mark ˈ stands before the stressed syllable. Chapter 3 has a key to the symbols. The book shows a British pronunciation and says so when American English is different.\n\n**Spelling** is British, except in quotations. Use British or American, but not both in one text.\n\n**The exercises** have five levels, and the answers are at the back. *For example* means that other answers can be just as good. If you use an AI tool for schoolwork, follow what your teacher and your school have decided, and say how you used it.\n\n### Words used in the tasks\n\n- *account for* = explain clearly what something is or why it happened\n- *analyse* = show how something works, part by part\n- *assess* = judge how good, true or useful something is\n- *comment on* = say what is interesting or important about something\n- *compare* = show what is similar and what is different\n- *discuss* = look at a question from several sides before you conclude\n- *elaborate on* = say more, with details and examples\n- *sum up* = give the main points, briefly, without your own opinion",
  ord: ORD, verktoy,
  forside: () => FORSIDE()
}, () => []);
}
