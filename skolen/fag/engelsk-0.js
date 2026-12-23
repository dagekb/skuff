/* Stjernereisen: engelsk, førskole. Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-0.js. */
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
// Låve og himmel, til lureordene {en:barn} og {en:sky}
const laave = F.svg(100, 94, `<path d="M8 40L26 14H74L92 40V84H8z" fill="#c9372c" ${st}/><path d="M8 40H92" stroke="#fff" stroke-width="4"/><rect x="34" y="50" width="32" height="34" fill="#fff" ${st}/><path d="M34 50L66 84M66 50L34 84" stroke="#c9372c" stroke-width="4"/><rect x="42" y="22" width="16" height="12" fill="#fff" ${st}/>`, { maks: 110 });
const himmel = F.svg(100, 94, `<rect x="4" y="6" width="92" height="82" rx="10" fill="#7cc7ff" ${st}/><path d="M4 76Q50 64 96 76V78a10 10 0 0 1-10 10H14a10 10 0 0 1-10-10z" fill="#7ed06a"/><path d="M22 26q5-6 10 0 5-6 10 0M58 40q5-6 10 0 5-6 10 0" fill="none" stroke="#1d1a2f" stroke-width="3" stroke-linecap="round"/><path d="M50 58V30M42 38l8-9 8 9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`, { maks: 110 });
const TE = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const mengde = (e, n, s = 26) => { const per = n > 4 ? Math.ceil(n / 2) : n > 2 && n === 4 ? 2 : n, rader = Math.ceil(n / per), w = Math.max(per * s * 1.18, 60); let u = ""; for (let i = 0; i < n; i++) { const R = Math.floor(i / per), ant = Math.min(per, n - R * per); u += `<text x="${rd(w / 2 + (i % per - (ant - 1) / 2) * s * 1.18 + 6)}" y="${rd(s + R * s * 1.25)}" font-size="${s}" text-anchor="middle">${e}\u200b</text>`; } return F.svg(w + 12, rader * s * 1.25 + 8, u, { maks: Math.min(190, (w + 12) * 1.4) }); };
const TELL = [["🐟", "fish", "fish", "fisker"], ["🍎", "apple", "apples", "epler"], ["🐱", "cat", "cats", "katter"], ["⭐", "star", "stars", "stjerner"], ["🎈", "balloon", "balloons", "ballonger"], ["🐶", "dog", "dogs", "hunder"], ["🍌", "banana", "bananas", "bananer"], ["🚗", "car", "cars", "biler"], ["🌼", "flower", "flowers", "blomster"], ["⚽", "ball", "balls", "baller"], ["🐸", "frog", "frogs", "frosker"], ["🐥", "chick", "chicks", "kyllinger"]];
const tellRad = (a, b) => F.brikker(Array.from({ length: b - a + 1 }, (_, i) => a + i), { s: 24 });
// Motsetninger med tegninger. Hvert ord har flere bilder.
const strek = (l, c) => F.svg(110, 94, `<rect x="${55 - l / 2}" y="38" width="${l}" height="18" rx="9" fill="${c}" stroke="${FARGE.ink}" stroke-width="3.5"/><circle cx="${55 - l / 2 + 9}" cy="44" r="2.6" fill="#1d1a2f"/><path d="M${55 - l / 2} 47l-8-4M${55 - l / 2} 48l-8 4" stroke="${FARGE.rod}" stroke-width="2.5" stroke-linecap="round"/>`, { maks: 130 });
const dorTegn = apen => F.svg(100, 100, `<rect x="24" y="8" width="52" height="84" fill="${apen ? "#ffe9a8" : "#a56a3a"}" ${st}/>` + (apen ? `<path d="M24 8L4 20V98L24 92z" fill="#a56a3a" ${st}/><circle cx="9" cy="60" r="2.6" fill="#ffd23f"/>` : `<rect x="33" y="18" width="34" height="26" fill="none" stroke="#6b421f" stroke-width="3"/><rect x="33" y="54" width="34" height="28" fill="none" stroke="#6b421f" stroke-width="3"/><circle cx="68" cy="50" r="3.6" fill="#ffd23f" stroke="#1d1a2f" stroke-width="1.5"/>`), { maks: 110 });
const oppNed = (e, opp) => F.svg(100, 100, `<rect x="4" y="4" width="92" height="92" rx="10" fill="#bfe6ff"/><rect x="4" y="76" width="92" height="20" rx="6" fill="#8bd36b"/><text x="42" y="${opp ? 40 : 86}" font-size="36" text-anchor="middle">${e}</text><path d="${opp ? "M82 66V22M72 34l10-13 10 13" : "M82 22V66M72 54l10 13 10-13"}" fill="none" stroke="${FARGE.rod}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, { maks: 110 });
const DYRST = [["🐘", "elephant"], ["🐶", "dog"], ["🐱", "cat"], ["🐻", "bear"], ["🐸", "frog"], ["🐟", "fish"], ["🏠", "house"], ["🚗", "car"], ["🍎", "apple"], ["🧸", "teddy bear"], ["🐭", "mouse"], ["🌳", "tree"]];
const MOT = {
  big: ["stor", "small", r => { const [e, w] = r.av(DYRST); return [em(e, 74), em(e, 26), w]; }], small: ["liten", "big", r => { const [e, w] = r.av(DYRST); return [em(e, 26), em(e, 74), w]; }],
  long: ["lang", "short", r => { const c = r.av([HEX.green, HEX.orange, HEX.pink, HEX.blue]); return [strek(90, c), strek(32, c), "snake"]; }], short: ["kort", "long", r => { const c = r.av([HEX.green, HEX.orange, HEX.pink, HEX.blue]); return [strek(32, c), strek(90, c), "snake"]; }],
  up: ["opp", "down", r => { const e = r.av(["🎈", "🐦", "🚀", "🦋"]); return [oppNed(e, 1), oppNed(e, 0)]; }], down: ["ned", "up", r => { const e = r.av(["🎈", "🐦", "🚀", "🦋"]); return [oppNed(e, 0), oppNed(e, 1)]; }],
  open: ["åpen", "closed", r => r.sjanse(.6) ? [dorTegn(1), dorTegn(0), "door"] : [em("📖"), em("📕"), "book"]], closed: ["lukket", "open", r => r.sjanse(.6) ? [dorTegn(0), dorTegn(1), "door"] : [em("📕"), em("📖"), "book"]],
  hot: ["varm", "cold", r => r.av([[em("☀️"), em("❄️")], [em("🥵"), em("🥶")], [em("🔥"), em("🧊")]])], cold: ["kald", "hot", r => r.av([[em("❄️"), em("☀️")], [em("🥶"), em("🥵")], [em("🧊"), em("🔥")]])],
  fast: ["rask", "slow", r => r.av([[em("🚀"), em("🐌")], [em("🏎️"), em("🐢")]])], slow: ["langsom", "fast", r => r.av([[em("🐌"), em("🚀")], [em("🐢"), em("🏎️")]])]
};
// Motsetninger som trygt kan være det tredje bildet: en rakett er både stor, rask og på vei opp, og en snegl er både liten og langsom
const MOTB = k => /big|small|fast|slow/.test(k) ? ["open", "closed"] : /up|down|hot|cold/.test(k) ? ["open", "closed", "long", "short"] : /long|short/.test(k) ? ["open", "closed", "hot", "cold"] : ["long", "short", "hot", "cold"];
// Familien. Hver person finnes i flere utgaver.
const TONE = ["🏻", "🏼", "🏽", "🏾", "🏿"], ramme = (l, m = 130) => F.svg(l.length * 46 + 30, 92, `<rect x="4" y="4" width="${l.length * 46 + 22}" height="84" rx="8" fill="#fff6df" stroke="#a56a3a" stroke-width="6"/>` + l.map((e, i) => `<text x="${38 + i * 46}" y="${/👶|👧|👦|🐶|🐱/u.test(e) ? 66 : 62}" font-size="${/👶|🐶|🐱/u.test(e) ? 32 : /👧|👦/u.test(e) ? 36 : 44}" text-anchor="middle">${e}</text>`).join(""), { maks: Math.min(230, m + (l.length - 1) * 42) });
const FAM = ordliste("mum;mamma;👩;Hun er voksen, og hun er mor til noen.|dad;pappa;👨;Han er voksen, og han er far til noen.|sister;søster;👧;Hun er et barn, og hun er i familien din.|brother;bror;👦;Han er et barn, og han er i familien din.|baby;baby;👶;Den minste av alle.|grandma;bestemor;👵;Hun er gammel, og hun er mor til mamma eller pappa.|grandpa;bestefar;👴;Han er gammel, og han er far til mamma eller pappa.|dog;hund;🐶;Den logrer med halen.|cat;katt;🐱;Den maler når den er glad.");
const famE = (x, t) => /dog|cat/.test(x.en) ? x.e : x.e + t;
// Mat: flertall, «some», handlekurv og liker/liker ikke
const mfl = x => x.m || x.en === "ice cream" || x.en === "pizza" || x.en === "cake" ? x.en : ({ strawberry: "strawberries", tomato: "tomatoes" })[x.en] || x.en + "s", maa = x => x.m ? "some " + x.en : x.a, kurv = (l, m = 150) => F.svg(140, 104, l.map((x, i) => `<text x="${rd(70 + (i - (l.length - 1) / 2) * 34)}" y="46" font-size="33" text-anchor="middle">${x.e}</text>`).join("") + `<path d="M12 52H128L114 98H26z" fill="#d9a05b" ${st}/><path d="M18 68H122M23 83H117M44 52L50 98M70 52V98M96 52L90 98" stroke="#8d5524" stroke-width="2.5"/>`, { maks: m });
const smak = (a, b) => F.svg(150, 100, `<rect x="3" y="3" width="70" height="94" rx="12" fill="#c9f2cf" ${st}/><rect x="77" y="3" width="70" height="94" rx="12" fill="#ffd3cc" ${st}/><text x="38" y="42" font-size="34" text-anchor="middle">😋</text><text x="112" y="42" font-size="34" text-anchor="middle">😖</text><text x="38" y="86" font-size="34" text-anchor="middle">${a.e}</text><text x="112" y="86" font-size="34" text-anchor="middle">${b.e}</text>`, { maks: 170 });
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
// Et barn med hele kroppen. merk: delen som får en rød ring. [navn, norsk, x, y, radius]
const KROPP = { head: ["hode", 70, 44, 42], hair: ["hår", 70, 14, 20], eye: ["øye", 56, 44, 10], ear: ["øre", 33, 48, 12], nose: ["nese", 70, 54, 9], mouth: ["munn", 70, 66, 11], neck: ["hals", 70, 86, 10], shoulder: ["skulder", 44, 98, 12], arm: ["arm", 31, 118, 15], hand: ["hånd", 17, 143, 13], tummy: ["mage", 70, 122, 20], leg: ["bein", 56, 172, 24], knee: ["kne", 56, 174, 11], foot: ["fot", 51, 204, 14], finger: ["finger", 126, 153, 7] };
// kl: farger på klærne, {shirt, trousers, hat, scarf, shoes, jacket, gloves, dress}
const barn = (merk, v = 0, { anim = false, maks = 150, kl = {}, naer = false } = {}) => {
  const H = k => kl[k] && HEX[kl[k]];
  const hud = HUD[v % 4], haar = HAAR[(v * 3 + 1) % 4], tr = H("shirt") || [FARGE.bla, FARGE.gronn, FARGE.lilla, FARGE.gul, FARGE.turkis][v % 5], K = `stroke="${FARGE.ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`, sym = f => f(1) + f(-1), X = (q, s) => 70 + s * q;
  let u = sym(s => `<path d="M${X(-14, s)} 150V198" stroke="${FARGE.ink}" stroke-width="17" stroke-linecap="round"/><path d="M${X(-14, s)} 150V198" stroke="${hud}" stroke-width="12" stroke-linecap="round"/><ellipse cx="${X(-19, s)}" cy="204" rx="13" ry="7.5" fill="${hud}" ${K}/>`);
  u += sym(s => `<path d="M${X(-26, s)} 100L${X(-49, s)} 138" stroke="${FARGE.ink}" stroke-width="15" stroke-linecap="round"/><path d="M${X(-26, s)} 100L${X(-49, s)} 138" stroke="${hud}" stroke-width="10" stroke-linecap="round"/><path d="M${X(-58, s)} 150l${-2 * s} 8M${X(-52, s)} 151v9M${X(-46, s)} 149l${3 * s} 7" stroke="${FARGE.ink}" stroke-width="7" stroke-linecap="round"/><path d="M${X(-58, s)} 150l${-2 * s} 8M${X(-52, s)} 151v9M${X(-46, s)} 149l${3 * s} 7" stroke="${hud}" stroke-width="3.5" stroke-linecap="round"/><circle cx="${X(-52, s)}" cy="144" r="9" fill="${hud}" ${K}/>`);
  if (H("gloves")) u += sym(s => `<ellipse cx="${X(-53, s)}" cy="149" rx="13" ry="14" fill="${H("gloves")}" ${K}/><path d="M${X(-61, s)} 137L${X(-44, s)} 142" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`);
  u += `<rect x="62" y="76" width="16" height="18" fill="${hud}" ${K}/><path d="M50 92H90Q100 94 104 106L94 114V148H46V114L36 106Q40 94 50 92z" fill="${tr}" ${K}/>` + (H("trousers") ? `<path d="M46 144H94V196H75L70 160L65 196H46z" fill="${H("trousers")}" ${K}/>` : `<path d="M46 144H94V164H74L70 156L66 164H46z" fill="#3c4a8a" ${K}/>`);
  if (H("shoes")) u += sym(s => `<path d="M${X(-6, s)} 211H${X(-34, s)}Q${X(-34, s)} 200 ${X(-22, s)} 198L${X(-20, s)} 192H${X(-7, s)}z" fill="${H("shoes")}" ${K}/>`);
  if (H("dress")) u += `<path d="M50 92H90Q100 94 104 106L94 114L108 172H32L46 114L36 106Q40 94 50 92z" fill="${H("dress")}" ${K}/><path d="M46 128H94" stroke="#fff" stroke-width="4" opacity=".7"/>`;
  if (H("jacket")) u += sym(s => `<path d="M${X(-24, s)} 98L${X(-47, s)} 134" stroke="${FARGE.ink}" stroke-width="20" stroke-linecap="round"/><path d="M${X(-24, s)} 98L${X(-47, s)} 134" stroke="${H("jacket")}" stroke-width="14.5" stroke-linecap="round"/>`) + `<path d="M50 91H90L98 104V152H42V104z" fill="${H("jacket")}" ${K}/><path d="M70 92V152" stroke="${FARGE.ink}" stroke-width="3"/><circle cx="76" cy="112" r="2.4" fill="#fff"/><circle cx="76" cy="128" r="2.4" fill="#fff"/>`;
  u += sym(s => `<circle cx="${X(-36, s)}" cy="48" r="8" fill="${hud}" ${K}/>`) + `<circle cx="70" cy="46" r="35" fill="${hud}" ${K}/><path d="M34 46Q30 6 70 7T106 46Q100 26 84 24Q62 30 44 24Q38 32 34 46z" fill="${haar}" ${K}/>`;
  u += sym(s => `<circle cx="${X(-14, s)}" cy="44" r="6" fill="#fff" stroke="#1d1a2f" stroke-width="2"/><circle cx="${X(-13, s)}" cy="45" r="2.8" fill="#1d1a2f"/>`) + `<path d="M70 48q-5 8 1 9" fill="none" stroke="#1d1a2f" stroke-width="2.6" stroke-linecap="round"/><path d="M60 65q10 8 20 0" fill="none" stroke="#a3273c" stroke-width="3.6" stroke-linecap="round"/>`;
  if (H("scarf")) u += `<path d="M48 82Q70 98 92 82L94 92Q70 108 46 92z" fill="${H("scarf")}" ${K}/><path d="M80 96L90 124H76L72 98z" fill="${H("scarf")}" ${K}/>`;
  if (H("hat")) u += `<path d="M36 28Q40 -4 70 0T104 28z" fill="${H("hat")}" ${K}/><rect x="31" y="22" width="78" height="12" rx="6" fill="${H("hat")}" ${K}/>`;
  [].concat(merk || []).forEach((m, i) => { const [, x, y, r] = KROPP[m], g = `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="7"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#ff1f3d" stroke-width="4.5"/>`; u += anim ? A.inn(g, .4 + i * .7) : g; });
  const ut = F.svg(140, 218, `<g transform="translate(0 3)">${u}</g>`, { maks }); if (!naer) return ut;
  const y = KROPP[merk][2];   // utsnitt: bare hodet eller bare kroppen
  return ut.replace('viewBox="0 0 140 218"', y < 92 ? 'viewBox="18 0 104 104"' : 'viewBox="0 82 140 140"').replace('style="', 'style="overflow:hidden;');
};
// Et snilt monster med så mange øyne, munner, armer og bein som man vil
const monster = ({ c = "green", oyne = 1, munn = 1, armer = 2, bein = 2, horn = 0 }, maks = 150) => {
  const K = `stroke="${FARGE.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`, f = HEX[c]; let u = "";
  for (let i = 0; i < bein; i++) { const x = 70 + (i - (bein - 1) / 2) * Math.min(24, 80 / bein); u += `<path d="M${rd(x)} 112V140h-7" fill="none" stroke="${FARGE.ink}" stroke-width="9" stroke-linecap="round"/><path d="M${rd(x)} 112V140h-7" fill="none" stroke="${f}" stroke-width="4.5" stroke-linecap="round"/>`; }
  for (let i = 0; i < armer; i++) { const s = i % 2 ? 1 : -1, y = 62 + Math.floor(i / 2) * 17 + (armer < 3 ? 12 : 0); u += `<path d="M${70 + s * 40} ${y}q${s * 14} 2 ${s * 22} -${14 - Math.floor(i / 2) * 6}" fill="none" stroke="${FARGE.ink}" stroke-width="9" stroke-linecap="round"/><path d="M${70 + s * 40} ${y}q${s * 14} 2 ${s * 22} -${14 - Math.floor(i / 2) * 6}" fill="none" stroke="${f}" stroke-width="4.5" stroke-linecap="round"/>`; }
  for (let i = 0; i < horn; i++) { const x = 70 + (i - (horn - 1) / 2) * 26; u += `<path d="M${rd(x - 7)} 26L${rd(x)} 4L${rd(x + 7)} 26z" fill="#ffe27a" ${K}/>`; }
  u += `<path d="M26 74C26 36 44 20 70 20S114 36 114 74V102Q114 118 98 118H42Q26 118 26 102z" fill="${f}" ${K}/>`;
  for (let i = 0; i < oyne; i++) { const x = 70 + (i - (oyne - 1) / 2) * Math.min(26, 78 / oyne), R = oyne > 3 ? 7.5 : 10; u += `<circle cx="${rd(x)}" cy="52" r="${R}" fill="#fff" ${K}/><circle cx="${rd(x + 1)}" cy="53" r="${R * .4}" fill="#1d1a2f"/>`; }
  for (let i = 0; i < munn; i++) { const x = 70 + (i - (munn - 1) / 2) * 36, w = munn > 1 ? 11 : 18; u += `<path d="M${rd(x - w)} 84q${w} ${munn > 1 ? 14 : 20} ${w * 2} 0z" fill="#7a2030" ${K}/><path d="M${rd(x - 4)} 85v6h7v-6" fill="#fff"/>`; }
  return F.svg(140, 150, u, { maks });
};
// En liten scene: bakgrunn og emoji på plass. sc("ute", [["🧒", 40, 80, 44], …])
const BAK = { ute: `<rect width="140" height="100" rx="12" fill="#bfe6ff"/><path d="M0 70Q70 56 140 70V88a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#8bd36b"/>`, natt: `<rect width="140" height="100" rx="12" fill="#26305e"/><path d="M0 78H140V88a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#3d3a63"/><circle cx="24" cy="18" r="1.6" fill="#fff"/><circle cx="62" cy="12" r="1.3" fill="#fff"/><circle cx="92" cy="26" r="1.6" fill="#fff"/>`, inne: `<rect width="140" height="100" rx="12" fill="#ffeccc"/><path d="M0 76H140V88a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#d9a878"/>`, hvit: `<rect width="140" height="100" rx="12" fill="var(--felt)"/>`, vann: `<rect width="140" height="100" rx="12" fill="#bfe6ff"/><path d="M0 58q18-10 35 0t35 0 35 0 35 0V88a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#5aa9e6"/>` };
const sc = (bak, l, { anim = false, maks = 170, ekstra = "" } = {}) => F.svg(140, 100, BAK[bak] + l.map(([e, x, y, s = 40, snu], i) => { const g = `<text x="${x}" y="${rd(y + s * .36)}" font-size="${s}" text-anchor="middle"${snu ? ` transform="translate(${2 * x} 0) scale(-1 1)"` : ""}>${e}</text>`; return anim ? A.inn(g, .15 + i * .5) : g; }).join("") + ekstra, { maks });
// Noen tenker på noe: ansikt og tankeboble
const tenker = (ansikt, e, maks = 150) => F.svg(130, 100, `<text x="36" y="86" font-size="52" text-anchor="middle">${ansikt}</text><circle cx="60" cy="46" r="4" fill="#fff" stroke="${FARGE.ink}" stroke-width="2.5"/><circle cx="68" cy="37" r="5.5" fill="#fff" stroke="${FARGE.ink}" stroke-width="2.5"/><path d="M76 44Q64 34 74 22Q80 4 98 8Q118 4 122 22Q130 36 116 46Q98 58 76 44z" fill="#fff" stroke="${FARGE.ink}" stroke-width="2.5"/><text x="98" y="39" font-size="29" text-anchor="middle">${e}</text>`, { maks });
const GUTT = ["👦🏻", "👦🏽", "👦🏿", "👦🏼"], JENTE = ["👧🏻", "👧🏽", "👧🏿", "👧🏼"], UNGE = [...GUTT, ...JENTE, "🧒🏻", "🧒🏽", "🧒🏿"];

