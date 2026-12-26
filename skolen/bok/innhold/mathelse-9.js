/* Mat og helse 9: «Retten uten navn». Da kjøkkenet på en nedlagt verftskafé skulle ryddes, dukket det opp en notatbok. Side 41 har overskriften «Torsdag», sju ingredienser som bare
   er beskrevet med utseendet, og et rart tegn bak hver av dem. Ingen navn, og tilsynelatende ingen mengder. Klasse 9B skal lage retten til en 90-årsdag 21. mai 2026.
   Rossvik, Rossvik Verft, Kafé Dampen, notatboka, vareboka og alle personene er funnet på. Mattradisjonen, historien, kjemien og tallene om ekte ting er fakta.
   FASIT (røpes ikke på forsiden, i «om», ordlista, kapittelnavn eller figurer før 6A/6C): retten er koshari fra Egypt. Tegnene er østarabiske tall, altså mengdene.
     den sprø = løk 4 (kg) · den brune = linser 7 (kaffekopper à 1,5 dl) · den hvite = ris 7 · den krokete = makaroni 8 · den runde = kikerter, tørre 5 · den røde = tomat 6 (store bokser à 800 g) · den sure = eddik 3 (dl), med hvitløk
     21 porsjoner. Til fire: 2 dl linser, 2 dl ris, 2,29 dl makaroni, 1,43 dl tørre kikerter (ca. 1 boks), 914 g tomat (ca. 2 bokser), 762 g løk, 0,57 dl eddik.
   Vareboka 1977: uke 35–39 (nr. 14 på menyen, fem torsdager) mot uke 40–44 (tatt av menyen, fem torsdager), tilbake torsdag 10.11.1977. Forskjellen over fem uker: løk 20 kg, tomat 30 bokser, eddik 15 dl, linser 4,2 kg, ris 4,2 kg, makaroni 2,7 kg, kikerter 3,0 kg.
     1 dl linser, ris og tørre kikerter = 80 g, 1 dl makaroni = 45 g.
   Falsk teori om tegnene: V = skru ned, omvendt V = skru opp, ring = hele natta.
   Kokken: kalt Severin Mansen, het Sayed Mansour (f. 10.3.1944 i Port Said, om bord på norsk skip 1966, kunne ikke reise hjem da kanalbyene ble krigssone i juni 1967, i land i Rossvik høsten 1969, kokk til 30.6.1983, d. 2011). Datteren Mona Mansour, f. 1976.
   Kafeen: 1958–1983, eier Ågot Brekke. Menykortet er fra 2.9.1971.
   Nåtid, torsdager 2026: 15.1 boka · 22.1 løk · 29.1 saus · 5.2 linser · 12.2 og 26.2 og 5.3 testrunder · 12.3 næring · 19.3 avisen · 26.3 · 9.4 vareboka · 16.4 makaroni · 23.4 tallene · 30.4 kandidatene · 7.5 navnet · 21.5 bursdagen.
   Torsdagsklubben: Rigmor Tangen (f. 21.5.1936), Odd Arne Lund (sveiser, f. 1946), Arnfinn Vik (kranfører, f. 1943, sverger på reker), Unni Moen (kontoret, f. 1949), Bjarne Ness (sjømann, f. 1940). Elever: Ine, Milan og Thuy. Lærer: Kristin Lindvik.
   Tegnesakene deles gjennom BOKER["mathelse-9"].v. Kapittel 1 står her, resten i mathelse-9b.js … */
{
const S = "var(--ink)", ROD = "#b8323a", BLA = "#2f6aa8", GRONN = "#3f8a57", GUL = "#e9b43c", ORANSJE = "#dd7a2b", BRUN = "#8a5a33", GRA = "#8b929c", PAPIR = "#f7efdc", BLEKK = "#2b3a5c", LYS = "#f3ead6";
const P = (d, f = "none", w = 2.2, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.2, s = S) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.2, s = S) => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const R = (x, y, b, h, f = "#fff", r = 3, w = 2.2, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${inni}</g>`;
const SERIF = "Kildeserif,Georgia,serif";
const TX = (x, y, t, { s = 18, f = S, a = "middle", v = 600, k = "", serif = false } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.25)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${serif ? ` font-family="${SERIF}"` : ""} ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.2, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 2.8) => { const v = Math.atan2(y2 - y1, x2 - x1), l = 6 + w * 2.6, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
const inn = (svg, x, y, b, h) => String(svg).replace(/^<svg [^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}">`);
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const terning = fro => { let k = fro; return () => (k = (k * 16807) % 2147483647) / 2147483647; };
/* De sju tegnene. Omrissene er tegnet etter tallene i DejaVu Sans (fri skrift). 54 brede, 64 høye, grunnlinja i 0 */
const TEGN9 = {
  0: "M21 -34H32V-22H21Z", 1: "M34 0H25Q25 -21 24 -31Q21 -46 14 -63H23Q29 -49 33 -31Q34 -24 34 0Z",
  2: "M21 -42Q22 -37 23 -31Q25 -24 25 0H16Q16 -21 14 -31Q12 -46 4 -63H14L17 -56Q21 -48 30 -48Q36 -48 39 -55Q40 -60 40 -63H49Q49 -58 47 -52Q42 -39 30 -39Q25 -39 21 -42Z",
  3: "M21 -40Q22 -36 23 -31Q24 -22 24 0H16Q16 -21 14 -31Q11 -46 4 -63H13Q16 -58 18 -52Q19 -49 21 -49Q24 -50 25 -53Q25 -55 25 -63H34Q34 -53 34 -51Q36 -50 38 -50Q41 -49 41 -52Q42 -54 42 -63H51Q51 -49 49 -46Q46 -40 38 -40Q31 -40 30 -43Q27 -41 25 -40Z",
  4: "M39 -64V-56Q33 -55 28 -52Q22 -49 22 -46Q22 -44 26 -42Q30 -39 34 -39V-31Q29 -31 23 -27Q17 -24 17 -19Q17 -15 20 -12Q23 -8 26 -8Q31 -8 35 -9Q41 -11 46 -13V-3Q42 -2 36 0Q31 1 26 1Q19 1 13 -5Q9 -11 9 -19Q9 -25 14 -31Q17 -35 21 -36Q18 -38 16 -40Q13 -43 13 -46Q13 -53 24 -60Q29 -63 39 -64Z",
  5: "M19 -45Q16 -35 15 -27Q15 -17 19 -12Q21 -8 27 -8Q33 -8 35 -12Q39 -17 38 -27Q38 -35 34 -45Q30 -55 27 -55Q24 -55 19 -45ZM27 -64Q36 -64 43 -47Q47 -36 47 -27Q47 -12 43 -6Q38 1 27 1Q16 1 11 -6Q7 -12 7 -27Q7 -36 11 -47Q18 -64 27 -64Z",
  6: "M41 -63Q41 -49 43 -32Q45 -18 49 0H40Q36 -16 34 -32Q33 -47 33 -54Q28 -52 21 -52Q12 -52 4 -55V-63Q13 -61 21 -61Q31 -61 41 -63Z",
  7: "M22 0Q22 -12 17 -27Q9 -52 3 -63H12Q20 -48 24 -33L27 -24L29 -33Q34 -48 41 -63H51Q43 -49 37 -27Q33 -12 31 0Z",
  8: "M22 -63H31Q33 -51 37 -36Q43 -15 51 0H41Q34 -15 29 -31L27 -39L24 -31Q20 -15 12 0H3Q9 -11 17 -36Q22 -51 22 -63Z",
  9: "M34 -29Q24 -29 21 -30Q13 -33 10 -35Q5 -40 5 -46Q5 -53 10 -58Q16 -64 23 -64Q30 -64 35 -60Q41 -54 42 -46Q42 -39 43 -32Q45 -17 49 0H40Q35 -20 34 -29ZM33 -38V-42Q33 -48 31 -50Q28 -55 23 -55Q19 -55 16 -52Q14 -50 14 -46Q14 -44 17 -41Q18 -40 22 -39Q25 -38 33 -38Z"
};
const tegn = (n, x, y, s = 1, f = BLEKK) => `<path transform="translate(${rd(x)} ${rd(y)}) scale(${s})" d="${TEGN9[n]}" fill="${f}" fill-rule="evenodd"/>`;
const tegnrad = (tall, x, y, s, f) => String(tall).split("").map((c, i) => tegn(+c, x + i * 54 * s, y, s, f)).join("");
/* Side 41 i notatboka */
const LINJER = [
  ["Den sprø.", "Lag den først. Tynne ringer, litt mel,\nvarm olje. Ta den opp før den er brun nok.\nGjør for mye, for noen stjeler.", 4],
  ["Den brune.", "Skyll. Se etter steiner.\nKok nesten mør, hell av.", 7], ["Den hvite.", "Oppi den brune. Lokk. Ikke rør.", 7],
  ["Den krokete.", "For seg. Mye vann.\nTa vare på litt av vannet.", 8], ["Den runde.", "I vann kvelden før.", 5],
  ["Den røde.", "La den stå til den er halvparten.\nSukker hvis den er sur. Salt til slutt.", 6], ["Den sure.", "Rå. Skal svi litt. Hver tar selv.", 3]];
