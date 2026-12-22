/* Stjernereisen: skriving, 1. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/skriving-1.js. */
{
const L = s => s.trim().split(/\s*;\s*/).map(x => x.split("|"));
const O = s => s.trim().split(/\s+/);
const stor = s => s[0].toUpperCase() + s.slice(1), liten = s => s[0].toLowerCase() + s.slice(1);
const nivaa = (r, n, l) => l[Math.min(n, l.length) - 1](r);   // én funksjon per nivå

/* ---------- Figurer ---------- */
// Ett eller flere bilder (emoji med mellomrom). Alt-teksten røper aldri ordet.
const bilde = (e, s = 84) => { const l = String(e).split(" "); return F.svg(l.length * s * 1.25 + 8, s * 1.3, l.map((x, i) => A.inn(`<text x="${(i + .5) * s * 1.25 + 4}" y="${s}" font-size="${s}" font-weight="800" fill="var(--ink)" text-anchor="middle">${x}</text>`, i * .2)).join(""), { alt: "Bilde", maks: l.length * s * 1.25 + 8 }); };
// Håndskrift som tegnes strek for strek, med samme bokstavformer som Skriveboka. Uten den: vanlige bokstaver.
const TG = () => typeof HAND !== "undefined" && HAND.TEGN || {};
const skriv = (t, { d = .3 } = {}) => {
  const H = TG(), l = [...String(t)]; if (!l.every(c => H[c] && H[c].streker)) return F.ord(String(t), { anim: true, s: 70 });
  const b = l.reduce((s, c) => s + H[c].bredde + 14, 34), h = l.some(c => /[fgjpqyQ]/.test(c)) ? 196 : 146; let x = 24, ut = "", nr = "";
  [30, 80, 130].forEach((y, i) => { ut += `<line x1="4" y1="${y}" x2="${b - 4}" y2="${y}" stroke="var(--svak)" stroke-width="${i === 2 ? 2.5 : 1.5}" ${i < 2 ? `stroke-dasharray="5 6"` : ""} opacity=".7"/>`; });
  l.forEach(c => { H[c].streker.forEach((p, i) => { const q = p.map(z => [x + z[0], 30 + z[1]]), v = Math.max(.25, q.reduce((s, z, j) => j ? s + Math.hypot(z[0] - q[j - 1][0], z[1] - q[j - 1][1]) : 0, 0) / 150); ut += A.tegn(`<path d="M${q.map(z => z.map(k => Math.round(k * 10) / 10).join(" ")).join("L")}" fill="none" stroke="${FARGE[FREK[i % 6]]}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`, d, v); if (l.length === 1) { const z = q[Math.min(6, q.length - 1)], u = Math.atan2(z[1] - q[0][1], z[0] - q[0][0]), nx = rd(q[0][0] - 15 * Math.cos(u)), ny = rd(q[0][1] - 15 * Math.sin(u)); nr += A.inn(`<circle cx="${nx}" cy="${ny}" r="9" fill="#fff" stroke="${FARGE[FREK[i % 6]]}" stroke-width="3"/><text x="${nx}" y="${ny + 4.5}" font-size="13" font-weight="800" text-anchor="middle" fill="#1d1a2f">${i + 1}</text>`, d - .2, .2); } d += v + .3; }); x += H[c].bredde + 14; });
  return F.svg(b, h, ut + nr, { alt: "Slik skrives " + t, maks: Math.min(520, b * 1.7) });
};
// Som F.ord, men mellomrom blir egne biter (ellers strekkes bokstavene)
const ord = (d, v) => typeof d === "string" ? F.ord(d, v) : F.ord(d.flatMap(x => { const [t, f] = Array.isArray(x) ? x : [x]; return t.split(/(\s+)/).filter(q => q).map(q => [q, f]); }), v);
const slik = c => (TG()[c] || {}).slik || "Start øverst, og følg streken rolig.";
// Lydruter: én rute per lyd. Bokstavene faller ned på plass én og én. hull: ruta som er tom
const lyder = (l, e = "", { f = [], hull = -1 } = {}) => {
  l = typeof l === "string" ? [...l] : l; let x = e ? 96 : 6, ut = e ? `<text x="46" y="${e.includes(" ") ? 64 : 74}" font-size="${e.includes(" ") ? 27 : 60}" text-anchor="middle" fill="var(--ink)" font-weight="800">${e.replace(/ /g, "")}</text>` : "";
  l.forEach((t, i) => { const w = Math.max(50, [...t].length * 24 + 24), c = x + w / 2; ut += `<rect x="${x}" y="22" width="${w}" height="58" rx="12" fill="var(--kort)" stroke="var(--ink)" stroke-width="3"/><circle cx="${c}" cy="94" r="5" fill="${FARGE[f[i] || "graa"]}"/>` + (i === hull ? F.tx(c, 66, "?", { s: 40, f: "rod" }) : A.flytt(A.vis(F.tx(c, 65, t, { s: 40, f: f[i] || "ink" }), .3 + i * .6, .2), { fra: [0, -56], d: .3 + i * .6, v: .5 })); x += w + 8; });
  return F.svg(x, 104, ut, { alt: l.map((t, i) => i === hull ? "?" : t).join(" "), maks: Math.min(520, x * 1.15) });
};
// Omtrentlig bredde på en tekst med skriftstørrelse s
const bredde = (t, s) => [...t].reduce((a, c) => a + (c === " " ? .26 : /[ijl.,:;!'|]/.test(c) ? .29 : /[rtf()-]/.test(c) ? .38 : /[mwMW]/.test(c) ? .88 : c === "…" ? 1 : c.codePointAt(0) > 9000 ? 1.25 : /[A-ZÆØÅ]/.test(c) ? .69 : .585), 0) * s;
// Tekst på et ark, linje for linje. {farge:ord} gir farge. d: tid mellom linjene
const biter = s => s.split(/(\{[a-z]+:[^}]*\})/).map(x => { const m = /^\{([a-z]+):([^}]*)\}$/.exec(x); return m ? `<tspan fill="${FARGE[m[1]]}">${escT(m[2])}</tspan>` : escT(x); }).join("");
const ark = (l, { s = 19, d = .5, ramme = true } = {}) => {
  const b = Math.max(...l.map(x => bredde(x.replace(/\{[a-z]+:([^}]*)\}/g, "$1"), s))) + 36;
  return F.svg(b, l.length * s * 1.6 + 18, (ramme ? `<rect x="2" y="2" width="${rd(b - 4)}" height="${rd(l.length * s * 1.6 + 14)}" rx="10" fill="var(--kort)" stroke="var(--ink)" stroke-width="2.5"/>` : "") + l.map((x, i) => A.vis(`<text x="17" y="${rd((i + 1) * s * 1.6 - s * .15 + 4)}" font-size="${s}" font-weight="700" fill="var(--ink)" xml:space="preserve">${biter(x)}</text>`, .2 + i * d)).join(""), { alt: l.map(x => x.replace(/\{[a-z]+:([^}]*)\}/g, "$1")).join(" "), maks: Math.min(560, b * 1.2) });
};
// Feil over, strøket ut, og riktig under
const rett = (feil, ok, s = 26) => { const b = Math.max(bredde(feil, s), bredde(ok, s)) + 64; return F.svg(b, s * 3.4, F.tx(44, s * 1.25, feil, { s, f: "rod", a: "start" }) + F.tx(20, s * 1.25, "✗", { s, f: "rod" }) + A.tegn(F.linje(40, s * .95, 46 + bredde(feil, s), s * .95, { f: "rod", b: 3.5 }), .7, .5) + A.inn(F.tx(44, s * 2.75, ok, { s, f: "gronn", a: "start" }) + F.tx(20, s * 2.75, "✓", { s, f: "gronn" }), 1.4), { alt: `Feil: ${feil}. Riktig: ${ok}.`, maks: Math.min(520, b * 1.2) }); };
// Bytt bokstav: den gamle løfter seg ut, den nye faller ned
const bytt = (a, b) => {
  a = [...a]; b = [...b]; let ut = "";
  b.forEach((c, i) => { const x = 8 + i * 60, m = x + 26, ny = c !== a[i]; ut += `<rect x="${x}" y="52" width="52" height="60" rx="12" fill="${ny ? "var(--gul, #ffe27a)" : "var(--kort)"}" stroke="var(--ink)" stroke-width="3"/>`; ut += ny ? A.flytt(A.ut(F.tx(m, 96, a[i], { s: 40, f: "rod" }), 1.3, .3), { til: [0, -50], d: .7, v: .7 }) + A.flytt(A.vis(F.tx(m, 96, c, { s: 40, f: "#14783c" }), 1.5, .2), { fra: [0, -54], d: 1.5, v: .6 }) : F.tx(m, 96, c, { s: 40 }); });
  return F.svg(8 + b.length * 60, 120, ut, { alt: `${a.join("")} blir ${b.join("")}`, maks: 8 + b.length * 72 });
};
// Ord som legges i kasser: kasser([["en", ["hund", "bil"]], ["et", ["hus"]]])
const kasser = (l, { s = 19 } = {}) => {
  const w = Math.max(104, Math.min(150, Math.max(...l.map(k => Math.max(k[0].length * 10, ...k[1].map(x => bredde(x, s))))) + 22)), h = 48 + Math.max(...l.map(k => k[1].length)) * 27; let ut = "", n = 0;
  l.forEach(([t, o], i) => { const x = 4 + i * (w + 10), f = FARGE[FREK[i]]; ut += `<rect x="${x}" y="4" width="${w}" height="${h}" rx="14" fill="${f}" fill-opacity=".14" stroke="${f}" stroke-width="3"/>` + F.tx(x + w / 2, 28, t, { s: Math.min(18, (w - 12) / t.length * 1.8), f: FREK[i] }); o.forEach((q, j) => { ut += A.flytt(A.vis(F.tx(x + w / 2, 54 + j * 27, q, { s }), .3 + n * .35, .2), { fra: [0, -30], d: .3 + n++ * .35, v: .4 }); }); });
  return F.svg(l.length * (w + 10), h + 10, ut, { alt: l.map(k => k[0] + ": " + k[1].join(", ")).join(". "), maks: l.length * (w + 10) * 1.15 });
};
// Snakkeboble
const boble = (t, e = "🙂", s = 20) => { const b = Math.max(90, bredde(t, s) + 36); return F.svg(b + 74, 88, `<text x="32" y="74" font-size="50" text-anchor="middle">${e}</text>` + A.inn(`<path d="M80 6h${rd(b - 20)}q12 0 12 12v28q0 12-12 12H92L72 70l4-14q-8-2-8-10V18q0-12 12-12z" fill="var(--kort)" stroke="var(--ink)" stroke-width="2.6"/>` + F.tx(68 + b / 2 + 2, 39, t, { s }), .3), { alt: t, maks: Math.min(520, (b + 74) * 1.15) }); };
const setn = (s, farger = [], e = {}) => F.brikker(s.split(" "), { s: 21, farger, plass: 7, ...e });
const tab = F.tabell;

/* ---------- Diktat ---------- */
const lydTekst = ([o, , s]) => s ? `${o}. ${s} ${o}.` : o;
const uten = w => w[2] ? { lydtekst: w[2].replace(new RegExp("(^|\\s)" + w[0] + "(?=[ .!?,]|$)", "i"), "$1…").replace("….", "…") } : {};   // vises når enheten ikke har stemme
const toUten = (a, b) => a[2] || b[2] ? { lydtekst: [a, b].map((w, i) => `${i + 1}: ${uten(w).lydtekst || "Se på bildet."}`).join(" ") } : {};
const OGSAA = { bein: ["ben"], stein: ["sten"], vei: ["veg"], løper: ["springer"], maler: ["tegner"], feier: ["koster"], roper: ["skriker"], lykt: ["lommelykt"], sko: ["støvel", "støvler", "fjellsko"], krem: ["solkrem"], tau: ["rep"] };   // andre riktige svar til samme bilde
const stav = (o, e, biterne) => ({ t: `Si ordet sakte, og hør én lyd om gangen: ${(biterne || [...o]).join(" – ")}. Da blir det **${o}**.`, f: lyder(biterne || o, e) });
// Barnet hører ordet og skriver det. haand: skrives for hånd. Ellers tilbyr oppgaven håndskrift selv når det er slått på.
const diktat = (w, { haand = false, sp, hint = "Si ordet sakte. Hvilken lyd kommer først?", los, ...mer } = {}) => ({ type: haand ? "haand" : "tekst", sp: sp || (w[1] ? "Hvilket ord er dette? Skriv det." : "Hør på ordet. Skriv det."), lyd: lydTekst(w), ...uten(w), fig: w[1] ? bilde(w[1]) : undefined, ord: w[0], svar: !haand && OGSAA[w[0]] ? [w[0], ...OGSAA[w[0]]] : w[0], hint, losning: los || [stav(w[0], w[1])], ...mer });
const VOK = [..."aeiouyæøå"], LIKNER = { b: "dp", d: "bt", p: "bk", t: "fd", f: "vt", v: "fb", g: "kj", k: "gt", m: "nr", n: "mr", s: "fl", l: "tn", r: "nl", h: "nk", j: "gi" };
const STYGT = /^(hore?|pule?|pup|pis|fis|lik|ræv|rav|kuke?|kåt|død?|låp|dum|fett?|fitt?|tut)$/;   // skal aldri dukke opp som galt svar
const andre = (c, r, n = 2, ikke = () => false) => VOK.includes(c) ? r.trekk(VOK.filter(x => x !== c && !ikke(x)), n) : [...(LIKNER[c] || "st"), ..."kr"].filter((x, i, a) => x !== c && a.indexOf(x) === i && !ikke(x)).slice(0, n);
// Gale bokstaver skal ikke gi stygge ord, og ikke en annen riktig form av ordet (kake/kaka, eple/epla)
const daarlig = (o, i, x) => STYGT.test(o.slice(0, i) + x + o.slice(i + 1)) || i === o.length - 1 && o[i] === "e" && x === "a";
const byggOrd = (w, r, ekstra = 0, mer = {}) => ({ type: "bygg", sp: "Bygg ordet til bildet.", lyd: lydTekst(w), ...uten(w), fig: bilde(w[1]), svar: [...w[0]], ekstra: r.trekk([..."aeiouslmnrtkå"].filter(c => !w[0].includes(c)), ekstra), hint: "Si ordet sakte. Hvilken lyd hører du først?", losning: [stav(w[0], w[1])], ...mer });
// En av bokstavene mangler
const hull = (w, r, i, mer = {}) => { const c = w[0][i], f = w[0] === "rev" && i === 1 ? ["i", "o"] : andre(c, r, 2, x => daarlig(w[0], i, x)); return { type: "fyll", sp: "Hvilken bokstav mangler?", lyd: lydTekst(w), ...uten(w), fig: bilde(w[1]), tekst: w[0].slice(0, i) + `[${c}|${f.join("|")}]` + w[0].slice(i + 1), svar: w[0] + i, hint: "Si ordet sakte, og hør etter lyden i det tomme feltet.", losning: [{ t: `Hør: ${[...w[0]].join(" – ")}. Det er **${c}** som mangler.`, f: lyder(w[0], w[1], { f: [...w[0]].map((_, j) => j === i ? "rod" : undefined) }) }], ...mer }; };
const spor = (c, sp) => ({ type: "haand", sp: sp || `Følg strekene: **${c}**`, ord: c, svar: c, spor: true, hint: "Start ved tallet 1.", losning: [{ t: [...c].length === 1 ? slik(c) : "Én bokstav om gangen.", f: skriv(c) }] });
const selv = (c, sp, mer) => ({ type: "haand", sp: sp || `Skriv **${c}** på egen hånd.`, ord: c, svar: c, hint: "Begynn øverst.", losning: [{ t: [...c].length === 1 ? slik(c) : "Én bokstav om gangen.", f: skriv(c) }], ...mer });

const ORD2 = L("is|🍦;ku|🐄;ro|🚣|Vi kan ro i en båt.;se|👀|Jeg kan se en fugl.;le|😂|En vits får oss til å le.;ri|🏇|Jenta kan ri på hesten.;sy|🧵|Vi kan sy med nål og tråd.;te|🍵;bo|🏠|Hvor vil du bo?;by|🏙️|Oslo er en stor by.;hi|🐻|Bjørnen sover i et hi.;vi|👫|Vi leker sammen.;to|2;ni|9;ti|10;ja|👍|Er det ja eller nei?;fe|🧚|En fe har vinger og kan trylle.;be|🙏|Vi kan be om hjelp.;gå|🚶|Kan du gå til skolen?;tå|🦶|Stortåa er en stor tå.;øy|🏝️|En øy har vann på alle kanter.;få|🎁|Jeg skal få en gave.;du|👉|Nå er det du som skal telle.;ut|🚪|Vi går ut.");
const ORD3 = L("sol|☀️;mus|🐭;bil|🚗;bok|📖;hus|🏠;ris|🍚;ost|🧀;fot|🦶|Jeg hopper på én fot.;hai|🦈;rev|🦊;sau|🐑;ape|🐒;mat|🍽️|Vi spiser mat.;sag|🪚;sur|🍋|Sitronen er sur.;pil|🏹|Jeg skyter en pil med bue.;arm|💪|Hånda sitter på en arm.;ulv|🐺;øks|🪓;lys|🕯️|Vi tenner et lys.;jul|🎄|Vi feirer jul.;gul|🟡|Sola er gul.;pus|🐱|Katten heter Pus.;tau|🪢;hav|🌊|Båten seiler på et stort hav.;ark|📄|Jeg tegner på et ark.;alv|🧝|En alv har spisse ører.;bie|🐝;due|🕊️|En due er en fugl.;pai|🥧;mur|🧱|Katten går på en mur.;hår|💇|Frisøren klipper hår.;tur|🥾|Vi går på tur.;båt|⛵;løk|🧅;dør|🚪;fem|5;nål|🪡;lås|🔒;bær|🫐|Vi plukker bær i skogen.;øre|👂;lam|🐑|Sauen har et lam.");
const TIDLIG = ORD3.filter(w => O("sol mus bil hus ris rev hai mat sag gul lys fot bok ape ost").includes(w[0]));