/* ============================================================
   HELLO! Hilsener, følelser og ord som likner
   ============================================================ */
const glass = `<g transform="rotate(100 72 80)"><text x="72" y="88" font-size="26" text-anchor="middle">🥛</text></g><ellipse cx="98" cy="86" rx="18" ry="5" fill="#fff"/>`;
// Piler som viser om to møtes (hello) eller om en går (goodbye). Uten dem kan bildene forveksles
const pilA = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${FARGE.rod}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`, MOTES = pilA("M22 91H56M47 84l9 7-9 7") + pilA("M118 91H84M93 84l-9 7 9 7"), GAR = pilA("M72 91H130M120 83l10 8-10 8");
const HEI = {
  hello: { no: "hei", si: ["Hello!", "Hi!", "Hello, hello!"], nar: "når vi møter noen", s: r => { const [a, b] = r.trekk(UNGE, 2); return ["ute", [[a, 36, 56, 44], [b, 104, 56, 44], ["👋", 70, 24, 28]], MOTES]; } },
  goodbye: { no: "ha det", si: ["Goodbye!", "Bye-bye!", "Bye!"], nar: "når vi går fra noen", s: r => { const [a, b] = r.trekk(UNGE, 2); return ["inne", [["🚪", 114, 42, 58], [a, 86, 58, 38], [b, 24, 58, 42], ["👋", 52, 26, 26]], GAR]; } },
  "good night": { no: "god natt", si: ["Good night!", "Good night, sleep tight!"], nar: "når vi skal sove", s: r => ["natt", [["🛏️", 54, 62, 62], [r.av(["😴", "🥱"]), 46, 40, 28], [r.av(["🌙", "⭐"]), 112, 26, 32]]] },
  "good morning": { no: "god morgen", si: ["Good morning!", "Good morning! Wake up!"], nar: "når vi våkner om morgenen", s: r => ["inne", [["🛏️", 50, 64, 58], [r.av(UNGE), 46, 40, 30], ["☀️", 114, 26, 34]]] },
  "thank you": { no: "takk", si: ["Thank you!", "Oh, thank you!", "Thank you very much!"], nar: "når vi får noe", s: r => { const [a, b] = r.trekk(UNGE, 2); return ["ute", [[a, 30, 62, 42], [b, 110, 62, 42], [r.av(["🎁", "💐", "🍎"]), 70, 54, 32]]]; } },
  sorry: { no: "unnskyld", si: ["Sorry!", "Oh, sorry!", "I'm sorry!"], nar: "når vi har gjort noe dumt uten å mene det", s: r => ["inne", [[r.av(UNGE), 30, 56, 44], ["😟", 106, 34, 30]], glass] }
};
const HK = Object.keys(HEI), heiB = (k, r) => { const [b, l, x] = HEI[k].s(r); return { f: sc(b, l, { ekstra: x || "" }) }; };
const heiLos = (k, f) => ({ t: `${en(stor1(k))} betyr **${HEI[k].no}**. Det sier vi ${HEI[k].nar}.`, f });
const HEISIT = [["Du møter en venn på lekeplassen.", "hello"], ["Det er kveld, og du skal sove.", "good night"], ["Du har nettopp våknet.", "good morning"], ["Du har fått en gave.", "thank you"], ["Du skal gå hjem fra barnehagen.", "goodbye"], ["Du kom til å dulte borti en venn.", "sorry"], ["Bestemor kommer på besøk.", "hello"], ["Noen ga deg et glass vann.", "thank you"], ["Du veltet tårnet til en annen. Ops!", "sorry"], ["Pappa skrur av lyset på rommet ditt.", "good night"], ["Vennen din skal dra hjem.", "goodbye"], ["Sola står opp, og du kommer til frokost.", "good morning"], ["Noen hjelper deg med glidelåsen.", "thank you"], ["Du sølte vann på boka til en venn.", "sorry"]];
ferdighet({
  id: "e0-hei", fag: "engelsk", trinn: 0, kap: "Hello!", navn: "Hello og bye-bye", ikon: "👋", om: "Si hei, ha det og takk på engelsk.",
  forklar: () => [
    { t: "Mange i verden snakker **engelsk**. Nå skal du lære litt engelsk! {en:Hello!} Det betyr **hei**.", f: sc("ute", [["👧🏽", 36, 56, 44], ["👦🏻", 104, 56, 44], ["👋", 70, 24, 28]], { anim: true, maks: 260, ekstra: MOTES }) },
    { t: "Når vi går, sier vi {en:Goodbye!} eller {en:Bye-bye!} Det betyr **ha det**. Pila viser at noen går.", f: sc("inne", [["🚪", 114, 42, 58], ["👧🏿", 86, 58, 38], ["👦🏽", 24, 58, 42], ["👋", 52, 26, 26]], { anim: true, maks: 260, ekstra: GAR }) },
    { t: "Om morgenen sier vi {en:Good morning!} Om kvelden, når vi skal sove, sier vi {en:Good night!}", f: rad([sc("inne", [["🛏️", 50, 64, 58], ["👦🏼", 46, 40, 30], ["☀️", 114, 26, 34]]), sc("natt", [["🛏️", 54, 62, 62], ["😴", 46, 40, 28], ["🌙", 112, 26, 32]])]) },
    { t: "Får du noe, sier du {en:Thank you!} Det betyr **takk**. Gjør du noe dumt uten å mene det, sier du {en:Sorry!}", f: rad([sc("ute", [["👧🏻", 30, 62, 42], ["👦🏿", 110, 62, 42], ["🎁", 70, 54, 32]]), sc("inne", [["👦🏽", 30, 56, 44], ["😟", 106, 34, 30]], { ekstra: glass })]) },
    { t: "Trykk på «Hør» så mange ganger du vil. Si ordet høyt selv også. Da husker du det bedre!", f: F.emoji("👂", 1, { s: 60 }) }
  ],
  oppgave(n, r) {
    const l = n === 1 ? ["hello", "goodbye", "good night"] : n === 2 ? ["hello", "goodbye", "good night", "good morning", "thank you"] : HK, k = r.av(l), b = heiB(k, r), fe = andre(r, l, n === 1 ? 2 : 3, x => x === k), navn = r.av(["Emma", "Tom", "Noah", "Mia", "Adam", "Lily", "Mum", "Dad", "Grandma"]), hint = "Tenk: Møtes de? Går noen? Se på pilene. Er det morgen eller kveld?";
    const si = n < 3 ? r.av(HEI[k].si) : r.av([`${stor1(k)}, ${navn}!`, ...HEI[k].si, `${stor1(k)}, my friend!`]), former = [
      () => ({ type: "valg", sp: "Hør. Hvilket bilde passer?", ...L(si), svar: b, feil: fe.map(x => heiB(x, r)), hint, losning: heiLos(k, b.f) }),
      () => { const y = r.sjanse(.5) ? k : fe[0], z = r.av(HEI[y].si); return { type: "valg", sp: "Hør. Passer det til bildet?", ...L(z), fig: b.f, valg: JA, svar: JA[y === k ? 0 : 1], hint, losning: y === k ? heiLos(k, b.f) : { t: `Nei. Du hørte ${en(z)}. Det sier vi ${HEI[y].nar}. Her passer ${en(stor1(k) + "!")}`, f: b.f } }; },
      () => { const q = r.trekk(HK, 3), B = q.map(x => heiB(x, r)); return { type: "rekke", liggende: true, sp: "Hør. Trykk på bildene i samme rekkefølge.", ...L(q.map(x => stor1(x) + "!").join(" ")), svar: B, hint: "Hør en gang til. Hva blir sagt aller først?", losning: { t: `Først ${en(q[0])} (${HEI[q[0]].no}), så ${en(q[1])} (${HEI[q[1]].no}), og til slutt ${en(q[2])} (${HEI[q[2]].no}).` } }; },
      () => { const [s, rett] = r.av(HEISIT), y = r.sjanse(.5) ? rett : r.av(HK.filter(x => x !== rett && !(rett === "hello" && x === "good morning") && !(rett === "good morning" && x === "hello") && !(rett === "goodbye" && x === "good night"))), z = HEI[y].si[0]; return { type: "valg", sp: s + " Passer det å si dette på engelsk?", ...L(z), valg: JA, svar: JA[y === rett ? 0 : 1], hint: "Hva ville du sagt på norsk?", losning: { t: (y === rett ? `Ja! ${en(z)} betyr ${HEI[y].no}.` : `Nei. ${en(z)} betyr ${HEI[y].no}. Her passer ${en(stor1(rett) + "!")}`), f: heiB(rett, r).f } }; },
      () => { const D = r.av([["Hello! This is for you. Oh, thank you!", "thank you"], ["Oh no, my milk! I'm so sorry!", "sorry"], ["Time to sleep. Good night, my dear.", "good night"], ["Wake up! It's a new day. Good morning!", "good morning"], ["I have to go home now. Bye-bye! See you!", "goodbye"], ["Hello, Grandma! How are you?", "hello"], ["Hi! What's your name? Do you want to play?", "hello"], ["A flower for me? Thank you so much!", "thank you"], ["It's dark, and I'm in bed. Good night, moon!", "good night"], ["See you tomorrow! Goodbye!", "goodbye"], ["Oh! I stepped on your foot. Sorry!", "sorry"], ["The sun is up. Good morning, everyone!", "good morning"]]), m = heiB(D[1], r); return { type: "valg", sp: "Hør hele samtalen. Hvilket bilde passer?", ...L(D[0]), svar: m, feil: andre(r, HK, 3, x => x === D[1] || (x === "hello" && /^Hello/.test(D[0]))).map(x => heiB(x, r)), hint: "Du trenger ikke forstå alle ordene. Hør etter ett du kan!", losning: { ...heiLos(D[1], m.f) } }; }];
    return former[r.av([[0, 1], [0, 0, 1], [0, 0, 1, 2], [2, 3, 0], [3, 4, 4]][n - 1])]();
  }
});

// Ansikter og følelser
const FOL = ordliste("happy;glad;😀;Munnen smiler.|sad;lei seg;😢;Det renner en tåre.|angry;sint;😠;Øyenbrynene er rynket.|tired;trøtt;🥱;Barnet trenger å sove.|scared;redd;😨;Noe er skummelt.|surprised;overrasket;😲;Munnen er rund som en O.|hungry;sulten;🍔;Magen til barnet rumler.|thirsty;tørst;🥤;Barnet trenger noe å drikke.|cold;kald;🥶;Tennene hakker.|hot;varm;🥵;Svetten renner.|ill;syk;🤒;Barnet har feber.");
FOL.forEach(x => { x.a = x.en; if (x.en === "hungry") x.e = tenker("😐", "🍔"); if (x.en === "thirsty") x.e = tenker("😐", "🥤"); x.b = bi(x.e); });
const FOLHIST = [["It's my birthday today! Hooray!", "happy"], ["Oh no! My ice cream is on the floor.", "sad"], ["Yippee! We're going to the beach!", "happy"], ["Where is my teddy? I can't find my teddy.", "sad"], ["Stop it! That's my car! Give it back!", "angry"], ["It's late. I want to go to bed.", "tired"], ["Yawn! I need to sleep now.", "tired"], ["Eek! What's that noise? It's dark in here.", "scared"], ["Wow! A present for me? I had no idea!", "surprised"], ["I want an apple. I want a sandwich. I want food!", "hungry"], ["Brrr! It's snowing. Where are my gloves?", "cold"], ["Phew! The sun is very hot. I need some water.", "hot"], ["I have a fever. I need to stay in bed.", "ill"], ["Water, please! My mouth is so dry.", "thirsty"]];
const folNaer = (a, b) => ["happy surprised", "sad ill", "hungry thirsty", "tired ill", "hot thirsty", "scared surprised", "hot ill", "tired sad"].some(q => q.split(" ").includes(a.en) && q.split(" ").includes(b.en));
ferdighet({
  id: "e0-folelser", fag: "engelsk", trinn: 0, kap: "Hello!", navn: "Glad og lei seg", ikon: "😀", om: "Si hvordan du har det: {en:happy}, {en:sad}, {en:hungry} …".replace(/\{en:([^}]*)\}/g, "$1"),
  forklar: () => [
    { t: "Se på ansiktet. Her er noen som er glad! På engelsk heter det {en:happy}.", f: kort([["😀", "happy"]]) },
    { t: "{en:Sad} er lei seg. {en:Angry} er sint. Prøv å lage ansiktene selv!", f: kort([["😢", "sad"], ["😠", "angry"]]) },
    { t: "Når du snakker om deg selv, sier du {en:I'm} først. {en:I'm tired!} Det betyr: Jeg er trøtt!", f: F.chat([["👦🏽", "{en:I'm tired!}"]]) + kort([["🥱", "tired"]], { d: 1 }) },
    { t: "Magen rumler. {en:I'm hungry!} Det betyr: Jeg er sulten! {en:I'm cold!} betyr: Jeg fryser!", f: kort([[tenker("😐", "🍔"), "hungry"], ["🥶", "cold"]]) },
    { t: "Alle følelser er lov. Det er fint å kunne si dem på to språk!", f: F.emoji("💛", 3) }
  ],
  oppgave(n, r) {
    const l = n === 1 ? finn(FOL, "happy sad angry tired") : n === 2 ? finn(FOL, "happy sad angry tired scared cold hot hungry") : FOL, x = r.av(l), fe = andre(r, l, n === 1 ? 2 : 3, y => y === x || folNaer(x, y)), si = r.av(["I'm " + x.en + "!", "I'm " + x.en + ".", "Oh, I'm " + x.en + "."]), y = r.sjanse(.5) ? x : fe[0], barnet = r.av(UNGE);
    return [
      () => LY.finn(x, fe, { sp: "Hør. Hvilket ansikt passer?", si: n < 2 ? r.av([x.en, si]) : si }),
      () => LY.janei(x, y, { sp: "Hør hva barnet sier. Stemmer det med bildet?", si: w => `I'm ${w.en}!`, fig: rad([em(barnet), em(x.e[0] === "<" ? "💭" : x.e, 70)].slice(x.e[0] === "<" ? 2 : 1).concat(x.e[0] === "<" ? [x.e] : [])) }),
      () => LY.flere(r.trekk(l, 2), [], {}),
      () => { const q = r.trekk(l, 3); return LY.rekke(q, { sp: "Hør. Trykk på ansiktene i samme rekkefølge.", si: q.map(z => `I'm ${z.en}.`).join(" ") }); },
      () => { const g = andre(r, FOL, 3, z => z === x || folNaer(x, z)); return LY.finn(x, g, { sp: "Hør nøye etter **ikke**! {en:Not} betyr ikke. Hvordan har barnet det?", si: `I'm not ${g[0].en}. I'm ${x.en}.`, los: { t: `${en(`I'm not ${g[0].en}`)} betyr «jeg er ikke ${g[0].no}». Barnet er ${en(x.en)}, altså **${x.no}**.`, f: kort([kortOrd(x)]) } }); },
      () => { const [s, k] = r.av(FOLHIST), z = finn(FOL, k)[0]; return LY.finn(z, andre(r, FOL, 3, q => q === z || folNaer(z, q) || (k === "sad" && q.en === "angry") || (k === "angry" && q.en === "sad")), { sp: "Hør hva som skjer. Hvordan har barnet det?", si: s, hint: "Hør på stemmen og på ord du kjenner. Hva kan ha skjedd?", los: { t: `Barnet er ${en(z.en)}, altså **${z.no}**.`, f: kort([kortOrd(z)]) } }); },
      () => { const q = r.trekk(l, 2), f = andre(r, l, 2, z => q.includes(z)); return LY.flere(q, f, { sp: "To barn snakker. Trykk på de **to** ansiktene som passer.", si: `I'm ${q[0].en}. And I'm ${q[1].en}!` }); }
    ][r.av([[0, 0, 1], [0, 1, 6], [0, 6, 3], [3, 4, 6], [5, 5, 4]][n - 1])]();
  },
  rask: raskOrd(FOL)
});