const side41 = () => {
  let y = 104, u = R(0, 0, 640, 520, PAPIR, 6, 2, "#b9a57a") + strek("M88 0V520", "#d9a7a0", 1.6) + seri(16, i => strek(`M0 ${78 + i * 28}H640`, "#d9cba6", 1)) + TX(108, 52, "Torsdag", { s: 34, a: "start", v: 400, f: BLEKK, serif: true, k: 'font-style="italic"' }) + TX(612, 38, "41", { s: 18, a: "end", v: 400, f: "#8d7a50", serif: true });
  for (const [a, b, n] of LINJER) { const l = b.split("\n"); u += TX(108, y, a, { s: 21, a: "start", v: 600, f: BLEKK, serif: true, k: 'font-style="italic"' }) + l.map((t, i) => TX(236, y + i * 28, t, { s: 20, a: "start", v: 400, f: BLEKK, serif: true, k: 'font-style="italic"' })).join("") + tegn(n, 28, y + 4, .62); y += l.length * 28 + 14; }
  return fig(640, 520, u, "En side i en gammel notatbok med overskriften Torsdag. Sju punkter: den sprø, den brune, den hvite, den krokete, den runde, den røde og den sure. Foran hvert punkt står et håndskrevet tegn. Noen av tegnene ligner på en V, en V opp ned, en ring og et sjutall", 640);
};
/* Menykortet fra 1971 */
const RETTER71 = [["Kjøttkaker, ertestuing", "8,50"], ["Fiskekaker, råkost", "7,00"], ["Lapskaus", "7,50"], ["Sei med løk (tirsdag)", "7,50"], ["Raspeballer (onsdag)", "8,00"], ["Fårikål (i sesongen)", "9,50"], ["Fiskesuppe", "5,50"], ["Ertesuppe, flesk", "5,50"], ["Pølse og potetmos", "6,00"], ["Karbonadesmørbrød", "6,50"], ["Omelett", "6,00"], ["Reker, loff (fredag)", "9,00"], ["Risengrynsgrøt (lørdag)", "4,50"]];
const menykort = () => {
  let u = R(0, 0, 470, 560, "#fbf6e9", 4, 2.2, "#8c6a44") + R(12, 12, 446, 536, "none", 2, 1.4, "#8c6a44") + TX(235, 58, "KAFÉ DAMPEN", { s: 32, v: 700, f: "#6b2a24" }) + TX(235, 84, "Rossvik, 2. september 1971", { s: 17, v: 400, serif: true, f: "#5b4a34" });
  RETTER71.forEach(([n, p], i) => { const y = 122 + i * 28; u += TX(40, y, `${i + 1}.`, { s: 18, a: "start", v: 600, serif: true, f: "#3d3226" }) + TX(74, y, n, { s: 18, a: "start", v: 400, serif: true, f: "#3d3226" }) + TX(430, y, p, { s: 18, a: "end", v: 400, serif: true, f: "#3d3226" }); });
  const y = 122 + 13 * 28; u += TX(40, y, "14.", { s: 18, a: "start", v: 600, serif: true, f: "#3d3226" }) + strek(`M76 ${y - 5}H232`, "#3d3226", 2.6) + TX(246, y, "(torsdag)", { s: 18, a: "start", v: 400, serif: true, f: "#3d3226" }) + TX(430, y, "4,50", { s: 18, a: "end", v: 400, serif: true, f: "#3d3226" }) + TX(235, y + 42, "Kaffe med påfyll kr 1,00", { s: 16, v: 400, serif: true, f: "#5b4a34" });
  return fig(470, 560, u, "Et gammelt menykort fra Kafé Dampen med fjorten nummererte retter og priser. De tretten første har navn, som kjøttkaker og lapskaus. Nummer fjorten har bare en strek der navnet skulle stått, torsdag i parentes og prisen 4,50", 440);
};
/* Forsiden: et serveringsfat og linja uten navn */
const forside9 = () => {
  const damp = x => strek(`M${x} 176C${x - 26} 146 ${x + 24} 124 ${x} 92C${x - 20} 66 ${x + 14} 52 ${x + 2} 30`, "#c9b79a", 5, 'opacity=".75"');
  return fig(520, 430, damp(196) + damp(262) + damp(328) + E(262, 330, 250, 34, "#e9dcc3", 0) + P("M86 208C96 300 150 338 262 338C374 338 428 300 438 208Z", "#fdfbf6", 3.4) + E(262, 208, 176, 42, "#f1e6d2", 3.4) + E(262, 212, 150, 32, "#6e4a30", 0) + E(262, 208, 146, 28, "#59391f", 0) + P("M104 246C116 300 160 322 262 322C364 322 408 300 420 246C396 288 344 302 262 302C180 302 128 288 104 246Z", ROD, 0) + P("M196 340H328L320 356H204Z", "#fdfbf6", 3.4) + TX(66, 408, "14.", { s: 38, v: 700, serif: true, a: "start" }) + strek("M132 398H344", S, 4) + TX(462, 408, "4,50", { s: 34, v: 400, serif: true, a: "end" }), "En dampende bolle, og under den en linje fra et menykort: nummer 14, en strek der navnet skulle stått, og prisen 4,50", 520);
};
/* Tavla: det klassen vet etter hvert kapittel. l = [ingrediens i boka, det de tror, belegg] */
const tavla = (l, t) => ({ tab: [["I boka", "Tavla sier", "Belegg"], ...l], t });
/* Temperaturlinje: hva som skjer i maten når den blir varmere */
const templinje = () => {
  const X = t => 30 + t * 3.0, l = [[62, "Eggehvite\nstivner", "litt over 60°", 0, "#e9b43c"], [80, "Stivelse sveller\nog tykner", "65–95°", 1, "#dd7a2b"], [100, "Vann koker", "100°", 0, BLA], [140, "Bruning\nbegynner", "ca. 140°", 1, "#8a5a33"], [160, "Sukker\nkaramelliserer", "ca. 160°", 0, "#b8323a"]];
  let u = `<defs><linearGradient id="tl9"><stop offset="0" stop-color="#bcd8ee"/><stop offset=".45" stop-color="#f4dca2"/><stop offset=".7" stop-color="#e39a52"/><stop offset="1" stop-color="#7a2f1c"/></linearGradient></defs>` + R(30, 128, 600, 26, "url(#tl9)", 13, 2);
  for (let t = 0; t <= 200; t += 20) u += strek(`M${X(t)} 154v8`, S, 1.6) + TX(X(t), 180, `${t}°`, { s: 16, v: 500 });
  for (const [t, n, g, ned, f] of l) u += ned ? strek(`M${X(t)} 128V204`, f, 2.6) + TX(X(t), 224, n, { s: 18 }) + TX(X(t), 270, g, { s: 16, v: 500 }) : strek(`M${X(t)} 154V74`, f, 2.6) + TX(X(t), n.includes("\n") ? 24 : 46, n, { s: 18 }) + TX(X(t), 68, g, { s: 16, v: 500, k: 'style="paint-order:stroke" stroke="#fff" stroke-width="5"' }) + TX(X(t), 68, g, { s: 16, v: 500 });
  return fig(650, 278, u, "En temperaturlinje fra 0 til 200 grader. Eggehvite stivner litt over 60 grader, stivelse sveller og tykner mellom 65 og 95, vann koker ved 100, bruning begynner ved omtrent 140 og sukker karamelliserer fra omtrent 160", 640);
};
/* Fire ruter med egne tegninger: [[tegning (100 x 90), tekst], …] */
const ruter = (l, alt, b = 156) => fig(l.length * b, 176, l.map(([t, n], i) => G(i * b, 0, 1, R(3, 0, b - 10, 118, "#fbf8f1", 6, 1.8, "#c9bda4") + G((b - 104) / 2, 14, 1, t) + TX((b - 4) / 2, 140, n, { s: 16.5 }))).join(""), alt, l.length * b);
const BOB = (x, y, r = 5) => C(x, y, r, "#dff0fa", 1.6, "#7fb0d2");
const V = { S, ROD, BLA, GRONN, GUL, ORANSJE, BRUN, GRA, PAPIR, BLEKK, LYS, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, tegn, tegnrad, TEGN9, side41, menykort, tavla, ruter, BOB, RETTER71 };