/* ============================================================
   1. trinn
   ============================================================ */
const ORD4 = L("fisk|🐟;hest|🐴;melk|🥛|Jeg drikker et glass melk.;vest|🦺;post|📮|Det kom post fra bestemor i dag.;kost|🧹|Vi feier med en kost.;sint|😠|Jeg ble sint da tårnet falt.;saks|✂️;boks|🥫|Vi åpner en boks med mais.;heks|🧙‍♀️;kurv|🧺|Vi legger eplene i en kurv.;telt|⛺;park|🏞️|Vi leker i en park.;vekt|⚖️|Kokken veier mel på en vekt.;golf|⛳|Vi spiller golf med kølle og ball.;laks|🍣|Laks er en fisk.;rose|🌹|En rose har torner.;hare|🐇|En hare hopper fort.;pute|🛏️|Hodet ligger på en pute.;nese|👃;kake|🎂;pose|🛍️|Jeg bærer varene i en pose.;lese|📖|Jeg liker å lese en bok.;gave|🎁;ugle|🦉;eple|🍎;måne|🌙;løve|🦁;pære|🍐;høne|🐔|En høne legger egg.;luft|💨|Vi puster inn luft.;kalv|🐄|Kua har en kalv.");
const ORD6 = L("tiger|🐯;banan|🍌;tomat|🍅;salat|🥗;melon|🍈;kamel|🐫;pirat|🏴‍☠️;gitar|🎸;planet|🪐;kanin|🐰;delfin|🐬;elefant|🐘;paprika|🫑;ananas|🍍;sitron|🍋;pingvin|🐧;trompet|🎺");
const ORDK = L("fly|✈️;sko|👟;tre|🌳;snø|❄️|Vi lager snømann av snø.;blå|🔵|Himmelen er blå.;gris|🐷;kniv|🔪;stol|🪑;skap|🗄️|Vi har bøker og papir i et skap.;skog|🌲|Elgen bor i en skog.;drage|🐉;drue|🍇|En drue er rund og søt.;krone|👑;brev|✉️;brun|🟤|Bjørnen er brun.;svane|🦢;flue|🪰;smil|😊|Du har et fint smil.;smør|🧈;kne|🦵|Jeg falt og slo et kne.;slips|👔;bluse|👚|Jeg har på meg en rød bluse.;stige|🪜;stein|🪨;skål|🥣;skole|🏫|Barna går på en skole.;krok|🪝|Jakka henger på en krok.;kran|🏗️|En kran løfter tunge ting.;klær|👕|Vi tar på oss klær.;frø|🌱|Vi sår et frø i jorda.;tre|3|En, to, tre.;klem|🤗|Jeg får en klem av pappa.;blyant|✏️;plaster|🩹;prins|🤴;grå|🐘|En elefant er grå.;trist|😢|Jeg ble trist da vi måtte dra.");
const ÆØÅ = { æ: L("bær|🫐|Vi plukker bær i skogen.;pære|🍐;klær|👕|Vi tar på oss klær.;vær|🌦️|I dag er det fint vær.;lærer|👩‍🏫;fjær|🪶;nær|📍|Vi bor nær skolen.;lære|🧠|Jeg vil lære mer."), ø: L("løk|🧅;øks|🪓;øre|👂;øye|👁️;øy|🏝️|En øy har vann på alle kanter.;snø|❄️|Vi lager snømann av snø.;løve|🦁;dør|🚪;smør|🧈;høne|🐔|En høne legger egg.;frø|🌱|Vi sår et frø i jorda.;kø|🧍 🧍 🧍;røyk|💨|Det kommer røyk fra bålet.;søt|🍭|Sjokolade er søt.;møte|🤝|Vi skal møte en venn."), å: L("båt|⛵;måne|🌙;blå|🔵|Himmelen er blå.;tå|🦶|Stortåa er en stor tå.;skål|🥣;våt|💦|Jeg ble våt i regnet.;hår|💇|Frisøren klipper hår.;gå|🚶|Kan du gå til skolen?;lås|🔒;kål|🥬|Fårikål lager vi av kjøtt og kål.;nål|🪡;tåke|🌫️|Vi ser lite i tett tåke.;bål|🔥|Vi tenner et bål.;mål|🥅|Ballen går i mål.;påske|🐣|Til påske gjemmer vi egg.;stå|🧍|Alle stolene er opptatt, så vi må stå.") };

// Felles oppsett for ordferdighetene: fra brikker til diktat
const ordferd = (id, navn, ikon, om, liste, forklar, rask) => ferdighet({
  id, fag: "skriving", trinn: 1, kap: "Lytt og skriv", navn, ikon, om, forklar,
  oppgave: (n, r) => { const w = r.av(liste(n)), i = r.hel(0, w[0].length - 1); return nivaa(r, n, [
    r => r.sjanse(.5) ? byggOrd(w, r, 0) : diktat(w, { haand: true, sp: "Skriv ordet til bildet for hånd.", hint: "Si ordet sakte. Skriv én bokstav for hver lyd." }),
    r => r.sjanse(.4) ? hull(w, r, i) : r.sjanse(.5) ? byggOrd(w, r, 2) : diktat(w, { haand: true, sp: "Skriv ordet for hånd." }),
    r => r.sjanse(.75) ? diktat(w) : byggOrd(w, r, 3),
    r => r.sjanse(.8) ? diktat(w) : diktat(w, { haand: true }),
    r => { const [a, b] = r.trekk(liste(n), 2); return r.sjanse(.6) ? diktat(w) : { type: "fyll", sp: "Skriv begge ordene.", lyd: `${a[0]}. ${b[0]}.`, ...toUten(a, b), fig: bilde(a[1] + " " + b[1]), tekst: `Ordene er: [${a[0]}] og [${b[0]}]`, hint: "Ta ett ord om gangen.", losning: [stav(a[0], a[1]), stav(b[0], b[1])] }; }
  ]); }, rask
});
const raskOrd = l => r => { const w = r.av(l), i = r.hel(0, w[0].length - 1), c = w[0][i]; return { q: `${w[1]} ${w[0].slice(0, i)}_${w[0].slice(i + 1)}`, svar: c, feil: w[0] === "rev" && i === 1 ? ["i", "o"] : andre(c, r, 2, x => daarlig(w[0], i, x)) }; };
ordferd("s1-ord2", "Ord med to lyder", "is", "Skriv is, ku, ri og andre små ord.", n => ORD2.filter(w => w[0] !== "øy" && (n > 2 || !/[æøå]/.test(w[0]))), () => [
  { t: "De minste ordene har bare to lyder. To lyder, to bokstaver!", f: lyder("ku", "🐄", { f: ["rod", "bla"] }) },
  { t: "Hør på **is**. Først i, så s. Skriv lydene i samme rekkefølge som du hører dem.", f: lyder("is", "🍦", { f: ["rod", "bla"] }) },
  { t: "Vokalene er de lydene du kan synge på: **a e i o u y æ ø å**. Alle ord har minst én!", f: ord([..."aeiouyæøå"].map((c, i) => [c + " ", FREK[i % 6]]), { anim: true, s: 32 }) },
  { t: "Lyden i **ro** og **to** kan høres ut som en u, men vi skriver **o**. Si o med runde lepper: ro, bo, to.", f: lyder("ro", "🚣", { f: [, "rod"] }) },
  { t: "Er du ferdig? Les ordet en gang til. Sier det det samme som bildet?", f: bilde("🚣 🐄 🍦", 56) }
], raskOrd(ORD2.filter(w => O("is ku ro se ri sy te gå tå").includes(w[0]))));
ordferd("s1-ord3", "Ord med tre lyder", "sol", "Skriv sol, mus, bil og hus.", n => n < 3 ? TIDLIG : ORD3.filter(w => !/au/.test(w[0])), () => [
  { t: "Nå får vi tre lyder: en først, en i midten og en til slutt.", f: lyder("sol", "☀️", { f: ["rod", "bla", "gronn"] }) },
  { t: "Lyden i **midten** er vanskeligst å høre. Strekk ordet: m-uuuu-s.", f: F.svg(300, 100, `<text x="44" y="72" font-size="58" text-anchor="middle">🐭</text>` + F.tx(100, 66, "m", { s: 38 }) + [0, 1, 2, 3].map(i => A.inn(F.tx(136 + i * 28, 66, "u", { s: 38, f: "rod" }), .4 + i * .3)).join("") + A.inn(F.tx(256, 66, "s", { s: 38 }), 1.8), { alt: "m u u u u s", maks: 340 }) },
  { t: "Er du usikker på vokalen? Prøv flere, og hør etter: mas, mis, **mus**!", f: F.svg(290, 70, [["mas", "rod"], ["mis", "rod"], ["mus", "gronn"]].map(([w, f], i) => A.inn(F.tx(50 + i * 95, 46, w, { s: 34, f }), .3 + i * .7)).join(""), { alt: "mas, mis, mus", maks: 330 }) },
  { t: "Vanlig feil: Å hoppe over vokalen og skrive **bl** for bil. Hvert ord må ha en vokal.", f: rett("bl", "bil") }
], raskOrd(ORD3.filter(w => !w[2] && w[1].length > 1 && !/au/.test(w[0]))));
ordferd("s1-ord4", "Ord med fire lyder og flere", "fisk", "Skriv fisk, hest og helt opp til elefant.", n => n < 4 ? ORD4 : n === 4 ? [...ORD4, ...ORD6.slice(0, 10)] : ORD6, () => [
  { t: "Lengre ord skriver vi på samme måte: én lyd om gangen.", f: lyder("fisk", "🐟") },
  { t: "To konsonanter kan stå tett sammen. I **hest** må du høre både s og t.", f: lyder("hest", "🐴", { f: [, , "rod", "bla"] }) },
  { t: "Lange ord deler vi i stavelser. Klapp dem: e – le – fant. Skriv en stavelse om gangen.", f: F.brikker(["e", "le", "fant"], { farger: ["rod", "bla", "gronn"] }) },
  { t: "Mange ord slutter på **e**: rose, kake, nese. Den siste lyden er svak, så lytt godt.", f: lyder("rose", "🌹", { f: [, , , "rod"] }) },
  { t: "Vanlig feil: Å glemme en konsonant i midten. Si ordet sakte når du er ferdig, og pek på bokstavene.", f: rett("fik", "fisk") }
], raskOrd(ORD4.filter(w => !w[2])));
ferdighet({
  id: "s1-dobbel-start", fag: "skriving", trinn: 1, kap: "Lytt og skriv", navn: "To konsonanter først", ikon: "fl", om: "Skriv fly, sko, tre og snø.",
  forklar: () => [
    { t: "Noen ord starter med to konsonanter som henger sammen: **fl**y, **sk**o, **tr**e.", f: lyder(["f", "l", "y"], "✈️", { f: ["rod", "bla"] }) },
    { t: "Lydene går så fort at de nesten smelter sammen. Si dem i sakte film: fff – lll – yyy.", f: F.svg(300, 84, ["f", "l"].map((c, i) => A.flytt(F.tx(120 + i * 34, 58, c, { s: 50, f: ["rod", "bla"][i] }), { fra: [i ? 60 : -70, 0], d: .4, v: 1.4 })).join("") + A.inn(F.tx(196, 58, "y", { s: 50 }), 1.900), { alt: "f og l møtes, og så kommer y", maks: 330 }) },
    { t: "Triks: Ta bort den første lyden, og hør hva som er igjen. **Sko** uten s er **ko**. Da hører du k-en.", f: lyder(["s", "k", "o"], "👟", { f: ["rod", "bla"] }) },
    { t: "Vanlig feil: Å glemme den andre konsonanten.", f: rett("fy", "fly") }
  ],
  oppgave(n, r) {
    const w = r.av(n < 3 ? ORDK.filter(x => x[0].length < 5) : ORDK), par = w[0].slice(0, 2), ALLP = O("fl sk tr sn bl gr kn br st dr kr sv sm sl kl fr pl sp pr"), los = [{ t: `**${stor(w[0])}** starter med **${par[0]}** og **${par[1]}**: ${[...w[0]].join(" – ")}.`, f: lyder(w[0], w[1], { f: ["rod", "bla"] }) }];
    const naer = ALLP.filter(p => p !== par && (p[0] === par[0] || p[1] === par[1])), hvilke = k => ({ sp: "Hva begynner ordet med?", lyd: lydTekst(w), ...uten(w), fig: bilde(w[1]), hint: "Si ordet i sakte film.", losning: los, ...k });
    return nivaa(r, n, [
      r => hvilke({ type: "valg", svar: par, feil: r.trekk(naer, 2) }),
      r => r.sjanse(.5) ? hvilke({ type: "fyll", sp: "Hvilke to bokstaver mangler?", tekst: `[${[par, ...r.trekk(naer, 2)].join("|")}]${w[0].slice(2)}`, svar: w[0] }) : byggOrd(w, r, 1, { losning: los }),
      r => r.sjanse(.6) ? diktat(w, { los }) : hvilke({ type: "fyll", sp: "Skriv de to første bokstavene.", tekst: `[${par}]${w[0].slice(2)}`, svar: w[0] }),
      r => diktat(w, { los, haand: r.sjanse(.4) }),
      r => { if (r.sjanse(.6)) return diktat(w, { los }); const [a, b] = r.trekk(["sk", "sn", "st", "kr", "br", "tr"], 2), ta = p => r.trekk(ORDK.filter(x => x[0].startsWith(p) && x[1].length > 1 && !/^(skog|skap|brun|trist|klær|kran)$/.test(x[0])), 2), A1 = ta(a), B1 = ta(b), ting = [...A1.map(q => [{ f: bilde(q[1], 54) }, 0]), ...B1.map(q => [{ f: bilde(q[1], 54) }, 1])]; return ting.length < 3 ? diktat(w, { los }) : { type: "sorter", sp: "Hva begynner ordet med?", kurver: [a, b], ting, hint: "Si navnet på bildet i sakte film.", losning: [{ t: `${a}: ${A1.map(q => q[0]).join(", ")}. ${stor(b)}: ${B1.map(q => q[0]).join(", ")}.`, f: kasser([[a, A1.map(q => q[1] + " " + q[0])], [b, B1.map(q => q[1] + " " + q[0])]]) }] }; }
    ]);
  },
  rask: r => { const w = r.av(ORDK.filter(x => !x[2] && x[1].length > 1)), p = w[0].slice(0, 2); return { q: `${w[1]} __${w[0].slice(2)}`, svar: p, feil: r.trekk(O("fl sk tr sn bl gr kn br st dr kr sv sm sl kl fr").filter(x => x !== p && (x[0] === p[0] || x[1] === p[1])), 2) }; }
});
ferdighet({
  id: "s1-aeoa", fag: "skriving", trinn: 1, kap: "Lytt og skriv", navn: "Æ, Ø og Å", ikon: "ÆØÅ", om: "Skriv ord med de tre siste bokstavene i alfabetet.",
  forklar: () => [
    { t: "Æ, Ø og Å er de tre siste bokstavene i alfabetet. De er vokaler, så du kan synge på dem.", f: ord([["Æ ", "rod"], ["Ø ", "bla"], ["Å", "gronn"]], { anim: true, s: 66 }) },
    { t: "**Æ** er a og e som holder hender. Munnen er vid åpen: b**æ**r, p**æ**re.", f: lyder("bær", "🫐", { f: [, "rod"] }) },
    { t: "**Ø** er en o med en strek gjennom. Lag trutmunn: l**ø**k, sn**ø**.", f: lyder("løk", "🧅", { f: [, "bla"] }) },
    { t: "**Å** er en a med en ring over: b**å**t, bl**å**.", f: lyder("båt", "⛵", { f: [, "gronn"] }) },
    { t: "Pass på! Glemmer du ringen, blir **hår** til har. Glemmer du streken, blir **snø** til sno.", f: rett("har", "hår") }
  ],
  oppgave(n, r) {
    const v = r.av(["æ", "ø", "å"]), w = r.av(n < 3 ? ÆØÅ[v].filter(x => !/^(klær|vær|nær|lære|røyk|søt|møte|våt|tåke|påske|stå)$/.test(x[0])) : ÆØÅ[v]), i = [...w[0]].findIndex(c => "æøå".includes(c)), V = w[0][i], los = [{ t: `Hør: ${[...w[0]].join(" – ")}. Her er det **${V.toUpperCase()}** vi hører.`, f: lyder(w[0], w[1], { f: [...w[0]].map((c, j) => j === i ? "rod" : undefined) }) }];
    const fy = { type: "fyll", sp: "Er det æ, ø eller å?", lyd: lydTekst(w), ...uten(w), fig: bilde(w[1]), tekst: w[0].slice(0, i) + `[${[V, ..."æøå".replace(V, "")].join("|")}]` + w[0].slice(i + 1), svar: w[0], hint: "Syng på vokalen i ordet. Hvordan er munnen din?", losning: los };
    return nivaa(r, n, [r => fy, r => r.sjanse(.4) ? fy : r.sjanse(.4) ? spor(r.av([..."æøåÆØÅ"])) : byggOrd(w, r, 1, { losning: los }), r => r.sjanse(.7) ? diktat(w, { los }) : fy, r => diktat(w, { los, haand: r.sjanse(.4) }),
      r => { if (r.sjanse(.6)) return diktat(w, { los }); const ting = ["æ", "ø", "å"].flatMap((x, k) => r.trekk(ÆØÅ[x].filter(q => /^(bær|pære|fjær|lærer|løk|øks|øre|snø|løve|dør|høne|båt|måne|blå|skål|lås|nål|bål)$/.test(q[0])), 2).map(q => [{ f: bilde(q[1], 54) }, k, q])); return { type: "sorter", sp: "Hvilken vokal hører du i ordet?", kurver: ["Æ", "Ø", "Å"], ting: ting.map(t => t.slice(0, 2)), hint: "Si navnet på bildet høyt, og dra ut vokalen.", losning: [{ t: ["æ", "ø", "å"].map((x, k) => `**${x.toUpperCase()}**: ${ting.filter(t => t[1] === k).map(t => t[2][0]).join(", ")}`).join(". ") + ".", f: kasser(["æ", "ø", "å"].map((x, k) => [x.toUpperCase(), ting.filter(t => t[1] === k).map(t => t[2][0])])) }] }; }]);
  },
  rask: r => { const v = r.av(["æ", "ø", "å"]), w = r.av(ÆØÅ[v].filter(x => !x[2] && !x[1].includes(" "))); return { q: `${w[1]} ${w[0].replace(/[æøå]/, "_")}`, svar: /[æøå]/.exec(w[0])[0], feil: [..."æøå"].filter(c => c !== /[æøå]/.exec(w[0])[0]) }; }
});
const BD = { b: L("bil|🚗;ball|⚽;bok|📖;båt|⛵;bie|🐝;buss|🚌;brev|✉️;banan|🍌;bær|🫐|Vi plukker bær i skogen.;bjørn|🐻;bamse|🧸;bål|🔥|Vi tenner et bål.;ballong|🎈;bro|🌉;baby|👶;brød|🍞"), d: L("dør|🚪;due|🕊️|En due er en fugl.;dino|🦖;drage|🐉;drue|🍇;delfin|🐬;diamant|💎;dusj|🚿;dukke|🪆;do|🚽|Jeg må på do.;dame|👩|En dame leser avisa.;dansk|🇩🇰;doktor|🧑‍⚕️;data|💻|Vi spiller på data.") };
ferdighet({
  id: "s1-b-d", fag: "skriving", trinn: 1, kap: "Lytt og skriv", navn: "b eller d?", ikon: "b d", om: "Lær et triks, så blander du dem aldri mer.",
  forklar: () => [
    { t: "b og d ser nesten like ut. De er speilvendt av hverandre, så det er lett å blande dem.", f: ord([["b", "rod"], ["  "], ["d", "bla"]], { s: 84, anim: true }) },
    { t: "**b**: Først pinnen, så magen. Magen peker framover, dit du skriver.", f: skriv("b") },
    { t: "**d**: Først magen, så pinnen. d har rumpa bak!", f: skriv("d") },
    { t: "Triks: På engelsk heter seng **bed**. Ordet ser ut som en seng også! b er enden ved hodet, d er enden ved føttene.", f: F.svg(270, 110, F.tx(60, 84, "b", { s: 96, f: "rod" }) + F.tx(134, 84, "e", { s: 72, f: "graa" }) + F.tx(208, 84, "d", { s: 96, f: "bla" }) + A.flytt(`<text x="136" y="32" font-size="28" text-anchor="middle">😴</text>`, { fra: [0, -34], d: .8, v: .8 }), { alt: "bed som en seng", maks: 300 }) },
    { t: "Lag senga med hendene: Sett knokene mot hverandre, og hold begge tomlene opp. Venstre hånd er b, høyre er d.", f: F.svg(240, 126, `<text x="70" y="62" font-size="58" text-anchor="middle">👍</text><text transform="translate(170 62) scale(-1 1)" font-size="58" text-anchor="middle">👍</text>` + F.tx(70, 114, "b", { s: 42, f: "rod" }) + F.tx(170, 114, "d", { s: 42, f: "bla" }), { alt: "To tomler opp: venstre er b, høyre er d", maks: 260 }) }
  ],
  oppgave(n, r) {
    const c = r.av(["b", "d"]), x = c === "b" ? "d" : "b", w = r.av(BD[c]), los = [{ t: `**${stor(w[0])}** begynner på **${c}**. ${c === "b" ? "Pinnen først, så magen." : "Magen først, så pinnen."}`, f: skriv(c) }];
    const fy = { type: "fyll", sp: "b eller d?", lyd: lydTekst(w), ...uten(w), fig: bilde(w[1]), tekst: `[${c}|${x}]${w[0].slice(1)}`, svar: w[0], hint: "Lag senga med hendene: b er venstre hånd, d er høyre.", losning: los }, korte = BD[c].filter(q => /^(bil|bok|båt|bie|bær|bål|dør|due|dino|drue|do|dame|data|drage|delfin|banan|bamse)$/.test(q[0]));
    const finn = () => { const l = r.av(BD_SETN).split(" "), ren = q => q.replace(/[.,!]/, ""); return { type: "merk", sp: `Trykk på alle ordene som har **${c}** i seg.`, tekst: l.map(q => q.includes(c) ? `[${ren(q)}]` + q.slice(ren(q).length) : q).join(" "), hint: `Magen på ${c} peker ${c === "b" ? "framover" : "bakover"}.`, losning: [{ t: `Ordene med **${c}**: ${l.filter(q => q.includes(c)).map(ren).join(", ")}.`, f: ark([l.map(q => q.includes(c) ? `{rod:${q}}` : q).join(" ")], { s: 17 }) }] }; };
    return nivaa(r, n, [r => r.sjanse(.5) ? spor(c) : fy, r => r.sjanse(.6) ? fy : selv(c, `Skriv en liten **${c}** på egen hånd.`), r => r.sjanse(.5) ? diktat(r.av(korte), { los }) : r.sjanse(.5) ? fy : finn(), r => r.sjanse(.5) ? diktat(r.av(korte), { los, haand: true }) : finn(), r => r.sjanse(.5) ? diktat(r.av(korte), { los }) : finn()]);
  },
  rask: r => { const c = r.av(["b", "d"]), w = r.av(BD[c].filter(x => x[0].length < 7)); return { q: `${w[1]} _${w[0].slice(1)}`, svar: c, feil: c === "b" ? ["d", "p"] : ["b", "p"] }; }
});
const BD_SETN = ["Vi ser en bil og en due på broa.", "Nå danser bestefar med bamsen sin.", "Jeg leser en bok om dyr i bussen.", "Her bor en drage under en stor busk.", "Se, bjørnen spiser bær hele dagen!", "Vi baker brød og boller i dag.", "Nå bjeffer hunden ved døra.", "Jeg fant en bie ved bordet.", "Her mater bonden dyra med brød.", "Vi bader i dypt, blått vann.", "Jeg bærer en bolle ned til bordet.", "Nå sover babyen under dyna."];