// Ord som høres nesten like ut på norsk og engelsk, og noen som ikke gjør det
const LIKE = ordliste("ball;ball;⚽;Du kan sparke den.|hand;hånd;✋;Den har fem fingre.|arm;arm;💪;Den sitter på kroppen.|finger;finger;☝️;Du har ti av dem.|bus;buss;🚌;Mange kan kjøre med den.|banana;banan;🍌;Den er gul.|tiger;tiger;🐯;Den har striper.|robot;robot;🤖;En maskin.|fish;fisk;🐟;Den svømmer.|house;hus;🏠;Der bor vi.|mouse;mus;🐭;Et lite dyr med lang hale.|cat;katt;🐱;Den sier mjau.|book;bok;📖;Du kan lese i den.|~milk;melk;🥛;Du kan drikke den.|shoe;sko;👟;Du har den på foten.|elephant;elefant;🐘;Den har snabel.|ring;ring;💍;Du har den på fingeren.|sofa;sofa;🛋️;Du kan sitte i den.|pizza;pizza;🍕;Den er rund og god.|tomato;tomat;🍅;Den er rød.|nose;nese;👃;Du lukter med den.|foot;fot;🦶;Den har fem tær.|egg;egg;🥚;Det kommer fra en høne.|guitar;gitar;🎸;Du kan spille på den.|moon;måne;🌙;Den lyser om natta.|crocodile;krokodille;🐊;Den har mange skarpe tenner.|ship;skip;🚢;Det er en stor båt.|apple;eple;🍎;Det vokser på et tre.");
const ULIKE = ordliste("dog;hund;🐶;|bird;fugl;🐦;|flower;blomst;🌼;|car;bil;🚗;|duck;and;🦆;|rabbit;kanin;🐰;|spider;edderkopp;🕷️;|key;nøkkel;🔑;|chair;stol;🪑;|butterfly;sommerfugl;🦋;|~cheese;ost;🧀;|bike;sykkel;🚲;|girl;jente;👧;|train;tog;🚂;|pig;gris;🐷;|bee;bie;🐝;|umbrella;paraply;☂️;").filter(x => x.en !== "bee");
// Falske venner: [engelsk, betyr, bilde, likner på det norske, bilde av det norske]
const FALSKE = [["gift", "gave", "🎁", "gift", "👰"], ["barn", "låve", laave, "barn", "👶"], ["sky", "himmel", himmel, "sky", "☁️"], ["dress", "kjole", "👗", "dress", "🤵"], ["rope", "tau", "🪢", "rope", "🗣️"]];
ferdighet({
  id: "e0-likt", fag: "engelsk", trinn: 0, kap: "Hello!", navn: "Nesten likt!", ikon: "👯", om: "Mange engelske ord likner på norske. Du kan dem nesten fra før!",
  forklar: () => [
    { t: "Vet du hva? Du kan mange engelske ord allerede! Hør: {en:ball}. Det er en ball!", f: kort([["⚽", "ball"]]) },
    { t: "Hør på {en:hand}, {en:finger} og {en:arm}. De likner på de norske ordene.", f: kort([["✋", "hand"], ["☝️", "finger"], ["💪", "arm"]]) },
    { t: "Noen ord likner litt. Fisk heter {en:fish}. Hus heter {en:house}. Katt heter {en:cat}.", f: kort([["🐟", "fish"], ["🏠", "house"], ["🐱", "cat"]]) },
    { t: "Andre ord er helt ulike. Hund heter {en:dog}. Fugl heter {en:bird}. De må vi lære.", f: kort([["🐶", "dog"], ["🐦", "bird"]]) },
    { t: "Pass på lureordene! {en:Gift} betyr **gave** på engelsk. Og {en:barn} betyr **låve**, ikke barn!", f: kort([["🎁", "gift"], [laave, "barn"]]) }
  ],
  oppgave(n, r) {
    const l = n === 1 ? LIKE.slice(0, 12) : LIKE, x = r.av(l), alle = [...LIKE, ...ULIKE];
    return [
      () => LY.finn(x, andre(r, l, n === 1 ? 2 : 3, y => y === x), { sp: r.av(["Hør det engelske ordet. Det likner på norsk! Hva er det?", "Hør godt etter. Hva betyr det engelske ordet?"]) }),
      () => { const lik = r.sjanse(.5), y = r.av(lik ? l : ULIKE); return { type: "valg", sp: `På norsk sier vi **${y.no}**. Hør det engelske ordet. Er de nesten like?`, ...L(y.en), fig: em(y.e), valg: ["👯 Nesten like", "🙃 Helt ulike"], svar: lik ? "👯 Nesten like" : "🙃 Helt ulike", hint: "Si det norske ordet, og hør det engelske rett etterpå.", losning: { t: lik ? `**${stor1(y.no)}** og ${en(y.en)} er nesten like.` : `**${stor1(y.no)}** og ${en(y.en)} er helt ulike. Det ordet må vi lære.`, f: kort([kortOrd(y)]) } }; },
      () => { const u = r.trekk(ULIKE, 2), v = r.bland([x, ...u]); return { type: "valg", sp: "Hør de engelske ordene, ett for hvert bilde. Hvilket likner på det norske ordet?", ...L(v.map(y => stor1(y.en)).join(". ") + "."), valg: v.map(y => y.b), svar: x.b, hint: "Si det norske ordet til hvert bilde. Hør om det likner.", losning: { t: `${en(stor1(x.en))} likner på **${x.no}**. Men ${en(u[0].en)} likner ikke på ${u[0].no}, og ${en(u[1].en)} likner ikke på ${u[1].no}.`, f: kort([kortOrd(x)]) } }; },
      () => { const q = r.trekk(LIKE, 2); return LY.flere(q, andre(r, LIKE, 2, y => q.includes(y)), { sp: "Hør to engelske ord. Trykk på begge bildene." }); },
      () => { const q = r.trekk(LIKE, 3); return LY.rekke(q); },
      () => { const f = r.av(FALSKE), a = andre(r, alle, 1)[0]; return { type: "valg", sp: "Lureord! Hva betyr det på engelsk?", ...L(r.av([f[0], `a ${f[0]}`, `Look! A ${f[0]}!`].slice(0, f[0] === "sky" ? 1 : 3))), svar: bi(f[2]), feil: [bi(f[4]), a.b], hint: "Dette ordet høres norsk ut, men det betyr noe annet på engelsk.", losning: { t: `På engelsk betyr {en:${f[0]}} **${f[1]}**. Det er et lureord!`, f: kort([[f[2], f[0]]]) } }; },
      () => { const f = r.av(FALSKE), rett = r.sjanse(.5); return { type: "valg", sp: "Lureord! Hør det engelske ordet. Stemmer det med bildet?", ...L(f[0]), fig: String(rett ? f[2] : f[4])[0] === "<" ? (rett ? f[2] : f[4]) : em(rett ? f[2] : f[4], 70), valg: JA, svar: JA[rett ? 0 : 1], hint: "Husk: Lureordene betyr noe annet på engelsk enn på norsk.", losning: { t: `På engelsk betyr {en:${f[0]}} **${f[1]}**.`, f: kort([[f[2], f[0]]]) } }; },
      () => { const y = r.av(ULIKE), g = r.trekk(LIKE, 3), v = r.bland([y, ...g]); return { type: "valg", sp: "Hør de engelske ordene, ett for hvert bilde. Hvilket er **helt ulikt** det norske ordet?", ...L(v.map(z => stor1(z.en)).join(". ") + "."), valg: v.map(z => z.b), svar: y.b, hint: "Tre av ordene likner på norsk. Hvilket gjør ikke det?", losning: { t: `På norsk sier vi **${y.no}**, men på engelsk heter det ${en(y.en)}. Helt ulikt!`, f: kort([kortOrd(y)]) } }; }
    ][r.av([[0], [0, 1], [0, 1, 2], [2, 3, 4], [5, 6, 7, 7, 4]][n - 1])]();
  },
  rask: raskOrd(LIKE)
});

