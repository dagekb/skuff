/* Samfunnsfag 9: Strandgata. Hode, figurer, ordliste og kapittel 1. Kapittel 2 til 5 står i samfunn-9b.js til samfunn-9e.js.
   Ternvik, Strandgata og alle som har bodd der, er funnet på, og dokumentene derfra er merket «laget for øving». Resten er fakta:
   Store norske leksikon, SSB, Stortinget, Lovdata, HL-senteret, NOU-er, Medietilsynet, NBIM, FN m.fl.
   Folk i gata: Hansine Lorentzen f. 1871, sønnen Arne f. 1901, datteren hans Randi f. 1924, barnet hennes Berit f. 12. april 1944, sønnen hennes Jon f. 1975 (nr. 3).
   Peder Nyborg f. 1888 (nr. 5). Herman Lubin f. 1887, Rosa f. 1894, David f. 1923, Ester f. 1929 d. 2009, barnebarnet Ada f. 1988 (nr. 9). Johan Heikkilä f. 1869,
   sønnen Edvin Heggelund f. 1902, Maiken f. 2011 (nr. 11). Elen f. 1893 (nr. 13). Lykta: 5 (1919) -> 9 (1921) -> auksjon onsdag 10. februar 1943 -> 3. Løsningen kommer i 5C. */
{
// ---------- Gata ----------
const G = { ink: "#2b2a33", himmel: "#e7eef3", vei: "#c9c2b4", sjo: "#7f9fb0", vindu: "#f6f3ea", gronn: "#1f9d55", tak: "#5a5560", tre: "#8a6a48" };
const HUSF = { 1905: ["#c9a26b", "#e9e1cf", "#b5563c", "#c9b38c", "#a9967a", "#7d6a55", "#d9cda9"], 1936: ["#c9a26b", "#e9e1cf", "#b5563c", "#dcb65c", "#8fae9f", "#7d6a55", "#d9cda9"], 1946: ["#b8a07c", "#ddd6c6", "#a5614c", "#cbb078", "#8f9c94", "#75695c", "#c9c0a5"], 1972: ["#e2ded4", "#f0ead9", "#a34a32", "#d08a3f", "", "#6f8fa8", "#cdbf95"], 2026: ["#dfe5e8", "#f3eee0", "#b5563c", "#3f5f73", "", "#c7793f", "#e6d58f"] };
const lyktsvg = (x, y, { r = 5.5, lys = false } = {}) => (lys ? `<circle cx="${x}" cy="${y}" r="${r * 5}" fill="${G.gronn}" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r * 3}" fill="${G.gronn}" opacity=".28"/>` : "") + `<path d="M${x} ${rd(y - r * 2.1)}v${rd(r)}" stroke="${G.ink}" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="${r}" fill="${lys ? "#46d98a" : G.gronn}" stroke="${G.ink}" stroke-width="1.8"/><path d="M${rd(x - r * .8)} ${rd(y - r * .9)}h${rd(r * 1.6)}M${rd(x - r * .8)} ${rd(y + r * .95)}h${rd(r * 1.6)}" stroke="${G.ink}" stroke-width="2"/>`;
// Et hus med gavlen mot gata. x er venstre kant, bakken er 220
const hus = (x, b, h, f, { tak = 26, r = 2, skilt = "", stort = false, bord = true, mork = false } = {}) => { const y = 220 - h, v = mork ? "#4b5563" : G.vindu; let s = `<path d="M${x} 220V${y}L${x + b / 2} ${y - tak}L${x + b} ${y}V220Z" fill="${f}" stroke="${G.ink}" stroke-width="2" stroke-linejoin="round"/><path d="M${x - 4} ${y + 3}L${x + b / 2} ${y - tak - 2}L${x + b + 4} ${y + 3}" fill="none" stroke="${G.tak}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (bord) for (let i = 1; i < 6; i++) s += `<path d="M${rd(x + b * i / 6)} ${rd(y - (i < 3.1 ? i : 6 - i) / 3 * tak * .8)}V220" stroke="${G.ink}" stroke-width=".7" opacity=".22"/>`;
  for (let j = 0; j < r - 1; j++) for (let i = 0; i < 2; i++) s += `<rect x="${rd(x + b * (.17 + i * .42))}" y="${y + 10 + j * 38}" width="${rd(b * .24)}" height="22" fill="${v}" stroke="${G.ink}" stroke-width="1.6"/><path d="M${rd(x + b * (.29 + i * .42))} ${y + 10 + j * 38}v22" stroke="${G.ink}" stroke-width="1.2"/>`;
  s += stort ? `<rect x="${x + 6}" y="178" width="${rd(b * .5)}" height="30" fill="${v}" stroke="${G.ink}" stroke-width="1.6"/>` : `<rect x="${rd(x + b * .14)}" y="180" width="${rd(b * .27)}" height="22" fill="${v}" stroke="${G.ink}" stroke-width="1.6"/>`;
  s += `<rect x="${rd(x + b * .64)}" y="180" width="${rd(b * .25)}" height="40" fill="${G.tre}" stroke="${G.ink}" stroke-width="1.6"/>`;
  if (skilt) s += `<rect x="${x + 3}" y="154" width="${b - 6}" height="20" fill="#fffdf6" stroke="${G.ink}" stroke-width="1.5"/><text x="${x + b / 2}" y="169.500" font-size="${skilt.length > 7 ? 13 : 15.5}" font-weight="800" text-anchor="middle" fill="${G.ink}">${skilt}</text>`;
  return s; };
const HX = [10, 98, 186, 274, 368, 456, 546], HB = [80, 80, 80, 86, 80, 80, 82], HH = [70, 104, 58, 110, 105, 72, 98], HR = [1, 2, 1, 2, 2, 1, 2];
const DORX = i => rd(HX[i] + HB[i] * .765);
const folk = (x, h, f, { hode = "#d9a77c", skjort = 0 } = {}) => `<path d="M${x - h * .16} 246L${x - h * .11} ${rd(246 - h * .72)}Q${x} ${rd(246 - h * .82)} ${x + h * .11} ${rd(246 - h * .72)}L${x + h * (skjort ? .24 : .16)} 246${skjort ? `H${x - h * .24}` : ""}Z" fill="${f}" stroke="${G.ink}" stroke-width="1.5"/><circle cx="${x}" cy="${rd(246 - h * .88)}" r="${rd(h * .12)}" fill="${hode}" stroke="${G.ink}" stroke-width="1.5"/>`;
const bil = (x, f, ny = 0) => ny ? `<path d="M${x} 242v-12q2 -5 12 -6l10 -12h28l12 12q10 1 10 8v10Z" fill="${f}" stroke="${G.ink}" stroke-width="1.8"/><path d="M${x + 26} 224l6 -8h7v8ZM${x + 43} 224v-8h6l7 8Z" fill="${G.vindu}" stroke="${G.ink}" stroke-width="1.2"/><circle cx="${x + 17}" cy="243" r="7" fill="${G.ink}"/><circle cx="${x + 56}" cy="243" r="7" fill="${G.ink}"/>` : `<path d="M${x} 240v-14h22v-16h28v30Z" fill="${f}" stroke="${G.ink}" stroke-width="1.8"/><rect x="${x + 27}" y="214" width="17" height="11" fill="${G.vindu}" stroke="${G.ink}" stroke-width="1.2"/><circle cx="${x + 11}" cy="242" r="8.500" fill="${G.vindu}" stroke="${G.ink}" stroke-width="3"/><circle cx="${x + 41}" cy="242" r="8.500" fill="${G.vindu}" stroke="${G.ink}" stroke-width="3"/>`;
const SKILT = { 1905: ["EKSP.", "BAKERI", "", "", "", "SMIE", ""], 1936: ["EKSP.", "BAKERI", "", "FOLKETS H.", "LUBIN", "SMIE", ""], 1946: ["EKSP.", "BAKERI", "", "FOLKETS H.", "", "BIL", ""], 1972: ["KAFFE", "BAKERI", "", "KINO", "", "BIL", ""], 2026: ["BÅT", "KAFÉ", "", "BIBLIOTEK", "", "SYKLER", ""] };
// Innholdet i gata et år. lykt: huset lykta henger på (standard etter årstallet), tent: lyser
const GATE = (a, { lykt = { 1936: 4, 1946: 1, 1972: 1, 2026: 1 }[a], tent = false, tomt = false, mork = false } = {}) => {
  let s = `<rect width="640" height="260" fill="${G.himmel}"/><path d="M0 112L70 58L128 96L214 34L300 98L372 60L452 104L540 44L640 100V220H0Z" fill="#c3d0d6"/><path d="M196 46L214 34L236 50L222 54L212 48ZM526 53L540 44L562 58L546 60Z" fill="#fff"/><path d="M0 218H640V260H0Z" fill="${G.vei}"/><path d="M0 221H640" stroke="${G.ink}" stroke-width="1.6"/>`;
  if (a !== 1905) s += `<path d="M4 106Q160 122 320 108T640 106" fill="none" stroke="${G.ink}" stroke-width="1.2"/>` + [90, 361, 630].map(x => `<path d="M${x} 220V100M${x - 8} 107h16" stroke="${G.tre}" stroke-width="3.500"/>`).join("");
  if (a === 1905) s += `<path d="M361 220V150" stroke="${G.ink}" stroke-width="3"/><rect x="355" y="138" width="12" height="14" fill="${G.vindu}" stroke="${G.ink}" stroke-width="1.6"/>`;
  HX.forEach((x, i) => { const f = HUSF[a][i]; if (!f) return; s += a === 1905 && i === 3 ? hus(x, HB[i], 60, f, { r: 1 }) : a === 1905 && i === 4 ? hus(x, HB[i], 70, f, { r: 1 }) : hus(x, HB[i], HH[i], f, { r: HR[i], skilt: SKILT[a][i], stort: [1, 4].includes(i) && a !== 1905, bord: a < 1950, mork }); });
  if (a >= 1972) s += `<path d="M366 220H450" stroke="#8f887a" stroke-width="5"/>`;
  if (a === 1972) s += bil(368, "#c8553d", 1) + `<path d="M140 96V74M130 78h20M134 84h12M590 94V74M580 78h20M584 84h12" stroke="${G.ink}" stroke-width="2" fill="none"/>` + folk(232, 46, "#7a5a8c") + folk(520, 50, "#4d6b52");
  if (a === 2026) s += (tomt ? "" : [378, 400, 422].map(x => `<circle cx="${x}" cy="236" r="8" fill="none" stroke="${G.ink}" stroke-width="2"/><circle cx="${x + 18}" cy="236" r="8" fill="none" stroke="${G.ink}" stroke-width="2"/><path d="M${x} 236l6 -12h9l3 12M${x + 6} 224l5 12l4 -12M${x + 14} 220h5" fill="none" stroke="#b5563c" stroke-width="2"/>`).join("")) + `<path fill="none" d="M546 128L586 102" stroke="#27405c" stroke-width="7"/>` + folk(236, 48, "#2f6f8f") + folk(256, 32, "#d08a3f") + folk(520, 50, "#5b4a78", { hode: "#9a6a45" });
  if (a === 1905) s += folk(170, 48, "#4b4458", { skjort: 1 }) + folk(300, 50, "#3b4a55") + folk(324, 30, "#a5614c", { skjort: 1 }) + `<path d="M418 242l6 -22h34v22" fill="#a9856a" stroke="${G.ink}" stroke-width="1.8"/><circle cx="430" cy="243" r="9" fill="none" stroke="${G.ink}" stroke-width="2.500"/><circle cx="454" cy="243" r="9" fill="none" stroke="${G.ink}" stroke-width="2.500"/>`;
  if (a === 1936) s += bil(296, "#3f5a52") + folk(240, 48, "#5a4f6b", { skjort: 1 }) + folk(520, 50, "#3b4a55") + folk(494, 34, "#b5563c", { skjort: 1 });
  if (a === 1946) s += `<path d="M358 168Q412 180 458 168" fill="none" stroke="${G.ink}" stroke-width="1.2"/>` + [370, 392, 416, 438].map((x, i) => `<path d="M${x} ${171 + (i % 3)}h14v${i % 2 ? 16 : 12}h-14z" fill="${["#fff", "#c9d6de", "#e4cfa8", "#fff"][i]}" stroke="${G.ink}" stroke-width="1.2"/>`).join("") + folk(366, 34, "#6b5a48") + folk(388, 28, "#8a4f3f", { skjort: 1 }) + folk(408, 48, "#4b4458", { skjort: 1 }) + folk(250, 50, "#59636b");
  if (lykt) s += lyktsvg(rd(HX[lykt] + HB[lykt] * .765), 184, { r: 6, lys: tent });
  return s; };
const NUMMER = (y, s = 18) => HX.map((x, i) => F.tx(x + HB[i] / 2, y, String(1 + 2 * i), { s, v: 800 })).join("");
// Flerlinjet tekst, bokser, piler og papir
const tl = (x, y, t, { s = 17, a = "middle", f = "ink", v = 600, l = 1.25 } = {}) => { const r = [].concat(t); return r.map((q, i) => F.tx(x, y + s * .35 + (i - (r.length - 1) / 2) * s * l, q, { s, a, f, v })).join(""); };
const kasse = (x, y, b, h, t, { f = "var(--kort)", k = "var(--ink)", s = 17, v = 700, r = 9 } = {}) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${f}" stroke="${k}" stroke-width="2.4"/>` + tl(x + b / 2, y + h / 2, t, { s, v });
const pil = (x1, y1, x2, y2, { k = "var(--ink)", b = 3 } = {}) => { const v = Math.atan2(y2 - y1, x2 - x1), p = (d, o) => `${rd(x2 - d * Math.cos(v) + o * Math.sin(v))} ${rd(y2 - d * Math.sin(v) - o * Math.cos(v))}`; return `<path d="M${x1} ${y1}L${p(9, 0)}" stroke="${k}" stroke-width="${b}"/><path d="M${x2} ${y2}L${p(14, 7)}L${p(14, -7)}Z" fill="${k}"/>`; };
const LYS = { rod: "#f8d9d0", bla: "#d6e4f5", gronn: "#d5ead8", gul: "#fbecbf", lilla: "#e4dcf5", graa: "#e8e6ee", oransje: "#fde3c2" };
const PAPIR = "Georgia,'Times New Roman',serif";
const H = {
  G, LYS, tl, kasse, pil, GATE, lyktsvg, folk,
  // Hele gata et år, med husnumre under
  gate: (a, o = {}) => F.svg(640, 292, `<svg x="0" y="0" width="640" height="260" viewBox="0 0 640 260">${GATE(a, o)}<text x="12" y="30" font-size="26" font-weight="800" fill="${G.ink}">${a}</text></svg>` + NUMMER(282), { alt: o.alt || `Strandgata i ${a}, sett fra sjøsiden, med numrene fra 1 til 13. ` + SKILT[a].map((t, i) => { const n = 2 * i + 1; return HUSF[a][i] ? `Nummer ${n}: ${t ? "skilt med " + t.replace("EKSP.", "EKSPEDISJON").replace("H.", "HUS") : "hus uten skilt"}` : `Nummer ${n}: åpen plass`; }).join(". ") + "." + ({ 1936: 1, 1946: 1, 1972: 1, 2026: 1 }[a] ? ` En grønn lykt henger over døra på nummer ${a === 1936 ? 9 : 3}.` : ""), maks: o.maks || 700 }),
  // Adresseboka: rader [nummer, tekst]
  adresse: (a, rader) => { const h = 34, H0 = 62 + rader.length * h, t = (x, y, s, q, v = 500, an = "start") => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${v}" text-anchor="${an}" fill="#2a2320" style="font-family:${PAPIR}">${q}</text>`; return F.svg(640, H0, `<rect x="3" y="3" width="634" height="${H0 - 6}" fill="#f7efdc" stroke="#6b5a45" stroke-width="2"/>` + t(22, 38, 23, "STRANDGATEN", 700) + t(618, 38, 21, a, 700, "end") + `<path fill="none" d="M16 50H624M70 50V${H0 - 12}" stroke="#6b5a45" stroke-width="1.4"/>` + rader.map(([n, q], i) => t(54, 76 + i * h, 21, n, 700, "end") + t(84, 76 + i * h, 21, q)).join(""), { alt: `Utdrag av adresseboka for Ternvik ${a}, Strandgaten: ` + rader.map(r => `nummer ${r[0]}: ${r[1]}`).join(". ") + ".", maks: 560 }); },
  // Et gammelt dokument med linjer: [[tekst, størrelse, vekt, stil]]
  dokument: (linjer, { b = 640, alt = "", maks = 560, farge = "#f7efdc", venstre = false } = {}) => { let y = 18; const s = linjer.map(([q, s = 20, v = 500, an = venstre ? "start" : "middle", hoyre]) => { y += s * 1.5; const T1 = (x, z, a2) => `<text x="${x}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a2}" fill="#2a2320" style="font-family:${PAPIR}">${z}</text>`; return q === "-" ? `<path fill="none" d="M30 ${rd(y - 8)}H${b - 30}" stroke="#6b5a45" stroke-width="1.4"/>` : T1(an === "start" ? 34 : b / 2, q, an) + (hoyre ? T1(b - 34, hoyre, "end") : ""); }).join(""); const h = rd(y + 28); return F.svg(b, h, `<rect x="3" y="3" width="${b - 6}" height="${h - 6}" fill="${farge}" stroke="#6b5a45" stroke-width="2"/>` + s, { alt, maks }); },
  // Liggende søyler med lange navn: [[navn, verdi, farge], …]
  liggende: (rader, { enhet = "", alt = "", nb = 250, des } = {}) => { const m = Math.max(...rader.map(r => r[1])); return F.svg(640, rader.length * 40 + 8, rader.map(([n, v, f], i) => { const y = 6 + i * 40, w = v / m * (540 - nb); return F.tx(nb - 12, y + 23, n, { s: 18, a: "end", v: 500 }) + `<rect x="${nb}" y="${y}" width="${rd(w)}" height="32" fill="${f || FARGE.bla}" stroke="var(--ink)" stroke-width="1.8"/>` + F.tx(nb + w + 8, y + 23, (des ? v.toFixed(des).replace(".", ",") : tall(v)) + enhet, { s: 18, a: "start" }); }).join(""), { alt: alt || rader.map(r => r[0] + ": " + String(r[1]).replace(".", ",") + enhet).join(", ") + ".", maks: 620 }); },
  papir: (b, h, innhold, o) => F.svg(b, h, `<rect width="${b}" height="${h}" rx="8" fill="#fffdf8"/><g style="--ink:#1d1a24">${innhold}</g>`, o),
  // Loddrett årsakskjede eller to spor ved siden av hverandre
  sjekkliste: (tittel, L) => F.svg(640, 52 + L.length * 40, F.tx(14, 28, tittel, { s: 22, a: "start" }) + L.map((t, i) => `<rect x="14" y="${50 + i * 40}" width="26" height="26" rx="4" fill="#fff" stroke="var(--ink)" stroke-width="2.4"/>` + F.tx(54, 70 + i * 40, t, { s: 19, a: "start", v: 500 })).join(""), { alt: tittel + ": " + L.join(". ") + ".", maks: 620 }),
  // Kvelden 8. mai 1945 (forsiden): lys kveldshimmel, gata og folk under lykta
  mai: () => { const f = [[36, 92], [88, 80], [300, 84], [352, 100], [406, 88], [462, 104], [520, 86], [576, 100], [634, 90], [694, 102], [742, 84]], hud = ["#d9a77c", "#c98f5a", "#e0b48c"];
    return F.svg(760, 560, `<defs><linearGradient id="mai9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#54688c"/><stop offset=".62" stop-color="#d99a72"/><stop offset="1" stop-color="#6a5f6a"/></linearGradient></defs><rect width="760" height="560" fill="${G.himmel}"/><svg x="0" y="118" width="760" height="309" viewBox="0 0 640 260">${GATE(1946, { tent: true })}</svg><rect x="0" y="420" width="760" height="140" fill="${G.vei}"/><rect width="760" height="560" fill="url(#mai9)" opacity=".5"/>` + lyktsvg(DORX(1) * 760 / 640, 118 + 184 * 760 / 640, { r: 9, lys: true }) +
      f.map(([x, h], i) => `<path d="M${x - h * .34} 560V${560 - h * .72}Q${x - h * .3} ${560 - h * 1.02} ${x} ${560 - h * 1.06}Q${x + h * .3} ${560 - h * 1.02} ${x + h * .34} ${560 - h * .72}V560Z" fill="${["#3b4252", "#5a4a52", "#46505a", "#6b5348", "#39424a"][i % 5]}" stroke="${G.ink}" stroke-width="2"/><circle cx="${x}" cy="${rd(560 - h * 1.24)}" r="${rd(h * .22)}" fill="${["#4a3a2e", "#7a5a3a", "#2f2a28", "#9a7a50"][i % 4]}" stroke="${G.ink}" stroke-width="2"/>`).join(""), { alt: "Strandgata en lys maikveld. Over døra på bakeriet henger en tent grønn lykt, og folk står samlet i gata med ryggen til oss." }); },
  // 26. november 2026: mørkt, og lykta henger på en stolpe der nummer 9 sto
  november: () => F.svg(640, 292, `<svg x="0" y="0" width="640" height="260" viewBox="0 0 640 260">${GATE(2026, { lykt: 0, tomt: true })}<rect width="640" height="260" fill="#0d1730" opacity=".8"/><path d="M409 220V128h16" fill="none" stroke="#c9c2b4" stroke-width="4"/><circle cx="425" cy="146" r="74" fill="${G.gronn}" opacity=".12"/>${lyktsvg(425, 146, { r: 9, lys: true })}${[332, 350, 372, 392, 446, 466, 484, 505].map((x, i) => `<path d="M${x - 8} 250L${x - 6} ${216 + i % 3 * 4}q6 -8 12 0l2 ${34 - i % 3 * 4}Z" fill="#1c2438" stroke="#5fae86" stroke-width="1.3"/><circle cx="${x}" cy="${206 + i % 3 * 4}" r="6" fill="#1c2438" stroke="#5fae86" stroke-width="1.3"/>`).join("")}</svg>` + NUMMER(282), { alt: "Strandgata i mørket. Husene er svarte. På den tomme plassen der nummer 9 sto, henger en tent grønn lykt på en stolpe, og folk står rundt den.", maks: 700 })
};
const ORDLISTA = {
  "aksemaktene": "Tyskland, Italia, Japan og landene som kjempet sammen med dem i andre verdenskrig",
  "algoritme": "en oppskrift som en datamaskin følger, for eksempel for å velge hva du får se",
  "allianse": "avtale mellom stater om å hjelpe hverandre i krig",
  "de allierte": "landene som kjempet mot aksemaktene i andre verdenskrig, blant annet Storbritannia, Sovjetunionen og USA",
  "allmenn stemmerett": "at alle voksne borgere har stemmerett",
  "antisemittisme": "hat mot jøder eller fordommer mot jøder",
  "assimilering": "at en minoritet gir opp språk og kultur og blir lik flertallet",
  "behovsprøvd": "bare for dem som har lite eller trenger det mest",
  "blending": "å dekke til vinduer og slukke lys så fly ikke kan se hvor det bor folk",
  "bærekraftig utvikling": "utvikling som dekker behovene nå uten å ødelegge for dem som kommer etter",
  "deportere": "sende noen ut av landet med tvang",
  "dilemma": "et valg mellom hensyn der begge er gode, eller begge er dårlige",
  "dimensjon": "her: en side ved en sak som må være med i vurderingen",
  "dolkestøtlegenden": "løgnen om at den tyske hæren ble sviktet hjemmefra i 1918",
  "dyrtid": "tid da prisene stiger mye raskere enn lønningene",
  "ekkokammer": "et sted der folk mest møter sine egne meninger",
  "fascisme": "ideologi der én sterk leder og staten går foran den enkeltes frihet",
  "fattigstøtte": "hjelp fra kommunen til dem som ikke kunne forsørge seg selv",
  "Folkeforbundet": "organisasjon som skulle hindre krig, i arbeid fra 1920 til 1946",
  "folkemord": "handlinger som blir gjort for å ødelegge en folkegruppe helt eller delvis",
  "folketrygden": "den norske ordningen som gir pensjon og stønad ved blant annet sykdom og arbeidsløshet",
  "fornorskingspolitikk": "statens politikk for å erstatte samisk og kvensk språk og kultur med norsk",
  "fornybar": "som blir til på nytt hvis vi ikke bruker for mye",
  "getto": "avstengt del av en by der jøder ble tvunget til å bo",
  "handlingsregelen": "regel for hvor mye staten bør bruke av oljefondet",
  "hatefull ytring": "ytring som truer eller håner folk på grunn av for eksempel hudfarge, tro eller seksuell orientering",
  "historiebruk": "det å bruke fortiden til noe i nåtiden",
  "hjemfall": "at et kraftverk går over til staten uten betaling etter en viss tid",
  "holocaust": "det nazistiske Tysklands drap på omtrent seks millioner jøder",
  "holodomor": "ukrainsk navn på sultkatastrofen i 1932 og 1933",
  "hypotese": "det du tror er svaret før du undersøker",
  "identitet": "hvem du er, og hvem du føler at du er",
  "illegal": "ulovlig, forbudt av dem som har makten",
  "imperialisme": "at en stat skaffer seg makt over andre land og områder",
  "innvandrer": "i statistikken: født i utlandet av utenlandsfødte foreldre og bosatt i Norge",
  "integrering": "at folk blir med i samfunnet uten å måtte gi opp alt sitt eget",
  "internat": "skole der elevene også bor",
  "kommunisme": "ideologi der jord og fabrikker skal eies i fellesskap",
  "kompromiss": "løsning der begge parter får noe og ingen får alt",
  "konsesjonslover": "lover som krever tillatelse for å bygge ut for eksempel en foss",
  "konspirasjonsteori": "forklaring som bygger på at noen styrer alt i hemmelighet",
  "konsul": "person som hjelper landets borgere og bedrifter i utlandet",
  "konvensjon": "avtale som stater forplikter seg til å følge",
  "kriseforliket": "avtalen mellom Arbeiderpartiet og Bondepartiet i 1935",
  "krigsbarn": "barn med norsk mor og tysk far, født under eller like etter krigen",
  "krigsseiler": "sjømann på handelsskip under en verdenskrig",
  "kvener": "minoritet med røtter i Nord-Finland og Nord-Sverige",
  "landssvikoppgjøret": "rettssakene mot dem som hadde hjulpet okkupantene",
  "menneskerettighet": "rettighet du har fordi du er et menneske",
  "nasjonal minoritet": "folkegruppe med lang tilknytning til landet og egen kultur, språk eller religion",
  "nasjonalisme": "tanken om at hvert folk bør ha sin egen stat, eller at eget folk er bedre enn andre",
  "naturressurs": "noe i naturen som mennesker kan bruke",
  "nazisme": "ideologi bygd på rasisme, jødehat og dyrkelse av én fører",
  "nøytral": "som ikke tar parti i en krig",
  "okkupasjon": "at et land tar kontroll over et annet med makt",
  "opprustning": "at stater skaffer seg flere våpen og soldater",
  "parlamentarisme": "at en regjering ikke kan sitte når flertallet i nasjonalforsamlingen er imot den",
  "plattform": "digitalt sted der brukerne lager innholdet",
  "pogrom": "voldelig angrep på en minoritet, ofte med støtte fra myndighetene",
  "pomorhandelen": "byttehandelen mellom Nord-Norge og Russland, særlig fisk mot mel",
  "problemstilling": "et spørsmål du kan undersøke",
  "propaganda": "ensidig påvirkning med følelser og gjentakelse",
  "provisorisk": "midlertidig",
  "radikalisering": "å bli dratt mot stadig mer ytterliggående meninger",
  "rasjonering": "at varer blir delt ut etter kort så alle får noe",
  "redaktørstyrt": "som har en ansvarlig redaktør",
  "republikk": "stat der statsoverhodet er valgt og ikke arver stillingen",
  "rikskansler": "lederen for den tyske regjeringen",
  "rom": "nasjonal minoritet som kom til Norge på 1800-tallet, med språket romanes",
  "romanifolket": "nasjonal minoritet som har bodd og reist i Norge siden 1500-tallet, også kalt tatere",
  "Sametinget": "samenes folkevalgte forsamling, åpnet i 1989",
  "sivil ulydighet": "å bryte en lov åpent og uten vold for å protestere",
  "skogfinner": "nasjonal minoritet på Østlandet med røtter i Finland",
  "snublestein": "liten messingplate i fortauet med navnet på et offer for nazismen",
  "sovjet": "råd valgt av arbeidere og soldater, senere navnet på hele staten",
  "sterilisere": "gjøre noen ute av stand til å få barn",
  "syndebukk": "en som får skylden uten å ha den",
  "total krig": "krig der hele samfunnet blir brukt i krigføringen",
  "trepartssamarbeidet": "samarbeidet mellom staten, fagforeningene og arbeidsgiverne",
  "tsar": "tittelen til keiseren i Russland",
  "union": "forbund mellom stater, for eksempel med felles konge",
  "universell": "som gjelder for alle",
  "urfolk": "folk som levde i et område før dagens statsgrenser ble trukket",
  "utløsende årsak": "hendelsen som setter noe i gang",
  "velferdsstat": "stat som tar ansvar for innbyggernes helse, skole og økonomiske trygghet",
  "veto": "rett til å stanse et vedtak alene"
};

// ---------- Figurer til kapittel 1 ----------
const { kasse: K, pil: P } = H;
// Unionen: to stater, én konge
const union = () => F.svg(400, 320, K(90, 10, 220, 46, "Kongen i Stockholm", { f: LYS.gul, s: 19 }) + P(150, 58, 104, 98) + P(250, 58, 296, 98) + K(6, 100, 190, 212, ["Norge", "", "egen grunnlov", "eget storting", "egen regjering", "egen hær"], { f: LYS.rod, s: 19, v: 600 }) + K(204, 100, 190, 212, ["Sverige", "", "egen riksdag", "egen regjering", "styrer utenriks-", "politikken for", "begge"], { f: LYS.bla, s: 19, v: 600 }), { alt: "Kongen i Stockholm står over to stater. Norge har egen grunnlov, eget storting, egen regjering og hær. Sverige har egen riksdag og regjering og styrer utenrikspolitikken for begge.", maks: 400 });
// Hvem som kunne stemme: trapp fra 1814 til 1919
const trapp = () => { const T9 = [["1814", "Embetsmenn, borgere og", "bønder med egen jord"], ["1898", "Alle menn over 25 år", "uten fattigstøtte"], ["1907", "Også kvinner med", "en viss inntekt"], ["1913", "Alle kvinner på", "samme vilkår som menn"], ["1919", "Også de som får", "fattigstøtte"]]; return F.svg(640, 346, T9.map(([a, b, c], i) => { const y = 270 - i * 64, b0 = 292 + i * 84; return `<rect x="8" y="${y}" width="${b0}" height="64" fill="${[LYS.graa, LYS.bla, LYS.gul, LYS.oransje, LYS.gronn][i]}" stroke="var(--ink)" stroke-width="2.2"/>` + F.tx(20, y + 40, a, { s: 22, a: "start", v: 800 }) + F.tx(86, y + 27, b, { s: 17, a: "start", v: 600 }) + F.tx(86, y + 49, c, { s: 17, a: "start", v: 600 }); }).join(""), { alt: "En trapp av felt som blir bredere: 1814 embetsmenn, borgere og bønder med egen jord. 1898 alle menn over 25 år uten fattigstøtte. 1907 også kvinner med en viss inntekt. 1913 alle kvinner på samme vilkår som menn. 1919 også de som får fattigstøtte.", maks: 580 }); };
// Juli 1914: seks dager der noen kunne ha sagt nei
const juli = () => { const L = [["28. juni", "Erkehertug Franz Ferdinand blir skutt i Sarajevo", LYS.rod], ["23. juli", "Østerrike-Ungarn stiller Serbia et ultimatum", LYS.gul], ["28. juli", "Østerrike-Ungarn erklærer Serbia krig", LYS.gul], ["30. juli", "Russland mobiliserer hæren", LYS.gul], ["1. august", "Tyskland erklærer Russland krig", LYS.gul], ["4. august", "Tyskland går inn i Belgia, Storbritannia blir med", LYS.rod]]; return F.svg(640, L.length * 56 + 6, L.map(([d, t, f], i) => K(8, 6 + i * 56, 116, 40, d, { f, s: 19 }) + F.tx(140, 33 + i * 56, t, { s: 19, a: "start", v: 500 }) + (i < L.length - 1 ? P(66, 47 + i * 56, 66, 61 + i * 56, { b: 2.4 }) : "")).join(""), { alt: L.map(x => x[0] + ": " + x[1]).join(". ") + ".", maks: 620 }); };

bok("samfunn-9", {
  navn: "Samfunnsfag 9", under: "Strandgata", h: H,
  fag: ["samfunn"], trinn: 9, sett: ["samfunn-10"], tegn: [],
  om: "Hver 8. mai tenner folk i Ternvik en grønn lykt over døra på Strandgata 3. Bakeren tente den i 1945, etter fem år da det var forbudt å vise lys mot gata. Alle i byen kan den historien. Ingen kan forklare hvorfor gata ikke har noe nummer 9.\n\nBoka går gjennom den samme gata fem ganger, fra 1905 til 2026. Underveis handler den om unionsoppløsningen, stemmeretten, to verdenskriger, propaganda og diktatur, holocaust, fornorsking, nasjonale minoriteter, menneskerettigheter, velferdsstaten, fisk, foss og olje, mangfold og medier. Og om hvordan fortellinger om fortiden blir til, også de sanne.\n\nBoka har oppgaver på fem nivåer, mønstersvar, fasit og ordliste. Tallene er fra 2025 og 2026.",
  forside: () => H.mai(),
  ord: ORDLISTA
}, () => [

/* ==================== 1 NY NASJON I EN UROLIG VERDEN ==================== */
{
  navn: "Ny nasjon i en urolig verden",
  f: H.gate(1905),
  laer: ["Forklare hvorfor unionen med Sverige ble oppløst, og hvorfor det ikke ble krig", "Vise hvordan stemmeretten ble utvidet, og hvem som kjempet for det", "Skille mellom årsaker, utløsende hendelse og valg da verden gikk til krig i 1914", "Forklare hvorfor Russland fikk to revolusjoner på ett år, og hva de førte til", "Drøfte om historien kunne ha gått en annen vei"],
  inn: [
    `Hver 8. mai klokka ti om kvelden blir det tent en lykt i Strandgata i Ternvik. Den er grønn, på størrelse med en kaffekjele, og henger over døra på nummer 3. Ordføreren sier noe kort, skolekorpset spiller, og så skrur noen på bryteren.

    Så langt nord er det ikke mørkt klokka ti i mai. Lykta lyser ikke opp noe som helst, og det er poenget. Da baker Arne Lorentzen tente den 8. mai 1945, hadde det vært forbudt å vise lys mot gata i fem år. Ingen hadde sagt fra om at forbudet var over. Han tente den likevel.

    Det er den mest kjente historien i byen. Alle barn i Ternvik har tegnet lykta i første klasse. Den står på kommunens julekort, og kafeen som holder til i det gamle bakeriet, heter *Grønnlykta*. Historien er sann.`,
    `### Én gate, fem ganger
    Boka går gjennom Strandgata fem ganger: i 1905, 1936, 1946, 1972 og 2026. Foran hvert kapittel står det en tegning av den samme husrekka. Gata har bare oddetall, for på den andre siden ligger sjøen.

    Ingen i boka går rundt og løser saken for deg. Du får tegningene og noen papirer: sider fra adresseboka, en annonse, et brev. Av og til handler de om noe helt annet enn det de ser ut til.

    I dag går numrene fra 7 til 11. På plassen imellom er det et sykkelstativ. Spør du folk i byen hvor nummer 9 ble av, får du tre svar: at det brant, at tyskerne rev det, og at det aldri har vært noe hus der. Høyst ett av dem kan være riktig.`,
    { gjor: "Se på tegningen øverst i kapitlet i ett minutt. Skriv ned åtte ting du *ser*. Bla så fram til de fire andre tegningene, først i hvert kapittel. Hva er det første du legger merke til at har endret seg? Hva er helt likt?", navn: "Se først" },
    { visste: "Ternvik er funnet på. Det er også alle som har bodd i Strandgata, og papirene derfra er merket «laget for øving». Alt annet er ekte: landene, krigene, lovene, tallene og menneskene boka ellers nevner med navn. Det som hender familiene i gata, hendte virkelige familier i Norge, også det verste. Én grense gjelder: Om det som skjedde i leirene under andre verdenskrig, finner boka ikke på noe. Der snakker bare virkelige mennesker og virkelige kilder.", navn: "Hva er sant?" },
    { f: H.adresse("1906", [["1", "Dampskibsexpeditionen. Telegrafen"], ["3", "Lorentzen, E., bager"], ["5", "Nyborg, O., enke. Nyborg, P., matros"], ["7", "Arbeiderforeningen"], ["9", "Pakhus"], ["11", "Heikkilä, J., smed"], ["13", "Moe, B., enke, pensionat"]]), t: "Fra adresseboka for Ternvik i 1906 (laget for øving). E. er Edvard Lorentzen. Kona hans, Hansine, drev butikken, men står ikke i boka." },
    { regel: "Fagord er **uthevet** første gang de brukes, og de viktigste står i ordlista bakerst. Spørsmål midt i teksten har svar i fasiten. På nivåene Sterk og Ekspert holder det sjelden å finne svaret i teksten. Der må du forklare, sammenligne, lage noe eller finne feil. I mange av de oppgavene finnes det flere gode svar, og fasiten sier hva et godt svar har med.", navn: "Når du arbeider med boka" }
  ],
  del: [
  /* ---------- 1A ---------- */
  { navn: "Et land med lånt konge", ferd: ["sf9-1905"], km: "KM14714 KM14716", antall: [1, 1, 1, 1, 1], inn: [
    `Onsdag 7. juni 1905 kom det et telegram til Strandgata 1. Stortinget hadde vedtatt at unionen med Sverige var oppløst. Vedtaket var enstemmig, og det ble tatt uten debatt.

    Den viktigste setningen i norsk politikk det året var merkelig nok en bisetning. Stortinget ba regjeringen fortsette, og la til at foreningen med Sverige var oppløst «som Følge af, at Kongen har ophørt at fungere som norsk Konge». Det sto altså ikke «vi erklærer oss selvstendige». Det sto omtrent: kongen har sluttet, og da er det jo ikke noe å være sammen om.

    For å se hvor frekt det var, må vi vite hva slags forhold det var snakk om.`,
    { f: union(), t: "Unionen 1814–1905. Norge styrte seg selv i det meste, men ikke overfor andre land.", side: true },
    `### Hva kranglet de om?
    Fra 1814 var Norge og Sverige to stater med samme konge. En slik ordning kalles en **union**. Norge hadde sin egen grunnlov og sitt eget storting. Etter en hard strid i 1884 fikk landet også **parlamentarisme**: En regjering kan ikke sitte når flertallet på Stortinget er imot den.

    Men utenrikspolitikken ble styrt fra Stockholm. Det merket særlig sjøfolk og redere. Norge hadde en av verdens største handelsflåter, og i hver stor havn trengte skipene en **konsul**, en som hjelper landets borgere og bedrifter i utlandet. Konsulene var felles, og sjefen deres var svensk.

    I mai 1905 vedtok alle på Stortinget en lov om egne norske konsuler. 27. mai sa kong Oscar 2. nei til å godkjenne den. Hele regjeringen søkte avskjed. Kongen svarte at han ikke kunne godta det, for han var ikke i stand til å finne noen ny.

    Der lå åpningen. En konge i et land med parlamentarisme må ha en regjering. Kan han ikke skaffe en, mente statsminister Christian Michelsen, gjør han ikke jobben sin. Og gjør han ikke jobben, er han ikke konge.`,
    { tenk: "Var Stortingets begrunnelse god, eller var den et knep? Finn noe som taler for hver av delene.", svar: "God: I et land med parlamentarisme må kongen ha en regjering som Stortinget godtar, og han hadde selv sagt at han ikke kunne skaffe en. Knep: Kongen hadde ikke gått av, og unionen var en avtale mellom to land. Den ene parten kunne ikke uten videre si at den var borte. Svenskene så det slik." },
    `### Er du enig i det som alt har hendt?
    Svenskene var ikke først og fremst sinte for at unionen tok slutt. Mange der var også lei av den. De reagerte på måten. Riksdagen krevde at det norske folket ble spurt, og at landene så forhandlet.

    13. august 1905 ble det derfor holdt folkeavstemning. Velgerne skulle svare på om de var enige i «den stedfundne Opløsning af Unionen eller ikke». Les ordene en gang til. *Stedfundne* betyr «som har funnet sted». De ble ikke spurt om unionen *skulle* oppløses, men om det var greit at den *var* det.`,
    { eks: "368 208 stemte ja og 184 stemte nei. Over 85 prosent av velgerne møtte fram. Hva kan vi slutte av tallene, og hva kan vi ikke slutte?", los: ["*Regn først:* 368 208 av 368 392 er 99,95 prosent. Det er omtrent én neistemme for hver 2000 jastemmer.", "*Det vi kan slutte:* Motstanden mot unionen var overveldende blant dem som stemte. Selv om spørsmålet hadde vært stilt mer åpent, er det vanskelig å se for seg at flertallet hadde snudd.", "*Det vi må ta med:* Spørsmålet hellet mot ja. Presset for å stå samlet var stort, for alle visste at svenskene ville se på tallene. En neistemme kunne føles som svik.", "*Hvem mangler?* Bare menn over 25 år hadde stemmerett, og de som fikk fattigstøtte, var utestengt. Kvinnene var over halvparten av de voksne. Resultatet sier ingenting om hva de mente. Det skaffet de seg en annen måte å si på, som du får lese om i 1B."] },
    `### Hvorfor ble det ikke krig?
    I september var det soldater på begge sider av grensen. Norge hadde bygd festninger der, og Sverige krevde at de ble revet. Forhandlingene i den svenske byen Karlstad brøt nesten sammen. Et annet sted og et annet år kunne dette ha blitt krig. Flere ting holdt den borte:

    - **Folk i begge land sa nei.** I Sverige arbeidet Hjalmar Branting og arbeiderbevegelsen for at Sverige skulle bøye seg for det norske kravet, og framfor alt for fred.
    - **Begge parter ga noe.** Norge gikk med på å rive de nye grensefestningene og godtok en nøytral sone. Sverige godtok bruddet.
    - **Ingen hadde lovet noen å hjelpe til.** Ingen store allianser sto klare til å bli dratt med.

    23. september var avtalen klar. 26. oktober ga Oscar 2. fra seg den norske tronen.`,
    { regel: "Når du skal forklare hvorfor noe *ikke* skjedde, må du gjøre det samme som ellers: finne årsaker og belegg. Fred er også en hendelse noen har arbeidet for.", navn: "Fred har også årsaker" },
    `### Konge eller president?
    Et selvstendig land trenger et statsoverhode. Mange ville ha **republikk**, med en valgt president. Regjeringen spurte den danske prins Carl. Han var gift med Maud, datteren til den britiske kongen, og hadde en sønn på to år. En kongefamilie med slekt i London kunne komme godt med for et lite land.

    Prinsen sa at han bare ville komme hvis folket ble spurt. I november stemte 259 563 for og 69 264 mot. Det er 79 prosent ja, altså en langt mer uenig nasjon enn i august. Han tok navnet Haakon 7. Oldebarnet hans, Haakon 8., ble konge 28. august 2026.`
  ], oppg: [
    { grad: 1, sp: "Hvem bestemte hva under unionen? Skriv *Norge*, *Sverige* eller *begge*: a) norske lover b) hvem som er konsul i Hamburg c) Grunnloven av 1814 d) hvem som er konge", svar: "a) Norge, men kongen skulle godkjenne lovene. b) Sverige, for utenrikspolitikken ble styrt fra Stockholm. c) Norge. d) Begge hadde samme konge." },
    { grad: 2, sp: "Forklar med egne ord hvordan parlamentarismen gjorde det mulig å si at kongen hadde «ophørt at fungere».", svar: "Etter 1884 måtte en regjering ha Stortinget med seg. Stortinget sto samlet, så ingen ville sitte i en ny regjering for kongen. Uten regjering kunne han ikke styre. Da sa Stortinget at han ikke lenger gjorde det en norsk konge skal gjøre." },
    { grad: 3, sp: "Lag et nytt spørsmål til folkeavstemningen 13. august 1905. Det skal ikke helle mot ja eller nei. Forklar hva du har endret.", svar: "For eksempel: «Bør Norge fortsette i union med Sverige eller bli en egen stat? Svar *union* eller *egen stat*.» Her står begge mulighetene, i samme lengde, og ingenting sier at saken er avgjort." },
    { grad: 4, sp: "Sammenlign avstemningene i august og november 1905. Hvorfor kan *begge* resultatene være riktige bilder av hva folk mente? Hva er likt, og hva er ulikt ved situasjonen?", svar: "Likt: samme velgere, samme år og store flertall. Ulikt: I august gjaldt det forholdet til et annet land, og man ville vise samhold. I november gjaldt det et norsk spørsmål der begge svar var trygge for landet. Da kom uenigheten fram: 79 prosent mot 99,95 prosent." },
    { grad: 5, sp: "Hvilken av de tre grunnene til at det ikke ble krig i 1905, var viktigst? Ta standpunkt. Bruk formen «Hvis … ikke hadde …, kunne …», og si også hva som taler mot deg.", svar: "Et godt svar velger én grunn og viser hva som kunne ha skjedd uten den. For eksempel: Hvis Norge ikke hadde godtatt å rive festningene, kunne Karlstad ha brutt sammen mens soldatene sto ved grensen. Mot det taler at en svensk regjering med en sterk fredsbevegelse hjemme kanskje ikke hadde våget å gå til krig uansett. Svaret bør si at vi ikke kan vite det sikkert." }
  ] },
  /* ---------- 1B ---------- */
  { navn: "Hvem er folket?", km: "KM14714 KM14716", inn: [
    `I august 1905 lå det to slags papirer i Ternvik. Stemmesedlene var for Edvard Lorentzen, bakeren i nummer 3. På disken i bakeriet lå det en liste med linjer, og den var det kona hans, Hansine, som hadde lagt der. Hun var 34 år og hadde aldri stemt på noe.

    Kvinnene i Norge ville være med i folkeavstemningen. 28. juli, samme dag som Stortinget vedtok den, telegraferte Fredrikke Marie Qvam til Stortinget og ba om det. Det ble nei. En drøy uke senere gikk det ut et opprop til hele landet: Da skriver vi under i stedet.

    Listene lå i butikker, kirker og fabrikker. Frivillige gikk fra dør til dør. En liste kom fra dampskipet «Lofoten», på vei fra Hamburg til Kristiania. 22. august fikk Stortinget **244 765 underskrifter**, og da alle var talt, var det nesten 280 000. Til sammenligning stemte 368 000 menn ja.`,
    { snakk: "Jørgen Løvland, som styrte regjeringen de dagene statsministeren var borte, sa at det kvinnene gjorde i august, var «et smukt blad i Norges historie» og ville hjelpe dem til å få den retten de krevde. Hvorfor kan en underskrift på en liste være et sterkere argument enn en god tale om likestilling?" },
    `### Steg for steg
    I dag betyr «folkestyre» at alle voksne kan være med. I 1814 mente nesten ingen det. Stemmeretten har vokst i trinn, og hvert trinn var en strid.`,
    { tab: [["Trinn", "Hvem presset på?", "Hva sa de som var imot?"], ["1898: menn", "Venstre og arbeiderbevegelsen", "Folk uten eiendom kan bli kjøpt eller styrt"], ["1913: kvinner", "Kvinneforeninger over hele landet", "Mannen stemmer for familien. Politikk hører ikke hjemmet til"], ["1919: fattige", "Arbeiderpartiet, mange lokale lag", "Den som får støtte, vil stemme på dem som gir mer"]], t: "Argumentene ligner på hverandre. De handler sjelden om hva folk har rett til, og ofte om hva de kan komme til å bruke retten til." },
    { f: trapp(), t: "Hvem som fikk stemme ved stortingsvalg. Aldersgrensen var 25 år i alle disse årene." },
    `Norge ble den første selvstendige staten i verden med **allmenn stemmerett** for både kvinner og menn. New Zealand, Australia og Finland var tidligere ute, men de styrte ikke seg selv fullt ut. Likevel var ordet «allmenn» for stort i 1913. Fikk du **fattigstøtte**, altså hjelp fra kommunen til mat og klær, mistet du stemmeretten helt fram til 1919. En arbeider kunne ha stemt i ti år og miste retten den vinteren fisken sviktet og barna ble syke.

    Å ha stemmerett er heller ikke det samme som at stemmen teller likt. I 1918 fikk Arbeiderpartiet en tredel av stemmene, men bare 18 av de 126 plassene på Stortinget. Landet var delt i små kretser, og bare vinneren i hver krets kom inn. Fra valget i 1921 ble plassene delt etter hvor stor andel av stemmene hvert parti fikk. Slik er det fortsatt.`,
    { f: F.tidslinje([[1884, "Parlamentarisme", "lilla"], [1898, "Alle menn", "bla"], [1913, "Alle kvinner", "oransje"], [1919, "Også fattige", "gronn"], [1978, "18 år", "rod"]], { b: 640 }), t: "Aldersgrensen gikk fra 25 til 23 år i 1920, videre til 21 i 1946, 20 i 1967 og 18 i 1978." },
    `### Hvorfor vant de?
    Ingen vant alene. Forklaringen har minst tre lag:

    - **Mennesker:** Gina Krog, Fredrikke Marie Qvam, Betzy Kjelsberg og tusener av andre holdt på i flere tiår. De organiserte, skrev, reiste og samlet inn.
    - **Forhold rundt dem:** Kvinner tok arbeid i fabrikker, på kontorer og i skolen. Jo flere som hadde egen lønn og betalte skatt, jo rarere ble det å si at mannen stemte for dem.
    - **Hendelser:** 1905 gjorde at landet trengte alle. Etterpå var det vanskelig å si at kvinnene ikke brydde seg om politikk.

    Folk skaper historien, men de velger ikke forholdene de gjør det under. En stemmerettskvinne i 1830 kunne ha vært like modig som Qvam. Hun ville ikke ha hatt hundrevis av foreninger i ryggen, telegraf og dampskip.`,
    { tenk: "Listene med underskrifter ligger i Stortingets arkiv den dag i dag. Hva kan de fortelle, brukt som *levning*? Tenk på hvem som har skrevet under, hvor, og med hvilken håndskrift.", svar: "For eksempel: hvor organisasjonene var sterke, hvilke steder som kom med, hvem som kunne skrive navnet sitt, hvem som skrev under samtidig (søstre, naboer, arbeidskamerater), og hvor fort folk kunne nås uten telefon og internett." },
    { visste: "Hansine Lorentzen fikk stemme første gang ved stortingsvalget i 1909, fordi hun og Edvard betalte nok skatt. Tjenestejenta deres måtte vente til 1915. Det er tretti skritt fra bakeriet til Arbeiderforeningen, der valget ble holdt.", navn: "Tretti skritt" }
  ], oppg: [
    { grad: 1, sp: "Hvem kunne stemme ved stortingsvalg i 1899? Svar ja eller nei: a) en fisker på 30 år b) en lærerinne på 30 år c) en gårdbruker på 22 år d) en arbeidsledig mann på 40 år som fikk fattigstøtte", svar: "a) ja b) nei c) nei, aldersgrensen var 25 år d) nei" },
    { grad: 2, sp: "Forklar forskjellen på *stemmerett* og *innflytelse*. Bruk stortingsvalget i 1918 som eksempel.", svar: "Stemmerett betyr at du får lov til å stemme. Innflytelse er hvor mye stemmen din får å si. I 1918 hadde mange arbeidere stemmerett, men partiet deres fikk 18 av 126 plasser, omtrent hver sjuende, for en tredel av stemmene. Valgordningen gjorde stemmene deres mindre verdt." },
    { grad: 3, sp: "Skriv to innlegg på tre–fire setninger fra 1912: ett for og ett mot stemmerett for alle kvinner. Motstanderen skal være så overbevisende som mulig, uten at du er enig.", svar: "Et godt svar bruker argumenter fra tiden. For: Kvinner arbeider, betaler skatt og må følge lovene. Da må de få være med på å lage dem. Mot: Familien er én enhet, og mannen taler for den. Kommer partistriden inn i stua, blir hjemmet splittet. Motstanderen skal høres ut som et menneske som mener det, ikke som en karikatur." },
    { grad: 4, sp: "Tre kretser med 1000 velgere hver velger én representant hver. Den som får flest stemmer i kretsen, vinner. Krets 1: Høyre 450, Venstre 400, Arbeiderpartiet 150. Krets 2: Høyre 430, Venstre 420, Arbeiderpartiet 150. Krets 3: Høyre 100, Venstre 300, Arbeiderpartiet 600. (Tallene er laget for øving.) a) Hvor mange plasser får hvert parti? b) Hvor mange stemmer har hvert parti i alt? c) Hva er merkelig med resultatet? d) Finn en grunn til at noen likevel kan like slike kretser.", svar: "a) Høyre 2, Arbeiderpartiet 1, Venstre ingen. b) Høyre 980, Venstre 1120, Arbeiderpartiet 900. c) Venstre har flest stemmer og får ingen plass. Alle stemmene som ble gitt til en taper, faller bort. Etter andel av stemmene ville hvert parti ha fått én plass. d) Hver krets får sin egen representant, som velgerne kjenner og kan stille til ansvar. Det blir også lettere å få et flertall som kan styre." },
    { grad: 4, sp: "Noen sier: «Kvinnene *fikk* stemmerett i 1913.» Andre sier: «Kvinnene *vant* stemmeretten i 1913.» Hva er forskjellen, og hvilket ord passer best til det du har lest?", svar: "*Fikk* gjør Stortinget til den som handler, som om det var en gave. *Vant* gjør kvinnene til dem som handler, og viser at det var en kamp. Kildene taler for *vant*: telegrammet, 280 000 underskrifter og foreninger i flere tiår. Men det var et storting av menn som vedtok det, så et presist svar kan være: Kvinnene presset fram et vedtak som Stortinget gjorde." },
    { grad: 5, sp: "I 2026 er det fortsatt folk som bor i Norge, men ikke har stemmerett ved stortingsvalg: ungdom under 18 år og voksne uten norsk statsborgerskap. Velg én av gruppene. Hvilke av argumentene fra 1898, 1913 og 1919 blir brukt om den i dag? Er de bedre nå?", svar: "Et godt svar finner likheter og forskjeller. Om 16-åringer sies det at de kan bli påvirket av andre, slik det ble sagt om folk uten eiendom. Men alder går over for alle, og det gjorde ikke kjønn. Om folk uten statsborgerskap kan man si at de bor her, betaler skatt og følger lovene. Mot det taler at de kan ha stemmerett i et annet land og kan søke om statsborgerskap. Ved kommunevalg er reglene annerledes: der kan mange utenlandske borgere stemme. Svaret bør si hva som veier tyngst." }
  ] },
  /* ---------- 1C ---------- */
  { navn: "Lampene som slukket", ferd: ["sf9-forste"], km: "KM14699 KM14702", antall: [1, 1, 1, 1, 1], inn: [
    `Om kvelden 3. august 1914 sto den britiske utenriksministeren Edward Grey ved et vindu i London og så en mann tenne gatelyktene. Til den som sto ved siden av, sa han noe han senere gjenga i memoarene sine: «The lamps are going out all over Europe, we shall not see them lit again in our life-time.»

    På norsk: Lampene slukkes over hele Europa. Vi kommer ikke til å se dem tent igjen i vår levetid.

    To måneder tidligere hadde nesten ingen i Europa ventet krig. Fire år senere var omtrent 18 millioner soldater og sivile døde. Hvordan går det an?`,
    { f: F.kart("europa", { farg: { DE: "rod", AT: "rod", HU: "rod", GB: "bla", FR: "bla", RU: "bla", RS: "bla", NO: "gronn", SE: "gronn", DK: "gronn", ES: "gronn", NL: "gronn", CH: "gronn" }, punkt: [STED("Sarajevo", "oransje", "v")], utsnitt: [38, -9, 62, 38], alt: "Kart over Europa. Røde land: Tyskland og Østerrike-Ungarn. Blå: Storbritannia, Frankrike, Russland og Serbia. Grønne: nøytrale land, blant annet Norge. Sarajevo er merket." }), t: "Sommeren 1914 med dagens grenser. Rødt: Tyskland og Østerrike-Ungarn (som var mye større enn Østerrike og Ungarn er nå). Blått: motstanderne. Grønt: noen av landene som holdt seg nøytrale. Italia ventet til 1915 og skiftet da side." },
    `### Årsakene lå klare
    Historikere skiller mellom de **langsiktige årsakene**, som gjør en hendelse mulig, og den **utløsende årsaken**, som setter den i gang. I 1914 var fire langsiktige årsaker på plass:

    - **Allianser.** Tyskland, Østerrike-Ungarn og Italia på den ene siden, Frankrike, Russland og Storbritannia på den andre. En **allianse** er et løfte om å hjelpe hverandre i krig. Det skal skremme fienden fra å angripe. Men når et lite land har en stor venn, og vennen har en venn, kan en liten krig bli en stor.
    - **Opprustning.** Tyskland bygde en stor krigsflåte. Storbritannia, som levde av havet, svarte med flere og større skip. Ingen våget å slutte først. På land hadde generalene planer som måtte settes i gang raskt, for den som fikk soldatene sine til grensen først, hadde et forsprang.
    - **Nasjonalisme.** Mange mente at deres eget folk var bedre enn andres, eller at det måtte få sin egen stat. Østerrike-Ungarn var satt sammen av mange folkeslag, og flere av dem ville ut. Nabolandet Serbia ville samle alle serbere i én stat, også dem som bodde i Østerrike-Ungarn.
    - **Imperialisme.** Stormaktene hadde delt mye av verden mellom seg og kranglet om resten. Tyskland ble samlet til ett rike først i 1871 og kom sent til bordet. Mange tyskere mente at de hadde fått for lite.

    Hver for seg førte ingen av disse til storkrig. Det farlige var at de virket sammen. Nasjonalismen gjorde Balkan urolig. Alliansene kunne dra stormaktene inn i uroen. Opprustningen gjorde at alt hastet når det først begynte. Og etter tjue år med kappløp stolte ingen på at de andre mente det de sa.`,
    `### Noen valgte
    28. juni 1914 ble tronfølgeren i Østerrike-Ungarn, Franz Ferdinand, og kona hans, Sophie, skutt i Sarajevo. Gjerningsmannen, Gavrilo Princip, var 19 år og bosnisk serber. Det var den utløsende hendelsen. Men et attentat er ikke en verdenskrig. Mellom skuddene og krigen gikk det fem uker, og i de ukene satt det menn rundt bord og valgte.`,
    { f: juli(), t: "Hvert felt i midten er en beslutning. Hver av dem kunne ha vært en annen." },
    { eks: "Hvem hadde skylden for første verdenskrig?", los: ["*Freden sa:* Tyskland og de som kjempet sammen med det. Det står i artikkel 231 i fredsavtalen fra Versailles i 1919.", "*Motbelegg:* Østerrike-Ungarn stilte krav til Serbia som var laget for å bli avvist. Russland var den første stormakten som mobiliserte hele hæren, 30. juli. Alle hadde krigsplaner som forutsatte at man slo til raskt.", "*Hvorfor det likevel ikke er «alles skyld»:* Tyskland lovte Østerrike-Ungarn støtte uansett hva det gjorde, og gikk inn i Belgia, som var nøytralt. Noen valg gjorde krigen mer sannsynlig enn andre.", "*Konklusjon:* Historikere er fortsatt uenige om fordelingen. De fleste gir flere land en del av ansvaret, og mange gir Tyskland og Østerrike-Ungarn den største. En god drøfting viser hvem som hadde et valg, og når."] },
    `### Teknologien var foran fantasien
    Mange trodde krigen ville være over til jul. Tyske soldater skrev «Tur til Paris» på togvognene. Så møtte de maskingevær, piggtråd og kanoner som rakk mye lenger enn før. Den som reiste seg og gikk framover, ble skutt. Derfor gravde begge sider seg ned. **Skyttergravene** på **vestfronten** gikk fra Nordsjøen til Sveits, og i tre år flyttet de seg nesten ikke.

    Tallene er vanskelige å forstå. 1. juli 1916, den første dagen i slaget ved Somme, ble nesten 20 000 britiske soldater drept. Det er like mange som bor i en middels stor norsk by. Nye våpen kom til: ubåter, giftgass, fly og stridsvogner. Fabrikkene hjemme måtte lage dem, og siden mennene var borte, var det ofte kvinner som sto ved maskinene. En slik krig, der hele samfunnet blir en del av krigføringen, kalles **total krig**.`,
    { les: "Fra Strandgata", tekst: `Peder Nyborg i nummer 5 var matros på dampskipet «Ternvik». Han var 29 år. Torsdag 19. april 1917 ble skipet torpedert vest for Irland, med hvete i lasten og norsk flagg malt på skutesiden. Han satt tre døgn i livbåt. 21 mann hadde vært om bord, og 14 kom hjem.

    Krigen som nesten tok livet av ham, var landet hans ikke med i. I 1919 gikk han i land for godt. Han tok med seg styrbordslykta fra en skute som skulle hugges, og et krus.` },
    `### Nøytralt, men ikke utenfor
    Norge var **nøytralt**. Det betyr at landet ikke tok parti. Men Norge levde av å frakte varer over havet, og Storbritannia trengte skipene. Tyske ubåter senket dem, også de nøytrale. Regnet med alle krigsforlis mistet Norge 889 skip og 2123 sjøfolk. Våren 1917 var verst.

    I land ble noen svært rike på frakt og aksjer. De fleste merket krigen på prisene. Årene kalles **dyrtiden**.`,
    { f: F.soyler([["1914", 1.9], ["1916", 2.6], ["1918", 4.5], ["1920", 5.5]], { b: 340, h: 220 }), t: "Prisnivået i Norge, der 2015 er satt til 100. Kilde: SSB, konsumprisindeksen.", side: true },
    `En vare som kostet 1 krone i 1914, kostet i snitt nesten 2,40 kroner i 1918. For en arbeider som hadde fått doblet lønna, betydde det at han var blitt fattigere. På toppen kom **spanskesyken**, en influensa som tok omtrent 15 000 liv i Norge. Den rammet særlig barn og unge voksne.`,
    `### Freden
    Klokka elleve 11. november 1918 ble det stille. Freden ble skrevet i Versailles sommeren etter, uten at tyskerne fikk være med på forhandlingene. Tyskland mistet nærmere 13 prosent av landet, alle koloniene og det meste av hæren, og skulle betale en enorm erstatning. `,
    { f: F.kart("europa", { farg: { FI: "gronn", EE: "gronn", LV: "gronn", LT: "gronn", PL: "gronn", CZ: "gronn", SK: "gronn" }, utsnitt: [44, 4, 70, 34], maks: 420, alt: "Kart over Europa der Finland, Estland, Latvia, Litauen, Polen, Tsjekkia og Slovakia er grønne." }), t: "Grønt: noen av statene som ble selvstendige etter krigen, med dagens grenser. Tsjekkia og Slovakia var ett land fram til 1993.", side: true },
    `Keiserdømmene i Tyskland, Østerrike-Ungarn og Russland var borte. Den amerikanske presidenten Woodrow Wilson mente at hvert folk burde få styre seg selv, og på kartet dukket det opp nye stater, som Polen, Tsjekkoslovakia, Finland og de baltiske landene.

    Men folk bodde ikke sortert etter språk. Over tre millioner tysktalende havnet i Tsjekkoslovakia, og millioner av ungarere ble boende utenfor Ungarn. Grensene løste noen gamle konflikter og laget noen nye.

    Var freden for hard? Det var folk uenige om alt da. Franskmennene hadde hatt krigen på sin egen jord og syntes at den var for mild. Den britiske økonomen John Maynard Keynes sluttet i protest og skrev at et fattig Tyskland ville gjøre hele Europa fattigere. Mange historikere mener at freden var hard nok til å gjøre tyskerne sinte, men ikke hard nok til å hindre landet i å bli sterkt igjen.

    **Folkeforbundet** skulle sørge for at det aldri hendte på nytt. Landene skulle snakke sammen før de skjøt. Men forbundet hadde ingen soldater, og USA, som hadde foreslått det, ble aldri med.

    Edward Grey døde i 1933, samme år som Hitler fikk makten. Han fikk se lampene tent. Han slapp å se dem slukket igjen.`,
    { snakk: "«Hvis Franz Ferdinand ikke hadde blitt skutt, hadde det ikke blitt krig.» Er du enig? Hvilken av de fire langsiktige årsakene ville du ha fjernet hvis du kunne fjerne én?" }
  ], oppg: [
    { grad: 1, sp: "Langsiktig årsak, utløsende årsak eller konsekvens? a) skuddene i Sarajevo b) allianser c) Folkeforbundet d) opprustning e) at Polen ble en egen stat", svar: "a) utløsende b) langsiktig c) konsekvens d) langsiktig e) konsekvens" },
    { grad: 2, sp: "Hvorfor kunne en krig mellom to land bli til en krig mellom mange? Tegn en kjede med minst fem ledd.", svar: "For eksempel: Østerrike-Ungarn angriper Serbia → Russland støtter Serbia og mobiliserer → Tyskland støtter Østerrike-Ungarn og erklærer Russland krig → Frankrike er alliert med Russland → Tyskland går gjennom Belgia for å slå Frankrike → Storbritannia går inn i krigen." },
    { grad: 3, sp: "Bruk tallene i søylediagrammet. a) Hvor mange ganger så høyt var prisnivået i 1920 som i 1914? b) En lønn på 100 kroner i måneden i 1914 var steget til 250 i 1920. Var kjøpekraften større eller mindre?", svar: "a) 5,5 : 1,9 ≈ 2,9 ganger. b) Lønna var 2,5 ganger så høy, prisene 2,9 ganger så høye. Kjøpekraften var altså mindre. Han måtte ha hatt omtrent 290 kroner for å klare seg like godt." },
    { grad: 4, sp: "Peder ble torpedert i et nøytralt skip. Drøft om Norge egentlig var nøytralt. Finn minst to argumenter for hver side.", svar: "For: Norge sendte ikke soldater, var ikke med i noen allianse og handlet med begge sider. Mot: Handelsflåten fraktet varer Storbritannia var avhengig av, og norske redere tjente på krigen. Tyskland så skipene som en del av fiendens forsyning. Et godt svar skiller mellom det Norge *sa* det var, og hvordan det *virket*." },
    { grad: 4, sp: "Tegn en øy med ti landsbyer. I seks av dem snakker folk ett språk, i fire et annet, og de ligger blandet. a) Trekk en grense som gir hvert folk sin egen stat. b) Hvor mange landsbyer havnet på feil side? c) Foreslå to måter å gi dem trygghet på uten å flytte verken folk eller grense. d) Hva har dette med freden i 1919 å gjøre?", svar: "b) Ligger landsbyene godt blandet, er det nesten umulig å få null. c) For eksempel rett til skole på eget språk, egne plasser i folkeforsamlingen, eller en grense det er lett å krysse. d) Også i 1919 bodde folk om hverandre, så hver ny stat fikk minoriteter. Det ga land som Tyskland og Ungarn noe å kreve tilbake." },
    { grad: 5, sp: "Velg én av de seks datoene i figuren om juli 1914. Skriv et kort råd til den som skulle bestemme. Rådet skal bruke bare det man kunne vite *da*. Forklar til slutt hvorfor det er viktig ikke å bruke det vi vet nå.", svar: "Et godt svar bygger på opplysninger fra tiden, for eksempel til tsaren 30. juli: Mobiliserer vi, vil Tyskland se det som et angrep. Vent to dager og be om forhandlinger. Det er viktig fordi de som valgte, ikke visste at krigen ville vare i fire år. Bruker vi fasiten vår mot dem, forstår vi ikke hvorfor kloke mennesker valgte galt, og da lærer vi heller ikke å kjenne igjen situasjonen neste gang." }
  ] },
  /* ---------- 1D ---------- */
  { navn: "Brød, fred og jord", ferd: ["sf9-russland"], km: "KM14699 KM14714", antall: [1, 1, 1, 1, 1], inn: [
    `Hver sommer kom russerne. De seilte rundt Nordkapp med rugmel og byttet det mot fisk, og slik hadde det vært siden 1700-tallet. **Pomorhandelen** ga Nord-Norge brød. Edvard Lorentzen i nummer 3 bakte på russisk mel.

    Så kom krigen, og så kom 1917. Skutene ble borte, og de kom ikke tilbake.`,
    `### Et rike som gikk i stykker
    Russland i 1914 var enormt, fattig og styrt ovenfra. **Tsaren**, Nikolaj 2., bestemte nesten alt. De fleste innbyggerne var bønder, og mange av dem hadde for lite jord til å leve av. I byene vokste det fram fabrikker der arbeidsdagen var lang og lønna lav. I 1905 hadde soldater skutt på demonstranter i hovedstaden, og over hundre ble drept. Etterpå fikk landet en folkeforsamling, dumaen, men tsaren beholdt makten.

    Verdenskrigen gjorde det siste. Millioner av bønder ble soldater, togene fraktet kanoner i stedet for korn, og i byene sto folk i kø for brød som ikke fantes.

    8. mars 1917 begynte demonstrasjonene i hovedstaden Petrograd, mot krigen, prisene og sulten. Tsaren sendte soldater mot folkemengden, og mange ble drept. Dagen etter gikk soldatene over til demonstrantene. Fra da av hadde ikke tsaren noe å styre med. En uke etter at det begynte, gikk han av.`,
    { visste: "Dronning Maud i Norge var søskenbarn med både den tyske keiseren og den russiske tsaren, og broren hennes var konge i Storbritannia. De tre mennene skrev brev til hverandre og hadde vært gjester i de samme bryllupene. I juli 1914 sendte keiseren og tsaren telegrammer der de ba hverandre om å holde fred. De undertegnet med «Willy» og «Nicky»." },
    { regel: "Et diktatur faller sjelden fordi folk er misfornøyde. Det faller når de som skal lyde ordre, slutter å gjøre det.", navn: "Hvor makten sitter" },
    `### Den andre revolusjonen
    En **provisorisk**, altså midlertidig, regjering lovte frie valg. Men den fortsatte krigen, og den utsatte det bøndene ventet på: jorda. Den hadde heller ikke kontroll over landet. Ved siden av den satt **sovjetene**, råd valgt av arbeidere og soldater, og mange lystret dem først. Utover sommeren gikk soldatene hjem i tusenvis, og på landet tok bøndene jorda selv.

    Vladimir Lenin ledet et lite, strengt organisert parti som het **bolsjevikene**. De var **kommunister**. De ville at fabrikker og jord skulle eies i fellesskap, og at arbeiderne skulle styre. Parolen deres var kort: fred, jord og brød. Den lovte tre ting regjeringen ikke hadde gitt. Partiet var ikke størst i landet, men i september hadde det flertall i sovjetene i de to største byene, og der sto soldatene.

    7. november 1917 tok bolsjevikene makten med våpen. Dagen het 25. oktober i den gamle russiske kalenderen, og derfor heter det **oktoberrevolusjonen**.`,
    { tab: [["", "Februar 1917", "Oktober 1917"], ["Hvem?", "Arbeidere, kvinner og soldater i gatene", "Ett parti, ledet av Lenin og Trotskij"], ["Planlagt?", "Nei, den vokste nedenfra", "Ja, i detalj"], ["Mål", "Slutt på krig, sult og tsarstyre", "Sosialistisk stat"], ["Resultat", "Tsaren går av, frie valg blir lovet", "Bolsjevikene styrer alene"]], t: "To revolusjoner på ett år. I vår kalender skjedde de i mars og november." },
    `### Fra løfter til terror
    Lenin sluttet fred med Tyskland, og bøndene fikk jord. Men da det ble holdt valg, fikk ikke bolsjevikene flertall. De løste opp forsamlingen etter én dag. Så fulgte tre år med borgerkrig. Den, sulten og sykdommene tok flere millioner liv. I krigen ble alt styrt fra toppen: maten, fabrikkene og avisene. Et hemmelig politi kunne fengsle folk uten dom. Da krigen var vunnet, ga partiet ikke makten fra seg igjen. I 1922 ble **Sovjetunionen** opprettet, en stat med bare ett lovlig parti.

    Etter at Lenin døde i 1924, tok **Josef Stalin** gradvis over. Landet skulle bli en industrimakt på få år. Bøndene ble tvunget inn i felles bruk, og kornet ble tatt fra dem. I 1932 og 1933 døde trolig tre til fire millioner mennesker av sult i Ukraina alene. Ukrainerne kaller det **holodomor**. I 1937 og 1938 ble hundretusener skutt eller sendt i leir, ofte for noe de aldri hadde gjort.`,
    { eks: "På et kjent fotografi går Stalin ved siden av Nikolaj Jezjov, sjefen for det hemmelige politiet. I 1940 ble Jezjov henrettet. I senere utgaver av bildet er han borte. Der han sto, er det vann. Hva kan bildet brukes til som kilde?", los: ["*Som beretning* er det senere bildet falskt. Det forteller at Stalin gikk alene.", "*Som levning* er det svært ærlig. Det viser at staten ville bestemme hva folk husket, og at den hadde folk ansatt til å gjøre det.", "*Hvordan vet vi det?* Den første utgaven finnes fortsatt. Uten den hadde ingen kunnet se at noe manglet.", "*Derfor* er det å ta vare på flere utgaver av det samme, i arkiver, bøker og hjem, også et vern mot makt."] },
    `### Hva hadde det med Norge å gjøre?
    En hel del. Arbeidere over hele Europa hadde sett at det gikk an, og arbeidsgivere og regjeringer hadde sett det samme. I Norge ble åtte timers arbeidsdag innført i 1919. Et viktig motiv var å unngå at uroen spredte seg. Arbeiderpartiet var noen år med i Komintern, den internasjonale organisasjonen som ble ledet fra Moskva, men brøt ut i 1923 og valgte etter hvert å vinne makten ved valg.

    Norge og Russland ligger side om side. Begge hadde fattige bønder, sinte arbeidere og en konge eller tsar som sa nei. Hvorfor ble det revolusjon i det ene landet og lover i det andre?`,
    { tenk: "Prøv å svare før du leser videre. Finn minst tre forskjeller mellom Norge og Russland omkring 1905–1917.", svar: "For eksempel: Norge hadde et storting og parlamentarisme, så misnøye kunne bli til politikk. Mange norske bønder eide jorda si. Norge var ikke med i krigen og hadde ikke millioner av væpnede, sultne soldater. Foreninger og aviser var lovlige, så folk kunne organisere seg åpent. Landet var lite." },
    `Et svar er at den som kan vinne noe ved å stemme, streike og forhandle, har mindre grunn til å gripe til våpen. Det betyr ikke at misnøyen var mindre i Norge. Den hadde bare en dør å gå ut av.`,
    { snakk: "Mange som støttet revolusjonen i 1917, gjorde det fordi de ville ha slutt på krig og urett. Hvor gikk det galt? Var det planen, menneskene, krigen eller at det ikke fantes noen som kunne si stopp?" },
    `### Test deg selv
    Oppgavene under er blandet: Noen hører til 1D, andre til hele kapitlet, og ingen sier hvilke. Svar først, og bla etterpå. Dagboken bruker du i én av dem.`,
    { f: F.kilde("Edvard stemte igaar. Han kom hjem og sa at det var gjort paa to minutter. Jeg har faaet 212 navne paa en uge, og ingen har spurt mig hvad jeg selv mener om Kongen.", { slag: "dagbok", hvem: "Hansine Lorentzen", naar: "mandag 14. august 1905", tenkt: true }), t: "Rettskrivningen er slik den ofte var i 1905 (laget for øving)." }
  ], oppg: [
    { grad: 1, sp: "Sett i rekkefølge: a) Sovjetunionen blir opprettet b) tsaren går av c) bolsjevikene tar makten d) første verdenskrig begynner e) Stalin tar over", svar: "d) 1914, b) mars 1917, c) november 1917, a) 1922, e) etter 1924" },
    { grad: 2, sp: "Forklar hvorfor hvert av ordene *fred*, *jord* og *brød* traff så mange i 1917. Hvem ventet på hva?", svar: "Fred: soldatene og familiene deres, for millioner av russiske soldater var drept, såret eller tatt til fange. Jord: bøndene, som var de fleste, og som hadde for lite å leve av. Brød: folk i byene, der maten ikke kom fram og prisene steg." },
    { grad: 4, sp: "Bolsjevikene hadde flertall i sovjetene i de største byene høsten 1917. Ved valget senere på året fikk de omtrent en firedel av stemmene i landet. a) Hvordan kan begge deler være riktig? b) Hva gjorde de da forsamlingen møttes? c) Hva sier det om forskjellen på å *ta* makten og å *få* den?", svar: "a) I byene bodde arbeiderne og soldatene, som støttet dem. De fleste russere bodde på landet, og mange bønder stemte på et annet parti. b) De løste opp forsamlingen etter én dag. c) Den som får makten ved valg, kan miste den ved neste valg. Den som tar den, må holde på den med tvang når flertallet er imot." },
    { grad: 3, sp: "Finn feilene: «Februarrevolusjonen var i november 1917. Lenin hadde planlagt den i mange år. Da tsaren gikk av, tok bolsjevikene makten samme dag og holdt et valg som de vant.»", svar: "Februarrevolusjonen var i mars etter vår kalender. Den var ikke planlagt, men vokste fram av demonstrasjoner, og Lenin var i Sveits. Etter tsaren kom en provisorisk regjering, og bolsjevikene tok makten først i november. I valget etterpå fikk de ikke flertall, og de løste opp forsamlingen." },
    { grad: 4, sp: "Sammenlign unionsoppløsningen i 1905 med oktoberrevolusjonen i 1917: hvem handlet, hvordan ble det gjort lovlig, og hva hendte med motstanderne? Lag gjerne en tabell.", svar: "1905: Et valgt storting handlet, enstemmig. Vedtaket ble bekreftet i folkeavstemning og forhandlet fram med Sverige. De 184 som stemte nei, kunne leve videre som før. 1917: Ett parti handlet med våpen. Forsamlingen som skulle ha bestemt, ble oppløst da den hadde feil flertall. Motstanderne ble fengslet, drept eller flyktet, og det ble borgerkrig." },
    { grad: 5, sp: "«Uten første verdenskrig hadde det ikke blitt noen kommunistisk revolusjon i Russland.» Drøft påstanden. Bruk skillet mellom langsiktige og utløsende årsaker.", svar: "Et godt svar viser at fattigdom, mangel på jord og tsarens makt var langsiktige årsaker som fantes før krigen, og at det hadde vært opprør i 1905. Krigen gjorde dem akutte: sult, soldater med våpen og en regjering som ikke turde slutte fred. Uten krigen kunne det ha kommet reformer eller en annen revolusjon. Konklusjonen kan gå begge veier, men skal si at vi ikke kan vite det, og hvorfor påstanden likevel er rimelig eller urimelig." },
    { grad: 1, sp: "Rett det som er feil i hver setning: a) Kvinner stemte ved folkeavstemningen i august 1905. b) Norge kjempet på britisk side i første verdenskrig. c) Folkeforbundet ble opprettet for å starte krigen. d) I 1905 sa den svenske kongen ja til loven om egne norske konsuler.", svar: "a) Bare menn fikk stemme. Kvinnene samlet underskrifter. b) Norge var nøytralt, men skipene fraktet varer til britene, og mange ble senket. c) Folkeforbundet kom etter krigen og skulle hindre nye kriger. d) Han sa nei, og da gikk den norske regjeringen av." },
    { grad: 2, sp: "Sett i riktig rekkefølge, og skriv årstallet: *kvinner får allmenn stemmerett, freden i Versailles, prins Carl blir konge, bolsjevikene tar makten, skuddene i Sarajevo.*", svar: "Prins Carl blir konge (1905), kvinner får allmenn stemmerett (1913), skuddene i Sarajevo (1914), bolsjevikene tar makten (1917), freden i Versailles (1919)." },
    { grad: 3, sp: "Les dagboken. a) Hva kan den fortelle oss om stemmeretten i 1905? b) Hva kan den ikke fortelle? c) Er 212 underskrifter mye? Hva måtte du vite for å svare?", svar: "a) At kvinner arbeidet for å bli hørt, og at en av dem la merke til hvor lite det kostet mannen å stemme. b) Den sier ikke hva andre kvinner mente, og heller ikke hva Hansine mente. Hun klager over at ingen har spurt, men skriver det ikke selv. c) Du måtte vite hvor mange voksne kvinner som bodde i Ternvik, og hvor mange andre lister som gikk rundt." },
    { grad: 4, sp: "I 1905 sto soldater på begge sider av grensen, og det ble fred. I 1914 ble det krig på fem uker. Forklar forskjellen. Bruk ordene *allianse*, *forhandling* og *valg*.", svar: "Et godt svar sier at Norge og Sverige ikke hadde allianser som dro andre inn, og at begge ga noe i forhandlingene i Karlstad. I 1914 hadde stormaktene lovet hverandre hjelp og laget krigsplaner som måtte settes i gang raskt. Begge ganger var det valg: Regjeringene i 1905 valgte å snakke sammen, mens flere i 1914 valgte å ta sjansen på krig. Det kan legges til at Norge og Sverige også hadde mye felles og lite å vinne." },
    { grad: 5, sp: "Velg én person: Fredrikke Marie Qvam, Edward Grey eller en soldat som får ordre om å skyte i Petrograd i 1917. Skriv 120–150 ord om valget personen sto foran. Hva visste personen? Hva kostet det å si nei? Hva kunne ha gått annerledes?", svar: "Et godt svar holder seg til det personen kunne vite da. Soldaten visste for eksempel at ulydighet kunne straffes med døden, men også at moren hans sto i den samme brødkøen. Én soldat som nekter, blir straffet. Når et helt regiment nekter, faller tsaren. Svaret skal ha minst én nøktern «hvis … ikke hadde …», og si hva som er usikkert." }
  ] }
  ],
  sam: ["Unionen med Sverige ble oppløst 7. juni 1905. Fredsvilje og forhandlinger hindret krig.", "Parlamentarisme (1884) betyr at en regjering ikke kan sitte mot flertallet på Stortinget.", "Stemmeretten kom i trinn: menn i 1898, kvinner i 1913, også de som fikk fattigstøtte i 1919. Hvert trinn ble kjempet fram.", "Første verdenskrig hadde langsiktige årsaker, en utløsende hendelse og en rekke valg.", "Norge var nøytralt, men mistet over 2000 sjøfolk og fikk dyrtid.", "To revolusjoner i Russland i 1917: Den første veltet tsaren, den andre ga ett parti makten.", "Når du spør om noe kunne ha gått annerledes, må du finne ut hvem som hadde et valg, og hva de visste da."],
  samf: H.sjekkliste("Når du forklarer en konflikt", ["Langsiktige årsaker og utløsende hendelse er skilt fra hverandre", "Det går fram hvem som hadde et valg, og når", "Forklaringen bruker det de visste da, ikke det vi vet nå", "Både nære og fjerne følger er med", "«Hvis … ikke hadde …» er begrunnet, og usikkerheten er sagt"])
}
]);
}