/* ---------- Småord, rim og ordkjeder ---------- */
// [ord, to vanlige feil, setning med ___]
const SMAA = L("jeg|jei,jæi|Nå er ___ glad.;og|åg,ogg|Mamma ___ pappa danser.;er|ær,err|Ballen ___ rød.;det|dett,dæ|Er ___ din lue?;en|enn,æn|Jeg har ___ katt.;med|mæ,medd|Bli ___ meg ut.;har|harr,haar|Vi ___ en hund.;ikke|ike,ikk|Jeg vil ___ sove.;hun|hunn,hønn|Nå spiser ___ en pære.;han|hann,hahn|Nå sover ___ godt.;til|till,tel|Vi går ___ skolen.;på|po,paa|Katten sitter ___ stolen.;vi|vii,vy|Nå spiser ___ middag.;du|do,duu|Har ___ en ball?;meg|mæi,megg|Kan du hjelpe ___ litt?;deg|dæi,degg|Jeg liker ___ godt.;skal|skall,skaal|Jeg ___ bade i dag.;vil|vill,vel|Jeg ___ ha en is.;kan|kann,kjan|Fugler ___ fly.;men|menn,mæn|Det er sol, ___ det er kaldt.;var|varr,vaar|I går ___ jeg syk.;ser|sær,serr|Jeg ___ en maur.;hva|va,vha|Vet du ___ jeg heter?;hvem|vem,hvæm|Vet du ___ som roper?;hvor|vor,hvår|Vet du ___ ballen er?;av|avv,aav|Ta ___ deg skoene.;også|åsså,osså|Jeg vil ___ være med.;som|såm,somm|Han er rask ___ en hare.;mye|myye,mie|Vi har ___ mat.;noe|nåe,noje|Vil du ha ___ å drikke?;seg|sæi,segg|Katten vasker ___ selv.");
const EKTE = O("er en hun han skal vil men ser hva du vi hvor med er det har");   // feilskrivningen av disse er et annet ord
const smaaHvorfor = { jeg: "Mange sier «jei», men vi skriver **jeg** med g.", meg: "Mange sier «mei», men vi skriver **meg** med g.", deg: "Mange sier «dei», men vi skriver **deg** med g.", seg: "Mange sier «sei», men vi skriver **seg** med g.", og: "Mange sier «å», men vi skriver **og**.", også: "Mange sier «åsså», men vi skriver **også**.", det: "Vi hører ikke t-en, men vi skriver **det**.", hva: "h-en er stum. Vi skriver den, men sier den ikke.", hvem: "h-en er stum. Vi skriver den, men sier den ikke.", hvor: "h-en er stum. Vi skriver den, men sier den ikke.", med: "Noen sier bare «me», men vi skriver **med**.", er: "Mange sier «ær», men vi skriver **er** med e.", som: "Mange sier «såmm», men vi skriver **som**.", skal: "Bare én l i **skal**. Skall er det rundt et egg.", vil: "Bare én l i **vil**. Vill betyr noe annet.", men: "Bare én n i **men**. Menn er flere enn én mann.", kan: "Bare én n i **kan**." };
ferdighet({
  id: "s1-smaaord", fag: "skriving", trinn: 1, kap: "Små ord og ordlek", navn: "Små ord vi bruker hele tiden", ikon: "og", om: "Jeg, og, er, det, ikke: ord du skriver hver dag.",
  forklar: () => [
    { t: "Noen små ord finnes i nesten hver setning. Kan du dem utenat, går skrivingen som en rakett.", f: F.brikker(["jeg", "og", "er", "det"], { s: 28 }) },
    { t: "Mange av dem skrives **ikke** slik de høres ut. Mange sier «jei», men vi skriver **jeg**.", f: F.svg(290, 84, F.tx(76, 54, "«jei»", { s: 36, f: "graa" }) + A.tegn(F.linje(130, 42, 160, 42, { f: "graa", b: 4 }), .4, .3) + A.inn(ord([["je"], ["g", "rod"]], { s: 44 }).replace("<svg ", `<svg x="165" y="8" width="110" height="66" `), .9), { alt: "Mange sier jei, men vi skriver jeg", maks: 320 }) },
    { t: "Slike ord lærer vi med øynene. **1.** Se på ordet. **2.** Lukk øynene, og se det for deg. **3.** Skriv det. **4.** Sjekk.", f: F.svg(300, 76, ["👀", "🙈", "✍️", "✅"].map((e, i) => A.inn(`<text x="${40 + i * 72}" y="54" font-size="42" text-anchor="middle">${e}</text>`, .2 + i * .6)).join(""), { alt: "Se, lukk øynene, skriv og sjekk", maks: 340 }) },
    { t: "**Jeg, meg, deg** og **seg** er en familie. Alle slutter på **eg**.", f: ord([["j", "bla"], ["eg ", "rod"], ["m", "bla"], ["eg ", "rod"], ["d", "bla"], ["eg ", "rod"], ["s", "bla"], ["eg", "rod"]], { anim: true, s: 34 }) },
    { t: "Vanlig feil: å skrive **og** som å. Når ordet binder to ting sammen, er det **og**.", f: rett("mor å far", "mor og far") }
  ],
  oppgave(n, r) {
    const [o, f, s] = r.av(n < 2 ? SMAA.slice(0, 14) : SMAA), F2 = f.split(","), hel = s.replace("___", o), los = [{ t: smaaHvorfor[o] || `Ordet skrives **${o}**: ${[...o].join(" – ")}.`, f: lyder(o) }, { t: "I setningen:", f: ark([s.replace("___", `{rod:${o}}`)]) }], lyd = `${o}. ${hel} ${o}.`, hint = "Lukk øynene, og se ordet for deg.";
    const lydtekst = s.replace("___", n > 2 ? o[0] + "_".repeat(o.length - 1) : "…"), fy = { type: "fyll", sp: "Hvordan skrives det lille ordet?", lyd: hel, tekst: s.replace("___", `[${o}|${F2.join("|")}]`), hint, losning: los }, va = { type: "valg", sp: "Hvordan skrives ordet du hører?", lyd, lydtekst, svar: o, feil: F2, hint, losning: los };
    return nivaa(r, n, [r => r.sjanse(.5) ? fy : va, r => r.sjanse(.4) ? fy : r.sjanse(.4) ? va : { ...spor(o, `Følg strekene, og lær ordet **${o}**.`), losning: los }, r => r.sjanse(.7) ? diktat([o, "", hel], { lydtekst, los, hint }) : fy,
      r => r.sjanse(.5) ? diktat([o, "", hel], { lydtekst, los, hint, haand: true }) : { type: "fyll", sp: "Skriv ordet som mangler.", lyd: hel, lydtekst, tekst: s.replace("___", `[${o}]`), hint, losning: los },
      r => { if (r.sjanse(.6)) return diktat([o, "", hel], { lydtekst, los, hint }); const l = r.trekk(SMAA.filter(x => !EKTE.includes(x[0])), 4); return { type: "flervalg", sp: "Hvilke ord er skrevet riktig?", riktige: l.slice(0, 2).map(x => x[0]), feil: l.flatMap(x => x[1].split(",").slice(0, 1)), hint: "Se ordet for deg. Ser det rart ut?", losning: l.slice(0, 2).map(x => ({ t: smaaHvorfor[x[0]] || `**${stor(x[0])}** er riktig.`, f: lyder(x[0]) })) }; }]);
  },
  rask: r => { const [o, f, s] = r.av(SMAA.filter(x => x[2].length < 24)); return { q: s.replace("___", "…"), svar: o, feil: f.split(",") }; }
});
const RIM = [L("hus|🏠;mus|🐭;pus|🐱;lus|🐛"), L("is|🍦;ris|🍚;gris|🐷;pris|🏷️"), L("sol|☀️;stol|🪑;fiol|"), L("bil|🚗;pil|🏹;smil|😊;mobil|📱"), L("bok|📖;krok|🪝;klok|🤓"), L("nål|🪡;skål|🥣;bål|🔥;mål|🥅;kål|🥬"), L("rev|🦊;brev|✉️;lev|"), L("kake|🎂;drake|🪁;bake|🧑‍🍳;rake|"), L("rose|🌹;pose|🛍️;hose|"), L("katt|🐱;hatt|🎩;natt|🌃;skatt|💰"), L("sopp|🍄;kopp|☕;hopp|🤸;topp|⛰️"), L("ring|💍;ting|;sving|"), L("hest|🐴;vest|🦺;fest|🎉;gjest|"), L("fisk|🐟;frisk|;disk|"), L("bær|🫐;klær|👕;fjær|🪶;vær|🌦️"), L("snø|❄️;kø|🧍 🧍 🧍;frø|🌱;sjø|🌊"), L("sko|👟;bro|🌉;klo|;to|2"), L("tå|🦶;blå|🔵;stå|🧍;gå|🚶"), L("tre|🌳;kne|🦵;te|🍵;fe|🧚"), L("ball|⚽;fall|;hall|"), L("mann|👨;tann|🦷;vann|💧;brann|🚒"), L("hund|🐶;rund|;stund|"), L("dør|🚪;snør|🌨️;hør|;tør|"), L("måne|🌙;låne|"), L("sekk|🎒;vekk|;trekk|"), L("nei|🙅;vei|🛣️;hei|👋"), L("sang|🎵;gang|;lang|"), L("øre|👂;høre|;kjøre|"), L("båt|⛵;gråt|😭;våt|💦"), L("løk|🧅;søk|🔍;bøk|")];
const rimHale = (x, y) => { let k = 0; while (k < x.length && k < y.length && x[x.length - 1 - k] === y[y.length - 1 - k]) k++; return (k ? x.slice(-k) : x).replace(/^[^aeiouyæøå]+/, ""); };   // den like slutten, fra vokalen: fiol og sol gir «ol»
const RIMB = RIM.map((l, i) => l.map(w => [...w, i])), rimStart = RIMB.flat().filter(w => w[1]);
const ULIK_RIM = [[9, 28], [5, 28], [5, 17], [19, 20], [8, 7], [18, 25], [22, 27], [22, 14], [2, 4], [29, 4], [29, 15], [23, 17], [23, 28], [23, 5], [1, 13], [20, 26]];   // ligner for mye til å stå sammen som feil svar
const ikkeRim = (i, j) => i !== j && !ULIK_RIM.some(([a, b]) => a === i && b === j || a === j && b === i);
ferdighet({
  id: "s1-rim", fag: "skriving", trinn: 1, kap: "Små ord og ordlek", navn: "Rim", ikon: "🎵", om: "Finn og skriv ord som rimer.",
  forklar: () => [
    { t: "To ord rimer når de **slutter likt**: hus – mus. Hør på slutten!", f: F.svg(300, 124, F.tx(40, 50, "h", { s: 44, f: "bla" }) + F.tx(92, 50, "us", { s: 44, f: "rod" }) + F.tx(40, 108, "m", { s: 44, f: "gronn" }) + F.tx(92, 108, "us", { s: 44, f: "rod" }) + A.inn(`<text x="190" y="52" font-size="44" text-anchor="middle">🏠</text>`, .4) + A.inn(`<text x="190" y="110" font-size="44" text-anchor="middle">🐭</text>`, .9), { alt: "hus og mus", maks: 320 }) },
    { t: "Rim hjelper deg å stave. Kan du skrive **hus**, kan du bytte den første bokstaven og skrive **mus** også.", f: bytt("hus", "mus") },
    { t: "Slik gjør du: Ta bort begynnelsen, fra start til vokalen. Er resten lik? Da rimer det.", f: F.svg(300, 90, A.flytt(F.tx(60, 58, "k", { s: 46, f: "graa" }), { til: [-26, -22], d: .5, v: .6 }) + F.tx(108, 58, "att", { s: 46, f: "rod" }) + A.flytt(F.tx(188, 58, "h", { s: 46, f: "graa" }), { til: [-14, -22], d: .9, v: .6 }) + F.tx(238, 58, "att", { s: 46, f: "rod" }), { alt: "katt og hatt", maks: 330 }) },
    { t: "Pass på: **sol** og **sau** begynner likt, men de rimer ikke. Rim handler om slutten.", f: kasser([["rimer på sol", ["stol", "fiol"]], ["rimer ikke", ["sau", "måne"]]]) }
  ],
  oppgave(n, r) {
    const a = r.av(rimStart), i = a[2], fam = RIM[i].filter(w => w[0] !== a[0]), b = r.av(fam), feil = k => r.trekk(RIM.map((_, j) => j).filter(j => ikkeRim(i, j)), k).map(j => r.av(RIM[j])[0]), slutt = rimHale(a[0], b[0]), los = [{ t: `**${stor(a[0])}** og **${b[0]}** slutter likt: **-${slutt}**.`, f: ord([[a[0].slice(0, a[0].length - slutt.length)], [slutt, "rod"], ["  "], [b[0].slice(0, b[0].length - slutt.length)], [slutt, "rod"]], { anim: true, s: 40 }) }], hint = "Hør på slutten av ordet.";
    const va = k => ({ type: "valg", sp: `Hva rimer på **${a[0]}**?`, fig: bilde(a[1], 64), svar: b[0], feil: feil(k), hint, losning: los });
    const enkel = fam.filter(w => w[1]);
    if (n >= 3 && enkel.length && r.sjanse(.55)) { const q = r.av(enkel), slutt = rimHale(a[0], q[0]); return { type: r.sjanse(.4) && n > 3 ? "haand" : "tekst", sp: `Skriv ordet på bildet. Det rimer på **${a[0]}**.`, lyd: q[0], fig: bilde(q[1]), ord: q[0], svar: q[0], hint: slutt === q[0] ? "Hør på slutten av ordet det rimer på." : `Slutten er lik: -${slutt}.`, losning: [{ t: `**${stor(q[0])}** rimer på **${a[0]}**. Begge slutter på **-${slutt}**.`, f: ord([[a[0].slice(0, a[0].length - slutt.length)], [slutt, "rod"], ["  "], [q[0].slice(0, q[0].length - slutt.length)], [slutt, "rod"]], { anim: true, s: 40 }) }] }; }
    if (n === 1) return va(2); if (n === 2 && r.sjanse(.5)) return va(3);
    const l = []; r.bland(RIM.map((_, j) => j)).forEach(j => { if (l.length < (n < 4 ? 3 : 4) && l.every(k => ikkeRim(j, k))) l.push(j); });
    if (r.sjanse(.6)) { const p = l.map(j => r.trekk(RIM[j], 2).map(w => w[0])); return { type: "par", sp: "Finn ordene som rimer.", par: p, hint, losning: [{ t: "Disse slutter likt:", f: tab([["ord", "rimer på"], ...p]) }] }; }
    const [j, k] = l, ta = x => r.trekk(RIM[x], 3).map(w => w[0]), A1 = ta(j), B1 = ta(k); return { type: "sorter", sp: "Hva rimer ordet på?", kurver: [A1[0], B1[0]], ting: [...A1.slice(1).map(x => [x, 0]), ...B1.slice(1).map(x => [x, 1])], hint, losning: [{ t: `${stor(A1.join(", "))} rimer. ${stor(B1.join(", "))} rimer.`, f: kasser([[A1[0], A1.slice(1)], [B1[0], B1.slice(1)]]) }] };
  },
  rask: r => { const a = r.av(rimStart), i = a[2]; return { q: `rimer på ${a[0]}`, svar: r.av(RIM[i].filter(w => w[0] !== a[0]))[0], feil: r.trekk(RIM.map((_, j) => j).filter(j => ikkeRim(i, j)), 2).map(j => r.av(RIM[j])[0]) }; }
});
// Kjeder der bare én bokstav byttes for hvert ord
const KJEDER = ["to ro bo by sy så gå få på", "sol sal sau tau tak sak sag dag lag lam lim", "mus hus lus lys lyn", "bil pil sil sal", "ris vis vil", "rev lev løv løk lek les", "dør dyr syr sur bur bær", "tør tur tut", "hai hei nei vei", "katt hatt natt nøtt", "mann vann tann tenn penn", "ball fall full gull null", "hest fest vest best rest rist", "topp kopp hopp sopp", "hare hale male måle måne måke", "bok bak tak tau", "rose pose kose", "kake bake rake", "fot rot rop", "mat fat fot", "hus hos", "lås lys", "hår har", "bål mål nål"].map(O);
const KBILDE = Object.fromEntries([...ORD2, ...ORD3, ...ORD4].filter(w => w[1].length > 1).map(w => [w[0], w[1]]).concat(L("tak|🏠;tann|🦷;vann|💧;katt|🐱;hatt|🎩;natt|🌃;nøtt|🥜;penn|🖊️;mann|👨;ball|⚽;gull|🥇;topp|⛰️;kopp|☕;sopp|🍄;hopp|🤸;fest|🎉;nei|🙅;hei|👋;vei|🛣️;bur|🐹;dyr|🐾;lyn|⚡;null|0;bål|🔥;mål|🥅")));
const KSETN = Object.fromEntries(L("sal|Vi danset i en stor sal.;tak|Fuglen satt på et tak.;sak|Det var en vanskelig sak.;dag|I dag er en fin dag.;lag|Vi er på samme lag.;lam|Et lam sier bæ.;lim|Vi klistrer med lim.;så|Først spiste vi, så lekte vi.;sy|Jeg kan sy en knapp.;by|Oslo er en by.;bo|Hvor vil du bo?;gå|Vi skal gå hjem.;få|Kan jeg få litt melk?;på|Ta på deg lua.;ro|Vi kan ro en båt.;hus|Vi bygger et hus.;lus|Hun fant en lus i håret.;lys|Tenn et lys.;lyn|Vi så et lyn.;pil|Det er tegnet en pil på skiltet.;sil|Vann renner gjennom en sil.;vis|En vis ugle er klok.;vil|Jeg vil ha is.;lev|Lev lenge!;løv|Trærne har grønt løv.;løk|Jeg skjærer en løk.;lek|Vi har en morsom lek.;les|Les boka!;dyr|En katt er et dyr.;syr|Bestefar syr en kjole.;sur|Sitronen er sur.;bur|Hamsteren bor i et bur.;bær|Vi plukket bær.;tur|Vi går en tur.;tut|Bilen sa tut!;hei|Hei på deg!;nei|Nei, jeg vil ikke!;vei|Bilen står på en vei.;hatt|Han har en svart hatt.;natt|I natt sov jeg godt.;nøtt|Ekornet fant en nøtt.;vann|Jeg drikker vann.;tann|Jeg mistet en tann.;tenn|Tenn lyset!;penn|Jeg skriver med en penn.;fall|Det var et høyt fall.;full|Koppen er full.;gull|Ringen er av gull.;null|Tre, to, en, null!;fest|Vi skal ha en fest.;vest|Jeg har på en gul vest.;best|Is er best.;rest|Det var en liten rest igjen.;rist|Rist på flaska!;kopp|En kopp med te.;hopp|Det var et langt hopp.;sopp|I skogen fant vi en sopp.;hale|Reven har en lang hale.;male|Vi skal male et bilde.;måle|Vi skal måle hvor lang du er.;måne|I natt ser vi en rund måne.;måke|En måke spiste isen.;bak|Stå bak meg!;tau|Vi drar i et tau.;pose|Jeg bærer en pose.;kose|Katten vil kose.;bake|Vi skal bake brød.;rake|Vi skal rake løv.;rot|Treet har en stor rot.;rop|Jeg hørte et rop.;fat|Kaka ligger på et fat.;fot|Jeg har en stor tå på hver fot.;hos|Jeg er hos en venn.;lys|Tenn et lys.;har|Jeg har en hund.;mål|Hun skjøt, og det ble mål!;nål|Jeg syr med en nål.;sau|En sau sier bæ.;sag|Vi sager med en sag."));
// Fire ord på rad der bare én rekkefølge er mulig når det første ordet er gitt.
const nabo = (a, b) => a.length === b.length && [...a].filter((c, i) => c !== b[i]).length === 1;
const KJEDE4 = KJEDER.flatMap(k => k.slice(3).map((_, i) => k.slice(i, i + 4))).filter(([a, ...x]) => ["012", "021", "102", "120", "201", "210"].filter(p => nabo(a, x[p[0]]) && nabo(x[p[0]], x[p[1]]) && nabo(x[p[1]], x[p[2]])).length === 1);
const KPAR = KJEDER.flatMap(k => k.slice(1).map((b, i) => [k[i], b])).filter(([, b]) => KSETN[b]);
ferdighet({
  id: "s1-ordkjede", fag: "skriving", trinn: 1, kap: "Små ord og ordlek", navn: "Ordkjede: bytt én bokstav", ikon: "🔗", om: "Sol blir sal, og sal blir sau. Bytt én bokstav om gangen.",
  forklar: () => [
    { t: "Hvis du bytter én eneste bokstav, kan du få et helt nytt ord. Det er nesten som trylling!", f: bytt("sol", "sal") },
    { t: "Først må du finne ut **hvor** lyden er ny: først, i midten eller til slutt. Her er den til slutt.", f: bytt("sal", "sau") },
    { t: "Så bytter du bare den bokstaven. Resten står stille.", f: bytt("sau", "tau") },
    { t: "Slik blir det en lang kjede: sol – sal – sau – tau – tak.", f: F.brikker(["sol", "sal", "sau", "tau", "tak"], { s: 22 }) },
    { t: "Triks: Si begge ordene sakte etter hverandre. Kjenn etter når munnen gjør noe nytt.", f: bytt("katt", "hatt") }
  ],
  oppgave(n, r) {
    const [a, b] = r.av(KPAR.filter(p => n > 2 || p[1].length < 4)), i = [...b].findIndex((c, j) => c !== a[j]), hvor = i === 0 ? "først" : i === b.length - 1 ? "til slutt" : "inni ordet", los = [{ t: `Den nye lyden er **${hvor}**. **${a[i]}** blir til **${b[i]}**: ${a} – **${b}**.`, f: bytt(a, b) }], lyd = `${b}. ${KSETN[b]}`, fig = KBILDE[b] ? bilde(KBILDE[b], 64) : undefined, lydtekst = KSETN[b].replace(new RegExp(`(^|[^a-zæøå])${b}(?![a-zæøå])`, "gi"), "$1…");
    const skr = haand => ({ type: haand ? "haand" : "tekst", sp: `Her står **${a}**. Bytt én bokstav, så det blir ordet du hører.`, lyd, lydtekst, fig, ord: b, svar: b, hint: `Den nye lyden er ${hvor}.`, losning: los, hvis: { [a]: "Det er det gamle ordet. Bytt én bokstav." } });
    return nivaa(r, n, [
      r => ({ type: "valg", sp: `Her står **${a}**. Hvilken bokstav må vi bytte for å få ordet du hører?`, lyd, lydtekst, fig: F.brikker([...a]), valg: [...a].map((c, j) => c + (([...a].filter(x => x === c).length > 1) ? ` (nummer ${j + 1})` : "")), svar: a[i] + ([...a].filter(x => x === a[i]).length > 1 ? ` (nummer ${i + 1})` : ""), hint: "Si begge ordene sakte.", losning: los }),
      r => r.sjanse(.4) ? skr(true) : { type: "fyll", sp: `**${stor(a)}** skal bli til ordet du hører. Hvilken bokstav er ny?`, lyd, lydtekst, fig, tekst: b.slice(0, i) + `[${[b[i], ...[a[i], ...andre(b[i], r, 2, x => daarlig(b, i, x))].filter(c => c !== b[i]).slice(0, 2)].filter((x, k, l) => l.indexOf(x) === k).join("|")}]` + b.slice(i + 1), svar: b, hint: `Den nye lyden er ${hvor}.`, losning: los },
      r => skr(false), r => skr(r.sjanse(.4)),
      r => { if (r.sjanse(.5)) return skr(false); const d = r.av(KJEDE4); return { type: "rekke", sp: `Lag en ordkjede. Start med **${d[0]}**. Bare én bokstav byttes hver gang.`, svar: d, liggende: true, hint: "Hvilket ord ligner mest på det forrige?", losning: d.slice(1).map((x, j) => ({ t: `${stor(d[j])} – **${x}**.`, f: bytt(d[j], x) })) }; }
    ]);
  }
});

