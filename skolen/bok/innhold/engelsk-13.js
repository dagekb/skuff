/* Engelsk 2 (VG3): «The Other Drawer». En sakprosabok om språk, litteratur og makt, holdt sammen av ekte tekster som ble skrevet og aldri brukt: taler, brev, slutter og setninger som ble strøket.
   Alt i rammen er ekte. Hvert kapittel åpner en skuff. «Kortene» (kort()) sier hva teksten er, når den ble skrevet, hvem den var til, hvorfor den ikke ble brukt, og hvor den ligger nå.
   LØSNINGEN (ikke røp den i titler, ordliste, figurer, innledninger, fasit eller på baksiden før kapittel 7):
   Papiret med sju navn er Lincolns notat av tirsdag 23. august 1864 («the blind memorandum»). Sju statsråder skrev navnet sitt på baksiden av et brettet og limt papir uten å få se hva som sto i det. Inni: 60 ord, to setninger. Han regner med å tape valget 8. november, og lover å samarbeide med den som vinner, for å redde unionen mellom valget og innsettelsen 4. mars. Det er altså et løfte om å følge valgresultatet, skrevet av en som trodde han kom til å tape. Atlanta falt 2. september, han vant 212–21, og på kabinettsmøtet fredag 11. november ba han John Hay åpne det «without tearing it».
   Svaret på bokas spørsmål (Hva kan en tekst som aldri ble brukt, fortelle, som en brukt tekst ikke kan?): at det kunne gått annerledes, hva noen tenkte før de visste hvordan det gikk, og hva de med makt helst ville skjule. Og: notatet gjorde jobben sin uten å bli brukt, for det bandt ham som skrev det. Til slutt den tredje skuffen, den tomme: tekstene som aldri ble skrevet eller tatt vare på (Woolfs Judith Shakespeare, de som var slavebundet, arkivene som ble brent).
   SPORENE: kap. 1: første setning inneholder «exceedingly probable» (gradert sikkerhet), og én setning konstaterer mens den andre lover. Kap. 2: en monolog med sju vitner; Macbeth veier om han skal gripe makten, papiret går motsatt vei. Kap. 3: skrevet for den ene av to mulige slutter, og ikke den han ønsket. Kap. 4: datoene: valg 8. november, innsettelse 4. mars, 116 dager. Kap. 5: teksten har ingen tilhørere; da den ble åpnet, var den allerede uaktuell. Kap. 6: hvor vet vi det fra? Papiret selv og sekretærens dagbok. Kap. 7: svaret.
   KILDER til tekstene i rammen står i kommentaren øverst i hvert kapittel. Alle ordlyder er hentet fra arkivene eller fra Project Gutenberg.
   Alt er på engelsk. ut() setter {en:…} rundt engelske linjer av seg selv; i norske linjer markeres engelsk med <…>. Ordforklaringene er også på engelsk.
   Litteratur (falt i det fri): Shakespeare (Macbeth 1.7, The Tempest 1.2, sonett 55 og 73, Hamlet 1603), Donne, Milton, Swift, Wollstonecraft, Equiano, Wordsworth, Blake, Mary Shelley, Austen (også det forkastede kapitlet), Charlotte Brontë, Dickens (begge sluttene), Douglass, Whitman, Dickinson, Conrad, Wilde, Joyce, Woolf (d. 1941), Cullen (d. 1946), Gandhi (d. 1948), Orwell (d. 1950). Nyere forfattere er bare omtalt. */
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
  let nr = 0; const klipp = (form, inni) => { const id = "e13k" + (++nr); return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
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
  const bolger = (x1, x2, y, f, n = 6, fro = 3, h = 44) => { const t = tilf(fro); return [...Array(n)].map(() => { const x = x1 + t() * (x2 - x1 - 60), yy = y + t() * h; return s(`M${rd(x)} ${rd(yy)}q9 -6 18 0t18 0t18 0`, f, 2.4); }).join(""); };
  const kopp = (x, y, k = 1, f = HVIT) => g(x, y, k, p("M-24 -34H24L19 0H-19Z", f) + s("M22 -28Q42 -28 38 -14Q34 -4 19 -8", f, 5) + el(0, -34, 24, 5, "#7a4a2a"));
  /* ---------- Skuffer, papir og kort ---------- */
  const MESSING = "#c9a55a", EIK = "#7d5a3b", PAPIR_F = "#fbf6e8";
  const skuff = (x, y, b, h, t, f = EIK) => r(x, y, b, h, mork(f, .3), 3) + r(x + 4, y + 4, b - 8, h - 8, f, 3) + r(x + 4, y + 4, b - 8, 5, lys(f, .15), 2) + (t ? r(x + b / 2 - Math.min(46, b * .34), y + h * .2, Math.min(92, b * .68), 27, "#efe3c4", 2, `stroke="${MESSING}" stroke-width="3"`) + tx(x + b / 2, y + h * .2 + 20, t, { s: 18 }) : "") + el(x + b / 2, y + h * .74, 15, 6.5, MESSING) + el(x + b / 2, y + h * .74 - 1.6, 9, 2.6, lys(MESSING, .4));
  const ark2 = (x, y, b, h, v, n = 8, f = PAPIR_F, fro = 3) => { const t = tilf(fro); return g(x, y, 1, r(0, 0, b, h, f, 1, `stroke="#c9bfa4" stroke-width="1.4"`) + [...Array(n)].map((_, i) => s(`M${b * .1} ${h * .16 + i * h * .76 / n}H${b * (.62 + t() * .28)}`, "#a39c87", 2.4)).join(""), { snu: v }); };
  const stearinlys = (x, y, k = 1) => g(x, y, k, r(-26, -6, 52, 8, "#8a6b2f", 3) + r(-8, -66, 16, 62, "#f1e8cf", 2) + s("M0 -66V-74", "#3a3026", 3) + p("M0 -106Q14 -86 0 -74Q-14 -86 0 -106Z", "#f6c54f") + p("M0 -94Q6 -84 0 -77Q-6 -84 0 -94Z", "#fff3c4"));
  const mann = (x, y, k, f = "#20262b", hud = "#e0b795", haar = "#4d3a2b") => g(x, y, k, p("M-40 70Q-42 6 -16 0H16Q42 6 40 70Z", f) + r(-7, -10, 14, 16, mork(hud, .1)) + el(0, -26, 16, 20, haar) + el(-16, -24, 3.4, 6, hud) + el(16, -24, 3.4, 6, hud));

  /* ---------- Sceneriet som åpner hvert kapittel, 900 x 330 ---------- */
  const SCENE = {
    1: () => r(0, 0, 900, 330, "#24434a") + [...Array(3)].map((_, i) => [...Array(2)].map((_, j) => skuff(24 + j * 122, 22 + i * 84, 116, 78, [["1941", "1944"], ["1945", "1969"], ["1936", ""]][i][j])).join("")).join("") + r(0, 282, 900, 48, "#5e4029") + r(0, 282, 900, 7, "#86603f") + g(334, 46, 1, r(0, 0, 420, 250, PAPIR_F, 1, `stroke="#c9bfa4" stroke-width="1.6"`) + tx(34, 46, "DRAFT No. 1", { s: 19, a: "start", v: 700, font: `font-family="'Courier New',monospace"` }) + linjer(34, 98, ["Yesterday, December 7, 1941,", "a date which will live in"], { s: 21, a: "start", v: 500, mellom: 40, font: `font-family="'Courier New',monospace"` }) + tx(34, 178, "world history,", { s: 23, a: "start", v: 500, font: `font-family="'Courier New',monospace"` }) + s("M28 172L230 166M30 176L226 173", "#38434a", 3.4) + tx(262, 172, "infamy", { s: 36, a: "start", v: 600, f: "#38434a", font: `font-family="'Kildeserif',Georgia,serif" font-style="italic"` }) + s("M34 208H372M34 230H330", "#b5ad97", 3), { snu: -2 }) + g(790, 286, 1, r(-40, -8, 80, 9, "#8a6b2f", 4) + r(-4, -120, 8, 114, MESSING) + p("M-62 -118Q-58 -162 0 -162Q58 -162 62 -118Z", "#2f6b52") + p("M-58 -117H58L82 -60H-82Z", "#fff3c4", `opacity=".16"`)) + g(640, 300, 1, r(-70, -5, 120, 9, "#d9a13a", 1) + p("M50 -5L72 -.5L50 4Z", "#ecd3a4") + r(-78, -5, 9, 9, "#b4552f", 2), { snu: -14 }),
    2: () => r(0, 0, 900, 330, "#2a2230") + r(560, 26, 290, 196, "#e6a865") + r(560, 26, 290, 92, "#8c7f98") + c(770, 122, 19, "#fbe3a4") + p("M560 176H850V222H560Z", "#4b6677") + [574, 602, 634, 668, 700, 730, 764, 796, 822].map((x, i) => r(x, 152 - (i * 23) % 26, 26, 32 + (i * 23) % 26, "#3a3442") + p(`M${x - 3} ${152 - (i * 23) % 26}L${x + 13} ${136 - (i * 23) % 26}L${x + 29} ${152 - (i * 23) % 26}Z`, "#544a5c")).join("") + p("M640 150V84L650 62L660 84V150Z", "#3a3442") + s("M705 26V222M560 124H850", "#5a4030", 7) + r(554, 20, 302, 208, "none", 0, `stroke="#5a4030" stroke-width="13"`) + r(0, 264, 900, 66, "#6a472c") + r(0, 264, 900, 8, "#93683f") + stearinlys(94, 268, 1.35) + g(190, 78, 1, p("M0 14Q82 -10 160 14V206Q82 182 0 206Z", "#f4ead0") + p("M160 14Q240 -10 320 14V206Q240 182 160 206Z", "#efe2c2") + s("M160 14V206", "#b9a57c", 3) + tx(80, 62, "THE", { s: 17, font: SERIF }) + tx(80, 92, "Tragicall", { s: 25, font: SERIF, v: 600 }) + tx(80, 120, "Historie of", { s: 20, font: SERIF, v: 500 }) + tx(80, 152, "HAMLET", { s: 29, font: SERIF }) + tx(80, 180, "1603", { s: 18, font: SERIF, v: 500 }) + [...Array(9)].map((_, i) => s(`M184 ${44 + i * 17}H${[296, 280, 300, 262, 298, 288, 270, 300, 240][i]}`, "#9b8c69", 2.6)).join("")) + p("M196 280Q350 266 508 280L512 288Q350 276 192 288Z", "#c8b78c") + g(600, 268, 1, r(-22, -30, 44, 32, "#1c242b", 6) + r(-12, -38, 24, 10, "#2f3b45", 3) + s("M4 -34Q46 -120 30 -168", "#e9e3d2", 4) + p("M34 -92Q62 -140 30 -172Q8 -132 20 -88Z", "#e9e3d2")),
    3: () => r(0, 0, 900, 330, "#cfd9c9") + [...Array(15)].map((_, i) => s(`M${i * 62 + 18} 0V262`, "#c1ccba", 3)).join("") + r(0, 262, 900, 68, "#a78560") + r(0, 256, 900, 10, "#f2efe4") + r(330, 30, 190, 186, "#a9c9da") + p("M330 176Q380 140 430 166T520 150V216H330Z", "#7b9c6d") + r(384, 90, 9, 100, "#6a5038") + c(388, 88, 34, "#5d8459") + r(466, 108, 8, 80, "#6a5038") + c(470, 104, 26, "#6f9666") + s("M425 30V216M330 122H520", HVIT, 7) + r(324, 24, 202, 198, "none", 0, `stroke="#ffffff" stroke-width="13"`) + r(372, 232, 106, 11, "#7a5236", 2) + r(380, 243, 8, 66, "#7a5236") + r(462, 243, 8, 66, "#7a5236") + ark2(392, 226, 46, 8, 0, 0) + g(452, 232, .62, r(-16, -6, 32, 6, "#5a6872") + r(-10, -34, 20, 28, "#dfe7ea", 5) + p("M-13 -34Q-16 -70 -8 -78H8Q16 -70 13 -34Z", "#f4f7f4", `opacity=".85"`) + el(0, -50, 5, 11, "#f6c54f")) + r(590, 78, 260, 224, "#6e4a30", 4) + r(580, 66, 280, 16, "#8a6040", 4) + [0, 2].map(i => skuff(602, 90 + i * 68, 236, 62, "", "#8a6040")).join("") + r(602, 158, 236, 62, "#3b2718", 3) + [...Array(9)].map((_, i) => g(616 + i * 23, 146 + (i % 3) * 5, 1, r(0, 0, 34, 44, ["#f6efdc", "#efe4c6", "#f9f4e6"][i % 3], 1, `stroke="#b8ac8c" stroke-width="1.4"`) + s("M5 6V38", "#a33d4f", 2.4, `stroke-dasharray="5 6"`), { snu: (i * 7) % 12 - 6 })).join("") + r(590, 186, 260, 46, "#8a6040", 4) + r(590, 186, 260, 6, "#a87b52", 3) + el(720, 212, 15, 6.5, MESSING) + r(60, 206, 200, 60, "#f2efe4", 4) + r(52, 140, 14, 160, "#7a5236", 3) + r(254, 168, 14, 132, "#7a5236", 3) + r(66, 184, 70, 28, HVIT, 8) + r(66, 230, 190, 44, "#dfe5dd"),
    4: () => r(0, 0, 900, 330, "#2c2f47") + [...Array(30)].map((_, i) => c((i * 151) % 900, (i * 47) % 150, 1.7, "#c9cfe2")).join("") + r(0, 214, 420, 116, "#22394d") + bolger(8, 400, 226, "#4f6d84", 14, 4, 92) + g(120, 250, 1, p("M-86 0H92L74 34H-70Z", "#14191f") + r(-26, -34, 56, 34, "#39434d") + s("M44 0V-86L-30 -58", "#5a6872", 4) + s("M-30 -58V-24", "#8a97a0", 2.4) + r(-52, -24, 44, 30, "#a57a46") + s("M-52 -9H-8M-30 -24V6", "#7d5a33", 3)) + p("M400 214H900V330H380Z", "#4b4038") + r(470, 82, 330, 134, "#d8cfba") + p("M452 86L634 34L818 86Z", "#8c4a34") + [0, 1, 2, 3, 4].map(i => r(494 + i * 62, 108, 34, 52, i === 2 ? "#f3cf7a" : "#4a5560", 1)).join("") + r(614, 158, 40, 58, "#4a3a2a") + r(470, 82, 330, 8, "#b9ae96") + s("M846 216V24", "#c9d0d6", 6) + c(846, 22, 6, MESSING) + s("M852 34V88", "#8a97a0", 2.6) + g(424, 214, 1, r(-22, -54, 50, 54, "#5a5148") + r(-6, -96, 18, 44, "#5a5148") + p("M-14 -20H20V-4H-14Z", "#e2622e") + [[0, -118, 15], [16, -146, 21], [2, -180, 26]].map(([a, b, R]) => c(a, b, R, "#7d8397", `opacity=".7"`)).join("")) + g(700, 290, 1, r(-120, -58, 128, 50, "#4f6652", 3) + p("M8 -8V-50H44L62 -28V-8Z", "#4f6652") + r(18, -44, 22, 16, "#2c2f47") + c(-84, -4, 16, "#17191c") + c(28, -4, 16, "#17191c") + [0, 1, 2, 3, 4].map(i => ark2(-112 + i * 23, -84 + (i % 2) * 6, 22, 30, (i * 5) % 9 - 4, 3)).join("")) + mann(520, 262, .8, "#1b1f27") + mann(562, 268, .8, "#7d7257", "#8a5b3f", "#1a1512") + ark2(486, 274, 30, 22, -6, 3),
    5: () => r(0, 0, 900, 330, "#0c1017") + [...Array(70)].map((_, i) => c((i * 197) % 900, (i * 83) % 210, i % 9 ? 1.3 : 2.4, "#dfe6ee")).join("") + c(196, 96, 58, "#3f7fae") + klipp(`<circle cx="196" cy="96" r="58"/>`, p("M150 60Q176 44 200 62Q220 78 206 98Q184 112 168 96Q146 86 150 60Z", "#5d8a58") + p("M210 112Q240 104 250 128Q236 156 214 146Z", "#5d8a58") + s("M140 82Q180 70 252 86M146 126Q200 140 250 110", "#f4f8fa", 7, `opacity=".8"`) + p("M196 38A58 58 0 0 1 196 154Q236 96 196 38Z", "#0c1017", `opacity=".45"`)) + p("M0 244Q180 216 380 238T760 226T900 240V330H0Z", "#9a9c9e") + p("M0 270Q240 248 480 270T900 262V330H0Z", "#85888b") + [[120, 296, 40], [330, 306, 28], [820, 300, 44], [470, 288, 16]].map(([x, y, a]) => el(x, y, a, a * .24, "#6f7275") + el(x, y + 3, a * .84, a * .17, "#7a7d80")).join("") + g(640, 262, 1.15, s("M-44 -34L-78 14M44 -34L78 14M-14 -30L-24 10M14 -30L24 10", "#c9a55a", 6) + el(-80, 16, 16, 4.6, "#c9a55a") + el(80, 16, 16, 4.6, "#c9a55a") + p("M-56 -66H56L48 -26H-48Z", "#d7b257") + s("M-56 -52H54M-40 -66V-28M0 -66V-28M40 -66V-28", "#a98436", 3) + p("M-40 -66L-46 -104L-22 -130H22L46 -104L40 -66Z", "#c7ccd1") + p("M-26 -112L-8 -104V-90L-28 -96ZM26 -112L8 -104V-90L28 -96Z", "#1d2329") + s("M0 -130V-150M-10 -150H10", "#c7ccd1", 4)) + [[486, 268, .66], [530, 274, .62]].map(([x, y, k]) => g(x, y, k, r(-15, -42, 30, 40, "#eef1f3", 8) + r(-20, -46, 11, 34, "#c9cfd4", 3) + c(4, -56, 15, "#eef1f3") + el(8, -56, 9, 9, "#c08a2f") + r(-13, -4, 11, 28, "#e2e6e9", 4) + r(2, -4, 11, 28, "#e2e6e9", 4) + s("M12 -34L30 -22", "#eef1f3", 9))).join("") + s("M420 280V206", "#dfe3e6", 3.4),
    6: () => r(0, 0, 900, 330, "#7c5a3c") + [0, 1, 2].map(i => r(20, 22 + i * 84, 500, 78, "#4f3724", 2) + (() => { const t = tilf(7 + i * 5); let x = 28, u = ""; const F = ["#8c3a34", "#2f5d4a", "#2b6285", "#b98a3a", "#5a4a78", "#7a7265", "#9c5a3a", "#d8cbb0"]; while (x < 494) { const w = 13 + t() * 17, h = 46 + t() * 26; u += r(x, 96 + i * 84 - h, w, h, F[Math.floor(t() * 8)], 1) + r(x + 2, 104 + i * 84 - h, w - 4, 3.4, "#e9dcbb", 0, `opacity=".7"`); x += w + 1.6; } return u; })() + r(16, 98 + i * 84, 508, 8, "#96704b", 2)).join("") + r(0, 276, 900, 54, "#5e4029") + r(0, 276, 900, 7, "#8a6340") + r(610, 24, 178, 234, "#2b1d13", 2) + r(619, 33, 160, 216, "#c2272d", 1) + g(699, 76, 1, p("M-20 10L-24 -10L-12 -2L0 -16L12 -2L24 -10L20 10Z", HVIT) + r(-20, 12, 40, 5, HVIT) + c(0, -20, 4, HVIT)) + [["KEEP", 27], ["CALM", 27], ["AND", 15], ["CARRY", 27], ["ON", 27]].map(([t, st], i) => tx(699, [128, 158, 178, 208, 238][i], t, { s: st, f: HVIT, v: 750 })).join("") + g(850, 278, 1, r(-40, -62, 72, 62, "#c9ced2", 4) + r(-32, -54, 56, 18, "#23303a", 2) + [0, 1, 2].map(i => [0, 1, 2].map(j => r(-32 + j * 20, -30 + i * 9, 14, 6, "#7f8b93", 1)).join("")).join("")) + r(544, 254, 52, 24, "#8c6a43", 2) + [0, 1, 2].map(i => r(548 + i * 15, 232, 12, 24, ["#2b6285", "#b98a3a", "#8c3a34"][i], 1)).join(""),
    7: () => r(0, 0, 900, 330, "#39463f") + [...Array(12)].map((_, i) => r(i * 78, 0, 38, 196, "#33403a")).join("") + r(350, 18, 200, 128, "#8f7a52", 3) + r(362, 30, 176, 104, "#d9cfb0") + p("M382 112Q420 58 456 88T520 64L524 122H380Z", "#b4a981") + s("M384 58L430 74L470 52L518 70M400 120L446 100L500 112", "#7d6f49", 2.6) + r(80, 40, 120, 156, "#c9d6da") + s("M140 40V196M80 118H200", "#efe9da", 7) + r(74, 34, 132, 168, "none", 0, `stroke="#efe9da" stroke-width="11"`) + r(700, 40, 120, 156, "#c9d6da") + s("M760 40V196M700 118H820", "#efe9da", 7) + r(694, 34, 132, 168, "none", 0, `stroke="#efe9da" stroke-width="11"`) + p("M150 214H750L860 330H40Z", "#6d4630") + p("M150 214H750L760 226H140Z", "#8d6040") + [[196, 208], [292, 200], [392, 196], [508, 196], [608, 200], [704, 208]].map(([x, y], i) => g(x, y - 26, .82, p("M-46 56Q-46 4 -14 0H14Q46 4 46 56Z", ["#1d2226", "#262b30", "#22272c"][i % 3]) + p("M-8 0L0 26L8 0Z", HVIT) + p("M-4 4L0 22L4 4Z", "#14181b") + c(0, -20, 17, ["#e2bd9f", "#d9b294", "#e6c3a8"][i % 3]) + p(["M-18 -20Q-20 -42 0 -42Q20 -42 18 -20Q12 -34 0 -34Q-12 -34 -18 -20Z", "M-19 -14Q-22 -42 0 -42Q22 -42 19 -14L14 -24Q0 -36 -14 -24Z"][i % 2], ["#5d4a38", "#b9b6ae", "#3b2f26", "#d8d6cf"][i % 4]) + (i % 3 !== 1 ? p("M-16 -14Q-16 8 0 10Q16 8 16 -14Q8 -4 0 -4Q-8 -4 -16 -14Z", ["#5d4a38", "#b9b6ae", "#3b2f26", "#d8d6cf"][i % 4]) : ""))).join("") + g(450, 262, 1, p("M-62 -12L58 -18L66 10L-58 18Z", "#f6eed7", `stroke="#bfb28d" stroke-width="2"`) + s("M-60 3L62 -4", "#cdbf98", 2.4) + c(4, 0, 7, "#a8322a")) + g(556, 272, 1, r(-13, -20, 26, 22, "#1c242b", 4) + s("M2 -20Q24 -56 44 -72", "#e9e3d2", 4)) + g(300, 268, .9, r(-22, -8, 44, 8, MESSING, 3) + r(-5, -30, 10, 24, MESSING) + el(0, -34, 20, 11, "#c98f3a") + p("M-13 -44Q-16 -86 -6 -96H6Q16 -86 13 -44Z", "#fdf6df", `opacity=".8"`) + el(0, -58, 5, 12, "#f6c54f")) + g(450, 336, 1.1, p("M-60 40Q-58 -30 -18 -36H18Q58 -30 60 40Z", "#14181b") + el(0, -58, 21, 26, "#2a221c") + el(-21, -54, 4.4, 8, "#d9b294") + el(21, -54, 4.4, 8, "#d9b294"))
  };
  const ALT = { 1: "Et arkivskap med årstall på skuffene. Foran ligger et maskinskrevet utkast der «world history» er strøket og «infamy» er skrevet over med blyant.", 2: "En åpen bok fra 1603 med Hamlet på tittelsiden, et stearinlys og en fjærpenn. Gjennom vinduet ser vi London rundt 1600.", 3: "Et soverom med skrivebord ved vinduet. En kommode har en åpen skuff full av små, sydde hefter.", 4: "En havn om natten. En lastebil med papirer står foran et kontorbygg, det ryker av en ovn, og en båt senker en kasse ned mot sjøen. Flaggstanga er tom.", 5: "Månen, med et landingsfartøy og to astronauter. Jorda henger på himmelen.", 6: "En bruktbokhandel med bokhyller. Bak disken henger en rød plakat med krone og teksten Keep Calm and Carry On.", 7: "Et møterom på 1800-tallet. Seks menn sitter rundt et bord, og den sjuende sitter med ryggen til. Midt på bordet ligger et brettet papir." };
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
    if (bred) return `<style>.b-les:has(.e13bred)>p{max-width:none}</style><div class="e13bred" style="columns:3 9em;column-gap:1.4em;margin:0 0 .9em;padding:.5em .8em .6em;${stil}">${hode}${l.join("")}</div>`;
    const n = 5, biter = []; for (let i = 0; i < l.length; i += n) biter.push(l.slice(i, i + n)); if (biter.length > 1 && biter[biter.length - 1].length < 2) biter[biter.length - 2].push(...biter.pop());
    return `<style>.b-fig:has(>.e13ord){break-inside:auto}.b-les:has(.e13ord){display:flow-root}.b-les>h4,.b-les>.b-av,.b-les>.b-fig:has(.e13ord){break-after:avoid}</style>` + biter.map((q, i) => `<div class="e13ord" style="float:right;clear:right;width:min(12.2em,44%);margin:${i ? "0" : ".1em"} 0 ${i === biter.length - 1 ? ".8em" : "0"} 1.3em;padding:${i ? "0" : ".5em"} .8em ${i === biter.length - 1 ? ".6em" : "0"};break-inside:avoid;${stil}">${i ? "" : hode}${q.join("")}</div>`).join(""); };
  const avsn = t => t.trim().split(/\n\s*\n/).map(a => { const l = a.trim().split("\n").map(z => z.trim()); return /^(- |\d+\. )/.test(l[0]) ? l.map(z => z.replace(/^(- |\d+\. )(.*)$/, "$1{en:$2}")).join("\n") : /^###/.test(l[0]) ? l.join(" ").replace(/^### (.*)$/, "### {en:$1}") : `{en:${l.join(" ")}}`; }).join("\n\n");
  const Les = (tittel, av, tekst, ord, { f = "", bred, dikt } = {}) => { const t = dikt ? tekst.trim().split(/\n\s*\n/).map(v => v.split("\n").map(l => `{en:${l.trim()}}`).join("\n")).join("\n\n") : avsn(tekst), l = t.split("\n\n"), hT = l.reduce((n, a) => n + Math.ceil(a.length / 52) + .45, 0) * 1.65, hO = ord ? ord.split(";").reduce((n, a) => n + .2 + Math.ceil(a.length / 25), 1.4) * 1.12 + 1.4 : 0; return { les: `{en:${tittel}}`, av: av && e(av), f: f + (ord ? ordhjelp(ord, { bred: bred === undefined ? hO > hT * .8 : bred }) : "") || undefined, tekst: t, ...(dikt ? { dikt: true } : {}) }; };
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
  const bue = (l, { h = 330, alt = "" } = {}) => { const pk = l.map(([n, x, y, u]) => [60 + x * 780, h - 70 - y * (h - 150), n, u]); return fig(900, h, r(0, 0, 900, h, BUNN) + s(`M40 ${h - 46}H870`, LYSGRAA, 3) + s("M" + pk.map(([x, y], i) => i ? `C${rd((pk[i - 1][0] + x) / 2)} ${rd(pk[i - 1][1])} ${rd((pk[i - 1][0] + x) / 2)} ${rd(y)} ${rd(x)} ${rd(y)}` : `${rd(x)} ${rd(y)}`).join(""), FAG, 6) + pk.map(([x, y, n, u], i) => { const bratt = i > 0 && i < pk.length - 1 && y - pk[i + 1][1] > 80, a = i === 0 ? "start" : i === pk.length - 1 || bratt ? "end" : "middle", X = i === 0 ? x - 16 : i === pk.length - 1 || bratt ? x + 16 : x; const ned = i === pk.length - 1 && pk[i - 1][1] < y; return c(x, y, 10, FAG) + tx(X, ned ? y + 36 : y - 22, n, { s: 22, a, v: 750 }) + (u ? linjer(X, y + (ned ? 60 : 34), brekk(u, 210, 18), { s: 18, a, v: 500, f: GRAA, mellom: 22 }) : ""); }).join(""), alt || "En spenningskurve: " + l.map(q => q[0]).join(", ")); };
  // Pyramide eller trapp av korte linjer brukes som sammendrag: [[stikkord, forklaring, farge], …]
  const trapp = (l, { alt = "" } = {}) => fig(900, l.length * 58 + 20, r(0, 0, 900, l.length * 58 + 20, BUNN) + l.map(([t, u, f], i) => r(10 + i * 14, 12 + i * 58, 236, 48, f, 5) + tx(128 + i * 14, 44 + i * 58, t, { s: Math.min(24, 220 / bredde(t, 1)), f: f === GULL ? BLEKK : HVIT }) + tx(262 + i * 14, 44 + i * 58, u, { s: Math.min(22, (620 - i * 14) / bredde(u, 1)), a: "start", v: 500 })).join(""), alt || l.map(q => q[0] + ": " + q[1]).join(". "));
  // Arkivkortet: hva, når, til hvem, hvorfor ikke brukt, hvor nå. l: [[merke, tekst], …]
  const kort = (tittel, merke, l) => `<div style="border:1.5px solid #b9a777;border-radius:.2em;background:#f8f0da;color:${BLEKK};break-inside:avoid;overflow:hidden"><p style="margin:0;display:flex;flex-wrap:wrap;gap:0 1.2em;align-items:baseline;background:#e8dab2;padding:.34em 1em;${HODE};font-weight:800;font-size:1.02em"><span>${T(en(tittel))}</span><span style="margin-left:auto;font-size:.8em;font-weight:650;color:#5f4f22">${T(en(merke))}</span></p><div style="padding:.45em 1em .65em">${l.map(([a, b]) => `<div style="display:flex;gap:.9em;padding:.14em 0;line-height:1.42"><span style="flex:none;width:6.6em;${HODE};font-size:.82em;font-weight:700;color:#7a5f1c;padding-top:.13em">${T(en(a))}</span><span style="flex:1">${T(e(b))}</span></div>`).join("")}</div></div>`;
  const Kort = (tittel, merke, ...l) => ({ f: kort(tittel, merke, l.map((t, i) => Array.isArray(t) ? t : [["What", "Written", "Meant for", "Not used", "Now"][i], t])) });
  // Et utkast med rettelser: [-strøket-] og [+satt inn+]. l: avsnitt
  const rettet = (tittel, l, { under = "", bunn = "#fdfaf0" } = {}) => `<div style="border:1.5px solid #c9bfa4;border-radius:.2em;background:${bunn};color:${BLEKK};padding:.65em 1.1em .8em;break-inside:avoid">${tittel ? `<p style="margin:0 0 .4em;${HODE};font-weight:750;font-size:.86em;color:#6b5a2a">${T(en(tittel))}</p>` : ""}${l.map(t => `<p style="margin:0 0 .5em;line-height:1.62">${t.split(/(\[-.*?-\]|\[\+.*?\+\])/).filter(Boolean).map(q => q.startsWith("[-") ? `<s style="color:#8b2f2a;text-decoration-thickness:.11em">${T(en(q.slice(2, -2)))}</s>` : q.startsWith("[+") ? `<b style="color:#1f5a45">${T(en(q.slice(2, -2)))}</b>` : T(en(q.trim())).replace(/^/, /^\s/.test(q) ? " " : "") + (/\s$/.test(q) ? " " : "")).join("")}</p>`).join("")}${under ? `<p style="margin:.2em 0 0;font-size:.86em;color:#5a6872">${T(en(under))}</p>` : ""}</div>`;
  // Brev eller dokument med serif skrift. l: avsnitt
  const dokument = (l, { bunn = "#fbf6e8", under = "" } = {}) => `<div style="border:1.4px solid #c9bfa4;border-radius:.2em;background:${bunn};color:${BLEKK};padding:.8em 1.3em .9em">${l.map(t => `<p style="margin:0 0 .6em;font-family:'Kildeserif',Georgia,serif;font-size:1.04em;line-height:1.55;break-inside:avoid">${T(en(t))}</p>`).join("")}${under ? `<p style="margin:.1em 0 0;${HODE};font-size:.8em;color:#5a6872">${T(en(under))}</p>` : ""}</div>`;
  // Sju linjer til underskrifter: hvor mye vi vet om papiret. l: [[kapittel, det vi vet], …]
  const papiret = (vet, spm) => `<div style="border:1.5px solid ${NATT};border-radius:.2em;background:var(--kort);padding:.6em 1.1em .75em;break-inside:avoid"><p style="margin:0 0 .35em;${HODE};font-weight:800;color:var(--fs)">The paper with seven names</p>${vet.map(t => `<p style="margin:.18em 0;padding-left:1.1em;text-indent:-1.1em"><span style="color:var(--f)">■</span> ${T(e(t))}</p>`).join("")}<p style="margin:.55em 0 0;padding-top:.45em;border-top:1.2px dashed var(--strek)">${T(e(spm))}</p></div>`;

  /* ---------- Oppgaver ---------- */
  const O = (grad, sp, svar, x = {}) => ({ grad, sp, svar, ...x });
  const W = (grad, sp, eks, x = {}) => ({ grad, sp, svar: "For example: " + eks, ...x });
  const rens = h => h.replace(/<span[^>]*lang="en"[^>]*>((?:[^<]|<\/?b>)*)<\/span>/g, (m, t) => `{en:${t.replace(/<\/?b>/g, "**")}}`).replace(/<\/?b>/g, "**").replace(/<[^>]*>/g, "").replace(/&quot;/g, "\u201d").replace(/&amp;/g, "&").trim();
  const PO = (grad, sp, type, o, x = {}) => { const [h, sv] = PAPIR[type]({ type, trinn: 13, ...o }, tilfeldig(sp.length * 137 + grad * 19 + (x.fro || 0)), 13); return { grad, sp, f: (x.fig || "") + h, svar: rens(sv), ...(x.bred ? { bred: true } : {}) }; };
  const Par = (grad, sp, l, x) => PO(grad, sp, "par", { par: l.map(q => q.map(e)) }, x);
  const Sorter = (grad, sp, k, x) => PO(grad, sp, "sorter", { kurver: Object.keys(k).map(e), ting: Object.values(k).flatMap((l, i) => l.map(w => [e(w), i])) }, x);
  const Rekke = (grad, sp, l, x) => PO(grad, sp, "rekke", { svar: l.map(e) }, x);
  // De faste boksene
  const Feil = (feil, rett, x = {}) => ({ feil, rett, navn: "A common mistake", ...x }), Regel = (regel, x = {}) => ({ regel, navn: "In short", ...x }), Note = (visste, x = {}) => ({ visste, navn: "Side note", ...x }), Gjor = (gjor, x = {}) => ({ gjor, navn: "Try it", ...x }), To = (snakk, x = {}) => ({ snakk, navn: "Talk", ...x }), Eks = (eks, los, x = {}) => ({ eks, navn: "Worked example", los: los.map(t => typeof t === "string" ? { t } : t), ...x });
  // Alt innholdet i et kapittel går gjennom denne, men ikke figurene og navnene
  const ut = x => typeof x === "string" ? e(x) : Array.isArray(x) ? x.map(ut) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, /^(f|samf|ferd|km|navn|les|av|tekst|dikt|side|stor|bred|grad|antall)$/.test(k) ? v : k === "rad" ? v.map(q => ({ ...q, t: e(q.t || "") })) : ut(v)])) : x;
  return Object.assign(V, { klar: 1, FAG, NATT, GRAA, LYSGRAA, KREM, GULL, GRAN, MOSE, HIMMEL, HAV, BLAA, RUST, LILLA, HVIT, BLEKK, TRE, BUNN, p, s, c, el, r, g, tx, linjer, FONT, SERIF, klipp, fig, mork, lys, pil, tilf, brekk, bredde, folk, bolger, scene, skuff, ark2, stearinlys, mann, MESSING, EIK, oppslag, notat, tre, slekt, bue, trapp, kjede, felt, spalter, tidslinje, soyler, kartet, e, en, HODE, boks, ordhjelp, ORDH, Les, Spm, epost, ark, merket, samtale, hoyt, sluttside, klosser, setning, trykk, skala, O, W, PO, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut, kort, Kort, rettet, dokument, papiret });
};
/* ---------- Ordlista ---------- */
const ORD = Object.fromEntries(`
abdicate = give up the throne
abolish = put an end to by law
absentee = a landlord who doesn't live on his land
acknowledge = admit that something is true /əkˈnɒlɪdʒ/
act = a law that parliament has passed
adorn = decorate
affectionate = full of warm feelings
agony = very great pain
aide = an assistant to an important person /eɪd/
ajar = slightly open (about a door)
allege = say that something is true without proving it /əˈledʒ/
allude to = point to something without naming it
altruistic = that thinks of others before oneself
ambition = a strong wish to become important
amendment = a change or addition to a law or a constitution
anaphora = beginning several sentences with the same words /əˈnæfərə/
anguish = terrible fear or pain /ˈæŋɡwɪʃ/
animosity = strong dislike
annihilation = complete destruction /əˌnaɪəˈleɪʃn/
antique = very old
antithesis = two opposites in balance /ænˈtɪθəsɪs/
appal = shock deeply /əˈpɔːl/
appoint = choose somebody for a job
apprenticeship = learning a trade by working; after 1834 a kind of forced labour
archive = a place where old documents are kept /ˈɑːkaɪv/
arithmetic = working with numbers
assassination = the murder of an important person
asyndeton = leaving out “and” to make a sentence run /əˈsɪndɪtən/
attitude = what somebody thinks and feels about something
attributed to = said to be by
austerity = hard cuts in what a state spends /ɔːˈsterɪti/
barren = where nothing grows
benevolent = kind, wanting to do good
beside oneself = extremely angry or worried
bias = a slant in favour of or against something /ˈbaɪəs/
bipartisan = supported by two parties
blank verse = lines with ten syllables, every second one stressed, and no rhyme
blockade = when ships stop all traffic to and from a country
boast = say how good you are
borrowed authority = using the weight of somebody else's words
bough = a big branch /baʊ/
boundless = without end
burden = something heavy that you have to carry
by-election = an election to fill one empty seat
canon = the works that everybody is expected to know /ˈkænən/
carelessness = not taking enough care
cargo = goods carried by a ship
censorship = when somebody in power decides what may be printed
census = a count of the whole population /ˈsensəs/
charter = a document that gives somebody certain rights
chiasmus = turning a sentence around like a mirror, A–B, B–A /kaɪˈæzməs/
claim = say that something is true, without proof
clergyman = a priest or minister
close reading = reading a short text slowly, word by word
codified = collected in one document
coloniser = somebody who takes over and settles in another people's land
colossal = enormous
comma splice = two sentences joined by nothing but a comma
commonplace = ordinary, dull
Commonwealth, the = an association of 56 countries, most of them former British colonies
compassion = pity, the wish to help
compensation = money for a loss or an injury
compulsory = that you have to do
concede = admit that the other side has a point /kənˈsiːd/
conceivable = possible to imagine
concession = admitting that the other side has a point
condescending = speaking down to people
confirmation bias = believing most easily what you already think
conquest = taking land by force
conscience = the inner voice that tells you what is right /ˈkɒnʃəns/
constellation = a pattern of stars
constituency = the area that a British MP represents /kənˈstɪtjʊənsi/
counterargument = an argument against your own view
couplet = two lines that belong together, often at the end of a sonnet
crate = a big wooden box
currency = the money of a country
dangling modifier = an opening that attaches itself to the wrong subject
defeat = the fact of losing
descendant = somebody who comes from a certain family line
detached = without showing feelings
detest = hate
devotion = love and loyalty
dictation test = a test where you write down what is read aloud
disaffection = the opposite of loyalty
disgrace = shame, loss of respect
disinterested = neutral, with nothing to gain
draft = a first version of a text
dramatic irony = the audience knows something that the character doesn't
East India Company, the = the British trading company that came to rule much of India
eloquence = the art of speaking well
embroider = decorate cloth with a needle and thread
end-weight = placing the most important thing last
endeavour = try hard /ɪnˈdevə/
engraver = somebody who cuts pictures into metal plates for printing
Enlightenment, the = the 1700s, the age of reason
epistrophe = ending several sentences with the same words /ɪˈpɪstrəfi/
ere = before (old) /eə/
euphemism = a mild word for something unpleasant /ˈjuːfəmɪzəm/
evaluation = saying how well something works, with reasons
expedient = a way of solving a problem /ɪkˈspiːdiənt/
exterminate = kill all of
false balance = giving equal room to two sides that don't have equal support
farewell = goodbye
feeble = weak
fiend = a devil, a very evil person /fiːnd/
filibuster = stop a law by talking until time runs out
First Folio, the = the book from 1623 with 36 of Shakespeare's plays
flatter = praise too much
foothold = a place where you can stand safely
footnote = a note at the bottom of a page
foremost = first, most important
frame narrative = a story inside another story
free indirect speech = a character's thoughts in the narrator's voice, without “she thought”
free verse = poetry without fixed rhythm or rhyme
fusion of powers = when the government comes from parliament and sits in it
gerrymander = draw voting districts so that one party wins /ˈdʒerimændə/
gifted = very talented
gilt = covered with a thin layer of gold
glocal = a global form with local content
governess = a woman who taught children in a rich family's home
grassroots = the ordinary members, not the leaders
hard power = making others do what you want by force or threats
hath, doth = has, does (old) /hæθ, dʌθ/
hearse = the car or carriage that carries a coffin /hɜːs/
hegemony = when one country or group is so dominant that others take it for granted /hɪˈɡeməni/
hindsight = seeing the past in the light of what came later
hold at bay = keep at a distance
hung parliament = a parliament where no party has more than half the seats
iambic pentameter = a line of ten syllables with the weight on every second one /aɪˌæmbɪk penˈtæmɪtə/
impeachment = a formal accusation against a president or another high official
implication = what follows from a finding
imply = say something indirectly
inauguration = the ceremony when a new president takes office
incite = encourage others to do something violent or illegal /ɪnˈsaɪt/
incumbent = the person who has the office now /ɪnˈkʌmbənt/
indefensible = impossible to defend
independent source = a source that hasn't copied another
indigenous = who lived there first /ɪnˈdɪdʒənəs/
indignant = angry because something is unfair
infamy = being famous for something evil /ˈɪnfəmi/
infer = work out what isn't said directly
informer = somebody who secretly gives information to the police
inheritance = what you receive when somebody dies
inscrutable = impossible to understand
interpretation = an explanation of what something means
invalid = no longer counting, not accepted by the law /ɪnˈvælɪd/
irony = a gap between what is said, believed or expected, and what is so /ˈaɪrəni/
issue = send out officially
juxtapose = place side by side to show a contrast /ˌdʒʌkstəˈpəʊz/
kairos = the right moment /ˈkaɪrɒs/
kinsman = a relative
lame duck = a politician who is on the way out
landlord = somebody who owns land or houses and rents them out
landslide = a very big victory in an election
legacy = what is left after something or somebody has gone
let alone = and even less
levy = collect, about a tax /ˈlevi/
limitation = something your material can't tell you
loaded word = a word that carries a judgement
maintenance = keeping something in good condition
manacles = handcuffs /ˈmænəklz/
manifesto = a party's programme for an election
masterpiece = an outstanding work of art
maxim = a short, wise saying
mighty = powerful
misery = great unhappiness
misfortune = bad luck
missionary = somebody who's sent out to spread a religion
mock = make fun of
Modernism = writing from the early 1900s that broke up the old forms
monarch = a king or a queen
mourn = feel great sadness over somebody who has died /mɔːn/
multitude = a large crowd
narrative = a story, an account of what happened
narrator = the voice that tells the story
neutral = not taking sides
nevertheless = in spite of this
nominalisation = making a noun out of an event
oath = a serious promise /əʊθ/
obituary = an article about somebody who has died /əˈbɪtʃuəri/
on the sly = secretly
opponent = the person you are competing against
ordain = decide (about God or fate)
overdue = that should have come earlier
pacification = “making peaceful”, often a mild word for war
pageant = a colourful parade /ˈpædʒənt/
pamphlet = a small, cheap book that argues for something
pardon = official forgiveness for a crime
passive = the form “was done”, where the person can be left out
pedestal = the block that a statue stands on
perpetual = lasting for ever
personify = give human qualities to a thing or an idea
pervasive = present in every part of something
petition = a written demand signed by many people
plague = a terrible disease that spreads /pleɪɡ/
plaque = a sign of metal or stone on a wall /plɑːk/
policy = a plan for how to do things
polysyndeton = putting “and” everywhere
postcolonial = after the end of colonial rule
postscript = something added at the end, after the signature (PS)
principal = most important
principle = a rule that you believe in
proclamation = an official public announcement
prolong = make longer
pulp = turn old paper into new
quarantine = being kept apart so that a disease doesn't spread; in 1962 a word for a blockade
rapier = a thin, sharp sword /ˈreɪpiə/
rational = able to think, based on reason
realm = a kingdom /relm/
rebellion = when people rise against those who rule them
redundant = no longer needed, dismissed
refute = prove that something is wrong
Renaissance, the = the “rebirth” of art and learning, in England about 1500–1660 /rɪˈneɪsns/
resent = be angry or bitter about /rɪˈzent/
resentful = bitter because you've been treated badly
resign = leave a job or an office
restructuring = changing how a company is organised
retreat = moving back, away from the enemy
reverent = full of deep respect
Romanticism = the period from about 1790, with nature, feeling and imagination
sacrifice = giving up something valuable for others
sanctions = punishment between countries, for example a stop in trade
satire = making fun of something in order to criticise it
savage = a wild person (old and insulting)
sceptre = the staff of a king or queen /ˈseptə/
scorn = strong contempt
scribble = write quickly and untidily
second-hand = that somebody else has owned before
separation of powers = when power is divided between parliament, government and courts
settlement = moving to a new land to live there; also: an agreement
settler = somebody who moves to a new land to live there
shriek = a high scream /ʃriːk/
signpost = a word that shows where a talk is going
situational irony = it turns out the opposite of what was expected
slant = a way of presenting something that favours one side
sneer = a cold, scornful smile
soft power = making others want what you want
soliloquy = when a character thinks aloud, alone on the stage /səˈlɪləkwi/
sonnet = a poem of fourteen lines with a turn /ˈsɒnɪt/
sovereignty = a state's right to govern itself /ˈsɒvrənti/
speechwriter = somebody who writes speeches for others
stanza = a group of lines in a poem
stir = wake up feelings
stream of consciousness = a text that follows a character's thoughts as they come
strike down = declare that a law is not valid
surveillance = watching carefully /sɜːˈveɪləns/
synthesis = putting several sources together to say something new /ˈsɪnθəsɪs/
tainted = spoiled, made dirty
tame = without excitement; not wild
telegram = a short message sent by wire
tenant = somebody who rents land or a home
thesaurus = a dictionary of words with similar meanings /θɪˈsɔːrəs/
thesis = the claim that an essay argues for /ˈθiːsɪs/
thou = you, to one person (old) /ðaʊ/
torture = cause somebody great pain, often to make them talk
tranquillity = peace and quiet
tricolon = three parts in a row /traɪˈkəʊlən/
turnout = how many people vote
uncodified = not collected in one document
undermine = make something weaker, little by little
undersigned, the = the person who has signed below
understatement = saying less than you mean
unreliable narrator = a narrator we can't quite trust
upper house = the second chamber of a parliament, such as the House of Lords or the Senate
verbal irony = saying one thing and meaning another
veto = stop a decision by saying no /ˈviːtəʊ/
Victorian age, the = the time of Queen Victoria, 1837–1901
vindication = a defence, showing that something is right
violate = break, hurt; also: rape
virtuous = good, with high moral standards
visage = a face (literary) /ˈvɪzɪdʒ/
wherefore = why (old)
whip = the member of parliament who makes the party vote the same way
withdraw = take back, pull out
witness = somebody who sees something happen and can confirm it
wretched = very unhappy /ˈretʃɪd/
yardstick = something you measure by
`.trim().split("\n").map(l => { const i = l.indexOf(" = "); return [`{en:${l.slice(0, i)}}`, `{en:${l.slice(i + 3).replace(/[ˈˌ]/g, "\u2060$&\u2060").replace(/ \/(?=\S)/g, " /\u2060")}}`]; }));
const FORSIDE = () => {
  const { r, c, g, p, s, el, tx, fig, skuff, ark2, lys, mork, MESSING, BLEKK } = verktoy();
  const aar = ["1603", "1729", "1776", "1783", "1816", "1851", "1861", "", "1886", "1936", "1941", "1944", "1945", "1961", "1969", "1983"];
  const B = 214, H = 172, X = 34, Y = 30;
  return fig(1000, 850, r(0, 0, 1000, 850, "#3f2a1b") + r(14, 12, 972, 712, "#5b3d27", 6) + aar.map((t, i) => { const k = i % 4, n = Math.floor(i / 4), x = X + k * (B + 26), y = Y + n * H; return t ? skuff(x, y, B, H - 14, t, ["#7d5a3b", "#83603f", "#785637"][(k * 2 + n) % 3]) : r(x, y, B, H - 14, "#1c120b", 3); }).join("")
    + (() => { const x = X + 3 * (B + 26), y = Y + H; return g(x + 14, y + 26, 1, ark2(6, -58, 78, 130, -7, 8, "#f3e8ca", 4) + ark2(66, -76, 84, 150, 3, 9, "#fbf6e8", 9) + ark2(122, -50, 70, 120, 9, 7, "#eadfbd", 6)) + p(`M${x - 14} ${y + 84}H${x + B + 14}L${x + B + 26} ${y + 196}H${x - 26}Z`, mork("#8a6544", .1)) + r(x - 26, y + 92, B + 52, 118, "#94704c", 4) + r(x - 26, y + 92, B + 52, 8, lys("#94704c", .22), 3) + r(x + B / 2 - 58, y + 114, 116, 34, "#efe3c4", 2, `stroke="${MESSING}" stroke-width="4"`) + s(`M${x + B / 2 - 36} ${y + 132}H${x + B / 2 + 36}`, "#a8997a", 4, `stroke-dasharray="2 11"`) + el(x + B / 2, y + 176, 21, 9, MESSING) + el(x + B / 2, y + 174, 13, 4, lys(MESSING, .4)); })()
    + r(0, 740, 1000, 110, "#6a472c") + r(0, 740, 1000, 12, "#93683f") + g(330, 792, 1, p("M-130 -22L118 -34L134 14L-122 28Z", "#f6eed7", `stroke="#bfb28d" stroke-width="3"`) + s("M-126 2L126 -11", "#cdbf98", 3.4) + s("M-100 -8L-18 -12M-96 14L10 8", "#8a7d5a", 3)) + g(560, 806, 1, s("M-60 10Q40 -30 150 -26", "#e9e3d2", 6) + p("M20 -20Q90 -58 164 -30Q100 -12 24 -8Z", "#e9e3d2") + s("M-60 10L-84 20", "#23303a", 5)),
    "Et stort arkivskap med årstall på skuffene. Én skuff står åpen og er full av papirer, men mangler årstall. På bordet foran ligger et brettet brev og en fjærpenn.", 1000);
};
bok("engelsk-13", {
  navn: "Engelsk 2", under: "The Other Drawer", fag: ["engelsk"], trinn: 13, sett: ["engelsk-e2"],
  om: "On Tuesday 23 August 1864, seven men in Washington were handed a piece of paper. It was folded, and pasted shut. They were asked to sign their names on the back. Nobody told them what was inside. All seven signed.\n\nEvery archive has a drawer for what was said: the famous speeches, the last chapters, the letters that arrived. This book opens the other drawer. In it lie the speech in case the men on the moon couldn't come home, the note about a landing that failed, a king's farewell from 1783, a love story with another ending, and instructions for burning the rest. All of them were written, and none of them was used.\n\nYou'll read them together with four hundred years of literature in English, and learn what English 2 is about: precise language, Shakespeare and the novel, empire and superpower, speeches, critical reading, essays, sources and a project of your own. The last chapter has a complete practice set for the exam, written and oral.\n\nAnd then the paper with seven names is opened.",
  bruk: "**The frame.** Each chapter opens a drawer. A card tells you what the text is, when it was written, who it was meant for, why it wasn't used, and where it is now. One text follows you through the whole book: a folded paper from 1864 with seven names on the back. You'll get one more piece of information about it in every chapter, and its text is printed in the last one. If you already know what it says, keep it to yourself.\n\n**What is invented?** Almost nothing. All the cards, dates, quotations, writers, laws and figures are real. Texts marked “written for this book” are made up, and so are all pupils' answers, the short story “Ash” and the people who speak in the listening texts. Figures that change have a year, and the book was finished in December 2026.\n\n**The literature** is by writers who died in 1955 or earlier, so it can be printed freely. It keeps the spelling and the views of its time, also when they are racist, with comments where that's needed. Later writers are described, not quoted.\n\n**Sources** are given in APA style: *(name, year)* in the text and the full entry in a list. The rules are in 6B.\n\n**The boxes.** *In short* is the rule in a few lines. *A common mistake* shows something that many Norwegian pupils write at this level. *Side note* is extra. *Try it* and *Talk* are things to do, alone or with others. *Say it out loud* at the end of a chapter is good practice for the oral exam.\n\n**Word help** explains words in English. The word list at the back does the same. **Pronunciation** is written between slashes, with the symbols you find in most dictionaries: *thou* /ðaʊ/. The mark ˈ stands before the syllable with the main stress. The pronunciation and the **spelling** are British, except in American texts. Use British or American in your own writing, but not both in the same text.\n\n**The exercises** have five levels, and the answers are at the back. *For example* means that other answers can be just as good.\n\n### Words used in the tasks\n\n- *analyse* = take apart, and show how it works and what effect it has\n- *interpret* = say what it means, and give reasons\n- *compare* = show likenesses and differences, point by point\n- *discuss* = look at a question from several sides before you conclude\n- *account for* = explain why something happened or is as it is",
  ord: ORD, verktoy,
  forside: () => FORSIDE()
}, () => []);
}
