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
  let y = 104, u = R(0, 0, 640, 556, PAPIR, 6, 2, "#b9a57a") + strek("M88 0V556", "#d9a7a0", 1.6) + seri(17, i => strek(`M0 ${78 + i * 28}H640`, "#d9cba6", 1)) + TX(108, 52, "Torsdag", { s: 34, a: "start", v: 400, f: BLEKK, serif: true, k: 'font-style="italic"' }) + TX(612, 38, "41", { s: 18, a: "end", v: 400, f: "#8d7a50", serif: true });
  for (const [a, b, n] of LINJER) { const l = b.split("\n"); u += TX(108, y, a, { s: 21, a: "start", v: 600, f: BLEKK, serif: true, k: 'font-style="italic"' }) + l.map((t, i) => TX(236, y + i * 28, t, { s: 20, a: "start", v: 400, f: BLEKK, serif: true, k: 'font-style="italic"' })).join("") + tegn(n, 30, y + 5, .52); y += l.length * 28 + 20; }
  return fig(640, 556, u, "En side i en gammel notatbok med overskriften Torsdag. Sju punkter: den sprø, den brune, den hvite, den krokete, den runde, den røde og den sure. Foran hvert punkt står et håndskrevet tegn. Noen av tegnene ligner på en V, en V opp ned, en ring og et sjutall", 640);
};
/* Menykortet fra 1971 */
const RETTER71 = [["Kjøttkaker, ertestuing", "8,50"], ["Fiskekaker, råkost", "7,00"], ["Lapskaus", "7,50"], ["Sei med løk (tirsdag)", "7,50"], ["Raspeballer (onsdag)", "8,00"], ["Fårikål (i sesongen)", "9,50"], ["Fiskesuppe", "5,50"], ["Ertesuppe, flesk", "5,50"], ["Pølse og potetmos", "6,00"], ["Karbonadesmørbrød", "6,50"], ["Omelett", "6,00"], ["Reker, loff (fredag)", "9,00"], ["Risengrynsgrøt (lørdag)", "4,50"]];
const menykort = () => {
  let u = R(0, 0, 470, 560, "#fbf6e9", 4, 2.2, "#8c6a44") + R(12, 12, 446, 536, "none", 2, 1.4, "#8c6a44") + TX(235, 58, "KAFÉ DAMPEN", { s: 32, v: 700, f: "#6b2a24" }) + TX(235, 84, "Rossvik, 2. september 1971", { s: 17, v: 400, serif: true, f: "#5b4a34" });
  RETTER71.forEach(([n, p], i) => { const y = 122 + i * 28; u += TX(40, y, `${i + 1}.`, { s: 18, a: "start", v: 600, serif: true, f: "#3d3226" }) + TX(74, y, n, { s: 18, a: "start", v: 400, serif: true, f: "#3d3226" }) + TX(430, y, p, { s: 18, a: "end", v: 400, serif: true, f: "#3d3226" }); });
  const y = 122 + 13 * 28; u += TX(40, y, "14.", { s: 18, a: "start", v: 600, serif: true, f: "#3d3226" }) + strek(`M76 ${y - 5}H232`, "#3d3226", 2.6) + TX(246, y, "(torsdag)", { s: 18, a: "start", v: 400, serif: true, f: "#3d3226" }) + TX(430, y, "4,50", { s: 18, a: "end", v: 400, serif: true, f: "#3d3226" }) + TX(235, y + 42, "Kaffe med påfyll kr 1,00", { s: 16, v: 400, serif: true, f: "#5b4a34" });
  return fig(470, 560, u, "Et gammelt menykort fra Kafé Dampen med fjorten nummererte retter og priser. De tretten første har navn, som kjøttkaker og lapskaus. Nummer fjorten har bare en strek der navnet skulle stått, torsdag i parentes og prisen 4,50", 405);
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
/* Navnet i permen: «S. Mans» og en krusedull. Med svar = true står det også slik det skal leses */
const navnetrekk = svar => fig(svar ? 624 : 400, 130, R(4, 4, svar ? 616 : 392, 120, "#f4ecd6", 4, 2, "#b9a77f") + TX(40, 82, "S. Mans", { s: 46, a: "start", v: 500, serif: true, k: 'font-style="italic"', f: "#2b3a6b" }) + strek("M188 80c6 -1 9 -10 14 -10c4 1 1 9 6 9c5 0 7 -8 11 -7c3 1 2 6 6 6c5 0 7 -5 11 -5c4 0 4 4 9 4c5 0 8 -3 13 -3c24 1 48 -13 90 -9", "#2b3a6b", 3) + (svar ? pil(362, 74, 396, 74, GRA, 2.6) + TX(408, 82, "Mansour", { s: 42, a: "start", v: 600, serif: true, k: 'font-style="italic"', f: "#2b3a6b" }) : ""), svar ? "Navnetrekket i permen, S. Mans og en krusedull, og ved siden av det samme navnet skrevet tydelig: Mansour" : "Et navnetrekk skrevet med blå penn: S. Mans, og så en krusedull", svar ? 600 : 260);
const V = { navnetrekk, S, ROD, BLA, GRONN, GUL, ORANSJE, BRUN, GRA, PAPIR, BLEKK, LYS, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, tegn, tegnrad, TEGN9, side41, menykort, tavla, ruter, BOB, RETTER71 };

bok("mathelse-9", {
  navn: "Mat og helse 9", under: "Retten uten navn", fag: ["mathelse"], trinn: 9, sett: ["mathelse-10"], tegn: ["kjokken", "mat", "matvei"], v: V, forside: forside9,
  om: "På menyen til Kafé Dampen sto det fjorten retter. Tretten av dem hadde navn. Nummer fjorten ble bare servert på torsdager, og der navnet skulle ha stått, var det en strek.\n\nFolk bestilte den likevel. «En strek, takk.»\n\nKafeen stengte i 1983. Nå har en niendeklasse fått kokkens notatbok, der oppskriften står uten navn og uten mål. En gammel stamgjest fyller 90 år i mai og vil ha en siste porsjon.\n\nFor å lage retten må klassen kunne det som står i denne boka: kjemien i kasserollen, hvordan en oppskrift testes, hva maten gjør med kroppen, hvem som tjener penger på den, og hvordan retter og råvarer har reist rundt i verden.\n\nBoka er både lærebok og kokebok, med over tjue oppskrifter, oppgaver på fem nivåer og fasit.",
  bruk: "Boka har sju kapitler. Hver del begynner med forklaringer, figurer og eksempler, og slutter med oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. Hvert av de seks første kapitlene ender med «Test deg selv», der oppgavene er blandet. Kapittel 7 er et oppslag med mål, koketider, temperaturer og bytter. Skriv svarene i din egen bok. Fasiten står bakerst, sammen med en ordliste.\n\nOppskriftene er til å lage. Les hele oppskriften før du begynner, og finn fram alt du trenger. Rutene foran ingrediensene er til å krysse av i. De fleste oppskriftene er til fire. Har noen du lager mat til, allergi, leser du ingredienslista på hver eneste pakke, også på buljong og krydderblandinger. Er du ny på kjøkkenet, tar du steking i mye olje sammen med noen som har gjort det før.\n\nGjennom hele boka følger du klasse 9B, som prøver å finne ut av en rett uten navn. Byen Rossvik, verftet, Kafé Dampen, notatboka, vareboka og alle menneskene der er funnet på. Resten er ekte: kjemien, næringstallene, historien, handelen og matretten. Reklamene, merkene og prisene i boka er tenkte. Tall som endrer seg, har årstall.\n\nVil du løse saken selv, kan du det. Alt du trenger, står i boka før klassen kommer på det.",
  ord: {
    "algoritme": "regler et program følger, for eksempel for å velge hva du får se i en app",
    "aminosyrer": "byggesteinene i protein; ni av dem må vi få gjennom maten",
    "barnearbeid": "arbeid som er farlig for barn eller går ut over skolen",
    "basismat": "maten som metter mest i et kjøkken, som ris, potet, mais eller brød",
    "bekreftelsesfelle": "at vi legger merke til det som støtter teorien vår, og overser resten",
    "belgvekster": "linser, bønner, erter og kikerter; frø som vokser i en belg",
    "beriket": "tilsatt vitaminer eller mineraler, for eksempel melk med vitamin D",
    "bindevev": "det som holder muskelfibrene sammen i kjøtt og fisk",
    "CO₂-ekvivalenter": "mål som regner alle klimagasser om til den mengden CO₂ som gir like mye oppvarming",
    "cøliaki": "sykdom der gluten skader tarmen, så maten må være helt uten gluten",
    "denaturere": "når protein folder seg ut og stivner av varme, syre eller pisking",
    "dilemma": "valg der du ikke kan få alt det gode på en gang",
    "drøvtyggere": "dyr som ku, sau og geit, som tygger maten to ganger og slipper ut metan",
    "dyrevelferd": "hvordan et dyr har det, både i kroppen og i hverdagen",
    "egenverdi": "å være verdt noe i seg selv, ikke bare fordi andre har nytte av det",
    "emulgator": "stoff som holder fett og vann sammen, som lecitin i eggeplomme",
    "emulsjon": "blanding av små dråper fett i vann, eller vann i fett, som majones",
    "enhetspris": "prisen per kilo, liter eller stykk",
    "essensielle": "stoffer kroppen trenger, men ikke kan lage selv",
    "etterspørsel": "hvor mye kundene vil kjøpe av en vare",
    "ettervarme": "varmen som fortsetter å steke maten etter at den er tatt av plata",
    "fiber": "den delen av plantene som vi ikke fordøyer, og som er bra for tarmen",
    "forbrukermakt": "makten kunder har når de kjøper, lar være, spør eller klager",
    "grønnvasking": "å virke mer miljøvennlig enn man er",
    "halal": "tillatt etter reglene i islam",
    "harissa": "sterk krydderpasta av chili, vanlig i Tunisia",
    "høring": "runde der alle kan si sin mening om et forslag før det blir bestemt",
    "iftar": "måltidet etter solnedgang i ramadan",
    "innkoking": "å la vann dampe bort, så saus og smak blir kraftigere",
    "jevning": "mel eller annen stivelse som gjør en saus tykk",
    "karamellisering": "når sukker blir brunt og får ny smak ved omtrent 160 grader",
    "kosher": "tillatt etter reglene i jødedommen",
    "kveis": "parasitt i villfisk; dør når fisken fryses eller varmes nok",
    "lektin": "giftig stoff i rå bønner; ødelegges av kraftig koking",
    "leveinntekt": "inntekt som er nok til mat, hus, skole og helse",
    "leverandørkjede": "alle leddene fra råvaren til den ferdige varen i butikken",
    "løsdrift": "fjøs der dyra går fritt i stedet for å stå bundet",
    "maillardreaksjonen": "når protein og sukker gjør maten brun og gir ny smak, over ca. 140 grader",
    "matsikkerhet": "at alle, hele tiden, har tilgang til nok, trygg og næringsrik mat",
    "mattrygghet": "at maten ikke gjør deg syk",
    "meze": "mange småretter som deles rundt bordet",
    "migrasjon": "at mennesker flytter for å bo et annet sted",
    "mineraler": "stoffer fra jord og vann som kroppen trenger litt av, som jern og kalsium",
    "minstepris": "laveste pris bonden får, også når verdensprisen faller",
    "nixtamalisering": "å koke mais med kalk, så den holder sammen og gir mer vitamin B₃",
    "nødhjelp": "mat, vann og hjelp som redder liv med en gang",
    "placebo": "virkning som kommer av at vi tror noe hjelper",
    "premie": "ekstra penger i rettferdig handel, som bøndene selv bestemmer over",
    "ramadan": "måneden da mange muslimer faster mens det er lyst",
    "risiko": "hvor sannsynlig det er at noe skjer",
    "selvforsyning": "hvor mye av maten et land lager selv",
    "sesong": "tiden på året da en råvare er moden og best",
    "skjørbuk": "sykdom av for lite vitamin C",
    "stivelse": "karbohydrat i mel, ris og potet, som sveller og tykner i varmt vann",
    "supermat": "ord i reklame uten fast betydning",
    "syre": "det som smaker surt, som sitron og eddik",
    "tahini": "pasta av malte sesamfrø",
    "tex-mex": "blanding av meksikansk mat og mat fra Texas",
    "trekanttest": "smakstest der to av tre prøver er like, og du skal finne den tredje",
    "umami": "den fyldige smaken i blant annet kjøtt, moden ost, sopp og soyasaus",
    "vannavtrykk": "alt vannet som går med til å lage en vare",
    "variabel": "noe som kan endres i et forsøk; endre bare én om gangen"
  }
}, () => [

/* ==================== 1 KJØKKENKJEMI ==================== */
{ navn: "Kjøkkenkjemi",
  laer: ["forklare hvorfor mat brunes, stivner, tykner og skiller seg, og bruke det til å redde maten", "lage hvite, brune og innkokte sauser, og rette feil i dem", "velge, oppbevare og steke fisk så den blir saftig", "koke linser, bønner og kikerter trygt, og gjøre dem gode", "lese en oppskrift som mangler ord, og finne ut hva den må handle om"],
  inn: [
    `Torsdag 15. januar 2026 legger Kristin Lindvik en blå notatbok på kjøkkenbenken til 9B. Hjørnene er slitt runde, og den lukter svakt av krydder og gammelt skap.

Boka ble funnet før jul, bak en løs plate på kjøkkenet i den gamle Kafé Dampen. Kafeen lå ved porten til Rossvik Verft og holdt åpent fra 1958 til 1983. De siste fjorten årene het kokken Severin Mansen, ifølge lønnslista til verftet. Det er alt noen vet om ham. Han lagde maten, og han sa ikke stort. På innsiden av permen har han skrevet navnet sitt selv.`,
    { f: navnetrekk() },
    `I taket på kafeen hang menyen. Den så slik ut:`,
    { f: menykort(), t: "Menyen på Kafé Dampen fra 1971. Nummer 14 ble bare servert på torsdager." },
    `Tretten retter har navn. Den siste har en strek. Folk som ville ha den, sa «en strek, takk», og så fikk de en dyp bolle med noe varmt.

Rigmor Tangen spiste en strek hver torsdag i tolv år. Torsdag 21. mai fyller hun 90, og hun har ett ønske til dagen. Hun vil ha den en gang til.

«Hva var det i den?» spør Ine.

«Det skulle dere spurt om for førti år siden», sier Rigmor.

Hun er ikke den eneste som husker retten. Fem gamle stamgjester møtes fortsatt til kaffe hver torsdag, og de kaller seg Torsdagsklubben. Klassen spør alle fem, hver for seg.`,
    { tab: [["Hvem", "Det de husker"], ["Rigmor, 89", "Sprø løk på toppen. Og noe som sved."], ["Odd Arne, 79", "Kjøttdeig. Brun og god."], ["Arnfinn, 82", "Reker! Små, krokete reker."], ["Unni, 76", "Rød saus. Og byggryn, tror jeg."], ["Bjarne, 85", "Det luktet som i Bombay. Jeg var til sjøs."]], t: "Fem vitner, én rett. Retten ble sist servert i 1983." },
    `Ingen av dem lyver. Men hukommelsen er ikke et opptak. Hver gang vi henter fram et minne, bygger vi det opp på nytt, og hull blir fylt med det som virker rimelig. Klassen trenger noe som ikke har endret seg siden 1983. Det ligger på benken. De fleste sidene i notatboka er vanlige oppskrifter: 3 kg fiskefarse, 40 poteter, 2 ss salt. Men på side 41 står dette:`,
    { f: side41(), t: "Side 41. Ingen navn på råvarene, ingen mål, og ett merkelig tegn foran hver linje." },
    `«Han har glemt halve oppskriften», sier Milan. «Det står ikke hvor mye av noe som helst.»

Thuy ser på tegnene. «Eller så er det vi som har glemt å spørre hva de betyr.»

Kristin skriver fire spørsmål på tavla: **Hva er det? Hvor mye av hver? Hvem var kokken? Og hva heter den?** Ingen får svare med noe de bare tror. Alt skal ha et *belegg*, noe man kan peke på.

De begynner med det første spørsmålet. Kokken har ikke skrevet hva råvarene heter. Men han har skrevet hva man skal *gjøre* med dem, og mat oppfører seg ikke tilfeldig. Kan du kjemien, røper framgangsmåten hva som ligger i gryta.`
  ],
  del: [
  { navn: "Kjemien i kasserollen", ferd: ["mh9-matkjemi"], antall: [2, 1, 1, 1, 1], inn: [
    `*Den sprø. Lag den først. Tynne ringer, litt mel, varm olje. Ta den opp før den er brun nok. Gjør for mye, for noen stjeler.*

Ringer kan være mye, men de fleste i klassen gjetter løk med en gang. Det interessante er resten. Hvorfor mel? Hvorfor må oljen være varm? Og hvorfor i all verden skal den tas opp *før* den er brun nok?

Å lage mat er å styre kjemi. Fire ting går igjen i nesten alle oppskrifter: Maten **brunes**, **protein** stivner, **stivelse** tykner, og **fett og vann** blandes. Hver av dem skjer ved en bestemt temperatur eller på en bestemt måte.`,
    { f: templinje(), t: "Temperaturen bestemmer hva som skjer. Så lenge det er vann på overflaten, slipper ikke maten over 100 grader." },
    `### Bruning

Når overflaten på maten blir over ca. 140 °C, reagerer protein og sukker med hverandre. Reaksjonen heter **maillardreaksjonen**, etter den franske kjemikeren Louis Camille Maillard. Den lager brun farge og hundrevis av nye smaksstoffer som ikke fantes i råvaren. Lukten av nystekt brød, brent kaffe og stekt løk kommer derfra.`,
    { f: F.bilde("bruning", { navn: true }), t: "Lyst, gyllent, brunt og brent. Smaken blir kraftigere hele veien, helt til den blir bitter." },
    `Hvorfor blir kokt mat aldri brun? Fordi vann ikke blir varmere enn ca. 100 °C. Skrur du plata høyere, koker vannet villere, men det blir ikke varmere. All den ekstra varmen går med til å gjøre vann om til damp.`,
    { sim: "kokepunkt", o: { plate: 9, min: 12 }, tid: 1, t: "Full plate, og vannet er fortsatt 100 grader." },
    `Det samme gjelder våt mat i en varm panne. Så lenge overflaten er fuktig, sitter den fast på 100 grader. Først når vannet er dampet bort, kan temperaturen stige videre mot 140. Derfor tørker vi biff, fisk og tofu med papir før steking. Og derfor steker vi litt om gangen: Er panna full, slipper maten ut mer vann enn panna klarer å dampe bort.`,
    { eks: "Milan har 3 store løker i ringer og én panne. Han heller alt i på en gang. Etter ti minutter er løken myk, blek og våt. Hva gikk galt, og hva gjør han neste gang?", navn: "Runde 1: den bleke løken", los: ["Løk er nesten 90 prosent vann. Tre løker slipper ut mye damp på en gang.", "Vannet blir liggende i panna. Da holder løken seg på 100 grader, og den koker i sitt eget vann.", "Neste gang steker han en tredel om gangen, i en vid panne, og venter til oljen er varm før løken går i.", "Melet hjelper også: Det suger opp fukt fra overflaten og blir til en tynn skorpe."] },
    `**Karamellisering** ligner, men er noe annet. Der er det bare sukker som brytes ned, fra ca. 160 °C. Løk har både sukker og protein, så når den blir brun i panna, er det mest maillardreaksjonen du ser. Karamellen på toppen av en karamellpudding er derimot bare sukker.`,
    { tab: [["", "Maillard", "Karamellisering"], ["Trenger", "protein og sukker", "bare sukker"], ["Starter", "ca. 140 °C", "ca. 160 °C"], ["Eksempel", "brødskorpe, stekt løk, biff", "karamell"]] },
    `### Før den er brun nok

Ine følger oppskriften bokstavelig og tar opp løken når den er lys gyllen. Hun legger den på papir. To minutter senere er den nøttebrun, uten at noen har rørt den.

Varmen stopper ikke når maten forlater panna. Løken er full av varm olje, og bruningen fortsetter til den er kjølt ned. Det heter **ettervarme**, og det gjelder alt: Eggerøre stivner videre på tallerkenen, og en stek blir noen grader varmere mens den hviler. Kokken på Dampen visste det. Milan, som ventet til løken var perfekt i panna, fikk den svart.`,
    { f: F.oppskrift({ tittel: "Sprø løk", porsjoner: 4, tid: "30 min", bilde: F.mat("lok", { alt: "En løk" }), ting: [[3, "", "løk"], [2, "ss", "hvetemel eller maismel"], [.5, "ts", "salt"], [1, "dl", "rapsolje"]], utstyr: ["vid stekepanne", "hullsleiv eller tang", "tallerken med kjøkkenpapir", "lokk som passer til panna"], steg: ["Skrell løkene. Skjær dem i ringer på 2–3 mm, så like tykke du klarer.", "Bland mel og salt i en bolle. Vend løken i det, og rist av det som ikke sitter fast.", "Varm oljen i panna på middels høy varme. Legg i én løkring. Freser den med en gang, er oljen klar.", "Stek en tredel av løken om gangen i 5–7 minutter. Rør ofte.", "Ta løken opp når den er lys gyllen. Den blir mørkere på papiret.", "Spre den utover, så dampen slipper ut. Den blir sprø når den er kald."], tips: "Gå aldri fra en panne med varm olje, og ha lokket ved siden av. Tar den fyr: Skru av plata og legg på lokket. **Aldri vann på brennende fett.**" }), t: "Den sprø. Lag for mye, for noen stjeler." },
    `**Slik vet du at den er ferdig:** Den er gyllen, bobler lite, og ringene rasler mot hverandre på papiret. Bobler det mye, er det fortsatt vann igjen. Ble den myk etter en time, lå den for tett mens den var varm. Løken kan også stekes i ovnen, men da må den vendes ofte.

### Protein stivner

Protein er lange, sammenkrøllede tråder. Varme, syre og pisking får dem til å rette seg ut og hekte seg i hverandre. Det heter å **denaturere**. Eggehviten går fra klar til hvit litt over 60 °C, og plommen stivner fra ca. 65 °C. Prosessen går bare én vei: Et kokt egg blir aldri rått igjen. Blir varmen for sterk, strammer trådene seg til og klemmer ut vannet. Da får du gummiaktig egg, tørr fisk og seig kylling.`,
    { f: F.bilde("eggkoking", { navn: true }), t: "Samme egg, ulik tid. Plommen stivner sist fordi den ligger innerst og trenger høyere temperatur." },
    `### Stivelse tykner

**Stivelse** er små korn i mel, ris, pasta, potet og belgvekster. I varm væske suger de til seg vann, sveller og gjør væsken tykk. Det begynner rundt 65 °C, og blir skikkelig tykt når det nesten koker. Havner melet rett i det varme, tykner utsiden av klumpen før vannet kommer inn til midten. Det er slik melklumper blir til. Løsningen er å skille melkornene fra hverandre *før* de blir varme, i kald væske eller i smeltet fett.`,
    { f: F.bilde("jevning", { navn: true }), t: "Fra kaldt til tykt. Kornene sveller til de ligger tett i tett." },
    `### Fett og vann blandes

Olje og vann skiller lag. Rister du hardt, deler oljen seg i bitte små dråper, og blandingen blir en **emulsjon**. Den holder ikke lenge alene. En **emulgator** er et stoff med én ende som liker vann og én som liker fett. Den legger seg rundt dråpene og hindrer dem i å slå seg sammen. Eggeplomme har emulgatoren **lecitin**, og sennep hjelper også.`,
    { f: F.bilde("emulsjon", { navn: true }), t: "Uten emulgator flyter oljen opp igjen. Med emulgator blir dråpene værende hver for seg." },
    { f: F.oppskrift({ tittel: "Sennepsdressing", porsjoner: 4, tid: "5 min", ting: [[1, "ss", "sitronsaft eller eddik"], [1, "ts", "sennep"], [1, "krm", "salt"], [3, "ss", "rapsolje eller olivenolje"]], utstyr: ["syltetøyglass med lokk"], steg: ["Ha sitronsaft, sennep og salt i glasset. Rist til saltet er løst opp.", "Hell i oljen, skru på lokket og rist hardt i et halvt minutt.", "Dypp et salatblad i dressingen og smak. Er den for sur, tar du litt mer olje."], tips: "Salt løser seg i vann, men ikke i olje. Derfor går saltet i først." }) },
    `**Majones** er den samme ideen dratt lenger: nesten bare olje, holdt sammen av én eggeplomme. Oljen må i dråpevis i begynnelsen. Kommer det for mye på en gang, rekker ikke dråpene å skille seg fra hverandre, og majonesen **skiller seg** og blir tynn og grynete. Da er den ikke ødelagt. Ta en ny plomme i en ren bolle, og rør den mislykkede majonesen inn, litt etter litt. Plommen skal være rå, så bruk pakkede norske egg.`,
    { feil: "Mange tror at mat som har skilt seg, er klumpete eller er blitt for tykk, må kastes.", rett: "Nesten alt kan reddes når du vet hvilken av de fire tingene som gikk galt. Bare det brente kan ikke bli ubrent." },
    { tab: [["Det som skjer", "Årsak", "Redning"], ["Blir ikke brunt", "vann på overflaten", "tørk, mindre om gangen, varmere panne"], ["Gummiaktig egg", "for varmt", "ta det av tidligere neste gang"], ["Klumper i sausen", "melet ble varmt før det ble vått", "sil den"], ["Majonesen skiller seg", "for mye olje for fort", "ny plomme, litt om gangen"]], t: "Fire feil og hva du gjør med dem." },
    { gjor: "**Du trenger:** to like glass med lokk, 2 ss sitronsaft, 6 ss olje, 1 ts sennep og en klokke.\n\n1. Ha 1 ss sitronsaft og 3 ss olje i hvert glass. Ha sennep i det ene.\n2. Skriv ned hva du tror kommer til å skje.\n3. Rist begge like hardt i et halvt minutt, og sett dem ved siden av hverandre.\n4. Se på dem etter 1, 5 og 15 minutter.\n\n**Se etter:** Glasset uten sennep skiller seg i løpet av få minutter. Hvor lenge holder det andre? Bruk begge som dressing etterpå.", navn: "Forsøk: Hvem skiller seg først?" },
    `På tavla skriver Kristin det første svaret. *Den sprø = løk.* Belegget er at ringer vendt i mel og stekt i varm olje brunes gjennom ettervarme, akkurat som notatboka sier. Rigmor får smake. Hun tygger lenge.

«Den lyden», sier hun. «Den har jeg ikke hørt siden 1983.»`
  ], oppg: [
    { grad: 1, sp: "Hvilken av de fire tingene er på gang: bruning, protein som stivner, stivelse som tykner eller fett og vann som blandes?\n\na) En brødskive i brødristeren.\n\nb) Pannekakerøra blir fast i panna. (To svar er riktige.)\n\nc) Du rister en dressing.\n\nd) Suppa blir tykkere når du har i utrørt potetmel.", svar: "a) Bruning. b) Egget stivner og stivelsen i melet tykner. (Undersiden brunes også.) c) Fett og vann blandes. d) Stivelse tykner." },
    { grad: 2, sp: "Forklar for en som er ti år, hvorfor poteter blir brune i ovnen, men ikke i kasserollen.", svar: "Vannet i kasserollen blir ikke varmere enn 100 grader, og bruningen begynner først rundt 140. I ovnen tørker utsiden av poteten, og da kan den bli varm nok." },
    { grad: 3, sp: "Du skal steke 400 g sopp. Sopp er for det meste vann. Skriv en framgangsmåte i tre steg som gir brun sopp, og begrunn hvert steg.", svar: "For eksempel: 1) Varm panna godt, så vannet damper fort. 2) Stek litt sopp om gangen, så det ikke blir liggende vann i panna. 3) Vent til vannet er dampet bort før du salter og rører mye, for først da kan overflaten bli over 140 grader." },
    { grad: 4, sp: "En oppskrift på brun saus sier at du kan bruke «kulør» for å få farge i stedet for å brune løk og kjøtt. Hva mister du da?", svar: "Smaken. Bruningen lager ikke bare farge, men også hundrevis av nye smaksstoffer. Kulør gir bare fargen." },
    { grad: 4, sp: "Hvorfor skriver kokken på Dampen «litt mel» og ikke «mye mel»? Tenk på hva melet gjør, og hva som skjer når det blir for tykt.", svar: "Litt mel suger opp fukten på overflaten og blir en tynn, sprø skorpe. Et tykt lag suger opp mye olje, blir deigete innerst og brenner lettere, mens løken under dampkoker." },
    { grad: 5, sp: "Kjemikeren og kokken sier hver sin ting om en stek som hviler. Kokken: «Den må hvile, så den ikke mister saften.» Kjemikeren: «Den må hvile, for den er ikke ferdig.» Forklar hvordan begge kan ha rett.", svar: "Ettervarmen fortsetter å varme midten av steken noen grader, så den er faktisk ikke ferdig når den tas ut. Samtidig roer proteinet og væsken seg når temperaturen jevner seg ut, så mindre saft renner ut når den skjæres." },
    { grad: 5, sp: "Planlegg et forsøk som viser om det er melet eller tiden på papiret som gjør løken sprø. Hva endrer du, hva holder du likt, og hva måler du?", svar: "For eksempel fire porsjoner av samme løk: med og uten mel, og prøvd rett fra panna og etter ti minutter på papir. Lik tykkelse, like mye løk, samme olje og samme tid i panna. Mål hvor høyt den knaser, eller la noen som ikke vet hvilken som er hvilken, gi poeng fra 1 til 6." }
  ] },
  { navn: "Sauser som virker", ferd: ["mh9-sauser"], antall: [1, 1, 1, 1, 1], inn: [
    `*Den røde. La den stå til den er halvparten. Sukker hvis den er sur. Salt til slutt.*

Torsdag 29. januar er det sausens tur. En saus binder måltidet sammen, og lærer du noen få, kan du nesten alle. I det franske kjøkkenet kalles grunnsausene **morsauser**, fordi andre sauser lages av dem. Har du ost i en béchamel, har du ostesaus. Legger du den mellom pastaplater, har du halve lasagnen.`,
    { tab: [["Morsaus", "Væske", "Det som gjør den tykk"], ["Béchamel", "melk", "lys jevning"], ["Velouté", "lys kraft", "lys jevning"], ["Brun saus", "brun kraft", "brunet jevning"], ["Tomatsaus", "tomat", "tomaten selv, kokt inn"], ["Hollandaise", "smør og sitron", "eggeplomme, en emulsjon"]], t: "De fem morsausene. Fire av dem jevnes eller kokes inn. Den femte er en varm slektning av majonesen." },
    `### Hvit saus

Hvit saus starter med en **jevning** av smør og mel, på fransk *roux* (uttales «ru»). Fettet legger seg rundt melkornene og holder dem fra hverandre, så de ikke klumper seg når melka kommer.`,
    { f: F.bilde("sausesteg", { navn: true }), t: "Fra smør til saus. Visp i bunnen hele tiden: Der ligger melet, og der svir det seg først." },
    `Sausen må **koke**. Stivelsen sveller ikke skikkelig før den er nesten kokende varm, og råsmaken av mel blir borte etter omtrent fem minutter på svak varme. En saus som smaker mel, er nesten alltid tatt av for tidlig.

Steker du jevningen lenger før du har i væske, blir melet brunt. Smaken blir kraftigere, men stivelsen blir svakere, for noe av den brytes ned av varmen. Derfor blir brun saus tynnere enn hvit saus med like mye mel.`,
    { tab: [["Jevning", "Stekes", "Smak", "Tykner"], ["hvit", "1–2 min", "mild", "mest"], ["lys", "3–5 min", "litt nøttesmak", "litt mindre"], ["brun", "10 min eller mer", "kraftig", "minst"]], t: "Jo mørkere jevning, jo mer smak og jo mindre tykning. Blir den svart, må du begynne på nytt." },
    { f: F.oppskrift({ tittel: "Ostesaus", porsjoner: 4, tid: "15 min", ting: [[2, "ss", "smør"], [3, "ss", "hvetemel"], [5, "dl", "melk"], [100, "g", "revet ost"], [2, "krm", "salt"], [1, "krm", "pepper"]], utstyr: ["kasserolle", "visp"], steg: ["Smelt smøret på middels varme. Visp inn melet, og la det frese i ett minutt uten å bli brunt.", "Hell i omtrent en desiliter melk, og visp til sausen er glatt. Hell i resten, litt etter litt.", "Kok opp mens du visper. La sausen småkoke i fem minutter.", "Ta kasserollen av plata. Rør inn osten til den er smeltet.", "Smak til med salt og pepper. Osten er salt, så smak først."], tips: "Osten går i til slutt, uten koking. Blir det for varmt, klumper proteinet i osten seg, og fettet renner ut." }), t: "Til pasta, blomkål eller lasagne. Hopp over osten, og du har vanlig hvit saus." },
    `**Uten hvete:** Bruk **maisenna** eller potetmel. Det er nesten ren stivelse, så du trenger bare omtrent halvparten så mye: 3 ss hvetemel blir til ca. 1½ ss maisenna. Rør det ut i kaldt vann eller kald melk, og hell blandingen i sausen mens du visper. **Med plantedrikk:** Usøtet havre- eller soyadrikk virker like godt i hvit saus som melk.

### Tykk uten mel

Den røde på side 41 har ikke noe mel. Den skal bare stå «til den er halvparten». Det heter å **koke inn**, eller redusere. Uten lokk damper vannet bort, og alt det andre blir igjen. Smaken blir sterkere, og sausen blir tykkere. Men saltet damper heller ikke bort.`,
    { f: fig(640, 236, [[8, "8 dl", "1 g salt per dl", "0 min"], [4, "4 dl", "2 g salt per dl", "15 min"], [2, "2 dl", "4 g salt per dl", "25 min"]].map(([dl, a, b, c], i) => { const x = 20 + i * 210, h = dl * 13, r = terning(17 + i * 5); return TX(x + 82, 22, c, { s: 18 }) + P(`M${x} 52V166Q${x} 176 ${x + 10} 176H${x + 154}Q${x + 164} 176 ${x + 164} 166V52`, "#eef1f4", 2.6) + P(`M${x + 2} ${174 - h}H${x + 162}V165Q${x + 162} 174 ${x + 153} 174H${x + 11}Q${x + 2} 174 ${x + 2} 165Z`, "#c9463a", 0) + strek(`M${x + 164} 70h32`, S, 5) + seri(8, k => R(x + 12 + (k % 4) * 38 + r() * 14, 170 - h + 6 + (k < 4 ? 0 : 1) * (h / 2 - 3) + r() * Math.max(2, h / 2 - 16), 9, 9, "#fff", 1.5, 1.2, "#7d2620")) + TX(x + 82, 200, a, { s: 19, v: 700 }) + TX(x + 82, 224, b, { s: 17, v: 500 }); }).join(""), "Tre kasseroller med den samme sausen etter 0, 15 og 25 minutter. Mengden synker fra 8 til 4 og 2 desiliter, mens antallet saltkorn er det samme i alle tre"), t: "Vannet forsvinner. Saltet blir. Hver hvite firkant er ett gram salt." },
    { eks: "Du har 8 dl kraft med 1 g salt per dl, som smaker akkurat passe. Du koker den ned til 2 dl. Hvor salt blir den?", los: ["Det er $8\\cdot 1=8$ g salt i kasserollen.", "Etter innkokingen er de 8 grammene fordelt på 2 dl: $8:2=4$ g per dl.", "Sausen er fire ganger så salt som da du smakte på den. **Salt derfor alltid til slutt.**"] },
    `### Når det går galt

De fleste sauser kan reddes, bare du gjør det i riktig rekkefølge: konsistensen først, smaken etterpå.`,
    { tab: [["Problem", "Gjør dette"], ["Klumper", "visp hardt, eller hell sausen gjennom en sil"], ["For tynn", "kok inn, eller ha i litt mer utrørt mel og kok opp"], ["For tykk", "spe med vann, melk eller usaltet kraft"], ["For salt", "spe, og jevn på nytt om den blir tynn"], ["Flat smak", "noen dråper sitron eller eddik før du tar mer salt"], ["Bitter og svart", "brent jevning, begynn på nytt"]] },
    { feil: "Mange tror at en for salt saus kan reddes med sukker.", rett: "Sukker kan dempe litt, men saltet er der fortsatt. Det eneste som virker, er mer væske uten salt." },
    { f: F.oppskrift({ tittel: "Den røde", porsjoner: 4, tid: "35 min", bilde: F.mat("tomat", { alt: "En tomat" }), ting: [[2, "ss", "olje"], [2, "", "fedd hvitløk, finhakket"], [2, "bokser", "hakkede tomater (400 g)"], [.5, "ts", "sukker, hvis den er sur"], [.5, "ts", "salt, til slutt"]], utstyr: ["vid kasserolle", "sleiv"], steg: ["Fres hvitløken i oljen på middels varme i ett minutt. Den skal dufte, ikke bli brun.", "Hell i tomatene. Merk av hvor høyt sausen står, for eksempel med håndtaket på sleiva.", "La sausen småkoke uten lokk i 20–25 minutter, til den er omtrent halvparten. Rør av og til, oftere mot slutten.", "Smak. Er den sur, har du i litt sukker. Smak igjen.", "Ha i salt til slutt."], tips: "En vid kasserolle gir raskere innkoking enn en høy, for vannet damper bare fra overflaten." }), t: "Sukkeret tar ikke bort syren. Det balanserer den, så du merker den mindre." },
    `### Vannet fra den krokete

Thuy leser linje fire en gang til. *For seg. Mye vann. Ta vare på litt av vannet.* Hvorfor skulle noen ta vare på kokevann?

I margen ved den røde finner hun en liten blyantlinje til: *Er den for tynn, ta en skvett av vannet fra den krokete.* Altså kan det vannet **jevne** en saus. Da må det være stivelse i det.

Det kan klassen undersøke. Jod blir blåsvart når det møter stivelse. Kristin låner jodoppløsning av naturfaglæreren, og de drypper den i tre glass med kokevann.`,
    { f: ruter([["#f3d9cf", "vann fra\nreker", "#b06a2a"], ["#efe6c8", "vann fra\npoteter", "#1f2447"], ["#f4f1e6", "vann fra\nris", "#1f2447"]].map(([v, t, d]) => [P("M22 6L30 86H70L78 6", "#f5fbfe", 2.2) + P("M25.500 34L30.500 84H69.500L74.500 34Z", v, 0) + E(50, 52, 17, 11, d, 0) + E(44, 64, 7, 5, d, 0) + C(50, -4, 4, "#8a4a1c", 0), t]), "Tre glass med kokevann og en dråpe jod i hvert. I vannet fra reker er dråpen fortsatt brun. I vannet fra poteter og ris er den blåsvart", 200), t: "Brun dråpe: ingen stivelse. Blåsvart dråpe: stivelse. Vann med jod i er bare til forsøket og helles ut etterpå." },
    `Reker er dyr, og dyr lager ikke stivelse. Det gjør planter. Den krokete er altså ikke reker, uansett hva Arnfinn husker.

«Da er det noe galt med jodet», sier Arnfinn da han får høre det.

Klassen skriver potetbåter på tavla, med et spørsmålstegn. De er krokete, de er fulle av stivelse, og Unni mener hun husker noe mykt og gult.`,
    { tenk: "Nevn minst tre andre ting enn poteter og ris som ville gitt en blåsvart dråpe.", svar: "Alt med mye stivelse: pasta, brød, havregryn, bygg, mais, bønner, linser, erter, couscous, nudler. Ingen av dem er utelukket ennå." }
  ], oppg: [
    { grad: 1, sp: "Hvilken morsaus er utgangspunktet?\n\na) Ostesaus.\n\nb) Sausen på en pizza.\n\nc) Sausen til kjøttkaker.\n\nd) Den hvite sausen i lasagne.", svar: "a) Béchamel. b) Tomatsaus. c) Brun saus. d) Béchamel." },
    { grad: 2, sp: "Oppskriften på ostesaus er til fire. Skriv ingrediensene til seks.", svar: "Gang med 1½: 3 ss smør, 4½ ss hvetemel, 7½ dl melk, 150 g ost, 3 krm salt og 1½ krm pepper." },
    { grad: 2, sp: "Du har ikke hvetemel. Hvor mye maisenna trenger du til 5 dl melk, og hvordan har du det i?", svar: "Ca. 1½ ss, halvparten av 3 ss hvetemel. Rør det ut i litt av den kalde melka, hell det i resten og kok opp mens du visper." },
    { grad: 3, sp: "En kraft på 6 dl har 1,5 g salt per dl. Den kokes inn til 3 dl. Hvor mye salt er det per desiliter etterpå? Hvor mye vann må du ha i for å få tilbake smaken?", svar: "Det er 6 · 1,5 = 9 g salt. 9 : 3 = 3 g per dl, dobbelt så mye som før. Du må spe med 3 dl, og da er du tilbake der du begynte." },
    { grad: 4, sp: "Finn to feil i oppskriften, og forklar hva som ville skjedd: «Kok opp 5 dl melk med salt og ost. Strø 3 ss hvetemel over og rør til det tykner.»", svar: "1) Melet strøs rett i varm væske og klumper seg, for utsiden av hver klump tykner og stenger vannet ute. 2) Osten koker med fra starten, så den kan klumpe seg og skille seg. Saltet bør også vente, for osten er salt." },
    { grad: 4, sp: "Kokken på Dampen koker inn tomaten i stedet for å jevne den med mel. Nevn to fordeler og en ulempe.", svar: "Fordeler: kraftigere smak, ingen melsmak, og de som ikke tåler hvete, kan spise den. Ulemper: Det tar lengre tid, bruker mer strøm og gir mindre saus." },
    { grad: 5, sp: "Hvorfor virker vann fra kokt pasta, ris eller potet i en saus både som jevning og som hjelp til å blande fett og vann? Bruk ordene *stivelse* og *emulsjon*.", svar: "Kokevannet inneholder stivelse som har sluppet ut. Den gjør vannet tykkere, så sausen fester seg bedre. Tykk væske gjør det også vanskeligere for fettdråpene å flyte sammen, så emulsjonen holder lenger." },
    { grad: 5, sp: "Du har 8 dl tomatsaus og vil ha 4 dl. I en vid kasserolle damper det bort 2 dl på 10 minutter, og i en høy, smal halvparten så mye. Når må du sette over sausen i hver av dem hvis den skal være ferdig klokka 17.00? Regn med 5 minutter til oppkok.", svar: "Du må dampe bort 4 dl. Vid: 20 min + 5 = 25 min, så klokka 16.35. Smal: 40 min + 5 = 45 min, så klokka 16.15." }
  ] },
  { navn: "Fisk som blir saftig", ferd: ["mh9-fisk"], antall: [1, 1, 1, 1, 1], inn: [
    `Nummer 4 på menyen var sei med løk. «Fisken på Dampen var aldri tørr», sier Unni. «Jeg har ikke fått så god sei siden.» Oppskriften står på side 12, og der har kokken strøket under én setning: *Ta den av før den er ferdig.* Det er den samme tanken som med løken.

Mange tror de ikke liker fisk, men har egentlig bare spist fisk som har fått for mye varme. Fisk har korte muskelfibre og lite **bindevev**, det seige som holder muskler sammen. Den blir mør på noen få minutter, og tørr på noen få til.

### Fet og mager

**Fet fisk** har fettet i kjøttet: laks, ørret, makrell og sild. Den tåler sterk varme bedre, for fettet leder varmen saktere og holder kjøttet saftig. **Mager fisk** har fettet i leveren: torsk, sei og hyse. Den må behandles mildere. De gir deg også ulike ting.`,
    { tab: [["Per 100 g, kokt", "Omega-3", "Jod", "D-vitamin"], ["Makrell", "5,4 g", "24 µg", "4,8 µg"], ["Laks", "2,1 g", "4 µg", "5,8 µg"], ["Torsk", "0,4 g", "325 µg", "0,8 µg"]], t: "Fet fisk er best på omega-3 og D-vitamin, mager fisk på jod. Derfor er rådet å variere. (µg er mikrogram, milliondels gram.)" },
    `### Er den fersk?

Hel fisk skal ha klare øyne, røde gjeller og fast kjøtt som spretter tilbake når du trykker. Den skal lukte rent, av sjø og ikke av gammel fisk. Filet skal være blank og hel, ikke gul og tørr i kantene. Fryst fisk er like bra. Den er ofte frosset ned samme døgn som den ble fanget, og den er gjerne billigst. Tin den i kjøleskapet over natta, og klapp den tørr.

### Når er den ferdig?

Rå fisk er blank og litt gjennomsiktig. Når proteinet stivner, blir den matt og lys, og kjøttet deler seg i flak når du trykker lett med en gaffel. Vi sier at den **flaker seg**. Ta den av varmen da, eller litt før. Ettervarmen tar resten.`,
    { f: ruter([[P("M4 34Q30 14 70 22Q98 28 98 46Q96 66 60 70Q20 74 4 56Z", "#f0b7a6", 2.2) + strek("M22 32Q18 46 24 60M42 25Q36 44 44 66M62 24Q58 44 64 66M80 28Q78 44 82 60", "#e09a86", 2) + P("M12 40Q30 26 60 28", "none", 4, "#fff"), "rå: blank og\ngjennomsiktig"], [P("M4 34Q30 14 70 22Q98 28 98 46Q96 66 60 70Q20 74 4 56Z", "#f6d3c2", 2.2) + strek("M22 32Q18 46 24 60M62 24Q58 44 64 66M80 28Q78 44 82 60", "#e0a68e", 2) + P("M42 24Q32 44 44 69L52 68Q42 44 52 23Z", "#fff8f2", 1.6, "#d98f76"), "ferdig: matt,\nflaker seg"], [P("M6 38Q30 24 68 28Q92 32 92 46Q90 60 58 63Q22 66 6 54Z", "#efc4ad", 2.2) + seri(6, i => C(16 + i * 13, 36 + (i % 2) * 20, 4.5, "#fff", 1.2, "#cbb8ad")) + strek("M24 32Q20 46 26 60M44 28Q40 44 46 62M64 28Q60 44 66 60", "#cf9a82", 2), "for lenge: liten,\ntørr, hvite perler"]], "Tre laksestykker. Det rå er blankt. Det ferdige er matt og deler seg i flak. Det som har stått for lenge, har krympet og har hvite dråper av protein utenpå", 200), t: "De hvite perlene er protein som er presset ut sammen med saften. De er ufarlige, men et tegn på for mye varme." },
    { feil: "Mange tror at de hvite perlene på laksen er fett, eller et tegn på at fisken er dårlig.", rett: "Det er det samme proteinet som i resten av fisken. Trådene har strammet seg og klemt det ut. Neste gang: lavere varme eller kortere tid." },
    `### Kokt fisk skal ikke koke

Det finnes fire måter å varme mat i vann på, og forskjellen er hvor mye vannet rører seg. Fisk skal **trekke** i vann som så vidt damper, rundt 85 °C. I fosskok slår boblene fisken i stykker, og proteinet presser ut saften.`,
    { f: F.bilde("koking", { navn: true }), t: "Posjere ca. 75°, trekke ca. 85°, småkoke ca. 95° og fosskoke 100°. Se på boblene, så trenger du ikke termometer." },
    `### Skinnet ned

Skal fisken stekes, er skinnet din beste venn. Det beskytter kjøttet mot den varme panna, og det blir sprøtt når det er tørt. Legg fisken med skinnet ned i varm panne, og la den ligge. Fargen skifter nedenfra og opp. Når den lyse kanten har nådd to tredeler av høyden, snur du, og da trenger den bare et minutt til.`,
    { f: fig(640, 190, [["rett i panna", .08], ["etter 4 min", .4], ["etter 7 min", .68], ["snudd: 1 min til", 1]].map(([t, k], i) => { const x = 8 + i * 160, h = 62, g = h * Math.min(1, k); return G(x, 0, 1, P("M4 52Q4 40 18 40H116Q132 40 132 54V102H4Z", "#e98f73", 2.2) + (i < 3 ? P(`M4 ${102 - g}H132V102H4Z`, "#f7d8c8", 0) + R(2, 98, 132, 9, "#6c7683", 3, 1.6) : P("M4 52Q4 40 18 40H116Q132 40 132 54V102H4Z", "#f7d8c8", 0) + R(2, 36, 132, 9, "#6c7683", 3, 1.6) + R(4, 96, 128, 6, "#c98b5c", 2, 0)) + strek("M-6 122H142", "#3a3f48", 7) + TX(68, 156, t, { s: 18 }) + (i === 2 ? strek("M-4 60H140", "#b8323a", 2.4, 'stroke-dasharray="6 6"') : "")); }).join(""), "Fire laksestykker sett fra siden i en panne. Den lyse, ferdige delen vokser nedenfra og opp. Når den når to tredeler av høyden, snus stykket"), t: "Den stiplede linja er to tredeler. Det grå er skinnet." },
    { f: F.oppskrift({ tittel: "Laks med sprøtt skinn og agurksalat", porsjoner: 4, tid: "25 min", bilde: F.rett("laks", { alt: "En tallerken med laks" }), ting: [[600, "g", "laks- eller ørretfilet med skinn, i 4 biter"], [2, "ss", "rapsolje"], [.5, "ts", "salt"], [800, "g", "poteter"], "Agurksalat", [1, "", "agurk"], [2, "ss", "eddik"], [1, "ss", "sukker"], [1, "krm", "salt"]], utstyr: ["stekepanne", "kasserolle", "stekespade", "kjøkkenpapir"], steg: ["Sett over potetene. De skal koke i 20 minutter fra vannet koker.", "Skjær agurken i så tynne skiver du klarer. Rør ut sukker og salt i eddiken, hell over og sett kaldt.", "Klapp laksen helt tørr, særlig på skinnet. Strø på salt.", "Varm panna med oljen på middels høy varme. Legg laksen i med skinnet ned, og trykk den lett ned i ti sekunder.", "La den ligge i ro i 5–8 minutter, til to tredeler av siden er lys.", "Snu, skru av varmen og la den stå i ett minutt."], tips: "Henger skinnet fast? Vent. Det slipper av seg selv når det er sprøtt." }) },
    `### Trygg fisk

Fisk blir fort dårlig. Legg den nederst i kjøleskapet, på 4 °C eller kaldere, og bruk den innen et par dager. Vask fjøl, kniv og hender etterpå. Er datoen for «siste forbruksdag» passert, skal fisken kastes, også om den lukter bra. Frys den heller *før* datoen.

Vill fisk kan ha **kveis**, en liten rundorm. Vanlig steking og koking tar knekken på den. Skal villfisk spises rå, må den først fryses på −20 °C i et døgn. Norsk oppdrettslaks trenger ikke det, for den spiser tørrfôr og får ikke i seg kveis.`,
    { f: F.oppskrift({ tittel: "Sei i ovn med tomat", porsjoner: 4, tid: "40 min", ovn: "180 grader", bilde: F.mat("fisk", { alt: "En hel fisk" }), ting: [[600, "g", "seifilet eller annen hvit fisk"], [2, "bokser", "hakkede tomater (400 g)"], [1, "", "løk"], [2, "", "fedd hvitløk"], [2, "ss", "olje"], [1, "ts", "paprikapulver"], [.5, "ts", "salt"], [3, "dl", "ris"]], utstyr: ["ildfast form", "stekepanne", "kasserolle"], steg: ["Tin fisken i kjøleskapet over natta. Skru ovnen på 180 grader, og klapp fisken tørr.", "Hakk løk og hvitløk, og fres dem myke i oljen. Ha i paprikapulveret, så tomatene, og la sausen koke i ti minutter.", "Kok risen i 6 dl vann under lokk, ca. 20 minutter på svak varme.", "Hell sausen i formen. Salt fisken, legg den oppi, og skje litt saus over.", "Stek i 12–15 minutter, til fisken flaker seg."], tips: "Sausen beskytter den magre fisken mot tørr varme. Er bitene tynne, holder det med ti minutter." }), t: "Rimelig, og nesten umulig å ødelegge." },
    `Milan har lest på pakka med reker mens de andre stekte. *Kokt og frosset om bord.* Reker i butikken er som regel kokt på båten, minuttet etter at de kom opp av havet. De skal bare tines. Det var ingen grunn til at en kokk skulle koke dem «for seg» i «mye vann». Nå er det to belegg mot rekene, og de peker samme vei.`,
    { tenk: "Jodprøven og teksten på pakka er to forskjellige slags belegg. Hvorfor står en konklusjon sterkere når de to sier det samme, enn om klassen hadde gjort jodprøven to ganger?", svar: "Gjentar du samme prøve, kan den samme feilen være med begge gangene. To uavhengige belegg har sjelden den samme svakheten. Når de likevel er enige, er det mindre sannsynlig at det er tilfeldig." }
  ], oppg: [
    { grad: 1, sp: "Fet eller mager?\n\na) sei\n\nb) makrell\n\nc) ørret\n\nd) hyse", svar: "a) Mager. b) Fet. c) Fet. d) Mager." },
    { grad: 2, sp: "Bruk tabellen over fet og mager fisk. Hvor mange gram kokt laks må du spise for å få like mye omega-3 som i 100 g makrell? Rund av til nærmeste 10 g.", svar: "5,4 : 2,1 ≈ 2,57, altså ca. 260 g laks." },
    { grad: 3, sp: "Skriv hva du ser etter når du skal avgjøre om en hel makrell i fiskedisken er fersk. Nevn fire ting.", svar: "Klare, blanke øyne, røde gjeller, fast kjøtt som spretter tilbake, og ren lukt av sjø." },
    { grad: 3, sp: "Oppskriften sier: «Kok fiskesuppen med torsken i 25 minutter.» Rett oppskriften, og begrunn.", svar: "Kok grønnsakene og kraften først, og la torsken trekke de siste 3–4 minuttene. Etter 25 minutter er proteinet strammet helt til, og fisken er tørr og har falt fra hverandre." },
    { grad: 4, sp: "Du har torskefilet og en stekepanne. Hva gjør du annerledes enn med laks, og hvorfor?", svar: "Torsken er mager og tørker fortere. Bruk middels varme, stek kortere, og beskytt den, for eksempel med et tynt lag mel eller ved å la den trekke ferdig i en saus. Ta den av tidligere og regn med ettervarmen." },
    { grad: 4, sp: "Rådet er fisk til middag to til tre ganger i uka, og at minst 200 g av den er fet. Lag tre fiskemiddager for én uke som oppfyller det, og som ikke ligner på hverandre.", svar: "For eksempel laks i ovn med poteter, fiskesuppe med sei og grønnsaker, og taco med makrell eller ørret. Minst én av middagene må ha 200 g fet fisk per person, eller to av dem 100 g hver, og metodene bør være ulike." },
    { grad: 5, sp: "En venn sier: «Jeg liker ikke fisk.» Finn tre mulige grunner som ikke handler om selve fisken, og foreslå én rett for hver grunn.", svar: "For eksempel: Den var tørr (prøv laks som tas av i tide), den luktet (prøv helt fersk eller fryst fisk i en syrlig saus), eller konsistensen var løs (prøv sprøstekt fisk i taco). Poenget er å endre tilberedningen og ikke å presse." }
  ] },
  { navn: "Bønner, linser og tofu", ferd: ["mh9-planteprotein"], antall: [1, 0, 1, 1, 0], inn: [
    `*Den brune. Skyll. Se etter steiner. Kok nesten mør, hell av.*

«Kjøttdeig», sier Odd Arne. «Jeg har jo sagt det.»

Torsdag 5. februar tar klassen ham på alvor og prøver. De skyller 200 gram kjøttdeig under kranen. Det blir en grå suppe i vasken og en trist klump i dørslaget. Ingen skyller kjøttdeig, og ingen kjøttdeig har steiner. Noe som skal skylles og sjekkes for småstein, har ligget på en åker og blitt tresket. Det er tørt, og det er brunt.

«Linser», sier Thuy.

### Belgvekster

Linser, bønner, erter og kikerter kalles **belgvekster**, for frøene ligger i en belg. De er billige, holder seg i årevis i skapet, og mange av verdens mest elskede retter er bygd på dem: dal, hummus, falafel, feijoada og den norske ertesuppa. Rådet i Norge er å spise bønner eller linser til middag minst én gang i uka.

Tørre linser kommer fra maskiner som sorterer ganske godt, men en sjelden gang følger det med en liten stein på størrelse med en linse. Spre dem på et fat og se over dem. Det tar et halvt minutt og sparer en tann.

### Protein fra planter

**Protein** er bygd av 20 ulike byggesteiner som heter **aminosyrer**. Ni av dem kan ikke kroppen lage selv. De er **essensielle**, og må komme fra maten. Mat fra dyr har nok av alle ni. Korn har lite av én av dem (lysin), og belgvekster har lite av en annen (metionin). Sammen dekker de hverandres hull.`,
    { f: (() => { const rad = (y, navn, mangler, f) => TX(4, y + 30, navn, { s: 19, a: "start" }) + seri(9, i => { const x = 176 + i * 51; return i === mangler ? P(`M${x} ${y + 2}h40v40h-40Z`, "#fff", 2, S, 'stroke-dasharray="5 5"') + R(x + 5, y + 27, 30, 11, f, 2, 1.4) : R(x, y + 2, 40, 40, f, 5, 2); }); return fig(640, 232, rad(8, "ris", 3, "#eccf8b") + rad(72, "linser", 6, "#b07a4a") + TX(82, 142, "+", { s: 26 }) + strek("M4 152H632", S, 1.6) + TX(4, 194, "ris og linser", { s: 19, a: "start" }) + seri(9, i => { const x = 176 + i * 51; return R(x, 166, 40, 40, i === 3 ? "#b07a4a" : i === 6 ? "#eccf8b" : i % 2 ? "#b07a4a" : "#eccf8b", 5, 2); }) + TX(176, 230, "ni essensielle aminosyrer", { s: 17, a: "start", v: 500 }), "Ni ruter står for de ni essensielle aminosyrene. Ris har lite av én av dem, og linser har lite av en annen. Sammen er alle ni rutene fylt"); })(), t: "En forenklet tegning. Hullet i den ene råvaren dekkes av den andre." },
    `Ris og bønner, hummus og brød, dal og chapati: Folk har satt sammen korn og belgvekster i tusenvis av år, lenge før noen visste hva en aminosyre var. Det trenger ikke skje i samme måltid. Det holder at du får begge deler i løpet av dagen.`,
    { tab: [["Protein per 100 g", "Gram"], ["Røde linser, tørre", "22,5"], ["Kjøttdeig av storfe, rå", "17,9"], ["Tofu", "13,4"], ["Egg", "12,9"], ["Linser, kokte", "7,8"], ["Kikerter på boks", "6,2"]], t: "Legg merke til første og femte linje. Det er den samme maten." },
    { eks: "Hvor blir proteinet av når linser kokes? Tørre linser har 22,5 g protein per 100 g, og kokte har 7,8 g.", los: ["Det forsvinner ikke. Linsene suger til seg vann og blir tyngre.", "100 g tørre linser har 22,5 g protein. Når det bare er 7,8 g i hver 100 g, må linsene veie $\\frac{22,5}{7,8}\\cdot 100\\approx 290$ g.", "100 g tørre linser blir altså til nesten 300 g kokte. **Sammenlign alltid mat slik du spiser den.**"] },
    `### Bløtlegge og koke

Rå bønner inneholder **lektin**, et stoff som gir kvalme og oppkast. Det ødelegges av skikkelig koking. Derfor skal tørre bønner ligge i vann over natta. Hell av vannet, og kok bønnene i nytt vann. Kidneybønner må *koke ordentlig* i minst en halv time. Lunkent er verre enn ingenting. Bønner på boks er ferdig kokt, og linser er så små at de ikke trenger bløtlegging.`,
    { tab: [["Belgvekst", "Bløtlegging", "Koking"], ["Røde linser", "nei", "15–20 min"], ["Brune og grønne linser", "nei", "20–30 min"], ["Kikerter, tørre", "over natta", "ca. 1 time"], ["Kidneybønner, tørre", "over natta", "minst 30 min, godt kok"], ["Bønner på boks", "nei", "bare varmes"]], t: "Røde linser koker i stykker og passer i suppe. Brune og grønne holder formen." },
    `«Den runde», sier Ine. «*I vann kvelden før.*» Den er rund, og den skal bløtlegges. Klassen legger tre slags tørre belgvekster i vann til neste dag: hvite bønner, kidneybønner og kikerter. Bare én av dem er rund.`,
    { f: ruter([[inn(F.mat("hvitebonner", { skygge: false }), 2, 0, 96, 90), "hvite bønner"], [inn(F.mat("kidneybonner", { skygge: false }), 2, 0, 96, 90), "kidneybønner"], [inn(F.mat("kikerter", { skygge: false }), 2, 0, 96, 90), "kikerter"], [inn(F.mat("linser", { skygge: false }), 2, 0, 96, 90), "linser"]], "Fire belgvekster: avlange hvite bønner, nyreformede kidneybønner, runde kikerter og små, flate linser", 158), t: "Formen er også et belegg." },
    `Så står den hvite igjen: *Oppi den brune. Lokk. Ikke rør.* Den er hvit, den koker i den samme gryta som linsene, og den skal dampe ferdig i fred. Slik koker man ris. Rører du, gnir du løs stivelse, og da blir det grøt. Klassen skriver *ris* på tavla.`,
    `### Jern og B12

Belgvekster har mye jern, men jernet i planter er vanskeligere å ta opp enn jernet i kjøtt. **C-vitamin i samme måltid hjelper.** Paprika, tomat eller sitron i gryta gir altså både bedre smak og mer jern. Den som ikke spiser noe fra dyr, må også passe på **vitamin B12**. Det finnes bare i mat fra dyr, i beriket mat og i tilskudd.

Spiser du sjelden bønner, øker du mengden litt etter litt. Fiberen blir mat for bakteriene i tykktarmen, og de lager gass til magen er blitt vant til det.

Linser og bønner har også lite klimaavtrykk, og mange bruker dem av den grunnen. Du trenger ikke velge enten–eller. Halvt kjøtt og halvt bønner i tacoen er også en endring. Vi regner på det i kapittel 5.`,
    `### Få smak på dem

Belgvekster er milde og trenger hjelp av tre ting: **umami** (stekt løk, tomat, soyasaus, sopp), **syre** (sitron, eddik, yoghurt) og **krydder** (spisskummen, paprika, chili). Se på side 41 en gang til. Den sprø, den røde og den sure er akkurat de tre.

**Tofu** er presset av soyamelk, omtrent som ost av melk. Den smaker lite og suger til seg det du gir den. Rett fra pakka er den våt, og da brunes den ikke. Press ut vannet, tørk den, og vend den i potetmel.`,
    { f: F.oppskrift({ tittel: "Sprø tofu", porsjoner: 4, tid: "30 min", bilde: F.mat("tofu", { alt: "En blokk tofu" }), ting: [[400, "g", "fast tofu"], [3, "ss", "potetmel"], [.5, "ts", "salt"], [3, "ss", "rapsolje"], "Saus", [2, "ss", "soyasaus"], [1, "ss", "sitronsaft eller eddik"], [1, "ts", "sukker"], [1, "", "fedd hvitløk, revet"]], utstyr: ["stekepanne", "kjøkkenpapir", "to fjøler"], steg: ["Pakk tofuen inn i kjøkkenpapir, og legg den mellom to fjøler med noe tungt på. Vent i 15 minutter.", "Rør sammen soyasaus, sitronsaft, sukker og hvitløk.", "Skjær tofuen i terninger på 2 cm, og vend dem i potetmel og salt.", "Varm oljen godt. Stek tofuen i to omganger, og snu til alle sidene er gylne, 6–8 minutter.", "Ta panna av plata, hell over sausen og vend raskt."], tips: "Server med en gang, med ris og noe grønt. Sausen gjør skorpen myk etter noen minutter." }), t: "Tørr overflate, varm panne, litt om gangen. Det er kjemien fra 1A igjen." },
    { gjor: "**Du trenger:** 1 boks hvite bønner, 2 ts soyasaus, 2 ts sitronsaft, 1 klype spisskummen og fire skåler.\n\n1. Skyll bønnene, og del dem i skålene.\n2. La den første være. Ha 1 ts soyasaus i nummer to og 1 ts sitronsaft i nummer tre. Ha resten av begge deler og spisskummen i nummer fire.\n3. Vent i fem minutter. Smak i rekkefølge, med vann imellom.\n4. Skriv tre ord om hver.\n\n**Se etter:** Hva manglet mest i den første? Var nummer fire mer enn summen av to og tre?", navn: "Forsøk: Samme bønne, fire skåler" },
    { f: F.oppskrift({ tittel: "Bønnechili", porsjoner: 4, tid: "35 min", bilde: F.rett("chili", { alt: "En skål med gryterett" }), ting: [[2, "bokser", "bønner (400 g)"], [2, "bokser", "hakkede tomater (400 g)"], [1, "boks", "mais"], [1, "", "løk"], [1, "", "paprika"], [2, "", "fedd hvitløk"], [2, "ss", "olje"], [2, "ts", "spisskummen"], [1, "ts", "paprikapulver"], [.5, "ts", "chilipulver"], [.5, "ts", "salt, til slutt"]], utstyr: ["stor gryte", "dørslag"], steg: ["Hell bønnene og maisen i dørslaget og skyll.", "Hakk løk, paprika og hvitløk. Fres løken i oljen i fem minutter, til den får litt farge.", "Ha i hvitløk, paprika og krydder. Rør i ett minutt, til det dufter.", "Hell i tomat, bønner og mais. La det småkoke uten lokk i 20 minutter.", "Smak til med salt og litt syre, for eksempel limesaft."], tips: "Krydderet freses i olje fordi mange smaksstoffer løser seg i fett. Gryta er enda bedre dagen etter." }), t: "Umami, syre og krydder, alle tre." },
    { feil: "Mange tror at man må spise korn og bønner i samme måltid for at proteinet skal være «fullverdig».", rett: "Kroppen samler aminosyrer gjennom dagen. Havregrøt til frokost og linsesuppe til middag gjør samme nytten." },
    tavla([["den sprø", "løk", "brunes, ettervarme"], ["den brune", "linser", "skylles, steiner, helles av"], ["den hvite", "ris", "stivelse, lokk, ikke rør"], ["den krokete", "potetbåter?", "stivelse, ikke reker"], ["den runde", "kikerter", "rund, bløtlegges"], ["den røde", "tomatsaus", "kokes inn, sur, trenger salt"], ["den sure", "?", "rå, svir, sur"]], "Tavla etter fire torsdager. Fem linjer er trygge, én er tvilsom, og én er tom.")
  ], oppg: [
    { grad: 1, sp: "Hvilke av disse er belgvekster? *Kikerter, ris, erter, mais, peanøtter, linser, mandler, soyabønner.*", svar: "Kikerter, erter, peanøtter, linser og soyabønner. Ris og mais er korn, og mandler er nøtter i matveien." },
    { grad: 2, sp: "En oppskrift sier 2 bokser kidneybønner. Du har bare tørre. Skriv stegene du må gjøre først, med tid.", svar: "Legg bønnene i rikelig vann over natta. Hell av vannet, ha i nytt, kok opp og la dem koke godt i minst 30 minutter, til de er møre. Hell av og bruk dem." },
    { grad: 2, sp: "En familie på fire lager suppe av 3 dl tørre røde linser. 1 dl veier 80 g. Bruk tabellen, og finn hvor mye protein linsene gir til hver.", svar: "3 · 80 g = 240 g linser. 2,4 · 22,5 g = 54 g protein, og 54 : 4 = 13,5 g til hver." },
    { grad: 3, sp: "En pakke sier «Proteinbønner: 21 g protein per 100 g». Bønnene er tørre. Hva bør stå i en ærligere tekst?", svar: "At tallet gjelder tørre bønner, og at kokte bønner har omtrent en tredel så mye per 100 g, fordi de tar opp vann. For eksempel: «21 g protein per 100 g tørre bønner, ca. 7 g per 100 g kokte»." },
    { grad: 3, sp: "Sett sammen tre måltider der korn og belgvekster er med, uten å bruke ris.", svar: "For eksempel ertesuppe med flatbrød, hummus på grovt brød, bønnechili i tortilla, linsegryte med chapati eller bakte bønner på toast." },
    { grad: 4, sp: "Bønneburgeren din faller fra hverandre i panna. Foreslå to endringer, og forklar kjemien bak dem.", svar: "Ha i havregryn eller mel, for stivelsen suger opp vann og binder. La deigen hvile kaldt, så den blir fastere. Et egg kan også hjelpe, for proteinet stivner og holder den sammen. Vent med å snu til undersiden har fått skorpe." },
    { grad: 4, sp: "Hvorfor holder ikke Odd Arnes minne om kjøttdeig som belegg, når han faktisk spiste retten hver torsdag?", svar: "Minner bygges opp på nytt hver gang vi henter dem fram. Etter over førti år er hull fylt med det som virker rimelig, og brune linser i mørk saus kan ligne på kjøttdeig. I tillegg passer det ikke med framgangsmåten: Kjøttdeig skylles ikke og har ikke steiner." },
    { grad: 5, sp: "Fem linjer på tavla er trygge. Velg den du mener har *svakest* belegg, og lag en test som kunne vist at klassen tar feil. Hva måtte skje i testen for at dere skulle stryke linja?", svar: "For eksempel den hvite: «Lokk, ikke rør» passer på ris, men kan også passe på bulgur eller hirse. Test: Kok ris i den ene gryta og bulgur i den andre, oppi nesten møre linser og med lokk. Blir bulguren også hvit og kornete, er ris ikke bevist. En god test kan ende begge veier, og du må bestemme på forhånd hva som skal få deg til å stryke linja." }
  ] },

  { navn: "Test deg selv", inn: [
    `En oppskrift er en rekke korte ordrer. Bak hver ordre ligger det en grunn, og kjenner du grunnen, kan du redde maten, bytte ut det du mangler, og oppdage når oppskriften tar feil. Her er noen av de vanligste ordene, oversatt.`,
    { tab: [["Oppskriften sier", "Det betyr egentlig"], ["Klapp tørr", "Få bort vannet, så flaten kan bli over 100 °C."], ["Stek i omganger", "Panna klarer bare å dampe bort litt vann om gangen."], ["Rør ut i kaldt vann", "Skill stivelseskornene før de sveller."], ["Kok opp under omrøring", "Stivelsen må nesten koke, og melet synker til bunns."], ["Kok inn", "Få bort vann. Alt annet blir igjen, også saltet."], ["La hvile", "Ettervarmen gjør resten."], ["Vend forsiktig", "Det du har stivnet eller pisket luft i, går i stykker."], ["Smak til", "Ingen kan vite hvor sur akkurat din tomat er."]], t: "Åtte ordrer og hva som ligger bak." },
    { eks: "En nettoppskrift på fiskegryte sier: *«Ha 600 g frossen torsk rett i gryta sammen med 2 ss hvetemel, 1 ts salt og 5 dl melk. Fosskok i 20 minutter til sausen er tykk.»* Finn det som ikke virker, og skriv oppskriften på nytt.", navn: "Mønstersvar: å rette en oppskrift", los: ["**Finn hver prosess.** Mel og melk skal bli saus (stivelse). Torsken skal stivne, men ikke mer (protein).", "**Finn feilene.** Melet havner i klumper når det ikke er skilt fra hverandre først. Den frosne fisken slipper vann og tynner ut sausen. Tjue minutter i fosskok gjør mager fisk tørr og løs. Melk som fosskoker, koker også over og svir seg.", "**Skriv om.** Tin torsken i kjøleskapet, og klapp den tørr. Smelt 2 ss smør, rør inn 3 ss mel og spe med 5 dl melk. La sausen småkoke i fem minutter. Skru ned, legg i fisken, og la den trekke i 5–8 minutter, til den flaker seg. Smak til med salt og litt sitron til slutt.", "**Begrunn én endring ekstra.** Fisken går i sist fordi sausen tåler å vente, og det gjør ikke fisken."] },
    `### Teorien om tegnene

Tilbake til side 41. Milan har søkt på nettet med det klassen har: ris, linser, kikerter, tomat og potet. Han fikk over en million treff, fra Peru til Pakistan. Et søk som treffer alt, svarer på ingenting.

Ine har brukt helgen på tegnene, og hun har en teori.

«Den hvite skal ha lokk og svak varme, og der står det en V. Den krokete skal ha mye kokende vann, og der er V-en opp ned. *Skru ned, skru opp.* Den runde skal ligge hele natta, og der er det en ring, som en klokke som går rundt.»`,
    { f: fig(640, 210, [[7, "skru ned", "den hvite"], [8, "skru opp", "den krokete"], [5, "hele natta", "den runde"], [4, "?", "den sprø"], [6, "?", "den røde"], [3, "?", "den sure"]].map(([n, t, h], i) => { const x = i * 107; return R(x + 3, 4, 100, 120, i < 3 ? "#eef3e6" : "#f7efdc", 8, 1.8, "#c9bda4") + tegn(n, x + 29, 98, 1.02) + TX(x + 53, 152, t, { s: 18, v: 700, f: i < 3 ? GRONN : ROD }) + TX(x + 53, 178, h, { s: 16, v: 500 }); }).join(""), "Seks av tegnene fra notatboka med Ines tolkninger: V betyr skru ned, V opp ned betyr skru opp, og ringen betyr hele natta. Tre tegn har fått spørsmålstegn"), t: "Ines teori. Tre tegn passer, og tre står igjen." },
    `Det passer så godt at det blir helt stille i rommet. Kristin nikker. «Fint. Hva sier teorien om de tre andre?»

Ingenting. Og den brune har også en V, enda den skal koke i vann. En teori som bare forklarer det den ble laget for å forklare, er ikke testet ennå. Hjernen vår liker det som passer, og legger lett bort det som ikke gjør det. Det heter **bekreftelsesfelle**, og den virker på forskere, kokker og niendeklassinger. Motgiften er å lete etter det som *velter* teorien.

«Lag maten på to måter», sier Kristin. «En der dere følger tegnene, og en der dere lar være. Så får Rigmor smake.»

Det blir arbeidet i neste kapittel. Først er det din tur.`
  ], oppg: [
    { grad: 1, sp: "Skriv ordet som passer.\n\na) Grunnsaus som andre sauser lages av.\n\nb) Stoff som holder fett og vann sammen.\n\nc) Liten rundorm i vill fisk.\n\nd) Når protein endrer form av varme.", svar: "a) Morsaus. b) Emulgator. c) Kveis. d) Denaturering." },
    { grad: 2, sp: "Sett temperaturene i stigende rekkefølge, og skriv hva som skjer: 160 °C, 62 °C, 100 °C, 140 °C, 85 °C.", svar: "62: eggehviten stivner. 85: fisk trekker. 100: vann koker. 140: bruning begynner. 160: sukker karamelliserer." },
    { grad: 2, sp: "Regn om til 6 personer: *Bønnechili til 4: 2 bokser bønner, 2 ss olje, 2 ts spisskummen, ½ ts chilipulver.*", svar: "3 bokser bønner, 3 ss olje, 3 ts (= 1 ss) spisskummen og ¾ ts chilipulver." },
    { grad: 3, sp: "Hva har gått galt, og hva gjør du?\n\na) Tofuen er blek og henger fast i panna.\n\nb) Majonesen er blitt tynn og grynete.\n\nc) Brun saus smaker bittert.\n\nd) Laksen har hvite perler på utsiden.", svar: "a) Overflaten var våt og panna for kald. Tørk, vend i potetmel og varm panna godt. b) Den har skilt seg. Rør den dråpevis inn i en ny plomme. c) Jevningen er brent. Begynn på nytt. d) For mye varme. Spis den, og ta den av tidligere neste gang." },
    { grad: 3, sp: "Hvor mye tørre linser må du koke for å få ca. 600 g kokte? Bruk at vekten blir omtrent tre ganger så stor.", svar: "600 : 3 = 200 g, det vil si ca. 2½ dl (1 dl linser veier ca. 80 g)." },
    { grad: 4, sp: "Lag en middag av disse råvarene uten å gå i butikken: *en halv pose røde linser, 1 boks tomat, 2 løk, ris, eddik, sukker, olje, spisskummen.* Skriv framgangsmåten, og merk av hvor hver av de fire kjemiske prosessene skjer.", svar: "For eksempel: Stek løken i olje til den er brun (bruning). Ha i spisskummen, linser, tomat og vann, og kok i 15–20 minutter (stivelsen tykner, proteinet stivner). Kok ris ved siden av (stivelse). Smak til med eddik og sukker. En skvett olje og eddik ristet sammen over til slutt er en emulsjon." },
    { grad: 4, sp: "«Mat som er laget med kjemi, er ikke naturlig.» Svar på påstanden med tre eksempler fra kapitlet.", svar: "All matlaging er kjemi: Bruning av brød, egg som stivner, og saus som tykner er kjemiske eller fysiske forandringer. Sitronsyre, lecitin og lektin er kjemiske stoffer som finnes naturlig i mat, og ett av dem gjør oss syke hvis vi ikke koker det bort. Spørsmålet er hvilke stoffer og hvor mye, ikke om det er kjemi." },
    { grad: 5, sp: "Kokken skrev bare hva man skal *gjøre*. Beskriv en rett du kjenner på samme måte, med minst fire råvarer og uten å nevne navnet på noen av dem. La en medelev finne ut hva det er.", svar: "Eksempel: «Den gule: Riv den, bruk den til slutt. Den hvite: Elt med vann, la den vokse i en time. Den røde: Kok inn, stryk tynt. Alt i varmeste ovn til kanten er brun.» (Pizza.)" },
    { grad: 5, sp: "Ta stilling til hver linje på tavla. Hvilken konklusjon synes du er svakest, og hvilken undersøkelse ville styrket eller veltet den?", svar: "Den krokete er svakest. At vannet inneholder stivelse, utelukker reker, men ikke pasta, bønner eller andre ting. Man kunne smakt med vitnene, sett etter innkjøpslister, eller prøvd flere stivelsesrike råvarer som er krokete." }
  ] }
  ],
  sam: ["Bruning trenger tørr overflate og over ca. 140 °C. Vann stopper på 100 °C.", "Protein stivner av varme, og for mye varme klemmer ut saften. Ettervarmen gjør maten ferdig etter at den er tatt av.", "Stivelse sveller fra ca. 65 °C og må nesten koke for å tykne skikkelig. Skill melkornene i fett eller kald væske først.", "En emulgator, som lecitin i eggeplomme, holder fett og vann sammen.", "Fem morsauser er utgangspunktet for de fleste sauser. Kok inn uten lokk, og salt til slutt.", "Fisk er ferdig når den er matt og flaker seg. Kokt fisk skal trekke, ikke koke.", "Tørre bønner bløtlegges og kokes godt. Korn og belgvekster utfyller hverandre."] }
]);
}