/* ---------- Setninger ---------- */
const SETN = ["Jeg har is.", "Vi leker ute.", "Sola er gul.", "Bilen er rød.", "Kua spiser gress.", "Katten sover.", "Hunden løper fort.", "Fisken kan svømme.", "Ballen er rund.", "Musa spiser ost.", "Det er kaldt.", "Jeg liker pannekaker.", "Vi skal på tur.", "Katten sitter i treet.", "Jeg ser en rev.", "Bestemor baker en kake.", "Det er en løve.", "Den lille musa er redd.", "Jeg har en ny sykkel.", "Snømannen har en rød lue.", "Vi bader i sjøen.", "Reven bor i skogen.", "Jeg liker å spise is.", "Bamsen min er brun.", "Fuglen lager et reir.", "Månen lyser om natta.", "Vi bygger en hytte av snø.", "Ekornet gjemmer en nøtt.", "Broren min spiller gitar.", "Jeg tegner en stor drage.", "Toget kjører inn i tunnelen.", "Vi plukker blåbær i skogen.", "Raketten flyr til månen.", "Læreren leser en bok for oss.", "Den gamle bilen vil ikke starte.", "I dag skal vi bake boller.", "Søsteren min har mistet en tann.",
  "Vi spiser brød.", "Kaka er god.", "Sauen har ull.", "Toget går nå.", "Jeg har votter.", "Huset er stort.", "Apen spiser banan.", "Isen er kald.", "Vi har fri.", "Mamma leser avisa.", "Pappa lager suppe.", "Frosken kan hoppe.", "Boka er tung.", "Trollet er trøtt.", "Vi synger høyt.",
  "Geita hopper over bekken.", "Sneglen går veldig sakte.", "Jeg drikker varm kakao.", "Vi finner en hule.", "Bjørnen sover i hiet.", "Jenta spiller på trommer.", "Gutten sparker en ball.", "Ugla sitter helt stille.", "Løvene ligger i skyggen.", "Klokka er snart åtte.", "Det regner på taket.", "Valpen tygger på skoen.", "Suppa er altfor varm.", "Bestefar har hvitt skjegg.", "Edderkoppen spinner et nett.",
  "Nå er det din tur.", "Vi låner bøker på biblioteket.", "Pingvinen sklir på den glatte isen.", "Etter skolen skal jeg bade.", "Katten min liker ikke vann.", "På lørdag kommer bestemor på besøk.", "Vi så en stor elg i skogen.", "Hunden graver et dypt hull i hagen.", "Lillesøster kan telle til hundre.", "Den røde ballongen fløy høyt opp.", "Jeg tegner et kart over øya.", "Storebror hjelper meg med leksene.", "Vi griller pølser på bålet.", "Kampen begynner klokka fem i dag."];
const SPORS = ["Har du en hund?", "Hva heter du?", "Hvor er lua mi?", "Kan du svømme?", "Hvem er det?", "Er du sulten?", "Hvor bor du?", "Vil du leke med meg?", "Hva er klokka?", "Har du sett katten min?", "Når skal vi spise?", "Liker du fisk?", "Hvem har spist kaka?", "Kan jeg få litt vann?", "Hvor mange epler har du?", "Hva heter hunden din?", "Skal vi bade i dag?", "Hvor gammel er du?", "Er det din ball?", "Hvorfor gråter babyen?", "Kan dere høre meg?", "Vil du ha en is?",
  "Hvor er du?", "Har dere is?", "Er det langt?", "Kan katter svømme?", "Hvem vant kampen?", "Når kommer bestemor?", "Vil dere være med?", "Hva spiser du?", "Ser du månen?", "Hvorfor er himmelen blå?", "Hvilken farge liker du best?", "Har du vært på sirkus?", "Skal vi bygge en hytte?", "Når åpner biblioteket?", "Hvor bor isbjørnen?", "Hvem vil ha den siste bollen?", "Kan du hjelpe meg litt?", "Hva lukter så godt?", "Har du mistet en tann?", "Hvor lang er en slange?", "Får jeg låne sykkelen din?", "Hvem bor i det huset?"];
