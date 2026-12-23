/* Norsk 6: «Den sjette rollen». En gruppe på seks elever på 6. trinn finner et gammelt rollehefte under scenen i Folkets Hus i Dunfoss.
   Dunfoss, Folkets Hus, skuespillet, avisen, kraftverket og alle folkene er funnet på. Det som står om språk, teater, myter, bøker, forfattere og samisk navneskikk, er fakta.
   Et rollehefte har bare én rolles replikker, og foran hver av dem stikkordet: de siste ordene til den som snakker før.
   Heftet er rollen JENTA i «Da fossen tidde. Skuespill i fire akter av E. Lund» (1952). På siste side står det «4. akt», og under står ingenting.

   LØSNINGEN SKAL IKKE RØPES FØR KAPITTEL 8 (heller ikke i figur, alt-tekst, ordliste, kapittelnavn, fasit eller på baksiden):
   den sjette rollen er fossen selv. I 4. akt skulle dørene i bakveggen åpnes på stikkordet «Hør», og alle skulle lytte til den virkelige fossen. Luken ble stengt fire dager før planen, og da hadde «en av de medvirkende» mistet stemmen.

   Datoer. 1952: torsdag 11. des. luken stenges (planen var mandag 15.) · fredag 12. avis med avlysning · lørdag 13. skulle premieren ha vært · søndag 14. skriver Henning Krogh hjem til Danmark · mandag 15. avis med auksjonen lørdag.
   2027: mandag 27. sept. heftet · torsdag 30. sept. plakaten · tirsdag 5. okt. avisene · tirsdag 19. okt. Karin · uke 43 og 44 rollene · tirsdag 2. nov. Marja · mandag 8. nov. brevene · fredag 12. nov. bakteppet · mandag 15. nov. brevet · torsdag 18. nov. svaret · fredag 26. nov. premiere.
   Alder: Åsta (Jenta) var 12 i 1952 og er 87 i 2027. Karin var 9 i 1952 og er 84 i 2027.
   Elevene: Nayla (tegner), Eskil (lyd, bruker høreapparat), Wiktoria (språk, polsk hjemme), Teodor (vil bestemme, argumenterer), Oline (skriver replikker), Lamin (forteller). Læreren heter Ingvild. Oddvar har nøklene til huset.
   1952: Johan Moan (Nattvakten), Halfdan Brekke (Kjøpmannen), Anne Nilsen = Niillas Ánne (Gamla), Henning Krogh (Ingeniøren, dansk), Åsta Bakken (Jenta, skriver nynorsk i dag). Forfatteren er Elna Lund. Datteren Britta skriver svensk.
   Hvem kan ha mistet stemmen? Halfdan strykes i kapittel 3, Johan i 4, Anne i 6, Henning og Åsta i 7.
   Spor: heftet er helt, og det trekker bak bakteppet (1). «Publikum bes kle seg godt», og hvem spiller den sjette rollen (2). Avlysningen og nyheten om luken på samme side, huset ligger inntil elva (3). Karin: Elna Lund øvde med klokke i hånda, og faren ropte (4). Rollene (5). Marja: farmor hørte seg selv ute den kvelden (6). Åstas «kva døra bak scena er til» og Brittas brev (7).
   Tegnesakene her deles med norsk-6b.js … norsk-6i.js gjennom BOKER["norsk-6"].v. */
{
const TEPPE = "#8c1c2b", TEPPE2 = "#651020", GULL = "#e2ab3f", NATT = "#17223f", PAPP = "#cfa468", PAPP2 = "#a87b42", PAPIR = "#fbf3e0", SOT = "#221c28", VANN = "#8cc4e0", IS = "#dcecf7", TRE = "#7d5233", TRE2 = "#5c3a22", KANT = "#fff8e8";
const p6 = (d, f = "none", s = "", w = 2, x = "") => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"` : ""} ${x}/>`;
const c6 = (x, y, r, f, x2 = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}" ${x2}/>`;
const e6 = (x, y, a, b, f, x2 = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}" ${x2}/>`;
const r6 = (x, y, b, h, f, r = 0, x2 = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}" ${x2}/>`;
const g6 = (x, y, s, inni, x2 = "") => `<g transform="translate(${rd(x)} ${rd(y)}) scale(${Array.isArray(s) ? s.join(" ") : s})${x2}">${inni}</g>`;
const t6 = (x, y, t, { s = 15, a = "middle", f = SOT, v = 700, font = "", halo = "", kurs, ls } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${ls ? ` letter-spacing="${ls}"` : ""}${font ? ` font-family="${font}"` : ""}${kurs ? ` font-style="italic"` : ""}${halo ? ` stroke="${halo}" stroke-width="4" stroke-linejoin="round" paint-order="stroke"` : ""}>${escT(String(t))}</text>`;
const ark6 = (b, h, inni, maks, alt) => `<svg viewBox="0 0 ${b} ${h}" class="fig" style="max-width:${maks || b}px" ${alt ? `role="img" aria-label="${escT(alt)}"` : `aria-hidden="true"`}>${inni}</svg>`;
let nr6 = 0; const id6 = () => "no6" + (++nr6).toString(36);
const ton6 = (l, x = false) => { const i = id6(); return [`<linearGradient id="${i}" x1="0" y1="0" x2="${x ? 1 : 0}" y2="${x ? 0 : 1}">${l.map((c, k) => `<stop offset="${rd(k / (l.length - 1))}" stop-color="${c}"/>`).join("")}</linearGradient>`, `url(#${i})`]; };
const glod6 = (x, y, r, f = "#ffd98a", o = .75) => { const i = id6(); return `<radialGradient id="${i}"><stop offset="0" stop-color="${f}" stop-opacity="${o}"/><stop offset="1" stop-color="${f}" stop-opacity="0"/></radialGradient>` + c6(x, y, r, `url(#${i})`); };
const klipp6 = (form, inni) => { const i = id6(); return `<clipPath id="${i}">${form}</clipPath><g clip-path="url(#${i})">${inni}</g>`; };
const slump6 = n => { let a = n; return () => (a = (a * 9301 + 49297) % 233280) / 233280; };   // tilfeldige tall som blir like hver gang
const SERIF = "Georgia,'Source Serif 4',serif", SKRIV = "'Courier New',ui-monospace,monospace";

/* ---------- Scenen ---------- */
// Teppet og kanten rundt scenen. aapen: hvor stor del av bredden som er åpen
const scene6 = (bak, { b = 680, h = 340, aapen = .74, alt = "", lys = true, foran = "", kasse = false } = {}) => {
  const s = b * (1 - aapen) / 2, gulv = h - 62, [d, f] = ton6([TEPPE2, TEPPE, "#a8283a", TEPPE, TEPPE2], true), [d2, f2] = ton6(["#8a5b39", "#5d3a24"]);
  const side = (x0, snu) => { let g = `<path d="M0 0H${rd(s + 16)}C${rd(s - 2)} ${rd(gulv * .4)} ${rd(s + 10)} ${rd(gulv * .7)} ${rd(s - 6)} ${gulv + 8}H0Z" fill="${f}"/>`; for (let i = 1; i < 5; i++) g += p6(`M${rd(s * i / 4.600)} 0C${rd(s * i / 4.600 - 6)} ${rd(gulv * .4)} ${rd(s * i / 4.600 + 5)} ${rd(gulv * .7)} ${rd(s * i / 4.600 - 3)} ${gulv + 6}`, "none", "#4d0b18", 3, `opacity=".45"`); return g6(x0, 0, [snu, 1], g); };
  const kappe = Array.from({ length: 9 }, (_, i) => p6(`M${rd(b * i / 9)} 0H${rd(b * (i + 1) / 9)}V34Q${rd(b * (i + .5) / 9)} 62 ${rd(b * i / 9)} 34Z`, f) + p6(`M${rd(b * i / 9)} 34Q${rd(b * (i + .5) / 9)} 62 ${rd(b * (i + 1) / 9)} 34`, "none", GULL, 5)).join("");
  const lamper = lys ? Array.from({ length: 9 }, (_, i) => { const x = b * (i + .5) / 9; return kasse && i === 4 ? "" : p6(`M${rd(x - 13)} ${h - 40}a13 13 0 0 1 26 0Z`, GULL, "#8a6116", 1.500) + c6(x, h - 44, 4, "#fff6d2"); }).join("") : "";
  return ark6(b, h, d + d2 + klipp6(r6(0, 0, b, h, "#000", 10), r6(0, 0, b, h, NATT) + bak + p6(`M0 ${gulv}H${b}V${h}H0Z`, f2) + [0, 1, 2].map(i => p6(`M0 ${gulv + 10 + i * 12}H${b}`, "none", "#3f2614", 1.200, `opacity=".5"`)).join("") + foran + side(0, 1) + side(b, -1) + kappe + r6(0, h - 40, b, 40, TRE2) + r6(0, h - 42, b, 5, "#9a6a43") + lamper + (kasse ? kasse6(b / 2, h - 2) : "")), b, alt); };
// Sufflørkassa midt foran på scenen: en halvrund hette med åpning
const kasse6 = (x, y, s = 1, ansikt = false) => g6(x, y, s, p6("M-52 0V-26A52 40 0 0 1 52 -26V0Z", "#4a2c19", "#2f1a0e", 2) + p6("M-40 0V-24A40 30 0 0 1 40 -24V0Z", "#120c10") + (ansikt ? c6(-9, -20, 3.500, "#fff") + c6(9, -20, 3.500, "#fff") : ""));
// Papirdukkene som gruppa lager av papp. Føttene står i (0, 0), pinnen går ned under gulvet. Hvit klippekant rundt
const DUKKE6 = {
  Nattvakten: { form: p6("M-34 0L-26 -78Q-22 -98 0 -98Q22 -98 26 -78L34 0Z", "#2c4672") + p6("M24 -84L52 -46L42 -38L18 -66Z", "#2c4672") + c6(0, -116, 21, "#eec39c") + p6("M-24 -126Q-22 -150 0 -150Q22 -150 24 -126Z", "#1d3155") + r6(-30, -128, 60, 7, "#0f1c36", 3) + r6(39, -48, 17, 25, "#e2ab3f", 3), strek: p6("M0 -96V0", "none", "#1d3155", 2.500) + [-80, -60, -40].map(y => c6(-7, y, 3, GULL) + c6(7, y, 3, GULL)).join("") + p6("M-14 -106Q-7 -112 0 -107Q7 -112 14 -106Q7 -100 0 -104Q-7 -100 -14 -106Z", "#5d4a3a") + c6(-7, -119, 2.400, SOT) + c6(7, -119, 2.400, SOT) + c6(0, -139, 4.500, GULL) + r6(42, -42, 11, 14, "#fff6cf", 1) + p6("M42 -48Q47 -60 53 -48", "none", "#8a6116", 2) },
  "Kjøpmannen": { form: p6("M-36 0L-32 -76Q-28 -98 0 -98Q28 -98 32 -76L36 0Z", "#6d5237") + p6("M-30 -84L-50 -46L-38 -40L-20 -66Z", "#efe6d4") + p6("M30 -84L50 -46L38 -40L20 -66Z", "#efe6d4") + c6(0, -117, 22, "#e8b48e") + p6("M-22 -124Q-24 -140 -8 -138Q6 -146 22 -124Q8 -132 -22 -124Z", "#7b7480") + r6(30, -56, 26, 32, "#b98848", 2), strek: p6("M-22 -70H22L26 0H-26Z", "#fdfaf2") + p6("M-22 -70Q0 -92 22 -70", "none", "#fdfaf2", 4) + r6(-12, -46, 24, 15, "none", 2, `stroke="#c9bfae" stroke-width="2"`) + `<g fill="none" stroke="${SOT}" stroke-width="2"><circle cx="-8" cy="-119" r="6"/><circle cx="8" cy="-119" r="6"/><path d="M-2 -119h4"/></g>` + p6("M-7 -105Q0 -101 7 -105", "none", "#7a3b26", 2) + p6("M36 -46h14M36 -40h14", "none", "#6d4a1f", 2) },
  Gamla: { form: p6("M-38 0L-30 -62Q-26 -84 0 -84Q26 -84 30 -62L38 0Z", "#54663f") + p6("M-32 -40L-24 -76Q0 -94 24 -76L32 -40L0 -18Z", "#b3452f") + c6(0, -102, 20, "#e6bb98") + p6("M-22 -96Q-26 -128 0 -128Q26 -128 22 -96L15 -84Q20 -112 0 -114Q-20 -112 -15 -84Z", "#d8c7a4") + r6(36, -66, 6, 66, "#6b4427", 3), strek: p6("M-26 -46L0 -26L26 -46M-22 -60L0 -44L22 -60", "none", "#e9b7a3", 2.500, `stroke-dasharray="1 6"`) + c6(-6.500, -103, 2.200, SOT) + c6(6.500, -103, 2.200, SOT) + p6("M-6 -92Q0 -88 6 -92M-13 -97l-3 2M13 -97l3 2", "none", "#8a5a42", 1.800) + p6("M39 -66Q39 -80 28 -76", "none", "#6b4427", 5) },
  "Ingeniøren": { form: p6("M-32 0L-28 -80Q-24 -100 0 -100Q24 -100 28 -80L32 0Z", "#bfa27a") + c6(0, -119, 20, "#f0cba9") + p6("M-32 -128Q0 -136 32 -128L30 -123Q0 -131 -30 -123Z", "#5a4a3c") + p6("M-18 -130Q-18 -152 0 -150Q18 -152 18 -130Z", "#5a4a3c") + g6(30, -62, 1, r6(-46, -7, 84, 14, "#f7f3e6", 7), " rotate(-28)"), strek: p6("M0 -98L-10 -84L0 -70L10 -84Z", "#fdfaf2") + p6("M0 -92L-4 -72L0 -62L4 -72Z", "#8c1c2b") + p6("M0 -62V0", "none", "#8f7652", 2.500) + g6(30, -62, 1, p6("M-38 -3H30M-38 3H18", "none", "#5b8bb8", 1.800), " rotate(-28)") + c6(-7, -120, 2.300, SOT) + c6(7, -120, 2.300, SOT) + p6("M-6 -109Q0 -106 7 -110", "none", "#7a4a30", 2) + p6("M-9 -113Q0 -118 9 -113", "none", "#6b4a34", 3) },
  Jenta: { form: p6("M-28 0L-18 -52Q-16 -68 0 -68Q16 -68 18 -52L28 0Z", "#d2762c") + r6(-13, -4, 9, 12, "#3b2a22", 3) + r6(4, -4, 9, 12, "#3b2a22", 3) + c6(0, -86, 19, "#f3cfae") + p6("M-20 -84Q-22 -110 0 -110Q22 -110 20 -84Q12 -98 0 -98Q-12 -98 -20 -84Z", "#6b3f1f") + p6("M-18 -88Q-34 -78 -30 -52Q-22 -52 -20 -62Q-22 -76 -14 -84Z", "#6b3f1f") + p6("M18 -88Q34 -78 30 -52Q22 -52 20 -62Q22 -76 14 -84Z", "#6b3f1f"), strek: p6("M-30 -56h9M30 -56h-9", "none", "#8c1c2b", 5) + p6("M-10 -66Q0 -56 10 -66V-40H-10Z", "#fdfaf2") + c6(-6.500, -87, 2.300, SOT) + c6(6.500, -87, 2.300, SOT) + p6("M-5 -77Q0 -73 5 -77", "none", "#8a4a30", 2) + p6("M-24 -14H24", "none", "#f0b678", 3) }
};
const dukke6 = (navn, { x = 0, y = 0, s = 1, pinne = 46, snu = false, dus = false } = {}) => g6(x, y, [snu ? -s : s, s], (dus ? `<g opacity=".35">` : "<g>") + (pinne ? r6(-3.500, -30, 7, 30 + pinne, "#d9b98a", 3, `stroke="#8d6a3f" stroke-width="1.500"`) : "") + (navn === "tom" ? r6(-30, -130, 60, 122, "none", 14, `stroke="${KANT}" stroke-width="3" stroke-dasharray="7 7"`) + t6(0, -52, "?", { s: 46, f: KANT, v: 800 }) : `<g stroke="${KANT}" stroke-width="9" stroke-linejoin="round">${DUKKE6[navn].form}</g>${DUKKE6[navn].form}${DUKKE6[navn].strek}`) + "</g>");
const ROLLER6 = ["Nattvakten", "Kjøpmannen", "Gamla", "Ingeniøren", "Jenta"];

/* ---------- Papirer ---------- */
// En side i rolleheftet: [stikkord, replikk] eller en tekst som er en sceneanvisning. Vanlig HTML, så den kan leses på en telefon
const hefte6 = (rader, { akt = "", side = "" } = {}) => `<div style="max-width:31em;margin:0 auto;background:${PAPIR};color:#2b2330;border:1px solid #cdb98f;border-left:7px solid ${PAPP2};padding:.9em 1.1em;font-family:${SERIF};text-align:left;line-height:1.45">${akt ? `<div style="text-align:center;font-weight:700;letter-spacing:.12em;margin-bottom:.6em">${T(akt)}</div>` : ""}${rader.map(r => typeof r === "string" ? `<div style="font-style:italic;margin:.45em 0;color:#5a4c40">${T(r)}</div>` : `<div style="margin:.55em 0"><div style="text-align:right;color:#6d5f52;font-size:.92em">… ${T(r[0])}</div><div style="padding-left:.2em">${T(r[1])}</div></div>`).join("")}${side ? `<div style="text-align:center;font-size:.85em;color:#6d5f52;margin-top:.5em">${T(side)}</div>` : ""}</div>`;
// Setningsledd under hverandre: [["Eskil", "S"], ["fant", "V"]]. S subjekt, V verbal, O objekt, A adverbial, K konjunksjon, U subjunksjon, P preposisjon
const LEDDN = { S: ["subjekt", "bla"], V: ["verbal", "rod"], O: ["objekt", "gronn"], A: ["adverbial", "oransje"], K: ["konjunksjon", "bla"], U: ["subjunksjon", "lilla"], P: ["preposisjon", "gronn"], L: ["leddsetning", "lilla"], H: ["helsetning", "bla"], "": ["", ""] };
const ledd6 = l => `<div style="display:flex;flex-wrap:wrap;gap:.5em .8em;justify-content:center;font-family:var(--bhode);text-align:center">${l.map(([t, k, n]) => `<span style="display:inline-block"><span style="display:block;padding:0 .3em .1em;font-weight:650${k ? `;border-bottom:4px solid ${FARGE[LEDDN[k][1]]}` : ""}">${T(t)}</span><small style="color:var(--svak)">${n || LEDDN[k][0] || "&nbsp;"}</small></span>`).join("")}</div>`;
// Lydstripa: [[antall streker, styrke 0–1, navn], …]
const lyd6 = (l, { b = 640, h = 130, alt = "", farge = "#c23f1c" } = {}) => { const n = l.reduce((s, q) => s + q[0], 0), st = (b - 24) / n, r = slump6(7); let x = 12, g = r6(0, 0, b, h, "#fdf7ea", 8), m = h / 2 - 10; l.forEach(([k, v, t], i) => { const x0 = x; for (let j = 0; j < k; j++, x += st) { const u = Math.max(1.500, (h / 2 - 22) * v * (.45 + .55 * r())); g += r6(x, m - u, Math.max(1.600, st - 2), u * 2, v < .04 ? "#8d8494" : farge, 1.500); } if (i) g += p6(`M${rd(x0 - 1)} 8V${h - 26}`, "none", "#b9ab92", 1.500, `stroke-dasharray="3 4"`); if (t) g += t6((x0 + x) / 2, h - 8, t, { s: 20, v: 600 }); }); return ark6(b, h, g, b, alt); };
// Hvem kan ha mistet stemmen? strøket: { Navn: "hvorfor" }
const tavle6 = (o = {}) => [["Hvem", "Rollen", "Kan stemmen ha vært borte?"], ...[["Johan Moan", "Nattvakten"], ["Halfdan Brekke", "Kjøpmannen"], ["Anne Nilsen", "Gamla"], ["Henning Krogh", "Ingeniøren"], ["Åsta Bakken", "Jenta"]].map(([n, r]) => [n, r, o[n] ? "**Nei.** " + o[n] : "?"])];
// Huset sett fra siden, som om veggen var skåret bort. etter: bare i kapittel 8
const snitt6 = (etter = "") => { const b = 680, h = 300, L = (x, y, t, a = "middle") => t6(x, y, t, { s: 19, a, v: 650, halo: "#f6ead3" });
  return ark6(b, h, klipp6(r6(0, 0, b, h, "#000", 10), r6(0, 0, b, h, "#dfe9ee") + p6("M40 250V96L300 36L560 96V250Z", "#f6ead3", TRE2, 6) + p6("M22 104L300 34L578 104", "none", "#5b3427", 9) + r6(0, 250, b, 50, "#8b9c72") + r6(300, 206, 258, 44, "#b98a5c") + r6(300, 200, 258, 9, "#7d5233") + [70, 118, 166, 214].map(x => p6(`M${x} 249V226H${x + 24}V249M${x} 226V204`, "none", TEPPE, 6)).join("") + p6("M318 200V98", "none", TEPPE, 10) + p6("M318 98V72", "none", "#7a6a5a", 2) + kasse6(286, 206, .5) + r6(276, 206, 26, 34, "#3a2517") + (etter || p6("M508 200V92", "none", "#4f86a8", 7) + p6("M508 92V80", "none", "#7a6a5a", 2) + p6("M548 120q-10 8 -20 0t-20 0M548 142q-10 8 -20 0t-20 0M548 164q-10 8 -20 0t-20 0", "none", "#5f8fb0", 3, `opacity=".9"`)) + L(154, 190, "salen") + L(250, 284, "sufflørkassa") + p6("M268 270L284 244", "none", SOT, 2) + L(408, 160, "scenen") + L(440, 236, "under scenen") + (etter ? "" : L(620, 146, "elva") + p6("M584 156h70M584 156l9 -6M584 156l9 6", "none", SOT, 2, `transform="rotate(180 619 156)"`) + L(520, 284, "bakteppet") + p6("M516 270L509 205", "none", SOT, 2))), b, etter ? "Folkets Hus sett fra siden, slik gruppa forsto det til slutt" : "Folkets Hus sett fra siden: salen med stoler, sufflørkassa foran scenen, og bakteppet bakerst. Bak huset ligger elva."); };
const O = (grad, sp, svar, x = {}) => ({ grad, sp, svar, ...x });

/* ---------- Bildene i kapittel 1 og på forsiden ---------- */
const forside6 = () => scene6(glod6(340, 150, 190, "#ffe2a0", .55) + p6("M300 0L380 0L452 300H228Z", "#ffe9b5", "", 0, `opacity=".22"`) + dukke6("tom", { x: 340, y: 262, s: 1.150 }), { b: 680, h: 560, aapen: .8, kasse: true, foran: [["Nattvakten", 130, 420, 1.300], ["Gamla", 232, 444, 1.300], ["Ingeniøren", 448, 432, 1.300], ["Kjøpmannen", 552, 420, 1.300], ["Jenta", 340, 470, 1.300]].map(([n, x, y, s]) => dukke6(n, { x, y, s, pinne: 26 })).join(""), alt: "En scene med rødt teppe. Fem papirdukker på pinner står på gulvet. I lyset bak dem står en sjette pinne med bare et spørsmålstegn." });
const funnet6 = () => scene6(p6("M80 278V70H600V278Z", "#3a5870") + p6("M80 278V170L170 104L250 176L340 96L440 184L520 118L600 176V278Z", "#4e7389") + p6("M300 278Q330 210 318 160Q352 206 362 278Z", "#9cc6d8") + t6(490, 104, "malt bakteppe", { s: 13, f: "#dfeaf0", v: 600, kurs: true }), { kasse: true, foran: p6("M286 226h108v6h-108z", "#2a180d") + g6(340, 214, 1, g6(0, 0, 1, r6(-37, -52, 74, 56, "#b9b2a4", 3) + r6(-37, -52, 9, 56, "#8f887b", 2) + t6(5, -32, "Da fossen", { s: 10.500, font: SERIF }) + t6(5, -20, "tidde", { s: 10.500, font: SERIF }) + t6(5, -5, "JENTA", { s: 8.500, v: 800, ls: 1 }), " rotate(-7)")) + Array.from({ length: 22 }, (_, i) => { const r = slump6(i * 37 + 5); r(); return c6(250 + r() * 180, 120 + r() * 100, 1 + r() * 2, "#fff", `opacity="${rd(.25 + r() * .5)}"`); }).join(""), alt: "Scenen i Folkets Hus med et malt bakteppe av fjell og elv. Et grått hefte ligger midt på scenegulvet, over sufflørkassa." });
const bord6 = (plate, bein) => { const b = 640, h = 176, n = bein.length, w = 580 / n; return ark6(b, h, r6(10, 14, 620, 62, "#c23f1c", 8) + plate.map((t, i) => t6(320, plate.length > 1 ? 38 + i * 24 : 52, t, { s: 18, f: "#fff" })).join("") + bein.map((l, i) => { const x = 30 + i * w; return r6(x + 8, 76, w - 16, 92, "#f3d9c4", 6, `stroke="#c23f1c" stroke-width="2"`) + l.map((t, j) => t6(x + w / 2, 110 + j * 23, t, { s: 15.500, v: 600 })).join(""); }).join(""), 640, "Hovedbudskapet som bordplate, med støttepunktene som bein"); };
const kjede6 = l => F.flyt(l, { farger: ["bla", "gronn", "oransje", "rod", "lilla"] });

// Veggen i prøverommet i sammendragene: lappene er sporene fra kapittelet, og nederst står de fem fra 1952 med strek over dem som er sjekket
const vegg6 = (dato, lapper, strok) => { const b = 560, h = strok ? 268 : 134, w = 168, N = { "Halfdan": "Kjøpmannen", "Johan": "Nattvakten", "Anne": "Gamla", "Henning": "Ingeniøren", "Åsta": "Jenta" }; return ark6(b, h, r6(0, 0, b, h, TRE, 8) + r6(7, 7, b - 14, h - 14, "#d3a878", 4) + Array.from({ length: 60 }, (_, i) => c6(16 + (i * 97) % (b - 32), 16 + (i * 53) % (h - 32), 1.3, "#b98a58")).join("")
  + lapper.map((l, i) => g6(16 + i * 180 + w / 2, 66, 1, r6(-w / 2 + 3, -43, w, 92, "#8d6238", 2, `opacity=".35"`) + r6(-w / 2, -46, w, 92, ["#fff3b0", "#fdf8ea", "#d9ecf4"][i % 3], 2) + l.map((t, j) => t6(0, 7 + (j - (l.length - 1) / 2) * 22, t, { s: 16.5, v: 600, font: SKRIV })).join("") + c6(0, -40, 5, "#c23f1c"), ` rotate(${[-1.5, 1, -.8][i % 3]})`)).join("")
  + (strok ? Object.keys(N).map((n, i) => { const x = 62 + i * 109, ute = strok.includes(n); return g6(x, 256, 1, r6(-46, -128, 92, 122, "#fdf8ea", 3) + g6(0, -32, .56, `<g${ute ? ` opacity=".45"` : ""}>${dukke6(N[n], { pinne: 0 })}</g>`) + t6(0, -12, n, { s: 18.5 }) + (ute ? p6("M-34 -112L34 -36", "none", "#c23f1c", 5) : "")); }).join("") : "")
, 560, `Veggen i prøverommet ${dato}. Lapper: ${lapper.map(l => l.join(" ")).join(" · ")}${strok ? `. Strøket: ${strok.length ? strok.join(", ") : "ingen"}` : ""}`); };
const V = { vegg6, TEPPE, TEPPE2, GULL, NATT, PAPP, PAPP2, PAPIR, SOT, VANN, IS, TRE, TRE2, KANT, SERIF, SKRIV, p6, c6, e6, r6, g6, t6, ark6, ton6, glod6, klipp6, slump6, scene6, kasse6, dukke6, ROLLER6, hefte6, ledd6, lyd6, tavle6, snitt6, bord6, kjede6, id6, O };

bok("norsk-6", {
  navn: "Norsk 6", under: "Den sjette rollen", fag: ["lesing", "skriving"], trinn: 6, sett: ["norsk-7"],
  om: "Under scenen i Folkets Hus i Dunfoss ligger et rollehefte fra 1952. Det har alt det én person skulle si, og de siste ordene til dem som snakket før. På siste side står det «4. akt». Under står det ingenting.\n\nSeks elever på 6. trinn vil sette opp stykket. For å klare det må de lese plakater, aviser, dikt og brev på fire språk, intervjue dem som husker, og skrive det som mangler. Du er med hele veien.\n\nI boka lærer du å finne hovedbudskapet, skille fakta fra meninger, sjekke kilder og lese mellom linjene. Du skriver fortellinger, replikker, avsnitt, brev og nynorsk, og du lærer grammatikken og tegnsettingen som gjør at andre forstår deg. Oppgavene finnes i fem vanskelighetsgrader, og fasiten står bakerst.",
  ord: {
    adverbial: "Setningsleddet som forteller når, hvor, hvordan eller hvorfor: *i går, under scenen*.", akt: "En hoveddel av et skuespill. Mellom aktene går ofte teppet ned.", aktualitet: "At noe er nytt eller viktig akkurat nå.", anmeldelse: "En tekst som beskriver og vurderer for eksempel et teaterstykke, og begrunner meningen.", avsnitt: "En del av en tekst som handler om én ting.",
    bakteppe: "Et stort malt stoff som henger bakerst på scenen.", begrunnelse: "Svaret på hvorfor du mener noe.", besjeling: "Et språklig bilde der noe som ikke er levende, oppfører seg som et menneske: *vinden hvisker*.", bildetekst: "Teksten under et bilde. Den forklarer eller sier noe bildet ikke viser.", bindeord: "Ord som viser hvordan setninger hører sammen: *fordi, derfor, men, dessuten*.",
    dialekt: "Måten folk snakker på i et område.", dialog: "En samtale mellom to eller flere, i en tekst eller på en scene.", dialogtegn: "Tegnene « og » som viser hva noen sier.",
    emne: "Det en tekst handler om, sagt med ett eller noen få ord.", eventyr: "En gammel fortelling som alle vet er oppdiktet. Den skjer ofte «en gang» og har tretall og magi.",
    fabel: "En kort fortelling, ofte med dyr som snakker, som vil lære oss noe.", fakta: "Noe som kan sjekkes, og som viser seg å stemme.", "falske venner": "Ord som ligner på et norsk ord, men betyr noe annet i et nabospråk.", frampek: "Et lite hint om noe som skal skje senere.",
    griot: "En forteller og musiker i Vest-Afrika som husker historien til slekter og folk.",
    helsetning: "En setning som kan stå alene.", hovedbudskap: "Det viktigste forfatteren vil si med teksten.", hovedmål: "Den av de to skriftspråkene, bokmål eller nynorsk, som du skriver mest.",
    infinitiv: "Grunnformen av verbet, den som kan stå etter *å*: å lytte.", ingress: "Den korte innledningen rett under overskriften i en nyhet. Den sier det viktigste.", ironi: "Å si det motsatte av det man mener, slik at andre skal skjønne det.",
    joik: "Samisk sang. Man joiker noen eller noe, ikke *om* dem.",
    kilde: "Et sted eller en person vi får opplysninger fra.", klikkagn: "En overskrift som er laget for å få deg til å åpne saken, og som lover mer enn den holder.", konjunksjon: "Et ord som binder sammen like deler: *og, men, eller, for, så*.", korrektur: "Siste gjennomlesing, der du bare leter etter feil i rettskriving og tegn.",
    "ladde ord": "Ord som viser hva den som skriver, liker eller ikke liker: *rasere, perle*.", leddsetning: "En setning som er en del av en annen setning og ikke kan stå alene.", luke: "Her: porten som åpner og stenger for vannet i en demning.",
    metafor: "Et språklig bilde uten *som*: *Skolen er en maurtue.*", monolog: "Når én person snakker lenge alene.", moral: "Det en fortelling vil lære oss.", myte: "En gammel fortelling om guder og om hvorfor verden er blitt slik den er.",
    objekt: "Setningsleddet som handlingen går ut over: Eskil fant *heftet*.",
    parafrase: "Å si med egne ord det en annen har sagt eller skrevet.", personskildring: "En beskrivelse som viser hvordan en person er, ofte gjennom det personen gjør og sier.", portrettintervju: "Et intervju der målet er å bli kjent med personen, ikke bare å få vite noe.", premiere: "Første gang et stykke vises for publikum.", preposisjon: "Et ord som ofte viser hvor eller når noe er: *på, under, etter*.", presens: "Verbformen for nå: *lytter*.", "presens perfektum": "Har + verb: *har lyttet*.", preteritum: "Verbformen for det som skjedde før: *lyttet, fant*.", "preteritum perfektum": "Hadde + verb: *hadde lyttet*. Det som skjedde før noe annet i fortida.", pronomen: "Ord som står i stedet for navn på noen eller noe: *han, hun, den, de*.", påstand: "Noe noen sier er sant, men som må sjekkes eller begrunnes.",
    replikk: "Det en person sier i et skuespill eller en fortelling.", "retorisk spørsmål": "Et spørsmål man ikke venter svar på: *Er det for mye å be om?*", rim: "Ord som låter likt på slutten: *sand – vann*.", rollehefte: "Et hefte med bare én rolles replikker og stikkordene foran dem.", rytme: "Mønsteret av trykktunge og trykklette stavelser, takten i en tekst.",
    sagn: "En fortelling som er knyttet til et bestemt sted eller en person, og som folk har trodd på.", sammensatt: "Satt sammen av flere deler. En sammensatt tekst bruker for eksempel både ord, bilde og lyd.", sceneanvisning: "Tekst i et skuespill som ikke skal sies, men som forteller hva som skal skje på scenen.", sidemål: "Den av de to skriftspråkene som ikke er hovedmålet ditt.", sitat: "Det noen har sagt eller skrevet, gjengitt ord for ord.", sjanger: "En type tekst, for eksempel sagn, nyhet eller dikt.", skildring: "En beskrivelse som får leseren til å se, høre og kjenne.", standpunkt: "Det du mener i en sak.", stikkord: "Ett eller noen få ord som hjelper deg å huske. På teatret: de siste ordene før din egen replikk.", strofe: "En gruppe linjer i et dikt, et vers.", støttepunkt: "En forklaring, et eksempel eller et tall som støtter hovedbudskapet.", støttesetning: "En setning i et avsnitt som forklarer eller viser det temasetningen sier.", subjekt: "Setningsleddet som gjør noe eller er noe: *Eskil* fant heftet.", subjunksjon: "Et ord som innleder en leddsetning: *fordi, når, hvis, at*.", sufflør: "Den som sitter skjult og hvisker replikken når en skuespiller har glemt den.", synsvinkel: "Hvem vi følger i en fortelling, og hvor mye vi får vite.",
    "argumenterende tekst": "En tekst som skal få noen til å mene eller gjøre noe, og som begrunner det.", avslutning: "Det siste i en tekst. Den kan oppsummere, oppfordre eller knytte tilbake til starten.", innledning: "Starten på en tekst. Den skal vise hva teksten handler om, og gi lyst til å lese videre.", fornorsking: "Politikken som gikk ut på at samer, kvener og andre skulle slutte å bruke språket og kulturen sin og bli mest mulig norske.", muntlig: "Det som blir sagt eller fortalt, ikke skrevet.", nabospråk: "Språk som ligner så mye på hverandre at vi kan forstå dem: norsk, svensk og dansk.", oppfølgingsspørsmål: "Et nytt spørsmål som bygger på det den andre nettopp svarte.", presentasjon: "En tekst som blir framført for noen, gjerne med stikkord og bilder.", scenebilde: "Alt publikum ser på scenen i et bestemt øyeblikk.", "skarre-r": "En r som lages bak i munnen, ved drøvelen.", skriftspråk: "En måte å skrive et språk på, med felles regler. Bokmål og nynorsk er skriftspråk.", stød: "Et lite knekk i stemmen i mange danske ord.", tilbakemelding: "Det du sier eller skriver til noen for å hjelpe dem å gjøre teksten bedre.", tonefall: "Melodien i det vi sier. På norsk og svensk kan den skille ord.", verdi: "Noe mennesker synes er viktig, for eksempel ærlighet, frihet eller fellesskap.",
    tekstbinding: "Alt som knytter setningene i en tekst sammen.", tema: "Det en fortelling egentlig handler om, under handlingen: *mot, å høre til*.", temasetning: "Setningen som sier hva avsnittet handler om. Den står ofte først.", tidslinje: "En linje som viser hva som skjedde når.", tunnel: "Her: gangen gjennom fjellet som vannet renner i.",
    vendepunkt: "Stedet i en fortelling der alt snur.", verbal: "Setningsleddet som sier hva som skjer: *fant, har funnet*.", vinkel: "Siden av en sak man velger å vise fram."
  },
  forside: forside6
}, () => [
  {
    navn: "Under scenegulvet", f: funnet6(),
    laer: ["å finne hovedbudskapet og støttepunktene i en tekst", "å se hva småordene i en tekst peker på", "å skille årsak og virkning", "å finne objekt og adverbial i en setning"],
    inn: [
      { les: "Logg nr. 1, mandag 27. september 2027", av: "Ført av Nayla", tekst: `Klokka 12.10 krøp Eskil ned i et hull i scenegulvet. Klokka 12.14 kom han opp igjen med støv i øyenbrynene og et hefte i hånda.

Hullet heter sufflørkassa. Det visste vi ikke da. Vi var i Folkets Hus for å måle scenen, for i november skal 6. trinn sette opp et stykke der, på et ekte teater med rød fløyel, vippestoler og sytti år gammelt støv. Oddvar, som har nøklene, sier at huset ligger med ryggen mot elva fordi tomta var billigst der.

«Er det verdt noe?» spurte Teodor.

Heftet var grått, mykt i hjørnene og sydd med tråd. Utenpå sto det: **Da fossen tidde. Skuespill i fire akter av E. Lund.** Så kom et årstall, 1952, og med større bokstaver: **JENTA**.

Ingvild, som er læreren vår, holdt det som om det var en fugleunge. «Dette er en rolle», sa hun. «Ikke hele stykket. Bare det én person skal si.»

Hun bladde til siste side. Der sto det 4. AKT. Under sto det ingenting.

«Noen har revet ut slutten», sa Teodor.

«Nei», sa jeg. Jeg tegner hele dagen, så jeg legger merke til papir. «Tråden er hel, og ingen sider mangler. Noen har skrevet *4. akt*, og så har de ikke skrevet mer.»

Da ble det stille. Det trakk kaldt fra bakteppet, og jeg fikk gåsehud på armene. Det var trekken, sa jeg til de andre.` },
      `Stedet heter Dunfoss, og gruppa er seks elever på 6. trinn. **Nayla** tegner. **Eskil** styrer lyden. **Wiktoria** samler på ord. **Teodor** vil gjerne bestemme. **Oline** skriver replikker, også til folk som ikke har bedt om det. **Lamin** forteller, og han er ikke ferdig før du har glemt hva klokka er.

Du får lese det de fant, i den rekkefølgen de fant det. Underveis lærer du det du trenger for å lese og skrive som dem. Hvert kapittel åpner med en tekst fra gruppa, og de skriver på svært ulike måter. Legg merke til det.`,
      { f: hefte6([["det kommer en hva?", "En ingeniør!"], ["en kjører?", "Ikke en kjører. En **ingeniør**! Han skal bygge en tunnel."], ["et hotell?", "Tunnel!"], ["ingen i denne bygda som lytter.", "*(for seg selv)* Nei. Det er ingen som kan."]], { akt: "1. AKT", side: "– 2 –" }), t: "Den første siden med replikker. Ordene til høyre er **stikkordene**: slutten på det en annen sier. Når du hører dem, er det din tur." },
      { tenk: "Du ser bare det Jenta sier, og de siste ordene til dem som snakker før. Hva tror du er i veien i denne bygda, siden folk hører «kjører» og «hotell»? Finn minst to mulige forklaringer.", svar: "Flere svar er mulige: Det kan være bråk der de snakker, folk kan stå langt fra hverandre, noen kan høre dårlig, eller de hører rett og slett ikke etter. Ta vare på svaret ditt til senere." },
      { f: snitt6(), t: "Folkets Hus slik Nayla tegnet det, med den ene veggen skåret bort. **Suffløren** satt i kassa foran scenen og hvisket når noen glemte teksten sin. De bølgete strekene viser hvor det trakk." }
    ],
    del: [
      {
        navn: "Hva er det egentlig teksten vil si?", ferd: ["l6-hovedbudskap"], antall: [1, 0, 1, 0, 1],
        inn: [
          `Ingvild fant en tekst om rollehefter, og gruppa leste den på hvert sitt sted i salen. Etterpå spurte hun hva den handlet om. «Teater», sa Teodor. «At rolle betyr rull», sa Lamin. «At folk er tyver», sa Oline. Alle tre hadde lest den samme teksten, og ingen hadde svart på det Ingvild lurte på.`,
          { les: "Bare det du selv skal si", tekst: `Når skuespillere øver i dag, har de hele stykket foran seg. Slik har det ikke alltid vært. I England for fire hundre år siden fikk hver skuespiller som regel bare sine egne replikker. Foran hver replikk sto de siste ordene til den som snakket før. Resten måtte man vente med til man hørte det.

Det var fornuftig. Alt måtte skrives av for hånd, og det tok mye kortere tid å kopiere én rolle enn et helt stykke. Teatrene var dessuten redde for tyver. Når ingen hadde hele teksten, kunne heller ingen selge den til et teater lenger nede i gata.

Men ordningen gjorde også noe med skuespillerne. Den som ikke vet hva de andre skal si, er nødt til å høre etter. Gikk du glipp av stikkordet ditt, sto alle og ventet på deg.

Til og med ordet *rolle* minner om dette. Det kommer av at replikkene sto på en rull med papir.` },
          `Teodor svarte med ett ord. Det er **emnet**: hva teksten handler om. **Hovedbudskapet** er noe annet. Det er det forfatteren vil *si* om emnet, og derfor må det være en hel setning.`,
          { regel: "**Emne:** ett eller noen få ord. *Rollehefter.*\n\n**Hovedbudskap:** en hel setning om emnet. *At skuespillerne bare fikk sin egen rolle, var praktisk, og det gjorde dem til gode lyttere.*\n\n**Støttepunkter:** forklaringene, eksemplene og tallene som får oss til å tro på hovedbudskapet." },
          { f: bord6(["Å få bare sin egen rolle var praktisk", "og gjorde skuespillerne til gode lyttere"], [["Mindre", "å skrive av"], ["Vanskeligere", "å stjele stykket"], ["Alle måtte vente", "på stikkordet"]]), t: "Hovedbudskapet er bordplata. Støttepunktene er beina. Tar du bort et bein, blir bordet ustøtt. Tar du bort plata, har du bare tre løse bein." },
          `### Slik leter du
1. Les overskriften, første avsnitt og siste avsnitt en gang til. Der gjemmer det viktigste seg ofte.
2. Spør: *Hvis forfatteren bare fikk si én setning, hvilken ville det vært?*
3. Prøv setningen mot *hvert* avsnitt. Passer den til alle, har du trolig funnet den. Passer den bare til ett, har du funnet et støttepunkt eller en detalj.

Lamin hadde funnet noe sant og artig: At *rolle* kommer av en rull. Men prøv det mot andre avsnitt. Der står det om avskrift og tyver og ingenting om ruller. Altså er det en detalj, selv om det var den han husket best.`,
          { eks: "Oline foreslår dette hovedbudskapet: *Teatrene var redde for tyver.* Er det riktig?", los: ["Prøv det mot avsnitt 1. Der står det at skuespillerne bare fikk sine egne replikker. Ingen tyver.", "Prøv det mot avsnitt 2. Her passer det, men bare til halve avsnittet.", "Prøv det mot avsnitt 3. Der handler det om å høre etter. Ingen tyver der heller.", "Tyvene er altså et **støttepunkt**. De er én av grunnene til at ordningen var fornuftig."] },
          { feil: "Mange tror at hovedbudskapet alltid står som en ferdig setning et sted i teksten.", rett: "Av og til gjør det det. Men ofte må du lage setningen selv, av det avsnittene har til felles. Da er det lurt å bruke egne ord, for da merker du om du har forstått." },
          { gjor: "Spør en voksen hva den siste artikkelen de leste, handlet om. Svarer de med ett ord, har du fått emnet. Spør en gang til: «Men hva ville den *si* om det?»", navn: "Prøv på en voksen" }
        ],
        oppg: [
          O(1, "Emne eller hovedbudskap?\n\na) Sufflører\n\nb) En god sufflør merkes ikke av publikum.\n\nc) Folkets Hus i Dunfoss", "a) emne b) hovedbudskap c) emne"),
          O(2, "Les: *Oddvar har tre nøkler til huset. Den ene går til kjelleren og passer ikke lenger. Den andre går til hoveddøra. Den tredje har han båret på i førti år uten å vite hva den er til. «Jeg kaster den ikke», sier han. «Den dagen jeg gjør det, finner vi låsen.»*\n\nHva er hovedbudskapet? a) Gamle nøkler blir fort ødelagt. b) Det kan lønne seg å ta vare på noe selv om du ikke vet hva det skal brukes til. c) Folk bør ha bare én nøkkel. d) Kjellere bør holdes låst.", "b)"),
          O(3, "Skriv ett støttepunkt til hovedbudskapet *Folkets Hus er verdt å ta vare på*. Bruk noe Nayla skriver i loggen.", "Eksempler: Det har en ekte scene med rødt teppe og sufflørkasse. Det har gamle ting ingen har sett på i 75 år. Skolen trenger et sted å vise stykket.", { linjer: 2 }),
          O(4, "Skriv en ny overskrift til «Bare det du selv skal si». Den skal røpe hovedbudskapet, ikke bare emnet.", "Eksempler: «Halv tekst ga hele ører», «Uten manus måtte de lytte». Du vurderer selv: Passer overskriften til alle avsnittene?", { linjer: 2 }),
          O(5, "To elever er uenige. Den ene mener at hovedbudskapet i teksten er *at det var dyrt å skrive av tekster*. Den andre mener det er *at skuespillere før i tida var bedre til å lytte*. Hvem er nærmest, og hva mangler begge?", "Begge har tatt fatt i ett av avsnittene. Den første ser bare det praktiske (avsnitt 2), den andre bare virkningen (avsnitt 3). Et hovedbudskap må dekke begge: Ordningen var praktisk, og den fikk skuespillerne til å lytte. Teksten sier heller ikke at de var *bedre* enn skuespillere i dag.", { linjer: 5 })
        ]
      },
      {
        navn: "Småordene som holder teksten sammen", ferd: ["l6-tekstbinding"], antall: [1, 1, 1, 1, 1],
        inn: [
          `På side 5 i heftet, midt i 2. akt, står dette:`,
          { f: hefte6(["(I butikken. Ingeniøren har rullet ut tegningen sin på disken.)", ["og så blir det lys i alle hus.", "Om natta også?"], ["det er jo bare en foss.", "Har De spurt **den**?"], ["Hvem i all verden skulle jeg spørre?", "*(peker, men sier ingenting)*"]], { akt: "2. AKT", side: "– 5 –" }) },
          `Wiktoria stoppet ved ett ord. «*Den*», sa hun. «Har De spurt *den*. Hvem er den?»

De som satt i salen i gamle dager, trengte ikke lure. De hadde nettopp hørt Ingeniøren si «det er jo bare en foss». *Den* peker bakover, på fossen. Slike småord er som kroker. De henger fast i noe som er sagt før, og på den måten blir løse setninger til én tekst. Det kalles **tekstbinding**.

(*De* med stor D er for øvrig en høflig måte å si *du* på. Slik snakket man til fremmede voksne i 1952.)

### Ord som peker bakover
Vil du finne ut hva et småord peker på, bytter du det ut med det du tror det er. Gir setningen fortsatt mening, har du funnet kroken: *Har De spurt **fossen**?*`,
          { tab: [["Ordet", "Kan peke på", "Eksempel"], ["han, hun, hen, de", "folk", "Eskil fant heftet. **Han** var støvete."], ["den, det", "en ting eller et dyr", "Heftet er grått. **Det** er sydd med tråd."], ["der, da", "et sted eller en tid", "Han krøp ned i kassa. **Der** lå heftet."], ["dette, det, slik", "en hel setning", "Siste side var tom. **Dette** forsto ingen."]] },
          `Den siste raden er viktig. *Dette* i «Dette forsto ingen» peker ikke på *siden*. Det peker på *at siden var tom*. Når *dette* eller *det* står først i en setning, bør du alltid prøve å bytte det ut med «at …».

### Ord som viser veien
**Bindeord** peker også, men på en annen måte. De forteller hva slags sammenheng som kommer nå.`,
          { tab: [["Det kommer …", "Bindeord", "Eksempel"], ["mer av det samme", "og, også, dessuten, i tillegg", "Heftet var støvete. **Dessuten** luktet det mus."], ["en motsetning", "men, likevel, derimot", "Heftet var gammelt. **Likevel** var tråden hel."], ["en årsak eller en følge", "fordi, derfor, dermed", "Tråden var hel. **Derfor** mangler ingen sider."], ["en ny tid", "så, etterpå, mens", "Vi leste. **Etterpå** ble det stille."]] },
          { eks: "Hva peker de uthevede ordene på? *Nayla ga heftet til Oline. **Hun** leste siste side to ganger. **Det** hjalp ikke.*", los: ["*Hun* kan være Nayla eller Oline. Begge er nevnt. Hvem er det naturlig at leser? Den som nettopp **fikk** heftet: Oline.", "*Det* er ikke heftet. Prøv: «*At hun leste siste side to ganger*, hjalp ikke.» Da gir setningen mening. *Det* peker på hele setningen foran.", "Setning 1 kunne vært tydeligere. Skriver du den selv, kan du bytte *Hun* med *Oline*. Da slipper leseren å gjette."] },
          { feil: "Mange tror at *den* og *hun* alltid peker på det siste ordet av riktig slag.", rett: "Det gjør de ofte, men ikke alltid. «Oline skjelte ut Nayla fordi hun hadde sølt på heftet.» Her er det Nayla som har sølt, for det er hun som får kjeft. «Oline sa unnskyld til Nayla fordi hun hadde sølt.» Nå er det Oline. Det er *meningen* som avgjør." },
          `I et rollehefte blir dette spennende. Småordene peker bakover på replikker vi *ikke* har. Hver *den*, *det* og *han* er dermed et spor etter noe som er borte. Slik begynte gruppa å finne ut hva de andre på scenen hadde sagt.`
        ],
        oppg: [
          O(1, "Hva peker det uthevede ordet på?\n\na) Teodor lånte en lommelykt. **Den** virket ikke.\n\nb) Vi satte oss på første rad. **Der** var stolene hardest.", "a) lommelykta b) på første rad"),
          O(2, "Velg det bindeordet som passer, og skriv setningene: *likevel, derfor, dessuten*.\n\na) Det var mørkt under scenen. … tok Eskil med lykt.\n\nb) Lykta var svak. … fant han heftet.\n\nc) Han fant heftet. … fant han en gammel fyrstikkeske.", "a) Derfor tok Eskil med lykt. b) Likevel fant han heftet. c) Dessuten fant han en gammel fyrstikkeske.", { linjer: 3 }),
          O(3, "«Oddvar lette etter lysbryteren i ti minutter. Det gjorde ham sur.» Hva peker *det* på? Skriv setningen om uten ordet *det*.", "På hele den første setningen: at han måtte lete så lenge. Eksempel: At Oddvar måtte lete etter lysbryteren i ti minutter, gjorde ham sur.", { linjer: 2 }),
          O(4, "I 1. akt sier noen «ingen i denne bygda som lytter», og Jenta svarer: «Nei. Det er ingen som **kan**.» Skriv hele replikken den andre kan ha sagt før stikkordet. Den skal passe med svaret til Jenta.", "Eksempel: «Jeg roper og roper, men det er visst ingen i denne bygda som lytter.» Replikken må slutte med stikkordet, for ellers vet ikke den som spiller Jenta når det er hennes tur.", { linjer: 3 }),
          O(5, "Denne teksten mangler all tekstbinding: *Lamin mistet mobilen. Lamin mistet mobilen under scenen. Lamin var redd for å krype under scenen. Lamin krøp under scenen. Lamin fant mobilen. Mobilen ringte.* Skriv den på nytt med ord som peker, og med minst tre bindeord. Du kan slå sammen setninger.", "Eksempel: Lamin mistet mobilen under scenen. Han var redd for å krype inn dit, men han gjorde det likevel. Akkurat da han fant den, ringte den.", { linjer: 5 })
        ]
      },
      {
        navn: "Hvorfor skjedde det?", ferd: ["l6-arsak"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Dunfoss heter Dunfoss, men ingen i gruppa har noen gang hørt en foss der. «Det er bare et navn», sa Teodor. Da tok Oddvar dem med rundt hjørnet på Folkets Hus og pekte. På den andre siden av elva reiser det seg en tørr, svart fjellvegg med litt mose på. Den er tretti meter høy.

«Det der», sa Oddvar, «er fossen.»`,
          { les: "Hvor ble det av fossen?", tekst: `For å lage strøm av vann trenger man fall. Jo lenger ned vannet stuper, desto mer kraft gir det. Derfor er en foss et godt sted for et kraftverk.

Men vannet kan ikke falle fritt utfor fjellet og drive en turbin samtidig. Ingeniørene bygger derfor en demning ovenfor fossen. Der samles vannet, og så ledes det inn i en tunnel i fjellet. Nederst i tunnelen treffer vannet turbinen med stor fart, slik at den snurrer og lager strøm. Etterpå renner vannet ut i elva igjen, langt nedenfor fossen.

Resultatet er at det blir lite eller ikke noe vann igjen i det gamle fossefallet. Noen steder i Norge har kraftverkene plikt til å slippe litt vann i elva hele året. Andre steder slippes vannet bare til bestemte tider. Mardalsfossen i Møre og Romsdal har for eksempel vann om sommeren, fra 20. juni til 20. august.` },
          `Teksten er full av **årsaker** og **virkninger**. Årsaken er grunnen til at noe skjer. Virkningen er det som skjer på grunn av det. I virkeligheten kommer årsaken alltid først. I en setning kan de stå i hvilken rekkefølge du vil, og da er det bindeordet som viser hva som er hva.`,
          { regel: "**Fordi** og **siden** står foran *årsaken*: Fossen er tørr *fordi vannet går i en tunnel*.\n\n**Derfor**, **dermed** og **slik at** står foran *virkningen*: Vannet går i en tunnel. *Derfor er fossen tørr*.\n\nEr du i tvil, spør: «Hvorfor?» Svaret er årsaken." },
          { f: kjede6(["Folk ville ha elektrisk lys", "Det ble bygd en demning", "Vannet ble ledet inn i en tunnel", "Fossen ble tørr"]), t: "En kjede. Demningen er *virkningen* av at folk ville ha lys, og samtidig *årsaken* til at vannet kunne ledes bort." },
          `### Samtidig er ikke det samme som derfor
Dagen etter funnet begynte det å dryppe fra taket i Folkets Hus. Teodor hadde svaret klart: «Det er heftet. Vi har vekket noe.»

Han laget en årsak av to ting som bare skjedde **samtidig**. Det er en av de vanligste tankefeilene som finnes, og avisene er fulle av den. Når to ting følges ad, kan det være

- at den ene er årsaken til den andre
- at de har en *felles* årsak: Når det selges mye is, er det mange som bader, men det er varmen som gir begge deler
- at det er en ren tilfeldighet

Spør derfor: *Hvordan* skulle det ene ha ført til det andre? Et hefte kan ikke lage hull i et tak. Regnet som kom natt til tirsdag, kan det.`,
          { eks: "«Eskil hører bedre når han sitter nær scenen. I går satt han nær scenen, og da falt et lysstativ ned. Han bør derfor sitte lenger bak.» Hva er galt med ordet *derfor* her?", los: ["Finn påstanden om årsak: At Eskil satt nær scenen, skal ha ført til at stativet falt.", "Spør *hvordan*. Eskil satt i salen og rørte ikke stativet. De to tingene skjedde bare samtidig.", "Finn en bedre årsak: Stativet kan ha vært dårlig festet.", "Skriv det riktig: «Stativet falt fordi en skrue var løs. Derfor må vi sjekke alle stativene.» Nå viser *derfor* fram en virkning som henger på greip."] },
          { feil: "Mange tror at det som står først i setningen, alltid er årsaken.", rett: "«Gulvet er vått *fordi* taket lekker.» Her står virkningen først. Se på bindeordet, ikke på rekkefølgen." },
          { visste: "Teaterfolk har mange slike «årsaker». Noen mener for eksempel at det gir ulykke å plystre på scenen. En vanlig forklaring er at sceneteppene i gamle dager ble styrt med tau av folk som ga hverandre signaler ved å plystre. Plystret du, risikerte du å få et bakteppe i hodet. Om det virkelig er opphavet, er det ingen som vet sikkert." }
        ],
        oppg: [
          O(1, "Finn årsaken i hver setning.\n\na) Heftet var støvete fordi det hadde ligget under scenen i 75 år.\n\nb) Det trakk kaldt, og derfor tok Nayla på seg jakka.", "a) at det hadde ligget under scenen i 75 år b) at det trakk kaldt"),
          O(2, "Lag to setninger av disse opplysningene, én med *fordi* og én med *derfor*: *Trappa er bratt. Oddvar holder i rekkverket.*", "Oddvar holder i rekkverket fordi trappa er bratt. Trappa er bratt. Derfor holder Oddvar i rekkverket.", { linjer: 2 }),
          O(3, "Bruk teksten «Hvor ble det av fossen?». Sett i riktig rekkefølge: *turbinen snurrer – vannet samles bak demningen – det blir strøm – vannet renner gjennom tunnelen*.", "vannet samles bak demningen → vannet renner gjennom tunnelen → turbinen snurrer → det blir strøm", { linjer: 2 }),
          O(4, "«Alle som har spilt Jenta, har senere fått gode karakterer. Vil du gjøre det bra på skolen, bør du altså spille Jenta.» Finn feilen, og foreslå en felles årsak.", "Vi vet ikke at rollen er årsaken. En felles årsak kan være at de som får rollen, allerede er flinke til å lese og øve. Det gir både rollen og gode karakterer. Dessuten vet vi ikke hvor mange det gjelder.", { linjer: 4 }),
          O(5, "Hvorfor var siste side tom? Skriv tre ulike årsaker som er mulige. Til hver av dem skriver du hva vi ville ha funnet hvis den var riktig.", "Eksempler: Forfatteren rakk ikke å skrive ferdig (da finnes det kanskje kladder). Jenta skulle ikke si noe i 4. akt (da finnes slutten i de andre rolleheftene). Slutten var hemmelig (da vet kanskje noen som var med, noe om den). En god forklaring kan sjekkes.", { linjer: 6 })
        ]
      },
      {
        navn: "Kulissene i setningen", ferd: ["s6-objekt-adverbial"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Når du skal sette opp en scene, må du vite fire ting: Hva skjer? Hvem gjør det? Hvem eller hva går det ut over? Og hvor, når og hvordan foregår det? En setning er bygd på samme måte, og leddene i den har navn.`,
          { f: ledd6([["Eskil", "S"], ["fant", "V"], ["et gammelt hefte", "O"], ["under scenen", "A"]]) },
          `Verbalet og subjektet kjenner du fra før. **Verbalet** er handlingen. **Subjektet** er den som gjør den. Nå trenger du to ledd til:

- **Objektet** er den eller det handlingen går ut over. Eskil fant noe. Det han fant, er objektet.
- **Adverbialet** forteller *når, hvor, hvordan* eller *hvorfor*. Adverbialene er kulissene i setningen. De viser sted, tid og stemning rundt handlingen.`,
          { regel: "Let alltid i denne rekkefølgen:\n\n1. **Verbal:** Hva skjer?\n2. **Subjekt:** Hvem eller hva + verbalet? *Hvem fant?* Eskil.\n3. **Objekt:** Hvem eller hva + verbalet + subjektet? *Hva fant Eskil?* Et gammelt hefte.\n4. **Adverbial:** Når, hvor, hvordan eller hvorfor? *Hvor fant han det?* Under scenen.", navn: "Slik finner du leddene" },
          `Det er en grunn til at verbalet kommer først. Alle de andre spørsmålene bruker verbalet, så uten det kommer du ingen vei.

### Flytt på kulissene
Kulisser kan skyves rundt på scenen. Det kan adverbialene også. Flytter du dem fremst i setningen, får de mest oppmerksomhet:`,
          { f: ledd6([["Under scenen", "A"], ["fant", "V"], ["Eskil", "S"], ["et gammelt hefte", "O"]]), t: "Verbalet står fortsatt på plass nummer to. Da må subjektet flytte seg bak det." },
          `Setningen betyr det samme, men lyset faller et nytt sted. Den første setningen handler om Eskil. Den andre begynner i mørket under scenen, og vi lurer på hva som er der. Forfattere flytter adverbialer hele tiden for å styre hvor du ser først.

En setning kan ha flere adverbialer: *I går* (når) *lette vi* *forsiktig* (hvordan) *bak bakteppet* (hvor). Og du kan ofte stryke dem alle: *Vi lette.* Setningen står fortsatt, men scenen er tom.`,
          { eks: "Finn leddene i setningen *Om natta banker vinden på døra*.", los: ["Hva skjer? *banker*. Det er verbalet.", "Hvem eller hva banker? *vinden*. Det er subjektet. Merk at det ikke står først.", "Hva banker vinden? Det får vi ikke noe svar på. *På døra* svarer på **hvor**. Setningen har altså ikke noe objekt.", { t: "Når banker den? *Om natta*. Hvor? *På døra*. Begge er adverbialer.", f: ledd6([["Om natta", "A"], ["banker", "V"], ["vinden", "S"], ["på døra", "A"]]) }] },
          { feil: "Mange tror at alle setninger har et objekt, og at det alltid står sist.", rett: "Noen handlinger går ikke ut over noen eller noe. *Teppet falt. Oddvar sover. Fossen tier.* Der finnes ikke noe objekt. Og et objekt kan godt stå først: *Heftet la vi i en konvolutt.* Hva la vi i en konvolutt? Heftet." },
          `Hva skal du med dette? To ting. Du kan snakke om setninger på en presis måte, for eksempel når noen gir deg råd: «Prøv å begynne med adverbialet.» Og du får et verktøy når teksten din er kjedelig. Begynner alle setningene med subjektet, vet du nå hva du kan flytte fram.`,
          { gjor: "Skriv setningen *Teodor bar stigen forsiktig inn i salen* på et ark, og klipp den i fem deler: subjekt, verbal, objekt og to adverbialer. Hvor mange gode setninger klarer du å legge? Hvilken plass har verbalet i alle sammen, hvis det ikke er et spørsmål?", navn: "Klipp og flytt" }
        ],
        oppg: [
          O(1, "Hva slags ledd er det uthevede?\n\na) Nayla tegnet **huset**.\n\nb) Nayla tegnet **i går**.\n\nc) **Nayla** tegnet huset i går.", "a) objekt b) adverbial (når) c) subjekt"),
          O(2, "Svarer adverbialet på når, hvor, hvordan eller hvorfor?\n\na) Lamin snakket **i to timer**.\n\nb) Oline skriver **veldig fort**.\n\nc) Vi frøs **på grunn av trekken**.\n\nd) Heftet ligger **i en konvolutt**.", "a) når (hvor lenge) b) hvordan c) hvorfor d) hvor"),
          O(3, "Finn verbal, subjekt, objekt og adverbial: *På fredag henger Wiktoria plakatene på butikken.*", "Verbal: henger. Subjekt: Wiktoria. Objekt: plakatene. Adverbial: på fredag (når) og på butikken (hvor).", { linjer: 3 }),
          O(4, "Skriv setningen *Vi hørte en merkelig lyd bak teppet klokka fem* på to andre måter. Begynn med hvert av adverbialene. Hva er forskjellen?", "Bak teppet hørte vi en merkelig lyd klokka fem. Klokka fem hørte vi en merkelig lyd bak teppet. Den første retter lyset mot stedet, den andre mot tidspunktet.", { linjer: 4 }),
          O(5, "Forklar forskjellen på *Oddvar spiser fisk* og *Oddvar spiser fort*. Hvorfor er det siste ordet ikke samme slags ledd i de to setningene?", "*Fisk* svarer på «hva spiser Oddvar?» og er objekt. *Fort* svarer på «hvordan spiser han?» og er adverbial. Plassen i setningen avgjør altså ikke hva slags ledd det er. Det gjør spørsmålet det svarer på.", { linjer: 4 })
        ]
      }
    ],
    samf: vegg6("27. september", [["Heftet er helt.", "Ingen har revet", "ut noe."], ["4. akt: ingen", "replikker.", "Hvorfor?"], ["Det trekker", "kaldt fra", "bakteppet."]]),
    sam: ["**Emnet** er hva teksten handler om. **Hovedbudskapet** er det forfatteren vil si om emnet, og det må passe til alle avsnittene.", "Ord som *den, der, slik* og *dette* peker bakover. **Bindeord** viser hva slags sammenheng som kommer.", "**Fordi** står foran årsaken, **derfor** foran virkningen. At to ting skjer samtidig, betyr ikke at den ene er årsaken.", "Finn leddene i rekkefølgen verbal, subjekt, **objekt**, **adverbial**. Adverbialene kan flyttes, men verbalet blir stående på plass nummer to."]
  }
]);
BOKER["norsk-6"].v = V;
}
