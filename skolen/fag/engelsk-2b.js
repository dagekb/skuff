/* Stjernereisen: engelsk, 2. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-2.js. */
{
/* ---------- Hjelpere ---------- */
const en = t => `{en:${t}}`, L = (t, vis) => ({ lyd: en(t), lydtekst: en(vis || t) });   // L: det som leses på engelsk. Vises som tekst på enheter uten stemme
const LN = (t, no) => ({ lyd: en(t), lydtekst: `«${no}»` });   // når det engelske ordet er svaret: teksten som vises, er den norske betydningen
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const andOg = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " and " + l[l.length - 1];
const andre = (r, l, n, ikke = () => false) => r.bland(l).filter(x => !ikke(x)).slice(0, n);
const an = w => (/^[aeiou]/i.test(w) && !/^(un[iy]|one|use)/i.test(w) ? "an " : "a ") + w;
// Utsnitt av en liste som er ordnet fra lett til vanskelig
const vindu = (l, n, b = .5) => l.slice(Math.floor((n - 1) * (1 - b) / 4 * l.length), Math.max(6, Math.ceil(((n - 1) * (1 - b) / 4 + b) * l.length)));
// Det usynlige tegnet etter bildet gjør at bildet ikke sier det norske ordet når man trykker på det
const em = (e, s = 62) => F.svg(92, 84, `<text x="46" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}\u200b</text>`, { maks: 120 });
const bi = (e, t) => { const f = String(e)[0] === "<" ? e : em(e); return t ? { f, t } : { f }; };
const storT = (t, s = 30) => `<div style="font-size:${s}px;font-weight:800;line-height:1.35;text-align:center;max-width:480px">${T(t)}</div>`;
const rad = l => `<div style="display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap">${l.map(x => `<div style="flex:0 1 auto;min-width:64px;max-width:150px;text-align:center">${x}</div>`).join("")}</div>`;
const erE = t => /\p{Extended_Pictographic}|\u20e3/u.test(t);
// Kort med bilde og ord på rad: [["🐱", "cat"], "→", ["🐱", ["c", ["at", "rod"]]], …]. Ordet kan ha farge på deler. Bildet kan være en egen tegning (svg).
const kort = (l, { d = .1, p = .55, s = 25 } = {}) => {
  let x = 6, ut = "";
  l.forEach((k, i) => {
    if (typeof k === "string") { ut += A.vis(F.tx(x + 16, 64, k, { s: 32, f: "graa" }), d + i * p); x += 36; return; }
    const [e, o] = k, dl = (Array.isArray(o) ? o : [o || ""]).map(q => Array.isArray(q) ? q : [q]), lengde = dl.reduce((a, q) => a + q[0].length, 0), w = Math.max(84, lengde * s * .6 + 18);
    ut += A.inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="${o ? 116 : 84}" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + (e[0] === "<" ? e.replace(/<svg viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg viewBox="${v}" x="${rd(x + w / 2 - 38)}" y="8" width="76" height="72">`) : erE(e) ? `<text x="${rd(x + w / 2)}" y="63" font-size="48" text-anchor="middle">${e}</text>` : F.tx(x + w / 2, 64, e, { s: 46, f: "lilla" })) + (o ? `<text x="${rd(x + w / 2)}" y="104" font-size="${s}" font-weight="800" text-anchor="middle">${dl.map(([t, f]) => `<tspan fill="${fv(f)}">${escT(t)}</tspan>`).join("")}</text>` : ""), d + i * p); x += w + 10;
  });
  return F.svg(x, l.some(k => typeof k !== "string" && k[1]) ? 126 : 94, ut, { maks: Math.min(560, x * 1.15) });
};
// Ordliste: "cat;katt;🐱;et hint på norsk|…". «~» foran: kan ikke telles (some milk). «+» foran: flertall (glasses).
const ordliste = s => s.trim().split("|").map(q => { const [w, no, e, h] = q.trim().split(";"), m = /^[~+]/.test(w) ? w[0] : "", x = { en: w.replace(/^[~+]/, ""), no, e, h, m }; x.a = m ? x.en : an(x.en); x.b = e ? bi(e) : null; return x; });
const finn = (l, w) => w.split(" ").map(q => l.find(x => x.en === q.replace(/_/g, " ")) || (() => { throw new Error("Finner ikke ordet " + q); })());
const kortOrd = x => [x.e, x.en], losOrd = x => ({ t: `${en(stor1(x.en))} betyr **${x.no}**.`, f: kort([kortOrd(x)]) });
const losFlere = l => ({ t: l.map(x => `${en(stor1(x.en))} betyr ${x.no}.`).join(" "), f: kort(l.slice(0, 4).map(kortOrd), { s: 20 }) });
const JA = ["👍 Ja", "👎 Nei"], IGJEN = "Trykk på «Hør» en gang til. Si ordet selv også.", ETT = "Hør en gang til, og ta ett ord om gangen.";
// Lytteoppgavene. x: ordet det spørres etter, feil: andre ord. si: hele det som leses, når det er mer enn ordet
const LY = {
  finn: (x, feil, { sp = "Hør på ordet. Hvilket bilde passer?", si = x.en, hint = x.h || IGJEN, los = losOrd(x), b = q => q.b } = {}) => ({ type: "valg", sp, ...L(si), svar: b(x), feil: feil.map(b), hint, losning: los }),
  // Stemmer det du hører, med bildet? y er ordet som sies
  janei: (x, y, { sp = "Hør. Stemmer det med bildet?", si = w => `It's ${w.a}.`, hint = IGJEN, fig, los } = {}) => ({ type: "valg", sp, ...L(si(y)), fig: fig || rad([em(x.e, 70)]), valg: JA, svar: JA[x === y ? 0 : 1], hint, losning: los || (x === y ? { t: `Ja! ${en(stor1(x.en))} betyr **${x.no}**.`, f: kort([kortOrd(x)]) } : { t: `Nei. Du hørte ${en(y.en)}, og det betyr **${y.no}**. Bildet viser ${en(x.en)}.`, f: kort([kortOrd(x)]) }) }),
  flere: (l, feil, { sp = "Hør godt etter. Trykk på **alle** du hører.", si = l.map(x => stor1(x.en)).join(". ") + ".", hint = ETT, los = losFlere(l) } = {}) => ({ type: "flervalg", sp, ...L(si), riktige: l.map(x => x.b), feil: feil.map(x => x.b), hint, losning: los }),
  rekke: (l, { sp = "Hør. Trykk på bildene i samme rekkefølge.", si = l.map(x => stor1(x.en)).join(". ") + ".", hint = "Hør en gang til. Hvilket ord kom aller først?", los } = {}) => ({ type: "rekke", liggende: true, sp, ...L(si), svar: l.map(x => x.b), hint, losning: los || { t: `Først ${en(l[0].en)}, ${l.slice(1).map(x => "så " + en(x.en)).join(", ")}.`, f: kort(l.map(kortOrd), { s: 20 }) } }),
  mangler: (l, borte, { sp = "Hør. Hvilket bilde blir **ikke** sagt?", si = l.map(x => stor1(x.en)).join(". ") + ".", hint = "Pek på hvert bilde du hører. Hvilket blir igjen?", los } = {}) => ({ type: "valg", sp, ...L(si), svar: borte.b, feil: l.map(x => x.b), hint, losning: los || { t: `Du hørte ${og(l.map(x => en(x.en)))}. ${en(stor1(borte.en))} ble ikke sagt.`, f: kort([...l.map(kortOrd), [borte.e, [[borte.en, "rod"]]]], { s: 20 }) } })
};
const raskOrd = (l, vis = true) => r => { const x = r.av(l), f = andre(r, l, 3, y => y === x || y.en === x.en || y.no === x.no); return { q: vis ? en(x.en) : bi(x.e), lyd: en(x.en), svar: vis ? x.b : x.en, feil: f.map(y => vis ? y.b : y.en), sprak: "en" }; };
// Fargene, og ting som kan ha hvilken som helst farge
const FARGEORD = ordliste("red;rød;;fargen på et jordbær|blue;blå;;fargen på himmelen|yellow;gul;;fargen på sola|green;grønn;;fargen på gresset|orange;oransje;;fargen på en gulrot|pink;rosa;;en lys og blid farge|purple;lilla;;fargen på druer|black;svart;;fargen på natta|white;hvit;;fargen på snøen|brown;brun;;fargen på sjokolade|grey;grå;;fargen på en elefant");
const HEX = { red: "#e8372c", blue: "#2f7df0", yellow: "#ffd52e", green: "#27a557", orange: "#ff8a14", pink: "#ff86c4", purple: "#8b3fd6", black: "#26232f", white: "#ffffff", brown: "#8d5524", grey: "#9b9ba8" };
const st = `stroke="${FARGE.ink}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
const FORM = {
  ball: c => `<circle cx="50" cy="46" r="32" fill="${c}" ${st}/><path d="M22 32Q50 48 78 32M22 62Q50 46 78 62" fill="none" stroke="#fff" stroke-width="4" opacity=".75"/>`,
  hat: c => `<path d="M26 62V34Q50 8 74 34V62z" fill="${c}" ${st}/><rect x="10" y="58" width="80" height="13" rx="6.5" fill="${c}" ${st}/>`,
  car: c => `<path d="M8 62V46Q10 40 24 38L36 22H66L78 38Q92 40 92 48V62z" fill="${c}" ${st}/><path d="M40 28H50V38H33zM55 28H63L70 38H55z" fill="#dff2ff" stroke="${FARGE.ink}" stroke-width="2.5"/><circle cx="28" cy="64" r="10" fill="#444" ${st}/><circle cx="72" cy="64" r="10" fill="#444" ${st}/>`,
  fish: c => `<path d="M70 46L92 28V64z" fill="${c}" ${st}/><ellipse cx="44" cy="46" rx="34" ry="22" fill="${c}" ${st}/><circle cx="26" cy="40" r="5" fill="#fff" stroke="#1d1a2f" stroke-width="2"/><circle cx="25" cy="40" r="2" fill="#1d1a2f"/>`,
  balloon: c => `<path d="M50 72Q42 80 52 88" fill="none" stroke="${FARGE.ink}" stroke-width="2.5"/><ellipse cx="50" cy="38" rx="26" ry="30" fill="${c}" ${st}/><path d="M50 68l-6 8h12z" fill="${c}" ${st}/><path d="M36 28q4-8 11-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`,
  "T-shirt": c => `<path d="M34 14L10 28L20 44L28 39V82H72V39L80 44L90 28L66 14Q50 28 34 14z" fill="${c}" ${st}/>`,
  flower: c => `<path d="M50 50V88M50 78q12-2 16-12" fill="none" stroke="#2c9a4b" stroke-width="5" stroke-linecap="round"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${rd(50 + 17 * Math.cos(i * 1.2566 - 1.57))}" cy="${rd(33 + 17 * Math.sin(i * 1.2566 - 1.57))}" r="12" fill="${c}" ${st}/>`).join("")}<circle cx="50" cy="33" r="10" fill="#ffe27a" ${st}/>`,
  cup: c => `<path d="M72 34h10q8 0 8 12t-8 12h-10" fill="none" stroke="${FARGE.ink}" stroke-width="7"/><path d="M20 22H72V62Q72 78 58 78H34Q20 78 20 62z" fill="${c}" ${st}/>`,
  sock: c => `<path d="M38 10H66V48L74 62Q80 80 62 80L30 80Q18 78 24 64L38 52z" fill="${c}" ${st}/><path d="M38 22H66" stroke="#fff" stroke-width="4" opacity=".7"/>`,
  book: c => `<path d="M20 14H72Q80 14 80 22V80H28Q20 80 20 72z" fill="${c}" ${st}/><path d="M30 14V80M40 32H68M40 44H60" stroke="#fff" stroke-width="4" opacity=".75"/>`,
  star: c => `<path d="M50 8L62 34L91 38L70 58L75 87L50 73L25 87L30 58L9 38L38 34z" fill="${c}" ${st}/>`,
  house: c => `<rect x="20" y="42" width="60" height="42" fill="${c}" ${st}/><path d="M12 44L50 12L88 44z" fill="#c9566b" ${st}/><rect x="43" y="58" width="15" height="26" fill="#fff3d6" ${st}/>`,
  kite: c => `<path d="M50 60Q62 72 50 80T56 92" fill="none" stroke="${FARGE.ink}" stroke-width="2.5"/><path d="M50 6L78 32L50 64L22 32z" fill="${c}" ${st}/><path d="M50 6V64M22 32H78" stroke="#fff" stroke-width="3" opacity=".75"/>`,
  cat: c => `<path d="M22 44L24 12L42 26H58L76 12L78 44Q80 80 50 80T22 44z" fill="${c}" ${st}/><circle cx="38" cy="46" r="6" fill="#d9ff7a" stroke="#1d1a2f" stroke-width="2"/><circle cx="62" cy="46" r="6" fill="#d9ff7a" stroke="#1d1a2f" stroke-width="2"/><circle cx="38" cy="46" r="2.4" fill="#1d1a2f"/><circle cx="62" cy="46" r="2.4" fill="#1d1a2f"/><path d="M46 57h8l-4 5zM50 62q-5 7-10 3M50 62q5 7 10 3" fill="#ff9ab8" stroke="#ff9ab8" stroke-width="2"/>`,
  boat: c => `<path d="M48 10V54M48 12L80 46H48z" fill="#fff" ${st}/><path d="M10 56H90L78 80H24z" fill="${c}" ${st}/>`,
  paint: c => `<path d="M50 8C66 3 84 14 82 30C97 40 95 62 79 66C76 85 54 92 42 82C24 88 7 74 14 56C1 42 12 20 28 20C32 9 42 5 50 8z" fill="${c}" ${st}/>`
};
const NOTING = { ball: "ball", hat: "hatt", car: "bil", fish: "fisk", balloon: "ballong", "T-shirt": "T-skjorte", flower: "blomst", cup: "kopp", sock: "sokk", book: "bok", star: "stjerne", house: "hus", kite: "drage", cat: "katt", boat: "båt" }, TINGORD = Object.keys(NOTING);
const FKJ = { rød: ["rød", "rødt", "røde"], blå: ["blå", "blått", "blå"], gul: ["gul", "gult", "gule"], grønn: ["grønn", "grønt", "grønne"], oransje: ["oransje", "oransje", "oransje"], rosa: ["rosa", "rosa", "rosa"], lilla: ["lilla", "lilla", "lilla"], svart: ["svart", "svart", "svarte"], hvit: ["hvit", "hvitt", "hvite"], brun: ["brun", "brunt", "brune"], grå: ["grå", "grått", "grå"] };
FARGEORD.forEach(x => { x.e = F.svg(100, 94, FORM.paint(HEX[x.en]), { maks: 100 }); x.b = { f: x.e }; });
const nyFarge = c => FARGEORD.find(x => x.en === c).no, fting = (c, t = "paint", s = 100) => F.svg(100, 94, FORM[t](HEX[c]), { maks: s });
const noTing = (c, t) => t === "house" ? `et ${FKJ[nyFarge(c)][1]} hus` : `en ${FKJ[nyFarge(c)][0]} ${NOTING[t]}`;
const fnaer = (a, b) => ["red orange", "red pink", "purple pink", "blue purple", "orange yellow", "orange brown", "grey white", "black grey", "purple blue"].some(q => q.split(" ").includes(a) && q.split(" ").includes(b));
// Tegnet figur som gjør noe: mann("jump"). Hvert ledd er en strek gjennom punkter.
const STILL = {
  "stand up": { k: [[50, 34], [50, 66]], a: [[[50, 42], [36, 62]], [[50, 42], [64, 62]]], b: [[[50, 66], [42, 96]], [[50, 66], [58, 96]]], h: [50, 22], x: `<path d="M84 74V30M76 40l8-11 8 11" fill="none" stroke="${FARGE.rod}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` },
  "sit down": { k: [[42, 38], [42, 70]], a: [[[42, 48], [62, 60]]], b: [[[42, 70], [64, 70], [64, 96]]], h: [42, 26], x: `<path d="M28 40V96M28 74H54V96" fill="none" stroke="#a56a3a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M86 30V72M78 62l8 11 8-11" fill="none" stroke="${FARGE.rod}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` },
  jump: { k: [[50, 28], [50, 56]], a: [[[50, 36], [30, 20]], [[50, 36], [70, 20]]], b: [[[50, 56], [36, 66], [30, 82]], [[50, 56], [64, 66], [70, 82]]], h: [50, 16], x: `<path d="M36 92l-4 8M50 90v9M64 92l4 8" stroke="${FARGE.rod}" stroke-width="3.5" stroke-linecap="round"/>` },
  run: { k: [[58, 34], [48, 62]], a: [[[56, 42], [72, 50], [80, 38]], [[56, 42], [40, 46], [34, 60]]], b: [[[48, 62], [68, 72], [62, 94]], [[48, 62], [34, 78], [16, 74]]], h: [62, 21], x: `<path d="M8 34h20M4 48h18M10 62h12" stroke="${FARGE.bla}" stroke-width="3.5" stroke-linecap="round"/>` },
  walk: { k: [[50, 34], [50, 66]], a: [[[50, 42], [64, 58]], [[50, 42], [38, 60]]], b: [[[50, 66], [64, 96]], [[50, 66], [38, 96]]], h: [51, 22], x: `<path d="M20 102h8M34 102h8M72 102h8" stroke="${FARGE.graa}" stroke-width="3.5" stroke-linecap="round"/>` },
  sleep: { k: [[30, 68], [62, 70]], a: [], b: [[[62, 70], [90, 72]]], h: [20, 64], lukk: 1, x: `<path d="M28 60Q60 50 94 62V84H28z" fill="#8fc3f5" stroke="${FARGE.ink}" stroke-width="3"/><path d="M4 50V100M4 84H98M98 64V100" fill="none" stroke="#a56a3a" stroke-width="6" stroke-linecap="round"/>` + F.tx(40, 40, "z", { s: 17, f: "bla" }) + F.tx(54, 28, "z", { s: 23, f: "bla" }) + F.tx(72, 16, "z", { s: 29, f: "bla" }) },
  clap: { k: [[50, 34], [50, 66]], a: [[[50, 42], [34, 52], [48, 48]], [[50, 42], [66, 52], [52, 48]]], b: [[[50, 66], [42, 96]], [[50, 66], [58, 96]]], h: [50, 22], x: `<path d="M50 40l0-5M60 42l6-5M40 42l-6-5M74 50l8 0M18 50l8 0" stroke="${FARGE.oransje}" stroke-width="3.5" stroke-linecap="round"/>` + F.tx(20, 38, "*", { s: 24, f: "oransje" }) + F.tx(82, 38, "*", { s: 24, f: "oransje" }) },
  wave: { k: [[46, 34], [46, 66]], a: [[[46, 42], [32, 60]], [[46, 42], [64, 36], [72, 14]]], b: [[[46, 66], [38, 96]], [[46, 66], [54, 96]]], h: [46, 22], x: `<path d="M82 8q7 7 3 17M62 6q-6 4-6 9" fill="none" stroke="${FARGE.rod}" stroke-width="3.5" stroke-linecap="round"/>` },
  dance: { k: [[50, 34], [46, 64]], a: [[[49, 42], [32, 36], [24, 20]], [[49, 42], [66, 50], [78, 38]]], b: [[[46, 64], [58, 78], [48, 96]], [[46, 64], [30, 74], [26, 92]]], h: [53, 22], x: F.tx(88, 28, "♪", { s: 30, f: "lilla" }) + F.tx(12, 60, "♫", { s: 28, f: "rosa" }) },
  swim: { k: [[36, 52], [66, 58]], a: [[[38, 52], [18, 40], [6, 54]]], b: [[[66, 58], [92, 54]], [[66, 58], [90, 66]]], h: [26, 48], x: `<path d="M0 68q12-10 25 0t25 0 25 0 25 0M0 84q12-10 25 0t25 0 25 0 25 0" fill="none" stroke="${FARGE.bla}" stroke-width="5" stroke-linecap="round"/>` },
  "turn around": { k: [[50, 34], [50, 66]], a: [[[50, 42], [32, 48]], [[50, 42], [68, 48]]], b: [[[50, 66], [44, 92]], [[50, 66], [56, 92]]], h: [50, 22], x: `<path d="M14 84Q18 104 50 104T88 84" fill="none" stroke="${FARGE.rod}" stroke-width="4" stroke-linecap="round"/><path d="M80 90l8-9 7 10" fill="none" stroke="${FARGE.rod}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 60Q16 44 30 40" fill="none" stroke="${FARGE.rod}" stroke-width="4" stroke-linecap="round" stroke-dasharray="6 7"/>` },
  stop: { k: [[38, 34], [38, 66]], a: [[[38, 42], [26, 60]], [[38, 42], [62, 44]]], b: [[[38, 66], [32, 96]], [[38, 66], [44, 96]]], h: [38, 22], x: `<path d="M73 24h14l9 9v14l-9 9H73l-9-9V33z" fill="${FARGE.rod}" stroke="${FARGE.ink}" stroke-width="3"/><path d="M72 40h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` },
  climb: { k: [[44, 40], [40, 68]], a: [[[43, 46], [60, 34]], [[43, 46], [62, 52]]], b: [[[40, 68], [60, 70]], [[40, 68], [46, 84], [62, 88]]], h: [42, 27], x: `<path d="M62 6V104M84 6V104M62 18H84M62 36H84M62 54H84M62 72H84M62 90H84" stroke="#a56a3a" stroke-width="5" stroke-linecap="round"/>` },
  kick: { k: [[40, 34], [42, 64]], a: [[[40, 42], [24, 52]], [[40, 42], [58, 48]]], b: [[[42, 64], [36, 96]], [[42, 64], [66, 76]]], h: [40, 22], x: `<circle cx="82" cy="72" r="10" fill="#fff" stroke="${FARGE.ink}" stroke-width="3"/><path d="M78 68l8 8M86 68l-8 8" stroke="${FARGE.ink}" stroke-width="2.5"/><path d="M74 90l8-3M88 90l6-6" stroke="${FARGE.rod}" stroke-width="3.5" stroke-linecap="round"/>` },
  eat: { k: [[44, 36], [44, 68]], a: [[[44, 44], [62, 52], [56, 32]]], b: [[[44, 68], [38, 96]], [[44, 68], [50, 96]]], h: [44, 22], apen: 1, x: `<text x="66" y="36" font-size="26" text-anchor="middle">🍎</text>` },
  drink: { k: [[44, 36], [44, 68]], a: [[[44, 44], [62, 52], [58, 34]]], b: [[[44, 68], [38, 96]], [[44, 68], [50, 96]]], h: [44, 22], x: `<path d="M56 18h16l-3 20h-10z" fill="#8fc3f5" stroke="${FARGE.ink}" stroke-width="3"/><path d="M66 18l6-12" stroke="${FARGE.rod}" stroke-width="3.5" stroke-linecap="round"/>` },
  read: { k: [[50, 34], [50, 66]], a: [[[50, 42], [34, 56], [42, 60]], [[50, 42], [66, 56], [58, 60]]], b: [[[50, 66], [42, 96]], [[50, 66], [58, 96]]], h: [50, 22], x: `<path d="M50 52L32 46V66L50 72L68 66V46z" fill="#ffd23f" stroke="${FARGE.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M50 52V72" stroke="${FARGE.ink}" stroke-width="3"/>` },
  sing: { k: [[42, 34], [42, 66]], a: [[[42, 42], [26, 54]], [[42, 42], [58, 52]]], b: [[[42, 66], [34, 96]], [[42, 66], [50, 96]]], h: [42, 22], apen: 1, x: F.tx(70, 30, "♪", { s: 30, f: "lilla" }) + F.tx(86, 48, "♫", { s: 26, f: "rosa" }) + F.tx(84, 18, "♪", { s: 20, f: "bla" }) }
};
const NOGJOR = { "stand up": "reis deg", "sit down": "sett deg", jump: "hopp", run: "løp", walk: "gå", sleep: "sov", clap: "klapp", wave: "vink", dance: "dans", swim: "svøm", "turn around": "snu deg rundt", stop: "stopp", climb: "klatre", kick: "spark", eat: "spis", drink: "drikk", read: "les", sing: "syng" };
const HUD = ["#f6cfae", "#d9a273", "#a56b43", "#6f4427"], HAAR = ["#5a3820", "#1f1a1a", "#c98a35", "#a8432b"];
const mann = (s, v = 0, { anim = false } = {}) => {
  const p = STILL[s], hud = HUD[v % 4], tr = [FARGE.bla, FARGE.gronn, FARGE.lilla, FARGE.oransje, FARGE.turkis][v % 5], str = (l, f, b) => `<path d="M${l.map(q => q.join(" ")).join("L")}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"/>`, [hx, hy] = p.h, dekk = s === "sleep";
  let k = p.b.map(l => str(l, "#3c4a8a", 8)).join("") + (/(sit down|climb)/.test(s) ? p.x : "") + (s === "sit down" ? p.b.map(l => str(l, "#3c4a8a", 8)).join("") : "") + str(p.k, tr, 15) + p.a.map(l => str(l, hud, 6.5)).join("");
  k += `<circle cx="${hx}" cy="${hy}" r="12.5" fill="${hud}" stroke="${FARGE.ink}" stroke-width="2.5"/><path d="M${hx - 12.5} ${hy - 1}A12.5 12.5 0 0 1 ${hx + 12.5} ${hy - 1}Q${hx} ${hy - 9} ${hx - 12.5} ${hy - 1}z" fill="${HAAR[(v * 3 + 1) % 4]}" stroke="${FARGE.ink}" stroke-width="1.5"/>`;
  k += p.lukk ? `<path d="M${hx - 7} ${hy + 1}h5M${hx + 2} ${hy + 1}h5" stroke="#1d1a2f" stroke-width="2" stroke-linecap="round"/>` : `<circle cx="${hx - 4.5}" cy="${hy + 1}" r="1.8" fill="#1d1a2f"/><circle cx="${hx + 4.5}" cy="${hy + 1}" r="1.8" fill="#1d1a2f"/>`;
  k += p.apen ? `<ellipse cx="${hx + 2}" cy="${hy + 7}" rx="3" ry="3.4" fill="#7a2030"/>` : `<path d="M${hx - 4} ${hy + 5.5}q4 3.5 8 0" fill="none" stroke="#1d1a2f" stroke-width="2" stroke-linecap="round"/>`;
  if (!/(sit down|climb)/.test(s)) k += p.x; if (s === "climb") k += p.a.map(l => str(l.slice(-1).concat(l.slice(-1)), hud, 9)).join("");
  return F.svg(102, 110, anim ? A.inn(k, .1) : k, { maks: 130 });
};
// En liten scene: bakgrunn og emoji på plass. sc("ute", [["🧒", 40, 80, 44], …])
const BAK = { ute: `<rect width="140" height="100" rx="12" fill="#bfe6ff"/><path d="M0 70Q70 56 140 70V88a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#8bd36b"/>`, natt: `<rect width="140" height="100" rx="12" fill="#26305e"/><path d="M0 78H140V88a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#3d3a63"/><circle cx="24" cy="18" r="1.6" fill="#fff"/><circle cx="62" cy="12" r="1.3" fill="#fff"/><circle cx="92" cy="26" r="1.6" fill="#fff"/>`, inne: `<rect width="140" height="100" rx="12" fill="#ffeccc"/><path d="M0 76H140V88a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#d9a878"/>`, hvit: `<rect width="140" height="100" rx="12" fill="var(--felt)"/>`, vann: `<rect width="140" height="100" rx="12" fill="#bfe6ff"/><path d="M0 58q18-10 35 0t35 0 35 0 35 0V88a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#5aa9e6"/>` };
const sc = (bak, l, { anim = false, maks = 170, ekstra = "" } = {}) => F.svg(140, 100, BAK[bak] + l.map(([e, x, y, s = 40, snu], i) => { const g = `<text x="${x}" y="${rd(y + s * .36)}" font-size="${s}" text-anchor="middle"${snu ? ` transform="translate(${2 * x} 0) scale(-1 1)"` : ""}>${e}</text>`; return anim ? A.inn(g, .15 + i * .5) : g; }).join("") + ekstra, { maks });
// Noen tenker på noe: ansikt og tankeboble
const tenker = (ansikt, e, maks = 150) => F.svg(130, 100, `<text x="36" y="86" font-size="52" text-anchor="middle">${ansikt}</text><circle cx="60" cy="46" r="4" fill="#fff" stroke="${FARGE.ink}" stroke-width="2.5"/><circle cx="68" cy="37" r="5.5" fill="#fff" stroke="${FARGE.ink}" stroke-width="2.5"/><path d="M76 44Q64 34 74 22Q80 4 98 8Q118 4 122 22Q130 36 116 46Q98 58 76 44z" fill="#fff" stroke="${FARGE.ink}" stroke-width="2.5"/><text x="98" y="39" font-size="29" text-anchor="middle">${e}</text>`, { maks });
const GUTT = ["👦🏻", "👦🏽", "👦🏿", "👦🏼"], JENTE = ["👧🏻", "👧🏽", "👧🏿", "👧🏼"], UNGE = [...GUTT, ...JENTE, "🧒🏻", "🧒🏽", "🧒🏿"];
// Lesing og skriving: bokstavklosser, korte ord og staving
const RIKTIG = ["👍 Det passer", "👎 Det passer ikke"], NESTE = "Hør en gang til. Hvilke ord kjenner du?", sprakEn = { sprak: "en" }, T20 = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(" ");
const NAVN1 = ["Tom", "Mia", "Adam", "Lily", "Noah", "Emma", "Sam", "Zara", "Omar", "Ella", "Leo", "Nora", "Max", "Maya", "Ben", "Lucy"];
const blokk = (l, { mal = -1, s = 34 } = {}) => F.svg(l.length * 50 + 8, 58, l.map((q, i) => A.inn(`<rect x="${6 + i * 50}" y="6" width="44" height="46" rx="10" fill="${i === mal ? "#fff" : fv(["rod", "bla", "gronn", "oransje", "lilla", "turkis"][i % 6])}" stroke="${FARGE.ink}" stroke-width="2.5"${i === mal ? ' stroke-dasharray="6 5"' : ""}/>` + (i === mal ? F.tx(28 + i * 50, 38, "?", { s: s * .8, f: "graa" }) : F.tx(28 + i * 50, 39, q, { s: s * .82, f: "#fff" })), .05 + i * .15)).join(""), { maks: l.length * 62 });
const CVC = "cat 🐱 katt|hat 🎩 hatt|bat 🦇 flaggermus|bag 🎒 sekk|map 🗺️ kart|van 🚐 varebil|bed 🛏️ seng|hen 🐔 høne|pen 🖊️ penn|ten 🔟 ti|leg 🦵 bein|web 🕸️ spindelvev|pig 🐷 gris|six 6️⃣ seks|dog 🐶 hund|fox 🦊 rev|box 📦 eske|log 🪵 kubbe|sun ☀️ sol|bus 🚌 buss|cup ☕ kopp|bug 🐞 insekt|nut 🌰 nøtt|jam 🍓 syltetøy|jet ✈️ jetfly|bin 🗑️ søppelbøtte|red 🔴 rød|mum 👩 mamma|dad 👨 pappa|rat 🐀 rotte".split("|").map(s => { const [w, e, no] = s.split(" "); return { en: w, e, no, b: bi(e) }; }).filter(z => z.en !== "jam");
const VOKW = (v, w) => `${v.toUpperCase()}-en i ${en(w)} ${{ a: "likner på en kort norsk **æ**", e: "likner på en kort norsk **e**", i: "er kort, som i norsk «pigg»", o: "likner på en kort norsk **å**", u: "likner på en kort norsk **a**" }[v]}.`, VOKH = { a: VOKW("a", "cat"), e: VOKW("e", "bed"), i: VOKW("i", "pig"), o: VOKW("o", "dog"), u: VOKW("u", "sun") };
const stav = w => w.toUpperCase().split("").join(". ") + ".";
const lydrad = l => l.map(z => stor1(z.en)).join(". … ") + ".";
const maa1 = z => z.m === "~" ? "some " + z.en : z.a;
// Mer til 2. trinn
const OL = (s, sep = "|") => s.split(sep).map(q => { const [w, e, ...no] = q.split(" "); return { en: w.replace(/_/g, " "), e, no: no.join(" "), b: bi(e) }; });   // "cat 🐱 katt|…"
const deling = (w, d) => { const i = w.indexOf(d); return i < 0 ? w : [w.slice(0, i), [d, "rod"], w.slice(i + d.length)].filter(q => q.length && q[0].length); };   // farger en del av ordet
const kO = (z, d) => [z.e, d ? deling(z.en, d) : z.en], bet = z => `${en(stor1(z.en))} betyr **${z.no}**.`, ordrett = z => ({ t: bet(z), f: kort([kO(z)]) });
const stabl = (...l) => `<div style="text-align:center">${l.join("")}</div>`;   // figurer under hverandre
const tast = (svar, m = {}) => ({ type: "tekst", ...sprakEn, svar, ...m });
const ulike = (l, f) => l.filter((z, i) => l.findIndex(q => f(q) === f(z)) === i);
const delt = s => s.match(/\p{RI}\p{RI}|[0-9]\uFE0F?\u20E3|\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?)*/gu) || [s], duo = (s, m = 46) => { const q = delt(s); return { f: F.svg(q.length * 58 + 6, 70, q.map((e, i) => `<text x="${32 + i * 58}" y="52" font-size="${m}" text-anchor="middle">${e}\u200b</text>`).join(""), { maks: q.length * 70 }) }; };   // to eller flere emoji ved siden av hverandre

// Setninger med tegning. Hver lager { s: setning, no, f: figur, nesten: [{ s, f }] der bare én ting er forandret }
const DYR2 = "dog 🐶 hunden hunder|cat 🐱 katten katter|duck 🦆 anda ender|frog 🐸 frosken frosker|rabbit 🐰 kaninen kaniner|hen 🐔 høna høner|pig 🐷 grisen griser|bear 🐻 bjørnen bjørner|cow 🐮 kua kyr|horse 🐴 hesten hester|monkey 🐵 apa aper|fox 🦊 reven rever".split("|").map(q => { const [w, e, b, fl] = q.split(" "); return { w, e, b, fl, f: w === "fox" ? "foxes" : w + "s" }; });
const FARG2 = ["red", "blue", "yellow", "green", "black", "purple"], TING2 = ["hat", "ball", "balloon", "kite", "book", "flower", "cup", "boat", "car", "star"], TALL2 = [["Two", "to", 2], ["Three", "tre", 3], ["Four", "fire", 4], ["Five", "fem", 5]], STED2 = [["in the water", "i vannet", "vann"], ["in the garden", "i hagen", "ute"], ["in the house", "i huset", "inne"]];
const GJOR2 = [["running", "run", "løper"], ["jumping", "jump", "hopper"], ["sleeping", "sleep", "sover"], ["reading", "read", "leser"], ["swimming", "swim", "svømmer"], ["dancing", "dance", "danser"], ["climbing", "climb", "klatrer"], ["singing", "sing", "synger"], ["drinking", "drink", "drikker"], ["waving", "wave", "vinker"]];
const uten = (l, x) => l.filter(z => z !== x);
const harF = (d, c, t) => F.svg(170, 100, `<text x="44" y="70" font-size="60" text-anchor="middle">${d.e}\u200b</text><g transform="translate(82 10) scale(.84)">${FORM[t](HEX[c])}</g>`, { maks: 190 });
const LAG2 = {
  har(r) { const d = r.av(DYR2), c = r.av(FARG2), t = r.av(TING2), S = (q, k, u) => ({ s: `The ${q.w} has a ${k} ${u}.`, f: harF(q, k, u) }), c2 = r.av(uten(FARG2, c)), t2 = r.av(uten(TING2, t)), d2 = r.av(uten(DYR2, d)); return { ...S(d, c, t), no: `${stor1(d.b)} har ${noTing(c, t)}.`, nesten: [{ ...S(d, c2, t), w: [c2, c] }, { ...S(d, c, t2), w: [t2, t] }, { ...S(d2, c, t), w: [d2.w, d.w] }], hull: `The [${d.w}|${d2.w}] has a [${c}|${c2}] ${t}.` }; },
  antall(r) { const d = r.av(DYR2), [a, k] = r.trekk(TALL2, 2), [p, q] = r.trekk(STED2, 2), d2 = r.av(uten(DYR2, d)), S = (n_, z, m) => ({ s: `${n_[0]} ${z.f} are ${m[0]}.`, f: sc(m[2], Array.from({ length: n_[2] }, (_, i) => [z.e, [26, 58, 90, 116, 40][i], [44, 58, 40, 64, 78][i], 28]), { maks: 190 }) }); return { ...S(a, d, p), no: `${stor1(a[1])} ${d.fl} er ${p[1]}.`, nesten: [{ ...S(k, d, p), w: [k[0], a[0]] }, { ...S(a, d2, p), w: [d2.f, d.f] }, { ...S(a, d, q), w: [q[0].split(" ")[2], p[0].split(" ")[2]] }], hull: `[${a[0]}|${k[0]}] ${d.f} are in the [${p[0].split(" ")[2]}|${q[0].split(" ")[2]}].` }; },
  storr(r) { const [a, b, c] = r.trekk(DYR2, 3), S = (x, y) => ({ s: `The ${x.w} is big and the ${y.w} is small.`, f: F.svg(170, 100, `<text x="56" y="82" font-size="78" text-anchor="middle">${x.e}\u200b</text><text x="136" y="82" font-size="34" text-anchor="middle">${y.e}\u200b</text>`, { maks: 190 }) }); return { ...S(a, b), no: `${stor1(a.b)} er stor, og ${b.b} er liten.`, nesten: [S(b, a), { ...S(a, c), w: [c.w, b.w] }, { ...S(c, b), w: [c.w, a.w] }], hull: `The [${a.w}|${b.w}] is big and the ${b.w} is [small|big].` }; },
  gjor(r) { const [a, b, c] = r.trekk(GJOR2, 3), n_ = r.av(NAVN1), v = r.hel(0, 3), S = x => ({ s: `${n_} is ${x[0]}.`, f: mann(x[1], v) }); return { ...S(a), no: `${n_} ${a[2]}.`, nesten: [{ ...S(b), w: [b[0], a[0]] }, { ...S(c), w: [c[0], a[0]] }], hull: `${n_} is [${a[0]}|${b[0]}|${c[0]}].` }; },
  to(r) { const [a, b, c] = r.trekk(GJOR2, 3), [n1, n2] = r.trekk(NAVN1, 2), v = r.hel(0, 3), P = (x, i) => mann(x[1], v + i).replace(/^<svg[^>]*>|<\/svg>$/g, ""), S = (x, y) => ({ s: `${n1} is ${x[0]} and ${n2} is ${y[0]}.`, f: F.svg(214, 136, `<g>${P(x, 0)}</g><g transform="translate(110 0)">${P(y, 1)}</g>` + F.tx(52, 130, n1, { s: 18 }) + F.tx(162, 130, n2, { s: 18 }), { maks: 230 }) }); return { ...S(a, b), no: `${n1} ${a[2]}, og ${n2} ${b[2]}.`, nesten: [S(b, a), { ...S(a, c), w: [c[0], b[0]] }, { ...S(c, b), w: [c[0], a[0]] }], hull: `${n1} is [${a[0]}|${b[0]}] and ${n2} is [${b[0]}|${a[0]}].` }; }
};
ferdighet({
  id: "e2-setninger", fag: "engelsk", trinn: 2, kap: "Lese og skrive", navn: "Les setninger", ikon: "👓", om: "The dog has a red hat. Les, og finn bildet som passer.",
  forklar: () => [
    { t: "Nå kan du mange ord. Setter du dem sammen, blir det en setning! {en:The dog has a red hat.}", f: harF(DYR2[0], "red", "hat") },
    { t: "Les ett ord om gangen, og se det for deg: {en:The dog} … {en:has} … {en:a red hat}. Hvem? Hva? Hvilken farge?", f: kort([["🐶", "the dog"], "→", [fting("red", "hat"), "a red hat"]], { s: 21 }) },
    { t: "Les hele setningen til slutt. Da hører du om den gir mening. {en:Two ducks are in the water.}", f: sc("vann", [["🦆", 40, 50, 34], ["🦆", 96, 58, 34]], { anim: true }) },
    { t: "En vanlig feil er å gjette ut fra det første ordet. Her er det bare **ett** ord som er ulikt: {en:a red ball} og {en:a red boat}. Les helt til siste ord!", f: rad([fting("red", "ball", 90), fting("red", "boat", 90)]) },
    { t: "Er det et ord du ikke kan? Hopp over det, les resten, og gå tilbake. Ofte skjønner du det da.", f: storT("{en:The} ❓ {en:is in the water.}", 26) }
  ],
  oppgave(n, r) {
    const x = LAG2[r.av([["har", "gjor"], ["har", "gjor", "antall"], ["har", "antall", "storr"], ["antall", "storr", "to"], ["storr", "to", "har"]][n - 1])](r), l = n < 4 ? L(x.s, x.s) : {}, ne = r.bland(x.nesten), los = { t: `${en(x.s)} ${x.no}`, f: x.f }, enk = x.nesten.filter(z => z.w);
    return [
      () => ({ type: "valg", sp: "Les setningen. Hvilket bilde passer?", ...l, fig: storT(en(x.s), 27), svar: { f: x.f }, feil: ne.slice(0, n < 2 ? 1 : 3).map(z => ({ f: z.f })), hint: "Les ett ord om gangen. Hvem handler det om, og hva står det om dem?", losning: los }),
      () => ({ type: "valg", ...sprakEn, sp: "Se på bildet. Hvilken setning passer?", fig: x.f, svar: x.s, feil: ne.slice(0, n < 2 ? 1 : n < 4 ? 2 : 3).map(z => z.s), hint: "Setningene er nesten like. Finn ordet som er forskjellig.", losning: los }),
      () => { const ja = r.sjanse(.5), y = ja ? x : ne[0]; return { type: "valg", sp: "Passer setningen til bildet?", fig: stabl(x.f, storT(en(y.s), 25)), valg: RIKTIG, svar: RIKTIG[ja ? 0 : 1], hint: "Sjekk hvert ord mot bildet: hvem, hva, farge og antall.", losning: ja ? los : { t: `Bildet viser: ${en(x.s)} ${x.no}`, f: x.f } }; },
      () => { const y = r.av(enk), [w, ok] = y.w; return { type: "merk", ...sprakEn, sp: "**Ett** ord passer ikke til bildet. Trykk på det.", fig: x.f, tekst: y.s.replace(new RegExp(`\\b${w}\\b`), `[${w}]`), hint: "Les ord for ord, og se på bildet. Hvor stemmer det ikke?", losning: `Det skulle stått ${en(ok)}, ikke ${en(w)}: ${en(x.s)}` }; },
      () => ({ type: "fyll", ...sprakEn, sp: "Se på bildet, og velg ordene som passer.", fig: x.f, tekst: x.hull, hint: "Finn det viktigste på bildet først: Hvem ser du?", losning: los.t }),
      () => { const k = n < 3 ? "gjor" : r.av(["har", "antall"]), q = []; while (q.length < 3) { const y = LAG2[k](r); if (!q.some(z => z.s.split(" ").slice(0, 2).join() === y.s.split(" ").slice(0, 2).join() || z.s.split(" ").slice(-1)[0] === y.s.split(" ").slice(-1)[0] && k === "gjor")) q.push(y); } return { type: "par", ...sprakEn, sp: "Finn setningen til hvert bilde.", par: q.map(z => [{ f: z.f }, z.s]), hint: "Les en setning, og let etter ett ord du kan finne igjen på bildet.", losning: q.map(z => `${en(z.s)} ${z.no}`).join(" ") }; },
      () => { const d = r.trekk(DYR2, 3), [c, c2] = r.trekk(FARG2, 2), [t, t2] = r.trekk(TING2, 2), al = [[d[0], c, t], [d[1], c, t], [d[0], c2, t], [d[2], c, t2]], v = r.hel(0, 1), s = v ? `I have a ${c} ${t}. I am not a ${d[1].w}. Who am I?` : `I am a ${d[0].w}. My ${t} is not ${c2}. Who am I?`, m = v ? [0, 1, 3] : [0, 2, 1]; return { type: "valg", sp: "Les gåten. Hvem er det?", fig: storT(en(s), 24), svar: { f: harF(...al[0]) }, feil: m.slice(1).map(i => ({ f: harF(...al[i]) })).concat(v ? [{ f: harF(d[2], c2, t2) }] : [{ f: harF(d[2], c2, t) }]), hint: "{en:Not} betyr **ikke**. Stryk ut dem det **ikke** kan være.", losning: { t: `${en(s)} ${v ? `Den har ${noTing(c, t)}, men er ikke ${d[1].b}.` : `Det er ${d[0].b}, og fargen er ikke ${nyFarge(c2)}.`}`, f: harF(...al[0]) } }; }
    ][r.av([[0, 0, 1, 2], [0, 1, 2, 5, 4], [0, 1, 2, 3, 4], [1, 3, 4, 5, 2], [6, 6, 3, 1, 4]][n - 1])]();
  },
  rask: r => { const x = LAG2.gjor(r); return { q: { f: x.f }, svar: x.s, feil: x.nesten.map(z => z.s), sprak: "en" }; }
});

// Setninger å bygge: [engelsk, norsk]
const BSET = [["The cat is black.", "Katten er svart."], ["I have a dog.", "Jeg har en hund."], ["She can swim.", "Hun kan svømme."], ["We like pizza.", "Vi liker pizza."], ["The sun is hot.", "Sola er varm."], ["He is my brother.", "Han er broren min."], ["I can see a bird.", "Jeg kan se en fugl."], ["My ball is red.", "Ballen min er rød."], ["The fish is in the water.", "Fisken er i vannet."], ["I like my new bike.", "Jeg liker den nye sykkelen min."], ["Mum has a blue car.", "Mamma har en blå bil."], ["They are in the garden.", "De er i hagen."], ["This is my little sister.", "Dette er lillesøsteren min."], ["The frog can jump.", "Frosken kan hoppe."], ["We play in the snow.", "Vi leker i snøen."], ["Dad is in the kitchen.", "Pappa er på kjøkkenet."], ["I am seven years old.", "Jeg er sju år gammel."], ["The hen has three eggs.", "Høna har tre egg."], ["The moon is big and round.", "Månen er stor og rund."], ["You are my best friend.", "Du er bestevennen min."]];
const BSPM = [["Where is my hat?", "Hvor er hatten min?"], ["Can you help me?", "Kan du hjelpe meg?"], ["What is your name?", "Hva heter du?"], ["Is it a cat?", "Er det en katt?"], ["Do you like milk?", "Liker du melk?"], ["How old are you?", "Hvor gammel er du?"], ["Who is that boy?", "Hvem er den gutten?"], ["Are you happy?", "Er du glad?"], ["Can we play football?", "Kan vi spille fotball?"], ["Where do you live?", "Hvor bor du?"], ["Is the shop open?", "Er butikken åpen?"], ["What is in the box?", "Hva er i esken?"]];
const BV2 = [["Today I play football.", "Today play I football.", "I dag spiller jeg fotball."], ["On Mondays I swim.", "On Mondays swim I.", "På mandager svømmer jeg."], ["Now I am tired.", "Now am I tired.", "Nå er jeg trøtt."], ["After school we play.", "After school play we.", "Etter skolen leker vi."], ["In summer we eat ice cream.", "In summer eat we ice cream.", "Om sommeren spiser vi is."], ["In the morning I drink milk.", "In the morning drink I milk.", "Om morgenen drikker jeg melk."], ["Tomorrow we can play.", "Tomorrow can we play.", "I morgen kan vi leke."], ["At night the owl is awake.", "At night is the owl awake.", "Om natta er ugla våken."], ["Every day I read a book.", "Every day read I a book.", "Hver dag leser jeg en bok."], ["On Fridays we bake bread.", "On Fridays bake we bread.", "På fredager baker vi brød."]];
const NSETN = [["[my] name is [mia].", "Setningen begynner med {en:My}, og {en:Mia} er et navn."], ["[i] have a cat.", "{en:I} (jeg) skal alltid ha stor bokstav."], ["[the] sun is hot.", "Første ord i setningen skal ha stor bokstav."], ["[we] swim on [monday].", "{en:We} er først i setningen, og ukedager har stor bokstav på engelsk."], ["[mum] and [i] like fish.", "Første ord får stor bokstav, og {en:I} (jeg) skrives alltid stort."], ["[this] is [tom].", "{en:This} er først, og {en:Tom} er et navn."], ["[can] [i] have an apple?", "{en:Can} er først, og {en:I} (jeg) skrives alltid stort."], ["[on] [friday] [i] play football.", "Første ord, ukedagen og {en:I} skal ha stor bokstav."], ["[look] at [emma] and [sam]!", "Første ord og de to navnene skal ha stor bokstav."], ["[he] lives in [london].", "{en:He} er først, og {en:London} er navnet på en by."], ["[today] is [sunday].", "Første ord og ukedagen skal ha stor bokstav."], ["[the] dog and [i] can swim.", "Første ord og {en:I} skal ha stor bokstav."]];
const liten1 = s => s[0].toLowerCase() + s.slice(1), utenT = s => s.slice(0, -1);
// Setninger med to ord byttet om, slik at de blir gale (aldri til en annen riktig setning)
const bytt = (s, i) => { const w = utenT(s).split(" ").map((z, k) => (k || z === "I" ? z : /^(Mum|Dad)$/.test(z) ? z : liten1(z))); [w[i], w[i + 1]] = [w[i + 1], w[i]]; return stor1(w.join(" ")) + s.slice(-1); }, galRekke = s => [...new Set([bytt(s, s.split(" ").length - 2), bytt(s, /^(The|My) /.test(s) ? 0 : 1)])].filter(z => z !== s);
ferdighet({
  id: "e2-bygg", fag: "engelsk", trinn: 2, kap: "Lese og skrive", navn: "Bygg setninger", ikon: "🧱", om: "Riktig rekkefølge, stor bokstav først og punktum til slutt.",
  forklar: () => [
    { t: "En setning begynner med **stor bokstav** og slutter med et **punktum**, akkurat som på norsk.", f: F.svg(320, 70, F.tx(20, 46, "T", { s: 34, f: "rod", a: "start" }) + F.tx(40, 46, "he cat is black", { s: 32, a: "start" }) + `<circle cx="292" cy="43" r="6" fill="${fv("rod")}"/>`) },
    { t: "Først kommer **hvem**, så hva som er eller skjer: {en:The cat} … {en:is black}.", f: kort([["🐱", "The cat"], "→", ["⬛", "is black."]], { s: 21 }) },
    { t: "Er det et spørsmål, slutter det med **spørsmålstegn**: {en:Where is my hat?}", f: storT("{en:Where is my hat?}", 30) },
    { t: "Det lille ordet {en:I} (jeg) har alltid stor bokstav. Det har navn og ukedager også: {en:On Monday Tom and I play.}", f: storT("{en:On **M**onday **T**om and **I** play.}".replace(/\*\*/g, ""), 26) },
    { t: "En vanlig feil: På norsk sier vi «I dag **spiller jeg** fotball». På engelsk kommer {en:I} først: {en:Today I play football.}", f: F.svg(330, 112, [["I dag", "spiller", "jeg"], ["Today", "I", "play"]].map((l, i) => l.map((w, k) => { const x = 6 + k * 108, y = 6 + i * 54, c = /^(jeg|I)$/.test(w) ? "#ffd23f" : /spiller|play/.test(w) ? "#8fc3f5" : "#f4ecdb"; return A.inn(`<rect x="${x}" y="${y}" width="102" height="44" rx="10" fill="${c}" ${st}/>` + F.tx(x + 51, y + 31, w, { s: 24, f: "#1d1a2f" }), .1 + i * .9 + k * .15); }).join("")).join("")) }
  ],
  oppgave(n, r) {
    const sp = n > 1 && r.sjanse(.35), l = sp ? BSPM : n < 2 ? BSET.slice(0, 12) : BSET, [s, no] = r.av(l), w = s.split(" "), los = { t: `${en(s)} betyr «${no}»`, f: storT(en(s), 27) }, hv = sp ? "Spørsmålet" : "Setningen";
    return [
      () => ({ type: "bygg", ...sprakEn, sp: n < 3 ? `Hør, og bygg setningen: «${no}»` : `Bygg setningen: «${no}»`, ...(n < 4 ? L(s, `${w[0]} …`) : {}), svar: w, ekstra: n < 2 ? [] : [n < 4 ? r.av(["dog", "are", "blue", "you", "am"].filter(q => !w.some(z => z.toLowerCase().startsWith(q)))) : /^[A-Z][a-z]/.test(w[0]) ? liten1(w[0]) : "an"], skille: " ", hint: "Finn brikken med **stor bokstav** først, og brikken med punktum eller spørsmålstegn til slutt.", losning: los }),
      () => ({ type: "valg", ...sprakEn, sp: "Hvilken setning er skrevet riktig?", ...LN(s, liten1(utenT(no))), svar: s, feil: r.trekk([s[0] === "I" && s[1] === " " ? "i" + s.slice(1) : liten1(s), utenT(s), liten1(utenT(s)), ...(sp ? [utenT(s) + "."] : [])], n < 2 ? 1 : 2), hint: `Se på **begynnelsen** og **slutten** av setningen.`, losning: { t: `${en(s)} ${hv} har stor bokstav først og ${sp ? "spørsmålstegn" : s.endsWith("!") ? "utropstegn" : "punktum"} til slutt.`, f: storT(en(s), 27) } }),
      () => { const [t, h] = r.av(NSETN), a = (t.match(/\[/g) || []).length, ren = t.replace(/\[([^\]]+)\]/g, (m, q) => stor1(q)); return { type: "merk", ...sprakEn, sp: a > 1 ? `${a} ord mangler **stor bokstav**. Trykk på dem.` : "Ett ord mangler **stor bokstav**. Trykk på det.", tekst: t, hint: "Stor bokstav hører til først i setningen, i navn, i ukedager og i ordet {en:I}.", losning: `${en(ren)} ${h}` }; },
      () => { const q = utenT(s).replace(/ /g, ""); return { type: "tall", sp: "Ordene har klistret seg sammen! Hvor mange **ord** er det?", ...LN(s, no), fig: storT(`{en:${q}}`, 28), svar: w.length, hint: `Setningen betyr «${no}» Sett en strek mellom ordene med fingeren.`, losning: { t: `${en(s)} Det er ${w.length} ord.`, f: F.svg(330, 60, F.tx(165, 40, utenT(s).split(" ").join(" | "), { s: utenT(s).length > 22 ? 19 : 24 })) } }; },
      () => { const e = s.slice(-1); return { type: "valg", sp: "Hvilket tegn mangler til slutt?", ...LN(s, utenT(no)), fig: storT(en(utenT(s)) + " ▢", 28), valg: [". punktum", "? spørsmålstegn"], svar: e === "?" ? "? spørsmålstegn" : ". punktum", hint: "Spør noen om noe, eller forteller de noe?", losning: `${en(s)} ${e === "?" ? "Det er et spørsmål, så det slutter med spørsmålstegn." : "Her forteller vi noe, så setningen slutter med punktum."}` }; },
      () => { const f = r.bland(galRekke(s)).slice(0, n < 4 ? 1 : 2); return { type: "valg", ...sprakEn, sp: "I hvilken setning står ordene i riktig rekkefølge?", ...(n < 4 ? LN(s, no) : {}), svar: s, feil: [...f], hint: "Les setningene høyt. Hvilken høres ut som noe man kan si?", losning: los }; },
      () => { const [ok, feil, nn] = r.av(BV2); return { type: "valg", ...sprakEn, sp: `Hva er riktig engelsk for «${utenT(nn)}»?`, ...(n < 5 ? LN(ok, nn) : {}), svar: ok, feil: [feil], hint: "På engelsk kommer **hvem** før det som skjer, også når setningen begynner med en tid.", losning: `${en(ok)} På engelsk sier vi ${en(ok.replace(/^(On \w+|In the \w+|In \w+|At night|After school|Every day|\w+) /, "").split(" ").slice(0, /the owl/.test(ok) ? 3 : 2).join(" "))}, også etter ${en(ok.match(/^(On \w+|In the \w+|In \w+|At night|After school|Every day|\w+) /)[1])}.` }; },
      () => { const [ok, , nn] = r.av(BV2); return { type: "bygg", ...sprakEn, sp: `Bygg setningen: «${nn}»`, svar: ok.split(" "), skille: " ", hint: "Begynn med tiden. Så kommer **hvem**, og så hva som skjer.", losning: `${en(ok)} Hvem kommer før det som skjer.` }; },
      () => { const s2 = s[0] === "I" && s[1] === " " ? "i" + utenT(s).slice(1) : liten1(utenT(s)); return { type: "tekst", ...sprakEn, sp: `Rett setningen. Husk stor bokstav og ${sp ? "spørsmålstegn" : s.endsWith("!") ? "utropstegn" : "punktum"}!`, svar: s, start: s2, noye: true, hint: "Gjør to ting: Bytt den første bokstaven, og sett et tegn helt til slutt.", losning: los }; }
    ][r.av([[0, 0, 1, 3], [0, 1, 3, 4], [0, 1, 2, 4, 5], [0, 2, 5, 6, 3], [6, 7, 8, 8, 2]][n - 1])]();
  }
});

// Ord å skrive: engelsk;bilde;norsk;tips;feilskrevet, feilskrevet
const TIPS = { c: "K-lyden først i ordet skrives med **c** her.", ck: "K-lyden til slutt i korte ord skrives ofte **ck** på engelsk.", sh: "Sj-lyden skrives **sh** på engelsk.", ee: "Lyden er en lang i, men den skrives **ee**.", oo: "Lyden likner på o-en i «sol», og den skrives **oo**.", e: "Det står en **e** til slutt som ikke høres.", ou: "Lyden i midten skrives **ou**, akkurat som i {en:out}.", ll: "Det er **to like** bokstaver i ordet.", y: "Ordet slutter på **y**, selv om det høres ut som en i.", ai: "Lyden i midten skrives **ai**.", tall: "Tallordene må du se godt på. De skrives ikke slik de høres ut.", lik: "Ta én lyd om gangen, så får du det til.", u: "Lyden likner på en kort a, men den skrives **u**.", a: "Lyden likner på en kort æ, men den skrives **a**.", o: "Lyden likner på en kort å, men den skrives **o**.", x: "Ks-lyden til slutt skrives med **x**.", ng: "Lyden til slutt skrives **ng**, akkurat som på norsk.", se: "Dette ordet må du huske. Se godt på det, og dekk det til." };
const SORD = [
  "dog;🐶;hund;o;dok,dåg|pig;🐷;gris;lik;pigg,peg|cat;🐱;katt;c;kat,kett|hen;🐔;høne;lik;henn,hæn|sun;☀️;sol;u;sunn,san|bus;🚌;buss;u;buss,bas|bed;🛏️;seng;lik;bedd,bæd|cup;☕;kopp;c;kup,kopp|box;📦;eske;x;boks,bocs|hat;🎩;hatt;a;hatt,hæt|red;🔴;rød;lik;redd,ræd|fox;🦊;rev;x;foks,focs|ten;🔟;ti;lik;tenn,tæn|six;6️⃣;seks;x;siks,seks|pen;🖊️;penn;lik;penn,pæn|leg;🦵;bein;lik;legg,læg",
  "frog;🐸;frosk;o;frogg,frok|fish;🐟;fisk;sh;fisj,fisk|duck;🦆;and;ck;dukk,duk|milk;🥛;melk;lik;melk,milc|hand;✋;hånd;a;hånd,hend|drum;🥁;tromme;u;dram,trum|sock;🧦;sokk;ck;sokk,sok|ship;🚢;skip;sh;sjip,skip|ball;⚽;ball;ll;bal,båll|tent;⛺;telt;lik;telt,tænt|flag;🚩;flagg;a;flagg,fleg|clock;⏰;klokke;c;klokk,klock|king;🤴;konge;ng;kinng,keng|foot;🦶;fot;oo;fot,fut|ring;💍;ring;ng;reng,rinng",
  "tree;🌳;tre;ee;tre,tri|moon;🌙;måne;oo;mon,mun|book;📖;bok;oo;bok,buk|cake;🎂;kake;e;kake,keik|green;🟢;grønn;ee;grenn,grin|blue;🔵;blå;se;blu,blå|star;⭐;stjerne;lik;starr,stær|house;🏠;hus;ou;hus,haus|mouse;🐭;mus;ou;mus,maus|rain;🌧️;regn;ai;rejn,rane|apple;🍎;eple;ll;eple,aple|spoon;🥄;skje;oo;spon,spun|sheep;🐑;sau;ee;sjip,shep|happy;😊;glad;y;hæppi,hapi|nose;👃;nese;e;nose e,nous|three;3️⃣;tre (tallet);ee;tri,tree",
  "school;🏫;skole;oo;skul,skole|yellow;🟡;gul;ll;jello,yelow|water;💧;vann;se;vater,woter|bread;🍞;brød;se;bred,brød|horse;🐴;hest;e;hors,hårs|snow;❄️;snø;se;sno,snø|shoe;👟;sko;sh;sjo,sko|white;⚪;hvit;e;wait,hvit|train;🚂;tog;ai;tren,trein|bird;🐦;fugl;se;børd,berd|bear;🐻;bjørn;se;bær,bære|five;5️⃣;fem;e;faiv,fiv|one;1️⃣;en (tallet);tall;won,wan|two;2️⃣;to (tallet);tall;tu,to|bike;🚲;sykkel;e;baik,bicke|chair;🪑;stol;ai;tsjær,cher|flower;🌸;blomst;se;flauer,flover|four;4️⃣;fire;tall;for,fir"
].map((q, k) => q.split("|").map(z => { const [w, e, no, t, f] = z.split(";"); return { en: w, e, no, t, k, f: f.split(",").filter(y => !/ /.test(y)), b: bi(e) }; }));
const FEILOK = ["wait", "for", "to", "tree", "won", "bred", "spun", "skip", "rane", "grin", "wan", "fir"];   // finnes som egne engelske ord, så de er ikke «feil» uten bildet
// Gåter: [gåte, svar, bilde, norsk]
const GAAT2 = [["It is yellow and hot. It is in the sky.", "sun", "☀️", "Den er gul og varm. Den er på himmelen."], ["It is an animal. It says woof.", "dog", "🐶", "Det er et dyr. Det sier voff."], ["It is a pet. It says meow.", "cat", "🐱", "Det er et kjæledyr. Det sier mjau."], ["It is green. It can jump and swim.", "frog", "🐸", "Den er grønn. Den kan hoppe og svømme."], ["It lives in the water. It has no legs.", "fish", "🐟", "Den bor i vannet. Den har ingen bein."], ["You sleep in it at night.", "bed", "🛏️", "Du sover i den om natta."], ["You read it. It has many pages.", "book", "📖", "Du leser den. Den har mange sider."], ["You can see it at night. It is big and round.", "moon", "🌙", "Du kan se den om natta. Den er stor og rund."], ["It is a drink. It is white.", "milk", "🥛", "Det er noe å drikke. Det er hvitt."], ["It is big and green. A bird can live in it.", "tree", "🌳", "Det er stort og grønt. En fugl kan bo i det."], ["You put it on your head.", "hat", "🎩", "Du har den på hodet."], ["It is round. You kick it.", "ball", "⚽", "Den er rund. Du sparker den."], ["It is a big farm animal. You can ride it.", "horse", "🐴", "Det er et stort dyr på gården. Du kan ri på det."], ["You sing Happy Birthday, and then you eat it.", "cake", "🎂", "Du synger bursdagssangen, og så spiser du den."], ["It is a small animal. It likes cheese.", "mouse", "🐭", "Det er et lite dyr. Det liker ost."], ["It has two wheels. You can ride it to school.", "bike", "🚲", "Den har to hjul. Du kan ta den til skolen."], ["You live in it. It has a door and windows.", "house", "🏠", "Du bor i det. Det har dør og vinduer."], ["It is a farm bird. It gives us eggs.", "hen", "🐔", "Det er en fugl på gården. Den gir oss egg."], ["It is white and cold. You can ski on it.", "snow", "❄️", "Den er hvit og kald. Du kan gå på ski på den."], ["You learn to read here. You have a teacher here.", "school", "🏫", "Her lærer du å lese. Her har du en lærer."], ["It is a fruit. It is red or green. It grows on a tree.", "apple", "🍎", "Det er en frukt. Den er rød eller grønn. Den vokser på et tre."], ["It says quack.", "duck", "🦆", "Den sier kvakk."]];
const OGS = { hen: ["chicken"], bike: ["bicycle"], ball: ["football"], happy: ["glad"] }, GOGS = { hat: ["cap", "helmet"], house: ["home", "flat"], school: ["classroom"] }, svarL = w => [w, ...(OGS[w] || [])];   // andre riktige svar (GOGS bare i gåtene)
const RAMME = [["The … is in the garden.", "hen dog cat fox pig frog duck bird horse sheep mouse bear"], ["I can see a …", "ship tree star house flower train bus school frog king flag bird"], ["The … is on the table.", "cup hat book cake spoon box pen apple clock flower"], ["I have a big …", "ball book cake box bed hat drum flag bike clock tent"], ["This is my …", "hand foot nose leg shoe sock bike school book bed house"]];
ferdighet({
  id: "e2-skriv-ord", fag: "engelsk", trinn: 2, kap: "Lese og skrive", navn: "Skriv ord", ikon: "✏️", om: "Fish, cake og house. Skriv ordene du kan fra før.",
  forklar: () => [
    { t: "Du kan mange engelske ord. Nå skal du **skrive** dem! Korte ord kan du ofte lyde ut: **d** – **o** – **g**, {en:dog}.", f: stabl(em("🐶", 70), blokk(["d", "o", "g"])) },
    { t: "Engelsk har noen egne skrivemåter. Sj-lyden skrives **sh**: {en:fish}, {en:ship}. K-lyden til slutt skrives ofte **ck**: {en:duck}, {en:sock}.", f: kort([["🐟", ["fi", ["sh", "rod"]]], ["🦆", ["du", ["ck", "bla"]]], ["🧦", ["so", ["ck", "bla"]]]]) },
    { t: "Lang i skrives ofte **ee**, som i {en:tree}. Lyden i {en:moon} skrives **oo**.", f: kort([["🌳", ["tr", ["ee", "rod"]]], ["🌙", ["m", ["oo", "bla"], "n"]]]) },
    { t: "Noen ord har en **e** til slutt som ikke høres: {en:cake}, {en:nose}, {en:bike}. Den må likevel være med.", f: kort([["🎂", ["cak", ["e", "rod"]]], ["👃", ["nos", ["e", "rod"]]], ["🚲", ["bik", ["e", "rod"]]]]) },
    { t: "En vanlig feil er å skrive på norsk måte: «kat» eller «haus». Se på ordet, dekk det til, skriv det, og sjekk!", f: kort([["🐱", [["c", "rod"], "at"]], ["🏠", ["h", ["ou", "rod"], "se"]]]) }
  ],
  oppgave(n, r) {
    const k = [r.av([0, 0, 1]), 1, r.av([1, 2]), r.av([2, 3]), r.av([2, 3, 3])][n - 1], x = r.av(SORD[k]), B = x.en.split(""), los = { t: `${en(stor1(x.en))} betyr **${x.no}**. ${TIPS[x.t]}`, f: kort([[x.e, x.en]]) }, hv = Object.fromEntries(x.f.map(z => [z, `Bra forsøk! ${TIPS[x.t]}`]));
    return [
      () => ({ type: "valg", ...sprakEn, sp: "Hvordan skrives ordet på engelsk?", ...LN(x.en, x.no), fig: em(x.e, 74), svar: x.en, feil: x.f.slice(0, n < 2 ? 1 : 2).concat(x.f.length < 2 && n > 1 ? r.trekk(SORD[k].filter(z => z !== x), 1).map(z => z.en) : []), hint: `Ordet betyr **${x.no}**. Husk at det skal skrives på **engelsk**.`, losning: los }),
      () => ({ type: "bygg", ...sprakEn, sp: "Hør, og bygg ordet.", ...LN(x.en, x.no), fig: em(x.e, 74), svar: B, skille: "", ekstra: n < 2 ? [] : r.trekk("abcdefghijklmnoprstu".split("").filter(c => !x.en.includes(c)), n < 3 ? 1 : 2), hint: `Ordet begynner med **${B[0]}**. ${TIPS[x.t]}`, losning: los }),
      () => { const i = r.hel(0, B.length - 1), f = r.trekk("abcdefghiklmnoprstuwy".split("").filter(c => c !== B[i] && !SORD.flat().some(z => z.en === B.map((q, j) => j === i ? c : q).join("")) && !/^(ben|den|men|big|dig|fig|rig|wig|bat|fat|rat|sat|mat|hot|hit|hut|log|fog|cog|hog|son|pun|gun|run|bun|fun|bet|get|let|met|net|pet|wet|set|yet|bid|bad|bud|cut|cud|cap|cop|pup|sup|hen|pan|pin|pun|peg|beg|keg|lag|log|lug|dot|don|doc|dug|dig|bun|bum|but|buy|bug|has|had|ham|far|cat|can|car|cab|led|rod|rid|tea|tan|tin|ton|six|sin|sit|sip|sir|fix|fax|box|bow|boy|pop|pit|pie)$/.test(B.map((q, j) => j === i ? c : q).join(""))), n < 2 ? 2 : 3); return { type: "valg", ...sprakEn, sp: "Hvilken bokstav mangler?", ...LN(x.en, x.no), fig: kort([[x.e, B.map((q, j) => j === i ? ["_", "rod"] : q)]], { s: 34 }), svar: B[i], feil: f, hint: "Si ordet sakte. Hvor i ordet er hullet: først, midt i eller sist?", losning: los }; },
      () => tast(x.en, { sp: "Hør, og skriv ordet.", ...LN(x.en, x.no), fig: em(x.e, 74), hvis: hv, hint: `Ordet har ${B.length} bokstaver og begynner med **${B[0]}**.`, losning: los }),
      () => tast(svarL(x.en), { sp: `Hva heter **${x.no}** på engelsk? Skriv ordet.`, fig: bi(x.e, "").f, hvis: hv, hint: `Ordet begynner med **${B[0]}** og har ${B.length} bokstaver.`, losning: los }),
      () => { const y = r.av(SORD.slice(1, n + 0).flat().filter(z => z.f.some(q => !FEILOK.includes(q)))), g = r.av(y.f.filter(q => !FEILOK.includes(q))); return tast(y.en, { sp: "Ordet er skrevet feil. Rett det!", ...(n < 5 ? LN(y.en, y.no) : {}), fig: em(y.e, 74), start: g, hint: `Det skal begynne med **${y.en[0]}** og ha ${y.en.length} bokstaver.`, losning: { t: `${en(stor1(y.en))} betyr **${y.no}**. ${TIPS[y.t]}`, f: kort([[y.e, y.en]]) } }); },
      () => { const [t, l] = r.av(RAMME), w = r.av(l.split(" ")), z = SORD.flat().find(q => q.en === w), full = t.replace("…", w).replace(/([^.])$/, "$1."); return tast(svarL(w), { sp: "Skriv ordet som mangler.", ...(n < 5 ? LN(full, z.no) : {}), fig: stabl(em(z.e, 70), storT(en(t.replace("…", "____").replace(/_$/, "_.")), 26)), hint: `Det betyr **${z.no}**, begynner med **${w[0]}** og har ${w.length} bokstaver.`, losning: { t: `${en(full)} ${TIPS[z.t]}`, f: kort([[z.e, w]]) } }); },
      () => { const [g, w, e, no] = r.av(GAAT2); return tast([...svarL(w), ...(GOGS[w] || [])].flatMap(q => [q, an(q), "the " + q]), { sp: "Les gåten, og skriv svaret på engelsk. **Ett** ord!", fig: storT(en(g), 24), hint: `Det betyr: «${no}» Ordet begynner med **${w[0]}**.`, losning: { t: `${en(g)} Svaret er ${en(w)}.`, f: kort([[e, w]]) } }); }
    ][r.av([[0, 1, 2], [0, 1, 2, 3], [3, 4, 0, 1, 6], [3, 4, 5, 6], [7, 7, 5, 6, 4]][n - 1])]();
  },
  rask: r => { const x = r.av(SORD.slice(0, 3).flat().filter(z => z.f.length > 1)); return { q: x.b, svar: x.en, feil: x.f.slice(0, 2), sprak: "en" }; }
});

// Diktat og skriving av setninger: [engelsk, norsk, bilde]
const DIK = [
  [["I am happy.", "Jeg er glad.", "😊"], ["I like fish.", "Jeg liker fisk.", "🐟"], ["It is hot.", "Det er varmt.", "☀️"], ["I see a dog.", "Jeg ser en hund.", "🐶"], ["She is six.", "Hun er seks.", "6️⃣"], ["We like cake.", "Vi liker kake.", "🎂"], ["He can run.", "Han kan løpe.", "🏃🏽"], ["I am big.", "Jeg er stor.", "🐘"], ["I have a cat.", "Jeg har en katt.", "🐱"], ["You can jump.", "Du kan hoppe.", "🐸"], ["It is red.", "Den er rød.", "🔴"], ["I like you.", "Jeg liker deg.", "❤️"], ["I see the sun.", "Jeg ser sola.", "☀️"], ["We have milk.", "Vi har melk.", "🥛"]],
  [["The dog is big.", "Hunden er stor.", "🐶"], ["I can see a bird.", "Jeg kan se en fugl.", "🐦"], ["The cat is in the box.", "Katten er i esken.", "🐱📦"], ["We have a red car.", "Vi har en rød bil.", "🚗"], ["The sun is hot.", "Sola er varm.", "☀️"], ["My mum is happy.", "Mammaen min er glad.", "👩😊"], ["I like milk and fish.", "Jeg liker melk og fisk.", "🥛🐟"], ["He has a big hat.", "Han har en stor hatt.", "🎩"], ["The frog can jump.", "Frosken kan hoppe.", "🐸"], ["She has a new book.", "Hun har en ny bok.", "📖"], ["The ball is in the tree.", "Ballen er i treet.", "⚽🌳"], ["I am on the bus.", "Jeg er på bussen.", "🚌"], ["This is my house.", "Dette er huset mitt.", "🏠"], ["You can have an apple.", "Du kan få et eple.", "🍎"]]
];
// Skriv på engelsk: [norsk, engelsk (alle riktige svar), bilde, vanlig feil → forklaring]
const OVER2 = [["Katten er svart.", ["The cat is black."], "🐈‍⬛", { "cat is black": "Husk {en:the}. «Katten» er {en:the cat}." }], ["Jeg har en hund.", ["I have a dog.", "I have got a dog.", "I've got a dog."], "🐶", { "i have dog": "Husk {en:a} foran {en:dog}." }], ["Jeg er sju.", ["I am seven.", "I'm seven.", "I am 7.", "I'm 7."], "7️⃣", { "i have seven": "Når vi sier alderen, bruker vi {en:am}." }], ["Hun er glad.", ["She is happy.", "She's happy.", "She is glad.", "She's glad."], "😊", { "he is happy": "«Hun» er {en:she}. {en:He} betyr «han»." }], ["Vi liker is.", ["We like ice cream.", "We like ice-cream."], "🍦", { "we like is": "Is heter {en:ice cream} på engelsk.", "we like ice": "{en:Ice} er is på vannet. Is man spiser, heter {en:ice cream}." }], ["Fisken er i vannet.", ["The fish is in the water."], "🐟", { "fish is in the water": "Husk {en:the}. «Fisken» er {en:the fish}." }], ["Han kan svømme.", ["He can swim."], "🏊🏽", { "he can to swim": "Etter {en:can} kommer {en:swim} rett etter, uten {en:to}." }], ["Jeg liker boka.", ["I like the book."], "📖", { "i like book": "Husk {en:the}. «Boka» er {en:the book}." }], ["Månen er stor.", ["The moon is big."], "🌕", { "moon is big": "Husk {en:the}. «Månen» er {en:the moon}." }], ["Jeg ser en fugl.", ["I see a bird.", "I can see a bird."], "🐦", { "i see bird": "Husk {en:a} foran {en:bird}." }], ["Bilen er gul.", ["The car is yellow."], "🚕", { "car is yellow": "Husk {en:the}. «Bilen» er {en:the car}." }], ["Hun har en bror.", ["She has a brother.", "She has got a brother.", "She's got a brother."], "👦🏽", { "she have a brother": "Med {en:she} og {en:he} heter det {en:has}." }]];
// Svar på spørsmål om et bilde: [spørsmål, bilde, riktige svar, norsk svar, hint]
const SVAR2 = [["Is it a cat?", "🐱", 1, "it is"], ["Is it a dog?", "🐸", 0, "it is"], ["Is the sun hot?", "☀️", 1, "it is"], ["Is it a car?", "🚲", 0, "it is"], ["Can a fish swim?", "🐟", 1, "it can"], ["Can a pig fly?", "🐷", 0, "it can"], ["Can a frog jump?", "🐸", 1, "it can"], ["Is snow hot?", "❄️", 0, "it is"], ["Is a mouse small?", "🐭", 1, "it is"], ["Can a tree run?", "🌳", 0, "it can"], ["Is the apple red?", "🍎", 1, "it is"], ["Is the elephant small?", "🐘", 0, "it is"]];
const jaNei = ([, , ja, v]) => ja ? [`Yes, ${v}.`, `Yes ${v}.`] : v === "it is" ? ["No, it is not.", "No it is not.", "No, it isn't.", "No it isn't.", "No, it's not.", "No it's not."] : ["No, it cannot.", "No it cannot.", "No, it can't.", "No it can't.", "No, it can not.", "No it can not."];
// Setninger med en feil: [slik den står, rettet, forklaring, norsk]
const RETT2 = [["The kat is black.", "The cat is black.", "{en:Cat} skrives med **c**.", "Katten er svart."], ["I have an dog.", "I have a dog.", "Foran {en:dog} sier vi {en:a}.", "Jeg har en hund."], ["The haus is big.", "The house is big.", "{en:House} skrives med **ou**, og en **e** til slutt.", "Huset er stort."], ["She have a book.", "She has a book.", "Med {en:she} og {en:he} heter det {en:has}.", "Hun har en bok."], ["I can see a fisk.", "I can see a fish.", "Sj-lyden i {en:fish} skrives **sh**.", "Jeg kan se en fisk."], ["The dog are big.", "The dog is big.", "Når det er **én** hund, sier vi {en:is}.", "Hunden er stor."], ["We is happy.", "We are happy.", "Med {en:we} heter det {en:are}.", "Vi er glade."], ["I is six.", "I am six.", "Med {en:I} heter det {en:am}.", "Jeg er seks."], ["It is a apple.", "It is an apple.", "Foran en vokallyd sier vi {en:an}: {en:an apple}.", "Det er et eple."], ["The tri is green.", "The tree is green.", "Den lange lyden i {en:tree} skrives **ee**.", "Treet er grønt."], ["I like skul.", "I like school.", "{en:School} skrives med **ch** og **oo**.", "Jeg liker skolen."], ["He har a ball.", "He has a ball.", "«Har» heter {en:has} når vi snakker om {en:he}.", "Han har en ball."], ["The buk is new.", "The book is new.", "Lyden i {en:book} skrives **oo**.", "Boka er ny."], ["My hat is blå.", "My hat is blue.", "Blå heter {en:blue}.", "Hatten min er blå."]];
ferdighet({
  id: "e2-skriv-setning", fag: "engelsk", trinn: 2, kap: "Lese og skrive", navn: "Skriv setninger", ikon: "📝", om: "I have a dog. Skriv små setninger på engelsk.",
  forklar: () => [
    { t: "Kan du skrive ord, kan du skrive setninger! Hør først hele setningen: {en:I have a dog.}", f: stabl(em("🐶", 70), storT("{en:I have a dog.}", 27)) },
    { t: "Del den opp, og skriv ett ord om gangen. Sett **mellomrom** mellom ordene.", f: F.svg(330, 60, ["I", "have", "a", "dog."].map((w, i) => { const x = [6, 58, 158, 212][i], b = [44, 92, 46, 92][i]; return A.inn(`<rect x="${x}" y="8" width="${b}" height="44" rx="10" fill="#fff" ${st}/>` + F.tx(x + b / 2, 39, w, { s: 24, f: "#1d1a2f" }), .1 + i * .35); }).join("")) },
    { t: "Husk de små ordene! «Hunden» er **to** ord på engelsk: {en:the dog}.", f: kort([["🇳🇴", "hunden"], "→", ["🇬🇧", [["the", "rod"], " dog"]]], { s: 23 }) },
    { t: "En vanlig feil er å blande inn norske ord og norsk skrivemåte. «The kat» skal være {en:the cat}.", f: F.svg(300, 60, F.tx(76, 40, "The kat", { s: 28 }) + A.inn(`<path d="M22 31H130" stroke="${fv("rod")}" stroke-width="4" stroke-linecap="round"/>`, .8) + F.tx(224, 40, "The cat", { s: 28, f: "gronn" })) },
    { t: "Les setningen din høyt når du er ferdig. Er alle ordene med? Da har du skrevet engelsk!", f: storT("✏️ 👀 👍", 40) }
  ],
  oppgave(n, r) {
    const l = DIK[n < 3 ? 0 : 1], [s, no, e] = r.av(l), f = duo(e).f, w = utenT(s).split(" "), los = { t: `${en(s)} betyr «${no}»`, f };
    return [
      () => { const w0 = w[w.length - 1]; return tast(w0 === "hot" ? ["hot", "warm"] : w0, { sp: "Skriv det siste ordet i setningen.", ...LN(s, no), fig: stabl(f, storT(en(w.slice(0, -1).join(" ") + " ____."), 27)), hint: `Ordet begynner med **${w0[0]}** og har ${w0.length} bokstaver.`, losning: los }); },
      () => ({ type: "bygg", ...sprakEn, sp: "Hør, og bygg setningen.", ...LN(s, no), fig: f, svar: s.split(" "), ekstra: r.trekk(["is", "a", "the", "can", "are", "in"].filter(z => !w.map(q => q.toLowerCase()).includes(z)), n < 2 ? 0 : 1), skille: " ", hint: "Finn brikken med stor bokstav. Hør en gang til, og ta neste ord.", losning: los }),
      () => ({ type: "valg", ...sprakEn, sp: `Hvordan skriver du «${no}» på engelsk?`, fig: f, svar: s, feil: n < 2 ? [r.av(l.filter(z => z[0] !== s && z[2] !== e))[0]] : r.trekk(l.filter(z => z[0] !== s && z[2] !== e), 2).map(z => z[0]), hint: "Let etter et ord du kjenner igjen.", losning: los }),
      () => tast(s, { sp: "Hør, og skriv hele setningen.", ...LN(s, no), fig: f, hint: `Setningen har ${w.length} ord. Den begynner med ${en(w[0])}${n < 4 ? ` og slutter med ${en(w[w.length - 1])}` : ""}.`, losning: los }),
      () => { const [g, ok, fork, nn] = r.av(RETT2), gw = utenT(g).split(" "), ow = utenT(ok).split(" "), i = gw.findIndex((z, k) => z !== ow[k]); return { type: "merk", ...sprakEn, sp: `Ett ord er feil. Trykk på det! Setningen skal bety «${nn}»`, tekst: gw.map((z, k) => k === i ? `[${z}]` : z).join(" ") + ".", hint: "Les ord for ord. Er det norsk, feil skrevet, eller passer det ikke sammen med resten?", losning: `${en(ok)} ${fork}` }; },
      () => { const [g, ok, fork, nn] = r.av(RETT2); return tast([ok, ...(/^(I am|We are) /.test(ok) ? [ok.replace("I am ", "I'm ").replace("We are ", "We're ")] : [])], { sp: `Rett feilen i setningen. Den skal bety «${nn}»`, start: g, hint: "Det er bare **ett** ord som er feil.", losning: `${en(ok)} ${fork}` }); },
      () => { const [nn, sv, e2, hv] = r.av(OVER2); return tast(sv, { sp: `Skriv på engelsk: «${nn}»`, fig: em(e2, 66), hvis: hv, hint: `Setningen begynner med ${en(sv[0].split(" ")[0])} og har ${sv[0].split(" ").length} ord.`, losning: `${en(sv[0])} Det betyr «${nn}»` }); },
      () => { const x = r.av(SVAR2), ord = x[2] ? (/ a (\w+)\?$/.exec(x[0]) || [])[1] : { "🐸": "frog", "🚲": "bike" }[x[1]], sv = [...jaNei(x), ...(/^Is it/.test(x[0]) ? [`${x[2] ? "Yes" : "No"}, it is a ${ord}.`, `${x[2] ? "Yes" : "No"}, it's a ${ord}.`] : [])], v = x[3].split(" "); return tast(sv, { sp: "Les spørsmålet, og skriv et kort svar.", fig: stabl(em(x[1], 66), storT(en(x[0]), 27)), hvis: { yes: "Riktig start! Skriv litt mer: hva kommer etter {en:Yes}?", no: "Riktig start! Skriv litt mer: hva kommer etter {en:No}?" }, hint: `Begynn med ${en("Yes, it")} eller ${en("No, it")}. Bruk ${en(v[1])} i svaret, for det står i spørsmålet.`, losning: `${en(x[0])} ${en(sv[0])}${x[2] ? "" : ` Du kan også skrive ${en(sv[2])}`}` }); },
      () => { const x = LAG2.har(r), del = utenT(x.s).split(" "), st2 = del.slice(0, 3).join(" "); return tast([x.s, del.slice(3).join(" ")], { sp: `Se på bildet, og skriv hele setningen: ${en(st2 + " …")}`, fig: x.f, hint: `Etter ${en(st2)} kommer {en:a}, så **fargen**, og så **tingen**.`, losning: `${en(x.s)} ${x.no}` }); }
    ][r.av([[0, 1, 2], [0, 1, 3, 2], [3, 1, 4, 0], [3, 5, 6, 4], [6, 7, 8, 5]][n - 1])]();
  }
});

// Emner å skrive om: [navn, bilde, setningsstarter, nyttige ord, eksempelsetninger]
const EMNE2 = [
  ["deg selv", "🙋🏽", ["I am …", "I like …", "I have …"], "seven, happy, a dog, a brother", ["I am seven.", "I like pizza.", "I have a brother.", "I can swim.", "My eyes are brown."]],
  ["et dyr", "🐶", ["It is …", "It has …", "It can …"], "big, small, black, a tail, run", ["This is a dog.", "It is big and brown.", "It has a long tail.", "It can run.", "I like dogs."]],
  ["familien din", "🏡", ["I have …", "My family is …", "We like …"], "a sister, a mum, a grandpa, big, small, nice, funny", ["I have a sister.", "We live in a red house.", "My sister is four.", "My mum is funny.", "My grandpa has a cat."]],
  ["maten du liker", "🍕", ["I like …", "I eat …", "I do not like …"], "pizza, fish, apples, milk, soup", ["I like pizza.", "I eat apples at school.", "I drink milk.", "I do not like soup.", "My mum likes fish."]],
  ["rommet ditt", "🛏️", ["I have …", "The bed is …", "My room is …"], "a bed, a lamp, toys, big, blue", ["This is my room.", "My bed is blue.", "I have a lamp.", "The books are on the bed.", "I like my room."]],
  ["været i dag", "🌦️", ["It is …", "The sun is …", "I have …"], "cold, hot, rain, snow, a hat", ["It is cold today.", "I can see snow.", "I have a red hat.", "The sun is not hot.", "We play in the snow."]],
  ["en venn", "🧑🏽‍🤝‍🧑🏻", ["My friend is …", "We like …", "We play …"], "nice, funny, football, games, together", ["This is my friend Omar.", "He is funny.", "We like football.", "We play after school.", "He has a green bike."]],
  ["leken din", "🧸", ["I have …", "It is …", "I play …"], "a teddy, a ball, a car, soft, new", ["I have a teddy.", "It is old and soft.", "It has a red hat.", "I play with it every day.", "I love my teddy."]],
  ["sommeren", "🏖️", ["In summer …", "I can …", "We eat …"], "swim, ice cream, the beach, hot", ["In summer it is hot.", "I can swim in the sea.", "We eat ice cream.", "My sister likes the beach.", "I am happy."]],
  ["skolen", "🏫", ["I go …", "My school is …", "I like …"], "a teacher, books, friends, big, read", ["My school is big.", "I have a nice teacher.", "We read books.", "I play with my friends.", "I like school."]],
  ["et snilt monster", "👾", ["The monster is …", "It has …", "It likes …"], "green, three eyes, big feet, cake", ["The monster is green.", "It has three eyes.", "It has big feet.", "It likes cake.", "It is a nice monster."]],
  ["en båttur", "⛵", ["The boat is …", "I can see …", "We are …"], "a fish, a bird, the sea, blue, happy", ["The boat is red.", "We are on the sea.", "I can see a big fish.", "A bird is on the boat.", "We are happy."]]
];
ferdighet({
  id: "e2-skriv-selv", fag: "engelsk", trinn: 2, kap: "Lese og skrive", navn: "Skriv din egen tekst", ikon: "🖍️", om: "Skriv små setninger om deg selv, et dyr eller noe du liker.", lang: true, uprovd: true, per: 3,
  forklar: () => [
    { t: "Nå skal du skrive helt selv, på engelsk! Begynn med **én** setning: {en:I am seven.}", f: stabl(em("🙋🏽", 70), storT("{en:I am seven.}", 28)) },
    { t: "Bruk en start du kan: {en:I am …}, {en:I like …}, {en:I have …}. Så legger du til ordet ditt.", f: kort([["🙋🏽", "I like"], "→", ["🍕", "pizza."]], { s: 23 }) },
    { t: "Skriv én setning til. Da blir det en liten tekst: {en:I like pizza. I have a dog.}", f: F.svg(300, 96, ["I like pizza.", "I have a dog.", ""].map((q, i) => `<path d="M14 ${36 + i * 28}H286" stroke="#9b9ba8" stroke-width="1.5"/>` + (q ? A.inn(F.tx(18, 31 + i * 28, q, { s: 21, a: "start" }), .2 + i * .8) : "")).join("")) },
    { t: "En vanlig feil er å glemme punktum. Se over til slutt: stor bokstav først, **punktum** til slutt.", f: F.svg(270, 60, F.tx(16, 40, "I", { s: 30, f: "rod", a: "start" }) + F.tx(32, 40, "like pizza", { s: 30, a: "start" }) + `<circle cx="196" cy="38" r="6" fill="${fv("rod")}"/>`) },
    { t: "Det gjør ikke noe om et ord blir feil. Den som leser, skjønner deg! Les teksten din høyt for noen.", f: F.chat([["🧒🏽", "{en:I have a dog.}"], ["🧒🏻", "{en:Cool! What is its name?}"]]) }
  ],
  oppgave(n, r) {
    const [navn, e, st3, ord, eks] = r.av(EMNE2), ant = [1, 2, 3, 4, 5][n - 1], tallo = ["Én setning", "To setninger", "Tre setninger", "Fire setninger", "Fem setninger"][n - 1], start = r.av(st3), sj = [`Jeg har skrevet ${ant === 1 ? "minst én setning" : `minst ${["", "", "to", "tre", "fire", "fem"][ant]} setninger`}.`, "Setningene begynner med stor bokstav.", "Setningene slutter med punktum.", ...(n > 3 ? ["Jeg har lest teksten høyt."] : [])], ex = eks.slice(0, ant).join(" "), min = [3, 6, 9, 12, 16][n - 1], hj = n < 5 ? `**Ord du kan bruke:** ${en(ord)}` : "", fig = stabl(em(e, 74), `<div style="font-size:21px;font-weight:800;line-height:1.4;text-align:center">${st3.map(q => `<span style="display:inline-block;margin:0 9px">${T(en(q))}</span>`).join("")}</div>`, hj ? storT(hj.replace(/\*\*/g, ""), 17) : "");
    return [
      () => ({ type: "fri", sp: `Skriv på engelsk om **${navn}**. ${tallo}${n < 3 ? " er nok" : ""}!`, fig, sjekk: sj, eksempel: ex, min: Math.min(min, ex.split(" ").length) }),
      () => { const q = eks.slice(1, 1 + ant).length < ant ? eks.slice(0, ant) : eks.slice(1, 1 + ant), a = q[0].split(" ").slice(0, 2).join(" "); return { type: "fri", sp: `Skriv ferdig på engelsk: ${en(a + " …")} Teksten handler om **${navn}**.${n > 1 ? ` Du skal ha ${["", "", "to", "tre", "fire", "fem"][ant]} setninger.` : ""}`, fig, start: a + " ", sjekk: sj, eksempel: q.join(" "), min: Math.min(min, q.join(" ").split(" ").length) }; },
      () => { const h = r.av(["en venn i England", "bestemor", "en ny elev i klassen", "naboen", "en onkel i Skottland"]); return { type: "fri", sp: `Skriv et lite kort på engelsk til **${h}**. Fortell om **${navn}**.`, fig, sjekk: ["Jeg begynner med {en:Hello} eller {en:Hi}.", ...sj.slice(0, 2), "Jeg slutter med navnet mitt."], eksempel: `Hello! ${ex} From Mia`, min: min + 2 }; }
    ][r.av([[0, 0, 1], [0, 1], [0, 1, 2], [0, 1, 2], [0, 2]][n - 1])]();
  }
});

/* Små tekster. Overskrift|bilde, så setningene (| mellom setninger, || nytt avsnitt), så spørsmål: type + nummeret på setningen der svaret står.
   b bilder, n norske svar, e engelsk spørsmål=norsk, s sant, u usant, o ordet betyr, t skriv, k tall, r rekkefølge. Første svar er riktig. */
const figT = s => { const [bak, e] = s.split(" "), q = delt(e), v = q.length < 2; return bak === "hvit" ? duo(e, 50).f : sc(bak, q.map((z, i) => [z, v ? 70 : 38 + i * 64, bak === "vann" ? 50 : 60, 44]), { maks: 200 }); };
const PASS = ["👍 Ja, det stemmer", "👎 Nei, det stemmer ikke"];
const lesT2 = src => src.trim().split(/\n\s*\n/).map(b => {
  const [h, tx, ...q] = b.split("\n"), [t, f] = h.slice(1).split("|"), avs = tx.split(" || ").map(a => a.split(" | ")), S = avs.flat();
  const hvor = i => i <= S.length / 3 ? "Se i **begynnelsen** av teksten." : i > S.length * 2 / 3 ? "Se mot **slutten** av teksten." : "Se **midt i** teksten.";
  return { t, f, x: avs.map(a => a.join(" ")).join("\n\n"), sp: q.map(l => {
    const k = l[0], [nr, a, ...sv] = l.slice(1).split(";"), i = +nr, sit = i ? en(S[i - 1]) : "", los = `I teksten står det: ${sit}`;
    if (k === "b") { const B = z => { const j = z.indexOf(" "); return bi(z.slice(0, j), z.slice(j + 1)); }; return { type: "valg", sp: a, svar: B(sv[0]), feil: sv.slice(1).map(B), hint: hvor(i), losning: `${los} Svaret er: **${sv[0].slice(sv[0].indexOf(" ") + 1)}**.` }; }
    if (k === "n") return { type: "valg", sp: a, svar: sv[0], feil: sv.slice(1), hint: hvor(i), losning: `${los} Svaret er: **${sv[0].replace(/\.$/, "")}**.` };
    if (k === "e") { const [e, n] = a.split("="); return { type: "valg", ...sprakEn, sp: en(e), svar: sv[0], feil: sv.slice(1), hint: `Spørsmålet betyr: «${n}» ${hvor(i)}`, losning: `«${n}» ${los} Svaret er ${en(sv[0])}` }; }
    if (k === "s" || k === "u") return { type: "valg", sp: "Stemmer dette med teksten?", fig: storT(en(a), 24), valg: PASS, svar: PASS[k === "s" ? 0 : 1], hint: hvor(i), losning: `${k === "s" ? "Ja!" : "Nei."} ${los}` };
    if (k === "o") return { type: "valg", sp: `Hva betyr ordet ${en(a)} i teksten?`, svar: sv[0], feil: sv.slice(1), hint: "Finn ordet i teksten, og les hele setningen. Hva passer?", losning: `${en(stor1(a))} betyr **${sv[0]}**. ${los}` };
    if (k === "t") return { type: "tekst", sp: a, svar: sv, haand: false, hint: hvor(i), losning: los };
    if (k === "k") return { type: "tall", sp: a, svar: +sv[0], hint: hvor(i), losning: `${los} Svaret er **${sv[0]}**.` };
    return { type: "rekke", ...sprakEn, sp: "Hva skjer først, og hva skjer etterpå? Sett i rekkefølge.", svar: [a, ...sv], hint: "Finn setningene i teksten. Hvilken kommer først?", losning: "Slik går det: " + [a, ...sv].map(en).join(" ") };
  }) };
});
const lesOppg = (l, n, r, b, maks = 4) => { const t = r.av(vindu(l, n, b)), nr = r.trekk(t.sp.map((_, i) => i), maks); return { passasje: { tittel: t.t, tekst: en2(t.x), fig: figT(t.f), ...sprakEn }, deler: t.sp.filter((_, i) => nr.includes(i)) }; };
const en2 = t => t.split("\n\n").map(en).join("\n\n");
const HIST = lesT2(`
@My cat|hvit 🐾🧶
I have a cat. | Her name is Luna. | She is white. | She sleeps on my bed.
t2;Hva heter katten? Skriv navnet.;Luna
b3;Hvilken farge har katten?;⚪ hvit;⚫ svart;🟤 brun
b4;Hvor sover katten?;🛏️ på senga;📦 i en eske;🚗 i bilen
u3;The cat is black.

@The red ball|ute 🧒🏽🌷
Omar has a red ball. | He is in the garden. | The ball is in the tree! | Dad can help.
b3;Hvor er ballen?;🌳 i treet;💧 i vannet;🏠 i huset
b1;Hvilken farge har ballen?;🔴 rød;🔵 blå;🟡 gul
e4;Who can help?=Hvem kan hjelpe?;Dad.;Mum.;Omar.
u2;Omar is in the kitchen.

@At the farm|ute 🐮🐔
This is a farm. | I can see a big cow and a small hen. | The cow says moo. | The hen has three eggs.
b2;Hvilket dyr er lite?;🐔 høna;🐮 kua;🐷 grisen
k4;Hvor mange egg har høna?;3
e3;Who says moo?=Hvem sier mø?;The cow.;The hen.;The pig.
u2;The hen is big.

@Breakfast|hvit 🍞🍽️
It is morning. | Emma eats bread and an apple. | She drinks milk. | Her brother wants a banana.
n1;Når på dagen er det?;om morgenen;om kvelden;om natta
b3;Hva drikker Emma?;🥛 melk;🧃 juice;💧 vann
e4;What does her brother want?=Hva vil broren ha?;A banana.;An apple.;Bread.
u2;Emma eats fish.

@A rainy day|ute 🌧️☂️
It is a rainy day. | Ben has a yellow umbrella and green boots. | He jumps in the water. | Splash! | Now his socks are wet.
b2;Hvilken farge har støvlene?;🟢 grønne;🟡 gule;🔴 røde
o5;wet;våte;varme;nye
e3;Where does Ben jump?=Hvor hopper Ben?;In the water.;On the bed.;In the snow.
u1;It is a sunny day.

@My monster|hvit 👣🎂
This is my monster. | It has three eyes and one big foot. | It is blue. | It is not scary. | It likes cake!
k2;Hvor mange øyne har monsteret?;3
b3;Hvilken farge har monsteret?;🔵 blått;🟢 grønt;🔴 rødt
o4;scary;skummelt;stort;sultent
s5;The monster likes cake.

@A note from Mum|hvit 📝🐠
Hi, Zara! || I am at the shop. | There is soup in the kitchen. | Please give the fish some food. | See you at four o'clock. || Love, Mum
n2;Hvor er mamma?;i butikken;på jobb;på kjøkkenet
b3;Hva er på kjøkkenet?;🥣 suppe;🍕 pizza;🎂 kake
n4;Hva skal Zara gjøre?;gi fisken mat;spise fisk;kjøpe fisk
e5;When is Mum back?=Når er mamma tilbake?;At four o'clock.;At two o'clock.;At ten o'clock.

@The little duck|vann 🦆🐸
A little duck is in the water. | She can swim, but she cannot fly. | Her friend is a frog. | The frog can jump and swim. | They play all day.
n2;Hva kan den lille anda **ikke** gjøre?;fly;svømme;leke
b3;Hvem er vennen til anda?;🐸 en frosk;🐟 en fisk;🐦 en fugl
s4;The frog can swim.
u5;They sleep all day.

@At school|hvit 🎒📖
Today we read a book. | The book is about the moon. | I sit with my friend Leo. | He is funny. | Then we eat lunch. | After lunch we play football.
b2;Hva handler boka om?;🌙 månen;☀️ sola;🐟 fisker
o4;funny;morsom;sint;trøtt
e6;What do they do after lunch?=Hva gjør de etter lunsj?;They play football.;They read a book.;They sleep.
r0;We read a book.;We eat lunch.;We play football.

@The black hat|ute ⛄🎩
It is winter. | Mia makes a snowman. | The snowman has a carrot nose and a black hat. | Oh no, the wind takes the hat! | A bird comes back with it.
b3;Hva er nesen til snømannen?;🥕 en gulrot;🍌 en banan;🪨 en stein
n4;Hva tar hatten?;vinden;fuglen;snømannen
e5;Who comes back with the hat?=Hvem kommer tilbake med hatten?;A bird.;The wind.;A dog.
o1;winter;vinter;sommer;høst

@Happy birthday!|inne 🎂🎈
It is Noah's birthday. | He is eight years old. | Six friends are at the party. | They eat cake and play games. | Noah gets a new bike from his two dads.
k2;Hvor gammel er Noah?;8
k3;Hvor mange venner er på festen?;6
e5;What does Noah get?=Hva får Noah?;A new bike.;A new ball.;A cat.
u4;They eat soup at the party.

@On the beach|vann ⛱️🐚
We are on the beach. | The sun is hot, but the water is cold. | My sister swims in the sea. | I look at a small red crab. | It does not walk like me!
n2;Hvordan er vannet?;kaldt;varmt;grønt
b4;Hva ser barnet på?;🦀 en krabbe;🐟 en fisk;🐦 en fugl
u3;My sister sleeps on the beach.
o3;sea;sjøen;sola;sanda

@A postcard from London|hvit 🇬🇧🚌
Dear Grandma, || We are in London. | We go on a red bus with two floors. | Today we see a big clock and a castle. | It is cloudy, but I am happy. | See you on Friday! || Love, Lucy
n5;Hvordan er været?;Det er skyer.;Det er sol.;Det snør.
e6;When does Lucy see Grandma?=Når møter Lucy bestemor?;On Friday.;On Monday.;Today.
o4;castle;slott;skip;tårn med klokke
n7;Hvem har skrevet kortet?;Lucy;bestemor;London

@Fruit on a stick|hvit 🍌🍇
You need a banana, some grapes and an apple. || First, wash the fruit. | Then ask a grown-up to help you cut it. | Put the fruit on a stick. | Eat it with a friend!
n1;Hva trenger du?;banan, druer og eple;banan, ost og brød;eple, egg og melk
r0;Wash the fruit.;Cut the fruit.;Put the fruit on a stick.;Eat the fruit.
n3;Hvem skal hjelpe deg å skjære?;en voksen;ingen;et lite barn
o2;wash;vask;kast;kutt

@The owl|natt 🦉🌳
An owl is a bird. | It sleeps in the day, and it is awake at night. | It has big, round eyes. | It can turn its head and look behind it! | Many owls eat mice.
n2;Når er ugla våken?;om natta;om dagen;hele tiden
o4;behind;bak;foran;under
e5;What do many owls eat?=Hva spiser mange ugler?;Mice.;Bread.;Flowers.
u3;The owl has small eyes.

@The new boy|hvit 🧒🏾🎒
There is a new boy in class two. | His name is Adam. | He does not speak English yet, and he looks sad. | Ella smiles and gives him a ball. | Now they play together every day.
n3;Hva kan Adam **ikke** ennå?;snakke engelsk;leke;spille ball
o3;sad;lei seg;sint;glad
b4;Hva gir Ella ham?;⚽ en ball;📖 en bok;🍎 et eple
n5;Hvordan går det til slutt?;De blir venner.;Adam går hjem.;Ella blir sint.

@Bear wants honey|ute 🐻🌳
Bear wants honey. | The honey is in a tall tree. | Bear climbs up. | The bees are angry! | Bear runs and jumps into the lake. | "No honey today," says Bear.
b2;Hvor er honningen?;🌳 i et tre;🏠 i et hus;💧 i vannet
o4;angry;sinte;søvnige;glade
r0;Bear climbs up the tree.;The bees are angry.;Bear jumps into the lake.
n4;Hvorfor hopper bjørnen i vannet?;Biene er sinte.;Han er varm.;Han vil ha fisk.

@My two homes|hvit 🏡🏠
I have two homes. | One week I live with my mum. | The next week I live with my dad. || At Mum's house I have a blue bed. | At Dad's house we have a cat. | My teddy goes with me every time.
k1;Hvor mange hjem har barnet?;2
b5;Hvilket dyr er hjemme hos pappa?;🐱 en katt;🐶 en hund;🐟 en fisk
b6;Hva er alltid med?;🧸 bamsen;🛏️ senga;🐱 katten
s4;The blue bed is at Mum's house.

@The magic pencil|hvit ✏️✨
Lily finds a pencil under a tree. | She draws a cake. | Pop! | The cake is real! || She draws a dog. | Pop! | The dog eats the cake. | "Oh no!" says Lily. | "Now I must draw a new cake."
n1;Hvor finner Lily blyanten?;under et tre;i sekken;på skolen
o4;real;ekte;borte;stor
r0;Lily finds a pencil.;She draws a cake.;She draws a dog.;The dog eats the cake.
n7;Hva skjer med kaka?;Hunden spiser den.;Lily spiser den.;Den blir borte i skogen.

@Penguins|vann 🐧🐟
Penguins are birds, but they cannot fly. | They are very good at swimming. | Many penguins live where it is cold and icy. | They eat fish. | When it is very cold, they stand close together in a big group.
n1;Hva kan pingviner **ikke** gjøre?;fly;svømme;gå
n5;Hva gjør de når det er veldig kaldt?;De står tett sammen.;De flyr til varme land.;De lager et hus av snø.
o3;icy;med mye is;med mye sol;med mange trær
u4;Penguins eat flowers.

@The missing sock|inne 🧦🔎
Where is my sock? | I look under the bed. | I look in the bag. | I ask my brother, but he does not know. | Then I hear a noise behind the sofa. | It is Bo, my dog, and my sock is in his mouth!
r0;I look under the bed.;I look in the bag.;I ask my brother.;I find Bo behind the sofa.
o5;noise;lyd;nese;ball
n6;Hvem har sokken?;hunden;broren;ingen
e5;Where is Bo?=Hvor er Bo?;Behind the sofa.;Under the bed.;In the bag.

@Come to my party!|hvit 💌🎈
To Sam, || Please come to my party! | It is on Saturday at three o'clock. | We will play games in the garden. | Bring warm clothes and a ball. | We will have hot chocolate, too. || From Nora
n3;Når er festen?;lørdag klokka tre;søndag klokka tre;lørdag klokka ti
o5;bring;ta med;ring;kjøp
n4;Hvorfor trenger Sam varme klær?;De skal være ute.;Han skal sove der.;Han skal bade.
n7;Hvem skal ha fest?;Nora;Sam;Sam og Nora

@The rainbow|ute 🌧️🏠
It rains all morning, and Maya is bored. | "I want to go out!" she says. | "Wait," says Grandpa. "Look at the sky." || The sun comes out, but it is still raining a little. | There is a rainbow! | Maya and Grandpa put on their boots and run out to see it.
o1;bored;kjeder seg;er redd;sover
n5;Hva kommer på himmelen?;en regnbue;et fly;en ballong
n4;Hvordan er været når de ser regnbuen?;sol og litt regn;snø og vind;bare sol
e6;What do they put on?=Hva tar de på seg?;Their boots.;Their hats.;Their gloves.

@The sea turtle|vann 🐢🌊
A sea turtle lives in the sea, but it comes to the beach to lay its eggs. | The mother digs a hole in the sand and puts the eggs in it. | Then she goes back to the sea. || After about two months, the small turtles come out. | They hurry down to the water.
n2;Hvor legger skilpadda eggene?;i et hull i sanda;i vannet;under et tre
r0;The turtle digs a hole.;She puts the eggs in it.;She goes back to the sea.;The small turtles come out.
o2;digs;graver;danser;drikker
u3;The mother waits for two months on the beach.

@The kite|ute 🪁🏠
Leo has a new kite. || On Monday there is no wind, and the kite falls down. | On Tuesday there is too much wind, and Leo cannot hold it. | On Wednesday the wind is just right. | The kite flies high over the houses. | "Some things take time," says Dad.
n4;Hvilken dag er vinden akkurat passe?;onsdag;mandag;tirsdag
n2;Hvorfor faller dragen på mandag?;Det er ikke vind.;Det regner.;Det er for mye vind.
o3;too much;for mye;litt;ikke noe
e5;Where does the kite fly?=Hvor flyr dragen?;Over the houses.;Under the trees.;Into the sea.

@A letter from space|natt 🚀🌍
Dear Emma, || I am in space now! | Here I do not walk. I float! | I sleep in a bag on the wall. | From the window I can see the Earth. | It is blue, white and green. || I miss you. || Love from your aunt, Sara
n3;Hvordan kommer hun seg fram i verdensrommet?;Hun svever.;Hun løper.;Hun sykler.
n4;Hvor sover hun?;i en pose på veggen;i ei seng;på gulvet
o7;miss;savner;møter;mister
n8;Hvem har skrevet brevet?;tanten til Emma;Emma;søsteren til Emma

@Where is the pie?|inne 🥧🚪
The pie is gone! || Dad looks at the floor. | He sees small white footprints. | They go from the table to the door. | Dad opens the door, and there is Max the cat. | Max has flour on his feet and pie on his nose. | "Now I know!" laughs Dad.
o3;footprints;fotspor;føtter;fjær
n6;Hvorfor er fotsporene hvite?;Katten har mel på potene.;Det har snødd.;Pappa har malt gulvet.
b6;Hvem har spist paien?;🐱 katten;👨 pappa;🐭 en mus
r0;Dad sees the footprints.;Dad opens the door.;Dad sees Max the cat.
`);
ferdighet({
  id: "e2-historier", fag: "engelsk", trinn: 2, kap: "Lese og skrive", navn: "Les små historier", ikon: "📚", om: "Korte tekster om dyr, venner og rare ting som skjer.", lang: true,
  forklar: () => [
    { t: "Du kan lese hele små historier på engelsk! Se på **bildet** og **overskriften** først. Hva tror du den handler om?", f: stabl(sc("ute", [["🐻", 44, 62, 46], ["🌳", 104, 50, 58]], { maks: 220, anim: true }), storT("{en:Bear wants honey}", 24)) },
    { t: "Les hele teksten én gang, selv om det er ord du ikke kan. Du kan også trykke på «Les teksten for meg».", f: storT("📖 👂", 48) },
    { t: "Så leser du spørsmålet, og **leter etter svaret** i teksten. Hvor er honningen? {en:The honey is in a tall tree.}", f: F.svg(330, 60, F.tx(165, 38, "The honey is in a tall tree.", { s: 24 }) + A.inn(`<path d="M171 48H311" stroke="${fv("rod")}" stroke-width="5" stroke-linecap="round"/>`, .8)) },
    { t: "Vet du ikke hva et ord betyr? Se på ordene rundt. {en:The bees are angry! Bear runs.} Da må {en:angry} bety **sinte**.", f: F.svg(210, 90, `<text x="40" y="52" font-size="38" text-anchor="middle">🐝</text><text x="76" y="34" font-size="30" text-anchor="middle">🐝</text><text x="150" y="70" font-size="60" text-anchor="middle">🐻</text>`) },
    { t: "En vanlig feil er å svare det man **tror**, uten å sjekke. Finn alltid setningen der svaret står!", f: storT("🔎 {en:\"No honey today,\" says Bear.}", 24) }
  ],
  oppgave: (n, r) => lesOppg(HIST, n, r, .34)
});

// Gamle eventyr og fabler, fortalt på nytt med enkle ord (alle er falt i det fri)
const EVENT = lesT2(`
@The Enormous Turnip|ute 👴🏼🌱
Grandpa has a very big turnip. | He pulls and pulls, but it does not move. | Grandma helps. The dog helps. The cat helps. | Then a little mouse helps, too. | Pop! Out comes the turnip!
b4;Hvem hjelper til sist?;🐭 en mus;🐶 hunden;👵🏼 bestemor
n2;Hva gjør bestefar først?;Han drar i nepa.;Han sover på nepa.;Han maler nepa.
s3;The dog helps.
o1;turnip;nepe;gulrot;potet

@The Lion and the Mouse|ute 🦁🐭
A lion catches a mouse. | "Please let me go," says the mouse. "I can help you one day." | The lion laughs, but he lets the mouse go. || One day the lion is in a net. | The mouse bites the net, and the lion is free!
b1;Hvem fanger musa?;🦁 en løve;🐱 en katt;🐻 en bjørn
n5;Hvordan hjelper musa løven?;Den biter hull i nettet.;Den gir løven mat.;Den roper på hjelp.
o5;free;fri;redd;sulten
u3;The lion eats the mouse.

@The Hare and the Tortoise|ute 🐰🐢
"I am fast, and you are slow!" says the hare. | The tortoise wants to race. | The hare runs very fast. | Then he stops and sleeps under a tree. | The tortoise walks and walks. | She does not stop, and she wins!
b6;Hvem vinner?;🐢 skilpadda;🐰 haren;🦊 reven
n4;Hva gjør haren midt i løpet?;Han sover.;Han spiser.;Han bader.
o1;slow;treg;rask;sint
r0;The hare runs very fast.;The hare sleeps.;The tortoise wins.

@The Gingerbread Man|inne 🍪👵🏼
An old woman makes a gingerbread man. | He jumps up and runs out of the house! | "Run, run, as fast as you can! You can't catch me!" he says. | The woman runs after him. | The cow and the horse run, too. | But he is too fast.
n1;Hvem har bakt pepperkakemannen?;ei gammel kone;ei ku;en hest
n2;Hva gjør han først?;Han hopper opp og løper ut.;Han legger seg til å sove.;Han spiser kake.
e5;Who runs after him?=Hvem løper etter ham?;The cow and the horse.;The cat and the dog.;Two birds.
o3;fast;fort;sakte;høyt

@The Gingerbread Man and the fox|vann 🍪🦊
The gingerbread man comes to a river. | He cannot swim. | "Sit on my back," says a fox. "I can swim." | The water gets deep. | "Now sit on my nose," says the fox. | Snap! The gingerbread man is gone.
n2;Hva kan pepperkakemannen **ikke** gjøre?;svømme;løpe;snakke
b3;Hvem vil hjelpe ham over elva?;🦊 en rev;🐶 en hund;🐟 en fisk
n6;Hva skjer til slutt?;Reven spiser ham.;Han svømmer hjem.;Han løper fra reven.
r0;He sits on the fox's back.;He sits on the fox's nose.;He is gone.

@The Little Red Hen|ute 🐔🌾
A little red hen finds some wheat. | "Who will help me plant it?" she asks. | "Not I," says the dog. "Not I," says the cat. "Not I," says the duck. | So the hen does it all by herself. | She plants the wheat and bakes the bread. || "Who will help me eat the bread?" | "I will!" say the dog, the cat and the duck. | "No," says the hen. "I will eat it with my chicks."
n3;Hvem vil hjelpe høna å plante?;ingen;hunden;alle tre
o5;bakes;baker;selger;maler
n8;Hvem får spise brødet?;høna og kyllingene;hunden og katten;alle på gården
u4;The duck bakes the bread.

@The Three Little Pigs|ute 🐷🏠
Three little pigs want to build houses. | The first pig builds a house of straw. | The second pig builds a house of sticks. | The third pig works hard and builds a house of bricks. | A wolf comes! | He huffs and he puffs, and he blows the straw house down.
k1;Hvor mange griser er det?;3
n4;Hva er det tredje huset laget av?;murstein;halm;pinner
b5;Hvem kommer?;🐺 en ulv;🦊 en rev;🐻 en bjørn
n6;Hvilket hus faller først?;huset av halm;huset av murstein;alle husene

@The strong house|ute 🐺🧱
The wolf blows the stick house down, too. | The two pigs run to the third house. | The wolf huffs and puffs, but the brick house does not fall. | He climbs up on the roof. | There is a big pot of hot water under the chimney. | "Ouch!" The wolf runs away and never comes back.
n3;Hvorfor klarer ikke ulven å blåse ned huset?;Det er av murstein.;Det er for lite.;Han er trøtt.
o4;roof;tak;dør;hage
n6;Hva gjør ulven til slutt?;Han løper sin vei.;Han flytter inn.;Han bygger et hus.
r0;The pigs run to the brick house.;The wolf climbs up on the roof.;The wolf runs away.

@The Three Billy Goats Gruff|ute 🐐🧌
Three goats want to eat the green grass over the bridge. | A troll lives under the bridge. | "Who is on my bridge?" he shouts. | "It is only me," says the smallest goat. "Wait for my big brother." || The biggest goat comes. | He is not afraid of the troll. | Splash! The troll falls into the water.
n2;Hvor bor trollet?;under brua;på fjellet;i et hus
n4;Hva sier den minste bukken?;Vent på broren min.;Jeg er sterkest.;Gå vekk!
o6;afraid;redd;glad;stor
n1;Hva vil bukkene?;spise gress;bade i elva;snakke med trollet

@Goldilocks and the Three Bears|inne 🥣👧🏼
A girl called Goldilocks walks into a house in the woods. | She sees three bowls of porridge. | The big bowl is too hot. | The middle bowl is too cold. | The little bowl is just right, and she eats it all up. | Then she is sleepy.
k2;Hvor mange skåler er det?;3
n4;Hva er galt med den mellomste skåla?;Grøten er for kald.;Grøten er for varm.;Den er tom.
o5;just right;akkurat passe;altfor stor;helt feil
n6;Hvordan føler hun seg til slutt?;søvnig;sulten;sint

@The bears come home|inne 🐻🛏️
Goldilocks sleeps in the little bed. | Then the three bears come home. | "Someone has been in my chair!" says Father Bear. | "Someone has been in my chair, too!" says Mother Bear. | "Someone is in my bed!" says Baby Bear. | Goldilocks wakes up, and she runs all the way home.
e1;Where does Goldilocks sleep?=Hvor sover Gullhår?;In the little bed.;In the big bed.;In a chair.
n5;Hvem finner henne?;den minste bjørnen;den største bjørnen;ingen
o3;someone;noen;ingen;alltid
n6;Hva gjør hun når hun våkner?;Hun løper hjem.;Hun spiser grøt.;Hun danser med bjørnene.

@Town Mouse and Country Mouse|hvit 🐭🏙️
Country Mouse lives in a field. | She eats seeds and nuts. | "Come to the town," says Town Mouse. "We have cheese and cake!" || In the town, the food is good, but a big cat comes. | The two mice run and hide. | "I am going home," says Country Mouse. | "I like my little nuts, and I like to feel safe."
b2;Hva spiser markmusa hjemme?;🌰 nøtter og frø;🧀 ost;🎂 kake
b4;Hva er skummelt i byen?;🐱 en katt;🐶 en hund;🚗 en bil
o7;safe;trygg;mett;sint
n6;Hva gjør markmusa til slutt?;Hun drar hjem.;Hun blir i byen.;Hun leker med katten.

@The Ugly Duckling|vann 🐣🌊
One duckling is big and grey. | "You are not like us," say the other ducklings. | The duckling is sad and goes away. | The winter is long and cold. || In spring he looks into the water. | He is not a duck. | He is a beautiful white swan! | The other swans say, "Come and swim with us."
n1;Hvordan ser andungen ut?;stor og grå;liten og gul;stor og svart
o7;beautiful;vakker;sint;liten
n7;Hva er han egentlig?;en svane;en and;ei høne
r0;The duckling goes away.;The winter is cold.;He looks into the water.;The swans say, "Come and swim with us."

@Little Red Riding Hood|ute 👧🏽🧺
A girl in a red hood takes a basket of food to her grandma. | In the woods she meets a wolf. | "Where are you going?" asks the wolf. | "To my grandma," says the girl. | The wolf runs there first and puts on Grandma's glasses. || "What big eyes you have!" says the girl. | "The better to see you with," says the wolf.
n1;Hva har jenta i kurven?;mat;blomster;leker
b2;Hvem møter hun i skogen?;🐺 en ulv;🐻 en bjørn;🦊 en rev
o1;basket;kurv;hatt;sykkel
n5;Hva tar ulven på seg?;brillene til bestemor;skoene til bestemor;en rød hette

@Stone Soup|hvit 🍲🪨
A hungry man comes to a village. | Nobody wants to give him food. | He puts a stone in a pot of water. "I am making stone soup," he says. | "It is good, but it needs a carrot." | A boy brings a carrot. A woman brings some meat. | Soon the pot is full of good things. | Now everyone can eat together.
n2;Hva er problemet i begynnelsen?;Ingen vil gi ham mat.;Han har ikke vann.;Det regner.
b3;Hva putter mannen i vannet først?;🪨 en stein;🥕 en gulrot;🥩 kjøtt
o1;hungry;sulten;trøtt;rik
n7;Hvem får spise suppa?;alle sammen;bare mannen;ingen

@The Boy Who Cried Wolf|ute 🐑👦🏽
A boy looks after the sheep. | He is bored, so he shouts, "Wolf! Wolf!" | All the people come running, but there is no wolf. | The boy laughs. | He does it again the next day. || Then one day a real wolf comes. | "Wolf! Wolf!" shouts the boy. | But nobody comes, because nobody believes him.
b1;Hvilke dyr passer gutten på?;🐑 sauer;🐮 kyr;🐐 geiter
n2;Hvorfor roper han første gang?;Han kjeder seg.;Han ser en ulv.;Han er sulten.
n8;Hvorfor kommer ingen til slutt?;De tror ikke på ham.;De hører ham ikke.;De er redde for sauene.
o8;nobody;ingen;alle;noen
`);
// Hvem sier det? [replikk, eventyr, bilde, norsk, hvem]
const REPL = [["Run, run, as fast as you can!", "The Gingerbread Man", "🍪", "Løp, løp, så fort du kan!", "pepperkakemannen"], ["Someone is in my bed!", "Goldilocks and the Three Bears", "🐻", "Noen er i senga mi!", "den lille bjørnen"], ["Who is on my bridge?", "The Three Billy Goats Gruff", "🧌", "Hvem er på brua mi?", "trollet"], ["Who will help me plant it?", "The Little Red Hen", "🐔", "Hvem vil hjelpe meg å plante det?", "den lille røde høna"], ["I am fast, and you are slow!", "The Hare and the Tortoise", "🐰", "Jeg er rask, og du er treg!", "haren"], ["I will huff and I will puff!", "The Three Little Pigs", "🐺", "Jeg skal blåse og blåse!", "ulven"], ["Please let me go. I can help you one day.", "The Lion and the Mouse", "🐭", "Vær så snill, slipp meg. Jeg kan hjelpe deg en dag.", "musa"], ["What big eyes you have!", "Little Red Riding Hood", "👧🏽", "Så store øyne du har!", "Rødhette"]];
const ENO = { "The Gingerbread Man": "Pepperkakemannen", "Goldilocks and the Three Bears": "Gullhår og de tre bjørnene", "The Three Billy Goats Gruff": "De tre bukkene Bruse", "The Little Red Hen": "Den lille røde høna", "The Hare and the Tortoise": "Haren og skilpadda", "The Three Little Pigs": "De tre små grisene", "The Lion and the Mouse": "Løven og musa", "Little Red Riding Hood": "Rødhette og ulven", "The Ugly Duckling": "Den stygge andungen", "The Boy Who Cried Wolf": "Gutten som ropte ulv" };
const EBI = { "The Gingerbread Man": "🍪🏃🏽", "Goldilocks and the Three Bears": "👧🏼🐻", "The Three Billy Goats Gruff": "🐐🧌", "The Little Red Hen": "🐔🌾", "The Hare and the Tortoise": "🐰🐢", "The Three Little Pigs": "🐷🏠", "The Lion and the Mouse": "🦁🐭", "Little Red Riding Hood": "👧🏽🐺", "The Ugly Duckling": "🐣🦢", "The Boy Who Cried Wolf": "👦🏽🐑" };
ferdighet({
  id: "e2-eventyr", fag: "engelsk", trinn: 2, kap: "Lese og skrive", navn: "Eventyr på engelsk", ikon: "🏰", om: "De tre små grisene, Gullhår og haren og skilpadda.", lang: true,
  forklar: () => [
    { t: "Mange engelske barn kjenner de samme eventyrene som deg! {en:The Three Little Pigs} er «De tre små grisene».", f: sc("ute", [["🐷", 28, 66, 32], ["🐷", 62, 72, 32], ["🐷", 96, 66, 32], ["🐺", 122, 36, 26]], { maks: 230, anim: true }) },
    { t: "Kjenner du eventyret fra før, er det lettere å forstå. Hva gjør ulven? {en:He huffs and he puffs!} Han blåser og blåser.", f: F.svg(230, 90, `<text x="50" y="68" font-size="60" text-anchor="middle">🐺</text>` + A.inn(`<path d="M92 34q14-10 28 0t28 0M92 50q14-10 28 0t28 0M92 66q14-10 28 0t28 0" fill="none" stroke="#8fc3f5" stroke-width="5" stroke-linecap="round"/>`, .5) + `<text x="190" y="68" font-size="54" text-anchor="middle">🏠</text>`) },
    { t: "Ett eventyr kommer fra **Norge**! {en:The Three Billy Goats Gruff} er «De tre bukkene Bruse».", f: sc("ute", [["🐐", 70, 26, 32], ["🧌", 70, 78, 30]], { maks: 230, ekstra: `<path d="M4 66Q70 22 136 66" fill="none" stroke="#a56a3a" stroke-width="9" stroke-linecap="round"/><path d="M20 60V72M120 60V72" stroke="#a56a3a" stroke-width="6" stroke-linecap="round"/>` }) },
    { t: "I eventyr sies ofte det samme flere ganger. Det hjelper deg! {en:\"Not I,\" says the dog. \"Not I,\" says the cat.}", f: F.chat([["🐔", "{en:Who will help me?}"], ["🐶", "{en:Not I!}"], ["🐱", "{en:Not I!}"]]) },
    { t: "Pass på: Disse er fortalt på vår egen måte, og kan slutte litt annerledes enn du er vant til. Svar etter det som står i **teksten**.", f: storT("🔎 📖", 48) }
  ],
  oppgave(n, r) {
    if (!r.sjanse(.35)) return lesOppg(EVENT, n, r, .4);
    const [q, ev, e, no, hvem] = r.av(REPL), an4 = r.trekk(Object.keys(ENO), 4), f = REPL.filter(z => z[0] !== q && z[4] !== hvem);
    return [
      () => ({ type: "valg", sp: "Hør replikken fra et eventyr. Hvem sier dette?", ...L(q, q), fig: n > 2 ? null : storT(en(q), 25), svar: { f: em(e), t: hvem }, feil: r.trekk(f, n < 3 ? 2 : 3).map(z => ({ f: em(z[2]), t: z[4] })), hint: "Finn ett ord du kjenner. Hvem kan ha sagt det?", losning: { t: `${en(q)} betyr «${no}» Det er ${hvem} som sier det i ${en(ev)}.`, f: em(e, 72) } }),
      () => ({ type: "valg", sp: `Hvilket eventyr er ${en(an4[0])}?`, svar: ENO[an4[0]], feil: an4.slice(1, n < 3 ? 3 : 4).map(z => ENO[z]), hint: "Let etter et dyr eller et ord du kjenner i navnet.", losning: { t: `${en(an4[0])} er «${ENO[an4[0]]}».`, f: duo(EBI[an4[0]]).f } }),
      () => ({ type: "par", sp: "Finn det engelske navnet på hvert eventyr.", ...sprakEn, par: an4.slice(0, n < 3 ? 3 : 4).map(z => [duo(EBI[z]), z]), hint: "Se etter dyrene i navnet: {en:hen}, {en:pig}, {en:lion}, {en:bear}.", losning: an4.slice(0, n < 3 ? 3 : 4).map(z => `${en(z)} er «${ENO[z]}».`).join(" ") })
    ][r.av([0, 1, 2])]();
  }
});

// Gamle engelske barnerim, alle falt i det fri (Mary had a little lamb: Sarah Josepha Hale 1830, resten er folkediktning fra 1700- og 1800-tallet)
const RIM2 = [
  { navn: "Humpty Dumpty", e: "🥚", om: "en som faller ned fra en mur", l: ["Humpty Dumpty sat on a wall,", "Humpty Dumpty had a great fall.", "All the king's horses and all the king's men", "Couldn't put Humpty together again."], no: "Han sitter på en mur. Så faller han ned. Alle hestene og mennene til kongen kommer. De klarer ikke å sette ham sammen igjen." },
  { navn: "Jack and Jill", e: "🪣", om: "to barn som skal hente vann", l: ["Jack and Jill went up the hill", "To fetch a pail of water.", "Jack fell down and broke his crown,", "And Jill came tumbling after."], no: "De to barna går opp på bakken. De skal hente vann. Jack faller. Så kommer Jill rullende etter." },
  { navn: "Mary had a little lamb", e: "🐑", om: "et lam som følger etter ei jente", l: ["Mary had a little lamb,", "Its fleece was white as snow,", "And everywhere that Mary went", "The lamb was sure to go."], no: "Mary har et lite lam. Ulla er hvit som snø. Mary går et sted. Da kommer lammet etter." },
  { navn: "Hey diddle diddle", e: "🎻", om: "ei ku som hopper over månen", l: ["Hey diddle diddle,", "The cat and the fiddle,", "The cow jumped over the moon.", "The little dog laughed to see such fun,", "And the dish ran away with the spoon."], no: "Først kommer tulleordene. Så kommer katten og fela. Kua hopper over månen. Den lille hunden ler." },
  { navn: "Star light, star bright", e: "🌟", om: "å ønske seg noe når man ser en stjerne", l: ["Star light, star bright,", "First star I see tonight,", "I wish I may, I wish I might,", "Have the wish I wish tonight."], no: "Stjerna skinner klart. Det er den første jeg ser i kveld. Jeg vil så gjerne ønske meg noe. La ønsket mitt bli sant!" },
  { navn: "One, two, buckle my shoe", e: "👟", om: "å telle til ti", l: ["One, two, buckle my shoe,", "Three, four, knock at the door,", "Five, six, pick up sticks,", "Seven, eight, lay them straight,", "Nine, ten, a big fat hen."], no: "Først skoen. Så døra. Så plukker vi opp pinnene. Til slutt legger vi dem rett." },
  { navn: "The Grand Old Duke of York", e: "⛰️", om: "en hertug som går opp og ned en bakke", l: ["Oh, the grand old Duke of York,", "He had ten thousand men.", "He marched them up to the top of the hill,", "And he marched them down again."], no: "Hertugen er gammel. Han har ti tusen menn. De går opp på bakken. Så går de ned igjen." },
  { navn: "London Bridge", e: "🌉", om: "ei bru som faller ned", l: ["London Bridge is falling down,", "Falling down, falling down.", "London Bridge is falling down,", "My fair lady."] }
];
// [rim nr, linje med hull, ordet, rimer på, norsk, bilde, gale ord]
const HULL2 = [[0, "Humpty Dumpty sat on a …", "wall", "fall", "mur", "🧱", "chair horse"], [0, "All the king's …", "horses", "", "hester", "🐴", "cats boats"], [1, "Jack and Jill went up the …", "hill", "Jill", "bakke", "⛰️", "tree road"], [1, "To fetch a pail of …", "water", "", "vann", "💧", "milk apples"], [2, "Mary had a little …", "lamb", "", "lam", "🐑", "dog bird"], [2, "Its fleece was white as …", "snow", "go", "snø", "❄️", "milk paper"], [3, "The cat and the …", "fiddle", "diddle", "fele", "🎻", "drum piano"], [3, "The cow jumped over the …", "moon", "spoon", "måne", "🌙", "house sun"], [3, "And the dish ran away with the …", "spoon", "moon", "skje", "🥄", "cup fork"], [4, "Star light, star …", "bright", "light", "klar, lysende", "🌟", "big blue"], [4, "First star I see …", "tonight", "light", "i kveld", "🌃", "today now"], [5, "One, two, buckle my …", "shoe", "two", "sko", "👟", "coat bag"], [5, "Three, four, knock at the …", "door", "four", "dør", "🚪", "window tree"], [5, "Five, six, pick up …", "sticks", "six", "pinner", "🪵", "stones shoes"], [5, "Nine, ten, a big fat …", "hen", "ten", "høne", "🐔", "cat pig"], [6, "He had ten thousand …", "men", "", "menn", "💂🏼", "dogs hats"], [6, "He marched them up to the top of the …", "hill", "", "bakke", "⛰️", "house tree"], [7, "London Bridge is falling …", "down", "", "ned", "⬇️", "up over"]];
// [rim nr, spørsmål, bilde, svar, gale (bilde), forklaring]
const RSP2 = [[0, "Hvor sitter Humpty Dumpty?", "🧱", "på en mur", ["🪑", "🐴"], "{en:On a wall} betyr «på en mur»."], [0, "Hvem prøver å hjelpe Humpty Dumpty?", "🤴", "mennene til kongen", ["👩‍⚕️", "🐻"], "{en:All the king's men} betyr «alle mennene til kongen»."], [1, "Hva skal Jack og Jill hente?", "💧", "vann", ["🍎", "🥛"], "{en:A pail of water} betyr «ei bøtte vann»."], [2, "Hvem følger etter Mary?", "🐑", "lammet", ["🐶", "🐱"], "{en:Lamb} betyr «lam»."], [2, "Hva er ulla like hvit som?", "❄️", "snø", ["🥛", "☁️"], "{en:White as snow} betyr «hvit som snø»."], [3, "Hvem hopper over månen?", "🐮", "kua", ["🐱", "🐶"], "{en:The cow jumped over the moon} betyr «kua hoppet over månen»."], [3, "Hvem ler?", "🐶", "den lille hunden", ["🐮", "🐱"], "{en:The little dog laughed} betyr «den lille hunden lo»."], [4, "Hva ser barnet?", "⭐", "en stjerne", ["🌈", "🌞"], "{en:First star I see tonight} betyr «den første stjernen jeg ser i kveld»."], [5, "Hvilket dyr er med i rimet?", "🐔", "ei høne", ["🐷", "🐱"], "{en:A big fat hen} betyr «ei stor, feit høne»."], [5, "Hva skal man plukke opp?", "🪵", "pinner", ["🪨", "🍎"], "{en:Pick up sticks} betyr «plukk opp pinner»."], [6, "Hvor går hertugen med mennene sine?", "⛰️", "opp på en bakke", ["🌊", "🏠"], "{en:The top of the hill} betyr «toppen av bakken»."], [7, "Hva er det som faller ned?", "🌉", "ei bru", ["🏠", "🌳"], "{en:Bridge} betyr «bru»."]];
const hele = z => z.l.join(" ").replace(/,$/, "."), rimtekst = z => `<div style="font-size:17px;font-weight:700;line-height:1.55;text-align:center" lang="en">${z.l.map(q => T(en(q))).join("<br>")}</div>`;
const FAKTA2 = [["Hva tegner de fleste Humpty Dumpty som?", "🥚", "et egg", ["en hest", "en stein"], "I gamle bøker er Humpty Dumpty tegnet som et egg. Derfor går han i stykker når han faller!"], ["Hva pleier barn å gjøre mens de synger {en:London Bridge}?", "🙌", "lage ei bru med armene", ["legge seg ned og sove", "spise frokost"], "To barn lager ei bru med armene, og de andre går under."], ["Hvor ligger London?", "🇬🇧", "i England", ["i Norge", "i Frankrike"], "London er hovedstaden i England og i Storbritannia."], ["Når passer det å si {en:Star light, star bright}?", "🌃", "når du ser en stjerne", ["når du spiser frokost", "når det regner"], "Man sier rimet og ønsker seg noe når man ser den første stjernen om kvelden."], ["Hvor gamle er mange av de engelske rimene?", "📜", "flere hundre år", ["fem år", "et par uker"], "De kalles {en:nursery rhymes}, altså barnerim. Foreldre har lært dem bort til barna sine i flere hundre år."]];
ferdighet({
  id: "e2-rim", fag: "engelsk", trinn: 2, kap: "Lese og skrive", navn: "Barnerim fra England", ikon: "🥚", om: "Humpty Dumpty, Jack and Jill og kua som hoppet over månen.",
  forklar: () => [
    { t: "Engelske barn lærer mange rim. Dette er **Humpty Dumpty**: {en:Humpty Dumpty sat on a wall, Humpty Dumpty had a great fall.}", f: F.svg(230, 150, `<rect width="230" height="150" rx="14" fill="#bfe6ff"/><path d="M0 128H230V136a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14z" fill="#8bd36b"/>` + [0, 1, 2].map(y => [0, 1, 2, 3].map(x => `<rect x="${(y % 2 ? 27 : 45) + x * 36}" y="${82 + y * 16}" width="35" height="15" rx="2" fill="#c9705a" stroke="#8e4534" stroke-width="1.5"/>`).join("")).join("") + A.inn(`<ellipse cx="116" cy="50" rx="26" ry="33" fill="#fff6e0" ${st}/><circle cx="107" cy="42" r="3.4" fill="#1d1a2f"/><circle cx="125" cy="42" r="3.4" fill="#1d1a2f"/><path d="M106 55q10 9 20 0" fill="none" stroke="#1d1a2f" stroke-width="3" stroke-linecap="round"/><path d="M106 82V96M126 82V96M91 52L78 62M141 52L154 62" stroke="#1d1a2f" stroke-width="4" stroke-linecap="round"/>`, .3), { maks: 260 }) },
    { t: "Hører du at {en:wall} og {en:fall} rimer? Rimordene hjelper deg å huske hva som kommer.", f: kort([["🧱", ["w", ["all", "rod"]]], ["⬇️", ["f", ["all", "rod"]]]]) },
    { t: "Noen rim er bare tull og moro: {en:The cow jumped over the moon!} Kua hoppet over månen!", f: sc("natt", [["🌙", 70, 52, 34], ["🐄", 72, 20, 34]], { maks: 230, anim: true }) },
    { t: "Andre rim teller: {en:One, two, buckle my shoe. Three, four, knock at the door.} Prøv å si det høyt!", f: kort([["2️⃣", "two"], "→", ["👟", "shoe"]], { s: 23 }) },
    { t: "Det er noen gamle og rare ord i rimene. {en:Pail} er ei bøtte, og {en:fiddle} er ei fele. Du skjønner rimet selv om du ikke kan **alle** ordene.", f: kort([["🪣", "pail"], ["🎻", "fiddle"]]) }
  ],
  oppgave(n, r) {
    const S = r.av(RIM2), H = r.av(HULL2), sl = RIM2.filter(z => z !== S), hs = HULL2.filter(z => z !== H), full = H[1].replace("…", H[2]), slut = s => /[.!?]$/.test(s) ? s : s.replace(/,$/, "") + ".";
    return [
      () => ({ type: "valg", sp: "Hør rimet. Hva handler det om?", ...L(hele(S), hele(S)), svar: { f: em(S.e, 54), t: S.om }, feil: r.trekk(sl, 2).map(z => ({ f: em(z.e, 54), t: z.om })), hint: "Lytt etter ett ord du kjenner.", losning: { t: `Dette er ${en(S.navn)}. Det handler om ${S.om}.`, f: em(S.e, 72) } }),
      () => ({ type: "valg", ...sprakEn, sp: "Hvilket ord mangler i rimet?", ...L(H[1], H[1]), svar: H[2], feil: H[6].split(" "), hint: H[3] && n < 4 ? `Ordet betyr **${H[4]}**, og det rimer på ${en(H[3])}.` : `Ordet betyr **${H[4]}**.`, losning: { t: `${en(slut(full))} ${en(stor1(H[2]))} betyr ${H[4]}.`, f: kort([[H[5], H[2]]]) } }),
      () => { const y = r.av(HULL2.filter(z => z[3])), f = r.trekk(HULL2.filter(z => z[2] !== y[2] && ![z[2], z[3]].some(q => [y[2], y[3], "men", "hen", "again", "ten"].includes(q))), 2); return { type: "valg", ...sprakEn, sp: `Hvilket ord **rimer** på ${en(y[3])}?`, ...L(`${stor1(y[3])}. … ${r.bland([y, ...f]).map(z => stor1(z[2])).join(". … ")}.`), svar: y[2], feil: [...new Set(f.map(z => z[2]))], hint: "Lytt til slutten av ordene. Bokstavene kan være ulike!", losning: { t: `${en(stor1(y[3]))} rimer på ${en(y[2])}. Det er fra ${en(RIM2[y[0]].navn)}.`, f: kort([[y[5], y[2]]]) } }; },
      () => { const [k, sp, e, sv, f, fork] = r.av(RSP2), z = RIM2[k]; return { type: "valg", sp: `Hør og les rimet. ${sp}`, ...L(hele(z), ""), fig: rimtekst(z), svar: bi(e), feil: f.map(q => bi(q)), hint: "Finn et ord i rimet som du kjenner igjen.", losning: { t: `${fork} Svaret er **${sv}**.`, f: em(e, 72) } }; },
      () => { const z = r.av(RIM2.filter(q => q.navn !== "London Bridge")), q = z.l.slice(0, 4); return { type: "rekke", ...sprakEn, sp: "Hør rimet, og sett linjene i riktig rekkefølge.", lyd: en(slut(q.join(" "))), lydtekst: `Rimet handler om dette: ${z.no}`, svar: q, hint: "Hør den første linja, og let etter ord du kjenner. Hør så den neste.", losning: { t: `Dette er ${en(z.navn)}. Det handler om ${z.om}.`, f: em(z.e, 72) } }; },
      () => { const g = r.av(hs.filter(z => z[2] !== H[2] && !(/king/.test(H[1]) && z[2] === "men"))), ok = r.sjanse(.5); return { type: "valg", sp: "Er linja **riktig**, eller er det tull?", ...L(slut(H[1].replace("…", ok ? H[2] : g[2]))), fig: storT(en(slut(H[1].replace("…", ok ? H[2] : g[2]))), 23), valg: ["👍 Riktig", "🤪 Tull"], svar: ok ? "👍 Riktig" : "🤪 Tull", hint: "Si linja høyt. Hvilket ord pleier å stå til slutt?", losning: `Det skal være ${en(slut(full))} ${en(stor1(H[2]))} betyr ${H[4]}.` }; },
      () => { const y = r.av(HULL2.filter(z => !/bright|tonight|fiddle/.test(z[2]))); return tast(y[2], { sp: "Skriv ordet som mangler i rimet.", ...(n < 5 ? L(y[1], y[1]) : {}), fig: stabl(em(y[5], 60), storT(en(y[1].replace("…", "____.")), 23)), hint: `Ordet betyr **${y[4]}** og begynner med **${y[2][0]}**.`, losning: { t: `${en(slut(y[1].replace("…", y[2])))} ${en(stor1(y[2]))} betyr ${y[4]}.`, f: kort([[y[5], y[2]]]) } }); },
      () => { const [sp, e, sv, f, fork] = r.av(FAKTA2); return { type: "valg", sp, svar: sv, feil: f, hint: "Tenk på rimene du har hørt her.", losning: { t: `${fork} Svaret er **${sv}**.`, f: em(e, 72) } }; },
      () => ({ type: "valg", ...sprakEn, sp: `Hva heter rimet om ${S.om}?`, fig: em(S.e, 70), svar: S.navn, feil: r.trekk(sl, n < 4 ? 2 : 3).map(z => z.navn), hint: "Si navnene høyt. Kjenner du igjen et ord?", losning: { t: `Rimet heter ${en(S.navn)}. Det begynner slik: ${en(slut(S.l[0]))}`, f: em(S.e, 72) } })
    ][r.av([[0, 0, 1, 2], [0, 1, 2, 8], [1, 3, 2, 8, 5], [3, 4, 5, 6], [4, 6, 6, 3, 7]][n - 1])]();
  }
});
}