const ordene = s => s.replace(/[.?!]/g, "").split(" ");
ferdighet({
  id: "s1-mellomrom", fag: "skriving", trinn: 1, kap: "Setninger", navn: "Mellomrom mellom ordene", ikon: "␣", om: "Hvert ord trenger litt luft rundt seg.",
  forklar: () => [
    { t: "Når vi snakker, renner ordene sammen. Når vi skriver, må det være **luft** mellom dem.", f: ark(["Jeghartoepler", "Jeg har to epler"], { d: 1.2 }) },
    { t: "Hvorfor? Øynene til den som leser, må se hvor ett ord slutter og det neste begynner.", f: setn("Jeg har to epler") },
    { t: "Triks: Legg pekefingeren etter ordet når du skriver for hånd. Fingeren viser hvor stort mellomrommet skal være.", f: F.svg(300, 84, F.tx(60, 54, "Vi", { s: 42 }) + A.inn(`<text x="116" y="62" font-size="42" text-anchor="middle">☝️</text>`, .6) + A.inn(F.tx(210, 54, "leker", { s: 42 }), 1.2), { alt: "Vi, finger, leker", maks: 330 }) },
    { t: "Usikker på hvor ordet slutter? Si setningen med ett klapp for hvert ord.", f: F.svg(300, 84, ["Jeg", "har", "is"].map((w, i) => A.inn(F.tx(56 + i * 94, 74, w, { s: 28 }) + `<text x="${56 + i * 94}" y="36" font-size="30" text-anchor="middle">👏</text>`, .3 + i * .7)).join(""), { alt: "Tre klapp: Jeg har is", maks: 330 }) },
    { t: "Ikke del et ord i to! **Katten** er ett ord, selv om det har to stavelser.", f: rett("Kat ten sover.", "Katten sover.", 22) }
  ],
  oppgave(n, r) {
    const s = r.av(SETN.filter(x => { const k = ordene(x).length; return n < 3 ? k > 2 && k < 5 : k > 3; })), o = ordene(s), i = r.hel(0, o.length - 2), slaa = (l, j) => [...l.slice(0, j), l[j] + l[j + 1], ...l.slice(j + 2)].join(" "), los = [{ t: `Ett klapp for hvert ord. Her er det ${tallord(o.length)} ord.`, f: setn(o.join(" ")) }], hint = "Klapp ett klapp for hvert ord.";
    if (n === 1 || n === 2 && r.sjanse(.4)) { const lang = o.findIndex(x => x.length > 4), del = lang >= 0 ? s.replace(o[lang], o[lang].slice(0, /^(fis|lik)/i.test(o[lang]) ? 4 : 3) + " " + o[lang].slice(/^(fis|lik)/i.test(o[lang]) ? 4 : 3)) : s.replace(/ /g, ""); return { type: "valg", sp: "Hvilken har riktige mellomrom?", lyd: s, svar: s, feil: [slaa(s.split(" "), i), del], hint, losning: los }; }
    if (n === 2 || n > 3 && r.sjanse(.25)) return { type: "tall", trinn: 1, sp: `Hvor mange ord er det i setningen?\n*${n > 3 ? s.replace(/ /g, "") : s}*`, les: "Hvor mange ord er det i setningen? " + s, svar: o.length, hint, losning: los };
    const start = n === 3 ? slaa(s.split(" "), i) : s.replace(/ /g, ""); return { type: "tekst", sp: n === 3 ? "Et mellomrom er borte. Rett setningen." : "Alle mellomrommene er borte! Rett setningen.", lyd: s, start, svar: s, hint, losning: los };
  }
});
ferdighet({
  id: "s1-bygg-setning", fag: "skriving", trinn: 1, kap: "Setninger", navn: "Bygg setninger av ord", ikon: "🧩", om: "Sett ordene i en rekkefølge som gir mening.",
  forklar: () => [
    { t: "En setning er en hel tanke. Den forteller **hvem** og **hva som skjer**.", f: setn("Hunden løper.", ["rod", "bla"], { s: 28 }) },
    { t: "Ordene må stå i riktig rekkefølge. «Leker ute vi» gir ingen mening.", f: F.svg(300, 70, ["Vi", "leker", "ute."].map((w, i) => A.flytt(F.tx(50 + i * 100, 44, w, { s: 26, f: FREK[i] }), { fra: [[200, 0], [-60, -24], [-100, 24]][i], d: .5, v: 1 })).join(""), { alt: "Vi leker ute.", maks: 330 }) },
    { t: "Triks 1: Let etter ordet med **stor bokstav**. Det kommer først.", f: setn("Vi leker ute.", ["rod", "graa", "graa"], { s: 26 }) },
    { t: "Triks 2: Let etter ordet med **punktum** eller spørsmålstegn. Det kommer sist.", f: setn("Vi leker ute.", ["graa", "graa", "rod"], { s: 26 }) },
    { t: "Les hele setningen høyt når du er ferdig. Høres den riktig ut?", f: boble("Vi leker ute.", "👧") }
  ],
  oppgave(n, r) {
    const l = [...SETN, ...SPORS], w = r.av(l.filter(x => { const k = ordene(x).length; return k > 1 && (n === 1 ? k === 3 : n === 2 ? k === 3 || k === 4 && x.endsWith(".") : n === 3 ? k === 4 : n === 4 ? k === 5 || k === 4 && x.endsWith("?") : k > 4); })), b = w.split(" ");
    const los = [{ t: `Først **${b[0]}**, for det har stor bokstav. Sist **${b[b.length - 1]}**, for der står tegnet.`, f: setn(w, b.map((_, i) => i === 0 || i === b.length - 1 ? "rod" : "bla")) }], v = r.tall();
    if (v < (n < 3 ? .3 : .2)) { const u = ordene(w), t = w.slice(-1), lag = l => stor(l.map(liten).join(" ")) + t, feil = [lag([u[0], ...u.slice(2), u[1]]), lag(t === "?" && !/^hv|^når/i.test(u[0]) ? [...u.slice(1), u[0]] : u.length > 3 && /^(min|lille|gamle|røde)$/.test(u[1]) ? [u[1], u[0], ...u.slice(2)] : [u[2], u[0], u[1], ...u.slice(3)])]; return { type: "valg", sp: "Hvilken setning har ordene i riktig rekkefølge?", svar: w, feil, hint: "Les hver setning høyt. Hvilken høres riktig ut?", losning: los }; }
    if (v < (n < 3 ? .5 : .35)) { const [e, , x] = r.av(SCENER), xb = x.split(" "); return { type: "bygg", sp: "Bygg en setning som passer til bildet.", fig: bilde(e, 64), svar: xb, skille: " ", ekstra: n < 3 ? [] : [["Sokken", "Tannen", "Klokka"][r.hel(0, 2)]], hint: "Hvem er det? Begynn der.", losning: [{ t: `**${x}**`, f: setn(x) }] }; }
    if (n > 2 && v < .55 && !/ og /.test(w)) { const til = u => !b.some(q => q.toLowerCase().replace(/\W/g, "") === u), ek = til("hvem") && r.sjanse(.5) ? "hvem" : "og"; return { type: "bygg", sp: "Lag en setning. **Ett ord er til overs.**", svar: b, skille: " ", ekstra: [ek], hint: "Stor bokstav først. Tegnet til slutt. Hvilket ord passer ikke inn?", losning: [...los, { t: `Ordet **${ek}** var til overs.` }] }; }
    return { type: "bygg", sp: n < 3 ? "Bygg setningen du hører." : "Lag en setning av alle ordene.", lyd: n < 3 ? w : undefined, lydtekst: n < 3 ? "Lag en setning av alle ordene. Ordet med stor bokstav kommer først." : undefined, svar: b, skille: " ", hint: "Stor bokstav først. Tegnet til slutt.", losning: los };
  }
});
const TOSETN = ["Vi har en hund.|Den heter Tass.", "Jeg er sulten.|Kan vi spise nå?", "Se på månen!|Den er helt rund.", "Det regner ute.|Vi tar på støvler.", "Reven er rød.|Den bor i skogen.", "I dag er det mandag.|Vi skal på skolen.", "Katten er borte.|Hvor kan den være?", "Vi bakte kake.|Den smakte godt.", "Lillebror gråter.|Han falt på isen.", "Jeg har en ny bok.|Den handler om haier.", "Toget kommer.|Vi må løpe!", "Ute er det snø.|Vi lager en snømann.", "Fuglen synger.|Den sitter i treet.", "Bestefar er snill.|Han leser for meg.", "Vi fant en krabbe.|Den hadde bare én klo.", "Jeg kan sykle.|Kan du?", "Isen er god.|Den smaker jordbær.", "Vi er på stranda.|Vannet er kaldt.", "Bussen er full.|Vi må stå.", "Musa er redd.|Den gjemmer seg.", "Jeg har mistet en tann.|Den lå i eplet.", "Omar har en drage.|Den flyr høyt.", "Klokka er sju.|Jeg må stå opp.", "Døra er åpen.|Det kommer kald luft inn.", "Nora tegner.|Hun bruker mange farger.", "Skoene er våte.|Jeg hoppet i en dam.", "Det er mørkt ute.|Vi tenner et lys.", "Bjørnen sover.|Den våkner til våren.", "Vi baker boller.|Det lukter så godt.", "Broren min er stor.|Han går i femte klasse."].map(s => s.split("|"));
ferdighet({
  id: "s1-stor-punktum", fag: "skriving", trinn: 1, kap: "Setninger", navn: "Stor bokstav og punktum", ikon: "A.", om: "Stor bokstav først, punktum til slutt.",
  forklar: () => [
    { t: "En setning er som en togtur. Den trenger en **start** og en **stopp**.", f: F.svg(310, 96, `<path d="M10 74h290" stroke="var(--ink)" stroke-width="4"/>` + A.flytt(`<text x="50" y="70" font-size="40" text-anchor="middle">🚂</text>`, { til: [180, 0], d: .5, v: 1.8 }) + F.tx(38, 24, "Start", { s: 17, f: "gronn" }) + F.tx(268, 24, "Stopp", { s: 17, f: "rod" }) + `<circle cx="284" cy="60" r="9" fill="${FARGE.rod}"/>`, { alt: "Et tog fra start til stopp", maks: 340 }) },
    { t: "**Starten** er en stor bokstav. Den sier: Her begynner noe nytt!", f: ark(["{rod:K}atten sover."]) },
    { t: "**Stoppen** er et punktum. Da tar vi en liten pause når vi leser.", f: ark(["Katten sover{rod:.}"]) },
    { t: "Uten punktum krasjer setningene i hverandre. Da blir det vanskelig å lese.", f: ark(["Vi har en hund den er brun", "Vi har en hund{gronn:. D}en er brun{gronn:.}"], { s: 16, d: 1.2 }) },
    { t: "Vanlig feil: stor bokstav midt i setningen. Den store bokstaven skal bare stå først, og i navn.", f: rett("Vi Leker ute.", "Vi leker ute.", 22) }
  ],
  oppgave(n, r) {
    const s = r.av(SETN), uten = s.slice(0, -1), los = [{ t: `Stor **${s[0]}** først, og punktum til slutt.`, f: ark([`{rod:${s[0]}}${uten.slice(1)}{rod:.}`]) }], hint = "Se på den første bokstaven og på slutten.", midt = ordene(s).map((w, i) => i === 1 ? stor(w) : w).join(" ") + ".";
    const va = { type: "valg", sp: "Hvilken setning er skrevet riktig?", svar: s, feil: n < 2 ? [liten(s), uten] : [liten(uten), uten, liten(midt)], hint, losning: los };
    if (n === 1 || n === 2 && r.sjanse(.4)) return va;
    if (n === 2) { const [w, ...rest] = ordene(s); return { type: "fyll", sp: "Velg riktig start og slutt.", tekst: `[${w}|${liten(w)}] ${rest.join(" ")}[.|,|-]`, svar: s, hint, losning: los }; }
    if (r.sjanse(.35)) { const [a, b] = r.av(TOSETN), w = b.split(" ")[0].replace(/\W+$/, ""); return { type: "merk", sp: "Ett ord mangler stor bokstav. Finn det.", tekst: `${a} [${liten(w)}]${b.slice(w.length)}`, hint: "Hva kommer rett etter det første punktumet eller tegnet?", losning: [{ t: `Etter tegnet begynner en ny setning. Da må **${w}** ha stor bokstav.`, f: ark([a, `{rod:${w[0]}}${b.slice(1)}`]) }] }; }
    if (n < 5) return { type: "tekst", noye: true, sp: "Rett setningen.", start: r.sjanse(.6) ? liten(uten) : r.sjanse(.5) ? liten(s) : uten, svar: s, hint, losning: los };
    const [a, b] = r.av(TOSETN.filter(t => /\.$/.test(t[0]) && /\.$/.test(t[1]))); return { type: "tekst", noye: true, sp: "Her er det to setninger. Rett dem.", start: liten(a.slice(0, -1)) + " " + liten(b.slice(0, -1)), svar: `${a} ${b}`, hint: "Hvor er den første tanken ferdig?", losning: [{ t: "Finn stedet der én tanke er ferdig. Sett punktum, og start med stor bokstav igjen.", f: ark([`{rod:${a[0]}}${a.slice(1, -1)}{rod:.}`, `{rod:${b[0]}}${b.slice(1, -1)}{rod:.}`]) }] };
  }
});
const SVARPAR = L("Hvor er Mons?|Han er i hagen.;Har du fri i dag?|Ja, det er lørdag.;Hvem banker på?|Det er naboen.;Skal vi spille?|Ja, gjerne.;Hva leter du etter?|Jeg leter etter lua mi.;Når spiser vi?|Vi spiser klokka fem.;Er du trøtt?|Nei, jeg er lys våken.;Kan jeg få en bolle?|Ta så mange du vil.;Hvor gammel er skilpadda?|Den er hundre år.;Hvem har vunnet?|Vi vet det ikke ennå.;Liker du suppe?|Bare tomatsuppe.;Hvorfor ler du?|Bamsen har på seg brillene dine.");
const OMGJOR = L("Du har en hund.|Har du en hund?;Du kan svømme.|Kan du svømme?;Du liker fisk.|Liker du fisk?;Det er kaldt.|Er det kaldt?;Han er syk.|Er han syk?;Vi skal bade.|Skal vi bade?;Dere har spist.|Har dere spist?;Hun bor her.|Bor hun her?;Det er langt.|Er det langt?;Du vil leke.|Vil du leke?;De skal hjem.|Skal de hjem?;Katten er borte.|Er katten borte?;Bussen kommer nå.|Kommer bussen nå?;Hun leser bok.|Leser hun bok?;Du kan hoppe høyt.|Kan du hoppe høyt?;Isen er tykk.|Er isen tykk?;Du har en bror.|Har du en bror?;Hun er lærer.|Er hun lærer?;Det snør ute.|Snør det ute?;Han vil ha mer.|Vil han ha mer?;Vi må gå nå.|Må vi gå nå?;Du ser månen.|Ser du månen?;Dere bor her.|Bor dere her?;Mamma er hjemme.|Er mamma hjemme?;Toget er sent.|Er toget sent?;Du kan lese.|Kan du lese?;Ballen er min.|Er ballen min?;De har en hund.|Har de en hund?;Vi får is.|Får vi is?;Du er klar.|Er du klar?;Han kommer i morgen.|Kommer han i morgen?;Boka er morsom.|Er boka morsom?;Du drikker melk.|Drikker du melk?;Hun kan danse.|Kan hun danse?");
ferdighet({
  id: "s1-sporsmal", fag: "skriving", trinn: 1, kap: "Setninger", navn: "Spørsmålstegn", ikon: "?", om: "Når du spør om noe, slutter setningen med ?",
  forklar: () => [
    { t: "Når vi **spør**, vil vi ha et svar. Da bytter vi ut punktumet med et **spørsmålstegn**.", f: boble("Hva heter du?", "🙋") },
    { t: "Tegnet ser ut som et øre med en prikk under. Det lytter etter svaret!", f: skriv("?") },
    { t: "Mange spørsmål begynner med et spørreord: **hva, hvem, hvor, når, hvorfor**.", f: F.brikker(["Hva", "Hvem", "Hvor", "Når"], { s: 26 }) },
    { t: "Andre begynner med det man gjør: **Kan** du hoppe? **Har** du en hund?", f: ark(["Du {bla:kan} hoppe.", "{rod:Kan} du hoppe{rod:?}"], { d: 1.2 }) },
    { t: "Triks: Kan noen svare på setningen? Da er det et spørsmål.", f: F.svg(300, 86, `<text x="40" y="60" font-size="44" text-anchor="middle">🙋</text><text x="262" y="60" font-size="44" text-anchor="middle">🙂</text>` + A.inn(F.tx(68, 34, "Er du sulten?", { s: 19, f: "rod", a: "start" }), .3) + A.inn(F.tx(214, 66, "Ja!", { s: 20, f: "gronn" }), 1.3), { alt: "Er du sulten? Ja!", maks: 340 }) }
  ],
  oppgave(n, r) {
    const er = r.sjanse(.6), s = r.av(er ? SPORS : SETN), t = s.slice(-1), los = [{ t: er ? "Her vil noen ha et svar. Det er et spørsmål, og da skriver vi **?**" : "Her blir noe fortalt. Ingen venter på et svar. Da skriver vi **punktum**.", f: ark([s.slice(0, -1) + `{rod:${t}}`]) }], hint = "Kan du svare på det?";
    if (n === 1 || n === 2 && r.sjanse(.5) || n === 3 && r.sjanse(.3)) return { type: "fyll", sp: "Punktum eller spørsmålstegn?", lyd: s, tekst: s.slice(0, -1) + `[${t}|${t === "?" ? "." : "?"}]`, svar: s, hint, losning: los };
    if (n < 4 && r.sjanse(.5)) { const a = r.trekk(SPORS, n), b = r.trekk(SETN, n === 2 ? 2 : 2), ren = x => x.slice(0, -1); return { type: "sorter", sp: "Hvilket tegn mangler?", kurver: ["?", "."], ting: [...a.map(x => [ren(x), 0]), ...b.map(x => [ren(x), 1])], hint, losning: [{ t: "Spørsmålene er: " + a.join(" ") + " De andre forteller noe.", f: ark(a, { s: 16 }) }] }; }
    if (n < 4) { const v = r.av(["Hva|en ting", "Hvem|en person", "Hvor|et sted", "Når|en tid"].map(x => x.split("|"))), sp = { Hva: ["___ ligger på bordet?", "___ har du i sekken?", "___ skal vi spise?"], Hvem: ["___ er læreren din?", "___ har tatt ballen min?", "___ vil du leke med?"], Hvor: ["___ bor du?", "___ er skoene mine?", "___ ligger skolen?"], Når: ["___ begynner filmen?", "___ har du bursdag?", "___ skal du legge deg?"] }[v[0]], q = r.av(sp), svarp = { "___ ligger på bordet?": "En bok.", "___ har du i sekken?": "En matboks.", "___ skal vi spise?": "Fisk.", "___ er læreren din?": "Det er Kari.", "___ har tatt ballen min?": "Det var Omar.", "___ vil du leke med?": "Med Aisha.", "___ bor du?": "I et gult hus.", "___ er skoene mine?": "Under senga.", "___ ligger skolen?": "Ved butikken.", "___ begynner filmen?": "Klokka seks.", "___ har du bursdag?": "I mai.", "___ skal du legge deg?": "Klokka åtte." }[q]; return { type: "fyll", sp: "Hvilket spørreord passer til svaret?", tekst: `– ${q.replace("___", `[${v[0]}|${r.trekk(["Hva", "Hvem", "Hvor", "Når"].filter(x => x !== v[0]), 2).join("|")}]`)}\n– ${svarp}`, hint: "Se på svaret. Er det en ting, en person, et sted eller en tid?", losning: [{ t: `Svaret er ${v[1]}. Da spør vi med **${v[0].toLowerCase()}**.`, f: boble(q.replace("___", v[0]), "🙋", 17) }] }; }
    if (n === 5 && r.sjanse(.3)) { const [q, a] = r.av(SVARPAR); return { type: "fyll", sp: "Sett inn riktig tegn begge steder.", tekst: `– ${q.slice(0, -1)}[?|.]\n– ${a.slice(0, -1)}[.|?]`, hint: "Hvem spør, og hvem svarer?", losning: [{ t: "Den første spør, den andre svarer.", f: ark([`– ${q.slice(0, -1)}{rod:?}`, `– ${a.slice(0, -1)}{bla:.}`]) }] }; }
    const [u, sq] = r.av(OMGJOR), l2 = [{ t: `Bytt plass på de to første ordene, og sett **?** til slutt.`, f: ark([u, `{rod:${sq.slice(0, -1)}?}`], { d: 1.2 }) }]; return n === 4 && r.sjanse(.5) ? { type: "bygg", sp: `Gjør om til et spørsmål: **${u}**`, svar: sq.split(" "), skille: " ", hint: "Bytt plass på de to første ordene.", losning: l2 } : { type: "tekst", noye: true, sp: `Gjør om til et spørsmål: **${u}**`, svar: sq, hint: "Bytt plass på de to første ordene. Husk stor bokstav og spørsmålstegn.", losning: l2 };
  }
});
const SCENER = L("🐶 ⚽|hund, ball|Hunden leker med ballen.|Så bærer den ballen hjem.;🐱 🌳|katt, tre|Katten sitter i treet.|Etterpå klatrer den ned.;🚗 🌉|bil, bro|Bilen kjører over broa.|Så kommer den til byen.;🐻 🍯|bjørn, honning|Bjørnen spiser honning.|Etterpå er den klissete.;👧 🚲|jente, sykkel|Jenta sykler til skolen.|Så ringer det inn.;🦊 🐔|rev, høne|Reven ser på høna.|Så løper høna hjem.;🚀 🌙|rakett, måne|Raketten flyr til månen.|Så lander den trygt.;👵 📖|bestemor, bok|Bestemor leser en bok.|Så sovner hun i stolen.;🐧 ❄️|pingvin, snø|Pingvinen liker snø.|Så sklir den på magen.;👦 🍦|gutt, is|Gutten spiser is.|Så renner isen ned på hånda.;🐸 💧|frosk, vann|Frosken hopper i vannet.|Så svømmer den bort.;⛵ 🌊|båt, sjø|Båten seiler på sjøen.|Så begynner det å blåse.;🦁 😴|løve, sove|Løven sover i skyggen.|Etterpå er den sulten.;👨‍🍳 🍕|kokk, pizza|Kokken lager pizza.|Så spiser vi den opp.;🐭 🧀|mus, ost|Musa fant en ost.|Så gjemte den osten i hullet sitt.;☔ 🥾|regn, støvler|Det regner ute.|Etterpå hopper vi i dammene.;🎂 🎈|kake, ballong|Jeg har bursdag i dag.|Så blåser jeg ut lysene.;🐴 🌾|hest, gress|Hesten spiser gress.|Etterpå er den mett.;⛄ 🥕|snømann, gulrot|Snømannen har en gulrot til nese.|Så kommer sola, og han smelter.;🐋 🌊|hval, hav|Hvalen svømmer i havet.|Så spruter den vann opp i lufta.;🐿️ 🌰|ekorn, nøtt|Ekornet gjemmer en nøtt.|Om vinteren spiser det nøtta.;🧒 🎨|barn, male|Barnet maler et bilde.|Så henger vi det på veggen.;🐝 🌸|bie, blomst|Bia sitter på en blomst.|Etterpå flyr den hjem.;🏕️ 🔥|telt, bål|Vi lager bål ved teltet.|Så griller vi pølser.");
ferdighet({
  id: "s1-egen-setning", fag: "skriving", trinn: 1, kap: "Setninger", navn: "Skriv din egen setning", ikon: "✏️", om: "Se på bildet, og skriv en setning om det.", uprovd: true, antall: 4,
  forklar: () => [
    { t: "Nå er det du som er forfatter! Du skal skrive om det du ser på bildet.", f: bilde("🐶 ⚽") },
    { t: "Spør deg selv: **Hvem** er det? Hunden.", f: setn("Hunden", ["rod"], { s: 30 }) },
    { t: "Så: **Hva gjør** den? Den leker.", f: setn("Hunden leker", ["rod", "bla"], { s: 28 }) },
    { t: "Vil du ha mer med? Fortell **med hva**, **hvor** eller **når**.", f: setn("Hunden leker med ballen.", ["rod", "bla", "gronn", "gronn"], { s: 22 }) },
    { t: "Sjekk til slutt: stor bokstav, mellomrom og punktum. Det gjør ingenting om et vanskelig ord blir litt feil.", f: ark(["{rod:H}unden leker med ballen{rod:.}"]) }
  ],
  oppgave(n, r) {
    const [e, h, x, y] = r.av(SCENER);
    return { type: "fri", sp: n < 4 ? `Skriv en setning om bildet.${n < 3 ? ` Du kan bruke: **${h}**.` : ""}` : n === 4 ? "Skriv to setninger om bildet." : "Skriv to setninger om bildet. Hva skjer etterpå?", fig: bilde(e), sjekk: [n < 4 ? "Setningen begynner med stor bokstav." : "Begge setningene begynner med stor bokstav.", "Det er mellomrom mellom ordene.", "Det er punktum til slutt.", ...(n === 5 ? ["Jeg har skrevet hva som skjer etterpå."] : [])], eksempel: x + (n < 4 ? "" : " " + y), min: n < 3 ? 2 : n < 4 ? 3 : 6 };
  }
});

