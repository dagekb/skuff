/* Naturfag 3: «Hvalen i kassene». Leo, Mira, Omar, Una og selen Selma hjelper konservator Ravna med å sette sammen skjelettet av en spekkhogger.
   Skjelettet er 6 meter langt og ligger i sju kasser i den gamle båthallen på Slippen. Det bygges litt for hvert kapittel, og i juni henger det under taket.
   Tre ting følger hele boka:
   - Byggeboka: bildet foran hvert kapittel viser hva som er på plass (BYGG). Knoklene på tegningen er talt: 52 ryggvirvler, 12 ribbein på hver side, 21 hånd- og
     fingerbein i luffa. De samme tallene står i tabellen i 1B. Endres det ene, må det andre endres.
   - Eska uten navn: to små knokler som ingen vet hvor hører hjemme. Det er hofteknoklene. Svaret kommer i 6A, og 5C gir det siste hintet. Ikke røp det før.
   - Selma, som er sel, og derfor ikke helt stoler på skjelettet av en spekkhogger.
   Først tegnesakene (hent() gir dem også til natur-3b.js … gjennom BOKER["natur-3"].v), så forsiden og kapittel 1.
   Tegnesakene lages først når boka åpnes, for tegn/folk.js lastes etter denne filen i nettleseren. */
{
const lag = () => {
const { S, P, C, E, R, G, lem, TX, EM, fig, klipp, person, selma, selhode, FOLK, hode, sky } = F.folk;
/* ---------- Ferdige tegninger inne i en scene ----------  x, y er øverste venstre hjørne, b er bredden */
const boksen = svg => /viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/.exec(svg).slice(1).map(Number);
const N = (svg, x, y, b, { speil = false, snu = 0 } = {}) => { const [, , vb, vh] = boksen(svg), h = b * vh / vb, s = svg.replace(/^<svg [^>]*?(viewBox="[^"]*")[^>]*>/, `<svg $1 x="0" y="0" width="${rd(b)}" height="${rd(h)}" overflow="hidden">`); return `<g transform="translate(${rd(x)} ${rd(y)})${snu ? ` rotate(${snu} ${rd(b / 2)} ${rd(h / 2)})` : ""}${speil ? ` translate(${rd(b)} 0) scale(-1 1)` : ""}">${s}</g>`; };
const plante = (id, x, y, b, o = {}) => N(F.plante(id, { bunn: false, ...o }).replace(/<\/defs><ellipse[^>]*\/><path[^>]*\/>/, "</defs>"), x - b / 2, y - b * 133 / 120, b, o);
const dyr = (id, x, y, b, o = {}) => { const s = F.dyr(id, { b, tett: true, skygge: false }), [, , vb, vh] = boksen(s); return N(s, x - b / 2, y - b * vh / vb + b * .012, b, { speil: o.snu }); };
const d = (id, o = {}) => F.dyr(id, { tett: true, ...o }), pl = (id, o = {}) => F.plante(id, o);
/* ---------- Småting ---------- */
const strek = (p, f = S, w = 3, x = "") => `<path d="${p}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
// Navnelapp med strek til det som får navn
const lapp = (x, y, t, til, { s = 23, a = "middle", f = S } = {}) => (til ? strek(`M${x} ${y - s * .36}L${til[0]} ${til[1]}`, S, 2.2) + C(til[0], til[1], 4, S, 0) : "") + String(t).split("\n").map((l, i) => `<text x="${x}" y="${rd(y + i * s * 1.1)}" font-size="${s}" font-weight="700" text-anchor="${a}" fill="${f}" stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke" font-family="Andika,'Baloo 2 Bok',sans-serif">${escT(l)}</text>`).join("");
let pnr = 0;
const pil = (x1, y1, x2, y2, f = "#e0672f", w = 9) => { const v = Math.atan2(y2 - y1, x2 - x1), k = w * 2.1, xs = x2 - Math.cos(v) * k, ys = y2 - Math.sin(v) * k, q = w * 1.5; return strek(`M${rd(x1)} ${rd(y1)}L${rd(xs)} ${rd(ys)}`, f, w, 'style="stroke-linecap:butt"') + `<path d="M${rd(x2)} ${rd(y2)}L${rd(xs - Math.sin(v) * q)} ${rd(ys + Math.cos(v) * q)}L${rd(xs + Math.sin(v) * q)} ${rd(ys - Math.cos(v) * q)}Z" fill="${f}"/>`; };
const kasse = (x, y, b, h, t = "", { f = "#c79a63", snu = 0 } = {}) => G(x, y, 1, R(-b / 2, -h, b, h, f, 3) + strek(`M${-b / 2 + 4} ${-h * .68}H${b / 2 - 4}M${-b / 2 + 4} ${-h * .34}H${b / 2 - 4}`, "#8f6636", 2.4) + strek(`M${-b / 2 + 9} ${-h + 3}V-3M${b / 2 - 9} ${-h + 3}V-3`, "#8f6636", 2.4) + (t ? R(-b * .27, -h * .72, b * .54, h * .42, "#fff8e8", 3, 1.8) + TX(0, -h * .5 + 8, t, { s: Math.min(26, b * .3) }) : ""), { snu });
/* ---------- Folkene, et år eldre ---------- */
const RAVNA = { hud: "#efc9a6", haar: "#3a2822", fris: "bob", genser: "#c8472f", bukse: "#33405e", sko: "#5b3b24", voksen: true };
const NY = { leo: { ...FOLK.leo, genser: "#e8a33a" }, mira: { ...FOLK.mira, genser: "#23877b", stripe: undefined }, omar: { ...FOLK.omar, genser: "#3f8f4c" }, una: { ...FOLK.una, genser: "#6b48c8", stripe: undefined }, ravna: RAVNA };
const p = (n, o = {}) => person(NY[n] || n, o), hd = (n, o = {}) => hode(NY[n] || FOLK[n], o);

/* ---------- Skjelettet av spekkhoggeren ----------  6 meter = 920 enheter, hodet mot venstre, snuten i (40, 160).
   paa: delene som er på plass (hode kjeve rygg ribbein luffer hofte), resten blir krittstrek når kritt er satt. kropp: omrisset av hvalen rundt */
const BEIN = "#f6ebcf", BEINM = "#dcc79a", BST = "#6b5330";
const rygg = (() => {   // 7 halsvirvler, 12 brystvirvler, 10 lendevirvler og 23 halevirvler: [x, y, bredde, høyde, tagg, slag]
  const v = []; let x = 178; const yv = q => 128 + 46 * Math.pow((q - 455) / (q < 455 ? 340 : 500), 2) * (q < 455 ? .55 : 1);
  const legg = (b, h, t, s) => { v.push([x + b / 2, yv(x + b / 2), b, h, t, s]); x += b; };
  for (let i = 0; i < 7; i++) legg(4, 20, 10 + i * 1.6, "hals"); for (let i = 0; i < 12; i++) legg(17, 19, 30 + i * 1.5, "bryst"); for (let i = 0; i < 10; i++) legg(20, 22, 47 - Math.abs(i - 4) * .7, "lende");
  for (let i = 0; i < 23; i++) legg(21 - i * .545, 22 - i * .66, Math.max(0, 41 - i * 3.1), "hale"); return v;
})();
const RIBB = [74, 100, 118, 128, 133, 134, 131, 126, 118, 108, 97, 84];
const bstrek = (q, w, f = BEIN) => `<path d="${q}" fill="none" stroke="${BST}" stroke-width="${w + 2.6}" stroke-linecap="round"/><path d="${q}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
const bform = (q, f = BEIN, w = 1.6) => `<path d="${q}" fill="${f}" stroke="${BST}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const RKROPP = "M24 172C20 150 44 128 78 112C150 78 250 58 340 52C372 50 398 48 420 44C446 14 470 -36 520 -62C508 -24 508 16 524 52C620 66 740 92 850 130C880 140 905 148 926 152C948 132 972 106 1008 96C1000 126 984 152 966 168C984 186 996 206 998 228C966 224 942 206 922 192C870 206 760 232 660 254C560 276 470 292 380 294C290 294 200 276 130 244C80 224 34 198 24 172Z";
const FINNE = "M230 240C228 282 238 330 260 366C278 396 304 414 324 408C344 400 342 368 332 336C320 300 304 268 292 238Z";
const HODE = "M4 74C18 62 48 56 72 48C84 40 88 14 106 8C124 6 140 22 144 42C148 52 154 60 152 70C148 80 138 82 130 82C130 92 124 98 114 96C108 88 98 86 88 88C80 94 74 92 66 88C46 88 22 88 6 86C0 84 0 78 4 74Z";
const KJEVE = "M4 98C2 92 8 90 16 92C40 96 64 96 84 92C98 88 108 86 118 92C126 98 124 114 116 122C104 130 84 126 68 120C44 114 14 108 4 98Z";
const tenner = [...Array(12)].map((_, i) => 9 + i * 5.3);
const luffe = (f = BEIN) => {   // skulderblad, overarm, to underarmsbein, håndrot og 21 hånd- og fingerbein: 2, 7, 5, 4 og 3 i de fem fingrene
  let u = bform("M243 238C238 224 226 204 218 184C236 164 280 160 304 178C300 200 280 224 264 240C258 246 246 246 243 238Z", f) + strek("M250 232C250 212 254 192 262 176", BEINM, 2.4) + bform("M240 226C230 224 220 226 214 218C222 212 232 214 238 218Z", f);
  u += bform("M243 244C250 238 264 238 268 246C268 254 272 262 276 268C272 278 258 282 250 278C250 268 244 254 243 244Z", f) + bform("M249 282C255 278 262 278 266 281C268 292 274 304 278 312C274 318 266 320 262 317C258 306 252 294 249 282Z", f) + bform("M269 280C274 276 281 274 286 277C290 288 298 298 302 305C300 310 292 313 288 312C282 302 274 292 269 280Z", f);
  u += [[268, 324, 5], [278, 319, 5], [288, 316, 4.6], [297, 312, 4.4], [276, 329, 4.6]].map(([x, y, r]) => C(x, y, r, f, 1.4, `style="stroke:${BST}"`)).join("");
  for (const [x, y, v, l] of [[266, 334, 92, [8, 6]], [274, 337, 66, [14, 13, 11, 10, 8, 7, 5]], [285, 328, 58, [14, 12, 10, 8, 6]], [294, 322, 50, [12, 9, 7, 5]], [302, 316, 38, [9, 7, 5]]]) { let a = x, b = y; const c = Math.cos(v * Math.PI / 180), s = Math.sin(v * Math.PI / 180); l.forEach((q, i) => { const w = Math.max(3.4, 7.4 - i * .6); u += `<rect x="0" y="${rd(-w / 2)}" width="${q - 1}" height="${rd(w)}" rx="2" fill="${f}" stroke="${BST}" stroke-width="1.3" transform="translate(${rd(a)} ${rd(b)}) rotate(${v})"/>`; a += c * (q + 1); b += s * (q + 1); }); }
  return u;
};
const ribbein = (bak, f) => RIBB.map((L, k) => { const [x, y] = rygg[7 + k], q = bak ? 7 : 0; return bstrek(`M${rd(x + q)} ${rd(y + 6)}C${rd(x - 9 + q)} ${rd(y + L * .32)} ${rd(x - 4 + q)} ${rd(y + L * .72)} ${rd(x + 24 + k * .9 + q)} ${rd(y + L)}`, bak ? 3.4 : 4.6, f || (bak ? BEINM : BEIN)); }).join("");
const virvler = (f = BEIN) => rygg.map(([x, y, b, h, t, s], i) => { const w = b / 2 - .7, H = h / 2; let u = ""; if (t > 3) { const l = s === "hale" ? .34 : s === "hals" ? .1 : .3, bw = Math.min(b * .5, 9); u += bform(`M${rd(x - bw * .5)} ${rd(y - H + 1)}L${rd(x - bw * .4 + t * l)} ${rd(y - H - t)}L${rd(x + bw * .5 + t * l)} ${rd(y - H - t + 1)}L${rd(x + bw * .8)} ${rd(y - H + 1)}Z`, f, 1.3); } if (s === "hale" && i > 30 && i < 45) { const q = 17 - (i - 31) * 1.1; u += bform(`M${rd(x - w * .3)} ${rd(y + H)}L${rd(x + w * .7)} ${rd(y + H + q)}L${rd(x + w)} ${rd(y + H)}Z`, f, 1.2); } return u + bform(`M${rd(x - w)} ${rd(y - H)}Q${rd(x)} ${rd(y - H + 2.4)} ${rd(x + w)} ${rd(y - H)}V${rd(y + H)}Q${rd(x)} ${rd(y + H - 2.4)} ${rd(x - w)} ${rd(y + H)}Z`, f, 1.3); }).join("");
const skallen = (f = BEIN) => G(36, 76, 1, bform(HODE, f) + bform("M92 60C96 44 112 34 126 42C132 52 126 66 112 70C102 72 92 70 92 60Z", BEINM, 1.3) + bform("M66 74C70 68 80 68 86 74C88 80 82 84 76 84C70 84 66 80 66 74Z", "#8d744a", 1.3) + strek("M10 76C30 68 52 64 70 60", BEINM, 2.2) + tenner.map(x => bform(`M${rd(x - 2.4)} 85L${rd(x + .4)} 98L${rd(x + 2.3)} 85Z`, "#fff", 1)).join(""));
const underkjeven = (f = BEIN) => G(36, 82, 1, tenner.map(x => bform(`M${rd(x + .5)} 98L${rd(x + 3.1)} 82L${rd(x + 5)} 98Z`, "#fff", 1)).join("") + bform(KJEVE, f) + strek("M20 100C44 106 66 108 84 106", BEINM, 2));
const hofte = (f = BEIN) => bstrek("M640 236C650 230 662 232 672 240", 5, f);
const kritt = (q, f, w = 2.2) => `<path d="${q}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 6"/>`;
const hval = ({ paa = ["hode", "kjeve", "rygg", "ribbein", "luffer", "hofte"], kritt: kr, kropp, farge = {} } = {}) => {
  const har = k => paa.includes(k), f = k => farge[k];
  let u = kropp ? `<path d="${FINNE}" fill="${kropp}" opacity=".5"/><path d="${RKROPP}" fill="${kropp}" opacity=".42" stroke="${kropp}" stroke-width="3"/>` : "";
  if (kr) u += kritt(RKROPP, kr, 3) + kritt(FINNE, kr, 2.6) + (har("hode") ? "" : G(36, 76, 1, kritt(HODE, kr))) + (har("kjeve") ? "" : G(36, 76, 1, kritt(KJEVE, kr))) + (har("rygg") ? "" : kritt("M178 138C300 108 460 110 600 122C740 134 860 160 955 176M178 156C300 130 460 134 600 146C740 158 860 176 955 182", kr)) + (har("ribbein") ? "" : RIBB.map((L, k) => { const [x, y] = rygg[7 + k]; return kritt(`M${rd(x)} ${rd(y + 14)}C${rd(x - 9)} ${rd(y + L * .32)} ${rd(x - 4)} ${rd(y + L * .72)} ${rd(x + 24 + k)} ${rd(y + L)}`, kr, 1.8); }).join(""));
  if (har("ribbein")) u += ribbein(true); if (har("rygg")) u += virvler(f("rygg")); if (har("ribbein")) u += ribbein(false, f("ribbein")); if (har("kjeve")) u += underkjeven(f("kjeve")); if (har("hode")) u += skallen(f("hode")); if (har("luffer")) u += luffe(f("luffer")); if (har("hofte")) u += hofte(f("hofte")); return u;
};
/* ---------- Den gamle båthallen på Slippen ----------  1000 x 620. trinn: hvor langt byggingen er kommet (1–7) */
const BYGG = { 1: [], 2: ["hode", "kjeve"], 3: ["hode", "kjeve", "rygg"], 5: ["hode", "kjeve", "rygg", "ribbein"], 6: ["hode", "kjeve", "rygg", "ribbein", "luffer"], 7: ["hode", "kjeve", "rygg", "ribbein", "luffer", "hofte"] };
const vindu = (x, y, aar) => { const [him, aas, mark] = { sommer: ["#bfe6f7", "#6fa56c", "#98c973"], host: ["#c9dbe6", "#c98f45", "#d8b45e"], vinter: ["#b5c8e6", "#dfe8f3", "#ffffff"], var: ["#c8ebfa", "#86bf6b", "#b5dd86"] }[aar]; return G(x, y, 1, R(0, 0, 150, 92, him, 3) + klipp(`<rect x="0" y="0" width="150" height="92"/>`, P("M-4 60L34 32L66 54L100 26L156 62V96H-4Z", aas, 0) + P("M-4 72Q70 56 156 74V96H-4Z", mark, 0) + (aar === "vinter" ? [[20, 20], [52, 36], [88, 14], [120, 40], [136, 18], [70, 60], [34, 50]].map(q => C(...q, 3, "#fff", 0)).join("") : aar === "sommer" || aar === "var" ? C(118, 20, 11, "#ffd23f", 0) : strek("M30 14l-6 14M60 24l-6 14M96 12l-6 14M124 26l-6 14", "#7fa9c4", 2.6))) + strek("M75 0V92M0 46H150", S, 5) + R(0, 0, 150, 92, "none", 3, 5)); };
const HX = 85, HY = 164, HS = .82, hx = x => HX + x * HS, hy = y => HY + y * HS;
const hall = (trinn, foran, { aar = "sommer", alt = "Den gamle båthallen på Slippen", bak = "", farge, stativ = true } = {}) => {
  const paa = BYGG[trinn], opp = trinn === 7;
  let u = `<rect width="1000" height="620" fill="#5d7f86"/>` + [...Array(21)].map((_, i) => strek(`M${i * 50 + 10} 0V446`, "#4c6b72", 2.4)).join("") + vindu(66, 34, aar) + vindu(664, 34, aar) + vindu(832, 34, aar);
  u += R(-10, -8, 1020, 26, "#8a6239", 0) + [250, 610].map(x => P(`M${x} 18L${x - 34} 56M${x} 18L${x + 34} 56`, "none", 0)).join("");
  u += `<rect y="446" width="1000" height="174" fill="#cfae7f"/><rect y="440" width="1000" height="10" fill="#7d5a35"/>` + [482, 524, 572].map(y => strek(`M0 ${y}H1000`, "#b7935f", 2.4)).join("") + strek("M140 450L90 482M420 450L400 482M700 450L716 482M900 450L936 482M250 482L200 524M560 482L560 524M820 482L860 524M100 524L30 572M380 524L350 572M700 524L726 572", "#b7935f", 2.4);
  if (opp) u += [110, 330, 560, 800].map(x => strek(`M${hx(x)} 18V${hy(x < 200 ? 90 : 118)}`, "#e8edf2", 3.4)).join("");
  else if (stativ && paa.length) u += [[110, 178], ...(paa.includes("rygg") ? [[470, 140], [790, 158]] : [])].map(([x, y]) => strek(`M${hx(x)} ${hy(y)}V456`, "#39424f", 7) + strek(`M${hx(x) - 34} 458H${hx(x) + 34}`, "#39424f", 7)).join("");
  return fig(1000, 620, u + bak + G(HX, HY, HS, hval({ paa, kritt: opp ? "" : "#ffffff", farge })) + foran, alt, 1000);
};
const eska = (x, y, s = 1) => G(x, y, s, R(-30, -26, 60, 26, "#d9b98a", 3) + R(-34, -36, 68, 12, "#c7a16c", 3) + TX(0, -6, "?", { s: 22 }));
const maaleband = (x1, y1, x2, y2) => strek(`M${x1} ${y1}L${x2} ${y2}`, S, 9) + strek(`M${x1} ${y1}L${x2} ${y2}`, "#ffd23f", 5.4) + C(x1, y1, 8, "#ffd23f", 2.4);
const blokka = (x, y, s = 1, snu = 0) => G(x, y, s, R(-15, -20, 30, 40, "#fffaf0", 3, 2.4) + strek("M-9 -8H9M-9 0H9M-9 8H4", "#8b93a5", 2) + R(-7, -25, 14, 8, "#8d93a8", 2, 2), { snu });
const hjelm = f => P("M-29 -9C-30 -42 30 -42 29 -9Z", f) + P("M-34 -9H34", "none", 5) + P("M-6 -34V-12M6 -34V-12", "none", 2);
const trinsa = (x, y, r = 15) => strek(`M${x} ${y - r - 12}V${y}`, "#39424f", 6) + C(x, y, r, "#7fa9d6") + C(x, y, 4, S, 0);
/* De store bildene foran kapitlene */
const bilde1 = () => hall(1, G(48, 600, .82, selma({ h: [46, -40], oye: "stor", munn: "o" })) + G(206, 588, .86, p("ravna", { h: [46, -120], v: [-40, -104], munn: "ler" })) + blokka(166, 498, 1, -8)
  + kasse(664, 596, 112, 84, "4") + kasse(784, 596, 112, 84, "5") + kasse(904, 596, 118, 84, "6") + kasse(720, 511, 108, 78, "2") + kasse(840, 511, 112, 78, "3") + kasse(786, 432, 104, 64, "1") + eska(890, 432, .9)
  + G(420, 598, .98, p("mira", { v: [-52, -96], h: [54, -92], munn: "ler" })) + maaleband(368, 504, 534, 504) + G(552, 598, .96, p("leo", { v: [-24, -96], h: [38, -124], munn: "o" })) + G(312, 604, .92, p("omar", { h: [40, -96], munn: "smil" })) + kasse(964, 512, 60, 60, "7"), { alt: "Den store hallen på Slippen. På veggen er en hval tegnet i full størrelse med kritt. Sju kasser og en liten eske står på gulvet, og barna måler og skriver." });
const bilde2 = () => hall(2, strek(`M${hx(116)} 40V${hy(84)}`, "#b98b4e", 5) + trinsa(hx(116), 42) + trinsa(700, 42) + strek(`M${hx(116)} 27H700M715 42L742 482`, "#b98b4e", 5) + G(56, 602, .82, selma({ munn: "skeptisk", v: [-30, -50] }))
  + G(742, 600, .98, p("una", { v: [-6, -122], h: [8, -98], munn: "ler", lue: "", })) + G(846, 596, .86, p("ravna", { v: [-54, -150], h: [34, -88], munn: "smil" })) + kasse(958, 598, 96, 74, "1") + G(300, 604, .94, p("omar", { v: [-34, -112], h: [34, -118], munn: "o" })) + G(560, 600, .96, p("leo", { v: [-28, -76], h: [42, -122], munn: "ler" })) + G(430, 600, .96, p("mira", { h: [30, -84], v: [-34, -80] })) + blokka(462, 512, .9, 6), { alt: "Hodet av hvalen heises på plass med tau og trinser. Una drar i tauet." });
const bilde3 = () => hall(3, G(54, 602, .82, selma({ munn: "o", oye: "stor" })) + G(300, 604, .94, p("omar", { v: [-36, -92], h: [40, -92], munn: "ler" })) + G(700, 588, 1, R(-80, -52, 160, 14, "#b98350", 3) + C(-54, -20, 19, "#3c3a52") + C(-54, -20, 7, "#dfe5ec") + C(54, -20, 19, "#3c3a52") + C(54, -20, 7, "#dfe5ec") + strek("M78 -46L118 -108H140", "#39424f", 7)) + kasse(676, 536, 86, 62, "4") + G(868, 600, .96, p("leo", { v: [-38, -100], h: [28, -70], munn: "ler" })) + G(452, 600, .96, p("mira", { h: [38, -100] })) + G(490, 500, 1, C(0, 0, 19, "#fff") + strek("M0 0V-11M0 0L7 5", S, 3) + R(-5, -29, 10, 9, "#8d93a8", 2, 2)) + G(566, 600, .94, p("una", { v: [-36, -78], h: [30, -76] })) + G(948, 330, 1, R(-17, -78, 34, 128, "#fff", 9) + strek("M0 -52V16", "#e24b3b", 7) + C(0, 26, 11, "#e24b3b", 2.4) + strek("M9 -58H14M9 -40H14M9 -22H14M9 -4H14", S, 2)), { aar: "host", alt: "Hodet og hele ryggraden er på plass. Leo triller en kasse på en tralle, og Mira tar tida." });
const bilde5 = () => hall(5, G(58, 602, .82, selma({ munn: "smil", lue: "#d8432a" })) + G(322, 604, .94, p("omar", { h: [40, -88], munn: "ler" })) + G(452, 598, .84, p("ravna", { v: [-36, -100], h: [44, -168], munn: "smil" })) + G(592, 600, .96, p("mira", { v: [-44, -112], h: [46, -112], munn: "o" })) + bstrek("M540 482C566 454 616 452 646 480", 8) + G(720, 600, .96, p("leo", { v: [-34, -84], h: [30, -80] })) + kasse(934, 600, 110, 78, "6") + eska(934, 522, .9) + G(828, 600, .94, p("una", { h: [54, -120], munn: "o", se: 3 })), { aar: "vinter", alt: "Det er vinter. Ribbeina er på plass. Una ser på den lille eska med spørsmålstegn." });
const bilde6 = () => hall(6, G(58, 602, .82, selma({ munn: "ler", v: [-46, -78] })) + N(F.bilde("skjelett", { anim: false }).replace(/<rect[^>]*fill="url[^>]*\/>/, ""), 800, 286, 200) + G(700, 600, .98, p("una", { v: [-34, -70], h: [70, -98], munn: "ler" })) + G(440, 600, .96, p("leo", { v: [-40, -128], h: [30, -76], munn: "ler" })) + G(566, 604, .94, p("omar", { h: [38, -100], munn: "smil" })), { aar: "var", alt: "Luffene er på plass. En modell av et menneskeskjelett står ved siden av hvalen, og Una sammenligner." });
return { hall, vindu, eska, maaleband, blokka, trinsa, hx, hy, bilde1, bilde2, bilde3, bilde5, bilde6, S, P, C, E, R, G, lem, TX, EM, fig, klipp, person, selma, selhode, FOLK, hode, sky, boksen, N, plante, dyr, d, pl, strek, lapp, pil, kasse, RAVNA, NY, p, hd, BEIN, BEINM, BST, rygg, RIBB, hval, luffe, skallen, underkjeven, hofte, bform, bstrek, kritt, RKROPP, FINNE };
};
let minne; const hent = () => minne || (minne = lag());
bok("natur-3", { navn: "Naturfag 3", under: "Hvalen i kassene", fag: ["natur"], trinn: 3, sett: ["natur-4"], tegn: ["folk", "kropp", "natur", "dyr", "stoff", "jord", "rom", "fysikk"], v: hent, om: "x", ord: {} }, () => { const { fig, hval, G } = hent(); return [{ navn: "x", laer: ["x"], del: [], sam: ["x"] }]; });
}