/* ============================================================
   FARGER OG TALL
   ============================================================ */
const F6 = FARGEORD.slice(0, 6), BLAND = [["red", "yellow", "orange"], ["blue", "yellow", "green"], ["red", "blue", "purple"], ["red", "white", "pink"], ["black", "white", "grey"]];
const HARFARGE = [["banana", "yellow", "en banan", "gul"], ["strawberry", "red", "et jordbær", "rødt"], ["frog", "green", "en frosk", "grønn"], ["elephant", "grey", "en elefant", "grå"], ["carrot", "orange", "en gulrot", "oransje"], ["snowman", "white", "en snømann", "hvit"], ["pig", "pink", "en gris", "rosa"], ["sun", "yellow", "sola", "gul"], ["bear", "brown", "en bjørn", "brun"], ["tomato", "red", "en tomat", "rød"], ["cucumber", "green", "en agurk", "grønn"], ["lemon", "yellow", "en sitron", "gul"], ["polar bear", "white", "en isbjørn", "hvit"]];
const FT0 = TINGORD.filter(t => t !== "boat" && t !== "book");
ferdighet({
  id: "e0-farger", fag: "engelsk", trinn: 0, kap: "Farger og tall", navn: "Farger", ikon: "🎨", om: "Lær fargene på engelsk.",
  forklar: () => [
    { t: "Rød heter {en:red}. Blå heter {en:blue}. Gul heter {en:yellow}.", f: kort([[fting("red"), "red"], [fting("blue"), "blue"], [fting("yellow"), "yellow"]]) },
    { t: "Grønn heter {en:green}. Oransje heter {en:orange}. Rosa heter {en:pink}.", f: kort([[fting("green"), "green"], [fting("orange"), "orange"], [fting("pink"), "pink"]]) },
    { t: "Fargen kommer **først**, akkurat som på norsk. {en:A red ball} er en rød ball.", f: kort([[fting("red"), "red"], "+", ["⚽", "ball"], "→", [fting("red", "ball"), "red ball"]], { s: 21 }) },
    { t: "Blander du maling, får du nye farger. {en:Red and yellow make orange!}", f: kort([[fting("red"), "red"], "+", [fting("yellow"), "yellow"], "→", [fting("orange"), "orange"]], { s: 21 }) },
    { t: "Se deg rundt i rommet. Finner du noe som er {en:blue}?", f: rad([fting("blue", "sock"), fting("blue", "cup"), fting("blue", "car")]) }
  ],
  oppgave(n, r) {
    const l = n === 1 ? F6 : n === 2 ? FARGEORD.slice(0, 9) : FARGEORD, x = r.av(l), t = r.av(FT0), fe = andre(r, l, n === 1 ? 2 : 3, y => y === x || (n < 4 && fnaer(x.en, y.en))), f = (c, q = t) => ({ f: fting(c, q) }), si = `${an(x.en)} ${t}`, hint = `Du leter etter ${x.h}.`;
    const los = { t: `${en(stor1(x.en))} betyr **${x.no}**.`, f: kort([[fting(x.en, t), [[x.en, "bla"]]]]) };
    return [
      () => ({ type: "valg", sp: "Hør på fargen. Hvilket bilde har den fargen?", ...L(x.en), svar: f(x.en), feil: fe.map(y => f(y.en, n > 1 ? r.av(FT0) : t)), hint, losning: los }),
      () => { const y = r.sjanse(.5) ? x : fe[0]; return { type: "valg", sp: "Hør. Stemmer det med bildet?", ...L(r.av([`It's ${y.en}.`, `It's ${an(y.en)} ${t}.`])), fig: fting(x.en, t, 130), valg: JA, svar: JA[y === x ? 0 : 1], hint: `Du hører et ord som betyr ${y.h}.`, losning: y === x ? los : { t: `Nei. Du hørte ${en(y.en)}, og det betyr **${y.no}**. Bildet er ${en(x.en)}.`, f: kort([[fting(y.en), y.en], [fting(x.en, t), x.en]]) } }; },
      () => { const q = r.trekk(FT0, 5); return { type: "flervalg", sp: "Hør på fargen. Trykk på **alt** som har den fargen.", ...L(x.en), riktige: q.slice(0, r.hel(2, 3)).map(z => f(x.en, z)), feil: q.slice(3).map((z, i) => f(fe[i].en, z)), hint, losning: los }; },
      () => { const t2 = r.av(FT0.filter(q => q !== t)), c2 = fe[0].en; return { type: "valg", sp: "Hør på fargen **og** tingen. Hvilket bilde passer?", ...L(si), svar: f(x.en), feil: [f(c2), f(x.en, t2), f(c2, t2)], hint: "Hør to ganger. Først etter fargen, så etter tingen.", losning: { t: `${en(stor1(si))} er ${noTing(x.en, t)}.`, f: kort([[fting(x.en, t), x.en + " " + t]], { s: 22 }) } }; },
      () => { const q = [x, ...fe.slice(0, 2)]; return LY.rekke(q, { sp: "Hør på fargene. Trykk på dem i samme rekkefølge." }); },
      () => { const [a, b, c] = r.av(BLAND), o = r.sjanse(.5) ? [a, b] : [b, a]; return { type: "valg", sp: "Vi blander maling! Hør hvilke farger. Hva blir det?", ...L(r.av([`${stor1(o[0])} and ${o[1]}. What do you get?`, `I mix ${o[0]} and ${o[1]}.`])), svar: f(c, "paint"), feil: andre(r, FARGEORD, 3, z => [a, b, c].includes(z.en) || fnaer(z.en, c)).map(z => f(z.en, "paint")), hint: "Hvilke to farger hører du? Tenk på hva som skjer når du maler.", losning: { t: `${en(stor1(o[0]))} og ${en(o[1])} blir ${en(c)}, altså **${nyFarge(c)}**.`, f: kort([[fting(o[0]), o[0]], "+", [fting(o[1]), o[1]], "→", [fting(c), c]], { s: 20 }) } }; },
      () => { const [w, c, no, nf] = r.av(HARFARGE); return { type: "valg", sp: "Hør spørsmålet. Trykk på fargen som er svaret.", ...L(`What colour is ${w === "sun" ? "the" : an(w).split(" ")[0]} ${w}?`), svar: f(c, "paint"), feil: andre(r, FARGEORD, 3, z => z.en === c || fnaer(z.en, c) || (w === "bear" && /black|white/.test(z.en)) || (/banana|tomato|strawberry/.test(w) && z.en === "green")).map(z => f(z.en, "paint")), hint: `${en("What colour")} betyr «hvilken farge». Ordet til slutt betyr ${no}.`, losning: { t: `${en(stor1(w))} betyr ${no}. ${stor1(no)} er ${nf}: ${en(c)}.`, f: kort([[fting(c), c]]) } }; },
      () => { const g = andre(r, FARGEORD, 3, y => y === x || fnaer(x.en, y.en)); return { type: "valg", sp: "Hør nøye etter {en:not}. Det betyr **ikke**. Hvilket bilde passer?", ...L(`It's not ${g[0].en}. It's not ${g[1].en}. It's ${x.en}!`), svar: f(x.en), feil: g.map(y => f(y.en)), hint: "Hva sier stemmen helt til slutt?", losning: { t: `Ikke ${g[0].no}, ikke ${g[1].no}, men **${x.no}**: ${en(x.en)}!`, f: kort([[fting(x.en, t), x.en]]) } }; },
      () => { const b = fe[0], m = [x, b, x, b]; return { type: "valg", sp: "Hør mønsteret. Hvilken farge kommer **etterpå**?", ...L([...m, x].slice(0, 5).map(q => stor1(q.en)).join(". ") + ". What's next?"), svar: f(b.en, "ball"), feil: [f(x.en, "ball"), f(fe[1].en, "ball")], hint: "To farger kommer annenhver gang. Si dem høyt i takt!", losning: { t: `${en(stor1(x.en))}, ${en(b.en)}, ${en(x.en)}, ${en(b.en)}, ${en(x.en)} … Så kommer ${en(b.en)}, altså **${b.no}**.`, f: rad([...m, x, b].map(q => fting(q.en, "ball", 60))) } }; }
    ][r.av([[0, 0, 1], [0, 1, 2, 2], [3, 3, 2, 1], [3, 4, 5, 6], [5, 6, 7, 8, 8]][n - 1])]();
  },
  rask: r => { const x = r.av(FARGEORD), t = r.av(FT0); return { q: en(x.en), lyd: en(x.en), svar: { f: fting(x.en, t) }, feil: andre(r, FARGEORD, 3, y => y === x || fnaer(x.en, y.en)).map(y => ({ f: fting(y.en, t) })), sprak: "en" }; }
});