/* ---------- Diftonger ---------- */
const DIFS = L("bein|🦴;geit|🐐;stein|🪨;speil|🪞;seil|⛵|Båten har et hvitt seil.;rein|🦌|En rein har gevir på hodet.;hei|👋|Vi sier hei når vi møtes.;vei|🛣️;feie|🧹|Jeg må feie gulvet.;leire|🏺|Vi lager en kopp av leire.;øy|🏝️;høy|🌾|Hesten spiser høy.;øye|👁️;gøy|🎢|Det er gøy på tivoli.;støy|📢|Lytt! Det er mye støy her inne.;sau|🐑;tau|🪢;maur|🐜;pause|⏸️;haug|🍂|Vi hopper i en haug med løv.;august|🏫|Skolen begynner i august.;dinosaur|🦕;hai|🦈;pai|🥧;mai|🇳🇴|I mai går vi i tog.").map(w => [...w.slice(0, 2), w[2] || "", /ei|øy|au|ai/.exec(w[0])[0]]);
const DFEIL = { ei: ["æi", "ai"], øy: ["øi", "oy"], au: ["æu", "av"], ai: ["æi", "ei"] }, DHV = { ei: "Vi hører nesten «æi», men skriver **ei**.", øy: "Vi hører nesten «øi», men skriver **øy**.", au: "Vi hører nesten «æu», men skriver **au**.", ai: "Noen få ord har **ai**: hai, mai, pai. Dem må vi huske." };
const difBit = w => { const i = w[0].indexOf(w[3]); return [...w[0].slice(0, i), w[3], ...w[0].slice(i + 2)]; };
ferdighet({
  id: "s1-diftong", fag: "skriving", trinn: 1, kap: "Lytt og skriv", navn: "Skriv ei, øy og au", ikon: "ei", om: "Skriv bein, øy og sau.",
  forklar: () => [
    { t: "I noen ord glir to vokaler sammen til én lyd. Kjenn på munnen når du sier s**au**. Den flytter på seg!", f: lyder(["s", "au"], "🐑", { f: [, "rod"] }) },
    { t: "De tre vanligste er **ei**, **øy** og **au**.", f: kasser([["ei", ["bein", "geit"]], ["øy", ["øye", "støy"]], ["au", ["sau", "tau"]]]) },
    { t: "De skrives ikke helt slik de høres ut. Mange sier nesten «bæin», men vi skriver b**ei**n.", les: "De skrives ikke helt slik de høres ut. Bein skriver vi med e og i.", f: lyder(["b", "ei", "n"], "🦴", { f: [, "rod"] }) },
    { t: "Tre små ord er litt spesielle: h**ai**, m**ai** og p**ai**. De har **ai**. Lær dem som en liten vits: Haien spiser pai i mai!", f: F.brikker(["hai", "pai", "mai"], { s: 28 }) },
    { t: "Vanlig feil: å skrive bare den ene vokalen, eller skrive æ.", f: rett("bæin", "bein") }
  ],
  oppgave(n, r) {
    const P = n < 3 ? DIFS.filter(w => w[3] !== "ai" && !w[2] && w[0].length < 6) : DIFS, w = r.av(P), d = w[3], i = w[0].indexOf(d), los = [{ t: `${stor(w[0])}: ${DHV[d]}`, f: lyder(difBit(w), w[1], { f: difBit(w).map(x => x === d ? "rod" : undefined) }) }], hint = "Si ordet sakte. Hvilke to vokaler glir sammen?", s = r.tall(), felles = { lyd: lydTekst(w), fig: bilde(w[1]), hint, losning: los, ...uten(w) };
    if (s < (n < 3 ? .4 : .15)) return { type: "fyll", sp: "Hvilke to vokaler mangler?", ...felles, tekst: w[0].slice(0, i) + `[${[d, ...["ei", "øy", "au", "ai"].filter(x => x !== d).slice(0, n < 3 ? 2 : 3)].join("|")}]` + w[0].slice(i + 2), svar: w[0] };
    if (s < (n < 3 ? .6 : .3)) return { type: "bygg", sp: "Bygg ordet til bildet.", ...felles, svar: difBit(w).length > 1 ? difBit(w) : [...w[0]], ekstra: r.trekk(["ei", "øy", "au"].filter(x => x !== d), n < 3 ? 1 : 2) };
    if (s < (n < 3 ? .8 : .5)) return { type: "valg", sp: "Hvilket ord hører til bildet?", ...felles, svar: w[0], feil: DFEIL[d].map(x => w[0].replace(d, x)) };
    if (n > 3 && s < .65) { const [a, b] = r.trekk(DIFS.filter(x => !x[2]), 2); return { type: "fyll", sp: "Skriv begge ordene.", lyd: `${a[0]}. ${b[0]}.`, fig: bilde(a[1] + " " + b[1]), tekst: `[${a[0]}] og [${b[0]}]`, hint, losning: [stav(a[0], a[1], difBit(a)), stav(b[0], b[1], difBit(b))] }; }
    return diktat(w, { los, hint, haand: n < 5 && r.sjanse(.4) });
  },
  rask: r => { const w = r.av(DIFS.filter(x => !x[2])); return { q: `${w[1]} ${w[0].replace(w[3], "__")}`, svar: w[3], feil: ["ei", "øy", "au", "ai"].filter(x => x !== w[3] && !(w[3] === "ei" && x === "ai")).slice(0, 2) }; }
});

/* ---------- Skriv for hånd ---------- */
const FORMB = { Høye: O("b d h k l"), Små: O("a e m n o r s u v æ ø"), "Under linja": O("g j p y") }, HNAVN = O("Ida Ali Mia Emil Nora Omar Kim Leo Lars Eva Tuva Aisha Jon Siv"), HORD = [...ORD3, ...ORD4].filter(w => w[1].length > 1 && !w[2]), HUND = HORD.filter(w => /[gjpy]/.test(w[0]));
ferdighet({
  id: "s1-haand", fag: "skriving", trinn: 1, kap: "Lytt og skriv", navn: "Fin håndskrift", ikon: "✍️", om: "Få bokstavene til å stå pent på linja.", uprovd: true, krever: ["s1-ord3"],
  forklar: () => [
    { t: "Når vi skriver for hånd, står bokstavene på en **linje**. Da er det lett å lese det vi skriver.", f: skriv("sol") },
    { t: "Noen bokstaver er **høye**: b, d, h, k og l. De strekker seg opp.", f: skriv("hd") },
    { t: "Noen går **under** linja: g, j, p og y. De har en hale som henger ned.", f: skriv("gy") },
    { t: "De andre er **små**. De holder seg mellom linjene.", f: skriv("aos") },
    { t: "Triks: Skriv rolig. En pen bokstav er bedre enn ti raske. Hold løst i blyanten, så blir ikke hånda sliten.", f: skriv("bok") }
  ],
  oppgave(n, r) {
    const s = r.tall(), w = r.av(n < 3 ? HORD.filter(x => x[0].length < 4) : HORD), slag = Object.keys(FORMB);
    if (s < .16) { const k = r.av(slag.slice(0, 3)), rik = r.trekk(FORMB[k], n < 3 ? 2 : 3), fe = r.trekk(slag.filter(x => x !== k).flatMap(x => FORMB[x]), n < 3 ? 3 : 4); return { type: "flervalg", sp: { Høye: "Hvilke bokstaver er **høye**?", Små: "Hvilke bokstaver er **små**, så de holder seg mellom linjene?", "Under linja": "Hvilke bokstaver går **under** linja?" }[k], riktige: rik, feil: fe, hint: "Se på bokstavene. Hvilke strekker seg opp, og hvilke henger ned?", losning: [{ t: `**${rik.join(", ")}**`, f: skriv(rik.join("")) }] }; }
    if (s < .3) { const t = slag.flatMap((k, i) => r.trekk(FORMB[k], n < 3 ? 1 : 2).map(b => [b, i])); return { type: "sorter", sp: "Hvordan står bokstaven på linja?", kurver: slag, ting: r.bland(t), hint: "Skriv bokstaven i lufta med fingeren.", losning: slag.map((k, i) => ({ t: `**${k}**: ${t.filter(q => q[1] === i).map(q => q[0]).join(", ")}`, f: skriv(t.filter(q => q[1] === i).map(q => q[0]).join("")) })) }; }
    if (s < .48) { const o = r.av(HNAVN); return n < 3 ? spor(o, `Følg strekene, og skriv navnet **${o}**.`) : selv(o, `Skriv navnet **${o}** for hånd. Husk stor bokstav.`); }
    if (s < .62) { const u = r.av(HUND); return selv(u[0], `Skriv **${u[0]}**. Pass på bokstaven som går under linja.`, { fig: bilde(u[1], 56) }); }
    if (s < (n < 3 ? .85 : .7)) return spor(w[0], `Følg strekene: **${w[0]}**`);
    return n < 4 ? selv(w[0], `Skriv **${w[0]}** så pent du kan.`, { fig: bilde(w[1], 56) }) : diktat(w, { haand: true, sp: "Skriv ordet til bildet for hånd.", hint: "Hvilken lyd kommer først? Skriv rolig." });
  }
});

