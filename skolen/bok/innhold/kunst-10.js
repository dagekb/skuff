/* Kunst og håndverk 10: «Krana uten rør». Klasse 10D skal gjøre et tomt butikklokale om til galleri i én måned. Bak en platevegg står et lite kjøkken der ingenting virker.
   Kvernsund, Storgata 17, Lia, menneskene og papirene er funnet på (boka sier det selv under «Slik bruker du boka»). Teknikkene, kunstverkene, lovene og tallene om kunst og samfunn er ekte (faktagrunnlaget, desember 2026).
   EKTE BAKGRUNN til rammen, sjekket 30.12.2026: Frankfurtkjøkkenet av Margarete Schütte-Lihotzky, 1926–27, ca. 1,9 x 3,4 m, omkring 10 000 bygget (V&A, MoMA) · Hemmens forskningsinstitut i Sverige, 1944, første leder Carin Boalt (sv.wikipedia) · USAs landbruksdepartement bygde og prøvde kjøkken i laboratoriet i Beltsville, «A Step-Saving U Kitchen», 1949 (nal.usda.gov).
   PERSONENE i dag: 10D ved Kvernsund ungdomsskole (Nour, Oliwia, Jakub, Sverre), læreren Dagrun Solem, gårdeieren Geir Brenna. Kommer først i 5D og 6A: Gunvor Aune, f. oktober 1934. PERSONENE før: arkitekt Arnfinn Berg (1915–1981), husstellkonsulent Edle Ness (1912–1998; navnet kommer først i kapittel 6).
   GÅTEN: Hva var dette rommet? LØSNINGEN (kommer i 5A–6B, og skal ikke røpes i ordliste, alt-tekster, kapittelnavn, bakside eller fasit før det): et prøvekjøkken i full størrelse. Våren 1957 prøvde tolv kvinner fra byen tre bredder og fire benkehøyder, én ting om gangen, før de 96 leilighetene i Lia ble bygd.
     Det kroppen tar i, er ekte. Det som gir vann, varme eller strøm, er kulisse. I jubileumsboka står bare arkitekten. Derfor kaller klassen galleriet «Prøverommet».
   DATOENE: mandag 4.3.1957 stempel under benkeplata · mandag 18.3.1957 første forsøk · fredag 14.6.1957 siste forsøk · 1958 Lia står ferdig (4 blokker à 24 = 96 leiligheter) · 1983 jubileumsboka · mandag 31.8.2026 klassen får nøkkelen · mandag 12.4.2027 Gunvor Aune kommer · fredag 23.4.2027 åpning · fredag 21.5.2027 siste dag.
   LOKALET i meter: 6,0 x 11,0 = 66 m². Sal 6 x 5 = 30. Toalett 2 x 2 = 4, gang 1,5 x 2 = 3, lager 2,5 x 2 = 5. Bakrom 6 x 4 = 24. 30 + 4 + 3 + 5 + 24 = 66. Terskel ved døra 12 cm: rampe 1:12 = 144 cm (lov, under 3 m), 1:15 = 180 cm.
   KJØKKENET i cm: 300 langt. Sideveggen har stått på 180, 210 og 240 (tre rekker skruehull i gulvet). Benkene er 60 dype: 180 = 60 + 120 (én rekke), 210 = 60 + 90 + 60, 240 = 60 + 120 + 60. Hullene i benkebeina: 80, 85, 90, 95. Bolten står i 85.
   TABELLEN på innsiden av skapdøra (skritt i stilling I, II, III = 180, 210, 240, og valgt benkehøyde): se TAVLE under. Gjennomsnitt 146, 92 og 97 skritt. Dunk (støt mot dør, skuff eller benk) i alt 3, 41 og 5. Høydene 155–174, snitt 1964 : 12 = 163,7. Valg: 80 to, 85 seks, 90 tre, 95 én. 12 · 3 + 12 · 4 = 36 + 48 = 84 forsøk. Regnet over med skript.
   SPORENE: innledningen: krana uten rør, komfyren er en trekasse. 1A det som virker, er det man tar i. 1B hull i 80, 85, 90, 95. 1C tre rekker hull i gulvet. 1D 60 + 120 + 60. 2A tre materialer i benkeplata, samme prøver i alle, stempel 4.3.57 (krigen er ute). 2B grovt, men nøyaktig på åpningene (utstillingskjøkken er ute). 2C døra er flyttet fra høyre til venstre.
     2D tabellen: tolv voksne. 3A slitasjen i gulvet er en trekant. 3B ingen lufting og ingen isolasjon (ingen har bodd der). 3C Lia fra 1958. 3D tolv knagger, forkle nr. 7. 4A jubileumsboka og bildet: tre navn, tolv «damer». 5A brosjyren 240 x 300: Nours eget kjøkken. 5B «endre én ting om gangen». 5C klassen gjør forsøket om igjen. 5D oppslaget i Lia. 6A Gunvor. 6B protokollen. 6C teksten på veggen.
   Hjelperne deles gjennom BOKER["kunst-10"].v. Kapittel 1 står her, resten i kunst-10b.js … */
{
const S = "var(--ink)", ROD = "#b8432f", GRONN = "#4f7a67", BLA = "#2f6f9f", GUL = "#e0a93a", GRA = "#8d929b", PAPIR = "#fbf6ea", TRE = "#dcb27a", FINER = "#e8cd9c", STAL = "#cfd6da", MORK = "#4a3521", MUR = "#c9826a", KJOK = "#9fc0b4", KJOKM = "#6f9a8b";
const P = (d, f = "none", w = 2.2, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.2, s = S, k = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.2, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 3, w = 2.2, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${inni}</g>`;
const TX = (x, y, t, { s = 18, f = S, a = "middle", v = 600, k = "" } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.22)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}" ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.2, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 2.6) => { const v = Math.atan2(y2 - y1, x2 - x1), l = 6 + w * 2.6, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
const mm = (x1, y1, x2, y2, t, o = {}) => { const lodd = Math.abs(x1 - x2) < 1, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, k = o.f || BLA; return pil(mx, my, x1, y1, k, 1.8) + pil(mx, my, x2, y2, k, 1.8) + (lodd ? `<g transform="rotate(-90 ${rd(mx + (o.hoyre ? 20 : -8))} ${rd(my)})">${TX(mx + (o.hoyre ? 20 : -8), my, t, { s: o.s || 18, f: k, v: 700 })}</g>` : TX(mx, my + (o.under ? 21 : -8), t, { s: o.s || 18, f: k, v: 700 })); };
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
const inn = (svg, x, y, b, h) => svg.replace(/^[\s\S]*?<svg[^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}">`).replace(/<\/svg>[\s\S]*$/, "</svg>");
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
let nr = 0; const nyId = () => "ku10" + (++nr).toString(36);
const klipp = (form, inni) => { const i = nyId(); return `<clipPath id="${i}">${form}</clipPath><g clip-path="url(#${i})">${inni}</g>`; };
const NUM = (x, y, n, f = S) => C(x, y, 14, "#fff", 2.2, f) + TX(x, y + 6, n, { s: 18, v: 700, f });

/* ---------- Kjøkkenet ---------- sett forfra, 2 punkter per cm: 300 cm langt. o.ror: vis under vasken, o.lapp: nummererte lapper */
const krane = (x, y, s = 1) => G(x, y, s, P("M-7 0V-34Q-7 -52 12 -52H34Q46 -52 46 -40V-30H36V-38Q36 -42 32 -42H14Q6 -42 6 -34V0Z", STAL) + R(-14, -4, 28, 8, STAL, 3) + R(-20, -30, 13, 8, STAL, 3) + C(-24, -26, 6, STAL));
const skapdor = (x, y, b, h, heng) => R(x, y, b, h, KJOK, 2) + R(x + 6, y + 6, b - 12, h - 12, "none", 2, 1.4, KJOKM) + C(heng === "v" ? x + b - 13 : x + 13, y + (h > 100 ? 22 : h - 18), 4.5, "#f3ead2", 1.8);
const kjokken = (o = {}) => {
  const g = 420, bt = g - 170;
  let u = R(0, 0, 600, g, FINER, 0, 0) + seri(5, i => strek(`M${120 * (i + 1) - (i > 3 ? 0 : 0)} 0V${g}`, "#c9a565", 1.4, 'opacity=".7"')) + seri(18, i => C(20 + (i % 6) * 112, 16 + Math.floor(i / 6) * 130, 2.4, "#8d7348", 0));
  u += R(194, 14, 212, 120, "#f3ead2", 2, 3, "#8a7447") + klipp(`<rect x="206" y="26" width="188" height="96"/>`, R(206, 26, 188, 96, "#b9d3dc", 0, 0) + P("M196 92L240 58L276 86L316 48L372 88L404 70V130H196Z", "#7d97a5", 0) + R(200, 96, 200, 30, "#5f8aa0", 0, 0)) + strek("M300 26V122M206 74H394", "#8a7447", 3) + R(206, 26, 188, 96, "none", 0, 2, "#8a7447");
  u += skapdor(8, 12, 84, 130, "v") + skapdor(94, 12, 84, 130, "h") + skapdor(422, 12, 84, 130, "v") + skapdor(508, 12, 84, 130, "h");
  u += R(0, bt, 480, 12, "#efe3c6", 1) + R(6, bt + 12, 470, 140, "#f2e7cf", 0) + (o.ror ? R(12, bt + 18, 108, 128, "#5b4a36", 1) + R(24, bt + 18, 76, 26, STAL, 6) + C(62, bt + 50, 6, "#2b2118", 1.6) : skapdor(12, bt + 18, 108, 128, "v"));
  u += skapdor(126, bt + 18, 100, 128, "h") + seri(4, i => R(232, bt + 18 + i * 32.5, 110, 29, KJOK, 2) + C(287, bt + 33 + i * 32.5, 4.5, "#f3ead2", 1.8)) + skapdor(348, bt + 18, 122, 128, "h") + R(14, bt + 152, 456, 18, "#a98a5c", 0);
  u += R(30, bt - 3, 86, 9, STAL, 3) + krane(66, bt - 2);
  u += R(482, bt - 2, 116, 172, "#f7f3e9", 4) + R(494, bt + 50, 92, 84, "#ece5d5", 3) + strek(`M506 ${bt + 64}H574`, S, 4) + seri(4, i => C(502 + i * 25, bt + 26, 7, "#fff", 2)) + seri(2, i => E(514 + i * 50, bt - 4, 20, 4, "#6b6257", 1.6));
  if (o.lapp) u += o.lapp.map(([x, y, n]) => NUM(x, y, n, ROD)).join("");
  return u;
};
const kjokkenfig = (o = {}, alt, maks = 620) => fig(600, 420, kjokken(o) + R(0, 0, 600, 420, "none", 0, 3), alt || "Et lite kjøkken bygd av finérplater: skap øverst og nederst, benk med vask og krane, fire skuffer, komfyr og et vindu med utsikt til fjord og fjell.", maks);
/* Planen av kjøkkenet i tre bredder: 1 punkt per cm. n: 0, 1, 2. vei: trekanten mellom vask, benk og komfyr */
const BR = [180, 210, 240], kjplan = (n, o = {}) => { const b = BR[n], to = n > 0, prikk = (x, y, t) => C(x, y, 9, ROD, 0) + (o.navn ? TX(x, y + (y < 60 ? -14 : 26), t, { s: 18, f: ROD, v: 700 }) : ""); let u = R(0, 0, 300, b, "#fffdf6", 0, 0) + R(0, 0, 300, 60, KJOK, 0) + (to ? R(60, b - 60, 240, 60, KJOK, 0) : "") + R(22, 12, 54, 36, "#fff", 6, 1.8); const kx = 262, ky = 30; u += [[-14, -12], [14, -12], [-14, 12], [14, 12]].map(([a, c]) => C(kx + a, ky + c, 8, "#fff", 1.8)).join("") + strek("M0 0H300V" + b + "H60", S, 5) + strek(`M0 0V${b}`, S, 5, 'stroke-dasharray="' + (b - 78) + ' 78"') + strek(`M60 ${b}H0`, S, 5); if (o.vei) { const A = [50, 74], B = to ? [150, b - 74] : [160, 74], K = [262, 74]; u += to ? P(`M${A}L${B}L${K}Z`, "none", 2.6, ROD, 'stroke-dasharray="7 6"') : strek(`M${A}L${K}`, ROD, 2.6, 'stroke-dasharray="7 6"'); u += C(...A, 7, ROD, 0) + C(...B, 7, ROD, 0) + C(...K, 7, ROD, 0); } return u; };
/* Tavla på innsiden av skapdøra: nr, initialer, cm, skritt i I, II, III, valgt benkehøyde */
const TAVLE = [["G.A.", 164, 146, 92, 97, 85], ["M.S.", 158, 152, 96, 101, 85], ["I.N.", 171, 138, 87, 92, 90], ["K.L.", 162, 148, 93, 98, 85], ["A.H.", 155, 157, 99, 104, 80], ["S.T.", 168, 141, 89, 94, 90], ["E.B.", 160, 150, 95, 100, 85], ["R.O.", 174, 135, 85, 90, 95], ["H.V.", 157, 153, 97, 102, 80], ["T.F.", 165, 144, 91, 96, 85], ["B.K.", 163, 147, 93, 97, 85], ["L.M.", 167, 141, 87, 93, 90]];
const tavle = (o = {}) => { const X = [36, 104, 190, 280, 360, 440, 540], h = o.kort ? 5 : 12; return fig(600, 66 + h * 30 + (o.dunk ? 40 : 0), R(2, 2, 596, 62 + h * 30 + (o.dunk ? 40 : 0), "#c5d9d0", 4, 3, KJOKM) + ["", "", "", "I", "II", "III", ""].map((t, i) => TX(X[i], 36, t, { s: 21, v: 700, f: "#3c4a45" })).join("") + strek("M20 48H580", "#3c4a45", 1.6) + TAVLE.slice(0, h).map((r, i) => [i + 1, ...r].map((t, k) => TX(X[k], 74 + i * 30, t, { s: 20, v: 500, f: "#3c4a45" })).join("")).join("") + (o.dunk ? strek(`M20 ${50 + h * 30}H580`, "#3c4a45", 1.6) + TX(150, 78 + h * 30, "dunk", { s: 20, v: 500, f: "#3c4a45" }) + [3, 41, 5].map((t, i) => TX(X[i + 3], 78 + h * 30, t, { s: 20, v: 500, f: "#3c4a45" })).join("") : ""), `Blyantskrift på en grønn skapdør: ${h} nummererte rader med initialer, et tresifret tall mellom 155 og 174, tre kolonner merket I, II og III, og et tall til slutt.`, 600); };

/* ---------- Kort og bokser som går igjen ---------- */
const spor = (l, t) => ({ tab: [["Det vi fant", "Det kan bety", "Det passer ikke med"], ...l], t: t || "Fra tavla til 10D" });
const arbeid = (n, navn, o) => ({ gjor: `**Tid:** ${o.tid}\n\n**Du trenger:** ${o.trenger}${o.bytt ? `\n\n**Kan byttes:** ${o.bytt}` : ""}${o.trygt ? `\n\n**Trygt:** ${o.trygt}` : ""}`, navn: `Arbeid ${n}: ${navn}`, ...(o.f ? { f: o.f, side: true } : {}) });
const sjekk = (navn, godt, galt, ditt) => ({ regel: `**Godt nok når** ${godt}\n\n**Går det galt?** ${galt}\n\n**Gjør det til ditt:** ${ditt}`, navn: navn + ": sjekk, rett opp, gjør om" });
const tegn = (n, navn, t, f) => ({ gjor: t, navn: `Skissebok ${n}: ${navn}`, ...(f ? { f } : {}) });
const kv = (id, maks = 420, o = {}) => ({ f: F.kunstverk(id, { tittel: true, maks, ...o }) });
const steg = (id, o) => ({ f: F.teknikkark(id, o), stor: true });
const papir = (l, o = {}) => fig(o.b || 640, 40 + l.length * 32, R(4, 4, (o.b || 640) - 10, 30 + l.length * 32, "#f3ead2", 2, 2.2, "#8a7447") + l.map((t, i) => TX(i ? 34 : (o.b || 640) / 2, 42 + i * 32, t, { s: i ? 20 : 22, a: i ? "start" : "middle", v: i ? 500 : 700, f: "#3d2c18" })).join(""), l.filter(Boolean).join(". "), o.b || 640);

/* ---------- Forsiden ---------- kjøkkenet sett gjennom hullet i plateveggen */
const forside = () => {
  const vegg = R(0, 0, 1000, 680, "#e4ddcf", 0, 0) + seri(5, i => strek(`M${i * 250} 0V680`, "#c7bda9", 4)) + seri(30, i => C(25 + (i % 5) * 250, 40 + Math.floor(i / 5) * 118, 4, "#a99e88", 0) + C(225 + (i % 5) * 250, 40 + Math.floor(i / 5) * 118, 4, "#a99e88", 0));
  const hull = "M178 96L330 70L560 88L812 64L838 300L820 560L640 598L390 584L196 606L160 380Z";
  const gulv = P("M100 560H900V680H100Z", "#8b6f4d", 0);
  return fig(1000, 680, klipp(`<rect width="1000" height="680" rx="10"/>`, vegg + klipp(`<path d="${hull}"/>`, R(100, 40, 800, 640, "#4d4436", 0, 0) + gulv + G(196, 108, 1.02, kjokken())) + strek(hull, "#8f7e5f", 9) + strek(hull, "#f6efdf", 3) + P("M60 640L210 612L260 640L110 672Z", "#d6ccb8", 3, "#8f7e5f") + P("M760 650L900 606L930 632L800 676Z", "#d6ccb8", 3, "#8f7e5f")), "En hvit platevegg med et stort, ujevnt hull. Gjennom hullet ser vi et lite, grønt kjøkken av tre med vask, krane, komfyr og vindu.");
};
/* Planen av lokalet, 45 punkter per meter */
const lokale = (o = {}) => F.plantegning({ rom: [{ x: 0, y: 7, b: 6, h: 5, navn: "Sal" }, { x: 0, y: 5, b: 2, h: 2, navn: "WC" }, { x: 2, y: 5, b: 1.5, h: 2, navn: o.gang === 0 ? "" : "Gang" }, { x: 3.5, y: 5, b: 2.5, h: 2, navn: "Lager" }, { x: 0, y: 1, b: 6, h: 4, navn: o.bak || "Bakrom" }], dor: [{ x: 4.9, y: 12, vei: "opp", b: .9 }, { x: 2.75, y: 5, vei: "opp", b: .9 }, { x: 2, y: 6.2, vei: "venstre", b: .9 }, { x: 3.5, y: 6.2, vei: "hoyre", b: .9 }], vindu: [{ x: 2.2, y: 12, l: 3.4 }], maalsett: true, mal: "1:100" });
const V = { S, ROD, GRONN, BLA, GUL, GRA, PAPIR, TRE, FINER, STAL, MORK, MUR, KJOK, KJOKM, P, C, E, R, G, TX, strek, pil, mm, fig, inn, seri, nyId, klipp, NUM, krane, kjokken, kjokkenfig, kjplan, BR, TAVLE, tavle, spor, arbeid, sjekk, tegn, kv, steg, papir, lokale };

/* ---------- Figurer til kapittel 1 ---------- */
const nokkel = () => fig(300, 90, C(44, 44, 34, "#d9b65a", 3) + C(44, 44, 15, "#fff", 3) + R(76, 37, 170, 14, "#d9b65a", 2, 3) + R(206, 50, 14, 24, "#d9b65a", 1, 3) + R(230, 50, 14, 16, "#d9b65a", 1, 3), "En gammel nøkkel", 200);
const underVask = () => fig(620, 250, R(0, 0, 300, 250, "#5b4a36", 2) + R(50, 0, 200, 50, STAL, 12) + C(150, 58, 14, "#2b2118", 2.4) + strek("M110 150a40 40 0 0 1 80 0", "#c3c9ce", 4) + P("M104 150H196L184 226H116Z", "#b9c2c7", 2.6) + TX(150, 200, "bøtte", { s: 20, f: "#2b2118" }) + G(320, 0, 1, R(0, 0, 300, 250, "#5b4a36", 2) + strek("M150 0V96", STAL, 16) + P("M130 96H170V112H130Z", STAL, 2.4) + strek("M150 118V136", "#e8cd9c", 3, 'stroke-dasharray="4 5"') + R(40, 168, 220, 60, FINER, 0, 2.4, "#8a7447") + TX(150, 206, "treplate", { s: 20, f: "#3d2c18" })), "To åpne skap. Til venstre et avløpshull uten rør og en bøtte under. Til høyre slutter røret fra krana i lufta over en treplate.");
const mappe = () => fig(640, 300, G(14, 34, 1, R(0, 0, 165, 215, "#e6d3a5", 2) + R(171, 0, 12, 215, "#b8432f", 0) + R(189, 0, 165, 215, "#e6d3a5", 2) + mm(0, -10, 165, -10, "165") + mm(189, -10, 354, -10, "165") + mm(366, 0, 366, 215, "220", { hoyre: true }) + TX(177, 246, "rygg 12", { s: 18, f: BLA, v: 700 })) + G(440, 34, 1, R(0, 0, 165, 215, "#fbf6ea", 2) + P("M0 100L165 70V215H0Z", "#d9e4de", 2.4) + strek("M148 0V215", S, 5) + TX(74, 160, "lomme", { s: 20 }) + TX(82, 246, "innsiden", { s: 18 })), "Til venstre to kartongplater på 165 ganger 220 millimeter med en rygg på 12 millimeter mellom seg. Til høyre innsiden av mappa, med en skrå lomme og en strikk.");
const benkbein = () => fig(620, 330, G(40, 0, 1, R(0, 20, 60, 290, FINER, 2) + [[95, 47], [90, 77], [85, 107], [80, 137]].map(([c, y], i) => C(30, y, 9, i === 2 ? STAL : "#3a2c1c", 2.4) + (i === 2 ? P(`M22 ${y - 5}h16v10h-16Z`, "#aab3b8", 1.8) : "") + strek(`M66 ${y}H98`, GRA, 1.8) + TX(130, y + 6, c + " cm", { s: 20 })).join("") + [47, 77, 137].map(y => strek(`M20 ${y - 17}q10 -5 20 0`, "#9b7b48", 2)).join("") + strek("M-16 310H190", S, 3)) + G(300, 0, 1, R(0, 52, 280, 16, "#efe3c6", 1) + R(16, 68, 26, 90, FINER, 1) + R(238, 68, 26, 90, FINER, 1) + R(8, 120, 42, 190, "#d6b57c", 1) + R(230, 120, 42, 190, "#d6b57c", 1) + C(29, 140, 7, STAL) + C(251, 140, 7, STAL) + strek("M-14 310H294", S, 3) + pil(140, 118, 140, 78, ROD, 3) + pil(140, 118, 140, 158, ROD, 3) + TX(140, 196, "kan flyttes", { s: 20, f: ROD })), "Et benkebein med fire gjennomgående hull, merket 95, 90, 85 og 80 centimeter. Det står en bolt i hullet for 85. Til høyre ser vi at hele benken kan heves og senkes.");
const knagg = () => { const form = "M0 30Q0 0 34 0H60Q70 0 70 12V150Q70 200 110 200Q142 200 142 166V150H168V170Q168 226 108 226H34Q0 226 0 196Z", emne = fibrer => P(form, TRE, 0) + klipp(`<path d="${form}"/>`, strek(fibrer, "#b98d50", 1.6)) + P(form, "none", 2.8); return fig(640, 300, G(56, 22, 1, R(-36, -18, 36, 262, FINER, 1, 2.6) + emne(seri(12, i => `M0 ${12 + i * 18}H170`)) + [44, 184].map(y => strek(`M-36 ${y}H44`, "#4d5a60", 5) + strek(`M-36 ${y - 9}V${y + 9}`, "#4d5a60", 5)).join("") + mm(0, 252, 168, 252, "84", { under: true }) + TX(120, 20, "fibrene", { s: 19, a: "start" }) + TX(120, 44, "ut fra veggen", { s: 19, a: "start" }) + pil(116, 34, 76, 48, GRA)) + G(330, 58, .62, R(-36, -18, 36, 262, FINER, 1, 3.4) + emne(seri(9, i => `M${10 + i * 18} 0V230`)) + strek("M84 180L80 194L88 206L82 230", ROD, 7)) + G(470, 66, 1, TX(0, 10, "Går fibrene opp\nog ned, sprekker\nkroken av langs\ndem.", { s: 19, a: "start", v: 500 })), "En knagg sett fra siden, skrudd bakfra gjennom en planke med to skruer. Den er 84 millimeter dyp, og fibrene går vannrett ut i kroken. Ved siden av er samme knagg med loddrette fibrer, og der har kroken sprukket av."); };
const perspsteg = () => fig(640, 236, [0, 1, 2].map(i => G(10 + i * 212, 6, 1, R(0, 0, 196, 150, "#fff", 0) + R(62, 44, 72, 56, "none", 0, 2.4) + C(98, 70, 4, ROD, 0) + strek("M-4 70H200", ROD, 1.6, 'stroke-dasharray="6 5"') + (i ? strek("M0 0L62 44M196 0L134 44M0 150L62 100M196 150L134 100", S, 2.2) : "") + (i > 1 ? P("M196 78L134 72V100L196 150Z", KJOK, 2.2) + strek("M150 73.5V112M172 75.6V130", S, 1.8) + strek("M20 136H176M38 122H158M52 110H144", GRA, 1.4) + E(84, 78, 4, 5, S, 0) + strek("M84 84V104M84 88L77 96M84 88L91 96M84 104L79 118M84 104L89 118", S, 2.4) : "") + TX(98, 184, ["1 bakveggen", "2 hjørnene", "3 tingene"][i], { s: 19 }))).join("") + TX(320, 226, "Den røde linjen er horisonten. Den går gjennom øynene til den som ser.", { s: 18, v: 500 }), "Tre steg i et rom med ett forsvinningspunkt: bakveggen, så linjene fra hjørnene, og til slutt benk, gulvbord og en person med hodet på horisonten.");
const gulvhull = () => fig(620, 300, R(0, 0, 620, 300, "#c8a873", 0, 0) + seri(11, i => strek(`M0 ${i * 30}H620`, "#a88650", 1.4)) + strek("M16 20H604", S, 7) + TX(310, 14, "", {}) + [[180, 200], [210, 230], [240, 260]].map(([c, y], i) => seri(7, k => C(40 + k * 66, y, 6, i === 2 ? STAL : "#3a2c1c", 1.8)) + TX(560, y + 6, c, { s: 20, f: BLA, v: 700 })).join("") + strek("M20 260H496", FINER, 16, 'opacity=".75"') + seri(7, k => C(40 + k * 66, 260, 5, STAL, 1.8)) + TX(560, 90, "cm fra\nlangveggen", { s: 18, f: BLA }), "Gulvet sett ovenfra. Tre rekker med skruehull går langs hele rommet, 180, 210 og 240 centimeter fra langveggen. Sideveggen står på den ytterste.");
const mod3 = () => fig(640, 300, [0, 1, 2].map(i => G(10 + i * 212, 34, .66, kjplan(i)) + TX(110 + i * 212, 228, BR[i] + " cm", { s: 20 })).join("") + TX(320, 270, "300 cm lang i alle tre. Målene i modellen: del på 20.", { s: 18, v: 500 }), "Tre planer av det samme kjøkkenet. Ved 180 centimeters bredde er det én benk. Ved 210 og 240 er det benk på begge sider.");

const ORD = {
  "aktivisme": "å handle for å endre noe i samfunnet",
  "anonym": "uten kjent navn",
  "arbeidsmodell": "enkel modell der delene kan flyttes mens dere tenker",
  "autoritet": "noen vi stoler på fordi de har kunnskap eller makt",
  "barokk": "retning på 1600-tallet med sterkt lys, mørke rom og drama",
  "behov": "det noen trenger å få til, uten at løsningen er bestemt",
  "bekreftelsesfelle": "å legge merke til det som passer med det du alt tror",
  "blikkfang": "det øyet går til først",
  "brukertest": "å se på mens en i målgruppen løser en oppgave",
  "dampsperre": "tett lag på den varme siden av en yttervegg",
  "dramaturgi": "hvordan spenning bygges opp og løses",
  "duodji": "nordsamisk ord for samisk håndverk og kunsthåndverk",
  "duojár": "nordsamisk ord for den som lager duodji",
  "fornorsking": "politikk som skulle gjøre samer, kvener og skogfinner norske",
  "installasjon": "kunst som bruker hele rommet",
  "kappliste": "liste over deler med mål og antall",
  "kledning": "det ytterste laget på en vegg",
  "klisjé": "bilde eller uttrykk som er brukt så ofte at det ikke sier noe særlig",
  "kontekst": "sammenhengen noe står i",
  "kontraform": "de tomme formene inni og mellom bokstaver",
  "kulisse": "noe som er bygd for å se ut som noe annet",
  "kurator": "den som velger ut og setter sammen en utstilling",
  "lisens": "tillatelse til å bruke et verk, med vilkår",
  "metafor": "når noe står for noe annet",
  "minstekrav": "det dårligste som er lov, ikke det beste",
  "monotypi": "trykk der hvert bilde blir ett eneste",
  "omtolking": "å bruke noe gammelt på en måte som gir ny mening",
  "opphavsrett": "retten den som lager et verk, har til å bestemme over det",
  "portefølje": "et utvalg arbeider satt sammen for å vise hva du kan",
  "prosjeksjon": "bilde laget av lys på en flate",
  "protokoll": "bok der det skrives ned hva som ble gjort og bestemt",
  "prøvestykke": "lite stykke der du prøver teknikken før du lager det ferdige",
  "romprogram": "liste over rommene i et bygg og hvor store de må være",
  "samtykke": "et ja fra den det gjelder, som kan trekkes tilbake",
  "silhuett": "omrisset av en form",
  "snitt": "tegning av noe som er skåret rett gjennom",
  "standpunktkarakter": "karakteren du får i et fag når opplæringen er slutt",
  "stivhet": "hvor lite noe bøyer seg",
  "streiflys": "lys som kommer nesten langs flaten og viser ujevnheter",
  "svinn": "det som blir til overs når delene er skåret ut",
  "tilbakeføring": "å gi gjenstander tilbake til dem de kommer fra",
  "toleranse": "hvor stort avvik et mål tåler",
  "tørrmontering": "å sette sammen delene uten lim for å prøve",
  "variabel": "det ene du endrer mellom to prøver",
  "vekting": "å la noen krav telle mer enn andre",
  "vindsperre": "lag som stopper vinden, men slipper fukt ut",
  "volummodell": "enkel modell som viser hvor stort og hvor høyt noe er"
};

Object.assign(V, { mod3 });
bok("kunst-10", { navn: "Kunst og håndverk 10", under: "Krana uten rør", fag: ["kunst"], trinn: 10, sett: ["kunst-10"], tegn: ["kunst", "handverk", "design", "kunstverk"], forside,
  om: "10D har fått låne et tomt butikklokale i Storgata 17. I én måned skal det være galleri. Når de river en platevegg for å få bedre plass, står det et kjøkken bak den. Det er grønt, komplett og dekket av støv. Krana er ikke koblet til noe. Komfyren er en kasse av tre.\n\nHvem bygger et kjøkken som ingen kan lage mat i?\n\nBoka følger klassen fra tomt lokale til åpningsdag. Underveis er det tjueto arbeider du kan gjøre selv, i tre, tekstil, leire, papir, trykk, tegning og digitalt, og over femti ekte kunstverk å se lenge på. Du får også hjelp til det tiendeklassen handler mest om: å gå fra idé til ferdig arbeid, og å forklare valgene dine til andre.",
  bruk: "**Kvernsund, lokalet, kjøkkenet og menneskene som snakker, er funnet på.** Kunstverkene, teknikkene, lovene og tallene om kunst og samfunn er ekte. Når boka sier at noe er regnet ut fra klassens tabeller, kan du regne etter.\n\nBoka har sju kapitler. Hver del begynner med forklaring, eksempler og et arbeid, og slutter med oppgaver på fem nivåer. Du trenger ikke gjøre alle. De seks første kapitlene ender med «Test deg selv», der oppgavene er blandet.\n\nArbeidene er nummerert fra 1 til 22 og kan gjøres hver for seg. Ingen rekker alle på ett år. Velg sammen med læreren. «Skissebok» er et lite tegnekurs på ti øvelser som bygger på hverandre. Bruk den samme boka til alle.\n\nMål i tre, papp, stoff og leire er i millimeter når det ikke står noe annet. Verktøy og maskiner bruker du der du har fått opplæring og læreren sier ja. Boka virker i svart-hvitt. Står det «trenger farge», må du se siden i farger.\n\nKapittel 7 er til å slå opp i mens hendene er opptatt: mål, knuter, sting, skjøter, skrift, kunsthistorie og ord for å snakke om bilder. Der står det også hvor bildene kommer fra.",
  ord: ORD
}, () => [
{ navn: "Fra behov til løsning", laer: ["å finne ut hva som er problemet før du løser det", "å prøve ideer mens de er billige å endre", "å tegne rom som plan, snitt og perspektiv", "å bygge modeller som svarer på spørsmål"],
  inn: [
    `Mandag 31. august gir gårdeieren, Geir Brenna, nøkkelen til Storgata 17 til 10D. Lokalet har stått tomt siden mobilbutikken flyttet ut. «Fra 23. april til 21. mai er det deres», sier han. «Etterpå kommer det en frisør.»

    Avtalen er enkel. Klassen skal lage et galleri og fylle det. De får bygge, skru og male, så lenge de rydder etter seg. Læreren, Dagrun Solem, har delt året i seks bolker, og det er de samme seks som i denne boka.`,
    { f: lokale({ bak: "Bakrom?" }), t: "Lokalet er 6 m bredt og 11 m dypt. Bakrommet stod på tegningen, men ingen visste om det." },
    `Oliwia legger merke til det først. «Tegningen er elleve meter dyp. Vi har bare gått sju.»

    Innerst i lokalet er det en vegg av hvite plater. Den er skrudd opp med stjerneskruer, og bankes det på den, svarer den hult. Geir Brenna henter en drill og tar ut den første plata. Det lukter støv og tre. Så lyser Sverre inn med mobilen.`,
    { f: kjokkenfig({}, "Et lite, grønt kjøkken bak en vegg: skap øverst og nederst, benk med vask og krane, fire skuffer, komfyr og et vindu med utsikt til fjord og fjell."), t: "Det de fant bak veggen. Kjøkkenet er 300 cm langt.", stor: true },
    `Det er et kjøkken. Det har skap, skuffer, vask, komfyr og et vindu. Skapene er malt grønne, og håndtakene er slitt.

    Jakub går bort til vasken og vrir på krana. Ingenting skjer. Han åpner skapet under for å finne stoppekranen. Det finnes ingen. Det finnes ikke noe rør heller. Røret fra krana går ned gjennom benkeplata og slutter i lufta.`,
    { f: underVask(), t: "Under vasken og bak plata. Røret ender 20 cm under benken, og avløpet går til en bøtte.", stor: true },
    `«Komfyren er av tre», sier Nour. Hun har åpnet stekeovnsdøra. Inni er det en tom kasse. De fire bryterne lar seg vri, men det er ingenting bak dem, og platene oppå er malte ringer. Bak vinduet, en håndsbredd unna glasset, er det en murvegg. Utsikten er malt på en plate.

    «Så det er et liksomkjøkken», sier Sverre.

    «Hvorfor er da håndtakene slitt?» sier Oliwia.`,
    { tenk: "Hva kan et rom som dette ha vært? Skriv ned minst tre forslag før du blar om, og skriv ved hvert av dem hva du måtte ha funnet for å tro mer på det. Lista skal du bruke hele boka gjennom.", svar: "Klassens første liste: 1) Noen gjemte seg her under krigen. 2) Det er en kulisse fra teater eller film. 3) Det er et utstillingskjøkken fra en butikk. 4) Noen bygde en hybel som aldri ble ferdig. Et godt forslag sier hva som skulle vært der hvis det var sant. Var det en hybel, burde det finnes spor etter noen som bodde der." }
  ],
  del: [
    { navn: "Finn ut hva som er problemet", ferd: ["kh10-problem"], antall: [2, 2, 1, 2, 0], inn: [
      `Den første ideen kommer før de har fått av seg jakkene. «Vi trenger benker», sier Jakub. «Folk må kunne sitte.» Kanskje har han rett. Men en benk er en **løsning**, og ingen har ennå sagt hva den løser.

      Et **behov** er det noen trenger å få til. Skriver du behovet uten å nevne en ting, får du plass til flere svar. «Vi trenger benker» gir benker. «Folk må kunne hvile uten å gå glipp av noe» gir benker, brede vinduskarmer, krakker som kan flyttes, eller en rute gjennom rommet som er kort nok.`,
      { tab: [["Løsning som later som den er et behov", "Behovet bak"], ["Vi trenger flere knagger.", "Yttertøyet må et sted, så gulvet er fritt."], ["Vi må ha en app.", "Folk må få vite mer enn det står på lappen."], ["Skiltet må bli større.", "De som går forbi, må skjønne at det er åpent."]], t: "Spør «hvorfor det?» til du kommer til noe et menneske trenger" },
      `### Se før du spør
      Folk forteller deg hva de mener. Da får du vite mye, men ikke alt. Å **observere** er å se på det folk gjør, uten å gripe inn. Sverre setter seg på en krakk ute på fortauet i en halv time og noterer hva som skjer når folk passerer nummer 17. Han skriver bare det han ser.`,
      { f: papir(["Storgata 17, onsdag 2. september kl. 14.00–14.30", "46 gikk forbi. 31 så inn. 9 stoppet.", "4 av de 9 bøyde seg og skygget med hånda.", "2 tok i døra. Den er tung og går utover.", "1 med barnevogn snudde ved terskelen (12 cm)."]), t: "Fra feltmappa til Sverre", stor: true },
      `«Fire ser dårlig fordi glasset speiler» er en **tolkning**. «Fire bøyde seg og skygget med hånda» er en **observasjon**. Skriver du bare tolkningen, kan ingen sjekke den etterpå. Skriver du observasjonen først, kan den bety noe annet enn du trodde.

      Lurest er det å se etter **omveier**: en genser som holder døra oppe, en lapp på en bryter, en kasse som er blitt trappetrinn. En omvei er et behov som noen alt har begynt å løse.`,
      kv("danseklassen", 380),
      `Edgar Degas malte ofte dansere som øver, venter eller strekker seg, og ikke bare dem som står på scenen. **Se etter:** Hvor mange danser egentlig? Hva gjør de andre? Dekk til de som danser, med en finger. Hva forteller resten om hvordan det er å være der?`,
      `### Fra «vi ser» til «vi må»
      Når du har sett nok, skriver du problemet som et spørsmål som begynner med **Hvordan kan vi**. Det skal nevne hvem det gjelder, og det skal ikke nevne løsningen.

      Så lager du **krav**. Et krav er til nytte når det kan prøves, og når to personer som prøver, kommer til samme svar. «Må være lett å finne» er et ønske. «Åtte av ti skal finne døra uten å spørre» er et krav.`,
      { eks: "Oliwia skal gjøre observasjonene til Sverre om til et problem og tre krav.", los: ["Hva så vi flest gjøre? 31 av 46 så inn, men bare 9 stoppet. Det er 67 % og 20 %.", "Hva kan stoppe dem? Speiling i glasset, tung dør, høy terskel. Det er tre årsaker, ikke én.", "Problemet som spørsmål: Hvordan kan vi få dem som ser inn, til å komme inn, også når de har vogn eller går dårlig?", "Krav: 1) Du kan se helt inn til bakveggen fra fortauet midt på dagen. 2) Døra kan åpnes med én hånd. 3) En barnevogn kommer over terskelen uten å løftes.", "Hun skriver ingen steder at de skal bygge en rampe eller henge opp et forheng. Det kan bli svaret, men det er ikke bestemt."] },
      `### Når kravene drar i hver sin retning
      Kunsten trenger lite dagslys, for sola bleker farger. Folk på gata trenger å se inn. Da må noen krav telle mer enn andre. I en **vektet tabell** gir du hvert forslag poeng fra 1 til 5, ganger med vekten og legger sammen.`,
      { tab: [["Krav (vekt)", "Forheng", "Folie nederst", "Vegg på skrå"], ["ser inn fra gata (3)", "1", "4", "4"], ["lite sol på bildene (3)", "5", "2", "4"], ["rimelig (1)", "4", "4", "2"], ["sum", "22", "22", "26"]], t: "Forheng: 1 · 3 + 5 · 3 + 4 · 1 = 22. Regn ut de to andre." },
      { feil: "Å regne ut hvem som vinner, og så følge tabellen selv om alle synes det er feil.", rett: "Tabellen er laget for å vise hva dere egentlig er uenige om. Kjennes svaret galt, mangler det trolig et krav, eller så er vekten satt av feil person." },
      `### Hva virker i kjøkkenet?
      Dagrun ber dem gjøre det samme med rommet bak veggen: Skriv det dere ser, ikke det dere tror. Nour og Oliwia åpner og lukker alt som kan åpnes og lukkes.`,
      { f: kjokkenfig({ lapp: [[50, 80, 1], [90, 236, 2], [286, 312, 3], [540, 330, 4], [380, 40, 5], [160, 238, 6]] }, "Kjøkkenet med seks nummererte lapper: 1 overskap, 2 krane, 3 skuffer, 4 komfyr, 5 vindu, 6 benkeplate."), t: "1 og 3: ekte, glir lett. 2, 4 og 5: virker ikke. 6: ekte, med riper.", stor: true },
      `Skapdørene er ekte. Skuffene går lett, og kantene er slitt der fingrene tar. Benkeplata har spor etter kniv. Krana, komfyren og vinduet er tomme skall. «Rart sted å spare penger», sier Jakub. Oliwia lager to kolonner. Hun ser på dem lenge, men hun ser ikke hva som skiller dem.`,
      { tenk: "Hva har de tingene som virker, til felles? Hva har de andre til felles? Prøv å si det i én setning for hver kolonne.", svar: "Dører, skuffer og benk er ting du flytter og tar i med hendene. Krane, komfyr og vindu gir noe: vann, varme og lys. Hva det betyr, vet klassen ikke ennå. Skriv det på lista di." },
      arbeid(1, "feltmappe til alt du finner ut", { tid: "to timer, og tørk til neste dag", trenger: "2 plater kartong eller gråpapp på 165 × 220 mm (2 mm tykk), et stykke bokbinderstoff eller tettvevd bomull på 60 × 250 mm til ryggen, 2 ark kraftig papir på 165 × 250 mm til trekk, et ark på 155 × 210 mm til hver innside, et ark på 180 × 150 mm til lomma, trelim, pensel, papirkniv, stållinjal, falsebein og 45 cm flat strikk.", bytt: "Baksiden av en tegneblokk er god papp. Brukt skjortestoff blir fin rygg.", trygt: "Skjær mot stållinjal på skjæreunderlag, med fingrene innenfor kanten. Tre lette drag er tryggere enn ett hardt." }),
      { f: mappe(), t: "To plater på 165 mm og en rygg på 12 mm: 165 + 12 + 165 = 342 mm åpen", stor: true },
      `1. Legg de to platene på bordet med 12 mm mellomrom. Mellomrommet er ryggen, og det må være bredere enn begge platene til sammen (4 mm), ellers lar ikke mappa seg lukke.
      2. Lim stoffstripen midt over mellomrommet. Den er 60 mm bred, så den tar 24 mm inn på hver plate. Brett de 15 mm som stikker ut oppe og nede, inn på baksiden.
      3. Lim trekkpapiret på hver plate, 5 mm inn på stoffet. Stryk ut fra midten med falsebeinet. Klipp hjørnene på skrå, 3 mm fra pappen, og brett de 15 mm som stikker ut, rundt kantene.
      4. Lag lomma: Brett lommearket 15 mm inn på begge kortsidene og nederst. Lim den på det ene innsidearket, bare langs brettene, så den er åpen øverst.
      5. Stikk to hull i bakplata, 20 mm fra kanten, og trekk strikken gjennom. Knyt på innsiden.
      6. Lim innsidearkene over knuten og kantene. Hold limet unna ryggen, så den kan bøye seg. Legg mappa i press under bøker til dagen etter, med bakepapir imellom.`,
      sjekk("Feltmappa", "den kan lukkes med ti ark i, strikken holder den igjen, og hjørnene er flate.", "Spretter den opp, er ryggen for smal. Skjær opp stoffet i ryggen og gjør mellomrommet bredere. Buler plata, var limet for vått på bare én side: lim like mye på innsiden, så drar de mot hverandre.", "La trekket fortelle hva mappa er til: et kart over veien til skolen, et trykk, eller rutene fra et regnskap."),
      tegn(1, "uten å se på arket", "Sett deg foran en ting med mange former, som en sekk eller en vannkran. Legg blyanten på arket, fest blikket på kanten av tingen, og følg den sakte med øyet mens hånda tegner. Du får ikke se på arket før du er rundt. Bruk tre minutter. Gjør det tre ganger på samme ark.\n\nTegningen blir skjev. Se heller etter ett sted der streken har fått med noe du ellers ville hoppet over, og sett en ring rundt det. **Ta vare på arket.** Du skal tegne samme ting igjen i øvelse 10.")
    ], oppg: [
      { grad: 1, sp: "Hvilke er observasjoner, og hvilke er tolkninger? a) Fire bøyde seg og skygget med hånda. b) Folk er ikke interessert i kunst. c) Døra går utover.", svar: "a) og c) er observasjoner. b) er en tolkning." },
      { grad: 2, sp: "Skriv om til et behov: «Vi trenger en stor TV i vinduet.»", svar: "For eksempel: Folk som går forbi, må få vite hva som skjer inne, også når det er stengt. TV-en er bare én av mange løsninger." },
      { grad: 3, sp: "Skriv et krav som kan prøves, for hvert av ønskene: a) benken må være solid b) lappene må være lette å lese.", svar: "For eksempel: a) Benken skal bære tre voksne i fem minutter uten å gi etter. b) En person skal kunne lese lappen fra 1,5 meters avstand." },
      { grad: 4, sp: "I tabellen over fikk «Vegg på skrå» 26 poeng. Endre vekten på «rimelig» fra 1 til 3, og regn ut på nytt. Hva forteller resultatet?", svar: "Forheng: 3 + 15 + 12 = 30. Folie: 12 + 6 + 12 = 30. Vegg på skrå: 12 + 12 + 6 = 30. Alle får like mange poeng. Valget avhenger altså helt av hvor mye penger betyr, og det må dere avgjøre selv." },
      { grad: 5, sp: "Klassen spør førti folk på gata hva slags galleri de vil ha. Nesten alle sier «noe for unge». Hvorfor kan dette svaret være lite verdt, og hva ville du gjort i tillegg?", svar: "De fleste svarer det de tror er hyggelig eller forventet, og ingen måtte velge bort noe. De som svarer, er dessuten de som hadde tid til å stoppe. Bedre er å se hva folk faktisk gjør, la noen prøve en enkel utgave, og spørre om noe de har opplevd: Når gikk du sist inn et sted du ikke kjente? Hva fikk deg til det?" }
    ] },

    { navn: "Bygg billig, prøv tidlig", ferd: ["kh10-prototype"], antall: [2, 2, 1, 2, 1], inn: [
      `En **prototype** er en utgave du lager for å få svar. Den trenger ikke ligne på det ferdige. Den må bare være riktig på det ene punktet du lurer på.

      Derfor begynner du med spørsmålet, ikke med limet. *Hvilken vei prøver folk å åpne lokket?* Det kan papp og teip svare på. *Holder kroken en full sekk?* Det kan bare riktig materiale svare på, for papp og tre brekker av ulike grunner.`,
      { tab: [["Spørsmålet", "Prototypen"], ["Hvor stort bør det være?", "papp i full størrelse"], ["Hvordan ligger det i hånda?", "leire eller skumplast"], ["Skjønner folk hva de skal gjøre?", "papir, teip og en testperson"], ["Tåler det å brukes?", "riktig materiale, riktig skjøt"], ["Hvordan blir stemningen?", "lys og stoff i et hjørne"]], t: "Velg den billigste som kan gi svar" },
      `### Runden
      1. Skriv hva du vil finne ut.
      2. Bygg det enkleste som kan svare.
      3. La noen prøve. Gi dem en oppgave, og ti stille.
      4. Noter hva som skjedde.
      5. Endre **én ting**, og ta runden igjen.

      Det femte punktet er det vanskeligste. Endrer du både formen og høyden, og det går bedre, vet du ikke hva som hjalp. Det ene du endrer, kalles en **variabel**.`,
      kv("muybridge", 440),
      `På 1870-tallet kranglet folk om en hest i galopp noen gang har alle fire beina i lufta. Øyet er for tregt til å se det. Eadweard Muybridge satte opp mange kameraer på rad langs en bane, så hesten ble fotografert om og om igjen mens den løp forbi. **Se etter:** Finn et bilde der ingen hover er på bakken. Hva er likt i alle rutene, og hva er det eneste som endrer seg? Slik er også en god test bygd.`,
      `### Når noen prøver
      Testpersonen bør være som dem tingen er til, ikke bestevennen din. Si at det er tingen dere tester, ikke personen. Forklarer du hvordan det skal gjøres, har du testet forklaringen din. Se på hendene mer enn ansiktet, og hør på det som blir sagt, uten å svare for tingen.

      «Den er kjempefin!» er lite verdt. Det folk gjør etterpå, er mer verdt. Legger de den fra seg med en gang?

      Skriv resultatet slik at det kan sammenlignes: antall sekunder, antall forsøk, hvor hånda gikk først. Etterpå deler du funnene i tre: det som kan skade noen, det som stopper brukeren, og det som bare irriterer. Rett dem i den rekkefølgen.`,
      { eks: "Klassen har laget en knagg i papp til garderoben. Fem personer henger opp en sekk. Tid i sekunder: 4, 6, 15, 5, 5. Så gjør de kroken 20 mm bredere og prøver igjen: 4, 4, 5, 4, 3.", los: ["Gjennomsnitt først: (4 + 6 + 15 + 5 + 5) : 5 = 35 : 5 = 7 sekunder.", "Gjennomsnitt etterpå: (4 + 4 + 5 + 4 + 3) : 5 = 20 : 5 = 4 sekunder.", "Tida gikk ned fra 7 til 4. Det er 3 av 7, altså omtrent 43 % mindre.", "Men se på 15: Hos én person gled stroppen av to ganger. Uten den personen var snittet 5. Den lange tida viser et problem snittet skjuler.", "De endret bare bredden. Derfor kan de si at det var bredden som hjalp."] },
      `### Fire hull i et bein
      Jakub ligger på gulvet i kjøkkenet med en lommelykt. Han vil vite hvordan benken er festet, for klassen kunne trenge en benk. «Den er ikke spikret», sier han. «Den henger på bolter. Og det er flere hull.»`,
      { f: benkbein(), t: "Et av beina under benken. Bolten står i 85, men også de andre hullene er slitt i kantene.", stor: true },
      `Alle fire beina har fire hull, nøyaktig 5 cm fra hverandre. Flytter du boltene, står benken på 80, 85, 90 eller 95 cm. Rundt alle hullene er malingen gnidd bort. Benken har altså vært flyttet, og ikke bare én gang.

      «En hybel med heve- og senkebenk?» sier Sverre.`,
      { tenk: "Hvem trenger en benk som kan stå i fire høyder? Gå tilbake til de fire forslagene fra innledningen. Hvilke passer dårligere nå?", svar: "En kulisse trenger ikke riktig høyde i det hele tatt, og den som bor et sted, stiller inn benken én gang. Slitasje rundt alle hullene betyr at noen har byttet høyde flere ganger. Det passer dårlig med både hybel og kulisse, men beviser ikke at det er feil." },
      arbeid(2, "en knagg i tre utgaver", { tid: "tre økter", trenger: "papp, teip og leire til de to første utgavene. Til den ferdige: bjørkefinér eller bjørk på 18 mm, 90 × 120 mm per knagg, løvsag eller stikksag, en planke på 18 mm til å skru dem fast i, bor på 3 og 5 mm, rasp, sandpapir P80, P120 og P180, linolje eller voks, og to skruer 4 × 40 mm per knagg.", bytt: "Limer du sammen to biter 9 mm finér, får du 18 mm. En tykk hylle fra et gammelt skap er godt tre.", trygt: "Spenn fast emnet når du sager og borer. Vernebriller på, og hår og snorer unna. Stikksag og søylebor bruker du der du har fått opplæring og læreren sier ja." }),
      { f: knagg(), t: "Knaggen er 84 mm dyp, 113 mm høy og 18 mm tykk. Skruene går inn bakfra, gjennom planken.", stor: true },
      `1. **Papp.** Bestem hva knaggen skal bære: en jakke, en sekk, et forkle? Tegn fem former, og klipp ut de to beste i dobbel papp. Teip dem på veggen, og heng opp noe lett. Spørsmålet er: *Finner folk den, og glir ting av?*
      2. **Leire.** Form kroken i en klump leire, så du kjenner hvor tykk den bør være. Spørsmålet er: *Skjærer den inn i stroppen eller hånda?*
      3. **Tre.** Legg pappmalen på finéren slik at fibrene går samme vei som kroken stikker ut, og tegn rundt. I finér går lagene begge veier, og derfor er den et trygt valg.
      4. Sag på utsiden av streken. Rund alle kantene med rasp og P80 der stroppen skal ligge, og puss videre med P120 og P180.
      5. Olje eller voks, og la den tørke. Fyller du klutene med linolje, legger du dem flatt ute eller i vann etterpå, for de kan ta fyr av seg selv.
      6. Bor to hull på 5 mm i planken, 70 mm fra hverandre. Hold knaggen på plass, merk gjennom hullene, og bor 3 mm hull 20 mm inn i ryggen på den. Skru bakfra.
      7. Skru planken fast i veggstenderne. Heng 5 kg på knaggen, og la det henge et døgn. Hvis alt er like helt, prøver du 10.`,
      sjekk("Knaggen", "den bærer 10 kg i ett døgn, og stroppen ikke får merker etter kanten.", "Ryker kroken, gikk fibrene på tvers. Snu malen en kvart runde. Løsner planken, sitter skruene bare i gips: Finn stenderne, for de bærer.", "La formen komme fra noe du har observert: en hånd, en gren, et hjørne på bygget."),
      `Klassen lager tolv knagger til garderoben. Når de skal finne plass til dem, ser de at noen har tenkt det samme før. På veggen utenfor kjøkkenet sitter det en planke med mange små messingkroker. Støvet er så tykt at de lar den være til de får tid.`
    ], oppg: [
      { grad: 1, sp: "Hva er en variabel i en test?", svar: "Det ene du endrer mellom to prøver, mens alt annet er likt." },
      { grad: 2, sp: "Velg riktig prototype: a) Blir skiltet lett å lese fra gata? b) Holder limet i regn? c) Er håndtaket for tynt? Velg mellom leire, papp i full størrelse og riktig materiale.", svar: "a) papp i full størrelse b) riktig materiale c) leire" },
      { grad: 3, sp: "Fem personer brukte 8, 9, 7, 22 og 9 sekunder på å finne lysbryteren. Regn ut gjennomsnittet, og forklar hvorfor du også bør skrive opp alle fem tallene.", svar: "(8 + 9 + 7 + 22 + 9) : 5 = 55 : 5 = 11 sekunder. Fire av fem brukte mindre enn det. Én brukte mye mer, og den personen har noe å lære deg. Det ser du ikke av snittet." },
      { grad: 4, sp: "En gruppe endret farge, størrelse og plassering på et skilt. Etterpå fant dobbelt så mange veien. Hva vet de, og hva vet de ikke? Hvordan kan de finne det ut?", svar: "De vet at den nye utgaven virker bedre enn den gamle. De vet ikke hvilken av de tre endringene som gjorde det. Skal de finne det ut, må de gå tilbake til det gamle skiltet og endre én ting om gangen, med nye testpersoner hver gang." },
      { grad: 5, sp: "«Vi har ikke tid til å teste, vi må bygge.» Skriv et svar på fire setninger som bruker knaggen som eksempel.", svar: "For eksempel: Pappknaggen tok ti minutter, og da fant vi ut at stroppen gled av. Hadde vi sagd tolv i bjørk først, måtte vi laget tolv nye. Testen er altså den raskeste veien til noe som virker. Vi kan bygge uten å teste, men da tester vi likevel, bare med det dyreste materialet." }
    ] },

    { navn: "Tegn rommet så andre kan gå inn i det", ferd: ["kh10-visualisere"], antall: [1, 1, 1, 1, 1], inn: [
      `En tegning svarer på ett spørsmål om gangen. Skal du vite om et bord får plass, trenger du en **plan**. Skal du vite om du kan stå under trappa, trenger du et **snitt**. Skal du vite hvordan det føles å komme inn, trenger du et **perspektiv**. Ingen av dem kan gjøre de andres jobb.`,
      { rad: [{ f: F.plantegning({ rom: [{ x: 0, y: 0, b: 6, h: 5, navn: "Sal" }], dor: [{ x: 4.9, y: 5, vei: "opp", b: .9 }], vindu: [{ x: 2.2, y: 5, l: 3.4 }], mobler: [{ t: "rundtbord", x: 1.6, y: 1.8 }] }), t: "**Plan:** rommet sett ovenfra, skåret over omtrent en meter over gulvet" }, { f: F.snitt({ b: 6, etasjer: 1, takh: 3, romnavn: ["Sal"], folk: true }), t: "**Snitt:** skåret loddrett. Høyder og hva som ligger over hva" }], t: "To svar på to ulike spørsmål. Møbelet i planen og mennesket i snittet er der for å vise størrelsen." },
      `### Målestokk
      1:50 betyr at alt er 50 ganger større i virkeligheten. Fra rommet til arket deler du. Fra arket til rommet ganger du.

      Salen er 6 · 5 meter. I 1:50 blir den 12 · 10 cm, og det passer på et A4-ark med god plass til mål og tekst. Hele lokalet er 11 m dypt, altså 22 cm i 1:50. Det går også, men bare om arket står. I 1:20 hadde det blitt 55 cm.`,
      { eks: "Kjøkkenet bak veggen er 300 cm langt og 240 cm bredt. Hvilken målestokk skal klassen velge hvis tegningen skal vise skapdører og hull i gulvet, og arket er A3 (420 × 297 mm)?", los: ["Prøv 1:20: 3000 mm : 20 = 150 mm, og 2400 mm : 20 = 120 mm. Det er plass, men en dør på 40 cm blir bare 20 mm.", "Prøv 1:10: 3000 : 10 = 300 mm, og 2400 : 10 = 240 mm.", "A3 er 420 × 297 mm. 300 × 240 går inn med 6 cm luft på sidene og nesten 3 cm oppe og nede.", "1:10 er den største som får plass, og da blir et skruehull på 8 mm en prikk på 0,8 mm. De velger 1:10."] },
      `### Ett forsvinningspunkt
      Perspektiv bygger på en enkel ting: Det som er langt unna, ser mindre ut. Alle linjer som går rett innover i rommet, løper mot samme punkt. Punktet ligger på **horisonten**, og horisonten er alltid i høyde med øynene dine. Setter du deg, synker den.`,
      { f: perspsteg(), stor: true },
      `1. Tegn bakveggen som et rektangel midt på arket. Er veggen 6 m bred og 3 m høy, skal rektanglet være dobbelt så bredt som det er høyt.
      2. Tegn horisonten. Er øynene 150 cm over gulvet og veggen 300 cm høy, går den midt på veggen. Sett forsvinningspunktet på den.
      3. Dra linjer fra punktet, gjennom de fire hjørnene og ut til kanten av arket. Nå har du gulv, tak og sidevegger.
      4. Legg inn tingene. Kanter som går innover, peker mot punktet. Kanter som går på tvers, er vannrette. Loddrett er loddrett.
      5. Sett inn mennesker. Er de like høye som deg og står på samme gulv, har alle øynene på horisonten, uansett hvor langt unna de er. Det er bare føttene som flytter seg.`,
      kv("hammershoi", 330),
      `Vilhelm Hammershøi malte rommene i sin egen leilighet om og om igjen. **Se etter:** Finn den korte sideveggen til venstre, ved vinduet. Taklisten der heller nedover mot hjørnet, og gulvlisten heller oppover. Kanten midt imellom er nesten vannrett, og da ligger den omtrent i høyde med øynene til Hammershøi. Tror du han sto, eller satt han? Legg også merke til hvor få ting som skal til. Hvordan ville rommet virket hvis cello og stol ble tatt bort?`,
      { feil: "Å tegne menneskene lenger bak med hodet høyere opp på arket, fordi «det som er bak, er høyere opp».", rett: "Det gjelder føttene, ikke hodet. Står dere på samme gulv, ligger øynene på samme linje. Tegner du hodene over horisonten, ser det ut som om folk svever eller er kjemper." },
      `### Tre rekker
      Sverre måler kjøkkenet for å tegne det i 1:10. Han kryper langs gulvet med tommestokken og roper tall. Så stopper han. «Her er det hull. En hel rekke. Og en til.»`,
      { f: gulvhull(), t: "Gulvet i kjøkkenet. Sideveggen er skrudd fast 240 cm fra langveggen. To rekker til er tomme.", stor: true },
      `Avstanden mellom rekkene er nøyaktig 30 cm. Hullene i hver rekke sitter like tett som skruene i den som er i bruk. «Veggen har stått her før», sier Sverre. «Og her. Noen har gjort rommet større, to ganger.»

      «Eller mindre», sier Oliwia.`,
      arbeid(3, "rommet på tre ark", { tid: "tre økter", trenger: "tre ark A4 eller A3, blyant HB og 2B, linjal, vinkel, målebånd, viskelær, og en tynn, svart penn.", bytt: "Rutepapir på 5 mm er like godt som linjal: I 1:50 er én rute 25 cm." }),
      `Velg et rom du kan måle: klasserommet, garderoben eller rommet ditt. Er det privat, trenger du ikke vise det til andre. Da velger du et annet rom.

      1. **Mål.** Lag først en slurvete skisse for hånd, og skriv målene på den. Mål lengde, bredde og høyde, dører, vinduer og hvor høyt vinduet begynner. Mål også begge diagonalene. Er de ulike, er ikke rommet rett.
      2. **Plan i 1:50.** Yttervegger med tykk strek. Døra tegnes med en bue som viser hvilken vei den slår. Sett på mål i centimeter, og skriv 1:50.
      3. **Snitt i 1:50.** Velg hvor du skjærer, og tegn en stiplet linje på planen der. Vis gulv, tak, vindushøyder og et menneske.
      4. **Perspektiv.** Bruk de fem punktene over. Målene trenger ikke stemme på millimeteren, men forholdet mellom bredde og høyde på bakveggen skal være riktig.
      5. Tegn over med penn, tykkest på det som er skåret over. Visk ut hjelpelinjene.`,
      sjekk("De tre arkene", "en annen kan finne døra, regne ut gulvflaten og peke på hvor i planen perspektivet er tegnet fra.", "Møtes ikke målene, har du sannsynligvis målt fra en list på den ene siden og fra veggen på den andre. Mål hele veggen i ett. Ser rommet ut som en tunnel, er bakveggen for liten.", "Tegn perspektivet én gang til, sett av en på fem år. Hvor havner horisonten?"),
      tegn(2, "ellipser", "En sirkel sett på skrå er en ellipse. Den har ingen spisse ender. Tegn en rett, loddrett strek, og fem ellipser nedover den, som ringer på en stang. Den som er i øyehøyde, er en strek. Jo lenger ned du kommer, jo rundere blir de. Tegn så en bolle og en kopp fra bordet, og la åpningen og bunnen følge samme regel: Bunnen er litt rundere enn åpningen.", F.tegnesteg("kopp", "alle", { tekst: false }))
    ], oppg: [
      { grad: 1, sp: "Hvilken tegning trenger du? a) Hvor mange kvadratmeter er lageret? b) Får jeg plass til å stå oppreist? c) Hvordan ser det ut når jeg kommer inn døra?", svar: "a) plan b) snitt c) perspektiv" },
      { grad: 2, sp: "Lageret er 2,5 · 2 m. Hvor stort blir det på en tegning i 1:50 og i 1:20?", svar: "1:50: 250 : 50 = 5 cm og 200 : 50 = 4 cm. 1:20: 12,5 cm og 10 cm." },
      { grad: 3, sp: "På en plan i 1:100 er salen 6 cm bred og 5 cm dyp. En utstillingsvegg på planen er 2,4 cm lang. Hvor lang er den på ordentlig, og hvor stor er salen i kvadratmeter?", svar: "2,4 · 100 = 240 cm. Salen er 6 m · 5 m = 30 m²." },
      { grad: 4, sp: "Du tegner et rom med øynene i 110 cm høyde i stedet for 165. Hva flytter seg i bildet, og hva kan det bety for den som skal henge opp bilder?", svar: "Horisonten går ned, vi ser mindre av bordflatene og mer av undersiden av ting, og alt på veggen virker høyere. Øyehøyden på 110 cm er vanlig for barn og for mange som sitter. Heng ikke alle bildene bare for dem som står." },
      { grad: 5, sp: "En arkitekt viser bare et fargerikt perspektiv med sol og glade mennesker når hun presenterer et forslag. Hvilke spørsmål vil du stille, og hvilke tegninger vil du be om?", svar: "Hvor høyt er det? Hvor faller skyggen klokka tre i mars? Hva ser naboen? Hvor kommer man inn med rullestol? Be om plan, snitt med nabohusene og et perspektiv fra gaten i vanlig øyehøyde. Et perspektiv viser det tegneren velger å vise." }
    ] },

    { navn: "Modellen er et spørsmål", ferd: ["kh10-modellere"], km: "KM13550 KM13555", antall: [1, 2, 1, 2, 1], inn: [
      `På et bord kan flere tenke samtidig. Tegningen må man lese, men en modell kan man bøye seg ned til, flytte på og peke i. Derfor lager arkitekter fortsatt modeller, også når alt finnes i et program.

      Modeller er ikke én ting. En **volummodell** er klosser: Hvor stort er det, og hvem får skyggen? En **arbeidsmodell** er papp og teip: Hva skjer hvis vi flytter veggen? En **presentasjonsmodell** er ren og ferdig: Slik blir det. Bygger du den siste for tidlig, tør ingen foreslå noe, for ingen vil ødelegge den.`,
      kv("eiffel", 300),
      `Eiffeltårnet er tegnet slik at du kan se hva hver del gjør. **Se etter:** Finn trekanter inne i trekantene. Hvor er tårnet bredest, og hvorfor akkurat der? Skulle du bygget det i modell, måtte du bestemt hvor mange av stengene som skal med. Alt kan ikke med i 1:1000.`,
      `### Tykkelsen teller
      Papp har tykkelse, og det glemmer nesten alle én gang. En ytre vegg på 300 mm og en på 200 mm i hjørnet kan ikke begge være hele. Enten står den korte mellom de lange, eller omvendt.`,
      { eks: "Du skal bygge salen (6 · 5 m) i 1:20 av papp som er 3 mm tykk. Innvendig mål skal stemme. Hvor lange er de fire veggene når langveggene går utenpå kortveggene?", los: ["Innvendig: 6000 : 20 = 300 mm og 5000 : 20 = 250 mm.", "To vegger står mellom de andre. De skal være nøyaktig 250 mm.", "De to andre dekker endene: 300 mm? Nei. De står på utsiden av de korte, så de må være 300 + 3 + 3 = 306 mm.", "Bunnplata må ha plass til alt: 306 mm den ene veien og 250 + 3 + 3 = 256 mm den andre.", "Kontroll: Legger du veggene oppå bunnplata, blir rommet inni 300 × 250 mm."] },
      `### Stol ikke på styrken
      En modell lyver om styrke. Gjør du en bjelke ti ganger så lang, bred og tykk, blir den tusen ganger så tung, men tverrsnittet blir bare hundre ganger så stort. Derfor kan en benk i 1:10 bære en murstein, mens den virkelige gir seg. Bruk modellen til rom, lys og størrelser. Styrke prøver du i riktig materiale.

      Modellen lyver også med overflaten. Hvit papp gjør alt lett og nytt. Legg en **materialprøve** ved siden av, så folk ser hva veggen skal være av.`,
      { tab: [["Materiale", "Godt til", "Pass på"], ["bølgepapp", "raske arbeidsmodeller", "veggene bøyer seg langs bølgene"], ["gråpapp 2–3 mm", "vegger og trapper", "skjær flere ganger"], ["metalltråd", "linjer, rekkverk, folk", "klipp av skarpe ender"], ["tynn finér", "møbler, dekker", "sag, ikke kniv"], ["klar plast", "vinduer", "limet synes"]], t: "Modellmaterialer" },
      `### I papp eller på skjerm?
      I et 3D-program bygger du med få grep: tegn en flat form, trekk den ut, legg til og trekk fra. Der er det lett å kopiere, speile og endre tykkelsen på tjue deler med ett tall. Men i programmet kan du zoome, og da mister du følelsen for størrelse. Sett alltid inn et menneske på 170 cm, og en dør.

      Mange gjør begge deler: papp til de første tre ideene, skjerm til den fjerde, og en utskrift i papp for å se om den var så god som den så ut.`,
      `### Klassen flytter veggen
      Oliwia bygger kjøkkenet i 1:20. Hun lager sideveggen løs og sporer ut tre striper i bunnplata, én for hver rekke hull. Så skjærer hun ut benker som er 60 cm dype, og flytter dem rundt.`,
      { f: mod3(), t: "De tre stillingene i modellen til Oliwia", stor: true },
      `«Det går opp», sier hun etter en stund. «Dybden på en benk er 60. Med 240 er det 60, 120 og 60. Benk på begge sider og god plass i midten. Med 210 er det 60, 90 og 60. Med 180 får du bare plass til én benk, og da er det 120 igjen til gulv.»

      Nour lener seg over modellen. «Ingen flytter en vegg 30 cm fordi de har lyst på et større kjøkken», sier hun. «Hvis du først river den, flytter du den ordentlig.»`,
      { tenk: "Hva kan være grunnen til å flytte en vegg nøyaktig 30 cm, to ganger? Skriv et forslag, og hva som i så fall burde finnes flere steder i rommet.", svar: "Nøyaktig like store hopp tyder på at noen har planlagt dem, slik hullene i benkebeina også har nøyaktig 5 cm mellomrom. Stemmer det, burde det finnes noe som viser hva som skjedde i hver av stillingene. Det leter klassen etter i kapittel 2." },
      arbeid(4, "modell med vegger som kan flyttes", { tid: "tre til fire økter", trenger: "gråpapp eller kartong på 2 mm, bunnplate på 340 × 290 mm, papirkniv, stållinjal, trelim, knappenåler, metalltråd, og et rom du har målt (arbeid 3).", bytt: "Pizzaesker og kornblandingspakker er gratis papp. Fire lag kornpakke limt sammen gir omtrent 2 mm.", trygt: "Bytt blad i papirkniven når du må trykke hardt. Et sløvt blad glir. Brukte blader skal i en egen boks." }),
      `Rommet i eksemplet er 6 · 5 m, og målestokken er 1:20. Bytt med dine egne tall.

      1. Tegn planen rett på bunnplata, 300 × 250 mm.
      2. Skjær veggene. Er taket 3 m høyt, er veggene 150 mm høye. To er 250 mm lange, og to er 300 + 2 + 2 = 304 mm.
      3. Skjær dører (2 m høye og 0,9 m brede blir 100 × 45 mm) og vinduer før du limer.
      4. Lim yttervegene. Hold hjørnene med knappenåler til limet har tatt.
      5. Lag tre løse vegger på 120 × 125 mm (2,4 m · 2,5 m) med en fot av papp, 40 mm bred. De skal *ikke* limes.
      6. Bøy tre mennesker av metalltråd: 170 cm blir 85 mm. Sett dem i rommet først, og bruk dem hver gang du flytter noe.
      7. Fotografer hvert forslag fra øyehøyden til tråd-folka, ikke bare ovenfra. Legg mobilen nesten nede på bunnplata.`,
      sjekk("Modellen", "to andre har flyttet på noe i den, og dere har tre bilder av tre ulike løsninger.", "Står ikke veggene rett, mangler det støtte i hjørnene: lim inn en liten trekant. Er dørene for store, har du trolig delt på 10 på den ene siden og 20 på den andre.", "Legg inn lys. Skjær hull til en liten lommelykt i vinduet, og fotografer rommet morgen og kveld."),
      tegn(3, "folk i rommet", "Tegn horisonten midt på et ark. Sett tre mennesker på samme gulv, ett nært, ett midt i og ett langt unna, alle med øynene på linjen. Bruk bare en oval til hodet og fem streker til kroppen. Et voksent menneske er omtrent sju og et halvt hode høyt. Tegn så et barn på samme gulv: Hvor havner øynene?", F.kroppmaal({ alder: ["seks", "voksen"], linjer: true }))
    ], oppg: [
      { grad: 1, sp: "Hvilken slags modell passer? a) Dere vil finne ut om lageret kan slås sammen med gangen. b) Politikerne skal se det ferdige forslaget. c) Naboen lurer på skyggen.", svar: "a) arbeidsmodell b) presentasjonsmodell c) volummodell" },
      { grad: 2, sp: "En dør er 210 cm høy og 90 cm bred. Hvor stor blir den i 1:20?", svar: "210 : 20 = 10,5 cm høy og 90 : 20 = 4,5 cm bred." },
      { grad: 3, sp: "Du lager en åpen kasse av papp på 3 mm. Innvendig skal den være 200 × 120 mm. De korte sidene står mellom de lange. Hvor lange er sidene, og hvor stor er bunnen når veggene står oppå den?", svar: "Korte sider: 120 mm. Lange sider: 200 + 3 + 3 = 206 mm. Bunn: 206 × 126 mm." },
      { grad: 4, sp: "Et spill av treklosser i 1:10 tåler at du setter en bok oppå. Forklar for en på 5. trinn hvorfor den virkelige bygningen ikke nødvendigvis tåler ti ganger så mye.", svar: "For eksempel: Når alt blir ti ganger større, blir huset tusen ganger tyngre, for det vokser i lengde, bredde og høyde. Men beina det står på, blir bare hundre ganger sterkere, for der teller bare bredde og tykkelse. Vekten vokser altså fortere enn styrken." },
      { grad: 5, sp: "Klassen har bygd en så flott modell at ingen foreslår noe når de viser den til byens folk. Hva har gått galt, og hva kan de gjøre uten å bygge en ny?", svar: "Modellen ser ferdig ut, så folk tror at alt er bestemt. De kan gjøre noen deler løse, legge ved klosser og papp, si hva som *ikke* er bestemt, og be folk flytte på noe mens de snakker. Det hjelper også å begynne med å ta bort en vegg selv." }
    ] },
    { navn: "Test deg selv: kapittel 1", km: "KM13548 KM13550", inn: [
      `De seks første kapitlene ender likt: først en side om hvordan du viser det du kan, så én sak med oppgaver. Oppgavene er blandet, og de fleste handler om mer enn én ting. Slik er det også når du får en åpen oppgave på skolen.

      ### Slik viser du det: å begynne på en åpen oppgave
      «Lag noe som gjør et uterom bedre. Du har tolv timer.» Slike oppgaver kjennes frie og er vanskelige å begynne på. Mange bruker de fire første timene på å vente på en god idé. Gjør heller dette:

      1. **Strek under det som er bestemt.** Her er det tre ting: uterom, bedre, tolv timer. Alt annet kan du velge.
      2. **Gjør oppgaven mindre.** Hvilket uterom, og for hvem? «Benken ved sykkelstativet, for dem som venter på bussen» er en oppgave du kan løse.
      3. **Planlegg baklengs.** Begynn med den siste timen: Da skal det vises fram. Så trekker du fra tid til tørk, prøving og alt som går galt.`,
      { tab: [["Time", "Hva", "Da har jeg"], ["1–2", "se, måle, spørre", "ti observasjoner, tre krav"], ["3–4", "ideer og prototyper", "to utgaver i papp, prøvd"], ["5–9", "lage", "ferdig ting, bilder underveis"], ["10", "prøve og rette", "én endring med grunn"], ["11", "luft", "tid til det som gikk galt"], ["12", "vise", "tre setninger om valgene"]], t: "Tolv timer planlagt baklengs. Legg merke til time 11." },
      `4. **Vis veien.** Læreren skal vurdere mer enn det ferdige. Ta vare på den stygge skissen og på prototypen som ikke virket, og skriv én linje om hva den lærte deg.

      Står du fast, er det nesten alltid i overgangen fra behov til idé. Da hjelper det å bytte verktøy. Har du skrevet i ti minutter, så tegn. Har du tegnet, så bygg. Har du sittet stille, så gå ut og se på stedet en gang til.

      Tre feil går igjen. Den første er å bestemme seg i løpet av de første fem minuttene og bruke resten av tida på å forsvare det. Den andre er å velge en teknikk man aldri har prøvd, og ikke sette av tid til å lære den. Den tredje er å kutte ut prøvingen når det blir dårlig tid. Da mister du akkurat den delen som viser at du tenker.

      Husk også at «bedre» må bety noe. Bestem hvordan du vil måle det, før du begynner: flere som setter seg, kortere kø, mindre søppel, eller at noen blir sittende ti minutter lenger enn før. Da kan du si om du lyktes, og ikke bare om du ble ferdig.

      ### Saken
      Biblioteket i Kvernsund vil ha en lesekrok for ungdom. Rommet er 4,0 · 3,0 m og 2,6 m høyt. Bibliotekaren sier: «Vi trenger to sofaer.» I dag sitter åtte til ti ungdommer på gulvet i gangen utenfor, med ryggen mot radiatoren og mobilen i laderen.`,
      { f: F.plantegning({ rom: [{ x: 0, y: 0, b: 4, h: 3, navn: "Lesekrok" }], dor: [{ x: .8, y: 3, vei: "opp", b: .9 }], vindu: [{ x: 2, y: 0, l: 1.6 }], maalsett: true, mal: "1:50" }), t: "Rommet biblioteket vil bruke" },
      `Rommet ligger ved siden av skranken, og veggen imellom er tynn. Ungdommene er vant til gangen. Der kommer det folk forbi, og der er det varmt. Ingen har spurt dem om hvorfor de sitter der. Les saken én gang til, og strek under det som er sett, og det som er ment. Så svarer du.`
    ], oppg: [
      { grad: 1, sp: "Skriv én observasjon og én tolkning fra saken.", svar: "For eksempel: Observasjon: Åtte til ti sitter på gulvet i gangen. Tolkning: De synes det er koselig der." },
      { grad: 2, sp: "Hvor stort blir rommet på en plan i 1:20? Hvor høy blir veggen i en modell i samme målestokk?", svar: "400 : 20 = 20 cm og 300 : 20 = 15 cm. Veggen blir 260 : 20 = 13 cm." },
      { grad: 3, sp: "Skriv behovet bak «vi trenger to sofaer», og tre krav som kan prøves.", svar: "For eksempel: Åtte til ti ungdommer må kunne sitte sammen, tørt og varmt, og lade mobilen. Krav: Ti skal få plass samtidig. Det skal være minst seks ladepunkter man når sittende. To personer skal kunne snakke uten å høres ved skranken." },
      { grad: 4, sp: "Hvordan kan dere på én time, uten å kjøpe noe, finne ut om rommet er bedre enn gangen? Beskriv prototypen, hvem som prøver, og hva dere skriver ned.", svar: "For eksempel: Legg madrasser og teip på gulvet der benker kan stå, og dra inn en skjøteledning sammen med en voksen. La de samme ungdommene velge fritt mellom gangen og rommet i en halvtime. Skriv hvor mange som sitter hvor hvert femte minutt, og hva de flytter på. Ikke spør om de liker det før til slutt." },
      { grad: 5, sp: "Kommunen har penger til enten sofaene eller en vegg med benk som klassen din har tegnet. Skriv det du vil si på møtet. Bruk ett tall, én tegning eller modell du viser, og én ting du er usikker på.", svar: "Et godt innlegg begynner med behovet, viser hva dere så og prøvde, sammenligner forslagene med de samme kravene, og sier ærlig hva dere ikke vet, for eksempel om benken tåler ti år. Å si hva man er usikker på, gjør resten mer troverdig." }
    ] }
  ],
  sam: ["Skriv det du ser, før du skriver det du tror.", "Et behov nevner ikke løsningen. Et krav kan prøves.", "Lag prototypen som svarer på ett spørsmål, og endre én ting om gangen.", "Plan for flate, snitt for høyde, perspektiv for opplevelse. Horisonten er i øyehøyde.", "I en modell må du regne med tykkelsen. Den viser rom, ikke styrke."] }
]);
BOKER["kunst-10"].v = V;
}