ferdighet({
  id: "e0-tall", fag: "engelsk", trinn: 0, kap: "Farger og tall", navn: "Tell til ti", ikon: "123", om: "One, two, three … Tell på engelsk!",
  forklar: () => [
    { t: "Vi teller på engelsk: {en:one}, {en:two}, {en:three}!", f: kort([["1", "one"], ["2", "two"], ["3", "three"]]) },
    { t: "Så kommer {en:four} og {en:five}. Tell fingrene dine!", f: kort([["🖐️", "five"]]) + tellRad(1, 5) },
    { t: "Videre: {en:six}, {en:seven}, {en:eight}, {en:nine}, {en:ten}!", f: kort([["6", "six"], ["7", "seven"], ["8", "eight"], ["9", "nine"], ["10", "ten"]], { s: 21 }) },
    { t: "Er det flere enn én, legger vi en liten **s** på slutten: {en:one cat}, {en:three cats}.", f: rad([mengde("🐱", 1), mengde("🐱", 3)]) },
    { t: "{en:How many?} betyr «hvor mange?». Da teller du, og sier tallet.", f: mengde("🍎", 4, 40) }
  ],
  oppgave(n, r) {
    const maks = n === 1 ? 5 : 10, k = r.hel(1, maks), [e, w, ws, no] = r.av(TELL), nr = q => `${TE[q]} ${q === 1 ? w : ws}`, ulik = q => andre(r, Array.from({ length: maks }, (_, i) => i + 1), q, z => z === k), hint = "Tell på engelsk på fingrene: {en:one, two, three} …", los = q => ({ t: `${en(stor1(TE[q]))} er **${q}**.`, f: tellRad(1, q) });
    return [
      () => ({ type: "valg", sp: "Hør på tallet. Hvor mange er det?", ...L(r.av([TE[k], nr(k)])), svar: { f: mengde(e, k) }, feil: ulik(n === 1 ? 2 : 3).map(q => ({ f: mengde(e, q) })), hint, losning: los(k) }),
      () => ({ type: "tall", sp: "Hør. Trykk på tallet du hører.", ...L(r.av([TE[k], `Number ${TE[k]}!`, TE[k] + ", please!"])), svar: k, hint, losning: los(k) }),
      () => { const y = r.sjanse(.5) ? k : ulik(1)[0]; return { type: "valg", sp: "Tell og hør. Stemmer det?", ...L(r.av([`${stor1(nr(y))}.`, `I can see ${nr(y)}.`])), fig: mengde(e, k, 34), valg: JA, svar: JA[y === k ? 0 : 1], hint: "Tell bildene først. Hør så på tallet.", losning: { t: `Bildet viser ${k}: ${en(nr(k))}.` + (y === k ? "" : ` Du hørte ${en(TE[y])}, og det er ${y}.`), f: tellRad(1, k) } }; },
      () => { const a = r.hel(1, n < 4 ? 5 : 6), m = n < 4 ? 3 : 4, s = Array.from({ length: m }, (_, i) => a + i); return { type: "tall", sp: "Hør. Hvilket tall kommer **etterpå**?", ...L(s.map(q => TE[q]).join(", ") + " …"), svar: a + m, hint: "Tell sammen med stemmen, og fortsett!", losning: { t: `${s.map(q => en(TE[q])).join(", ")}, ${en(TE[a + m])}! Det er **${a + m}**.`, f: tellRad(a, a + m) } }; },
      () => { const a = r.hel(4, 10), s = [a, a - 1, a - 2]; return { type: "tall", sp: "Vi teller **bakover**, som når en rakett skal ta av! Hvilket tall kommer etterpå?", ...L(s.map(q => TE[q]).join(", ") + " …"), svar: a - 3, hint: "Tell nedover på fingrene. Ta bort én finger om gangen.", losning: { t: `${s.map(q => en(TE[q])).join(", ")}, ${en(TE[a - 3])}! Det er **${a - 3}**.`, f: F.brikker([...s, a - 3], { s: 26 }) } }; },
      () => { const a = r.hel(1, 7), hull = r.hel(1, 2), s = [0, 1, 2, 3].map(i => a + i); return { type: "tall", sp: "Stemmen hoppet over ett tall! Hvilket?", ...L(s.filter((_, i) => i !== hull).map(q => stor1(TE[q])).join(". ") + "."), svar: a + hull, hint: "Tell sakte selv, og hør hva som mangler.", losning: { t: `${s.map(q => en(TE[q])).join(", ")}. Stemmen glemte ${en(TE[a + hull])}, altså **${a + hull}**.`, f: tellRad(a, a + 3) } }; },
      () => { const [T1, T2] = r.trekk(TELL, 2), a = r.hel(1, 4), b = r.hel(1, 4), F2 = (p, q) => ({ f: rad([mengde(T1[0], p, 22), mengde(T2[0], q, 22)]) }), ny = z => z > 2 ? z - 1 : z + 1, o = (q, t) => `${TE[q]} ${q === 1 ? t[1] : t[2]}`; return { type: "valg", sp: "Hør på begge tallene. Hvilket bilde passer?", ...L(`I can see ${o(a, T1)} and ${o(b, T2)}.`), svar: F2(a, b), feil: [F2(ny(a), b), F2(a, ny(b)), F2(ny(a), ny(b))], hint: "Tell det første bildet, og så det andre.", losning: { t: `${en(stor1(o(a, T1)))} er ${a}, og ${en(o(b, T2))} er ${b}.`, f: F2(a, b).f } }; },
      () => { const a = r.hel(2, 8), pluss = r.sjanse(.5), b = r.hel(1, Math.min(2, pluss ? 10 - a : a - 1)), s = pluss ? a + b : a - b; return { type: "tall", sp: "Hør regnefortellingen. Hvor mange er det **til slutt**?", ...L(pluss ? `I have ${TE[a]} ${ws}. I get ${TE[b]} more. How many ${ws}?` : `I have ${TE[a]} ${ws}. I lose ${TE[b]}. How many ${ws} now?`), fig: em(e), svar: s, hint: pluss ? `${en(stor1(TE[b]) + " more")} betyr «${b === 1 ? "én" : "to"} til». Tell videre på fingrene.` : "{en:I lose} betyr «jeg mister». Ta bort fingre.", losning: { t: `${en(stor1(TE[a]))} er ${a}. ${pluss ? "Så kommer" : "Så forsvinner"} ${en(TE[b])}, altså ${b}. Da er det **${s}**: ${en(TE[s])}!`, f: mengde(e, s, 34) } }; },
      () => { const a = r.hel(3, 8), b = r.av([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(q => q !== a)), hvem = r.sjanse(.5), [N, h] = r.av([["Tom", "He's"], ["Mia", "She's"], ["Sam", "He's"], ["Lily", "She's"]]); return { type: "tall", sp: hvem ? `Hvor gammel er **${N}**?` : "Hvor gammelt er **barnet som snakker**?", ...L(`I'm ${TE[a]} years old. This is ${N}. ${h} ${TE[b]}.`), svar: hvem ? b : a, hint: "{en:I'm} betyr «jeg er». Navnet kommer etterpå.", hvis: { [hvem ? a : b]: hvem ? `Det er barnet som snakker, som er ${a}.` : `Det er ${N} som er ${b}.` }, losning: { t: `Barnet som snakker, er ${en(TE[a])} (${a}). ${N} er ${en(TE[b])} (${b}).`, f: F.brikker([hvem ? b : a], { s: 34 }) } }; }
    ][r.av([[0, 0, 1, 1, 2], [0, 1, 2, 1], [1, 3, 3, 2, 6], [3, 4, 5, 6], [7, 7, 8, 4, 5]][n - 1])]();
  },
  rask: r => { const k = r.hel(1, 10); return { q: en(TE[k]), lyd: en(TE[k]), svar: String(k), feil: r.trekk([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(q => q !== k), 3).map(String), sprak: "en" }; }
});

ferdighet({
  id: "e0-stor", fag: "engelsk", trinn: 0, kap: "Farger og tall", navn: "Stor og liten", ikon: "🐘", om: "Big og small, up og down. Ord som er motsatt av hverandre.",
  forklar: () => [
    { t: "Elefanten er **stor**: {en:big}! Musa er **liten**: {en:small}.", f: rad([em("🐘", 78), em("🐭", 28)]) },
    { t: "{en:Long} er lang. {en:Short} er kort.", f: rad([strek(92, HEX.green), strek(32, HEX.green)]) },
    { t: "{en:Up} er opp. {en:Down} er ned. Strekk armene opp, og ta dem ned igjen!", f: rad([oppNed("🎈", 1), oppNed("🎈", 0)]) },
    { t: "Ild er {en:hot}: varm! Is er {en:cold}: kald!", f: kort([["🔥", "hot"], ["🧊", "cold"]]) },
    { t: "Døra kan være {en:open}, åpen, eller {en:closed}, lukket.", f: rad([dorTegn(1), dorTegn(0)]) }
  ],
  oppgave(n, r) {
    const l = n === 1 ? ["big", "small", "up", "down"] : n === 2 ? ["big", "small", "up", "down", "long", "short", "hot", "cold"] : Object.keys(MOT), k = r.av(l), [no, mot, lag] = MOT[k], [A1, B1, w] = lag(r), hint = "Tenk på motsetninger: stor og liten, opp og ned, varm og kald.", los = { t: `${en(stor1(k))} betyr **${no}**. Det motsatte er ${en(mot)}.`, f: rad([A1, B1]) };
    return [
      () => { const c = n > 1 ? MOT[r.av(MOTB(k))][2](r)[0] : null, fe = [{ f: B1 }]; if (c && c !== A1 && c !== B1) fe.push({ f: c }); return { type: "valg", sp: "Hør på ordet. Hvilket bilde passer?", ...L(w && r.sjanse(.4) ? `${an(k)} ${w}` : k), svar: { f: A1 }, feil: fe, hint, losning: los }; },
      () => { const y = r.sjanse(.5) ? k : mot, par = /big|small|long|short/.test(k), ring = f => f.replace("</svg>", `<rect x="3" y="3" width="${f.includes('0 0 110') ? 104 : 86}" height="${f.includes('0 0 110') ? 88 : 78}" rx="12" fill="none" stroke="#ff1f3d" stroke-width="5"/></svg>`); return { type: "valg", sp: par ? "Se på bildet med **rød ramme**. Hør. Stemmer det?" : "Hør. Stemmer det med bildet?", ...L(w ? `The ${w} is ${y}.` : stor1(y) + "!"), fig: par ? rad(r.bland([ring(A1), B1])) : rad([A1]), valg: JA, svar: JA[y === k ? 0 : 1], hint, losning: { ...los, t: (y === k ? "Ja! " : "Nei. ") + los.t } }; },
      () => { const c = r.av(FARGEORD.slice(0, 9)), d = andre(r, FARGEORD, 1, z => z === c || fnaer(z.en, c.en))[0], t = r.av(["ball", "car", "hat", "star", "fish", "cup", "house", "cat"]), S = (f, stor) => ({ f: F.svg(100, 94, `<g transform="translate(${stor ? 0 : 30} ${stor ? 0 : 32}) scale(${stor ? 1 : .4})">${FORM[t](HEX[f])}</g>`, { maks: 110 }) }), stor = r.sjanse(.5); return { type: "valg", sp: "Hør på størrelsen **og** fargen. Hvilket bilde passer?", ...L(`a ${stor ? "big" : "small"} ${c.en} ${t}`), svar: S(c.en, stor), feil: [S(c.en, !stor), S(d.en, stor), S(d.en, !stor)], hint: "Hør to ganger. Først: stor eller liten? Så: hvilken farge?", losning: { t: `${en(stor ? "Big" : "Small")} er ${stor ? "stor" : "liten"}, og ${en(c.en)} er ${c.no}.`, f: rad([S(c.en, stor).f]) } }; },
      () => { const [y] = r.trekk(["big", "long", "up", "open", "hot", "fast"], 1), snu = r.sjanse(.5) ? y : MOT[y][1], [p, q] = MOT[snu][2](r); return { type: "valg", sp: "Hør på ordet. Trykk på bildet som er **motsatt**!", ...L(snu), svar: { f: q }, feil: [{ f: p }, { f: MOT[r.av(MOTB(MOT[snu][1]))][2](r)[0] }], hint: "Finn først bildet som passer. Ta så det andre!", losning: { t: `${en(stor1(snu))} er ${MOT[snu][0]}. Det motsatte er ${en(MOT[snu][1])}, altså **${MOT[MOT[snu][1]][0]}**.`, f: rad([p, "↔", q]) } }; },
      () => { const [e, wd] = r.av(DYRST), s = r.sjanse(.5) ? [["small", 24], ["big", 48], ["very big", 78]] : [["very big", 78], ["big", 48], ["small", 24]]; return { type: "rekke", liggende: true, sp: "Hør. Trykk på bildene i samme rekkefølge.", ...L(s.map(q => stor1(q[0])).join(". ") + "."), svar: s.map(q => ({ f: em(e, q[1]) })), hint: "{en:Very big} betyr veldig stor.", losning: { t: `Først ${en(s[0][0])}, så ${en(s[1][0])}, til slutt ${en(s[2][0])}. {en:Very big} betyr veldig stor.`, f: rad(s.map(q => em(e, q[1]))) } }; },
      () => { const [e, wd] = r.av(DYRST), stor = r.sjanse(.5); return { type: "valg", sp: "{en:Not} betyr **ikke**. Hør godt etter! Hvilket bilde passer?", ...L(`The ${wd} is not ${stor ? "small" : "big"}. It's ${stor ? "very big" : "very small"}!`), svar: { f: em(e, stor ? 78 : 22) }, feil: [{ f: em(e, stor ? 22 : 78) }, { f: em(r.av(DYRST.filter(q => q[0] !== e))[0], stor ? 78 : 22) }], hint: "Hvilket dyr eller hvilken ting hører du? Er den stor eller liten?", losning: { t: `${en(stor ? "Not small" : "Not big")} betyr «ikke ${stor ? "liten" : "stor"}». Da er den ${stor ? "stor" : "liten"}!`, f: rad([em(e, stor ? 78 : 22)]) } }; },
      () => { const [[e, w1], [f, w2]] = r.trekk(DYRST, 2), a = r.sjanse(.5), S = (p, q) => ({ f: rad([em(e, p ? 72 : 26), em(f, q ? 72 : 26)]) }); return { type: "valg", sp: "Hør på begge. Hvilket bilde passer?", ...L(`${stor1(an(a ? "big" : "small"))} ${w1} and a ${a ? "small" : "big"} ${w2}.`), svar: S(a, !a), feil: [S(!a, a), S(a, a), S(!a, !a)], hint: "Ta én om gangen. Er den første stor eller liten?", losning: { t: `Den første er ${en(a ? "big" : "small")} (${a ? "stor" : "liten"}), den andre er ${en(a ? "small" : "big")} (${a ? "liten" : "stor"}).`, f: S(a, !a).f } }; }
    ][r.av([[0, 1], [0, 1, 1, 2], [0, 1, 2, 2, 3], [2, 3, 4, 6], [3, 5, 5, 6, 6]][n - 1])]();
  }
});

/* ============================================================
   DYR OG MENNESKER
   ============================================================ */
const DYR0 = ordliste("dog;hund;🐶;Dyret sier voff.|cat;katt;🐱;Dyret sier mjau.|fish;fisk;🐟;Dyret svømmer i vannet.|bird;fugl;🐦;Dyret har vinger.|mouse;mus;🐭;Dyret er lite og grått.|cow;ku;🐮;Dyret sier mø.|pig;gris;🐷;Dyret sier nøff.|horse;hest;🐴;Dyret kan du ri på.|sheep;sau;🐑;Dyret har ull.|duck;and;🦆;Dyret sier kvakk.|rabbit;kanin;🐰;Dyret har lange ører.|frog;frosk;🐸;Dyret er grønt og hopper.|bear;bjørn;🐻;Dyret er stort og brunt.|lion;løve;🦁;Dyret har stor manke.|tiger;tiger;🐯;Dyret har striper.|elephant;elefant;🐘;Dyret har en lang snabel.|monkey;ape;🐵;Dyret klatrer i trær.|snake;slange;🐍;Dyret har ingen bein.|penguin;pingvin;🐧;Dyret er svart og hvitt og bor i snøen.|giraffe;sjiraff;🦒;Dyret har en veldig lang hals.|spider;edderkopp;🕷️;Dyret har åtte bein.|butterfly;sommerfugl;🦋;Dyret har fine vinger.");
const dnaer = (a, b) => ["bird duck", "bird penguin", "duck penguin", "lion tiger", "butterfly bird"].some(q => q.split(" ").includes(a.en) && q.split(" ").includes(b.en));
// Gåter med enkle ord. Tredje felt: dyr som også kunne passet, og derfor aldri er med
const GAATE0 = [["I'm big and grey.", "elephant", ""], ["I'm small and grey. I say squeak!", "mouse", ""], ["I'm green. I can jump!", "frog", ""], ["I'm black and white. I can swim.", "penguin", "cow"], ["I'm brown and very big. I like fish.", "bear", "horse cat"], ["I have a very long neck.", "giraffe", ""], ["I have eight legs.", "spider", ""], ["I have no legs. I'm very long.", "snake", "fish"], ["I say moo! I give you milk.", "cow", ""], ["I'm pink. I say oink!", "pig", ""], ["I'm orange and black. I'm a big cat!", "tiger", "cat lion"], ["I like bananas! I can climb trees.", "monkey", "elephant bear"], ["I'm big and yellow. I say roar!", "lion", "tiger bear"], ["I live in the water. I have no legs.", "fish", "snake"], ["I can run fast. You can sit on my back.", "horse", "elephant"], ["I say woof, woof! I'm your friend.", "dog", ""], ["I have long ears. I like carrots.", "rabbit", "horse"], ["I say quack! I can swim.", "duck", ""], ["I can fly. I have two big wings and many colours.", "butterfly", "bird duck"], ["I say meow. I like milk.", "cat", ""], ["I'm white. I say baa!", "sheep", ""]];
ferdighet({
  id: "e0-dyr", fag: "engelsk", trinn: 0, kap: "Dyr og mennesker", navn: "Dyr", ikon: "🐶", om: "Hva heter dyrene på engelsk?",
  forklar: () => [
    { t: "Hunden heter {en:dog}. Katten heter {en:cat}.", f: kort([["🐶", "dog"], ["🐱", "cat"]]) },
    { t: "På gården bor {en:the cow}, {en:the pig} og {en:the horse}.", f: kort([["🐮", "cow"], ["🐷", "pig"], ["🐴", "horse"]]) },
    { t: "Når du ser et dyr, kan du si {en:I can see a dog!} Det betyr: Jeg ser en hund!", f: sc("ute", [["👧🏽", 34, 60, 44], ["🐶", 104, 66, 40]], { anim: true, maks: 240 }) },
    { t: "Noen dyr heter nesten det samme: {en:elephant}, {en:tiger} og {en:giraffe}. Andre er helt ulike: {en:rabbit} er en kanin.", f: kort([["🐘", "elephant"], ["🐰", "rabbit"]]) },
    { t: "Triks: Si ordet høyt, og lat som du er dyret!", f: F.emoji("🐸", 3) }
  ],
  oppgave(n, r) {
    const l = n === 1 ? DYR0.slice(0, 10) : n === 2 ? DYR0.slice(0, 16) : DYR0, x = r.av(l), fe = andre(r, l, n === 1 ? 2 : 3, y => y === x || dnaer(x, y)), fra = r.av(["I can see ", "Look! It's ", "I like ", "This is "]);
    return [
      () => LY.finn(x, fe, { sp: "Hør på ordet. Hvilket dyr er det?", si: n === 1 ? x.en : r.av([x.en, `It's ${x.a}.`]) }),
      () => LY.janei(x, r.sjanse(.5) ? x : fe[0], { si: w => r.av([`It's ${w.a}.`, `This is ${w.a}.`]) }),
      () => { const q = [x, fe[0]]; return LY.flere(q, fe.slice(1, 3), { sp: "Hør. Trykk på **begge** dyrene.", si: `I can see ${x.a} and ${fe[0].a}.` }); },
      () => LY.mangler(fe.slice(0, 3), x, { si: `I can see ${andOg(fe.slice(0, 3).map(y => y.a))}.`, sp: "Hør. Hvilket dyr blir **ikke** sagt?" }),
      () => LY.rekke([x, ...fe.slice(0, n > 4 ? 3 : 2)], { sp: "Dyrene går på rad. Hør, og trykk på dem i riktig rekkefølge." }),
      () => { const c = r.av(FARGEORD), d = andre(r, FARGEORD, 1, y => y === c || fnaer(c.en, y.en))[0], [t, t2] = r.trekk(["cat", "fish"], 2), f = (a, b) => ({ f: fting(a, b) }); return { type: "valg", sp: "Et dyr i en morsom farge! Hør. Hvilket er det?", ...L(`Look! ${stor1(an(c.en))} ${t}!`), svar: f(c.en, t), feil: [f(d.en, t), f(c.en, t2), f(d.en, t2)], hint: "Hør først etter fargen, så etter dyret.", losning: { t: `${en(stor1(`${an(c.en)} ${t}`))} er ${noTing(c.en, t)}.`, f: kort([[fting(c.en, t), `${c.en} ${t}`]], { s: 21 }) } }; },
      () => { const [s, w, ikke] = r.av(GAATE0), y = finn(DYR0, w)[0]; return LY.finn(y, andre(r, DYR0, 3, z => z === y || dnaer(y, z) || ikke.split(" ").includes(z.en)), { sp: "Dyret snakker! Hør. Hvem er det?", si: s + " Who am I?", hint: "Hvilke ord kjenner du? Er det en farge, en lyd eller noe dyret liker?", los: { t: `Det er ${en(y.a)}, altså **${y.no}**!`, f: kort([kortOrd(y)]) } }); },
      () => { const ja = fe[0]; return LY.finn(ja, [x, ...fe.slice(1, 3)], { sp: "{en:No} er nei, og {en:yes} er ja. Hvilket dyr er det?", si: `Is it ${x.a}? No! Is it ${ja.a}? Yes!`, los: { t: `Det er ikke ${en(x.a)} (${x.no}). Det er ${en(ja.a)}: **${ja.no}**.`, f: kort([kortOrd(ja)]) } }); }
    ][r.av([[0, 0, 1], [0, 1, 2], [2, 3, 1, 4], [3, 4, 5, 7], [6, 6, 6, 7, 5]][n - 1])]();
  },
  rask: raskOrd(DYR0)
});

// Dyrelydene på engelsk (og på norsk)
const LYD0 = [["🐮", "cow", "moo", "ku", "mø"], ["🐶", "dog", "woof", "hund", "voff"], ["🐱", "cat", "meow", "katt", "mjau"], ["🦆", "duck", "quack", "and", "kvakk"], ["🐑", "sheep", "baa", "sau", "bæ"], ["🐷", "pig", "oink", "gris", "nøff"], ["🐴", "horse", "neigh", "hest", "vrinsk"], ["🐓", "cockerel", "cock-a-doodle-doo", "hane", "kykeliky"], ["🐸", "frog", "ribbit", "frosk", "kvekk"], ["🦁", "lion", "roar", "løve", "brøl"], ["🐭", "mouse", "squeak", "mus", "pip"], ["🐝", "bee", "buzz", "bie", "summ"], ["🐦", "bird", "tweet", "fugl", "kvitt"], ["🐍", "snake", "hiss", "slange", "hvess"]].map(([e, w, l, no, nl]) => ({ e, en: w, l, no, nl, b: bi(e), d: { ku: "kua", and: "anda", mus: "musa", bie: "bia", sau: "sauen", hane: "hanen", løve: "løven", slange: "slangen" }[no] || (/tt$|nd$|is$|st$|sk$|gl$/.test(no) ? no + "en" : no) }));
const lydKort = x => [x.e, x.l], dobbel = l => `${stor1(l)}, ${l}!`;
ferdighet({
  id: "e0-dyrelyder", fag: "engelsk", trinn: 0, kap: "Dyr og mennesker", navn: "Hva sier dyrene?", ikon: "🐮", om: "Dyrene snakker engelsk også! Moo, woof og quack.",
  forklar: () => [
    { t: "Hva sier kua? På norsk sier vi **mø**. På engelsk sier vi {en:Moo!}", f: kort([["🐮", "moo!"]]) },
    { t: "Hunden sier {en:woof}. Katten sier {en:meow}. Anda sier {en:quack}.", f: kort([["🐶", "woof!"], ["🐱", "meow!"], ["🦆", "quack!"]], { s: 21 }) },
    { t: "Hanen er morsomst! På norsk sier han kykeliky. På engelsk sier han {en:cock-a-doodle-doo!}", f: kort([["🐓", "cock-a-doodle-doo!"]], { s: 19 }) },
    { t: "Det finnes en gammel engelsk barnesang om dette. Den begynner sånn: {en:Old MacDonald had a farm, E-I-E-I-O!} Der bor det mange dyr.", f: sc("ute", [["👨🏼‍🌾", 28, 56, 38], ["🐮", 70, 68, 34], ["🐷", 108, 66, 32]], { anim: true, maks: 260 }) },
    { t: "Dyrene lager de samme lydene i hele verden. Det er bare vi mennesker som skriver og sier lydene litt ulikt!", f: F.emoji("🌍", 1, { s: 64 }) }
  ],
  oppgave(n, r) {
    const l = n === 1 ? LYD0.slice(0, 7) : n === 2 ? LYD0.slice(0, 10) : LYD0, x = r.av(l), fe = andre(r, l, n === 1 ? 2 : 3, y => y === x), los = { t: `${en(stor1(x.l) + "!")} sier ${en("the " + x.en)}, altså **${x.d}**. På norsk sier vi ${x.nl}.`, f: kort([lydKort(x)]) }, hint = `Dyret heter ${en(x.en)} på engelsk.`;
    return [
      () => LY.finn(x, fe, { sp: r.av(["Hør! Hvem sier det?", "Hvem snakker her? Hør!"]), si: r.av([stor1(x.l) + "!", dobbel(x.l)]), hint, los }),
      () => { const y = r.sjanse(.5) ? x : fe[0]; return LY.janei(x, y, { sp: "Hør. Sier dette dyret det?", si: w => dobbel(w.l), hint: "Tenk på hva dyret sier på norsk. Likner det?", los: y === x ? { ...los, t: "Ja! " + los.t } : { t: `Nei. ${en(stor1(y.l) + "!")} sier ${en(y.en)} (${y.no}). Dette dyret sier ${en(x.l)}.`, f: kort([lydKort(x)]) } }); },
      () => LY.finn(x, fe, { sp: "Hør på setningen. Hvilket dyr mangler på slutten?", si: `${stor1(x.l)}, ${x.l}, says the …`, hint, los }),
      () => LY.rekke([x, ...fe.slice(0, 2)], { sp: "Hør dyrene våkne! Trykk på dem i samme rekkefølge.", si: [x, ...fe.slice(0, 2)].map(y => stor1(y.l) + "!").join(" "), los: { t: [x, ...fe.slice(0, 2)].map(y => `${en(stor1(y.l) + "!")} sier ${y.d}.`).join(" "), f: kort([x, ...fe.slice(0, 2)].map(lydKort), { s: 18 }) } }),
      () => { const g = LYD0.filter(y => !/lion|snake|frog|mouse|bee|bird/.test(y.en)), y = r.av(g); return LY.finn(y, andre(r, LYD0, 3, z => z === y), { sp: "Hør på sangen om bonden. Hvilket dyr synger vi om?", si: `Old MacDonald had a farm. With ${an(y.l)}, ${y.l} here, and ${an(y.l)}, ${y.l} there!`, hint: `Dyret heter ${en(y.en)} på engelsk.`, los: { t: `${en(stor1(y.l) + "!")} sier ${en("the " + y.en)}, altså **${y.d}**. På norsk sier vi ${y.nl}.`, f: kort([lydKort(y)]) } }); },
      () => { const q = [x, fe[0]]; return LY.flere(q, fe.slice(1, 3), { sp: "To dyr roper! Trykk på **begge**.", si: `${dobbel(x.l)} ${dobbel(fe[0].l)}`, los: { t: q.map(y => `${en(stor1(y.l) + "!")} sier ${y.d}.`).join(" "), f: kort(q.map(lydKort), { s: 20 }) } }); },
      () => { const y = r.sjanse(.5) ? x : fe[0]; return LY.janei(x, y, { sp: `Norsk mot engelsk! ${stor1(x.no)}: På norsk sier vi **${x.nl}**. Er dette det samme på engelsk?`, si: w => stor1(w.l) + "!", hint: `Hvem pleier å si det du hører?`, los: y === x ? { ...los, t: "Ja! " + los.t } : { t: `Nei. Det du hørte, var ${en(y.en)} (${y.no}). ${stor1(x.d)} sier ${en(x.l)} på engelsk.`, f: kort([lydKort(x)]) } }); },
      () => LY.finn(x, fe, { sp: "Hør nøye etter {en:not}. Det betyr **ikke**. Hvem snakker?", si: `I'm not ${an(fe[0].en)}. I say ${x.l}!`, hint, los }),
      () => LY.mangler(fe.slice(0, 3), x, { sp: "Hvilket dyr sov og sa ingenting?", si: fe.slice(0, 3).map(y => stor1(y.l) + "!").join(" "), los: { t: `Du hørte ${og(fe.slice(0, 3).map(y => y.d))}. **${stor1(x.d)}** sov.`, f: kort(fe.slice(0, 3).map(lydKort), { s: 18 }) } })
    ][r.av([[0, 0, 1], [0, 1, 2, 5], [2, 3, 4, 5], [3, 4, 6, 8], [6, 7, 7, 8, 4]][n - 1])]();
  },
  rask: r => { const x = r.av(LYD0); return { q: en(stor1(x.l) + "!"), lyd: en(x.l), svar: x.b, feil: andre(r, LYD0, 3, y => y === x).map(y => y.b), sprak: "en" }; }
});

ferdighet({
  id: "e0-familie", fag: "engelsk", trinn: 0, kap: "Dyr og mennesker", navn: "Familien", ikon: "👪", om: "Mum, dad, sister og brother.",
  forklar: () => [
    { t: "Mamma heter {en:mum}. Pappa heter {en:dad}.", f: rad([ramme(["👩🏽"]), ramme(["👨🏽"])]) },
    { t: "Søster heter {en:sister}. Bror heter {en:brother}. Babyen heter {en:baby}!", f: rad([ramme(["👧🏽"]), ramme(["👦🏽"]), ramme(["👶🏽"])]) },
    { t: "Bestemor heter {en:grandma}, og bestefar heter {en:grandpa}.", f: rad([ramme(["👵🏽"]), ramme(["👴🏽"])]) },
    { t: "Familier kan være på mange måter. Noen har to mammaer eller to pappaer, noen har én, og noen bor to steder. Alle er like fine!", f: rad([ramme(["👩🏻", "👦🏻"]), ramme(["👨🏿", "👨🏼", "👧🏿"])]) },
    { t: "Vil du vise fram noen, sier du {en:This is my mum.} Det betyr: Dette er mammaen min.", f: F.chat([["👦🏽", "{en:This is my mum.}"]]) }
  ],
  oppgave(n, r) {
    const t = r.av(TONE), l = n === 1 ? FAM.slice(0, 5) : n === 2 ? FAM.slice(0, 7) : FAM, x = r.av(l), P = y => ({ f: ramme([famE(y, t)]) }), fe = andre(r, l, n === 1 ? 2 : 3, y => y === x), B = l => ({ f: ramme(l.map(y => famE(y, t))) }), kortP = l => rad(l.map(y => ramme([famE(y, t)])));
    const pl = (y, k) => k === 1 ? y.a : `${TE[k]} ${y.en === "baby" ? "babies" : y.en + "s"}`, los = { t: `${en(stor1(x.en))} betyr **${x.no}**.`, f: kortP([x]) };
    return [
      () => LY.finn(x, fe, { sp: "Hør. Hvem er det?", si: n === 1 ? x.en : `This is my ${x.en}.`, los, b: P }),
      () => { const y = r.sjanse(.5) ? x : fe[0]; return LY.janei(x, y, { si: w => `This is my ${w.en}.`, fig: ramme([famE(x, t)], 150), los: y === x ? { ...los, t: "Ja! " + los.t } : { t: `Nei. Du hørte ${en(y.en)}, og det betyr **${y.no}**. Bildet viser ${en(x.en)}.`, f: kortP([x]) } }); },
      () => { const y = fe[0], z = fe[1]; return { type: "valg", sp: "Hør. Hvilket familiebilde passer?", ...L(`This is my ${x.en} and my ${y.en}.`), svar: B([x, y]), feil: [B([x, z]), B([z, y])], hint: "To ord å høre etter. Ta ett om gangen.", losning: { t: `${en(stor1(x.en))} er ${x.no}, og ${en(y.en)} er ${y.no}.`, f: B([x, y]).f } }; },
      () => { const q = [x, ...fe.slice(0, 2)], o = q.map(P); return { type: "rekke", liggende: true, sp: "Familien kommer på besøk! Hør hvem som kommer først, og trykk i samme rekkefølge.", ...L(`Hello, ${q[0].en}! Hello, ${q[1].en}! Hello, ${q[2].en}!`), svar: o, hint: "Hvem sier stemmen hei til aller først?", losning: { t: `Først ${en(q[0].en)} (${q[0].no}), så ${en(q[1].en)} (${q[1].no}), så ${en(q[2].en)} (${q[2].no}).`, f: kortP(q) } }; },
      () => { const s = finn(FAM, "sister")[0], b = finn(FAM, "brother")[0], a = r.hel(1, 2), c = 3 - a, S = (p, q) => B([...Array(p).fill(s), ...Array(q).fill(b)]); return { type: "valg", sp: "Hør hvor mange søsken barnet har. Hvilket bilde passer?", ...L(`I have ${pl(s, a)} and ${pl(b, c)}.`), svar: S(a, c), feil: [S(c, a), S(1, 1), S(2, 2)], hint: "{en:Sister} er søster, og {en:brother} er bror. Hør på tallene også.", losning: { t: `${en(stor1(pl(s, a)))}: ${a} søster${a > 1 ? "e" : ""}. ${en(stor1(pl(b, c)))}: ${c} ${c > 1 ? "brødre" : "bror"}.`, f: S(a, c).f } }; },
      () => { const V = finn(FAM, "mum dad grandma grandpa"), B0 = finn(FAM, "sister brother dog cat"), a = r.av(V), b = r.av(B0), k = r.sjanse(.35) ? 2 : 1, si = k === 2 && /mum|dad/.test(a.en), M = si ? [a, a, b] : [a, b], a2 = r.av(V.filter(z => z !== a)), b2 = r.av(B0.filter(z => z !== b)); return { type: "valg", sp: "Et barn forteller om familien sin. Hvilket bilde passer?", ...L(si ? `I have two ${a.en}s and ${b.a}.` : `I live with my ${a.en} and my ${b.en}.`), svar: B(M), feil: [B(si ? [a, b] : [a, a2, b]), B(si ? [a2, a2, b] : [a2, b]), B(si ? [a, a, b2] : [a, b2])], hint: si ? "Hør på tallet: {en:two}." : "{en:I live with} betyr «jeg bor sammen med».", losning: { t: si ? `${en(`Two ${a.en}s`)} er to ${a.en === "mum" ? "mammaer" : "pappaer"}, og ${en(b.en)} er ${b.no}.` : `${en(stor1(a.en))} er ${a.no}, og ${en(b.en)} er ${b.no}.`, f: B(M).f } }; },
      () => { const q = [x, ...fe.slice(0, 2)], borte = q[r.hel(0, 2)]; return { type: "valg", sp: "Hør nøye etter {en:not}. Det betyr **ikke**. Hvem er det?", ...L(`This is not my ${fe[0].en}. This is my ${x.en}!`), svar: P(x), feil: fe.map(P), hint: "Hør på det som blir sagt helt til slutt.", losning: { t: `Ikke ${en(fe[0].en)} (${fe[0].no}), men ${en(x.en)}: **${x.no}**.`, f: kortP([x]) } }; }
    ][r.av([[0, 0, 1], [0, 1, 2], [2, 2, 3, 1], [3, 4, 2, 6], [5, 5, 4, 6]][n - 1])]();
  },
  rask: raskOrd(FAM)
});

const KDEL = Object.keys(KROPP), KN = { head: "Den sitter øverst, og inni den er hjernen.", hair: "Det vokser på hodet.", eye: "Du ser med det.", ear: "Du hører med det.", nose: "Du lukter med den.", mouth: "Du spiser med den.", neck: "Den holder hodet oppe.", shoulder: "Den sitter der armen begynner.", arm: "Den går fra skulderen til hånda.", hand: "Den har fem fingre.", tummy: "Der havner maten.", leg: "Du går med det.", knee: "Du kan bøye det når du sitter.", foot: "Den har fem tær.", finger: "Du kan peke med den." };
const knaer = (a, b) => ["leg knee foot", "hand finger arm", "head hair eye ear nose mouth", "neck shoulder arm head", "hand arm shoulder"].some(q => q.split(" ").includes(a) && q.split(" ").includes(b)), ka = k => k === "hair" ? k : an(k), kflere = { eye: "eyes", foot: "feet", leg: "legs", arm: "arms", mouth: "mouths", ear: "ears", hand: "hands" };
ferdighet({
  id: "e0-kroppen", fag: "engelsk", trinn: 0, kap: "Dyr og mennesker", navn: "Kroppen min", ikon: "👃", om: "Pek på nesa, hånda og foten på engelsk.",
  forklar: () => [
    { t: "Nese heter {en:nose}. Pek på nesa di, og si {en:nose!}", f: barn("nose", 1, { anim: true }) },
    { t: "Hode heter {en:head}. Hånd heter {en:hand}, nesten som på norsk.", f: rad([barn("head", 2, { anim: true }), barn("hand", 2, { anim: true })]) },
    { t: "Mage heter {en:tummy}. Fot heter {en:foot}.", f: rad([barn("tummy", 3, { anim: true }), barn("foot", 3, { anim: true })]) },
    { t: "Har du flere enn én, sier du {en:eyes}, {en:ears} og {en:arms}. Men pass på: én {en:foot}, to {en:feet}!", f: barn(["eye", "ear", "arm"], 0, { anim: true }) },
    { t: "Hvor mange øyne har monsteret? {en:Three eyes!}", f: monster({ c: "purple", oyne: 3, bein: 3 }) }
  ],
  oppgave(n, r) {
    const v = r.hel(0, 19), l = n === 1 ? ["nose", "hand", "foot", "head", "tummy", "ear", "arm"] : n === 2 ? KDEL.slice(0, 11).filter(k => !/neck|shoulder/.test(k)).concat("foot") : KDEL, x = r.av(l), tett = (a, b) => ["leg knee", "hand finger", "head hair", "neck shoulder"].some(q => q.includes(a) && q.includes(b)), fl = andre(r, l, 20, y => y === x || (n < 4 ? knaer(x, y) : tett(x, y))), fe = [fl[0], fl.find((y, i) => i && !tett(y, fl[0]))], hint = KN[x], b = k => ({ f: barn(k, v, { maks: 108 }) }), los = { t: `${en(stor1(x))} betyr **${KROPP[x][0]}**.`, f: barn(x, v, { anim: true, maks: 120 }) };
    const mon = (m, o = {}) => ({ f: monster({ ...m, ...o }, 130) }), F0 = r.av(["green", "blue", "purple", "orange", "pink", "yellow", "red"]);
    return [
      () => ({ type: "valg", sp: "Hør på ordet. Hvor er den røde ringen riktig?", ...L(n === 1 ? x : r.av([x, `Touch your ${x}!`, `This is my ${x}.`])), svar: b(x), feil: fe.map(b), hint, losning: los }),
      () => { const y = r.sjanse(.5) ? x : fe[0]; return { type: "valg", sp: "Se på den røde ringen. Hør. Stemmer det?", ...L(r.av([`This is my ${y}.`, `It's ${ka(y)}.`])), fig: barn(x, v, { maks: 130 }), valg: JA, svar: JA[y === x ? 0 : 1], hint: KN[x], losning: y === x ? { ...los, t: "Ja! " + los.t } : { t: `Nei. Du hørte ${en(y)}, og det er ${KROPP[y][0]}. Ringen er rundt ${en(x)}: ${KROPP[x][0]}.`, f: barn(y, v, { anim: true, maks: 120 }) } }; },
      () => { const y = fe[0], z = fe[1]; return { type: "valg", sp: "Hør to ord. Hvilket bilde har ring rundt **begge**?", ...L(`Touch your ${x} and your ${y}!`), svar: b([x, y]), feil: [b([x, z]), b([z, y])], hint: "Pek på din egen kropp mens du hører.", losning: { t: `${en(stor1(x))} er ${KROPP[x][0]}, og ${en(y)} er ${KROPP[y][0]}.`, f: barn([x, y], v, { anim: true, maks: 120 }) } }; },
      () => { const q = [x, ...fe]; return { type: "rekke", liggende: true, sp: "Pek på din egen kropp mens du hører. Trykk så på bildene i samme rekkefølge.", ...L(q.map(k => stor1(k)).join(". ") + "."), svar: q.map(b), hint: "Hør en gang til. Hva kom aller først?", losning: { t: q.map(k => `${en(stor1(k))} er ${KROPP[k][0]}.`).join(" "), f: barn(q, v, { anim: true, maks: 120 }) } }; },
      () => { const m = { c: F0, oyne: r.hel(1, 5), bein: r.hel(1, 5), armer: r.hel(1, 4), munn: r.hel(1, 2) }, [w, no, k] = r.av([["eyes", "øyne", "oyne"], ["legs", "bein", "bein"], ["arms", "armer", "armer"]]); return { type: "tall", sp: "Hør spørsmålet om monsteret. Tell, og trykk på tallet.", ...L(`How many ${w} can you see?`), fig: monster(m, 170), svar: m[k], hint: "{en:Eyes} er øyne, {en:legs} er bein og {en:arms} er armer.", losning: { t: `${en(stor1(w))} betyr **${no}**. Monsteret har ${m[k]}: ${en(TE[m[k]])}!`, f: monster(m, 130) } }; },
      () => { const a = r.hel(1, 5), c = r.hel(1, 4), m = { c: F0, oyne: a, bein: c }, a2 = a > 2 ? a - 1 : a + 1, c2 = c > 2 ? c - 1 : c + 1, s = (q, w) => `${TE[q]} ${q === 1 ? w : kflere[w]}`; return { type: "valg", sp: "Hør om monsteret. Hvilket er det?", ...L(`The monster has ${s(a, "eye")} and ${s(c, "leg")}.`), svar: mon(m), feil: [mon(m, { oyne: a2 }), mon(m, { bein: c2 }), mon(m, { oyne: a2, bein: c2 })], hint: "{en:Eyes} er øyne, og {en:legs} er bein. Tell nøye!", losning: { t: `${en(stor1(s(a, "eye")))} er ${a} ${a === 1 ? "øye" : "øyne"}, og ${en(s(c, "leg"))} er ${c} bein.`, f: monster(m, 130) } }; },
      () => { const c2 = r.av(["green", "blue", "purple", "orange", "yellow", "red"].filter(q => q !== F0 && !fnaer(q, F0))), a = r.hel(1, 4), a2 = a > 2 ? a - 1 : a + 1, m = { c: F0, oyne: a, armer: r.hel(1, 2) * 2 }; return { type: "valg", sp: "Hør på fargen **og** tallet. Hvilket monster er det?", ...L(`My monster is ${F0}. It has ${TE[a]} ${a === 1 ? "eye" : "eyes"}.`), svar: mon(m), feil: [mon(m, { c: c2 }), mon(m, { oyne: a2 }), mon(m, { c: c2, oyne: a2 })], hint: "Hvilken farge hører du? Hvor mange øyne?", losning: { t: `${en(stor1(F0))} er ${nyFarge(F0)}, og ${en(a === 1 ? "one eye" : TE[a] + " eyes")} er ${a} ${a === 1 ? "øye" : "øyne"}.`, f: monster(m, 130) } }; }
    ][r.av([[0, 0, 1], [0, 1, 0, 2], [1, 2, 3, 4], [2, 3, 4, 5], [5, 5, 6, 6, 3]][n - 1])]();
  },
  rask: r => { const l = ["nose", "hand", "foot", "ear", "arm", "tummy", "knee", "head"], x = r.av(l), v = r.hel(0, 3); return { q: en(x), lyd: en(x), svar: { f: barn(x, v, { maks: 90 }) }, feil: andre(r, l, 2, y => y === x || knaer(x, y)).map(y => ({ f: barn(y, v, { maks: 90 }) })), sprak: "en" }; }
});

/* ============================================================
   MAT, LEK OG BEVEGELSE
   ============================================================ */
const MAT0 = ordliste("an_apple;eple;🍎;Det er rundt og vokser på et tre.|a_banana;banan;🍌;Den er gul og bøyd.|~milk;melk;🥛;Den er hvit, og du drikker den.|~bread;brød;🍞;Du kan ha pålegg på det.|~cheese;ost;🧀;Den er gul, og mus liker den.|an_egg;egg;🥚;Det kommer fra høna.|a_cake;kake;🎂;Vi spiser den i bursdager.|~water;vann;💧;Det kommer fra springen.|a_carrot;gulrot;🥕;Den er oransje, og kaniner liker den.|an_ice cream;is;🍦;Den er kald og søt.|a_pizza;pizza;🍕;Den er rund, og vi deler den i biter.|a_strawberry;jordbær;🍓;Det er rødt og søtt.|an_orange;appelsin;🍊;Den er rund og saftig, og på engelsk heter den det samme som en farge.|~soup;suppe;🍲;Du spiser den med skje.|~juice;juice;🧃;Du kan drikke den. Den er laget av frukt.|a_tomato;tomat;🍅;Den er rund og rød.".replace(/\ban?_/g, ""));
ferdighet({
  id: "e0-mat", fag: "engelsk", trinn: 0, kap: "Mat, lek og bevegelse", navn: "Mat og drikke", ikon: "🍎", om: "Apple, milk og ice cream. Mmm!",
  forklar: () => [
    { t: "Eple heter {en:apple}. Melk heter {en:milk}. De likner på norsk!", f: kort([["🍎", "apple"], ["🥛", "milk"]]) },
    { t: "Ost heter {en:cheese}. Gulrot heter {en:carrot}. Vann heter {en:water}.", f: kort([["🧀", "cheese"], ["🥕", "carrot"], ["💧", "water"]]) },
    { t: "Liker du is? Da sier du: {en:I like ice cream!}", f: sc("hvit", [["😋", 40, 50, 50], ["🍦", 102, 50, 46]], { anim: true, maks: 220 }) },
    { t: "Vil du ha noe? Si {en:please} til slutt. Det betyr «vær så snill». {en:An apple, please!}", f: F.chat([["👧🏿", "{en:An apple, please!}"], ["👨🏼", "{en:Here you are!}"]]) },
    { t: "Hvis du **ikke** liker noe, kan du si {en:No, thank you.} Det er høflig!", f: F.chat([["👨🏼", "{en:Soup?}"], ["👧🏿", "{en:No, thank you.}"]]) }
  ],
  oppgave(n, r) {
    const l = n === 1 ? MAT0.slice(0, 9) : n === 2 ? MAT0.slice(0, 12) : MAT0, x = r.av(l), fe = andre(r, l, n === 1 ? 2 : 3, y => y === x), [f1, f2, f3] = [...fe, ...andre(r, MAT0, 3, y => y === x || fe.includes(y))];
    return [
      () => LY.finn(x, fe, { sp: "Hør på ordet. Hvilken mat eller drikke er det?", si: n === 1 ? x.en : r.av([x.en, `I like ${mfl(x)}.`, `Mmm! ${stor1(mfl(x))}!`]) }),
      () => LY.janei(x, r.sjanse(.5) ? x : fe[0], { si: w => `Mmm! ${stor1(maa(w))}!` }),
      () => LY.finn(x, fe, { sp: "Du jobber i en butikk! Hør hva kunden vil ha.", si: `${r.av(["Hello! ", "Hi! ", ""])}Can I have ${maa(x)}, please?`, los: { t: `${en(stor1(maa(x)) + ", please!")} Kunden vil ha **${x.no}**. ${en("Please")} betyr «vær så snill».`, f: kort([kortOrd(x)]) } }),
      () => { const q = [x, f1], B = (...z) => ({ f: kurv(z) }); return { type: "valg", sp: "Hør hva som er i kurven. Hvilken kurv er det?", ...L(`In my basket I have ${maa(x)} and ${maa(f1)}.`), svar: B(...q), feil: [B(x, f2), B(f2, f1)], hint: ETT, losning: { t: `${en(stor1(x.en))} er ${x.no}, og ${en(f1.en)} er ${f1.no}.`, f: kurv(q) } }; },
      () => LY.flere([x, f1, f2].slice(0, n > 3 ? 3 : 2), n > 3 ? [f3, andre(r, MAT0, 1, y => [x, f1, f2, f3].includes(y))[0]] : [f2, f3], { sp: "Hør handlelisten. Trykk på **alt** vi trenger.", si: `We need ${andOg([x, f1, f2].slice(0, n > 3 ? 3 : 2).map(maa))}.` }),
      () => ({ type: "valg", sp: "Hør hva barnet liker, og hva barnet **ikke** liker. Hvilket bilde passer?", ...L(`I like ${mfl(x)}. I don't like ${mfl(f1)}.`), svar: { f: smak(x, f1) }, feil: [{ f: smak(f1, x) }, { f: smak(x, f2) }, { f: smak(f2, f1) }], hint: "{en:I like} er «jeg liker». {en:I don't like} er «jeg liker ikke».", losning: { t: `Barnet liker ${x.no} (${en(x.en)}), men ikke ${f1.no} (${en(f1.en)}).`, f: smak(x, f1) } }),
      () => LY.rekke([x, f1, f2], { sp: "En sulten larve spiser! Trykk på maten i riktig rekkefølge.", si: `First, ${maa(x)}. Then, ${maa(f1)}. And then, ${maa(f2)}!`, hint: "{en:First} betyr først, og {en:then} betyr så." }),
      () => LY.finn(x, [f1, f2, f3], { sp: "Hør hele samtalen. Hva vil barnet ha?", si: `Do you want ${maa(f1)}? No, thank you. Do you want ${maa(x)}? Yes, please!`, hint: "{en:Yes, please!} betyr «ja, takk!».", los: { t: `Nei takk til ${f1.no}, men ja takk til **${x.no}**: ${en(x.en)}.`, f: kort([kortOrd(x)]) } })
    ][r.av([[0, 0, 1], [0, 1, 2, 4], [2, 3, 4], [3, 4, 5, 6], [5, 5, 7, 7, 6]][n - 1])]();
  },
  rask: raskOrd(MAT0)
});

const LEK0 = ordliste("ball;ball;⚽;Du kan sparke og kaste den.|car;bil;🚗;Den har fire hjul.|teddy;bamse;🧸;Den er myk og god å kose med.|robot;robot;🤖;Den er laget av metall.|train;tog;🚂;Den kjører på skinner.|balloon;ballong;🎈;Den er full av luft.|book;bok;📖;Du kan se på bilder i den.|drum;tromme;🥁;Du slår på den så det bråker.|kite;drage;🪁;Den flyr i vinden.|bike;sykkel;🚲;Du tråkker på pedalene.|puzzle;puslespill;🧩;Du setter sammen mange biter.|boat;båt;⛵;Den flyter på vannet.|doll;dukke;🪆;Den likner på et lite menneske.|guitar;gitar;🎸;Den har strenger.");
const lfl = x => x.en === "teddy" ? "teddies" : x.en + "s", LFARGE = ["ball", "car", "balloon", "kite", "book", "boat"], LFNO = { ball: "ball", car: "bil", balloon: "ballong", kite: "drage", book: "bok", boat: "båt" }, lfno = (c, t) => t === "book" ? `en ${FKJ[nyFarge(c)][0]} bok` : noTing(c, t);
ferdighet({
  id: "e0-leker", fag: "engelsk", trinn: 0, kap: "Mat, lek og bevegelse", navn: "Lekene mine", ikon: "🧸", om: "Ball, teddy og robot. Hva vil du leke med?",
  forklar: () => [
    { t: "Ball heter {en:ball}. Det var lett! Bamse heter {en:teddy}.", f: kort([["⚽", "ball"], ["🧸", "teddy"]]) },
    { t: "Bil heter {en:car}, og tog heter {en:train}.", f: kort([["🚗", "car"], ["🚂", "train"]]) },
    { t: "Er noe ditt, sier du {en:my}. {en:My teddy} er **bamsen min**.", f: F.chat([["👦🏿", "{en:This is my teddy.}"]]) + kort([["🧸", "my teddy"]], { d: 1 }) },
    { t: "Vil du leke sammen med noen? Spør: {en:Do you want to play?} Det betyr «vil du leke?».", f: F.chat([["👧🏼", "{en:Do you want to play?}"], ["👦🏿", "{en:Yes!}"]]) },
    { t: "Du kan si fargen også: {en:my red car}. Den røde bilen min!", f: kort([[fting("red", "car"), "my red car"]], { s: 22 }) }
  ],
  oppgave(n, r) {
    const l = n === 1 ? LEK0.slice(0, 8) : n === 2 ? LEK0.slice(0, 11) : LEK0, x = r.av(l), fe = andre(r, l, n === 1 ? 2 : 3, y => y === x), [f1, f2] = fe, f3 = andre(r, LEK0, 1, y => y === x || fe.includes(y))[0];
    return [
      () => LY.finn(x, fe, { sp: "Hør på ordet. Hvilken leke er det?", si: n === 1 ? x.en : r.av([x.en, `my ${x.en}`, `This is my ${x.en}.`]) }),
      () => LY.janei(x, r.sjanse(.5) ? x : f1, { si: w => r.av([`This is my ${w.en}.`, `Look! ${stor1(w.a)}!`]) }),
      () => LY.finn(x, fe, { sp: "Noen har mistet leken sin! Hør. Hva leter barnet etter?", si: `Where is my ${x.en}? I can't find my ${x.en}!`, hint: "{en:Where is my} betyr «hvor er … min». " + (x.h || ""), los: { t: `${en(`Where is my ${x.en}?`)} Barnet leter etter **${x.no}**.`, f: kort([kortOrd(x)]) } }),
      () => { const [t, t2] = r.trekk(LFARGE, 2), c = r.av(FARGEORD), d = andre(r, FARGEORD, 1, y => y === c || fnaer(y.en, c.en))[0], f = (a, b) => ({ f: fting(a, b) }); return { type: "valg", sp: "Hør på fargen **og** leken. Hvilken er det?", ...L(r.av([`Can I have the ${c.en} ${t}, please?`, `I want the ${c.en} ${t}.`, `My ${t} is ${c.en}.`])), svar: f(c.en, t), feil: [f(d.en, t), f(c.en, t2), f(d.en, t2)], hint: "Hør to ganger. Hvilken farge? Hvilken leke?", losning: { t: `${en(stor1(`the ${c.en} ${t}`))} er ${lfno(c.en, t)}.`, f: kort([[fting(c.en, t), `${c.en} ${t}`]], { s: 21 }) } }; },
      () => LY.flere([x, f1, ...(n > 3 ? [f2] : [])], n > 3 ? [f3] : [f2, f3], { sp: "Vi rydder! Hør hvilke leker som skal i kassen. Trykk på **alle**.", si: `Tidy up! Put the ${x.en}${n > 3 ? `, the ${f1.en} and the ${f2.en}` : ` and the ${f1.en}`} in the box.`, hint: "{en:In the box} betyr «i kassen»." }),
      () => LY.rekke([x, f1, f2], { sp: "Lekene står på rad på hylla. Hør, og trykk i samme rekkefølge.", si: `First, the ${x.en}. Then, the ${f1.en}. And last, the ${f2.en}.`, hint: "{en:First} er først, {en:then} er så, og {en:last} er sist." }),
      () => { const a = r.hel(1, 4), b = r.hel(1, 3), ny = z => z > 2 ? z - 1 : z + 1, o = (q, t) => `${TE[q]} ${q === 1 ? t.en : lfl(t)}`, B = (p, q) => ({ f: rad([mengde(x.e, p, 22), mengde(f1.e, q, 22)]) }); return { type: "valg", sp: "Tell lekene! Hør, og finn bildet som passer.", ...L(`I have ${o(a, x)} and ${o(b, f1)}.`), svar: B(a, b), feil: [B(ny(a), b), B(a, ny(b)), B(ny(a), ny(b))], hint: "Tell det første bildet, og så det andre.", losning: { t: `${en(stor1(o(a, x)))} er ${a}. ${en(stor1(o(b, f1)))} er ${b}.`, f: B(a, b).f } }; },
      () => LY.finn(x, [f1, f2, f3], { sp: "Hør nøye! Hva vil barnet leke med?", si: r.av([`I don't want the ${f1.en}. I want the ${x.en}!`, `Not the ${f1.en}, not the ${f2.en}. The ${x.en}, please!`, `Do you want the ${f1.en}? No! Do you want the ${x.en}? Yes, please!`]), hint: "{en:Not} og {en:don't} betyr at barnet **ikke** vil ha det.", los: { t: `Barnet vil ha ${en("the " + x.en)}, altså **${x.no}**.`, f: kort([kortOrd(x)]) } })
    ][r.av([[0, 0, 1], [0, 1, 2], [2, 3, 4], [4, 5, 6, 3], [7, 7, 6, 3]][n - 1])]();
  },
  rask: raskOrd(LEK0)
});

const GJ0 = ["jump", "clap", "stop", "run", "sleep", "wave", "dance", "sit down", "eat", "stand up", "swim", "drink", "sing", "climb", "turn around", "walk", "read", "kick"], gnaer = (a, b) => ["run walk", "stand up stop", "sing dance", "clap wave", "eat drink", "stand up turn around", "stop walk"].some(q => { const l = q.replace("stand up", "stand_up").replace("turn around", "turn_around").split(" ").map(z => z.replace("_", " ")); return l.includes(a) && l.includes(b); });
ferdighet({
  id: "e0-bevegelse", fag: "engelsk", trinn: 0, kap: "Mat, lek og bevegelse", navn: "Hopp, løp, stopp!", ikon: "🤸", om: "Gjør det du hører! Jump, clap og sit down.",
  forklar: () => [
    { t: "{en:Jump!} betyr **hopp**! Reis deg opp og hopp!", f: mann("jump", 0, { anim: true }) },
    { t: "{en:Clap!} betyr **klapp**. {en:Stop!} betyr **stopp**. De likner på norsk!", f: rad([mann("clap", 1, { anim: true }), mann("stop", 1, { anim: true })]) },
    { t: "{en:Sit down} betyr sett deg. {en:Stand up} betyr reis deg.", f: rad([mann("sit down", 2, { anim: true }), mann("stand up", 2, { anim: true })]) },
    { t: "{en:Run} er løp, og {en:sleep} er sov.", f: rad([mann("run", 3, { anim: true }), mann("sleep", 3, { anim: true })]) },
    { t: "Vil du ikke at noen skal gjøre det, sier du {en:Don't!} {en:Don't run!} betyr «ikke løp!». Hør nøye etter!", f: rad([mann("run", 0).replace("</svg>", A.tegn(`<path d="M12 8L92 104M92 8L12 104" stroke="${FARGE.rod}" stroke-width="7" stroke-linecap="round"/>`, .6) + "</svg>"), mann("walk", 0)]) }
  ],
  oppgave(n, r) {
    const v = r.hel(0, 19), l = n === 1 ? GJ0.slice(0, 8) : n === 2 ? GJ0.slice(0, 12) : GJ0, x = r.av(l), fe = andre(r, l, n === 1 ? 2 : 3, y => y === x || gnaer(x, y)), b = (k, w = v) => ({ f: mann(k, w) }), hint = r.av(["Prøv å gjøre det du hører!", "Hør en gang til, og gjør bevegelsen."]), los = { t: `${en(stor1(x) + "!")} betyr **${NOGJOR[x]}**.`, f: mann(x, v, { anim: true }) }, alle = l => ({ t: l.map(k => `${en(stor1(k))} betyr ${NOGJOR[k]}.`).join(" "), f: rad(l.slice(0, 3).map(k => mann(k, v))) });
    return [
      () => ({ type: "valg", sp: r.av(["Hør, og gjør det selv! Hvilket bilde passer?", "Hør. Hvem gjør det riktig?"]), ...L(stor1(x) + (r.sjanse(.3) ? ", please!" : "!")), svar: b(x), feil: fe.map(y => b(y)), hint, losning: los }),
      () => { const y = r.sjanse(.5) ? x : fe[0]; return { type: "valg", sp: "Hør. Gjør barnet det stemmen sier?", ...L(`${stor1(y)}!`), fig: mann(x, v), valg: JA, svar: JA[y === x ? 0 : 1], hint, losning: y === x ? { ...los, t: "Ja! " + los.t } : { t: `Nei. ${en(stor1(y) + "!")} betyr **${NOGJOR[y]}**. Barnet på bildet gjør dette: ${en(x)}.`, f: mann(y, v, { anim: true }) } }; },
      () => { const y = fe[0]; return { type: "flervalg", sp: "Hør to ting du skal gjøre. Trykk på **begge** bildene.", ...L(`${stor1(x)}, and ${y}!`), riktige: [b(x), b(y)], feil: fe.slice(1, 3).map(k => b(k)), hint, losning: alle([x, y]) }; },
      () => { const q = [x, ...fe.slice(0, n > 4 ? 3 : 2)]; return { type: "rekke", liggende: true, sp: "Vi lager en dans! Trykk på bevegelsene i riktig rekkefølge.", ...L(q.map(k => stor1(k) + "!").join(" ")), svar: q.map(k => b(k)), hint: "Hva er den første bevegelsen? Gjør dansen selv!", losning: alle(q) }; },
      () => ({ type: "valg", sp: "Hør nøye etter {en:don't}! Det betyr **ikke**. Hva skal du gjøre?", ...L(r.av([`Don't ${fe[0]}! ${stor1(x)}!`, `Please don't ${fe[0]}. Please ${x}.`])), svar: b(x), feil: fe.map(y => b(y)), hint: "Det første skal du **ikke** gjøre. Hva kommer etterpå?", losning: { t: `${en(`Don't ${fe[0]}`)} betyr «ikke ${NOGJOR[fe[0]]}». Du skal gjøre dette: ${en(x)}, altså **${NOGJOR[x]}**.`, f: mann(x, v, { anim: true }) } }),
      () => { const q = r.hel(2, 6); return { type: "tall", sp: "Hør. Hvor mange ganger skal du gjøre det?", ...L(`${stor1(r.av(["jump", "clap", "wave", "kick", "turn around"]))} ${TE[q]} times!`), svar: q, hint: "{en:Times} betyr ganger. Hvilket tall hører du?", losning: { t: `${en(stor1(TE[q]) + " times")} betyr **${q} ganger**. Prøv selv!`, f: tellRad(1, q) } }; },
      () => { const S = [["It's night. You are tired. Go to bed!", "sleep"], ["Here is a glass of milk for you.", "drink"], ["The bus is here! Quick, quick!", "run"], ["Here is an apple. Yum!", "eat"], ["Bye-bye, Grandma! See you!", "wave"], ["The music is on! Move your body!", "dance"], ["That was a good song! Well done!", "clap"], ["Here is a chair for you.", "sit down"], ["A car is coming! Don't walk!", "stop"], ["Look, a good book!", "read"], ["We are in the water!", "swim"], ["Here is the ball. Score a goal!", "kick"], ["Up, up, up the ladder!", "climb"], ["Can you hop like a frog?", "jump"]], [s, k] = r.av(S); return { type: "valg", sp: "Hør hva som skjer. Hva passer det å gjøre?", ...L(s), svar: b(k), feil: andre(r, GJ0, 3, y => y === k || gnaer(k, y) || (k === "clap" && /sing|dance/.test(y)) || (k === "climb" && y === "stand up") || (k === "dance" && y === "jump") || (k === "swim" && y === "drink")).map(y => b(y)), hint: "Hvilke ord kjenner du? Tenk på hva du selv ville gjort.", losning: { t: `Her passer ${en(k)}, altså **${NOGJOR[k]}**.`, f: mann(k, v, { anim: true }) } }; }
    ][r.av([[0, 0, 1], [0, 1, 2], [2, 3, 5, 1], [3, 4, 5, 2], [4, 6, 6, 3]][n - 1])]();
  },
  rask: r => { const x = r.av(GJ0), v = r.hel(0, 9); return { q: en(stor1(x) + "!"), lyd: en(x), svar: { f: mann(x, v) }, feil: andre(r, GJ0, 3, y => y === x || gnaer(x, y)).map(y => ({ f: mann(y, v) })), sprak: "en" }; }
});
}