/* ---------- Hva gjør de? ---------- */
// bilde, verb, gruppe (de som ligner, blir aldri gale svar til hverandre), sted som passer
const GJO = L("🏃|løper|a|i skogen;🚶|går|a|til skolen;🚴|sykler|b|på veien;🏊|svømmer|c|i bassenget;🛁|bader|c|i badekaret;🚿|dusjer|c|på badet;😴|sover|d|i senga;🥱|gjesper|d|i sofaen;😢|gråter|e|på trappa;😂|ler|f|av vitsen;📖|leser|g|i en bok;💃|danser|h|på festen;🎤|synger|i|på scenen;📣|roper|i|til vennen;🤫|hvisker|i|til meg;🎨|maler|j|på et ark;✍️|skriver|j|i boka;🚣|ror|k|på vannet;🎣|fisker|k|på brygga;🏇|rir|l|i skogen;🧗|klatrer|m|opp fjellet;🤸|turner|n|i gymsalen;🤧|nyser|o|i lommetørkleet;🧹|feier|p|gulvet;🪡|syr|q|på en knapp;🎸|spiller|h|på gitaren;🍴|spiser|s|ved bordet;🪚|sager|t|i en planke").map(([e, v, g, s]) => ({ e, v, g, s }));
const GLETT = O("løper går bader sover ler leser roper maler ror fisker rir nyser feier syr spiser sager danser"), GBARN = O("Ida Ali Mia Emil Nora Omar Kim Sofie Lars Aisha Jonas Amina Tuva Leo"), TINGO = O("ball sko bok hus katt stol bil eple lue seng kopp tog fisk blyant");
ferdighet({
  id: "s1-gjore", fag: "skriving", trinn: 1, kap: "Setninger", navn: "Hva gjør de?", ikon: "🏃", om: "Finn og skriv ordene for det vi gjør.",
  forklar: () => [
    { t: "I hver setning **skjer** det noe. Ordet som forteller det, sier hva noen **gjør**.", f: bilde("🏃 😴 📖", 60) },
    { t: "Ida {rod:løper}. Omar {rod:sover}. Mia {rod:leser}. Uten det røde ordet vet vi ikke hva som skjer!", f: ark(["Ida {rod:løper}.", "Omar {rod:sover}.", "Mia {rod:leser}."]) },
    { t: "Triks: Kan du sette **jeg** foran? Jeg løper. Jeg sover. Da er det noe man gjør. «Jeg stol» går ikke!", f: boble("Jeg løper!", "🏃") },
    { t: "Mange av disse ordene slutter på **-er** eller bare **-r**: sov**er**, les**er**, gå**r**. Den r-en er lett å glemme!", f: rett("Ida sove.", "Ida sover.") }
  ],
  oppgave(n, r) {
    const P = n < 3 ? GJO.filter(x => GLETT.includes(x.v)) : GJO, g = r.av(P), b = r.av(GBARN), s = r.tall(), and = r.trekk(P.filter(x => x.g !== g.g), 3), fig = bilde(g.e, 74), los = [{ t: `**${b} ${g.v}.** Ordet **${g.v}** sier hva ${b} gjør.`, f: ark([`${b} {rod:${g.v}} ${g.s}.`]) }], hint = `Se på bildet. Hva gjør ${b}?`;
    if (s < (n < 3 ? .35 : .15)) return { type: "valg", sp: `Hva gjør **${b}**?`, fig, svar: `${b} ${g.v}.`, feil: and.slice(0, n < 3 ? 2 : 3).map(x => `${b} ${x.v}.`), hint, losning: los };
    if (s < (n < 3 ? .6 : .35)) return { type: "fyll", sp: "Hvilket ord mangler?", fig, tekst: `${b} [${[g.v, ...and.slice(0, n < 3 ? 1 : 2).map(x => x.v), ...(n > 1 ? [r.av(TINGO)] : [])].join("|")}] ${g.s}.`, hint, losning: los };
    if (s < (n < 3 ? .75 : .5)) { const k = n < 3 ? 2 : 3, v = r.trekk(P, k), t = r.trekk(TINGO, k); return { type: "sorter", sp: "Er det noe vi **gjør**, eller er det en **ting**?", kurver: ["Vi gjør det", "En ting"], ting: r.bland([...v.map(x => [x.v, 0]), ...t.map(x => [x, 1])]), hint: "Prøv å si «jeg» foran ordet.", losning: [{ t: `Vi kan si: ${v.map(x => `jeg ${x.v}`).join(", ")}.`, f: kasser([["Vi gjør det", v.map(x => x.v)], ["En ting", t]]) }] }; }
    if (s < (n < 3 ? .9 : .7)) { const sv = `${b} ${g.v} ${g.s}.`.split(" "); return { type: "bygg", sp: "Bygg setningen til bildet.", fig, svar: sv, skille: " ", ekstra: n > 3 ? [and[0].v] : [], hint: "Navnet først. Så det som skjer.", losning: los }; }
    const l = r.av(P.filter(x => GLETT.includes(x.v))); return { type: "tekst", sp: `Hva gjør **${b}**? Skriv ordet som mangler: ${b} …`, les: `Hva gjør ${b}? Skriv ordet.`, lyd: `${l.v}. ${b} ${l.v}.`, fig: bilde(l.e, 74), svar: [l.v, ...(OGSAA[l.v] || [])].flatMap(x => [x, `${b} ${x}`]), hint: "Husk r til slutt.", losning: [{ t: `**${b} ${l.v}.** Husk r til slutt!`, f: lyder(l.v, "", { f: [...l.v].map((_, i) => i === l.v.length - 1 ? "rod" : undefined) }) }], hvis: { [l.v.slice(0, -1)]: "Nesten! Det mangler en r til slutt." } };
  },
  rask: r => { const g = r.av(GJO); return { q: `${g.e} Hva skjer?`, svar: g.v, feil: r.trekk(GJO.filter(x => x.g !== g.g), 2).map(x => x.v) }; }
});

/* ---------- Beskriv ---------- */
// bilde, navn i bestemt form, ord som passer, ord som ikke passer
const BESK = L("🍋|sitronen|gul,sur,liten|blå,firkantet,tung;🐘|elefanten|stor,grå,tung|liten,grønn,lett;❄️|snøen|hvit,kald,myk|svart,varm,firkantet;☀️|sola|gul,varm,rund|kald,firkantet,blå;🐭|musa|liten,grå,rask|stor,grønn,tung;🪨|steinen|hard,tung,grå|myk,rosa,søt;🧸|bamsen|myk,brun,god|hard,grønn,våt;🍦|isen|kald,søt,god|varm,sur,tung;🔥|bålet|varmt,rødt,farlig|kaldt,grønt,vått;🦒|sjiraffen|høy,gul,stor|lav,blå,rund;🐍|slangen|lang,glatt,grønn|firkantet,høy,rosa;🧊|isbiten|kald,hard,glatt|varm,myk,rød;🍫|sjokoladen|brun,søt,god|sur,blå,våt;🪶|fjæra|lett,myk,liten|tung,hard,firkantet;🐷|grisen|rosa,rund,søt|blå,firkantet,lett;🚒|brannbilen|rød,stor,rask|blå,liten,myk;🥕|gulrota|oransje,lang,sprø|blå,firkantet,våt;🧦|sokken|myk,lang,varm|hard,tung,firkantet;🐌|sneglen|treg,liten,våt|rask,stor,firkantet;🎈|ballongen|rund,lett,rød|tung,firkantet,hard;🦔|pinnsvinet|lite,brunt,rundt|stort,blått,høyt;🐸|frosken|grønn,våt,liten|rød,tørr,tung;🦁|løven|gul,farlig,sterk|grønn,liten,redd;🍓|jordbæret|rødt,søtt,lite|blått,surt,firkantet").map(([e, o, p, i]) => ({ e, o, p: p.split(","), i: i.split(",") }));
ferdighet({
  id: "s1-beskriv", fag: "skriving", trinn: 1, kap: "Lag tekster", navn: "Hvordan ser det ut?", ikon: "🖼️", om: "Finn ord som beskriver, og skriv om bilder.", uprovd: true,
  forklar: () => [
    { t: "Når du **beskriver** noe, lager du et bilde inni hodet til den som leser.", f: boble("Den er stor og grå.", "🧒") },
    { t: "Hva tenkte du på? En stein? En elefant? Vi trenger flere ord: stor, grå, tung, **lang snabel**!", f: bilde("🐘") },
    { t: "Spør deg selv: Hvilken **farge**? Hvor **stor**? Hvordan **kjennes** den?", f: kasser([["farge", ["grå", "rød"]], ["størrelse", ["stor", "lang"]], ["kjennes", ["myk", "kald"]]]) },
    { t: "Er det to ord, setter vi **og** mellom: Snøen er hvit **og** kald.", f: ark(["Snøen er hvit {rod:og} kald."]) },
    { t: "«Den er fin» sier ikke så mye. Velg ord som **viser** hvordan det er.", f: F.svg(300, 76, F.tx(70, 48, "fin", { s: 30, f: "graa" }) + F.tx(116, 46, "→", { s: 28, f: "graa" }) + A.inn(F.tx(218, 48, "rød og myk", { s: 27, f: "gronn" }), .6), { alt: "fin blir rød og myk", maks: 330 }) }
  ],
  oppgave(n, r) {
    const b = r.av(BESK), [p, q] = r.trekk(b.p, 2), [i, j] = r.trekk(b.i, 2), s = r.tall(), fig = bilde(b.e), los = [{ t: `${stor(b.o)} er **${b.p[0]}**, **${b.p[1]}** og **${b.p[2]}**.`, f: ark([`${stor(b.o)} er {rod:${p}} og {bla:${q}}.`]) }], hint = "Se på bildet. Stemmer ordet?";
    if (n > 3 && s < (n === 4 ? .2 : .4)) return { type: "fri", sp: n === 4 ? "Beskriv det du ser på bildet. Skriv en setning." : "Beskriv det du ser på bildet. Skriv to setninger.", fig, sjekk: ["Jeg har brukt minst to ord som beskriver.", n === 4 ? "Setningen har stor bokstav og punktum." : "Begge setningene har stor bokstav og punktum."], eksempel: `${stor(b.o)} er ${p} og ${q}.` + (n === 4 ? "" : ` ${/et$/.test(b.o) ? "Det" : "Den"} er ${b.p.find(x => x !== p && x !== q)} også.`), min: n === 4 ? 4 : 6 };
    if (s < (n < 3 ? .35 : .52)) return { type: "flervalg", sp: `Hvilke ord passer til **${b.o}**?`, fig, riktige: n < 3 ? [p, q] : b.p, feil: n < 3 ? [i, j] : b.i, hint, losning: los };
    if (s < (n < 3 ? .6 : .66)) return { type: "valg", sp: `Hvilket ord passer **ikke** til ${b.o}?`, fig, svar: i, feil: n < 3 ? [p, q] : b.p, hint, losning: [{ t: `${stor(b.o)} er ikke **${i}**. Men ${/et$/.test(b.o) ? "det" : "den"} er ${b.p.slice(0, 2).join(", ")} og ${b.p[2]}.`, f: fig }] };
    if (s < (n < 3 ? .8 : .8)) return { type: "fyll", sp: "Hvilke ord passer?", fig, tekst: `${stor(b.o)} er [${p}|${i}] og [${q}|${j}].`, hint, losning: los };
    return { type: "bygg", sp: "Bygg en setning om bildet.", fig, svar: [stor(b.o), "er", p, "og", q + "."], ogsaa: undefined, skille: " ", ekstra: n < 3 ? [] : [i], hint: "Hvem først. Så «er». Punktum til slutt.", losning: los };
  }
});

/* ---------- Snakkebobler ---------- */
const LIKE_BOB = [/Fisken|Haien|Blekkspruten|Frosken/, /Månen|Ugla|Astronauten/];   // kunne sagt det samme
const BOB = L("🐮|Kua|Mø! Vil du ha melk?;🐱|Katten|Mjau! Jeg vil ha fisk.;⛄|Snømannen|Ikke tenn ovnen!;🐟|Fisken|Ta meg ikke med kroken!;🦉|Ugla|Uhu! Jeg er våken om natta.;🐌|Sneglen|Jeg er så treg. Vent på meg!;🦒|Sjiraffen|Halsen min er lang!;🐝|Bia|Jeg må lage honning.;🤖|Roboten|Pip, pop! Jeg trenger strøm.;🧑‍🚀|Astronauten|Jeg ser jorda herfra!;🐧|Pingvinen|Jeg er en fugl, men kan ikke fly.;🦔|Pinnsvinet|Se opp! Jeg har pigger.;🐻|Bjørnen|God natt! Vi ses til våren.;🐭|Musa|Har du litt ost?;🦷|Tannen|Husk å pusse meg!;🎈|Ballongen|Ikke slipp snora mi!;🧦|Sokken|Hvor er den andre sokken?;🍌|Bananen|Ikke skli på skallet mitt!;☂️|Paraplyen|Det regner. Bruk meg!;🚒|Brannbilen|Tut, tut! Det brenner!;🦖|Dinosauren|Jeg levde for lenge siden.;⏰|Klokka|Ring, ring! Nå må du våkne!;📕|Boka|Åpne meg og les!;🐙|Blekkspruten|Jeg har åtte armer.;🐓|Hanen|Kykeliky! God morgen!;🐸|Frosken|Kvekk! Hopp i dammen!;🦈|Haien|Jeg er en fisk med skarpe tenner.;🌙|Månen|Jeg lyser når det er natt.").map(([e, h, t]) => ({ e, h, t }));
ferdighet({
  id: "s1-boble", fag: "skriving", trinn: 1, kap: "Lag tekster", navn: "Snakkebobler", ikon: "💬", om: "Skriv hva figurene sier.", uprovd: true,
  forklar: () => [
    { t: "I en **snakkeboble** står det noen sier. Bobla har en liten spiss som peker på den som snakker.", f: boble("Mø!", "🐮") },
    { t: "Bilde og tekst hjelper hverandre. Uten bildet vet vi ikke hvem som sier det!", f: boble("Jeg er kald!", "⛄") },
    { t: "Tenk: Hvem er det? Hva ville **du** sagt hvis du var en snømann?", f: boble("Ikke tenn ovnen!", "⛄") },
    { t: "Bobla er liten. Skriv **kort**. Roper noen, bruker du **!** Spør noen, bruker du **?**", f: boble("Hvor er osten?", "🐭") }
  ],
  oppgave(n, r) {
    const b = r.av(n < 3 ? BOB.filter(x => x.t.length < 24) : BOB), s = r.tall(), and = r.trekk(BOB.filter(x => x !== b && !(b.t.length < 14 && x.t.length < 14) && !LIKE_BOB.some(g => g.test(b.h) && g.test(x.h))), 3), los = [{ t: `**${b.h}** sier: «${b.t}»`, f: boble(b.t, b.e) }];
    if (n > 2 && s < (n === 3 ? .12 : n === 4 ? .25 : .4)) return { type: "fri", sp: n < 5 ? `Hva sier **${liten(b.h)}**? Skriv det i bobla.` : `**${b.h}** møter en venn. Skriv hva de sier til hverandre.`, fig: n < 5 ? boble("…", b.e) : boble("…", b.e) + boble("…", and[0].e), sjekk: ["Det passer til den som snakker.", "Det er stor bokstav først.", "Det er punktum, ? eller ! til slutt."], eksempel: n < 5 ? b.t.length > 9 ? b.t : b.t + " Kom hit!" : "Hei! Vil du leke med meg? Ja, gjerne! Hva skal vi leke?", min: n < 5 ? 2 : 5 };
    if (s < (n < 3 ? .3 : .55)) return { type: "valg", sp: "Hvem sier dette?", fig: boble(b.t, "❓"), svar: { f: bilde(b.e, 56), t: b.h }, feil: and.slice(0, n < 3 ? 2 : 3).map(x => ({ f: bilde(x.e, 56), t: x.h })), hint: "Les bobla. Hvem kunne sagt det?", losning: los };
    if (s < (n < 3 ? .6 : .72)) return { type: "valg", sp: `Hva sier **${liten(b.h)}**?`, fig: boble("…", b.e), svar: b.t, feil: and.slice(0, n < 3 ? 1 : 2).map(x => x.t), hint: "Tenk at det er du som er på bildet.", losning: los };
    if (s < (n < 3 ? .8 : .86)) return { type: "bygg", sp: "Bygg det som står i bobla.", fig: boble("…", b.e), lyd: b.t, lydtekst: "Lag det som skal stå i bobla, av alle ordene. Stor bokstav først.", svar: b.t.split(" "), skille: " ", ogsaa: /[.!?] /.test(b.t) ? [b.t.split(/(?<=[.!?]) /).reverse().join(" ")] : undefined, hint: "Hvilket ord har stor bokstav?", losning: los };
    const l = [b, ...and.slice(0, n < 3 ? 1 : 2)]; return { type: "par", sp: "Hvem sier hva?", par: l.map(x => [{ f: bilde(x.e, 48), t: x.h }, x.t]), hint: "Begynn med den du er sikker på.", losning: l.map(x => ({ t: `**${x.h}**: «${x.t}»`, f: boble(x.t, x.e) })) };
  }
});

