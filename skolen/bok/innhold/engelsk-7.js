/* Engelsk 7: «The Sixth Door». Fem elever i fem land (Team Lag) lager dataspillet «Five Doors» gjennom skoleprosjektet Level Up. Så dukker det opp en dør ingen av dem har laget.
   GÅTEN (ikke røp den før 6B): Byggeren er Solveig, mormoren til Vetle (74). Han logget inn på nettbrettet hennes 2. januar og logget aldri ut. Hun bygger mellom kvart over fem og halv sju hver morgen,
   for piksler er det samme som strikkemønster. Hun tror at spillet er et program som lærer henne engelsk, og at rettelsene til Carys kommer fra maskinen. Rommet er skolen på Teistvær, der hun hadde fem i klassen.
   Skolen ble lagt ned 20. juni 1964, sommeren før hun skulle begynne med engelsk.
   Sporene: Moth flyr mot en tom vegg (kap. 1), rosa på døra = votten til Vetle (1C), «Come again» (1D), «I have painted the door yesterday» (2B), hun retter seg etter tilbakemeldinger (2B, 2D), klokkeslettene 04.15 UTC (2C),
   «I am a pupil. I am late.» (2C), votter på ovnen og brunost (2E), «Yesterday came the boat» (3A), «The teacher learned us», «We was five pieces» og «half nine» = halv ni (3B), kontoen til Vetle (4A), nytt passord hjelper ikke (4B),
   lista over steder han har logget inn (2A).
   Datoene er for 2027 (årstallet står bare i loggen): lør 2. jan innlogging, lør 9. jan møte, man 11. jan døra, lør 16. jan lappen, ons 20. jan «yesterday», lør 23. jan loggen, ons 27. jan nøkkelhullet, lør 30. jan døra åpner seg,
   lør 6. feb samefolkets dag, ons 10. feb meldingen fra Carys, lør 13. feb krangelen, tir 16. feb låst, tor 18. feb podkast, lør 20. feb «the case so far», lør 27. feb avstemning, søn 28. feb kl. 05.15 løsningen,
   man 1. mars (St David's Day) møter laget henne, fre 12. mars frist, lør 20. mars framvisning.
   Tider: møtene er kl. 20.30 UTC på lørdager = 20.30 Caernarfon, 21.30 Harstad og Lagos, 14.30 Tahlequah, 06.00 søndag nord for Alice Springs (UTC + 9.30). USA stiller klokka 14. mars: framvisningen 12.00 UTC = 07.00 i Tahlequah, 21.30 hos Lachie.
   Folk: Vetle (12, Harstad), Carys (13, Caernarfon), Tobi (12, Lagos), Sadie (13, Tahlequah), Lachie (12, gård i Northern Territory), Ms Rao (lærer i Cardiff, leder Level Up), Ráijá (12, klassen til Vetle), Solveig (74).
   På Teistvær gikk Solveig (12), Kåre (13), Arne (10, broren hennes), Bergljot (9) og Odd (7). Læreren het Miss Dahl. Teistvær finnes bare i boka. <engelsk> i tekstene blir {en:engelsk} i ut(). */
{
const V = {};
const verktoy = () => {
  if (V.klar) return V;
  /* ---------- Farger og former ---------- */
  const NATT = "#14182e", DYP = "#252c52", LYS = "#ffcf4a", CYAN = "#1f8f86", FAG = "#b0245f", MORK = "#1d2433", GRAA = "#6d7787", KREM = "#fbf6e9", ROD = "#cf4633", GRONN = "#2f6b4c", BLAA = "#2f6fa8", LILLA = "#6c5a9c", GUL = "#e5a823", RUST = "#c4552f";
  const DORF = [null, LILLA, GUL, CYAN, RUST, BLAA, GRONN];
  const p = (d, f, x = "") => `<path d="${d}" fill="${f}" ${x}/>`, s = (d, f, w = 4, x = "") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const c = (x, y, R, f, u = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${R}" fill="${f}" ${u}/>`, el = (x, y, a, b, f, u = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${a}" ry="${b}" fill="${f}" ${u}/>`;
  const r = (x, y, b, h, f, rx = 0, u = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" ${rx ? `rx="${rx}"` : `shape-rendering="crispEdges"`} fill="${f}" ${u}/>`;
  const g = (x, y, k, inni, { snu = 0, speil = false } = {}) => `<g transform="translate(${rd(x)} ${rd(y)})${snu ? ` rotate(${snu})` : ""} scale(${speil ? -k : k} ${k})">${inni}</g>`;
  const FONT = `font-family="'Schibsted Bok',system-ui,sans-serif"`, MONO = `font-family="ui-monospace,'DejaVu Sans Mono',monospace"`;
  const tx = (x, y, t, { s = 24, f = MORK, a = "middle", v = 700, font = FONT, u = "" } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}" ${font} style="white-space:pre" ${u}>${escT(t)}</text>`;
  let nr = 0; const klipp = (form, inni) => { const id = "e7k" + (++nr); return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
  const fig = (b, h, inni, alt = "", maks, rx = 10) => F.svg(b, h, klipp(`<rect width="${b}" height="${h}" rx="${rx}"/>`, inni), { alt, maks: maks || b });
  const mork = (f, k = .82) => "#" + [1, 3, 5].map(i => Math.round(parseInt(f.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
  const lysere = (f, k = .3) => "#" + [1, 3, 5].map(i => { const q = parseInt(f.slice(i, i + 2), 16); return Math.round(q + (255 - q) * k).toString(16).padStart(2, "0"); }).join("");

  /* ---------- Piksler ---------- */
  // Et kart med ett tegn per piksel. pal: { tegn: farge }. Én bane per farge
  const px = (rader, pal, u = 8, x0 = 0, y0 = 0) => { const P = {}; rader.forEach((l, y) => { let x = 0; while (x < l.length) { const ch = l[x]; let n = 1; while (l[x + n] === ch) n++; if (pal[ch]) (P[pal[ch]] = P[pal[ch]] || []).push(`M${rd(x0 + x * u)} ${rd(y0 + y * u)}h${rd(n * u)}v${u}h${rd(-n * u)}z`); x += n; } }); return Object.entries(P).map(([f, d]) => `<path d="${d.join("")}" fill="${f}" shape-rendering="crispEdges"/>`).join(""); };
  const ANSIKT = {
    vetle: [["................", ".....HHHHHHH....", "...HHHHHHHHHH...", "..HHHHhHHHHHHH..", "..HHhHHHHhHHHH..", "..HHHSHHSHHSHH..", "..HSSSSSSSSSSH..", "..SSSESSSSESSS..", "..sSSESSSSESSs..", "...SSSSSSSSSS...", "...SSSSssSSSS...", "...SSSMMMMSSS...", "....SSSSSSSS....", "...c..ssss..c...", "..CCcCCssCCcCC..", ".CCCCcCCCCcCCCC."], { H: "#e6c06f", h: "#cda352", S: "#f5cfb2", s: "#dfae8c", E: MORK, M: "#b2574b", C: BLAA, c: "#234f7a" }],
    carys: [["................", "....HHHHHHHH....", "...HHHHHHHHHH...", "..HHHHHHHHhHHH..", "..HHHHHHhHHHHH..", "..HHHSSSSSSHHH..", "..HHSSSSSSSSHH..", "..HGGGGSSGGGGH..", "..HGEEGGGGEEGH..", "..HGGGGSSGGGGH..", "..HHSSSssSSSHH..", "..HHSSMMMMSSHH..", "..HHHSSSSSSHHH..", "..HHH.ssss.HHH..", ".CHHCCCssCCCHHC.", ".CHHCCCCCCCCHHC."], { H: "#b5532a", h: "#8f3e1d", S: "#f8d6c0", s: "#e2b196", E: MORK, G: "#2d3355", M: "#b2574b", C: LILLA }],
    tobi: [["................", "....HHHHHHHH....", "...HHHHHHHHHH...", "..HHHhHHHhHHHH..", "..HHHHHHHHHHHH..", "..HHSSSSSSSSHH..", "..HSSSSSSSSSSH..", "..SSSESSSSESSS..", "..sSSESSSSESSs..", "...SSSSSSSSSS...", "...SSSSssSSSS...", "...SSMWWWWMSS...", "....SSMMMMSS....", "......ssss......", "..CCCcCssCcCCC..", ".CCCCCcCCcCCCCC."], { H: "#1d1512", h: "#3a2a22", S: "#7a4c30", s: "#5f3921", E: "#130d0a", M: "#4b2218", W: "#ffffff", C: GUL, c: "#b8801a" }],
    sadie: [["................", "....KKKKKKKK....", "...KKKKKKKKKK...", "..KKKKKWWKKKKK..", "..KKKKKWWKKKKK..", ".kkkkkkkkkkkkkk.", "..HSSSSSSSSSSH..", "..HSSESSSSESSH..", "..HSSESSSSESSH..", "..HSSSSSSSSSSH..", "..HHSSSssSSSHH..", "..HHSSMMMMSSHH..", "..HH.SSSSSS.HH..", "..hh..ssss..hh..", "..HHCCCssCCCHH..", ".CHHCCCCCCCCHHC."], { H: "#231816", h: "#d9553f", S: "#c98f66", s: "#a8714b", E: MORK, M: "#8d3f35", K: CYAN, k: "#14645e", W: "#fff3cf", C: "#f1e8d6" }],
    lachie: [["................", ".....TTTTTT.....", "....TTTTTTTT....", "....TTTTTTTT....", "....tttttttt....", "TTTTTTTTTTTTTTTT", ".HHSSSSSSSSSSHH.", "..HSSESSSSESSH..", "..SSSESSSSESSS..", "..SfSSSSSSSSfS..", "...SfSSssSSfS...", "...SSMWWWWMSS...", "....SSMMMMSS....", "......ssss......", "..CCCWCssCWCCC..", ".CCCCCWCCWCCCCC."], { T: "#a47a4c", t: "#6d4a2a", H: "#8a4f2a", S: "#eebf98", s: "#d09a72", f: "#c07b4d", E: MORK, M: "#9c4a3e", W: "#ffffff", C: RUST }],
    rao: [["......HHHH......", ".....HHHHHH.....", "....HHHHHHHH....", "...HHHHHHHHHH...", "..HHHHHHHHHHHH..", "..HHHSSSSSSHHH..", "..HSSSSSSSSSSH..", "..HSSESSSSESSH..", "..HSSESSSSESSH..", "...gSSSSSSSSg...", "...SSSSssSSSS...", "...SSSMMMMSSS...", "....SSSSSSSS....", "......ssss......", "..DDDCCssCCDDD..", ".DDDDDCCCCDDDDD."], { H: "#1b1416", S: "#a96f48", s: "#875336", E: "#1b1210", M: "#7e2f38", g: LYS, C: "#f3efe6", D: "#a83268" }],
    solveig: [["................", "....HHHHHHHH....", "...HHhHHHHhHHH..", "..HHHHHHHHHHHH..", "..HHhHHHHHHHhH..", "..HHHSSSSSSHHH..", "..HSSSSSSSSSSH..", "..SGGGSSSSGGGS..", "..SGEGGGGGGEGS..", "..sGGGSSSSGGGs..", "...SSSSssSSSS...", "...SsSMMMMSsS...", "....SSSSSSSS....", "......ssss......", "..CCCWWssWWCCC..", ".CCCCCWWWWCCCCC."], { H: "#e9e6e0", h: "#cbc6bd", S: "#f1c9ae", s: "#d5a486", E: MORK, G: "#8a5a3c", M: "#a85046", C: GRONN, W: "#ffffff" }],
    raija: [["................", ".....HHHHHH.....", "...HHHHHHHHHH...", "..HHHHHHHHHHHH..", "..HHHHHHhHHHHH..", "..HSSSSHHSSSSH..", "..HSSSSSSSSSSH..", "..HSSESSSSESSH..", "..HSSESSSSESSH..", "..HSSSSSSSSSSH..", "..HHSSSssSSSHH..", "...HSSMMMMSSHH..", "....SSSSSSSSHH..", "......ssss..HH..", "..BBRYBssBYRHH..", ".BBBRYBBBBYRBBB."], { H: "#5b3a24", h: "#754c30", S: "#f0c5a4", s: "#d39f7a", E: MORK, M: "#a6483f", B: "#24508c", R: "#c8372f", Y: "#e8c33d" }],
    bex: [["................", "....HHHHHH......", "...HHHHHHHHHH...", "..HHHHHHHHHHHH..", "..hHHHHHHHHHHHH.", "..hHSSSSHHHHHHH.", ".OhSSSSSSSHHHHO.", ".OSSSESSSSESSHO.", ".OSSSESSSSESSSO.", ".OSSSSSSSSSSSSO.", "...SSSSssSSSS...", "...SSMWWWWMSS...", "....SSMMMMSS....", "......ssss......", "..CCCCCssCCCCC..", ".CCCCCCCCCCCCCC."], { H: "#d94f96", h: "#3a2a30", S: "#f3cdb4", s: "#d6a488", E: MORK, M: "#8c3340", W: "#fff", O: "#2b3040", C: "#2f3a55" }],
    danny: [["................", "....HHHHHHHH....", "...HHHHHHHHHH...", "..HHHHHHHHHHHH..", "..HHHHHHHHHHHH..", "..HSSSSSSSSSSH..", ".OHSSSSSSSSSSHO.", ".OSSSESSSSESSSO.", ".OSSSESSSSESSSO.", ".OSSSSSSSSSSSSO.", "...HSSSssSSSH...", "...HHHMMMMHHH...", "....HHHHHHHH....", "......HHHH......", "..CCCCCssCCCCC..", ".CCCCCCCCCCCCCC."], { H: "#2a1c18", S: "#b98058", s: "#94603d", E: MORK, M: "#e9a58f", O: "#2b3040", C: "#6f9a4a" }]
  };
  const NAVN = { vetle: "Vetle", carys: "Carys", tobi: "Tobi", sadie: "Sadie", lachie: "Lachie", rao: "Ms Rao", solveig: "Solveig", raija: "Ráijá", bex: "Bex", danny: "Danny", you: "You", moth: "Moth" };
  const TONE = { vetle: "#d8e6f3", carys: "#e3ddf0", tobi: "#fbeac2", sadie: "#d2ebe7", lachie: "#f8ddd0", rao: "#f5d9e6", solveig: "#dcebdf", raija: "#dbe4f3", bex: "#f9dbe9", danny: "#e2ecd2", you: "#eef0f4", moth: "#ece8dc" };
  const hode = (n, u = 8, x = 0, y = 0) => px(ANSIKT[n][0], ANSIKT[n][1], u, x, y);
  const portrett = (n, maks = 110, bunn) => fig(144, 136, r(0, 0, 144, 136, bunn || TONE[n]) + hode(n, 8, 8, 8), NAVN[n], maks, 8);
  // Hel figur i spillet, 16 x 24 piksler. (x, y) er føttene
  const KROPP = [".....CCCCCC.....", "....CCCCCCCC....", "...CCCCCCCCCC...", "...SCCCCCCCCS...", "....BBBBBBBB....", "....BBB..BBB....", "....BBB..BBB....", "....KKK..KKK...."];
  const folk = (n, x, y, u = 6, { bukse = "#3a4260", sko = "#241d20" } = {}) => { const [k, pal] = ANSIKT[n]; return px(k.slice(0, 14), pal, u, x - 8 * u, y - 22 * u) + px(KROPP, { C: n === "rao" ? pal.D : pal.C || pal.B, S: pal.S, B: bukse, K: sko }, u, x - 8 * u, y - 8 * u); };
  // Moth, den lille møllen man spiller. 14 x 12 piksler. (x, y) er midt under føttene
  const MOTH = ["..A........A....", "...A......A.....", "....A.BB.A......", ".WW.BBBBBB.WW...", "WWwWBEBBEBWwWW..", "WwwWBEBBEBWwwW..", ".WwWBBBBBBWwW.L.", "..WWBbbbbBWW.LYL", "...WBBBBBBW..LYL", "....BbbbbB..a.L.", ".....BBBB.......", ".....K..K......."];
  const moth = (x, y, u = 5, { speil = false } = {}) => g(x, y, 1, px(MOTH, { A: "#8b8579", B: "#d9d1bf", b: "#b9ae97", W: "#f7f1e1", w: "#c9b88f", E: MORK, K: "#8b8579", L: "#9a6a24", Y: LYS, a: "#9a6a24" }, u, -7 * u, -12 * u), { speil });
  // Rosa på dør nummer seks: 13 x 13
  const ROSE = ["...X.....X...", "...XX...XX...", "...XXX.XXX...", "XXX.XX.XX.XXX", ".XXX.X.X.XXX.", "..XXX...XXX..", ".............", "..XXX...XXX..", ".XXX.X.X.XXX.", "XXX.XX.XX.XXX", "...XXX.XXX...", "...XX...XX...", "...X.....X..."];
  const rose = (x, y, u = 4, f = "#fff8e8") => px(ROSE, { X: f }, u, x - 6.5 * u, y - 6.5 * u);
  // Merkene på dørene: 9 x 9
  const MERKE = {
    1: [["....X....", "...XXX...", "..XXYXX..", ".XXYYXXX.", "XXYXXXYXX", "X.......X", ".X.XXX.X.", "..X...X..", "........."], { X: "#e6e1f2", Y: "#a99ccb" }],
    2: [[".........", ".YYYYYYY.", "YKKYKKYKK", "YKKYKKYKK", "YYYYYYYYY", "NNNNNNNNN", "YYYYYYYYY", ".KK...KK.", ".KK...KK."], { Y: "#fff0b8", K: "#3a2c12", N: "#1d1512" }],
    3: [["XXXXXXXXX", ".XXXXXXX.", "..XXXXXX.", "..XXXXX..", "...XXXX..", "...XXX...", "....XX...", "....X....", "...X....."], { X: "#e1f4f1" }],
    4: [[".........", ".XXXXXX..", "XXXXXXXX.", "XKKKKKXX.", "XXXXXXXXR", "XXXXXXXXR", "...PP....", "...PP....", "...PP...."], { X: "#fbe3d6", K: "#7a2f18", P: "#e2b79f", R: "#ffcf4a" }],
    5: [["..XXX....", ".XX......", "XX.....X.", "XX.......", "XX...X...", "XX.......", ".XX....X.", "..XXX....", "........."], { X: "#e8f1fb" }]
  };
  const merke = (n, x, y, u = 5) => px(MERKE[n][0], MERKE[n][1], u, x - 4.5 * u, y - 4.5 * u);
  // Dør i spillet: 96 bred og 184 høy. (x, y) er midt på terskelen
  const dor = (n, x, y, { aapen = false, lys = false, nummer = true, uferdig = false } = {}) => { const f = DORF[n], L = x - 48, T = y - 184;
    if (uferdig) return s(`M${L} ${y}V${T}H${L + 96}V${y}`, "#fff8e8", 4, 'stroke-dasharray="12 10"');
    return r(L - 8, T - 8, 112, 192, mork(f, .55)) + (aapen ? r(L, T, 96, 184, "#fff3c9") + p(`M${L} ${T}L${L + 30} ${T + 18}V${y + 14}L${L} ${y}Z`, f) : r(L, T, 96, 184, f) + r(L + 8, T + 8, 80, 80, mork(f, .86)) + r(L + 8, T + 104, 80, 72, mork(f, .86)) + (n === 6 ? rose(x, T + 48, 5) : merke(n, x, T + 48, 7)) + r(L + 76, T + 92, 8, 8, LYS) + (nummer ? tx(x, T + 152, String(n), { s: 40, f: "#fff", v: 800, font: MONO }) : "")) + (lys ? r(L, y - 6, 96, 6, "#fff3a8") + p(`M${L} ${y}H${L + 96}L${L + 128} ${y + 40}H${L - 32}Z`, "#fff3a8", 'opacity=".4"') : ""); };
  // Spillvindu: ramme med linje øverst
  const vindu = (b, h, inni, { tittel = "FIVE DOORS", hoyre = "", alt = "", maks } = {}) => fig(b, h + 40, r(0, 0, b, 40, "#0d1020") + [ROD, LYS, "#4fae7a"].map((f, i) => r(14 + i * 22, 14, 12, 12, f)).join("") + tx(92, 27, tittel, { s: 18, f: "#fff", a: "start", font: MONO }) + (hoyre ? tx(b - 14, 27, hoyre, { s: 17, f: "#aeb6d6", a: "end", font: MONO, v: 600 }) : "") + g(0, 40, 1, klipp(`<rect width="${b}" height="${h}"/>`, inni)), alt, maks || b);
  // Gangen med dørene, 1000 x 330. seks: 0 ingenting, 1 lys fra veggen, 2 streker, 3 dør, 4 åpen dør
  const gang = ({ seks = 0, m = 150, my = 250, speil = false, lys = [], ekstra = "", b = 1000 } = {}) => { let u = r(0, 0, b, 330, "#2b3160"); for (let i = 0; i < 16; i++) u += r(i * 64 + (0), 0, 4, 250, "#262c57"); for (let y = 0; y < 3; y++) for (let i = 0; i < 16; i++) u += r(i * 64 + 26 + (y % 2) * 32, 20 + y * 26, 8, 8, "#353c70"); u += r(0, 250, b, 80, "#5a4030") + r(0, 250, b, 8, "#7a5a40"); for (let i = 0; i < 9; i++) u += r(i * 128 + 40, 274, 80, 4, "#4c3527") + r(i * 128 - 20, 302, 90, 4, "#4c3527");
    u += [1, 2, 3, 4, 5].map(n => dor(n, 92 + (n - 1) * 152, 250, { lys: lys.includes(n) })).join("") + [168, 472].map(x => r(x - 6, 62, 12, 20, "#8a6a2a") + r(x - 10, 82, 20, 22, LYS) + `<circle cx="${x}" cy="92" r="42" fill="${LYS}" opacity=".16"/>`).join("");
    u += seks === 1 ? p("M822 250H930L980 330H780Z", "#fff3a8", 'opacity=".28"') + r(828, 244, 96, 6, "#fff3a8") : seks === 2 ? dor(6, 876, 250, { uferdig: true }) + r(828, 244, 96, 6, "#fff3a8") : seks === 3 ? dor(6, 876, 250, { lys: true }) : seks === 4 ? dor(6, 876, 250, { aapen: true, lys: true }) : "";
    return u + ekstra + (m === null ? "" : moth(m, my, 5, { speil })); };

  /* ---------- Rommene bak dørene, 320 x 200 ---------- */
  const stjerner = (b, h, n, f = "#fff6da") => [...Array(n)].map((_, i) => r((i * 197 + 23) % b, (i * 83 + 11) % h, i % 3 ? 4 : 6, i % 3 ? 4 : 6, f)).join("");
  const trapp = (x, y, l, f, u = 8) => { let d = ""; l.forEach((h, i) => { d += `M${x + i * u} ${y}v${-h * u}h${u}v${h * u}z`; }); return p(d, f, 'shape-rendering="crispEdges"'); };
  const buss = (x, y, k = 1, f = "#f4c430") => g(x, y, k, r(0, -56, 104, 48, f) + r(8, -48, 20, 18, "#2c3550") + r(34, -48, 20, 18, "#2c3550") + r(60, -48, 20, 18, "#2c3550") + r(86, -48, 18, 18, "#9fc6d6") + r(0, -24, 104, 4, "#1d1512") + r(0, -16, 104, 4, "#1d1512") + r(12, -12, 20, 20, "#1d1512") + r(72, -12, 20, 20, "#1d1512") + r(18, -6, 8, 8, "#aeb4bf") + r(78, -6, 8, 8, "#aeb4bf") + r(100, -28, 6, 8, "#fff3a8"));
  const BANE = {
    1: () => r(0, 0, 320, 200, "#a9b3d1") + trapp(0, 200, [6, 7, 9, 10, 12, 13, 15, 16, 18, 17, 15, 14, 12, 10, 9, 8, 8, 9, 10, 11, 12, 12, 11, 10, 9, 8, 7, 6, 6, 5, 5, 4, 4, 4, 3, 3, 3, 3, 3, 3], "#5f5a78") + trapp(0, 200, [3, 3, 4, 5, 5, 6, 6, 7, 7, 7, 6, 6, 6, 5, 5, 4, 4, 4, 5, 5, 6, 6, 6, 5, 5, 4, 4, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 9], "#443f5c") + r(120, 128, 72, 72, "#1c1a2b") + r(112, 120, 88, 8, "#7d7898") + r(136, 150, 12, 8, LYS) + r(164, 150, 12, 8, LYS) + r(140, 150, 4, 8, MORK) + r(168, 150, 4, 8, MORK) + r(232, 40, 28, 28, "#fbf3d0"),
    2: () => r(0, 0, 320, 200, "#f6c98a") + trapp(0, 130, [6, 6, 6, 9, 9, 9, 9, 4, 4, 11, 11, 11, 5, 5, 5, 5, 8, 8, 8, 3, 3, 12, 12, 12, 7, 7, 7, 7, 10, 10, 10, 4, 4, 4, 8, 8, 8, 6, 6, 6], "#c98a5a") + r(0, 130, 320, 70, "#56524f") + buss(-20, 158, .9) + buss(92, 158, .9) + buss(204, 158, .9) + buss(30, 196, 1) + buss(150, 196, 1) + buss(270, 196, 1) + r(268, 18, 28, 28, "#fff3c0"),
    3: () => r(0, 0, 320, 200, "#6f8a86") + r(0, 0, 320, 40, "#4d6461") + [[92, 40, 130], [104, 54, 104], [116, 68, 84], [124, 82, 60], [132, 96, 44], [136, 110, 32], [140, 124, 20], [138, 138, 14]].map(([x, y, b]) => r(x, y, b, 12, "#374a49")).join("") + r(0, 150, 320, 50, "#7b8f45") + r(214, 140, 60, 20, "#8a5a3c") + r(222, 148, 44, 26, "#5e3b26") + r(242, 148, 4, 26, "#8a5a3c") + r(40, 146, 20, 12, "#fff") + r(56, 140, 8, 8, "#fff") + r(42, 158, 4, 8, "#fff") + r(54, 158, 4, 8, "#fff"),
    4: () => r(0, 0, 320, 200, "#f0a35c") + r(0, 0, 320, 60, "#f7bf78") + r(250, 24, 32, 32, "#fff0c0") + trapp(0, 110, [2, 2, 3, 3, 3, 3, 3, 2, 2, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 2, 2, 2, 2, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0], "#a5432a") + r(0, 110, 320, 90, "#c4552f") + p("M150 110H162L210 200H96Z", "#a8462a") + r(230, 128, 8, 46, "#6b4a35") + r(216, 108, 40, 24, "#dfe4ea") + r(216, 108, 6, 24, "#aeb6c4") + r(256, 104, 4, 14, ROD) + [[20, 130], [70, 150], [280, 184], [30, 180]].map(([x, y]) => r(x, y, 16, 6, "#7d8a42") + r(x + 4, y - 6, 8, 6, "#7d8a42")).join(""),
    5: () => r(0, 0, 320, 200, "#101a3a") + stjerner(320, 80, 18) + [[20, 60, 18, "#3fae8a"], [44, 46, 22, "#4fc79c"], [72, 38, 20, "#3fae8a"], [98, 46, 22, "#6fd9ae"], [126, 60, 18, "#3fae8a"], [150, 52, 22, "#4fc79c"], [178, 40, 20, "#3fae8a"], [204, 32, 24, "#6fd9ae"], [234, 44, 20, "#3fae8a"]].map(([x, y, h, f]) => r(x, y - 20, 20, h * 2.4, f, 0, 'opacity=".75"')).join("") + trapp(0, 150, [1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 3, 4, 5, 6, 7, 8, 9, 8, 7, 6, 5, 4, 3, 2, 2, 3, 4, 5, 5, 4, 3, 2, 1, 1, 2, 3, 3, 2, 1], "#26396a") + r(0, 150, 320, 50, "#dfe8f4") + r(216, 104, 64, 8, "#39466e") + r(222, 112, 6, 48, "#39466e") + r(268, 112, 6, 48, "#39466e") + r(230, 116, 36, 40, "#ffe9a0", 0, 'opacity=".75"')
  };
  const BANENAVN = { 1: "The Slate Mine", 2: "The Go-Slow", 3: "The Storm Cellar", 4: "The Longest Road", 5: "The Last Bus" };
  const baner = (seks = true) => fig(1000, 560, r(0, 0, 1000, 560, NATT) + [1, 2, 3, 4, 5].map((n, i) => g(10 + (i % 3) * 330, 10 + Math.floor(i / 3) * 276, 1, klipp(`<rect width="320" height="200" rx="6"/>`, BANE[n]()) + r(0, 208, 320, 50, DORF[n], 6) + tx(14, 241, `${n}`, { s: 26, f: "#fff", a: "start", font: MONO }) + tx(40, 240, BANENAVN[n], { s: 23, f: "#fff", a: "start" }) + tx(312, 240, NAVN[["", "carys", "tobi", "sadie", "lachie", "vetle"][n]], { s: 18, f: "#fff", a: "end", v: 500 }))).join("") + (seks ? g(670, 286, 1, `<rect x="2" y="2" width="316" height="254" rx="6" fill="none" stroke="#8c95bd" stroke-width="3" stroke-dasharray="12 9"/>` + tx(160, 158, "?", { s: 110, f: "#8c95bd", v: 800 })) : ""), "Fem baner. 1 The Slate Mine av Carys: et fjell av skifer og en mørk gruve med to gule øyne. 2 The Go-Slow av Tobi: en trafikkork med gule minibusser. 3 The Storm Cellar av Sadie: en virvelstorm og en kjellerluke. 4 The Longest Road av Lachie: en rød ørkenvei og en postkasse. 5 The Last Bus av Vetle: nordlys, snø og et busskur. Den sjette ruta er tom.", 1000);

  /* ---------- Rom nummer seks: klasserommet, 1000 x 480 ---------- */
  const pult = (x, y, k = 1, { lokk = "" } = {}) => g(x, y, k, r(-56, -72, 112, 10, "#c08a55") + r(-56, -62, 112, 22, "#9a6a3e") + r(-48, -40, 10, 40, "#7a5230") + r(38, -40, 10, 40, "#7a5230") + r(30, -80, 10, 8, "#1d2433") + r(-20, -30, 40, 8, "#7a5230") + (lokk ? tx(0, -46, lokk, { s: 15, f: "#fff1d6", font: MONO }) : ""));
  const klasserom = ({ navn = false, brod = true, tavle = [], sjette = false, morkt = false, tid = [8, 30] } = {}) => { const V0 = "#8fae9a", a = (tid[0] % 12 + tid[1] / 60) * 30 * Math.PI / 180, m = tid[1] * 6 * Math.PI / 180;
    let u = r(0, 0, 1000, 330, V0); for (let i = 0; i < 32; i++) u += r(i * 32, 0, 3, 330, "#86a591"); u += r(0, 220, 1000, 110, "#e8e0cb") + r(0, 214, 1000, 8, "#c9bd9d"); for (let i = 0; i < 32; i++) u += r(i * 32, 222, 3, 108, "#d9cfb5"); u += r(0, 330, 1000, 150, "#b98a5a"); for (let i = 0; i < 6; i++) u += r(0, 330 + i * 26, 1000, 3, "#a27646");
    // tavla, vinduet, kartet på rull, klokka, ovnen
    u += r(300, 40, 330, 150, "#6b4a2f") + r(310, 50, 310, 130, "#23352e") + tavle.map((t, i) => tx(465, 86 + i * 32, t, { s: 23, f: "#eef3ea", v: 500, font: MONO })).join("") + r(310, 184, 310, 8, "#8a6240");
    u += r(660, 44, 130, 130, "#f4efe2") + r(668, 52, 114, 114, "#bfd8e2") + r(668, 128, 114, 38, "#5d8a9e") + trapp(668, 128, [1, 2, 3, 2, 1, 0, 0, 1, 1, 2, 3, 4, 3, 2], "#7b93a5") + r(722, 52, 6, 114, "#f4efe2") + r(668, 106, 114, 6, "#f4efe2") + r(700, 138, 16, 4, "#f4efe2");
    u += r(818, 40, 96, 12, "#7a5230") + r(812, 38, 108, 6, "#5b3b22") + r(826, 52, 80, 26, "#e9e2cd") + r(826, 74, 80, 6, "#5b3b22") + s("M866 80V104", "#5b3b22", 3) + c(866, 108, 5, "#5b3b22");
    u += c(250, 92, 36, "#6b4a2f") + c(250, 92, 30, "#fffaf0") + [...Array(12)].map((_, i) => r(248.500 + 24 * Math.sin(i * Math.PI / 6), 90.500 - 24 * Math.cos(i * Math.PI / 6), 3, 3, MORK)).join("") + s(`M250 92L${rd(250 + 14 * Math.sin(a))} ${rd(92 - 14 * Math.cos(a))}`, MORK, 4) + s(`M250 92L${rd(250 + 22 * Math.sin(m))} ${rd(92 - 22 * Math.cos(m))}`, MORK, 3);
    u += r(70, 0, 22, 190, "#2a2c33") + r(40, 190, 84, 150, "#2f323b") + r(32, 184, 100, 10, "#1f2128") + r(52, 260, 60, 44, "#1f2128") + r(58, 268, 48, 28, "#e8762c") + r(66, 276, 12, 20, LYS) + r(46, 340, 10, 14, "#1f2128") + r(108, 340, 10, 14, "#1f2128");
    // votter på en snor over ovnen
    u += s("M8 128H160", "#e8e0cb", 3) + [[22, 0], [106, 1]].map(([x]) => r(x, 126, 34, 10, "#1d2433") + r(x - 2, 136, 38, 40, "#fff8e8") + r(x + 4, 176, 26, 8, "#fff8e8") + r(x + 34, 146, 10, 18, "#fff8e8") + px(ROSE, { X: "#1d2433" }, 2.4, x + 1.500, 140)).join("");
    // knagger, pulter
    u += r(180, 226, 190, 8, "#7a5230") + [0, 1, 2, 3, 4].map(i => r(192 + i * 38, 234, 6, 12, "#4a321f")).join("");
    u += [[250, 402], [450, 402], [650, 402]].map(([x, y], i) => pult(x, y, 1, { lokk: navn ? ["Kåre", "Solveig", "Arne"][i] : "" })).join("") + [[350, 470], [550, 470]].map(([x, y], i) => pult(x, y, 1.06, { lokk: navn ? ["Bergljot", "Odd"][i] : "" })).join("") + (sjette ? pult(850, 470, 1.06, { lokk: "you?" }) : "") + (brod ? r(604, 316, 60, 8, "#f1ead9") + r(612, 302, 44, 12, "#c99a5e") + r(612, 296, 44, 8, "#a5672f") : "");
    return u + (morkt ? r(0, 0, 1000, 480, NATT, 0, 'opacity=".35"') : ""); };

  /* ---------- Virkeligheten ---------- */
  // Kjøkkenbordet, 1000 x 460
  const kjokken = () => { let u = r(0, 0, 1000, 460, "#2a2f45") + r(0, 330, 1000, 130, "#3a2f2c"); u += r(90, 50, 210, 170, "#e8e0cb") + r(102, 62, 186, 146, "#0f1836") + stjerner(186, 90, 9).replace(/x="/g, 'x="').replace(/^/, `<g transform="translate(102 62)">`) + "</g>" + trapp(104, 208, [1, 2, 3, 4, 5, 4, 3, 2, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, 1, 2, 2, 1, 1], "#22305a") + r(192, 62, 6, 146, "#e8e0cb") + r(102, 132, 186, 6, "#e8e0cb");
    u += r(660, 0, 6, 70, "#14182e") + p("M610 118L640 70H686L716 118Z", GRONN) + `<ellipse cx="663" cy="300" rx="330" ry="200" fill="${LYS}" opacity=".13"/><ellipse cx="663" cy="280" rx="220" ry="150" fill="${LYS}" opacity=".16"/>` + r(640, 118, 46, 8, "#fff3c0");
    u += c(860, 110, 44, "#e8e0cb") + c(860, 110, 37, "#fffaf0") + [...Array(12)].map((_, i) => r(858 + 30 * Math.sin(i * Math.PI / 6), 108 - 30 * Math.cos(i * Math.PI / 6), 4, 4, MORK)).join("") + s(`M860 110L${rd(860 + 18 * Math.sin(5.25 * Math.PI / 6))} ${rd(110 - 18 * Math.cos(5.25 * Math.PI / 6))}`, MORK, 5) + s("M860 110H888", MORK, 4);
    u += folk("solveig", 610, 420, 9.500) + r(330, 330, 560, 22, "#a9764a") + r(330, 352, 560, 14, "#8a5e38") + r(350, 366, 20, 94, "#8a5e38") + r(850, 366, 20, 94, "#8a5e38");
    u += r(660, 268, 120, 64, "#1d2433") + r(667, 275, 106, 50, "#2b3160") + r(690, 285, 24, 40, GRONN) + px(ROSE, { X: "#fff8e8" }, 1.300, 693.500, 288) + r(732, 285, 26, 40, BLAA);
    u += r(430, 306, 110, 24, "#fffdf6") + [...Array(11)].map((_, i) => r(434 + i * 10, 306, 1.500, 24, "#b9c4d6")).join("") + r(430, 313, 110, 1.500, "#b9c4d6") + r(430, 321, 110, 1.500, "#b9c4d6") + r(462, 309, 9, 9, GRONN) + r(482, 309, 9, 9, GRONN) + r(472, 317, 9, 9, GRONN);
    u += r(802, 300, 34, 30, "#c8372f") + r(836, 306, 10, 16, "#c8372f") + s("M812 290q-6 -10 2 -18M826 290q-6 -10 2 -18", "#d9dcea", 3) + c(378, 312, 18, "#c8372f") + s("M366 304Q378 316 390 306M364 314Q378 326 392 316", "#e8867e", 2.500) + s("M390 322C404 330 410 326 420 328", "#c8372f", 3);
    return u; };
  const oya = ({ baat = true } = {}) => { let u = r(0, 0, 1000, 380, "#cfe0e8") + r(0, 210, 1000, 170, "#5d8a9e"); u += trapp(0, 210, [1, 2, 3, 5, 6, 8, 9, 8, 7, 6, 4, 3, 2, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 4, 5, 7, 8, 7, 5, 4, 3, 2, 2, 1, 1, 0, 0, 0, 0, 0], "#9db4c4", 16); for (let i = 0; i < 16; i++) u += r((i * 173) % 940, 232 + (i * 47) % 130, 44, 4, "#7ba5b6");
    u += trapp(230, 262, [1, 1, 2, 2, 3, 3, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 4, 4, 4, 4, 5, 5, 5, 4, 4, 3, 3, 2, 2, 1, 1, 1], "#7d9455", 16) + trapp(214, 270, [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], "#8b8f96", 16);
    const hus = (x, y, b, h, f, dorF = GRONN) => r(x, y - h, b, h, f) + p(`M${x - 8} ${y - h}L${x + b / 2} ${y - h - b * .42}L${x + b + 8} ${y - h}Z`, "#4a4f5c") + r(x + b * .16, y - h * .72, b * .2, h * .34, "#dfeaf0") + r(x + b * .64, y - h * .72, b * .2, h * .34, "#dfeaf0") + r(x + b * .42, y - h * .5, b * .17, h * .5, dorF);
    u += hus(400, 184, 120, 64, "#f6f1e4") + r(454, 82, 12, 12, "#4a4f5c") + hus(300, 214, 56, 40, "#b5493a", "#fff") + hus(584, 186, 60, 42, "#d9a441", "#fff") + hus(660, 206, 48, 36, "#b5493a", "#fff");
    u += r(690, 262, 100, 8, "#7a5a40") + r(700, 270, 8, 22, "#5b4230") + r(772, 270, 8, 22, "#5b4230");
    if (baat) u += p("M810 268H930L914 296H826Z", "#f6f1e4") + r(840, 240, 40, 28, "#fff") + r(848, 246, 12, 10, "#5d8a9e") + r(866, 246, 10, 10, "#5d8a9e") + r(810, 268, 120, 6, ROD) + r(890, 236, 4, 32, "#4a4f5c");
    return u; };
  // Videomøte: rute med ansikter. l: [[navn, linje under], …]
  const mote = (l, { b = 1000, kol = 3, maks = 760, alt } = {}) => { const w = (b - 20) / kol, h = w * .72, rad = Math.ceil(l.length / kol); return fig(b, rad * h + 20, r(0, 0, b, rad * h + 20, "#0d1020") + l.map(([n, t], i) => { const x = 10 + (i % kol) * w, y = 10 + Math.floor(i / kol) * h; return g(x + 5, y + 5, 1, klipp(`<rect width="${rd(w - 10)}" height="${rd(h - 10)}" rx="8"/>`, r(0, 0, w - 10, h - 10, n ? TONE[n] : "#2b3160") + (n ? hode(n, rd(h / 19), (w - 10) / 2 - 8 * h / 19, h - 10 - 16 * h / 19) : "")) + r(0, h - 42, w - 10, 32, "#0d1020", 0, 'opacity=".82"') + tx(12, h - 19, n ? NAVN[n] : "", { s: 20, f: "#fff", a: "start" }) + tx(w - 22, h - 19, t || "", { s: 18, f: "#cfd6ee", a: "end", v: 500 })); }).join(""), alt || "Videomøte med " + l.map(x => NAVN[x[0]]).filter(Boolean).join(", "), maks); };

  /* ---------- Tekst ---------- */
  // <engelsk> blir {en:engelsk}, og i kursiv når det står inne i en norsk linje
  const eLinje = l => l.split(/(?=(?:^|\s)[a-h]\) )/).map(d => { const norsk = /[a-zæøå]{2}/i.test(d.replace(/<[^<>]+>|\/[^/ ]+\/|For eksempel:/g, "").replace(/^\s*(?:[a-h]\)|- |\d+\. )/, "")); return d.replace(/<([^<>]+)>/g, (m, t, i) => { const fet = (d.slice(0, i).match(/\*\*/g) || []).length % 2, sitat = /[«“]$/.test(d.slice(0, i)); return norsk && !fet && !sitat ? `*{en:${t}}*` : `{en:${t}}`; }); }).join("");
  const e = t => typeof t === "string" && t.includes("<") ? t.split("\n").map(eLinje).join("\n") : t, en = t => /[<{]/.test(t) ? t.replace(/<([^<>]+)>/g, "{en:$1}") : `{en:${t}}`;
  const HODE = "font-family:var(--bhode)";
  const boks = (inni, { bunn = "#fffdf6", kant = MORK, x = "" } = {}) => `<div style="border:1.8px solid ${kant};border-radius:.5em;background:${bunn};color:#1d2433;padding:.75em 1.1em .85em;break-inside:avoid;${x}">${inni}</div>`;
  const ordhjelp = (o, { tittel = "Ordhjelp", bred = false } = {}) => `<div style="${bred ? "columns:3 9em;column-gap:1.4em;margin:0 0 .9em" : "float:right;width:min(12.2em,44%);margin:.1em 0 .8em 1.3em"};padding:.5em .8em .6em;background:var(--kort);border-left:3px solid var(--f);font-size:.82em;line-height:1.36;${HODE}"><b style="color:var(--fs)">${tittel}</b>${o.split(";").map(q => { const [a, b] = q.split("=").map(z => z.trim()); return `<div style="margin:.28em 0 0;break-inside:avoid"><b>${T(`{en:${a}}`)}</b>${bred ? " " : "<br>"}${T(b)}</div>`; }).join("")}</div>`;
  const avsn = t => t.trim().split(/\n\s*\n/).map(a => a.trim().split("\n").map(z => z.trim()).join(" ")).map(a => /^(###|- |\d+\. )/.test(a) ? a : `{en:${a}}`).join("\n\n");
  // En engelsk tekst: Les(tittel, av, tekst, ordhjelp, { f: bilde })
  const Les = (tittel, av, tekst, ord, { f = "", bred, dikt } = {}) => { const t = dikt ? tekst.trim().split(/\n\s*\n/).map(v => v.split("\n").map(l => `{en:${l.trim()}}`).join("\n")).join("\n\n") : avsn(tekst), l = t.split("\n\n"), hT = l.reduce((n, a) => n + Math.ceil(a.length / 52) + .45, 0) * 1.65, hO = ord ? ord.split(";").reduce((n, a) => n + 1.4 + Math.ceil((a.split("=")[1] || "").length / 25), 1.4) * 1.12 + 1.4 : 0; return { les: tittel, av: av && e(av), f: f + (ord ? ordhjelp(ord, { bred: bred === undefined ? hO > hT * .8 : bred }) : "") || undefined, tekst: t, ...(dikt ? { dikt: true } : {}) }; };
  const Spm = (...l) => ({ tenk: (l[0] && typeof l[0] === "string" ? l.shift() : "Check your understanding.") + l.map(([q], i) => `\n\n${"abcdefgh"[i]}) ${q}`).join(""), svar: l.map(([, a], i) => `${"abcdefgh"[i]}) ${a}`).join(" ") });
  // Samtalen på prosjektsiden, «the Board». l: [["carys", "Hello!", "norsk hjelp"], …]
  const bilde = {}; const lite = n => bilde[n] = bilde[n] || F.svg(144, 136, `<rect width="144" height="136" rx="20" fill="${TONE[n]}"/>` + (n === "moth" ? moth(66, 118, 8) : hode(n, 8, 8, 8)), { alt: NAVN[n], maks: 60 });
  const chat = (l, { tittel = "" } = {}) => `<div style="max-width:35em;margin:0 auto;display:flex;flex-direction:column;gap:.42em">${tittel ? `<p style="margin:0;font-size:.76em;${HODE};font-weight:700;color:var(--svak);text-align:center">${T(en(tittel))}</p>` : ""}${l.map(([n, t, no]) => ANSIKT[n] || n === "moth" ? `<div style="display:flex;gap:.6em;align-items:flex-start;break-inside:avoid"><div style="flex:none;width:2.5em;margin-top:.1em">${lite(n)}</div><div style="flex:0 1 auto;background:${TONE[n]};color:#1d2433;border-radius:.2em .7em .7em .7em;padding:.3em .85em .38em"><p style="margin:0;font-size:.7em;line-height:1.3;${HODE};font-weight:700;opacity:.78">${NAVN[n]}</p><p style="margin:0;line-height:1.4">${T(en(t))}</p>${no ? `<p style="margin:0;font-size:.8em;line-height:1.35;opacity:.8">${T(no)}</p>` : ""}</div></div>` : `<p style="margin:.1em 0;text-align:center;font-size:.8em;${HODE};color:var(--svak)">${T(en(t))}</p>`).join("")}</div>`;
  const chatDel = (l, n = 5, tittel = "") => { const u = []; for (let i = 0; i < l.length; i += n) { const siste = l.length - i - n; if (siste === 1) { u.push({ f: chat(l.slice(i), { tittel: i ? "" : tittel }) }); break; } u.push({ f: chat(l.slice(i, i + n), { tittel: i ? "" : tittel }) }); } return u; };
  const epost = ({ fra, til, emne, dato, tekst }) => boks(`<div style="border-bottom:1.6px solid ${BLAA};margin:0 0 .6em;padding:0 0 .4em;font-size:.86em;${HODE}">${[["From", fra], ["To", til], ["Date", dato], ["Subject", emne]].filter(x => x[1]).map(([a, b]) => `<p style="margin:0;line-height:1.45"><span style="display:inline-block;min-width:4.6em;color:#566074">${a}:</span><b>${T(en(b))}</b></p>`).join("")}</div>${tekst.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .55em">${a.trim().split("\n").map(q => T(en(q.trim()))).join("<br>")}</p>`).join("")}`, { bunn: "#f6f9fd", kant: BLAA });
  // Lapp i spillet. rettet: linjer i rødt under
  const lapp = (tekst, { rettet = "", dato = "" } = {}) => `<div style="max-width:31em;margin:0 auto;background:#fdf6df;border:3px solid ${GRONN};color:#1d2433;padding:.8em 1.2em .85em;break-inside:avoid;font-family:ui-monospace,'DejaVu Sans Mono',monospace;font-size:.94em;line-height:1.5;text-align:center;display:flex;gap:1em;align-items:center"><div style="flex:none;width:2.7em">${F.svg(52, 52, rose(26, 26, 4, GRONN), { alt: "", maks: 54 })}</div><div style="flex:1">${dato ? `<p style="margin:0 0 .3em;font-size:.72em;color:#6b6250">${T(en(dato))}</p>` : ""}${tekst.split("\n").map(t => `<p style="margin:0"><b>${T(en(t))}</b></p>`).join("")}${rettet ? rettet.split("\n").map(t => `<p style="margin:.35em 0 0;color:#b3261e;font-size:.9em;${HODE}">✎ ${T(en(t))}</p>`).join("") : ""}</div></div>`;
  // Oppslagsark: liste med linjer. Array gir to eller tre spalter, "-" en strek
  const ark = (tittel, l, { f = FAG, bunn = "#fffdf6", under = "", min = 5 } = {}) => `<div style="border:1.8px solid ${f};border-radius:.4em;background:${bunn};color:#1d2433;break-inside:avoid;overflow:hidden"><p style="margin:0;background:${f};color:#fff;padding:.35em 1em;${HODE};font-weight:800;font-size:1.02em">${T(en(tittel))}</p><div style="padding:.6em 1em .75em">${under ? `<p style="margin:0 0 .4em;font-size:.88em">${T(en(under))}</p>` : ""}${l.map(t => t === "-" ? `<hr style="border:0;border-top:1.4px dashed ${f};margin:.45em 0">` : Array.isArray(t) ? `<div style="padding:.16em 0;display:flex;gap:1em;align-items:baseline;border-bottom:1px solid #1d243322"><b style="flex:none;width:${min}em;${HODE};font-size:.94em">${T(en(t[0]))}</b><span style="flex:1">${T(en(t[1]))}</span>${t[2] ? `<span style="flex:none;font-size:.86em">${T(en(t[2]))}</span>` : ""}</div>` : `<p style="margin:.18em 0">${T(en(t))}</p>`).join("")}</div></div>`;
  const oppslag = (ord, lyd, l) => `<div style="break-inside:avoid;border-left:3px solid var(--f);padding:.05em 0 .1em .9em;margin:.55em 0;text-align:left"><p style="margin:0"><b style="font-size:1.14em">${T(`{en:${ord}}`)}</b>${lyd ? ` <span style="color:var(--svak)">${lyd}</span>` : ""}</p>${l.map(([k, m]) => `<p style="margin:.08em 0 0"><i>${k}</i> ${m.map((q, i) => (m.length > 1 ? `<b style="color:var(--fs)">${i + 1}</b> ` : "") + T(e(q))).join(" &nbsp;")}</p>`).join("")}</div>`;
  // Kort om folk
  const kort = (l) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16em),1fr));gap:.6em">${l.map(([n, navn, ...t]) => `<div style="display:flex;gap:.75em;align-items:flex-start;break-inside:avoid;border:1.4px solid var(--strek);border-radius:.5em;padding:.55em .7em;background:var(--kort)"><div style="flex:none;width:4.4em">${portrett(n)}</div><div style="font-size:.9em;line-height:1.38"><b style="${HODE}">${navn}</b>${t.map(q => `<p style="margin:.12em 0 0">${T(en(q))}</p>`).join("")}</div></div>`).join("")}</div>`;
  // Lagringspunktet på sammendragssiden
  const lagre = (nr, l) => boks(`<div style="position:relative;min-height:7.5em"><div style="position:absolute;left:0;top:.2em;width:6.4em">${F.svg(200, 200, r(20, 20, 160, 160, NATT) + r(36, 20, 128, 64, "#dfe4f2") + r(112, 30, 28, 44, NATT) + r(44, 100, 112, 80, LYS) + tx(100, 158, String(nr), { s: 56, f: NATT, v: 800, font: MONO }) + r(20, 20, 12, 12, "#0d1020") + r(168, 168, 12, 12, "#0d1020"), { alt: "", maks: 150 })}</div><div style="margin-left:7.4em"><p style="margin:0 0 .3em;${HODE};font-weight:800;font-size:1.1em">Save point ${nr}</p><p style="margin:0 0 .4em;font-size:.92em">Answer out loud, in English, without looking back. If you get stuck, load the last save and try again.</p><ol style="margin:0;padding-left:1.3em">${l.map(q => `<li style="margin:.22em 0">${T(en(q))}</li>`).join("")}</ol></div></div>`, { bunn: "#eef1fa", kant: DYP });
  // Klosser med tekst på rad. l: [[tekst, farge, navn under], …]
  const klosser = (l, { s: st = 28, y = 0, hoyde = 62, under = true } = {}) => { const bredde = t => Math.max(60, [...t].reduce((n, ch) => n + (/[mwMW]/.test(ch) ? .88 : /[ilj.,'’!|I ]/.test(ch) ? .31 : /[frt?]/.test(ch) ? .44 : .59), 0) * st + 34); let x = 0; const inni = l.map(([t, f, n]) => { const w = Math.max(bredde(t), n && under ? n.length * 11.500 + 8 : 0), h = r(x, y, w, hoyde, f, 8) + tx(x + w / 2, y + hoyde / 2 + st * .34, t, { s: st, f: f === LYS || f === "#ffffff" || f === "#dfe4f2" ? MORK : "#fff" }) + (n && under ? tx(x + w / 2, y + hoyde + 27, n, { s: 20, v: 600 }) : ""); x += w + 10; return h; }).join(""); return { inni, b: x - 10 }; };
  const setning = (rader, { b = 860, bunn = "#f3f5fb", s: st = 28, alt = "", maks } = {}) => { const H = 108; return fig(b, rader.length * H + 24, r(0, 0, b, rader.length * H + 24, bunn) + rader.map((l, i) => { const k = klosser(l, { s: st }), z = Math.min(1, (b - 40) / k.b); return g((b - k.b * z) / 2, 20 + i * H, z, k.inni); }).join(""), alt || rader.map(l => l.map(x => x[0] + (x[2] ? ` (${x[2]})` : "")).join(" ")).join(". "), maks || b); };
  const pil = (x1, y1, x2, y2, f = MORK, w = 4) => { const a = Math.atan2(y2 - y1, x2 - x1), q = (v, l) => `${rd(x2 + l * Math.cos(a + v))} ${rd(y2 + l * Math.sin(a + v))}`; return s(`M${x1} ${y1}L${x2} ${y2}M${q(2.600, 15)}L${x2} ${y2}L${q(-2.600, 15)}`, f, w); };
  // To ord for samme ting: britisk (blått) og amerikansk (rødt)
  const toland = (l, [A, B] = ["UK", "US"]) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13em),1fr));gap:.45em">${l.map(([a, b, no]) => `<div style="break-inside:avoid;border-radius:.4em;overflow:hidden;${HODE};font-size:.88em;text-align:center"><div style="display:flex"><span style="flex:1;background:#24406f;color:#fff;padding:.25em .3em">${T(`{en:${a}}`)}</span><span style="flex:1;background:#a8332c;color:#fff;padding:.25em .3em">${T(`{en:${b}}`)}</span></div><div style="background:var(--fl);color:var(--ink);padding:.12em">${no}</div></div>`).join("")}</div>`;

  /* ---------- Oppgaver ---------- */
  const O = (grad, sp, svar, x = {}) => ({ grad, sp, svar, ...x });
  const W = (grad, sp, linjer, eks, x = {}) => ({ grad, sp, linjer, svar: eks ? "For eksempel: " + eks : "", ...x });
  const rens = h => h.replace(/<span[^>]*lang="en"[^>]*>((?:[^<]|<\/?b>)*)<\/span>/g, (m, t) => `{en:${t.replace(/<\/?b>/g, "**")}}`).replace(/<\/?b>/g, "**").replace(/<[^>]*>/g, "").replace(/&quot;/g, "\u201d").replace(/&amp;/g, "&").trim();
  const PO = (grad, sp, type, o, x = {}) => { const [h, sv] = PAPIR[type]({ type, trinn: 7, ...o }, tilfeldig(sp.length * 131 + grad * 17 + (x.fro || 0)), 7); return { grad, sp, f: (x.fig || "") + h, svar: rens(sv), ...(x.bred ? { bred: true } : {}) }; };
  const Par = (grad, sp, l, x) => PO(grad, sp, "par", { par: l.map(q => q.map(e)) }, x);
  const Bygg = (grad, sp, t, x = {}) => { const [svar, ekstra] = t.split("|"); return PO(grad, sp, "bygg", { svar: svar.split(" / ").map(q => `{en:${q.trim()}}`), ekstra: ekstra ? ekstra.split(" / ").map(q => `{en:${q.trim()}}`) : [], skille: " " }, x); };
  const Sorter = (grad, sp, k, x) => PO(grad, sp, "sorter", { kurver: Object.keys(k).map(e), ting: Object.values(k).flatMap((l, i) => l.map(w => [e(w), i])) }, x);
  const Rekke = (grad, sp, l, x) => PO(grad, sp, "rekke", { svar: l.map(e) }, x);
  const Valg = (grad, sp, svar, feil, x) => PO(grad, sp, "valg", { svar: e(svar), feil: feil.map(e) }, x);
  // De faste boksene
  const Bug = (feil, rett, x = {}) => ({ feil, rett, navn: "Bug found", ...x }), Regel = (regel, x = {}) => ({ regel, navn: "Power-up", ...x }), Egg = (visste, x = {}) => ({ visste, navn: "Easter egg", ...x }), Quest = (gjor, x = {}) => ({ gjor, navn: "Side quest", ...x }), To = (snakk, x = {}) => ({ snakk, navn: "Two-player mode", ...x });
  // Alt innholdet i et kapittel går gjennom denne: <engelsk> blir {en:engelsk}, men ikke i figurene
  const ut = x => typeof x === "string" ? e(x) : Array.isArray(x) ? x.map(ut) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, /^(f|samf|ferd|km)$/.test(k) ? v : k === "rad" ? v.map(q => ({ ...q, t: e(q.t || "") })) : ut(v)])) : x;
  return Object.assign(V, { klar: 1, NATT, DYP, LYS, CYAN, FAG, MORK, GRAA, KREM, ROD, GRONN, BLAA, LILLA, GUL, RUST, DORF, p, s, c, el, r, g, tx, FONT, MONO, klipp, fig, mork, lysere, px, hode, portrett, folk, moth, rose, ROSE, merke, dor, vindu, gang, stjerner, trapp, buss, BANE, BANENAVN, baner, pult, klasserom, kjokken, oya, mote, NAVN, TONE, e, en, boks, HODE, ordhjelp, avsn, Les, Spm, chat, chatDel, epost, lapp, ark, oppslag, kort, lagre, klosser, setning, pil, toland, O, W, PO, Par, Bygg, Sorter, Rekke, Valg, Bug, Regel, Egg, Quest, To, ut });
};
/* ---------- Ordlista ---------- */
const ORD = Object.fromEntries(`according to = ifølge
account = konto
actual = virkelig, faktisk (ikke «aktuell»)
actually = faktisk
adjective = adjektiv /ÆDJ-ik-tiv/
adult = voksen
adverb = adverb
adverbial = adverbial
advice = råd (aldri {en:an advice} eller {en:advices})
afterwards = etterpå
agree = være enig
all my life = hele livet
allowed to = få lov til /e-LAUD/
already = allerede /ål-REDD-i/
although = selv om /ål-DHOU/
annoying = irriterende
apologise = be om unnskyldning
appear = dukke opp
apply for = søke på (en jobb)
architect = arkitekt /AR-ki-tekt/
argue = krangle, argumentere
argument = argument, krangel
article = artikkel
as soon as possible = så snart som mulig (asap)
at last = til slutt, endelig
at least = i det minste, minst
at once = med en gang
aunt = tante /ant/
author = forfatter /Å-ther/ (th som i {en:think})
awake = våken
award = pris, utmerkelse
banish = forvise, jage bort /BÆN-isj/
beat (beat, beaten) = slå, vinne over
because of = på grunn av
become (became, become) = bli
beef = storfekjøtt
beg = trygle, tigge
begin (began, begun) = begynne
believe = tro
belong to = tilhøre
besides = dessuten
blackboard = tavle
blanket = teppe
blink = blinke
block = kloss
blow (blew, blown) = blåse
board = styre, tavle, brett
boil = koke
boring = kjedelig ({en:bored} = det du er når noe er kjedelig)
borrow = låne av noen
boss = sjef
bow = bøye seg, bukke /bau/
branch = grein
break (broke, broken) = ødelegge, bryte, gå i stykker
breath = pust, åndedrag /breth/
breathe = puste /bridh/
brilliant = strålende /BRILL-jent/
bring (brought, brought) = ta med hit
broadcast = sending
build (built, built) = bygge /bild/
builder = bygger /BILL-der/
business = forretning /BIZ-ness/
buy (bought, bought) = kjøpe
by the way = forresten
calm = rolig /kam/
camel = kamel
cancel = avlyse
cardigan = strikkejakke
carefully = forsiktig, nøye
case = sak
castle = slott, borg /KA-sel/
catch (caught, caught) = fange, ta igjen /kåt/
cattle station = stor kvegfarm i Australia
cause = årsak, å forårsake /kåz/
cellar = kjeller /SELL-er/
certainly = helt sikkert /SØR-ten-li/
chalk = kritt /tsjåk/
change = forandring, å forandre, vekslepenger
chapter = kapittel
chase = jage
cheat = jukse
cheer = juble
cheerful = blid
chef = kokk /sjeff/ (ikke «sjef»)
choose (chose, chosen) = velge /tsjuz, tsjouz/
chorus = refreng /KÅR-ess/
citizen = borger, innbygger
clap = klappe
climate = klima /KLAI-met/
cloth = stoff
clue = spor, ledetråd
coast = kyst
come on! = kom igjen!
comma = komma
common = vanlig
community = lokalsamfunn, fellesskap /kom-JU-niti/
company = firma, selskap
complain = klage
completely = helt
conclusion = konklusjon, avslutning
confession = tilståelse
confused = forvirret
constitution = grunnlov
continent = verdensdel
corner = hjørne
correct = rette, riktig
cosy = koselig /KOU-zi/ (USA: {en:cozy})
country = land, landsbygd /KANN-tri/
course = kurs /kås/
cover = dekke, omslag
credit = anerkjennelse, navnet sitt på noe
crew = mannskap /kru/
crime = forbrytelse
cross = krysse
cupboard = skap /KABB-erd/
curious = nysgjerrig /KJU-ri-ess/
current = strøm, dagens
cushion = pute i sofa eller stol /KUSJ-en/
customer = kunde
daffodil = påskelilje /DÆFF-e-dill/
damage = skade på ting (uten flertall)
daughter = datter /DÅ-ter/
deadline = frist
decide = bestemme seg
delete = slette
delight = stor glede /di-LAIT/
describe = beskrive
desert = ørken /DEZZ-ert/
desk = pult, skrivebord
dialogue = dialog /DAI-e-lågg/
die = dø ({en:dying} = døende)
direct object = direkte objekt
disagree = være uenig
disappear = forsvinne
discover = oppdage
discuss = diskutere (aldri {en:discuss about})
draft = utkast
draw (drew, drawn) = tegne
dreary = trist, kjedelig /DRI-ri/
drop = dråpe, å slippe
drought = tørke /draut/
drown = drukne /draun/
earn = tjene (penger) /ørn/
earthquake = jordskjelv
editor = redaktør, en som retter tekster
effect = virkning
election = valg
electricity = strøm
encyclopedia = leksikon /en-sai-klo-PI-dia/
endangered = truet
engine = motor
engineer = ingeniør
enter = gå inn i
environment = miljø /en-VAI-ren-ment/
even if = selv om
event = hendelse, arrangement
eventually = til slutt (ikke «eventuelt»)
evidence = bevis
exactly = nøyaktig
excited = spent på en glad måte
exciting = spennende
excuse = unnskyldning, bortforklaring
exercise book = skrivebok
exhausted = utslitt /ig-ZÅ-stid/
exist = finnes
expect = forvente
expensive = dyr
experience = erfaring, opplevelse /iks-PI-ri-ens/
expert = ekspert
explain = forklare
extinct = utdødd
extreme weather = ekstremvær
fabric = stoff (ikke «fabrikk»)
fact = faktum
factory = fabrikk
fair = rettferdig
fake = falsk
false friend = falsk venn, ord som ligner men betyr noe annet
famous = berømt /FEI-mess/
fan = vifte, tilhenger
fault = feil, skyld /fålt/
favourite = favoritt (USA: {en:favorite})
feed (fed, fed) = mate
feedback = tilbakemelding (uten flertall)
feel (felt, felt) = føle
fence = gjerde
ferry = ferje
finally = til slutt
find out = finne ut
firefighter = brannkonstabel
fit = passe
flashlight = lommelykt (USA), {en:torch} i Storbritannia
flood = flom /fladd/
foam = skum
forbid (forbade, forbidden) = forby
force = tvinge, kraft
forest = skog
forget (forgot, forgotten) = glemme
formal = formell, høflig
fridge = kjøleskap
frozen = frosset, frossen
full stop = punktum (USA: {en:period})
furniture = møbler (uten flertall)
generator = strømaggregat
gentle = varsom, mild
get on = gå på (bussen), komme overens
get up = stå opp
ghost = spøkelse /goust/
gift = gave (ikke «gift»)
give up = gi opp
glacier = isbre /GLÆSS-i-er/
gnome = nisse /noum/ (stum g)
government = regjering, statlig styre
grain = korn
graph paper = rutepapir
great-grandmother = oldemor
greenhouse gas = klimagass
groan = stønne, stønn
grow (grew, grown) = vokse
guess = gjette /gess/
guest = gjest /gest/
hallway = gang
handwriting = håndskrift
harbour = havn (USA: {en:harbor})
hardly = nesten ikke
harm = skade
haunted = der det spøker
headline = overskrift i avis
headphones = hodetelefoner
hear (heard, heard) = høre /hird, hørd/
heating = varmeanlegg
hero = helt
hide (hid, hidden) = gjemme
hire = ansette, leie
honest = ærlig /ÅNN-est/ (stum h)
hook = knagg, krok
however = men, derimot, likevel
hum = nynne, summe
hurricane = orkan
hurry = skynde seg
identity = identitet
idiom = fast uttrykk som ikke betyr det det sier
immediately = med en gang /im-I-di-et-li/
impatient = utålmodig /im-PEI-sjent/
in addition = i tillegg
in case = i tilfelle
incredibly = utrolig
indigenous people = urfolk /in-DIDJ-in-ess/
indirect object = indirekte objekt
informal = uformell
information = opplysninger (uten flertall)
injured = skadd (om folk og dyr)
ink = blekk
insect = insekt
instead of = i stedet for
instructions = bruksanvisning
interrupt = avbryte
interview = intervju, jobbintervju
invent = finne opp
invitation = invitasjon
iron = jern, strykejern /AI-ørn/
irony = ironi /AI-re-ni/
island = øy /AI-lend/ (stum s)
ivy = eføy /AI-vi/
join = bli med i
judge = dommer, å dømme
juggle = sjonglere
keep (kept, kept) = beholde, fortsette
keep quiet = tie stille
kettle = vannkoker, kjele
keyhole = nøkkelhull
kind = snill, slag
kindergarten = barnehage
knit = strikke /nitt/ (stum k)
knob = rundt håndtak /nåb/ (stum k)
knock = banke på /nåkk/ (stum k)
know (knew, known) = vite, kjenne /nou, nju/
lagoon = lagune
language = språk
laugh = le /laf/
laughter = latter /LAF-ter/
law = lov
lead (led, led) = lede
learn = lære (selv). Å lære bort er {en:teach}
leave (left, left) = dra fra, etterlate
leftovers = matrester
lend (lent, lent) = låne bort
lie = lyve, ligge, løgn
light (lit, lit) = tenne, lys
line = linje, forbindelse, replikk
lonely = ensom
look forward to = glede seg til (+ {en:-ing})
look up = slå opp
lose (lost, lost) = miste, tape /luz/
lost property = hittegods
lovely = nydelig
main = viktigst, hoved-
manage = klare, lede
mate = kompis (australsk og britisk)
maths = matte (USA: {en:math})
mean (meant, meant) = bety, mene /mint, ment/
member = medlem
memory = minne, hukommelse
mend = reparere
message = melding
metaphor = metafor /METT-e-før/
mine = gruve, min
miss = savne, gå glipp av, rekke for sent
mistake = feil
mitten = vott
moth = møll, nattsommerfugl
mystery = mysterium
narrator = fortelleren i en tekst /ne-REI-ter/
nature = natur /NEI-tsjer/
neat = pen, ordentlig
necessary = nødvendig /NESS-e-seri/
needle = nål, strikkepinne
neighbour = nabo /NEI-ber/ (USA: {en:neighbor})
neither … nor = verken … eller /NAI-dher/
nervous = nervøs
news = nyheter (men {en:the news **is**})
newspaper = avis
nobody = ingen
noise = støy
noon = klokka tolv på dagen
notice = legge merke til
novel = roman (ikke «novelle»)
nurse = sykepleier
obvious = opplagt /ÅBB-vi-ess/
offer = tilby, tilbud
old-fashioned = gammeldags /oul-FÆSJ-end/
once = én gang /wanns/
opinion = mening
order = rekkefølge, å bestille
ought to = burde /åt/
owl = ugle /aul/
paragraph = avsnitt
parliament = parlament, storting /PAR-le-ment/
passenger = passasjer
patient = tålmodig, pasient /PEI-sjent/
patron saint = skytshelgen
pattern = mønster
peace = fred
pencil = blyant
perhaps = kanskje
permission = tillatelse
personification = at en ting får menneskelige egenskaper
persuade = overtale /per-SWEID/
phrase = uttrykk, frase
pick up = plukke opp, hente
pillow = hodepute
plot = handlingen i en fortelling
plumber = rørlegger /PLAMM-er/ (stum b)
podcast = podkast
poem = dikt /POU-im/
poet = dikter
polite = høflig
pollute = forurense
pollution = forurensning
pork = svinekjøtt
power = kraft, makt, strøm
predicative = predikativ
prefer = foretrekke
present perfect = perfektum ({en:I have read})
press = trykke på
probably = sannsynligvis
promise = love, løfte
proper = ordentlig, riktig
protect = beskytte
proud = stolt /praud/
public = offentlig, publikum
pull somebody's leg = tulle med noen
punctuation = tegnsetting
punish = straffe
pupil = elev /PJU-pil/
put off = utsette
question mark = spørsmålstegn
queue = kø /kju/ (USA: {en:line})
quiet = stille /KWAI-et/
quite = ganske /kwait/
quotation = sitat
quotation marks = anførselstegn
race = løp
raise = heve, heise
rather = heller, ganske /RA-dher/
reach = nå, strekke seg
reason = grunn
receipt = kvittering /ri-SIT/ (stum p)
receive = motta /ri-SIV/
recognise = kjenne igjen
record = rekord, å spille inn
recycle = resirkulere
reduce = redusere
regular = jevn, regelmessig
reindeer = reinsdyr (likt i flertall)
reliable = til å stole på
remember = huske
remind = minne på
repair = reparere
rescue = redde, redning /RESS-kju/
responsible = ansvarlig
reuse = bruke om igjen
review = anmeldelse /ri-VJU/
rhyme = rim /raim/
rise (rose, risen) = stige
roof = tak utvendig
rumour = rykte (USA: {en:rumor})
runway = rullebane
salary = lønn
save = redde, spare, lagre
scientist = forsker /SAI-en-tist/
sea level = havnivå
seem = virke, se ut til
sentence = setning
shake (shook, shaken) = riste
share = dele
sharp = skarp
shoelace = skolisse
shut (shut, shut) = lukke
shy = sjenert
sigh = sukke /sai/
sign = skilt, tegn, å undertegne /sain/
silence = stillhet /SAI-lens/
simile = sammenligning med {en:like} eller {en:as} /SIMM-i-li/
since = siden
skill = ferdighet
slate = skifer
slow = treg, langsom
snore = snorke
solution = løsning
solve = løse
source = kilde /sås/
speak (spoke, spoken) = snakke
species = art, arter /SPI-sjiz/ (likt i flertall)
spend (spent, spent) = bruke tid eller penger
spill the beans = røpe en hemmelighet
spirit = ånd
spread (spread, spread) = spre
square = firkant, rute, torg
steal (stole, stolen) = stjele
step = trinn, steg
stop = stoppe
storm = uvær
storyteller = forteller
stove = ovn, komfyr
stranger = en fremmed
strict = streng
stuck = sittende fast
stuff = greier
subject = subjekt, fag, emne
suddenly = plutselig
suggest = foreslå /sø-DJEST/
suitcase = koffert
sum up = oppsummere
summary = sammendrag
suppose = anta
surname = etternavn
survive = overleve
suspect = mistenke, mistenkt
swear (swore, sworn) = sverge, banne
tablet = nettbrett
take (took, taken) = ta
take after = ligne på
take over = overta
teach (taught, taught) = lære bort /tåt/
teenager = tenåring
theme = tema /thim/
therefore = derfor
think (thought, thought) = tenke, synes /thåt/
though = selv om, likevel /dhou/
through = gjennom /thru/
throw (threw, thrown) = kaste
tide = tidevann
tiny = bitte liten /TAI-ni/
title = tittel
tongue = tunge /tang/
tool = verktøy
towards = mot
tradition = tradisjon
translate = oversette
translation = oversettelse
tremble = skjelve
trouble = trøbbel /TRABB-el/
trust = stole på
truth = sannhet /truth/
turn down = skru ned, si nei til
turn up = dukke opp, skru opp
turning point = vendepunkt
unfortunately = dessverre
until = til, helt til
upset = opprørt, lei seg
used to = pleide å
useful = nyttig
usually = vanligvis
vegetable = grønnsak /VEDJ-te-bel/
verb = verb
verse = vers
vet = dyrlege
volunteer = frivillig
vote = stemme, avstemning
wages = lønn per time eller uke
waste = avfall, å sløse
wave = bølge, å vinke
weather = vær
weekly = ukentlig
whether = om /WEDH-er/
whisper = hviske
whistle = plystre, fløyte /WISS-el/ (stum t)
whole = hel /houl/
window = vindu
witness = vitne
wonder = lure på /WANN-der/
wood = ved, treverk, skog
wool = ull /wull/
woolly = av ull
worried = bekymret /WARR-id/
worth = verdt
wrap = pakke inn /ræp/ (stum w)
write (wrote, written) = skrive /rait/
yell = hyle, rope
Yours faithfully = Med vennlig hilsen (når brevet begynner med {en:Dear Sir or Madam})
Yours sincerely = Med vennlig hilsen (når du kjenner navnet)
admiring = beundrende
birch = bjørk
bog = myr
bring back = få tilbake
bump = dunke
by then = innen da
can't help it = klarer ikke å la være
chip shop = gatekjøkken som selger fisk og chips
chocolate spread = sjokoladepålegg
dot = prikk
draw out = trekke fram
evening class = kveldskurs
face down = med forsiden ned
fish cake = fiskekake
for a while = en stund
for free = gratis
from memory = etter hukommelsen
go ahead = bare si det, vær så god
go on = fortsette
grandson = barnebarn (gutt)
gust of wind = vindkast
heap = haug
hidden = skjult
in a hurry = med dårlig tid
in a way = på en måte
it's your turn = det er din tur
keeper = vokter
knitting = strikketøy /NITT-ing/
leaf (flertall: leaves) = blad
leave out = utelate
light up (lit up) = lyse opp
light year = lysår
livelong = hele den lange (gammelt ord)
lock = lås, å låse
nearest = nærmeste
one by one = én etter én
or rather = eller rettere sagt
pair = par
pass through = gå gjennom
pause = pause /påz/
peanut butter = peanøttsmør
prepared = forberedt
recording = opptak
right away = med en gang
sharpen = spisse
sideways = sidelengs
slip through = smette gjennom
snowstorm = snøstorm
somewhere = et sted
steer = styre
string = snor, streng
sway = svaie
take a break = ta en pause
tepee = tipi, kjegleformet telt /TII-pi/
the far end = den andre enden
the right way round = riktig vei
thoughtfully = ettertenksomt
throw away = kaste
thump = dunke, dunk
translator = oversetter
upside down = opp ned
waffle iron = vaffeljern
whoever = den som, hvem det enn er
word order = ordstilling
worry = bekymre seg
arrest = arrestere
beginning = begynnelse
cousin = søskenbarn /KAZZ-en/
critic = kritiker
curiosity = nysgjerrighet /kju-ri-ÅSS-iti/
inventor = oppfinner
keyboard = tastatur
librarian = bibliotekar /lai-BRÆ-ri-en/
musician = musiker /mju-ZISJ-en/
nail = spiker, negl
paddle = padle, åre
percent = prosent
picnic = piknik
player = spiller
producer = produsent
screenshot = skjermbilde
secretly = i hemmelighet
softly = mykt, lavt
storm in a teacup = mye bråk om ingenting
swap = bytte
territory = territorium
throne = trone
volcano = vulkan
winner = vinner
yeast = gjær /jist/`.split("\n").map(l => { const i = l.indexOf(" = "); return [`{en:${l.slice(0, i)}}`, l.slice(i + 3)]; }));
bok("engelsk-7", {
  navn: "Engelsk 7", under: "The Sixth Door", fag: ["engelsk"], trinn: 7, sett: ["engelsk-7"],
  om: "Fem elever i fem land lager et dataspill sammen. Vetle bor i Harstad, Carys i Wales, Tobi i Lagos, Sadie i Oklahoma, og Lachie bor elleve kilometer fra sin egen postkasse. Spillet heter *Five Doors*, og det har fem dører.\n\nEn mandag i januar har det seks.\n\nIngen av dem har laget den siste. Den er grønn, den er låst, og på den henger det en lapp: *Come again*. Noen bygger videre om natta, og leser alt de skriver. Hvem er det, hvorfor er setningene så rare, og hvem lyver?\n\nEngelsk 7 har fortellingen om *The Sixth Door*, og dessuten nyheter, en podkast, dikt, artikler, brev og oppskrifter på hvordan du skriver og snakker så folk vil høre mer. Grammatikken er forklart på norsk, med hjelp til uttalen, oppgaver på fem nivåer og ei stor ordliste.\n\n*Turn off the light, and you'll see where it comes from.*",
  bruk: "**Fortellingen** står i den lyse ruta, med *Ordhjelp* over eller ved siden av. Les hele teksten først, og se på ordhjelpen etterpå. Du trenger ikke forstå hvert ord for å forstå hva som skjer.\n\n**Boksene har navn fra spillverdenen.** *Bug found* viser feil som mange norske elever gjør, og hvordan du retter dem. *Power-up* er regelen i kortform. *Easter egg* er noe du ikke trenger å kunne, men som er sant. *Side quest* er noe å gjøre på ordentlig. *Two-player mode* gjør dere to og to. Er du alene, spiller du begge.\n\n**Si det høyt.** Uttalen står mellom skråstreker med norske bokstaver, og trykket er i store bokstaver: *electricity* /i-lek-TRISS-iti/. Z er en s med stemme, som ei bie. Dh er en th med stemme, som i *this*. En r til slutt eller foran en konsonant, som i *started*, høres nesten ikke i England, men godt i USA. Det er en hjelp, ikke en fasit. Hør på ordentlig engelsk så ofte du kan.\n\n**Britisk eller amerikansk?** Boka skriver britisk engelsk. Sadie skriver amerikansk, for det gjør hun hjemme. Begge deler er riktig, men velg én av dem og hold deg til den i samme tekst.\n\n**Sporene.** Alt du trenger for å løse gåten, står i fortellingen, i lappene og i figurene. Skriv ned det du legger merke til. Den som kan mest om språk, har størst sjanse. Ikke bla til kapittel 6.\n\n**Save point** kommer på slutten av hvert kapittel. Klarer du spørsmålene, er framgangen din lagret.\n\n### English instructions\n\nMange av oppgavene er på engelsk. Disse ordene får du bruk for:\n\n- *fill in* = fyll inn · *match* = finn det som hører sammen\n- *underline* = sett strek under · *rewrite* = skriv om\n- *sum up* = gi et sammendrag · *in your own words* = med dine egne ord\n- *give reasons* = begrunn · *swap roles* = bytt roller",
  ord: ORD,
  forside: () => {
    const { NATT, LYS, MORK, r, c, g, p, fig, folk, moth, rose, dor, stjerner } = verktoy();
    let v = r(0, 0, 1000, 1000, "#20264d"); for (let i = 0; i < 21; i++) v += r(i * 50, 0, 5, 760, "#1b2145"); for (let y = 0; y < 7; y++) for (let i = 0; i < 11; i++) v += r(i * 100 + 20 + (y % 2) * 50, 30 + y * 100, 12, 12, "#2a3163");
    v += r(0, 760, 1000, 240, "#5a4030") + r(0, 760, 1000, 14, "#7a5a40"); for (let i = 0; i < 12; i++) v += r((i * 211) % 1000 - 30, 800 + (i % 5) * 42, 150, 7, "#4c3527");
    return fig(1000, 1000, v + g(118, 760, 2.2, dor(4, 0, 0)) + g(882, 760, 2.2, dor(5, 0, 0)) + `<ellipse cx="500" cy="520" rx="330" ry="380" fill="${LYS}" opacity=".1"/><ellipse cx="500" cy="560" rx="240" ry="300" fill="${LYS}" opacity=".12"/>` + p("M352 762H648L860 1000H140Z", "#fff3a8", 'opacity=".34"') + g(500, 760, 3.1, dor(6, 0, 0, { nummer: false }) + r(-48, -6, 96, 6, "#fff3a8"))
      + ["tobi", "carys", "vetle", "sadie", "lachie"].map((n, i) => folk(n, 116 + i * 192, i % 2 ? 930 : 960, 10.500)).join("") + g(700, 250, 1, moth(0, 0, 13, { speil: true })) + `<circle cx="640" cy="222" r="70" fill="${LYS}" opacity=".18"/>`, "Pikseltegning av en mørk gang. I midten står en stor grønn dør med en hvit stjerne, og det lyser under den. Foran står Tobi, Carys, Vetle, Sadie og Lachie. Over dem flyr Moth med lykta si.", 1000);
  }
}
, () => {
  const { NATT, DYP, LYS, CYAN, FAG, MORK, GRAA, KREM, ROD, GRONN, BLAA, LILLA, GUL, RUST, p, s, c, el, r, g, tx, MONO, klipp, fig, folk, moth, mork, vindu, gang, stjerner, trapp, buss, baner, mote, Les, Spm, chat, epost, lapp, ark, oppslag, kort, lagre, klosser, setning, pil, toland, O, W, Par, Bygg, Sorter, Rekke, Valg, Bug, Regel, Egg, Quest, To, ut } = BOKER["engelsk-7"].verktoy();
  const starten = () => vindu(1000, 330, gang({ seks: 0, m: 150 }), { hoyre: "The Hallway", alt: "Spillet Five Doors. En mørk gang med fem fargede dører, nummerert fra 1 til 5. Moth, en liten møll med lykt, står ved den første døra. Veggen til høyre er tom." });
  const motVeggen = () => vindu(1000, 330, gang({ seks: 0, m: 868, my: 206, ekstra: [[930, 120], [948, 160], [940, 204]].map(([x, y]) => s(`M${x} ${y}h22`, "#fff8e8", 5)).join("") + tx(880, 92, "bump", { s: 26, f: "#fff8e8", font: MONO }) }), { hoyre: "The Hallway", alt: "Moth flyr mot den tomme veggen til høyre for dør nummer 5. Ordet bump står over henne." });
  const doraKommer = () => vindu(1000, 330, gang({ seks: 3, m: 748 }), { hoyre: "The Hallway", alt: "Gangen har fått en sjette dør. Den er grønn, har en hvit stjerne med åtte blader og nummeret 6. Det lyser under den. Moth står foran." });
  const tidslinja = () => fig(900, 210, r(0, 0, 900, 210, "#eef1fa") + [["9 January", "first meeting", 90, BLAA], ["12 March", "deadline", 560, ROD], ["20 March", "showcase", 800, GRONN]].map(([a, b, x, f]) => c(x, 104, 13, f) + tx(x, 70, a, { s: 25, f }) + tx(x, 150, b, { s: 23, v: 550 })).join("") + s("M103 104H547", MORK, 5) + s("M573 104H787", MORK, 5, 'stroke-dasharray="4 13"') + tx(325, 92, "nine weeks", { s: 22, v: 600 }) + tx(680, 92, "eight days", { s: 20, v: 600 }), "Tidslinje: 9. januar first meeting, 12. mars deadline, 20. mars showcase.", 760);
  const treR = () => fig(900, 300, [["1", "reduce", "Use less.", "Do I need it?", GRONN, 1], ["2", "reuse", "Use it again.", "Can somebody else use it?", CYAN, .86], ["3", "recycle", "Turn it into something new.", "Can it become something else?", BLAA, .72]].map(([n, a, b, d, f, k], i) => { const x = 10 + i * 297, h = 270 * k; return r(x, 290 - h, 286, h, f, 10) + tx(x + 143, 290 - h + 52, `${n}. ${a}`, { s: 34, f: "#fff", v: 800 }) + tx(x + 143, 290 - h + 94, b, { s: 21, f: "#fff", v: 550 }) + tx(x + 143, 290 - h + 128, d, { s: 19, f: "#fff", v: 500 }) + (i === 0 ? moth(x + 143, 280, 7) : ""); }).join(""), "Tre trinn i en trapp. Høyest står 1. reduce: use less. Så 2. reuse: use it again. Lavest 3. recycle: turn it into something new.", 860);
  const vaerKlima = () => fig(900, 250, r(0, 0, 444, 250, "#cfe3ee", 10) + r(456, 0, 444, 250, "#f6e6c4", 10) + tx(222, 44, "weather", { s: 32, f: BLAA, v: 800 }) + tx(678, 44, "climate", { s: 32, f: RUST, v: 800 }) + el(222, 112, 74, 28, "#8fa3b5") + c(190, 98, 30, "#8fa3b5") + c(244, 92, 36, "#8fa3b5") + s("M180 152l-10 26M222 152l-10 26M264 152l-10 26", BLAA, 6) + tx(222, 222, "It's raining today.", { s: 24, v: 600 }) + [3, 4, 3, 5, 4, 6, 5, 6, 7, 6, 8, 7].map((h, i) => r(532 + i * 25, 178 - h * 13, 17, h * 13, RUST)).join("") + s("M526 180H838", MORK, 3) + tx(678, 222, "Winters are wetter than they used to be.", { s: 21, v: 600 }), "Til venstre weather: en regnsky og It's raining today. Til høyre climate: søyler for mange år og Winters are wetter than they used to be.", 860);
  // Forsida av ei avis med tre overskrifter
  const avis = () => fig(900, 470, r(0, 0, 900, 470, "#fbfaf4") + r(0, 0, 900, 470, "none", 0, `stroke="${MORK}" stroke-width="5"`) + tx(450, 62, "The Morning Herald", { s: 46, v: 800, font: `font-family="'Kildeserif',Georgia,serif"` }) + s("M24 82H876M24 90H876", MORK, 2) + tx(450, 146, "GIRL, 12, SAVES DOG FROM ICY RIVER", { s: 38, v: 800 })
    + g(24, 168, 1, r(0, 0, 420, 270, "#cfe0e8") + r(0, 130, 420, 140, "#6f9db4") + trapp(0, 130, [2, 3, 4, 5, 4, 3, 2, 1, 1, 2, 3, 3, 2, 1, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, 1], "#9fb6c4", 16.2) + [[20, 170, 90], [160, 210, 120], [310, 160, 90]].map(([x, y, b]) => r(x, y, b, 14, "#eef5f8")).join("") + r(190, 168, 66, 26, "#8a5a3c") + r(244, 146, 32, 30, "#8a5a3c") + r(264, 158, 20, 12, "#6d4529") + r(258, 154, 6, 6, MORK) + r(176, 160, 18, 10, "#8a5a3c") + r(244, 146, 8, 20, "#6d4529")) + ["two police officers watched", "from the bridge while Emma", "Price lay down on the ice and", "pulled the dog out with her", "scarf. “He wasn't happy, but", "he was very wet,” she says."].map((t, i) => tx(464, 196 + i * 27, i ? t : "Two police officers watched", { s: 20, a: "start", v: 500, font: `font-family="'Kildeserif',Georgia,serif"` })).join("")
    + s("M464 352H876", MORK, 2) + tx(464, 384, "BRIDGE TO CLOSE IN MAY", { s: 25, a: "start", v: 800 }) + tx(464, 424, "STORM DAMAGES 40 HOUSES,", { s: 23, a: "start", v: 800 }) + tx(464, 450, "NO ONE INJURED", { s: 23, a: "start", v: 800 }), "Forsida på ei avis med tre overskrifter: Girl, 12, saves dog from icy river. Bridge to close in May. Storm damages 40 houses, no one injured. Bildet viser en hund i ei elv med is.", 860);
  const pyramide = () => fig(900, 250, [["Who? What? Where? When?", 860, FAG], ["Why? How?", 600, LILLA], ["What people say", 400, BLAA], ["Extra", 200, GRAA]].map(([t, b, f], i) => p(`M${430 - b / 2 + 20} ${10 + i * 58}H${430 + b / 2 + 20}L${430 + b / 2 - 60} ${62 + i * 58}H${430 - b / 2 + 100}Z`, f) + tx(450, 45 + i * 58, t, { s: 24, f: "#fff" })).join(""), "En pyramide på hodet. Øverst og bredest: Who, what, where, when. Så: Why, how. Så: What people say. Nederst: Extra.", 760);
  // Tobi tegner uttrykkene ord for ord
  const idiomer = () => { const rute = (i, f, t, inni) => g(10 + (i % 3) * 330, 10 + Math.floor(i / 3) * 266, 1, r(0, 0, 320, 256, f, 10) + inni + r(0, 208, 320, 48, "#0d1020", 0, 'opacity=".86"') + tx(160, 240, t, { s: 21, f: "#fff" }));
    return fig(1000, 542, r(0, 0, 1000, 542, "#fff")
      + rute(0, "#fbe2ea", "a piece of cake", p("M90 176L230 128V84L90 132Z", "#f7d9a8") + p("M90 132L230 84L250 104L120 156Z", "#fff4f7") + p("M90 132L120 156V196L90 176Z", "#e9b878") + p("M120 156L250 104V146L120 196Z", "#f1c98d") + p("M120 172L250 122V132L120 184Z", FAG) + c(196, 88, 15, ROD) + s("M196 74q4 -16 18 -20", GRONN, 5))
      + rute(1, "#d8ebf5", "break the ice", r(60, 100, 200, 96, "#a8d3e8", 6) + r(60, 100, 200, 14, "#d9f0fa", 6) + s("M160 100L148 128L172 150L156 196M148 128L112 144M172 150L212 158", "#fff", 5) + g(196, 40, 1, r(-6, 0, 12, 86, "#8a5a3c", 3) + r(-36, 40, 72, 28, "#4a5566", 5), { snu: 24 }))
      + rute(2, "#cfd6e2", "It's raining cats and dogs", el(160, 30, 130, 24, "#6d7787") + [[60, 80, "#c67a3a", 1], [140, 116, "#5b4a3c", 0], [214, 74, "#8b8f96", 1], [268, 128, "#c9a26a", 0], [84, 156, "#a9764a", 0]].map(([x, y, f, k]) => r(x - 20, y, 38, 20, f, 6) + r(x + 8, y - 14, 24, 24, f, 6) + (k ? p(`M${x + 10} ${y - 12}l4 -12l6 10zM${x + 22} ${y - 12}l6 -10l4 12z`, f) : r(x + 4, y - 14, 8, 18, mork(f, .7), 3)) + r(x - 28, y - 8, 10, 14, f, 3) + r(x + 17, y - 6, 4, 4, MORK) + r(x + 26, y - 6, 4, 4, MORK)).join("") + s("M30 60l-6 18M104 66l-6 18M180 60l-6 18M296 70l-6 18M26 150l-6 18M170 170l-6 18M236 168l-6 18", BLAA, 4))
      + rute(3, "#e6def0", "a storm in a teacup", p("M84 116H224C222 172 200 196 154 196C108 196 86 172 84 116Z", "#fff") + s("M222 130c40 -6 40 44 -10 42", "#fff", 11) + p("M92 118H216C190 130 176 108 154 120C132 132 116 110 92 118Z", "#8a5a3c") + el(154, 70, 62, 20, "#5b6472") + c(126, 58, 22, "#5b6472") + c(172, 54, 27, "#5b6472") + p("M158 84L140 112H154L146 138L178 104H162L172 84Z", LYS))
      + rute(4, "#dfead9", "spill the beans", g(150, 104, 1, r(-52, -36, 104, 72, "#b8bfca", 6) + r(-40, -36, 80, 72, ROD) + tx(0, 9, "BEANS", { s: 22, f: "#fff" }) + r(-56, -38, 10, 76, "#8d96a5", 4), { snu: 152 }) + [[232, 138], [246, 160], [218, 166], [262, 184], [234, 190], [204, 190], [276, 164]].map(([x, y]) => el(x, y, 9, 6.500, "#d9743a", `transform="rotate(25 ${x} ${y})"`)).join(""))
      + rute(5, "#fbeac2", "It rings a bell", p("M160 54C116 54 118 130 96 160H224C202 130 204 54 160 54Z", LYS) + r(88, 158, 144, 14, "#d9a22c", 6) + c(160, 180, 13, "#a9761a") + c(160, 48, 10, "#d9a22c") + s("M74 84q-16 26 -4 54M246 84q16 26 4 54M54 74q-24 38 -6 76M266 74q24 38 6 76", "#c98f1e", 5)), "Seks tegninger av uttrykk, ord for ord: a piece of cake er et kakestykke, break the ice er en hammer som knuser is, It's raining cats and dogs er katter og hunder som faller fra himmelen, a storm in a teacup er et uvær over en tekopp, spill the beans er en boks bønner som renner ut, og It rings a bell er ei klokke som ringer.", 1000); };
  return ut([
{ navn: "The Hallway", f: starten(), laer: ["Snakke om jobber, framtid og penger med riktige ord", "Forklare miljøproblemer og løsninger på engelsk", "Lese og skrive nyheter, og forstå overskrifter", "Bruke faste uttrykk som ikke betyr det de sier", "Slå opp i ordbok og velge riktig ord"], inn: [
  "Klokka er halv ti en lørdagskveld i Harstad. Ute er det kaldt og svart. Vetle sitter ved kjøkkenbordet med hodetelefoner på og venter på fire folk han aldri har møtt.\n\nDe er med i *Level Up*, et samarbeid mellom skoler i fem land. Elevene er delt i lag på fem, én fra hvert land, og hvert lag skal lage et dataspill. Alt foregår på engelsk. Læreren som leder prosjektet, heter Ms Rao og arbeider på en skole i Cardiff i Wales.\n\nLaget til Vetle heter Team Lag. På engelsk er <lag> den irriterende forsinkelsen du får når nettet er tregt. På norsk betyr det noe helt annet, og det var derfor Vetle foreslo det.",
  { f: kort([["vetle", "Vetle, 12", "Harstad, Norway", "Programs the game. Likes it when things work."], ["carys", "Carys, 13", "Caernarfon, Wales", "Tests the game and finds every mistake. Speaks Welsh at home."], ["tobi", "Tobi, 12", "Lagos, Nigeria", "Draws everything. Speaks English and Yoruba, often in the same sentence."], ["sadie", "Sadie, 13", "Tahlequah, Oklahoma, USA", "Writes the story. She's a citizen of the Cherokee Nation."], ["lachie", "Lachie, 12", "A cattle station near Alice Springs, Australia", "Makes the sound. His school is on the internet."], ["rao", "Ms Rao", "Cardiff, Wales", "Leads the project. Grew up in Mumbai, India."]]), t: "Team Lag. Figurene har Tobi tegnet, én piksel om gangen." },
  { tab: [["Navn", "Slik sier du det", "Sted", "Slik sier du det"], ["Carys", "/KARR-is/", "Caernarfon", "/kar-NAR-von/"], ["Tobi", "/TOU-bi/", "Lagos", "/LEI-gås/"], ["Sadie", "/SEI-di/", "Tahlequah", "/TÆLL-e-kwå/"], ["Lachie", "/LÅKK-i/", "Alice Springs", "/ÆLL-is SPRINGZ/"], ["Rao", "/rau/", "Cardiff", "/KAR-dif/"]], t: "Lachie er kort for Lachlan. Tobi er kort for Oluwatobi." },
  "Spillet deres heter <Five Doors>. Du er Moth, en liten møll med lykt. Hun flyr i en gang med fem dører, og bak hver dør er det en bane fra stedet der en av de fem bor. På papiret er det altså et helt vanlig skoleprosjekt.",
  { f: ark("Saturday meeting: what time is it?", [["Harstad", "half past nine in the evening", "21.30"], ["Lagos", "half past nine in the evening", "21.30"], ["Caernarfon and Cardiff", "half past eight in the evening", "20.30"], ["Tahlequah", "half past two in the afternoon", "14.30"], ["Alice Springs", "six o'clock on Sunday morning", "06.00"]], { f: BLAA, min: 8 }), t: "Alle møtes samtidig, men klokka er ikke det samme. Tabellen gjelder i januar og februar." },
  Regel("**The Level Up rules**\n\n- <We use first names only. No surnames, no addresses, no phone numbers.>\n- <Nobody outside the project gets an account.>\n- <Never share your password, not even with a friend.>\n- <If something feels wrong, tell Ms Rao or another adult you trust. You're never in trouble for asking.>", { navn: "Before you start" }),
  "**Et råd før du begynner:** Hold av ei side bakerst i skriveboka, og kall den <Clues>. Skriv opp alt som er litt rart. Du kommer til å trenge den."
], del: [
  { navn: "What do you do?", ferd: ["e7-jobb"], km: "KM13357 KM13358", antall: [1, 1, 1, 1, 0], inn: [
    Les("Six in the morning", "Fortellingen om <The Sixth Door>, del 1. Lørdag 9. januar.", `“Can everybody hear me?” asked Ms Rao. Five faces looked back at her, and four of them nodded. The fifth was upside down.

      “Sorry,” said Lachie, and he turned his laptop the right way round. “It's six in the morning here. I'm a morning person, but my laptop isn't.”

      “A game studio would have three hundred people and four years to do this,” said Ms Rao. “There are five of you, and you've got nine weeks. So here's my first question. What do you do?”

      “I'm a programmer,” said Vetle. “I mean, I'd like to become one. I like it when things work.”

      “I'm an artist,” said Tobi. He held up a drawing of a yellow bus with a worried face. “My mum's a nurse and my uncle's an engineer, so in my family somebody can always fix you or your fridge.”

      “I'm interested in telling stories,” said Sadie. “My grandpa was a firefighter for thirty years, and now he's a storyteller. He says the second job is harder.”

      “I'll do the sound,” said Lachie. “There's a lot of silence out here, so you learn to notice small things.”

      Everybody looked at Carys. “My dad's an electrician, and my mum's a translator,” she said. “I'm good at … What do you call a person who finds other people's mistakes?”

      “Annoying,” said Sadie, but she smiled.

      “A tester,” said Ms Rao. “Every studio needs one. And I'm the producer. That means that I'm responsible for you. If something feels wrong, you tell me, even if it's small.”

      “There *is* something small,” said Carys, and she shared her screen.

      Moth was standing in the hallway in front of the five doors. Carys took her hands off the keyboard. Moth turned around, flew to the far end and began to bump against the empty wall. Bump. Bump. Bump.

      “She does that every time,” said Carys. “We've told her to fly towards the light. But there's no light there.”

      “I'll fix it tomorrow,” said Vetle.

      He didn't, because he couldn't find anything wrong.`, "upside down = opp ned; the right way round = riktig vei; become = bli; worried = bekymret; fridge = kjøleskap; notice = legge merke til; translator = oversetter; annoying = irriterende; responsible = ansvarlig; hallway = gang; the far end = den andre enden; bump = dunke; towards = mot"),
    { f: motVeggen(), t: "Moth flies towards the light. There is no light here. Or is there?" },
    Spm(["Why is it a good idea to let Lachie do the sound?", "<There's a lot of silence where he lives, so he notices small things.>"], ["What does Vetle mean by <“I mean, I'd like to become one”>?", "Han er ikke programmerer på ordentlig ennå, men han har lyst til å bli det."], ["Hvorfor sier Ms Rao at de skal si fra også om små ting?", "Hun har ansvaret for dem. Små ting kan være starten på noe større, og det er lettere å ordne opp tidlig."]),
    "### Hun er *en* snekker\n\nPå norsk sier vi «Hun er snekker». På engelsk må artikkelen være med: <She's **a** carpenter.> Begynner yrket med en vokallyd, bruker du <an>: <**an** artist, **an** electrician, **an** engineer>. Det er lyden som teller. <Hour> begynner med vokallyd, så det heter <an hour>.\n\nSkal du spørre hva noen jobber med, er spørsmålet kort: <What do you do?> Eller du kan si <What does your mum do?> eller <What's your job?>",
    { tab: [["Endelse", "Yrker", "Uttale"], ["<-er>", "<programmer, plumber, firefighter>", "/PROU-græm-er/, /PLAMM-er/ (stum b)"], ["<-or>", "<actor, inventor, translator>", "/ÆK-ter/, trykk som i verbet"], ["<-ist>", "<artist, scientist, journalist>", "/SAI-en-tist/, trykk først"], ["<-ian>", "<electrician, musician, librarian>", "/mju-SISJ-en/, trykk rett foran <-ian>"], ["andre", "<nurse, architect, cook, vet>", "/AR-ki-tekt/, ch er /k/"]], t: "Mange yrker lages av et verb eller et fag og en endelse. <A plumber> er en rørlegger, <a vet> er en dyrlege." },
    "Bruk navn som passer for alle. <Fireman> har blitt <firefighter>, <policeman> har blitt <police officer>, og <chairman> er ofte bare <chair>. Norsk har gjort det samme: *brannkonstabel* og *leder*.",
    Bug("<My dad is electrician. What do you work with? I'm good in drawing. I'm interested in to cook. I want to be a cooker.>", "<My dad is **an** electrician. What do you **do**? I'm good **at** drawing. I'm interested in **cooking**. I want to be a **cook**.>\n\n<A cooker> er en komfyr. Etter <good at> og <interested in> kommer verbet med <-ing>."),
    "### Penger og drømmer\n\nHer er ordene du trenger når du snakker om arbeid og framtid. Lær dem sammen med verbet de hører sammen med.",
    { tab: [["Engelsk", "Norsk", "I en setning"], ["<apply for>", "søke på", "<She applied for a job at the zoo.>"], ["<earn>", "tjene", "<Nurses should earn more.>"], ["<salary>", "lønn", "<The salary is low, but the work is fun.>"], ["<experience>", "erfaring", "<I've got no experience, but I learn fast.>"], ["<skill>", "ferdighet", "<Listening is an important skill.>"], ["<hire>", "ansette", "<The studio has hired two artists.>"], ["<part-time>", "deltid", "<My brother works part-time in a shop.>"]] },
    { f: ark("Help wanted: door designer", ["Our studio makes games for people who like to be a little bit lost. We're looking for somebody who can design doors.", "-", ["You …", "are patient, can draw, and have opened at least one door before."], ["We offer …", "a fair salary, flexible hours and free soup."], ["Experience", "is useful, but not necessary. Curiosity is."], ["Apply by", "31 January. Tell us about a door that you remember."]], { f: CYAN, min: 6 }), t: "Ordhjelp: <patient> tålmodig · <fair> rettferdig · <curiosity> nysgjerrighet. Tobi fant annonsen på en ekte spillnettside. Han påstår det, i hvert fall." },
    { eks: "Du skal fortelle om drømmejobben din i fire setninger. Hvordan gjør du det?", los: ["Hva: <I'd like to become a marine biologist.>", "Hvorfor: <I'm interested in animals that live in the deep sea.>", "Hva du kan: <I'm good at swimming, and I don't mind being cold.>", "Hva du må lære: <I need to learn more science first.> Med <I'd like to> høres det ut som en drøm, med <I'm going to> som en plan."] },
    To("Be reporters. Ask each other these questions, and ask at least one follow-up question every time.\n\n- <What do your parents, or other adults you know, do?>\n- <What are you good at? How did you learn it?>\n- <Is it more important to earn a lot of money or to enjoy your job?>\n- <Which job would you never apply for?>"),
    Egg("Før vekkerklokka ble vanlig, fantes det folk i Storbritannia som gikk rundt om morgenen og banket på vinduet med en lang stang, så arbeiderne kom seg opp i tide. En slik en het <a knocker-upper>. Yrker kommer og går. Spilldesigner fantes ikke da besteforeldrene dine var små."),
    Regel("<She's **an** artist.> Yrker må ha <a> eller <an>.\n\n<What do you do?> = Hva jobber du med?\n\n<good **at** drawing, interested **in** cooking>: verbet får <-ing>.")
  ], oppg: [
    O(1, "Write <a> or <an>.\n\na) ____ actor b) ____ plumber c) ____ engineer d) ____ vet e) ____ electrician f) ____ hour", "a) <an> b) <a> c) <an> d) <a> e) <an> f) <an>"),
    Par(2, "Match the job and the description.", [["<a translator>", "<moves words from one language to another>"], ["<a plumber>", "<comes when water is in the wrong place>"], ["<an architect>", "<draws houses before they exist>"], ["<a journalist>", "<asks questions and writes down the answers>"], ["<a scientist>", "<finds out how the world works>"]]),
    O(3, "Skriv på engelsk.\n\na) Hva jobber søstera di med? b) Hun er journalist. c) Jeg er flink til å tegne. d) Broren min har lyst til å bli brannkonstabel.", "a) <What does your sister do?> b) <She's a journalist.> c) <I'm good at drawing.> d) <My brother would like to become a firefighter.> eller <My brother wants to be a firefighter.>", { linjer: 4 }),
    O(3, "Read the advert for a door designer.\n\na) What must you be able to do? b) Do you need experience? c) What do you have to write about when you apply?", "a) <You must be able to draw, and you must be patient.> b) <No. It's useful, but not necessary.> c) <A door that you remember.>", { linjer: 3 }),
    W(4, "Answer the advert. Write four or five sentences about a door you remember and about what you are good at.", 5, "<I remember the door to my grandfather's boat house. It was so low that everybody hit their head, except me. I'm good at drawing, and I'm patient, because I have two little sisters. I have no experience, but I have opened many doors.>"),
    W(5, "Invent a job that doesn't exist yet, and write an advert for it. What does the person do? Which skills are important? What do you offer? Write at least seven sentences.", 0, "<HELP WANTED: homework translator. We are looking for somebody who can explain homework to parents. You are patient and good at drawing. You speak two languages: “teacher” and “tired”. You will work between five and seven in the evening. We offer a small salary and big dinners. Experience with little brothers is useful. Apply before the next maths test!>")
  ] },

  { navn: "Five levels, one planet", ferd: ["e7-miljo"], km: "KM13357 KM13364", antall: [1, 1, 1, 1, 1], inn: [
    "Temaet for alle spillene i Level Up er <Our planet>. Hver av de fem har valgt noe de kjenner hjemmefra. Slik presenterer de banene sine på prosjektsiden.",
    { f: baner(), t: "De fem banene. Den siste ruta er bare tom plass, mener Vetle." },
    Les("The levels", "Presentasjonen på prosjektsiden, søndag 10. januar.", `**1 The Slate Mine, by Carys.** Slate from the mountains behind my town covers roofs all over the world. Then most of the mines closed, and huge heaps of grey stone were left behind. In my level, Moth has to build bridges out of that waste. You can't collect anything new. You can only reuse what's already there.

      **2 The Go-Slow, by Tobi.** In Lagos, a traffic jam is called a go-slow. My city is one of the biggest in Africa, and sometimes it feels as if everybody is in front of you in the queue. Old engines pollute the air, and that makes people ill. Moth jumps from roof to roof on the yellow buses. Every time you persuade a driver to share a ride, the air gets a little clearer. When you can see the lagoon, you've won.

      **3 The Storm Cellar, by Sadie.** We get tornadoes here, so when the siren goes off, my family goes down into the cellar with a flashlight, a radio and the dog. In my level, Moth has ten minutes to get all the neighbors to safety. You can't fight extreme weather. You can only be prepared and look out for each other. That's my favorite part.

      **4 The Longest Road, by Lachie.** Our letterbox is eleven kilometres from the house. In a drought it hardly rains for years, and then we save every drop. The water from the shower goes to the vegetables. Moth has to cross the desert with one bottle. You can drink it or share it, but if you waste it, you have to start again. Heaps of people say it's too hard. Good. It is.

      **5 The Last Bus, by Vetle.** Harstad is so far north that the sun doesn't rise at all from the beginning of December until about 10 January. The last bus has left, nobody's at home, and all the lamps are on. Moth goes from house to house and turns them off. The darker the town gets, the better you can see the northern lights, and they show you the way. Moth wears mittens in my level. My grandmother has knitted the real ones, and I've copied the pattern.`, "slate = skifer; heap = haug; waste = avfall (substantiv), sløse (verb); reuse = bruke om igjen; queue = kø /kju/; pollute = forurense; persuade = overtale; flashlight = lommelykt (UK: torch); extreme weather = ekstremvær; prepared = forberedt; drought = tørke /draut/; drop = dråpe; desert = ørken; mitten = vott; pattern = mønster"),
    Spm(["Which two levels are about using less of something?", "<Level 4 (water) and level 5 (electricity).> Nivå 1 handler om å bruke noe om igjen."], ["How does Moth get home in level 5?", "<The northern lights show her the way. She can only see them when it's dark enough.>"], ["Finn to steder der Sadie skriver amerikansk.", "<Neighbors, favorite> og <flashlight>. Britisk: <neighbours, favourite, torch>."]),
    "### Bruke mindre, bruke igjen, bruke på nytt\n\nTre ord som begynner på <re-> hører sammen. Rekkefølgen er ikke tilfeldig: Det beste for miljøet er det vi aldri kjøper.",
    { f: treR(), t: "Uttale: /ri-DJUS/, /ri-JUZ/ og /ri-SAI-kl/. Legg merke til at <reuse> har stemt s når det er et verb." },
    { tab: [["Problem", "Hva skjer?", "Hva kan vi gjøre?"], ["<pollution>", "<Cars and factories pollute the air.>", "<take the bus, share a ride>"], ["<waste>", "<We throw away food and clothes.>", "<repair, borrow, buy second-hand>"], ["<drought>", "<Plants die because it doesn't rain.>", "<save water, plant trees>"], ["<flood>", "<Rivers rise and fill the streets.>", "<protect forests and wetlands>"], ["<endangered species>", "<Animals lose their homes.>", "<protect the places where they live>"]], t: "<Flood> uttales /fladd/, og <species> er både entall og flertall: <one species, two species> /SPII-sjiz/." },
    { f: vaerKlima(), t: "<Weather> er det du ser ut av vinduet i dag. <Climate> er hvordan været pleier å være gjennom mange år. Ett kaldt døgn sier ingenting om klimaet." },
    "### Hvordan? *By* og verb med -ing\n\nVil du forklare **hvordan** noe kan gjøres, er <by> + <-ing> det nyttigste du har. Det svarer til «ved å» på norsk: <We can save water **by taking** shorter showers. You win **by turning off** the lamps.>",
    Bug("<Close the light. We must take care on the nature. We are running out for water. You can help with to recycle.>", "<**Turn off** the light. We must take care **of nature**. We are running out **of** water. You can help **by recycling**.>\n\n<Nature> har ikke <the> når du mener naturen i det hele."),
    "### Ordboka er et kart, ikke en fasit\n\nVetle skulle skrive at Moth sparer strøm. Han slo opp «strøm» og tok det første ordet han så. Dagen etter lurte Carys på hvorfor Moth prøvde å redde en bekk: <Moth saves the stream.> Slår du opp et norsk ord, får du ofte flere engelske, og de betyr ikke det samme.",
    { f: `<div>${oppslag("electricity", "/i-lek-TRISS-iti/", [["substantiv", ["strøm i ledningene: <Moth saves electricity.>"]]])}${oppslag("current", "/KARR-ent/", [["substantiv", ["strøm i vann eller luft: <The current was too strong to swim in.>"]], ["adjektiv", ["nåværende: <the current time>"]]])}${oppslag("stream", "/striim/", [["substantiv", ["bekk: <We crossed a stream.>"]], ["verb", ["strømme: <to stream a film>"]]])}</div>`, t: "Tre oppslag for «strøm». Det er eksemplene som avslører hvilket ord du skal ha." },
    "Slik bruker du en nettordbok:\n\n1. Se på **ordklassen**. Trenger du et verb eller et substantiv?\n2. Les **eksemplet**. Likner det på setningen din?\n3. Slå opp **tilbake**. Gir det engelske ordet det norske ordet du startet med?\n4. Hør på **uttalen**, og si ordet høyt.\n\nEt oversettingsprogram er raskt og blir stadig bedre, men det vet ikke hva du mente. Kjenner du ikke igjen et ord i forslaget, må du slå det opp før du bruker det.",
    To("Which of these would make the biggest difference where you live? Agree on a top three, and explain why.\n\n<fewer cars in the town centre · mending clothes instead of buying new ones · shorter showers · eating leftovers · planting trees · turning down the heating>\n\n<I think … would help most because … · Yes, but don't forget that … · We could start by …>"),
    Quest("**The lamp count.** Walk through your home tonight and count the lamps that are on in empty rooms. Write the result in English: <There were six lamps on, and nobody was in the room.> Count again tomorrow. Did anything change?"),
    Regel("<Turn off> the light. <Close> the door.\n\n<by + -ing> = ved å: <You can help **by reusing** things.>\n\n<Reduce, reuse, recycle>: i den rekkefølgen.")
  ], oppg: [
    Sorter(1, "Is it about weather or climate?", { "<weather>": ["<It's snowing in Harstad tonight.>", "<Take an umbrella!>"], "<climate>": ["<Summers are hotter than fifty years ago.>", "<It usually rains a lot in Wales.>"] }),
    O(2, "Fill in: <drought, waste, pollution, flood, species>.\n\na) After three days of rain there was a ____ in the valley. b) Nothing grows during a ____. c) Don't ____ food. d) Tigers are an endangered ____. e) Air ____ makes it hard to breathe.", "a) <flood> b) <drought> c) <waste> d) <species> e) <pollution>"),
    O(3, "Gjør ferdig setningene med <by> + <-ing>.\n\na) You can save electricity ____ (turn off) the lights. b) We can help the bees ____ (plant) flowers. c) You can reduce waste ____ (repair) your bike.", "a) <by turning off> b) <by planting> c) <by repairing>"),
    O(3, "Bruk oppslagene over. Hvilket ord for «strøm» trenger du her?\n\na) Strømmen gikk klokka åtte. b) Strømmen i elva tok med seg paddleåra. c) Vi har ikke strøm på hytta.", "a) <electricity: The electricity went off at eight.> b) <current: The current took the paddle.> c) <electricity: We don't have electricity at the cabin.> I a og c kan du også si <power>."),
    O(4, "Slå opp disse ordene i en ordbok på nettet. Finn to ulike engelske ord for hvert, og skriv en setning som viser forskjellen.\n\na) kort b) bane c) rett", "For eksempel: a) <Here's my library card. The film was short.> b) <The running track is wet. I'm stuck on level three.> c) <You're right. The road is straight.> (Rett kan også være <dish>, en matrett.)", { linjer: 5 }),
    W(5, "Write the text for level 6: a level from **your** home town or village. Which problem is it about? What does Moth have to do? How do you win? Write at least eight sentences, and use <by + -ing> twice.", 0, "<**The Fishing Net.** My level is about old fishing nets that are lost in the sea. They still catch fish, but nobody ever comes to collect them. Moth has to swim down and cut them into pieces. She can only hold her breath for one minute. You win by collecting ten nets before the seals come. You can get more air by helping crabs that are stuck. The nets become new bags, so nothing is wasted. It's dark and cold, and it's beautiful.>")
  ] },

  { navn: "A door in the wall", ferd: ["e7-nyheter"], km: "KM13357 KM13363", antall: [1, 1, 1, 1, 1], inn: [
    "Mandag 11. januar kom Vetle hjem fra skolen, fant fram noe å spise og åpnet spillet for å lete etter feilen med Moth. Fem minutter senere var hele laget på nett.",
    { f: doraKommer(), t: "The hallway on Monday evening, 11 January." },
    { f: chat([["vetle", "Who built that?"], ["tobi", "Not me, but I like the star. It's the one on your mittens, Vetle."], ["vetle", "I haven't touched it. Half of Norway has that star on its mittens!"], ["carys", "So THAT's why Moth flew into the wall. There was already a light behind it."], ["sadie", "I tried the handle. It's locked."]], { tittel: "The Board, Monday 11 January" }) },
    { f: chat([["lachie", "Maybe somebody from another team is having a laugh?", "tuller med oss"], ["rao", "Nobody from outside can get in. There are six accounts on this project: your five and mine. And I can't draw."], ["sadie", "So it's one of us."], ["tobi", "I'm looking at all of you."]]) },
    "Danny, som skriver nyhetsbrevet til Level Up, fikk høre om døra. På fredag kunne alle lagene lese dette:",
    Les("Mystery door found in school game", "Fra nyhetsbrevet <Level Up Weekly>, fredag 15. januar. Skrevet av Danny.", `Players who test *Five Doors* this week may get a surprise. The game now has six.

      The new door was discovered on Monday evening by Team Lag, five pupils who are making a game about our planet. It's green, it has a white star on it, and it's locked. It stands at the end of a hallway where there used to be an empty wall.

      “None of us has built it,” says Carys, 13, who tests the game. “I've asked everybody twice.”

      The project leader, Ms Rao, isn't worried. According to her, only members of the team can change the game. “Somebody is having a bit of fun,” she says. “So far, the door hasn't done any harm.”

      Not everybody is as calm. A member of another team, who doesn't want to give his name, believes that the door “was there all the time” and that “we just couldn't see it”. There's no evidence for this.

      Team Lag has asked the builder to open the door. The team hasn't received an answer yet. *Five Doors* will be shown to the public on 20 March.`, "discover = oppdage; used to be = pleide å være; according to = ifølge; member = medlem; harm = skade; calm = rolig; evidence = bevis; receive = motta; the public = publikum"),
    Spm(["Who found the door, and when?", "<Team Lag found it on Monday evening.>"], ["Which sentence in the article is an opinion that nobody can prove?", "At døra «var der hele tiden». Danny skriver selv at det ikke finnes bevis for det."], ["How does Moth's strange behaviour in the first meeting make sense now?", "Det var allerede et lys bak veggen. Moth flyr mot lys, så noen hadde begynt å bygge før døra kom."]),
    "### Seks spørsmål gir deg nyheten\n\nEn nyhet svarer på <who, what, where, when, why> og <how>. Det viktigste kommer først, i motsetning til i en fortelling, der du må vente på slutten. Slik kan leseren stoppe hvor som helst og likevel ha fått med seg hovedsaken.",
    { f: pyramide(), t: "Nyheten står på hodet: Det viktigste øverst, det minst viktige nederst." },
    "### Overskriftsspråk\n\nOverskrifter har sin egen grammatikk. Små ord som <a, the> og <is> forsvinner, og det som alt har skjedd, står ofte i **nåtid**. Det som skal skje, får bare <to>.",
    { f: avis(), t: "Avisa er oppdiktet, men overskriftene er skrevet slik ekte aviser gjør det." },
    { tab: [["Overskrift", "Slik ville du sagt det"], ["<Girl, 12, saves dog>", "<A twelve-year-old girl **has saved** a dog.>"], ["<Bridge to close in May>", "<The bridge **will close** in May.>"], ["<Storm damages 40 houses>", "<A storm **has damaged** forty houses.>"], ["<No one injured>", "<Nobody **was** injured.>"]] },
    { tab: [["Emne", "Ord du møter"], ["ulykker", "<accident, rescue, survive, injured, damaged, witness>"], ["politikk", "<election, vote, prime minister, government, law>"], ["kriminalitet", "<steal, thief, arrest, suspect, prison>"], ["folk", "<winner, award, volunteer, record, celebrate>"]], t: "Mennesker og dyr blir <injured> /IN-djerd/. Ting blir <damaged> /DÆM-idjd/." },
    Bug("<The news are bad. The police is looking for a thief. According to me, he's far away. A car was injured.>", "<The news **is** bad. The police **are** looking for a thief. **In my opinion**, he's far away. A car was **damaged**.>\n\n<News> er entall selv om det slutter på s. <The police> er alltid flertall. <According to> bruker du om andre, aldri om deg selv."),
    { eks: "Hva betyr overskriften <TOWN TO VOTE ON NEW SKATE PARK>, og hvordan ville du sagt det til en venn?", los: ["Finn verbet: <to vote>. Etter <to> handler det om noe som skal skje.", "Sett inn småordene: <**The** town **is going to** vote on **a** new skate park.>", "Si det til en venn: <You know what? They're going to vote on the skate park!> Byen skal altså stemme over en ny skatepark."] },
    To("One of you is a reporter, and the other found the door. The reporter asks six questions: <who, what, where, when, why> and <how>. If you don't know the answer, say so:\n\n- <I'm afraid I don't know yet.>\n- <We're still trying to find out.>\n- <I'd rather not guess.>\n\nSwap roles, and make the interview about something that has really happened at school."),
    Egg("<News> ser ut som flertallet av <new>, og det er det også, «nye ting». Men det finnes en seiglivet historie om at ordet er laget av <north, east, west, south>. Den er ikke sann. Den er bare god, og derfor sprer den seg."),
    Regel("<The news **is** good. The police **are** here.>\n\n<**According to** the police, …> (andre) · <**In my opinion**, …> (meg)\n\nFolk blir <injured>, ting blir <damaged>.")
  ], oppg: [
    Sorter(1, "Injured or damaged?", { "<injured>": ["<two cyclists>", "<a horse>", "<the driver>"], "<damaged>": ["<the roof>", "<a parked car>", "<the bridge>"] }),
    O(2, "Write <is> or <are>.\n\na) The news ____ on at seven. b) The police ____ looking for a witness. c) ____ the news true? d) The police ____ very helpful.", "a) <is> b) <are> c) <Is> d) <are>"),
    O(3, "Skriv overskriftene som hele setninger.\n\na) <BOY, 11, WINS CHESS PRIZE> b) <LIBRARY TO OPEN ON SUNDAYS> c) <FIRE DAMAGES OLD CHURCH> d) <TWO WOMEN RESCUED FROM BOAT>", "For eksempel: a) <An eleven-year-old boy has won a chess prize.> b) <The library will open on Sundays.> c) <A fire has damaged an old church.> d) <Two women have been rescued from a boat.> eller <Two women were rescued from a boat.>", { linjer: 5 }),
    O(4, "Find the answers in Danny's article.\n\na) Who? b) What? c) Where in the game? d) When? e) Why? f) Which of the six questions does the article *not* answer, and why?", "a) <Team Lag> b) <They discovered a new door.> c) <At the end of the hallway.> d) <On Monday evening (11 January).> e) og f) Artikkelen svarer ikke på <why> og heller ikke på <how>, for ingen vet ennå hvem som har bygd døra. Danny skriver bare det han vet.", { linjer: 5 }),
    O(4, "Make headlines. Use no more than seven words.\n\na) A thief has stolen three hundred garden gnomes from a shop. b) The school will get a new roof in August. c) A ninety-year-old man has learnt to swim.", "For eksempel: a) <THIEF STEALS 300 GARDEN GNOMES> b) <SCHOOL TO GET NEW ROOF> c) <MAN, 90, LEARNS TO SWIM>", { linjer: 3 }),
    W(5, "Write a news article (at least 100 words) about something small that happened at your school or at home. Write it as if it were very important. Start with a headline, answer the six questions, and use one quotation and <according to>.", 0, "<**BANANA FOUND BEHIND BOOKCASE.** A brown banana was found in classroom 7B on Tuesday. According to the teacher, it had been there since before Christmas. Two pupils discovered it when they were looking for a pencil. “We smelled it before we saw it,” says one of them. Nobody was injured, but a maths book was badly damaged. The police are not looking for anyone. The class will move the bookcase every Friday from now on.>")
  ] },

  { navn: "Come again?", ferd: ["e7-uttrykk"], km: "KM13357 KM13361 KM13359 KM13364", antall: [1, 1, 1, 1, 1], inn: [
    Les("A note on the door", "<The Sixth Door>, del 2. Lørdag 16. januar.", `“There's a note on the door,” said Tobi on Saturday.

      “What does it say?” asked Lachie. His picture had frozen, but they could still hear him.

      “Come again,” said Tobi.

      “I said, what does the note say?”

      “Come again!”

      “I'm asking *you*,” said Lachie. “My line is terrible. What does it SAY?”

      Sadie laughed so much that she had to turn off her microphone.

      “It's rather strange, actually,” said Carys. “If you say ‘Come again?’, it means that you didn't hear what somebody said. And if you see ‘Come again’ in a shop, it means ‘Please visit us another day’. But nobody writes it on a door that's locked.”

      “It sounds quite normal to me,” said Vetle.

      Carys had already found the red pen. It was a tool that let you write comments on each other's signs, and she couldn't help it. She'd once corrected the menu in a chip shop. Under the note she wrote: *Do you mean “Come in”, “Come on” or “Try again”?*

      “Shouldn't we tell Ms Rao?” asked Lachie.

      “I'm right here,” said Ms Rao. “I've looked at the accounts. Nobody from outside has been in. But the rules are the same, whoever this is. No surnames on your signs, no addresses, no photos. And if a note ever makes your stomach hurt, you don't answer it. You call me.”

      On Sunday morning the old note was gone, and there was a new one. TRY AGAIN, it said. TOMORROW.

      “Whoever it is,” said Sadie slowly, “they read what Carys writes.”`, "note = lapp; line = (her) forbindelse; actually = faktisk; tool = verktøy; sign = skilt; she couldn't help it = hun klarte ikke å la være; chip shop = gatekjøkken som selger fisk og chips; correct = rette; whoever = hvem det enn er"),
    { f: lapp("COME AGAIN", { dato: "The sixth door, 16 January", rettet: "Do you mean “Come in”, “Come on” or “Try again”?" }), t: "Lappen på døra, og kommentaren til Carys." },
    Spm(["Hvorfor blir Lachie og Tobi så forvirret?", "Tobi leser opp lappen, men Lachie tror at han ber ham gjenta spørsmålet, for <Come again?> betyr «Hva sa du?»."], ["What are Ms Rao's rules for signs?", "<No surnames, no addresses and no photos. If a note makes you feel bad, don't answer it. Call her.>"], ["Hva er det Sadie har oppdaget?", "At den som bygger, leser kommentarene til Carys og retter seg etter dem."]),
    "### Når ordene ikke betyr det de sier\n\n<Come again?> er et **fast uttrykk**. Du kan kjenne begge ordene og likevel ikke forstå det. Slike uttrykk kalles **idiomer**, <idioms> /ID-i-ømz/, og språk er fulle av dem. Tobi tegnet noen av favorittene sine ord for ord.",
    { f: idiomer(), t: "Hva betyr de egentlig? Gjett først, og se etter i tabellen." },
    { tab: [["Engelsk", "Betyr", "På norsk"], ["<It's a piece of cake.>", "<It's very easy.>", "Det er plankekjøring."], ["<break the ice>", "<make people relax and start talking>", "å bryte isen"], ["<It's raining cats and dogs.>", "<It's raining a lot.>", "Det bøtter ned."], ["<a storm in a teacup>", "<a lot of trouble about nothing>", "storm i et vannglass"], ["<spill the beans>", "<tell a secret>", "å røpe en hemmelighet"], ["<It rings a bell.>", "<I think I've heard it before.>", "Det ringer ei bjelle."]], t: "Noen er like i begge språk, andre er helt ulike. I USA sier de fleste <a tempest in a teapot>." },
    "Du kan altså ikke oversette ord for ord og håpe på det beste. Sier du <I have ice in my stomach> til Lachie, ber han deg gå til legen. Det han ville sagt, er <**Keep your cool**>. Her er noen flere som har en norsk fetter:\n\n- <kill two birds with one stone>: slå to fluer i én smekk\n- <buy a pig in a poke>: kjøpe katta i sekken\n- <the icing on the cake>: prikken over i-en\n- <once in a blue moon>: en sjelden gang\n- <hit the nail on the head>: treffe spikeren på hodet",
    "### Små ord, ny mening\n\nVerb kan også skifte mening når de får et lite ord etter seg. De kalles <phrasal verbs>. Norsk gjør det samme: Å *slå* er noe annet enn å *slå opp*.",
    { tab: [["Verb", "Norsk", "Fra spillet"], ["<look **for**>", "lete etter", "<We're looking for the builder.>"], ["<look **after**>", "passe på", "<Moth looks after her lamp.>"], ["<look **like**>", "ligne på", "<It looks like the star on your mittens.>"], ["<look **up**>", "slå opp (i ordbok)", "<Look it up!>"], ["<give **up**>", "gi opp", "<Don't give up yet.>"], ["<find **out**>", "finne ut", "<We'll find out who did it.>"], ["<figure **out**>", "skjønne, regne ut", "<I can't figure it out.>"], ["<run **out of**>", "gå tom for", "<We've run out of ideas.>"], ["<put **off**>", "utsette", "<We can't put off the deadline.>"]] },
    Bug("<Can you look after my keys? I can't find them. You look on your sister. I must look up the word up.>", "<Can you look **for** my keys? I can't find them. You look **like** your sister. I must look the word **up**.>\n\nAv og til kan det lille ordet stå på to steder: <look up the word> eller <look the word up>. Men med <it> og <them> må det stå sist: <look **it up**>."),
    { eks: "Du leser <I was about to tell her, but I got cold feet.> Hvordan finner du ut hva uttrykket betyr?", los: ["Kjenner du ordene, men blir setningen rar? Da er det nok et idiom. Kalde føtter har ingenting med å fortelle noe å gjøre.", "Se på det som står rundt: <was about to … but> forteller at personen ikke gjorde det likevel.", "Gjett: Personen torde ikke. Slå opp hele uttrykket, <get cold feet>, og ikke bare <feet>. Det betyr «å bli redd og ombestemme seg»."] },
    To("**Draw and guess.** Each of you chooses three idioms and draws them word for word, like Tobi. The other person has to say the idiom and use it in a sentence. Start with the table, or find new ones: <the elephant in the room · let the cat out of the bag · butterflies in my stomach · cost an arm and a leg · pull somebody's leg>."),
    Regel("Et idiom betyr noe annet enn ordene. Slå opp **hele uttrykket**.\n\n<look for> lete etter · <look after> passe på · <look like> ligne på · <look up> slå opp\n\nSkriv nye uttrykk i en hel setning. Da husker du dem.")
  ], oppg: [
    O(1, "Hva betyr det egentlig?\n\na) <The test was a piece of cake.> b) <Her name rings a bell.> c) <Come again?> d) <Keep your cool!>", "a) Prøven var veldig lett. b) Navnet hennes virker kjent. c) Hva sa du? d) Ta det med ro! / Ha is i magen!", { linjer: 4 }),
    O(2, "Fill in: <for, after, like, up, out>.\n\na) I'm looking ____ my phone. It was here a minute ago. b) Can you look ____ the baby? c) That cloud looks ____ a moth. d) If you don't know the word, look it ____. e) Let's find ____ who lives here.", "a) <for> b) <after> c) <like> d) <up> e) <out>"),
    O(3, "Choose the right idiom: <break the ice, spill the beans, once in a blue moon, a storm in a teacup>.\n\na) We only eat in restaurants ____. b) It was a surprise party, but my brother ____ (fortid). c) She told a joke to ____. d) They argued about a pencil for an hour. It was ____.", "a) <once in a blue moon> b) <spilled the beans> (også <spilt the beans>) c) <break the ice> d) <a storm in a teacup>"),
    Bygg(3, "Make a sentence.", "We / have / run out of / time|run away from"),
    O(4, "These Norwegian expressions don't work word for word. How can you say it in English so that Lachie understands?\n\na) Det er midt i blinken. b) Nå er det ugler i mosen. c) Jeg står i skjegget opp til postkassa.", "For eksempel: a) <It's perfect. / That's exactly right.> b) <Something isn't right here. / I smell a rat.> c) <I'm in big trouble. / I've got myself into a mess.>", { linjer: 4 }),
    W(5, "Write a short, funny scene (8 to 12 lines) where one person uses idioms and the other person understands everything word for word. Use at least four idioms.", 0, "<“It's raining cats and dogs,” said Dad. “Where?” asked my little sister, and ran to the window. “I only see water!” “I'm just pulling your leg.” She looked down at her leg. “No, you're not.” “All right, you hit the nail on the head,” said Dad. “I haven't got a hammer!” “Anna,” said Dad, “talking to you is not a piece of cake.” “Cake?” said Anna. “At last! Where?”>")
  ] }
], sam: [
  "**Jobb:** <What do you do? She's **an** artist. I'm good **at** drawing and interested **in** cooking.>",
  "**Miljø:** <Reduce, reuse, recycle.> Forklar hvordan med <by + -ing>: <by turning off the lights>.",
  "**Vær og klima:** <Weather> er i dag. <Climate> er hvordan været pleier å være over mange år.",
  "**Nyheter:** Svar på <who, what, where, when, why, how>. Overskrifter bruker nåtid om det som har skjedd, og <to> om det som skal skje.",
  "<The news **is**>, men <the police **are**>. Folk blir <injured>, ting blir <damaged>.",
  "**Idiomer** kan ikke oversettes ord for ord. Slå opp hele uttrykket.",
  "**I ordboka:** Se på ordklassen, les eksemplet, slå opp tilbake, og hør uttalen."
], samf: lagre(1, ["What do the five members of Team Lag do?", "Explain the difference between weather and climate.", "How can you save water? Use “by” and a verb with -ing.", "Say this headline in a normal sentence: BRIDGE TO CLOSE IN MAY.", "What does “It rings a bell” mean?", "What do you know about the sixth door so far?"]) }
  ]);
});
BOKER["engelsk-7"].verktoy = verktoy;
}