/* ---------- Lister ---------- */
const LISTER = [
  { n: "Handleliste", e: "🛒", hv: "Vi skal kjøpe mat.", ut: L("telt|⛺;kompass|🧭;bøtte|🪣;lykt|🔦;linjal|📏;blyant|✏️;votter|🧤;badedrakt|🩱"), v: L("melk|🥛;ost|🧀;brød|🍞;egg|🥚;eple|🍎;banan|🍌;is|🍦;fisk|🐟;tomat|🍅;gulrot|🥕;løk|🧅;pære|🍐;ris|🍚;smør|🧈;kjeks|🍪;sitron|🍋") },
  { n: "Pakkeliste for tur", e: "🏕️", hv: "Vi skal sove i skogen.", ut: L("linjal|📏;badekar|🛁;piano|🎹;sofa|🛋️"), v: L("telt|⛺;sekk|🎒;kart|🗺️;lykt|🔦;sko|🥾;votter|🧤;tau|🪢;kompass|🧭") },
  { n: "Skoleliste", e: "🏫", hv: "Vi skal på skolen.", ut: L("telt|⛺;bøtte|🪣;fisk|🐟;løk|🧅;badekar|🛁;sofa|🛋️"), v: L("blyant|✏️;bok|📘;saks|✂️;linjal|📏;penn|🖊️;maling|🎨") },
  { n: "Strandliste", e: "🏖️", hv: "Vi skal på stranda.", ut: L("votter|🧤;kompass|🧭;smør|🧈;løk|🧅;linjal|📏;lykt|🔦;fisk|🐟"), v: L("ball|🏐;bøtte|🪣;solbriller|🕶️;krem|🧴;badedrakt|🩱;hatt|👒") }
];
const listeF = (t, l, hull = []) => F.svg(230, 50 + l.length * 40, `<rect x="4" y="4" width="222" height="${42 + l.length * 40}" rx="12" fill="var(--kort)" stroke="var(--ink)" stroke-width="3"/>` + F.tx(115, 32, t, { s: 17, f: "bla" }) + l.map((w, i) => `<text x="38" y="${72 + i * 40}" font-size="28" text-anchor="middle">${w[1]}</text>` + F.tx(66, 72 + i * 40, hull.includes(i) ? "…" : w[0], { s: 24, a: "start", f: hull.includes(i) ? "rod" : "ink" })).join(""), { alt: t, maks: 270 });
ferdighet({
  id: "s1-liste", fag: "skriving", trinn: 1, kap: "Lag tekster", navn: "Skriv lister", ikon: "📝", om: "Handleliste, pakkeliste og andre lister du får bruk for.", krever: ["s1-ord3"],
  forklar: () => [
    { t: "En **liste** hjelper oss å huske. Du trenger ikke hele setninger. Ett ord er nok!", f: listeF("Handleliste", [["melk", "🥛"], ["brød", "🍞"], ["ost", "🧀"]]) },
    { t: "Skriv **ett ord på hver linje**. Da er det lett å se hva som mangler.", f: ark(["telt", "sekk", "lykt"], { s: 22 }) },
    { t: "Øverst kan du skrive hva lista er til. Det heter en **overskrift**.", f: listeF("Pakkeliste for tur", [["telt", "⛺"], ["kart", "🗺️"]]) },
    { t: "Alt på lista må høre sammen. Trenger vi en fisk på skolen? Nei!", f: listeF("Skoleliste", [["blyant", "✏️"], ["fisk", "🐟"], ["saks", "✂️"]]) },
    { t: "Triks: Når noe er gjort, setter du et kryss eller en strek over. Det er den beste delen!", f: ark(["✅ melk", "✅ brød", "⬜ ost"], { s: 22 }) }
  ],
  oppgave(n, r) {
    const k = n < 3 ? LISTER[r.hel(0, 1)] : r.av(LISTER), kort = q => n < 3 ? q.filter(w => w[0].length < 6) : q, l = r.trekk(kort(k.v), 3), annen = r.av(LISTER.filter(x => x !== k)), ute = r.trekk(annen.v.filter(w => !k.v.some(q => q[0] === w[0]) && !["hatt", "sekk", "sko", "krem", "solbriller", "bok", "saks", "ball", "eple", "banan", "maling", "tau", "votter"].includes(w[0])), 2), s = r.tall(), lett = k.v.filter(w => n < 3 ? w[0].length < 6 && !/(.)\1|brød|kjeks/.test(w[0]) : n < 5 ? w[0].length < 9 : true);   // lett: ord barnet kan klare å skrive selv
    if (s < .22) { const u = r.av(k.ut); return { type: "valg", sp: `${k.hv} Hva skal **ikke** stå på lista?`, svar: { f: bilde(u[1], 50), t: u[0] }, feil: l.map(w => ({ f: bilde(w[1], 50), t: w[0] })), hint: "Hva har vi ikke bruk for?", losning: [{ t: `**${stor(u[0])}** trenger vi ikke her.`, f: listeF(k.n, l) }] }; }
    if (s < .4) { const a = r.trekk(kort(k.v).filter(w => !annen.v.some(q => q[0] === w[0])), n < 3 ? 2 : 3), b = ute.concat(r.trekk(annen.v.filter(w => !ute.includes(w) && !k.v.some(q => q[0] === w[0]) && !["hatt", "sekk", "sko", "krem", "solbriller", "bok", "saks", "ball", "eple", "banan", "maling", "tau", "votter"].includes(w[0])), 1)).slice(0, n < 3 ? 2 : 3); const ek = ["hatt", "sekk", "sko", "krem", "solbriller", "bok", "saks", "ball", "eple", "banan", "maling", "tau", "votter"], A1 = a.filter(w => !ek.includes(w[0])); if (A1.length > 1) return { type: "sorter", sp: "Hvilken liste skal ordet stå på?", kurver: [`${k.e} ${k.n}`, `${annen.e} ${annen.n}`], ting: r.bland([...A1.map(w => [w[0], 0]), ...b.map(w => [w[0], 1])]), hint: "Hvor trenger vi det?", losning: [{ t: `${k.n}:`, f: listeF(k.n, A1) }, { t: `${annen.n}:`, f: listeF(annen.n, b) }] }; }
    if (s < .62) { const i = r.hel(0, 2), w = r.av(lett), l2 = l.filter(q => q !== w).slice(0, 2); l2.splice(i, 0, w); return { type: "tekst", sp: "Skriv ordet som mangler på lista.", les: `Skriv ordet som mangler på lista: ${w[0]}.`, lyd: w[0], fig: listeF(k.n, l2, [i]), svar: [w[0], ...(OGSAA[w[0]] || [])], hint: "Se på bildet. Si ordet sakte.", losning: [stav(w[0], w[1])] }; }
    if (s < .78) { const klare = O("telt kart lykt kompass badedrakt bøtte"), ls = k.n.endsWith("tur") || k.n === "Strandliste" ? l.some(w => klare.includes(w[0])) ? l : [r.av(k.v.filter(w => klare.includes(w[0]) && !l.includes(w))), l[1], l[2]] : l, t = r.trekk(LISTER.filter(x => x !== k), 2); return { type: "valg", sp: "Hvilken overskrift passer til lista?", fig: ark(ls.map(w => w[0]), { s: 24 }), svar: k.n, feil: t.map(x => x.n), hint: "Hvor trenger vi disse tingene?", losning: [{ t: `Dette er en **${liten(k.n)}**.`, f: listeF(k.n, ls) }] }; }
    const m = r.trekk(lett, n < 3 ? 2 : 3); return { type: "fyll", sp: "Skriv lista. Se på bildene.", les: `Skriv lista: ${m.map(w => w[0]).join(", ")}.`, lyd: m.map(w => w[0]).join(". "), fig: bilde(m.map(w => w[1]).join(" "), 56), tekst: `**${k.n}**\n` + m.map((w, i) => `${i + 1}. [${w[0]}]`).join("\n"), godta: m.map(w => OGSAA[w[0]] || []), hint: "Ett ord på hver linje. Ta ett bilde om gangen.", losning: [{ t: "Slik blir lista:", f: listeF(k.n, m) }] };
  }
});

/* ---------- Små fortellinger ---------- */
const FOR3 = L("🌱 🌧️ 🌻|Ida sår et frø.|Det regner hver dag.|Nå er det en høy blomst.;🥚 🐣 🐥|Høna legger et egg.|Egget sprekker.|En liten kylling kommer ut.;❄️ ⛄ ☀️|Det snør om natta.|Vi lager en snømann.|Sola skinner, og snømannen smelter.;🎁 😮 🧸|Omar får en gave.|Han river av papiret.|Det er en myk bamse.;🐶 👟 😠|Hunden finner en sko.|Den tygger på skoen.|Pappa blir sint.;🎣 🐟 🍽️|Mia drar på fisketur.|Det napper i snøret.|Mia får fisk til middag.;🐱 🌳 🚒|Katten klatrer opp i treet.|Den tør ikke å gå ned.|Brannbilen kommer og hjelper den.;🍎 🥧 😋|Vi plukker epler.|Vi baker en pai.|Paien smaker veldig godt.;🚲 🤕 🩹|Emil sykler fort.|Han faller og slår kneet.|Mamma setter på et plaster.;🧦 🔍 🐕|Aisha mangler en sokk.|Hun leter overalt.|Sokken ligger i kurven til hunden.;🌧️ ☔ 🌈|Det begynner å regne.|Vi slår opp paraplyen.|Så kommer det en regnbue.;📖 😴 🌙|Pappa leser for Leo.|Leo gjesper.|Leo sovner før boka er slutt.;🦷 🍎 🎉|Tannen til Kim er løs.|Kim biter i et eple.|Tannen faller ut.;🐭 🧀 🐱|Musa finner en ost.|Katten sniker seg nær.|Musa løper inn i hullet sitt.;🎈 💨 😢|Nora har en ballong.|Vinden tar ballongen.|Nora ser at den flyr bort.;🚌 ⏰ 🏃|Lars våkner for sent.|Bussen står alt på stoppet.|Han løper og rekker den så vidt.;🏖️ 🏰 🌊|Vi bygger et slott av sand.|Det kommer en stor bølge.|Slottet er borte.;🐻 🍯 🐝|Bjørnen finner honning.|Biene blir sinte.|Bjørnen løper hjem.").map(([e, a, b, c]) => ({ e, t: [a, b, c] }));
ferdighet({
  id: "s1-fortell", fag: "skriving", trinn: 1, kap: "Lag tekster", navn: "Lag en fortelling", ikon: "📚", om: "Start, midt og slutt: skriv din egen historie.", uprovd: true, krever: ["s1-stor-punktum"],
  forklar: () => [
    { t: "En fortelling har tre deler: en **start**, noe som **skjer**, og en **slutt**.", f: bilde("🌱 🌧️ 🌻", 60) },
    { t: "**Starten** sier hvem det handler om. «Ida sår et frø.»", f: ark(["{rod:Ida} sår et frø."]) },
    { t: "Så må det **skje** noe. «Det regner hver dag.»", f: ark(["Ida sår et frø.", "{bla:Det regner hver dag.}"], { d: .8 }) },
    { t: "**Slutten** forteller hvordan det gikk. «Nå er det en høy blomst.»", f: ark(["Ida sår et frø.", "Det regner hver dag.", "{gronn:Nå er det en høy blomst.}"], { d: .6, s: 17 }) },
    { t: "Triks: Ordene **først**, **så** og **til slutt** hjelper leseren å følge med.", f: F.brikker(["Først", "Så", "Til slutt"], { farger: ["rod", "bla", "gronn"], s: 24 }) }
  ],
  oppgave(n, r) {
    const x = r.av(FOR3), s = r.tall(), and = r.trekk(FOR3.filter(q => q !== x), 2), fig = bilde(x.e, 52), los = [{ t: "Hele fortellingen:", f: ark(x.t, { s: 17 }) }];
    if (n > 3 && s < (n === 4 ? .25 : .4)) return n === 4 ? { type: "fri", sp: "Skriv slutten på fortellingen. Du bestemmer!", fig: ark([...x.t.slice(0, 2), "…"], { s: 17 }), sjekk: ["Slutten passer til det som skjedde.", "Setningen har stor bokstav og punktum."], eksempel: x.t[2], min: 3 } : { type: "fri", sp: "Skriv fortellingen til bildene. Bruk tre setninger.", fig, sjekk: ["Den har en start, noe som skjer og en slutt.", "Alle setningene har stor bokstav.", "Alle setningene har punktum."], eksempel: x.t.join(" "), min: 9 };
    if (s < (n < 3 ? .3 : .52)) { const i = r.hel(0, 2); return { type: "valg", sp: i === 0 ? "Hvordan **starter** fortellingen?" : i === 1 ? "Hva **skjer** i midten?" : "Hvordan **slutter** fortellingen?", fig: bilde(x.e, 52) + ark(x.t.map((q, j) => j === i ? "…" : q), { s: 16 }), svar: x.t[i], feil: and.map(q => q.t[i]), hint: "Se på bildene. Les de andre setningene.", losning: los }; }
    if (s < (n < 3 ? .5 : .66)) return { type: "rekke", sp: "Lag fortellingen. Trykk på setningene i riktig rekkefølge.", fig: n < 4 ? fig : undefined, svar: x.t, hint: "Hvem handler det om? Begynn der.", losning: los };
    if (s < (n < 3 ? .75 : .82)) { const i = r.hel(0, 2); return { type: "bygg", sp: ["Bygg **starten** på fortellingen.", "Bygg det som **skjer**.", "Bygg **slutten** på fortellingen."][i], fig: bilde(x.e, 52) + ark(x.t.map((q, j) => j === i ? "…" : q), { s: 16 }), svar: x.t[i].split(" "), skille: " ", hint: "Stor bokstav først. Punktum til slutt.", losning: los }; }
    return { type: "fyll", sp: "Sett inn **først**, **så** og **til slutt**.", tekst: `[Først|Til slutt]: ${x.t[0]}\n[Så|Først]: ${x.t[1]}\n[Til slutt|Først]: ${x.t[2]}`, hint: "Hva skjer før det andre?", losning: [{ t: `**Først:** ${x.t[0]}\n**Så:** ${x.t[1]}\n**Til slutt:** ${x.t[2]}` }] };
  }
});

/* ---------- Utropstegn ---------- */
// det som ropes, og når man roper det
const ROP = L("Se opp!|Det kommer en ball rett mot vennen din.|⚾;Vi vant!|Laget ditt har vunnet kampen.|🏆;Vent på meg!|Vennene dine går for fort.|🏃;Kom og spis!|Middagen er ferdig.|🍝;Gratulerer med dagen!|Bestefar har bursdag.|🎂;Så høyt!|Du ser et kjempehøyt tårn.|🗼;Jeg klarte det!|Du syklet helt selv for første gang.|🚲;Au!|Du slo tåa.|🦶;Stopp!|Lillebror løper mot veien.|🛑;Hurra!|I morgen er det ferie.|🎉;Æsj!|Du tråkket i noe klissete.|🥾;Hjelp!|Du sitter fast i gjerdet.|🆘;Takk for gaven!|Du fikk det du ønsket deg.|🎁;For en stor fisk!|Noen dro opp en kjempefisk.|🐟;Så fin tegning!|En venn viser deg det hun har laget.|🖼️;Skynd deg!|Bussen går om ett minutt.|🚌;Bø!|Du hopper fram fra et gjemmested.|👻;Mål!|Ballen gikk i nettet.|🥅").map(([t, h, e]) => ({ t, h, e }));
const SIER = ["Ida", "Omar", "Nora", "Ali", "Emil", "Aisha", "Kim", "Sofie", "Mamma", "Bestefar", "Læreren"];
ferdighet({
  id: "s1-utrop", fag: "skriving", trinn: 1, kap: "Setninger", navn: "Utropstegn", ikon: "!", om: "Når noen roper eller blir overrasket, bruker vi !",
  forklar: () => [
    { t: "Noen ganger må vi **rope**. Hvordan kan vi rope på papiret? Med et **utropstegn**!", f: boble("Se opp!", "😮") },
    { t: "Tegnet er en strek med en prikk under. Det ser ut som noen som hopper!", f: F.svg(120, 110, A.flytt(F.tx(60, 84, "!", { s: 90, f: "rod" }), { fra: [0, 16], d: .4, v: .5 }), { alt: "Utropstegn", maks: 150 }) },
    { t: "Vi bruker det når noen roper, gir en beskjed, eller er veldig glad, redd eller overrasket.", f: kasser([["glad", ["Hurra!"]], ["beskjed", ["Stopp!"]], ["overrasket", ["Oi!"]]]) },
    { t: "Hør forskjellen: «Du kommer.» «Kommer du?» «Kom!»", f: ark(["Du kommer{bla:.}", "Kommer du{gronn:?}", "Kom{rod:!}"]) },
    { t: "Pass på: **Ett** utropstegn er nok. Bruker du det overalt, er det som å rope hele tiden.", f: rett("Jeg har en stol!!!", "Jeg har en stol.", 20) }
  ],
  oppgave(n, r) {
    const u = r.av(ROP), s = r.tall(), hvem = r.av(SIER), slag = r.hel(0, n < 2 ? 1 : 2), [verb, setn1, tegn] = slag === 0 ? ["roper", u.t, "!"] : slag === 1 ? ["spør", r.av(SPORS), "?"] : ["forteller", r.av(SETN), "."], los = [{ t: slag === 0 ? "Noen **roper**. Da skriver vi **!**" : slag === 1 ? "Noen **spør**. Da skriver vi **?**" : "Noen **forteller**. Da skriver vi **punktum**.", f: boble(setn1, "🧒", 18) }];
    if (s < .35) return { type: "fyll", sp: "Hvilket tegn passer?", lyd: setn1, tekst: `${hvem} ${verb}:\n${setn1.slice(0, -1)}[${[tegn, ...["!", "?", "."].filter(x => x !== tegn)].slice(0, n < 2 ? 2 : 3).join("|")}]`, hint: "Les det første ordet: roper, spør eller forteller?", losning: los };
    if (s < .6) { const f = r.trekk(ROP.filter(x => x !== u && !(["Hurra!", "Vi vant!", "Mål!", "Jeg klarte det!"].includes(u.t) && ["Hurra!", "Vi vant!", "Mål!", "Jeg klarte det!"].includes(x.t)) && !(x.t === "Vent på meg!" && ["Stopp!", "Skynd deg!"].includes(u.t)) && !["Au!", "Stopp!", "Hjelp!", "Se opp!", "Hurra!", "Bø!", "Æsj!"].includes(x.t)), n < 3 ? 1 : 2); return { type: "valg", sp: `${u.h} Hva roper du?`, fig: bilde(u.e, 60), svar: u.t, feil: f.map(x => x.t), hint: "Tenk at du er der. Hva ville du ropt?", losning: [{ t: `«${u.t}» Vi roper, så det blir et utropstegn.`, f: boble(u.t, "🧒") }] }; }
    if (s < .8) { const k = n < 3 ? 2 : 3, a = r.trekk(ROP, k), b = r.trekk(SPORS.filter(x => x.length < 26), k), ren = x => x.slice(0, -1); return { type: "sorter", sp: "Hvilket tegn mangler til slutt?", kurver: ["!", "?"], ting: r.bland([...a.map(x => [ren(x.t), 0]), ...b.map(x => [ren(x), 1])]), hint: "Spør noen, eller roper noen?", losning: [{ t: "Disse ropes:", f: ark(a.map(x => x.t), { s: 18 }) }, { t: "Disse spør:", f: ark(b, { s: 17 }) }] }; }
    if (n < 3) return { type: "valg", sp: "Noen roper. Hva er skrevet riktig?", fig: bilde(u.e, 60), svar: u.t, feil: [liten(u.t), u.t.slice(0, -1) + "?"], hint: "Stor bokstav først. Så utropstegnet til slutt.", losning: [{ t: `**${u.t}** Stor bokstav først og **!** til slutt.`, f: boble(u.t, "🧒") }] };
    return { type: "tekst", noye: true, sp: `Noen roper dette. Skriv det riktig: **${liten(u.t.slice(0, -1))}**`, svar: u.t, hint: "Stor bokstav først og utropstegn til slutt.", losning: [{ t: `**${u.t}**`, f: boble(u.t, "🧒") }], hvis: { [u.t.slice(0, -1)]: "Tegnet mangler. Hva setter vi når noen roper?", [u.t.slice(0, -1) + "."]: "Et punktum er for rolig. Noen roper jo!", [liten(u.t)]: "Nesten! Se på den første bokstaven." } };
  },
  rask: r => { const k = r.hel(0, 1); return k ? { q: r.av(SPORS.filter(x => x.length < 24)).slice(0, -1) + " …", svar: "?", feil: [".", "!"] } : { q: r.av(ROP).t.slice(0, -1) + " …", svar: "!", feil: ["?", ","] }; }
});
}
