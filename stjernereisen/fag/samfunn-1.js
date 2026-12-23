/* Stjernereisen: samfunnsfag, 1. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/samfunn-1.js.
   Mange på 1. trinn leser bare enkle ord. Derfor har nesten alle svar et bilde, og «les» leser både spørsmålet og svarene høyt. */
{
/* ---------- Hjelpere ---------- */
const em = (e, s = 62) => F.svg(92, 84, `<text x="46" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: 120 });
// Flere bilder på rad: "🧒 🍦"
const bilder = (s, str = 56, anim = false) => { const l = String(s).split(" "); return F.svg(l.length * (str * 1.35) + 12, str * 1.4, l.map((e, i) => { const g = `<text x="${rd(6 + (i + .5) * str * 1.35)}" y="${rd(str * 1.05)}" font-size="${str}" text-anchor="middle">${e}</text>`; return anim ? A.inn(g, i * .5) : g; }).join(""), { maks: l.length * str * 1.5 + 12 }); };
const erE = t => /\p{Extended_Pictographic}/u.test(t);
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const bredde = t => [...t].reduce((s, c) => s + (/[mwæMW]/.test(c) ? 1.5 : /[ijlt.,!' ]/.test(c) ? .6 : 1), 0);
// Kort med bilde og ord på rad: [["👵", "mormor"], "→", ["👩", ["mamma", "rod"]]]
const kort = (l, { d = .1, p = .55, s = 24 } = {}) => {
  let x = 6, ut = "";
  l.forEach((k, i) => {
    if (typeof k === "string") { ut += A.vis(F.tx(x + 14, 62, k, { s: 34 }), d + i * p); x += 34; return; }
    const [e, o] = k, [t, f] = Array.isArray(o) ? o : [o || "", "ink"], w = Math.max(88, bredde(t) * s * .6 + 24);
    ut += A.inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="${t ? 116 : 84}" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + (/^</.test(e) ? `<g transform="translate(${rd(x + w / 2 - 38)} 6) scale(.83)">${e}</g>` : `<text x="${rd(x + w / 2)}" y="63" font-size="48" text-anchor="middle">${e}</text>`) + (t ? F.tx(x + w / 2, 104, t, { s, f, v: 800 }) : ""), d + i * p); x += w + 10;
  });
  return F.svg(x, l.some(k => typeof k !== "string" && k[1]) ? 126 : 94, ut, { maks: Math.min(560, x * 1.15) });
};
// Snakkebobler: [["👧🏽", "tekst"], …]. Annenhver står til høyre, som i en tegneserie.
const snakk = (l, { d = .1, p = 1.1, m = 25 } = {}) => {
  let y = 6, ut = "";
  l.forEach(([e, t], i) => {
    const li = bryt(t, m), h = li.length * 22 + 18, w = Math.max(60, Math.max(...li.map(bredde)) * 10.4 + 28), hoyre = i % 2, bx = hoyre ? 308 - w : 72, H = Math.max(h, 52);
    ut += A.inn(`<text x="${hoyre ? 344 : 34}" y="${y + H / 2 + 16}" font-size="46" text-anchor="middle">${e}</text><path d="M${hoyre ? 306 : 74} ${y + H / 2 - 7}l${hoyre ? 14 : -14} 9 ${hoyre ? -14 : 14} 7z" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5" stroke-linejoin="round"/><rect x="${rd(bx)}" y="${rd(y + (H - h) / 2)}" width="${rd(w)}" height="${h}" rx="15" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + li.map((q, j) => F.tx(bx + w / 2, y + (H - h) / 2 + 24 + j * 22, q, { s: 18, v: 600 })).join(""), d + i * p); y += H + 12;
  });
  return F.svg(380, y, ut, { maks: 440 });
};

/* ---------- Spørsmål fra lister ----------
   Hver linje: nivåer|bilder|spørsmål|riktig svar|feil / feil|forklaring|hint
   Et svar kan begynne med et bilde («🏠 et hus») eller et ansikt («@sint»). */
const bit = s => { if (typeof s !== "string") return s; if (s[0] === "@") return { f: ansikt(s.slice(1)), t: FJES[s.slice(1)] }; const m = /^(\S*\p{Extended_Pictographic}\S*)\s+(.+)$/u.exec(s); return m ? { f: em(m[1]), t: m[2] } : erE(s) ? { f: em(s) } : s; };
const ordet = x => typeof x === "string" ? x : x.t || "";
const ren = x => ordet(x).replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "").trim();
// Svarene leses høyt etter spørsmålet, for dem som ikke leser ennå
const lest = (sp, l) => { const t = l.map(ren).filter(Boolean).map(x => /[.!?»]$/.test(x) ? x : x + "."); return [sp, ...t].join(" ").replace(/\b11([0236]|67)\b/g, (m) => m.split("").join(" ")).replace(/\b111\b/g, "1 1 1"); };
const V = (r, sp, svar, feil, losning, hint, mer = {}) => { const s = bit(svar), l = r.bland([s, ...feil.map(bit)]); return { type: "valg", sp, valg: l, svar: s, les: lest(mer.les || sp, l), losning, hint, ...mer, ...(mer.les ? { les: lest(mer.les, l) } : {}) }; };
const FL = (r, sp, ja, nei, losning, hint, mer = {}) => { const a = ja.map(bit), b = nei.map(bit); return { type: "flervalg", sp, riktige: a, feil: b, les: lest(sp, r.bland([...a, ...b])), losning, hint, ...mer }; };
const SO = (r, sp, kurver, ting, losning, hint, mer = {}) => ({ type: "sorter", sp, kurver, ting, les: lest(sp, [...kurver, ...ting.map(t => t[0])]), losning, hint, ...mer });
const abc = l => l.map(ren).filter(Boolean).sort((a, b) => a.localeCompare(b, "nb"));   // så lesingen ikke røper rekkefølgen
const RE = (sp, svar, losning, hint, mer = {}) => ({ type: "rekke", sp, svar: svar.map(bit), les: lest(sp, abc(svar)), losning, hint, ...mer });
const PA = (sp, par, losning, hint, mer = {}) => ({ type: "par", sp, par: par.map(p => p.map(bit)), les: lest(sp, abc(par.map(p => p[1]))), losning, hint, ...mer });
const liste = s => s.trim().split("\n").map(l => { const [n, e, sp, a, b, los, hint] = l.split("|").map(x => x.trim()); return { n, e, sp, a, b: b.split(" / "), los, hint }; });
// Hint som passer til spørsmålet: [[mønster, hint], …]. Første som passer, gjelder.
const tips = (L, par) => L.forEach(x => { const h = par.find(p => p[0].test(x.sp)); if (!x.hint && h) x.hint = h[1]; });
const linjer = s => s.trim().split("\n").map(l => l.split("|").map(x => x.trim()));
const SP = (L, n, r, hint, sp0 = "") => { const x = r.av(L.filter(q => q.n.includes(n))), s = bit(x.a), vis = x.e && !x.e.split(" ").includes(x.a.split(" ")[0]); return V(r, sp0 + x.sp, x.a, x.b, { t: x.los, f: s.f || (x.e ? bilder(x.e) : undefined) }, x.hint || hint, { fig: vis ? bilder(x.e) : undefined }); };   // bildet må ikke røpe svaret
// To kurver: a fra den ene listen og b fra den andre. «forkl» lager forklaringen av det som ble trukket.
const TO = (r, sp, kurver, A1, B1, antall, losning, hint) => { const na = Math.max(1, Math.min(antall - 1, r.hel(Math.floor(antall / 2), Math.ceil(antall / 2)))), a = r.trekk(A1, na), b = r.trekk(B1, antall - na); return SO(r, sp, kurver, r.bland([...a.map(x => [x, 0]), ...b.map(x => [x, 1])]), typeof losning === "function" ? losning(a, b) : losning, hint); };

const NAVN = ["Ali", "Mia", "Noor", "Emil", "Sara", "Jonas", "Amina", "Leo", "Ella", "Omar", "Nils", "Maja", "Áilu", "Elle", "Kim", "Linh", "Adam", "Ida", "Tiril", "Yusuf", "Olav", "Zara", "Mikkel", "Hanna"];
const HODER = ["👧🏻", "👧🏽", "👧🏿", "👦🏻", "👦🏽", "👦🏿", "🧒🏼", "🧒🏾"];
// Hodet skal passe til navnet: jentenavn får ikke 👦, og guttenavn får ikke 👧
const GUTT = /^(Ali|Emil|Jonas|Leo|Omar|Nils|Áilu|Adam|Yusuf|Olav|Mikkel)$/, hode = (r, navn, brukt = []) => { const fri = HODER.filter(h => !brukt.includes(h)), ok = fri.filter(h => !h.startsWith(navn === "Kim" || GUTT.test(navn) ? "👧" : "👦") && !(navn === "Kim" && h.startsWith("👦"))); return r.av(ok.length ? ok : fri); };

/* ---------- Ansikter ---------- */
const FJES = { glad: "glad", lei: "lei seg", sint: "sint", redd: "redd", over: "overrasket", flau: "flau", stolt: "stolt", trott: "trøtt", rolig: "rolig" };
const fjes = k => {
  const K = "#1d1a2f", s = (d, b = 4, f = "none") => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"/>`, o = (x, y, a = 4.5) => `<circle cx="${x}" cy="${y}" r="${a}" fill="${K}"/>`, stort = x => `<circle cx="${x}" cy="40" r="9" fill="#fff" stroke="${K}" stroke-width="2.5"/>${o(x, 40, 3.5)}`;
  const deler = {
    glad: s("M25 30q7-6 14-1M53 29q7-5 14 1", 3) + o(33, 40) + o(59, 40) + s("M27 53q19 25 38 0z", 3.5, "#fff"),
    lei: s("M25 34q7-2 13-8M67 34q-7-2-13-8", 3.5) + o(33, 42) + o(59, 42) + s("M32 66q14-13 28 0") + `<path d="M63 49q-6 9 0 12q6-3 0-12z" fill="#59b7ff" stroke="${K}" stroke-width="1.5"/>`,
    sint: s("M23 26l17 9M69 26l-17 9", 5) + o(34, 42) + o(58, 42) + s("M31 63q15-11 30 0z", 3.5, "#fff"),
    redd: s("M23 28q6-6 15-6M69 28q-6-6-15-6", 3) + stort(33) + stort(59) + s("M29 64q5-6 9 0t9 0t9 0t7 0", 3.5),
    over: s("M23 25q9-9 18-2M51 23q9-7 18 2", 3) + stort(33) + stort(59) + `<ellipse cx="46" cy="63" rx="8" ry="10" fill="${K}"/>`,
    flau: `<ellipse cx="26" cy="52" rx="9" ry="6.500" fill="#ff5a45" opacity=".65"/><ellipse cx="66" cy="52" rx="9" ry="6.500" fill="#ff5a45" opacity=".65"/>` + s("M26 30q6-4 12-2M54 28q7-1 12 2", 3) + s("M27 40q6 5 12 0M53 40q6 5 12 0", 3.5) + s("M38 63q5-5 9 0t9-1", 3.5),
    stolt: s("M26 40q7-9 14 0M52 40q7-9 14 0", 3.5) + s("M30 54q16 15 32 0", 4) + `<path d="M46 -1l3.500 7.500 8 1-6 5.500 1.500 8-7-4-7 4 1.500-8-6-5.500 8-1z" fill="#ff9a1f" stroke="${K}" stroke-width="2"/>`,
    trott: s("M26 42h14M52 42h14", 4) + s("M27 46q6 5 12 0M53 46q6 5 12 0", 2) + `<ellipse cx="46" cy="62" rx="7" ry="6" fill="${K}"/>` + F.tx(76, 20, "z", { s: 20, f: "bla" }) + F.tx(86, 10, "z", { s: 14, f: "bla" }),
    rolig: s("M26 40q7 7 14 0M52 40q7 7 14 0", 3.5) + s("M34 57q12 8 24 0", 3.5)
  };
  return `<circle cx="46" cy="46" r="36" fill="${k === "sint" ? "#ff9d7a" : k === "redd" ? "#d9e6ff" : "#ffd23f"}" stroke="${K}" stroke-width="3"/>${deler[k]}`;
};
const ansikt = k => F.svg(96, 88, `<g transform="translate(2 4)">${fjes(k)}</g>`, { maks: 110 });
// Ansikter som ligner for mye på hverandre, står aldri i samme oppgave
const LIK = [["glad", "stolt", "rolig"], ["redd", "over"], ["flau", "lei"], ["trott", "rolig"]], ulikt = (a, b) => a !== b && !LIK.some(l => l.includes(a) && l.includes(b));
const andreFjes = (r, k, n) => { const ut = []; r.bland(Object.keys(FJES)).forEach(x => { if (ut.length < n && ulikt(x, k) && ut.every(y => ulikt(x, y))) ut.push(x); }); return ut; };

/* ---------- Et barn sett forfra ---------- */
const PUNKTER = { hode: [80, 22], øre: [105, 42], hals: [80, 66], skulder: [55, 78], albue: [40, 106], hånd: [24, 134], mage: [80, 116], kne: [67, 172], fot: [62, 208] };
const HUD = ["#f6d2b3", "#e0a878", "#a86f45", "#6d4429"], HAAR = ["#4a2c17", "#1d1a2f", "#d9a441", "#a5522b"];
// ring: delen det spørres om. merk: [[x, y, "tekst"]]
const kroppInni = ({ ring, merk = [], hud = 0, haar = 0, topp = "#3b82f6", bad = false, drakt = false } = {}) => {
  const h = HUD[hud], K = "#1d1a2f", lem = (d, f, b = 15) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${b + 5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"/>`;
  let ut = lem("M60 80L40 106L25 132", h) + lem("M100 80L120 106L135 132", h) + lem("M68 146L67 172L66 204", h, 18) + lem("M92 146L93 172L94 204", h, 18)
    + `<rect x="72" y="58" width="16" height="16" fill="${h}" stroke="${K}" stroke-width="2.500"/><path d="M57 72q23-9 46 0l3 62h-52z" fill="${bad && !drakt ? h : topp}" stroke="${K}" stroke-width="2.500" stroke-linejoin="round"/><path d="M54 130h52l4 28h-26l-4-10-4 10h-26z" fill="${drakt ? topp : "#ff9a1f"}" stroke="${drakt ? "none" : K}" stroke-width="2.500" stroke-linejoin="round"/>${bad && !drakt ? `<circle cx="80" cy="122" r="2" fill="${K}"/>` : ""}`
    + `<path d="M50 208q12-10 24 0v6H50zM86 208q12-10 24 0v6H86z" fill="${bad ? h : "#22a559"}" stroke="${K}" stroke-width="2.500"/><circle cx="56" cy="42" r="6" fill="${h}" stroke="${K}" stroke-width="2.500"/><circle cx="104" cy="42" r="6" fill="${h}" stroke="${K}" stroke-width="2.500"/><circle cx="80" cy="38" r="24" fill="${h}" stroke="${K}" stroke-width="2.500"/><path d="M56 34q2-22 24-22t24 22q-12-12-24-11t-24 11z" fill="${HAAR[haar]}" stroke="${K}" stroke-width="2"/><circle cx="71" cy="39" r="3" fill="${K}"/><circle cx="89" cy="39" r="3" fill="${K}"/><path d="M71 49q9 7 18 0" fill="none" stroke="${K}" stroke-width="2.500" stroke-linecap="round"/>`;
  if (ring) { const [x, y] = PUNKTER[ring]; ut += A.puls(`<circle cx="${x}" cy="${y}" r="14" fill="none" stroke="#ff2d55" stroke-width="5"/>`, .3) + `<path d="M${x > 90 ? 172 : -14} ${y}H${x > 90 ? x + 20 : x - 20}" stroke="#ff2d55" stroke-width="5" stroke-linecap="round"/><path d="M${x > 90 ? x + 17 : x - 17} ${y}l${x > 90 ? 10 : -10}-7v14z" fill="#ff2d55"/>`; }
  merk.forEach(([x, y, t, a = "start"], i) => { ut += A.inn(F.linje(x, y, a === "end" ? -6 : 166, y, { f: "rod", b: 3 }) + `<circle cx="${x}" cy="${y}" r="7" fill="#ff5a45" stroke="${K}" stroke-width="2"/>` + F.tx(a === "end" ? -10 : 170, y + 6, t, { s: 17, a }), .4 + i * .7); });
  return ut;
};
const kropp = (o = {}) => { const m = (o.merk || []).length; return F.svg(m ? 400 : 230, 222, `<g transform="translate(${m ? 120 : 36} 2)">${kroppInni(o)}</g>`, { maks: m ? 420 : 210 }); };
const badebarn = () => F.svg(330, 222, A.inn(`<g transform="translate(0 2)">${kroppInni({ bad: true, hud: 1 })}</g>`, .1) + A.inn(`<g transform="translate(166 2)">${kroppInni({ bad: true, drakt: true, topp: "#ec4899", hud: 2, haar: 1 })}</g>`, .6), { maks: 300 });

/* ============================================================
   MEG OG KROPPEN MIN
   ============================================================ */
const FOL = liste(`
123|🎁|Mia får gaven hun har ønsket seg. Hva føler Mia?|@glad|@sint / @redd|Mia fikk det hun ønsket seg. Da blir hun glad.
123|🧸|Bamsen til Omar er borte. Hva føler Omar?|@lei|@glad / @stolt|Når vi mister noe vi er glad i, blir vi lei oss.
123|🏰|Noen ødelegger slottet til Ella med vilje. Hva føler Ella?|@sint|@glad / @trott|Det var ikke rett gjort. Da kan vi bli sinte.
123|🌩️|Det tordner og smeller. Leo gjemmer seg under dyna. Hva føler Leo?|@redd|@glad / @stolt|Leo gjemmer seg. Det gjør vi ofte når vi er redde.
23|🚲|Noor sykler helt selv for første gang. Hva føler Noor?|@stolt|@lei / @sint|Noor klarte noe vanskelig. Da blir hun stolt.
123|🎂|Alle hopper fram og roper: Gratulerer! Emil visste ingenting. Hva føler Emil?|@over|@sint / @trott|Emil ventet det ikke. Da blir vi overrasket.
123|🌙|Det er kveld. Ida gjesper og gnir seg i øynene. Hva føler Ida?|@trott|@sint / @redd|Å gjespe og gni seg i øynene betyr at kroppen vil sove.
23|👖|Buksa til Jonas sprakk da han hoppet. Kinnene blir røde. Hva føler Jonas?|@flau|@stolt / @trott|Røde kinn får vi ofte når vi er flaue.
23|📖|Linh ligger i sofaen og hører på en bok. Alt er stille og fint. Hva føler Linh?|@rolig|@sint / @redd|Linh har det stille og fint. Da er kroppen rolig.
123|🐕|En stor hund bjeffer høyt mot Adam. Hva føler Adam?|@redd|@trott / @stolt|Høye lyder og store dyr kan gjøre oss redde.
123|🧩|Sara har lagt hele puslespillet alene. Hva føler Sara?|@stolt|@redd / @sint|Sara klarte det helt selv. Da blir hun stolt.
23|🐹|Hamsteren til Nils er død. Hva føler Nils?|@lei|@glad / @stolt|Nils var glad i hamsteren. Nå savner han den.
123|🍦|Isen til Zara falt på bakken. Hva føler Zara?|@lei|@glad / @stolt|Zara mistet noe hun hadde gledet seg til.
23|🚚|Storebror tar bilen til Kim uten å spørre. Hva føler Kim?|@sint|@glad / @trott|Ingen spurte Kim. Da kan Kim bli sint.
23|🦷|Tanna til Amina løsnet endelig! Hun viser den til alle. Hva føler Amina?|@stolt|@lei / @sint|Amina viser fram tanna. Det gjør vi når vi er stolte.
23|🗣️|Maja sa «mamma» til læreren. Hun ser ned i bordet. Hva føler Maja?|@flau|@stolt / @trott|Vi blir flaue når vi sier noe feil foran andre.
123|🏖️|I dag skal familien til Áilu bade. Han hopper og synger. Hva føler Áilu?|@glad|@redd / @sint|Áilu hopper og synger. Det gjør vi når vi er glade.
23|🎩|Tryllekunstneren tok en kanin ut av hatten! Hva føler Hanna?|@over|@lei / @sint|Ingen visste at det var en kanin der. Da blir vi overrasket.
3|💓|Hjertet banker fort. Hendene skjelver. Du vil løpe bort. Hvilken følelse er det?|@redd|@stolt / @trott|Når vi er redde, gjør kroppen seg klar til å løpe.
3|🥵|Du blir varm i hodet. Du vil rope og trampe. Hvilken følelse er det?|@sint|@rolig / @stolt|Når vi er sinte, blir kroppen varm og sterk.
3|😢|Du har en klump i halsen. Tårene kommer. Hvilken følelse er det?|@lei|@glad / @over|En klump i halsen og tårer kommer når vi er lei oss.
3|🙈|Kinnene er varme og røde. Du vil gjemme deg for de andre. Hvilken følelse er det?|@flau|@trott / @glad|Når vi er flaue, blir kinnene røde.
3|🛌|Øynene vil lukke seg. Armene er tunge. Hvilken følelse er det?|@trott|@sint / @over|Tunge armer og øyne betyr at kroppen trenger søvn.
3|🌿|Du puster sakte. Skuldrene er myke. Magen er god. Hvilken følelse er det?|@rolig|@redd / @sint|Når vi er rolige, puster vi sakte.
3|⚡|Noe skjer som du ikke visste. Øynene blir store. Hvilken følelse er det?|@over|@flau / @sint|Store øyne og åpen munn får vi når vi blir overrasket.
3|🦘|Det kribler i magen. Du vil le og hoppe. Hvilken følelse er det?|@glad|@trott / @lei|Glede kan kjennes som kribling i hele kroppen.
45|👩|Mamma smiler, men stemmen er stille og øynene er blanke. Hva kan hun være?|@lei|@sint / @over|Munnen smiler, men øynene viser at hun er lei seg.
45|🪑|Ali kaster stolen og roper. Hva kan han være?|@sint|@rolig / @trott|Å rope og kaste er tegn på at noen er sint. Men det er ikke lov å kaste stoler.`);
const FOL4 = liste(`
4|😿|Katten til Linh er syk. Linh gråter. Hva kan du si?|«Vil du ha en klem?»|«Nå må du slutte å gråte!» / «Det var da ingenting!»|En klem og et vennlig ord hjelper når noen er lei seg.
4|🎭|Emil er redd for å synge foran klassen. Hva kan du si?|«Vil du at jeg skal stå ved siden av deg?»|«Bare babyer er redde for sånt!» / «Da slipper vi i hvert fall å høre på deg!»|Det er lettere å tørre når noen er sammen med deg.
4|😠|Du er sint på en venn. Hva er lurt å si?|«Jeg ble sint da du tok ballen.»|«Du er dum, og jeg vil aldri se deg mer!» / «Nå skal jeg ta alle tingene dine!»|Si hva **du** føler, og hvorfor. Da kan vennen din forstå.
4|😳|Sara er flau fordi hun snublet. Hva kan du si?|«Gikk det bra med deg?»|«Ha ha, se på Sara, alle sammen!» / «Du må lære deg å gå!»|Vis at du bryr deg. Da går det fort over.
4|🏆|Leo er stolt av tegningen sin. Hva kan du si?|«Så fint du har tegnet!»|«Min tegning er mye finere!» / «Hva skal det der være for noe?»|Vi kan glede oss sammen med andre.
4|🌑|Lillesøster er redd for mørket. Hva kan hjelpe?|💡 Tenne et lite lys|👻 Si «Bø!» / 🚪 Lukke døra og gå|Et lite lys gjør rommet tryggere.
4|🌋|Du er så sint at du vil slå. Hva kan hjelpe?|😮‍💨 Puste rolig ti ganger|👊 Slå litt forsiktig / 🪨 Kaste en stein|Når du puster rolig, blir kroppen roligere også.
4|😢|Du er lei deg. Hvem kan du snakke med?|🧑‍🏫 En voksen du er trygg på|🚫 Ingen, det er ikke lov / 🪨 En stein på bakken|Det hjelper å si det til en som er glad i deg.
4|🙃|Alle er glade på festen, men du er lei deg. Er det feil?|Nei, vi kan føle ulikt.|Ja, da ødelegger du festen. / Ja, alle må føle det samme.|Alle følelser er lov, også når andre føler noe annet.
4|😡|Er det lov å være sint?|Ja, men det er ikke lov å slå.|Nei, det er aldri lov å bli sint. / Ja, og da er det lov å slå.|Følelsen er alltid lov. Men vi må ikke skade noen.
5|❄️|Det snør. Mia jubler, men Ali blir lei seg. Hva kan grunnen være?|⚽ Ali skulle spille fotball ute|🎿 Ali har fått nye ski / 🛷 Ali er glad i å ake|Snøen ødela det Ali hadde gledet seg til. Mia tenkte på noe annet.
5|🐕|En hund kommer. Nora smiler, men Emil gjemmer seg. Hva kan grunnen være?|🩹 En hund har bitt Emil før|🏠 Emil har hund hjemme / 🦴 Emil vil gi hunden et bein|Det vi har opplevd før, kan bestemme hva vi føler nå.
5|🏊|Klassen skal bade. Omar gleder seg, men Ida har vondt i magen. Hva kan grunnen være?|🌊 Ida er redd for dypt vann|🥇 Ida elsker å svømme / 👙 Ida har fått ny badedrakt|Vondt i magen kan komme når vi er redde for noe.
5|🎈|Det er fest. Alle ler, men Linh står helt stille. Hva kan grunnen være?|👋 Linh kjenner ingen der|🎉 Linh har gledet seg lenge / 👯 Bestevennen er også der|Det er ikke lett å være på fest når alle er ukjente.
5|🏆|Laget til Nils vant, men Nils er lei seg. Hva kan grunnen være?|🤕 Vennen til Nils slo seg|⚽ Nils skåret tre mål / 🍦 Laget skal spise is nå|Nils bryr seg om vennen sin. Da er det ikke like gøy å vinne.
5|🎒|Zara gledet seg til skolen i går. I dag vil hun ikke gå. Hva kan grunnen være?|💔 Noen var slemme mot henne|🎨 De skal male i dag / 👩‍🏫 Læreren er snill|Noe har skjedd siden i går. Da er det fint å spørre: Hva er det?
5|👶|Kim har fått en lillebror, men er sur. Hva kan grunnen være?|⏰ De voksne har lite tid til Kim|😊 Lillebror er søt og god / 🧸 Kim fikk en ny bamse|Kim savner tid med de voksne. Da er det lurt å si fra.
5|📦|Adam skal flytte. Han smiler, men gråter også. Hva kan grunnen være?|👬 Han får nytt rom, men savner venner|🛏️ Han får et stort og fint rom / 🐶 Han får hund i det nye huset|Adam har to følelser på en gang. Noe er fint, og noe er trist.
5|🤐|Jonas sier: «Det går bra.» Men han ser ned og er lei seg. Hva er lurt å gjøre?|💛 Spørre en gang til|😂 Le av ham / 🏃 Løpe sin vei|Noen ganger sier vi at det går bra, selv om det ikke gjør det.
5|🧩|Sara la hele puslespillet, men så falt det på gulvet. Først smilte hun. Så gråt hun. Hvorfor?|Noe fint ble ødelagt.|Hun liker ikke puslespill. / Hun ville legge det på gulvet.|Følelser kan skifte fort. Først var hun stolt, og så ble hun lei seg.
5|🎤|To barn skal synge. Zara gleder seg. Nils skjelver. Hva kan hjelpe Nils?|👫 Å synge sammen med Zara|😂 At alle ler av ham / 🚪 At han må synge helt alene|Det er lettere å tørre sammen med en som er trygg.
5|🚪|Leo smeller med døra og sier: «Gå vekk!» Hva kan være grunnen?|😢 Han er lei seg for noe|🥳 Han har det veldig gøy / 😴 Han sover|Noen ganger ser det ut som sinne, men inni er vi lei oss.
5|📵|Mormor ringte ikke som hun lovet. Ella er skuffet. Hva er lurt å gjøre?|📞 Ringe til mormor selv|💥 Ødelegge telefonen / 🤐 Late som ingenting|Kanskje mormor bare glemte det. Når Ella ringer, får hun vite det.
5|🥇|Amina vant, og Omar tapte. Begge skal hjem i samme bil. Hva er fint av Amina?|💬 Si: «Du løp bra!»|🏆 Synge om at hun vant / 😝 Rekke tunge til Omar|Amina kan være stolt og snill på samme tid.
5|🧸|En gutt på 11 år koser med bamsen sin når han er lei seg. Hva er sant?|Det er lov for alle.|Han er for gammel til det. / Bare jenter kan kose med bamse.|Alle trenger trøst, også store barn og voksne.
5|🚦|Hvilken følelse er ikke lov å ha?|Ingen. Alle følelser er lov.|Å være sint er ikke lov. / Å være lei seg er ikke lov.|Alle følelser er lov. Det er bare noen **handlinger** som ikke er lov.
5|🗣️|Hvorfor er det lurt å si hva du føler?|Da kan andre forstå og hjelpe deg.|Da blir følelsen borte med en gang. / Da må alle andre føle det samme.|Andre kan ikke se inni deg. Når du sier det, forstår de.
5|🌧️|Når er det ekstra lurt å snakke med en voksen?|Når noe er vondt lenge.|Når du har ledd og hatt det gøy. / Når du er ferdig med maten din.|Vonde følelser som varer lenge, skal du slippe å ha alene.`);
const TOFOL = linjer(`
🏕️|Ida skal sove borte for første gang. Hun gleder seg, men magen er litt rar.|glad redd|sint trott
🏠|Omar flytter. Han får et stort rom, men han savner vennene sine.|glad lei|sint over
🎨|Ella vant tegnekonkurransen. Men bestevennen hennes tapte og gråter.|stolt lei|sint trott
👻|Noen ropte «Bø!» til Leo med vilje. Han skvatt. Så ble han sur.|over sint|stolt trott
🎤|Zara skal synge for alle. Hun gleder seg, men hjertet banker fort.|glad redd|sint trott
🏊|Adam hoppet i vannet. Han skalv, men klarte det helt selv!|redd stolt|sint trott
🎒|Ferien er over. Sara vil se klassen sin igjen, men hun savner sola og stranda.|glad lei|sint over
🚂|Bestemor reiser hjem etter en fin uke. Nils ler av det de gjorde. Så gråter han litt.|glad lei|sint redd
🌙|Hanna har gått en lang tur. Hun gjesper. «Jeg gikk hele veien selv!» sier hun.|trott stolt|sint redd
🎁|Mikkel visste ikke at han skulle få gave. Nå hopper han og ler.|over glad|lei sint`);
const ROLIG = ["😮‍💨 Puste rolig", "🗣️ Si: Jeg er sint!", "🚶 Gå litt bort", "🧑‍🏫 Hente en voksen", "🏃 Løpe en tur ute", "🖍️ Tegne det du føler", "🧸 Klemme en bamse", "🔟 Telle til ti", "🎵 Høre på musikk"], URO = ["👊 Slå noen", "🦶 Sparke en venn", "💥 Ødelegge ting", "🤬 Rope stygge ord", "🪨 Kaste stein", "😬 Bite noen", "✂️ Klippe i andres ting", "✋ Dytte noen"];
const TROST = ["🤗 Spørre: Vil du ha en klem?", "🪑 Sitte sammen", "💬 Spørre: Hva skjedde?", "🧑‍🏫 Hente en voksen", "👂 Lytte", "⚽ Spørre: Vil du leke?", "🧻 Hente papir"], IKKETROST = ["😂 Le av vennen", "👶 Si: Baby!", "🙄 Late som ingenting", "📣 Fortelle det til alle", "🙉 Holde seg for ørene", "🏃 Løpe bort"];
tips(FOL4, [[/lov å være sint|ikke lov å ha/, "Er det forskjell på å føle noe og å gjøre noe?"], [/Er det feil/, "Må alle føle det samme?"], [/11 år/, "Hvem kan trenge trøst?"], [/Hvorfor er det lurt å si/, "Kan andre se hva du tenker?"], [/ekstra lurt å snakke/, "Når er det ekstra vanskelig å ha det alene?"], [/vil slå|Du er lei deg\. Hvem/, "Hva pleier å hjelpe deg?"], [/^Du er sint på/, "Hva må vennen din vite for å forstå deg?"], [/fint av Amina|hjelpe Nils|«Det går bra|ringte ikke/, "Hva hadde du likt selv?"]]);
ferdighet({
  id: "sf1-folelser", fag: "samfunn", trinn: 1, kap: "Meg og kroppen min", navn: "Følelser i kroppen", ikon: "😊", om: "Se på ansikter, kjenn etter i kroppen og hjelp andre.",
  forklar: () => [
    { t: "Vi har mange følelser. Noen er gode, og noen er vonde. **Alle følelser er lov.**", f: kort([[fjes("glad"), "glad"], [fjes("lei"), "lei seg"], [fjes("sint"), "sint"]]) },
    { t: "Se på ansiktet! **Øynene**, **øyebrynene** og **munnen** viser hva noen føler.", f: kort([[fjes("over"), "overrasket"], [fjes("flau"), "flau"], [fjes("stolt"), "stolt"]], { s: 19 }) },
    { t: "Følelser kjennes i **kroppen** også. Er du redd, kan hjertet banke fort, og magen kan bli rar.", f: kropp({ merk: [[86, 88, "hjertet"], [76, 116, "magen", "end"], [135, 134, "hendene"]] }) },
    { t: "Vi kan ha **to følelser** på en gang. Første skoledag kan du være glad og litt redd.", f: kort([[fjes("glad"), "glad"], "+", [fjes("redd"), "redd"]]) },
    { t: "Det er lov å være sint. Men det er **ikke lov** å slå eller ødelegge. Pust rolig, og si det med ord.", f: snakk([["😤", "Jeg ble sint da du tok ballen!"], ["🧒🏽", "Unnskyld. Vi kan dele."]]) },
    { t: "Er noe vondt lenge? Da skal du slippe å være alene. Snakk med en **voksen du er trygg på**.", f: bilder("🧒 💬 🧑‍🏫", 56, true) }
  ],
  oppgave(n, r) {
    const hint = "Se på øynene, øyebrynene og munnen.", t = r.tall();
    if (n === 1 && t < .75 || n === 2 && t < .3) {
      const k = r.av(Object.keys(FJES)), f = andreFjes(r, k, 2);
      if (t < (n < 2 ? .3 : .12)) return V(r, "Hvilken følelse viser ansiktet?", FJES[k], f.map(x => FJES[x]), { t: `Ansiktet er **${FJES[k]}**.`, f: ansikt(k) }, hint, { fig: ansikt(k) });
      if (t < (n < 2 ? .6 : .22)) return { ...V(r, `Hvem er **${FJES[k]}**?`, { f: ansikt(k) }, f.map(x => ({ f: ansikt(x) })), { t: `Dette ansiktet er **${FJES[k]}**.`, f: ansikt(k) }, hint) };
      const l = [k, ...f]; return PA("Finn ordet til ansiktet.", l.map(x => [{ f: ansikt(x) }, FJES[x]]), { t: "Se på munnen og øyebrynene. De viser følelsen.", f: kort(l.map(x => [fjes(x), FJES[x]]), { s: 19 }) }, hint);
    }
    if (n <= 2) return SP(FOL, n, r, "Hva hadde du følt hvis det var deg?");
    if (n === 3) {
      if (t < .3) return TO(r, "Du er sint. Hva er greit å gjøre?", ["👍 Greit", "🛑 Ikke greit"], ROLIG, URO, r.hel(4, 5), (a, b) => ({ t: `Å være sint er lov. Men vi skal ikke skade noen eller ødelegge noe. **${ren(a[0])}** er greit. **${ren(b[0])}** er ikke greit.`, f: bilder("😤 → 😮‍💨 → 🙂".replace(/ → /g, " ")) }), "Kan noen få vondt? Da er det ikke greit.");
      return SP(FOL, 3, r, "Kjenn etter. Når har du hatt det sånn?");
    }
    if (n === 4) {
      if (t < .3) { const x = r.av(TOFOL), g = x[2].split(" "); return FL(r, `${x[1]} Trykk på de **to** følelsene.`, g.map(q => "@" + q), x[3].split(" ").map(q => "@" + q), { t: `Her er det to følelser på en gang: **${FJES[g[0]]}** og **${FJES[g[1]]}**.`, f: kort([[fjes(g[0]), FJES[g[0]]], "+", [fjes(g[1]), FJES[g[1]]]], { s: 19 }) }, "Les eller hør delene hver for seg. Hva føles først? Hva føles så?", { fig: em(x[0]) }); }
      if (t < .5) return TO(r, "En venn er lei seg. Hva hjelper?", ["💛 Hjelper", "👎 Hjelper ikke"], TROST, IKKETROST, 5, (a, b) => ({ t: `**${ren(a[0])}** viser at du bryr deg. **${ren(b[0])}** gjør det bare verre.`, f: bilder("😢 🤗 🙂") }), "Hva hadde hjulpet deg?");
      return SP(r.sjanse(.85) ? FOL4 : FOL, 4, r, "Tenk på hvordan den andre har det.");
    }
    if (t < .2) { const x = r.av([["Du blir sint. Hva gjør du? Sett i rekkefølge.", ["🛑 Stopp opp", "😮‍💨 Pust rolig", "🗣️ Si hva du føler", "🤝 Finn en løsning sammen"], "Først stopper du. Når kroppen er rolig, er det lettere å snakke."], ["En venn gråter. Hva gjør du? Sett i rekkefølge.", ["👀 Se at noen er lei seg", "💬 Spør hva som skjedde", "👂 Lytt til svaret", "🤝 Hjelp til"], "Først må du se det. Så spør du, og så lytter du. Da vet du hvordan du kan hjelpe."], ["Hvordan ble Ida glad igjen? Sett i rekkefølge.", ["🍦 Ida kjøper is", "💦 Isen faller på bakken", "😢 Ida gråter", "🤗 Leo deler isen sin med Ida"], "Hun må ha is før den kan falle. Hun gråter fordi isen falt. Så hjelper Leo."], ["Emil er redd for hunder. Sett i rekkefølge.", ["🐕 En hund kommer", "😨 Emil blir redd", "✋ Emil tar en voksen i hånda", "🙂 Emil blir roligere"], "Hunden kommer først. Da blir Emil redd. Så finner han en voksen, og det hjelper."]]); return RE(x[0], x[1], { t: x[2], f: bilder(x[1].map(q => q.split(" ")[0]).join(" "), 44) }, "Hva må skje først?"); }
    return SP(r.sjanse(.9) ? FOL4 : FOL, 5, r, "Tenk på hva som kan ha skjedd før.");
  }
});

/* ---------- Kroppen ---------- */
const DELER = { hode: "🧠", øre: "👂", hals: "", skulder: "", albue: "", hånd: "✋", mage: "", kne: "", fot: "🦶" };
const KRO = liste(`
1|👅|Hva bruker vi til å smake med?|👅 tunga|🦶 føttene / 👂 ørene|Tunga kjenner om maten er søt, sur, salt eller besk.
1|🧤|Hva har vi votter på?|✋ hendene|🦶 føttene / 👃 nesa|Vottene holder fingrene varme.
1|🧦|Hva har vi sokker på?|🦶 føttene|✋ hendene / 👂 ørene|Sokkene er til føttene.
1|🧣|Hva har vi skjerf rundt?|Halsen|Kneet / Magen|Skjerfet holder halsen varm.
1|🖐️|Hvor mange fingre er det på én hånd?|Fem|To / Ti|Tommel, pekefinger, langfinger, ringfinger og lillefinger. Det blir fem. Noen er født med flere eller færre.
1|🧢|Hva har vi lua på?|Hodet|Albuen / Foten|Lua holder hodet og ørene varme.
1|💪|Hvor bøyer du **armen**?|Ved albuen|Ved kneet / Ved halsen|Albuen er midt på armen. Kneet er midt på beinet.
1|🦵|Hvor bøyer du **beinet**?|Ved kneet|Ved albuen / Ved øret|Kneet er midt på beinet.
3|🦷|Mange barn på 1. trinn mister tenner. Hvorfor?|Det kommer nye, større tenner.|De har pusset for mye. / De har spist for mye brød.|Melketennene faller ut, og de nye skal vare lenge.
3|🥵|Hvorfor blir du svett når du løper?|Kroppen vil kjøle seg ned.|Kroppen har drukket for mye. / Skoene er for store.|Når svetten tørker, blir huden kaldere.
3|🤒|Hvorfor er det lurt å hvile når du er syk?|Kroppen trenger krefter.|Da blir senga varm. / Da vokser håret.|Kroppen jobber med å bli frisk. Hvile hjelper.
3|🧏|Leo snakker med hendene. Hva heter det?|Tegnspråk|Fingermaling / Hopping|Mange som ikke hører, snakker tegnspråk. Det er et helt eget språk.
3|🩹|Hvorfor har vi hud?|Den beskytter kroppen.|Den tygger maten. / Den gjør at vi hører.|Huden holder skitt og vann ute, og den kjenner varme og kulde.
5|👟|Noah løper fort. Ali er god til å tegne. Kim er flink til å trøste. Hvem har den beste kroppen?|Alle kropper er like bra.|Noah, for han er raskest. / Kim, for det er vanskeligst.|Vi er gode til ulike ting. Ingen kropp er best.
5|📺|På TV ser alle helt perfekte ut. Hva er sant?|Ekte kropper er ulike.|Alle ser egentlig sånn ut. / Du må se ut som dem på TV.|Bilder på TV og nett er ofte pyntet på.
5|🍎|To barn er like gamle. Den ene spiser mye mer. Er det feil?|Nei, kropper trenger ulikt.|Ja, alle må spise like mye. / Ja, den ene er syk.|Den som vokser fort eller løper mye, trenger mer mat.
5|🩺|Mia har vært på do mange ganger, og det svir når hun tisser. Hva er lurt?|Si det til en voksen|Holde det hemmelig / Slutte å drikke vann|Det er ikke flaut. Kanskje trenger hun hjelp fra legen.
5|👦 👧|En butikk har skrevet «gutteleker» på bilene. Hva er riktig?|Alle kan leke med biler.|Jenter må velge noe annet. / Bilene virker bare for gutter.|Leker er for alle. Du velger det du liker.
5|👶|Lillebror kan ikke gå ennå. Naboens baby er like gammel og går. Hva er sant?|Barn lærer ting i ulik fart.|Lillebror er lat. / Naboen har byttet baby.|Noen går tidlig, andre senere. Begge deler er vanlig.
5|👖|En jente har kort hår og bukse. Hva kan vi vite om henne?|At hun har kort hår og bukse|At hun vil være gutt / At hun liker fotball|Hår og klær forteller ikke hvem noen er. Da må vi bli kjent med dem.
5|😳|Emil synes det er flaut å snakke om kroppen. Hva er sant?|Det er vanlig å synes det.|Da har han gjort noe galt. / Da må han aldri snakke om den.|Mange synes det er litt flaut. En trygg voksen er vant til det.
12|👀|Hva bruker vi til å se med?|👁️ øynene|👂 ørene / 👃 nesa|Øynene er til å se med.
12|🎵|Hva bruker vi til å høre med?|👂 ørene|👁️ øynene / 🦶 føttene|Ørene er til å høre med.
12|🌼|Hva bruker vi til å lukte med?|👃 nesa|👂 ørene / ✋ hendene|Nesa er til å lukte med.
12|🍎|Hva bruker vi til å tygge med?|🦷 tennene|👃 nesa / 👁️ øynene|Tennene deler maten i små biter.
12|🏃|Hva bruker vi mest når vi løper?|🦵 beina|👂 ørene / 🦷 tennene|Beina bærer oss når vi løper.
12|💭|Hvor er hjernen?|Inni hodet|Inni magen / Inni foten|Hjernen er inni hodet. Den tenker og styrer kroppen.
12|💓|Hva gjør hjertet?|Pumper blod|Tygger maten / Lager hår|Hjertet pumper blod rundt i hele kroppen.
23|🩳|Hva kaller vi delene av kroppen som badetøyet dekker?|Private deler|Skumle deler / Voksne deler|Private betyr at de er dine, og at andre ikke skal ta på dem.
23|🚿|Tiss, vulva og penis er navn på deler av kroppen. Er det lov å si dem?|Ja, det er vanlige ord.|Nei, de er stygge ord. / Nei, bare voksne kan si dem.|Alle deler av kroppen har et navn. Da kan vi snakke om dem.
23|🧍|Alle kropper er …|litt ulike|helt like / feil laget|Noen er høye, noen er lave. Alle kropper er ulike, og det er fint.
23|👓|Leo bruker briller. Hvorfor?|Han ser bedre med dem.|Han hører bedre med dem. / Han er eldre enn de andre.|Briller hjelper øynene.
23|🦻|Noor har høreapparat. Hva hjelper det henne med?|👂 Å høre|👁️ Å se / 👃 Å lukte|Et høreapparat gjør lyden sterkere.
23|👩‍🦽|Ella bruker rullestol. Hva hjelper den henne med?|Å komme fram|Å sove godt / Å høre godt|Rullestolen hjelper Ella dit hun vil.
23|🛌|Når vokser og hviler kroppen best?|😴 Når vi sover|📺 Når vi ser på film / 🍬 Når vi spiser godteri|Kroppen trenger mye søvn for å vokse.
23|🧼|Hvorfor vasker vi hendene?|For å få bort bakterier|For at de skal vokse / For at de skal bli brune|Bakterier er så små at vi ikke ser dem. Noen kan gjøre oss syke.
34|🤰|Hvor vokser en baby før den blir født?|I livmora|I hjertet / I halsen|Livmora er et eget rom inni magen, der babyen vokser.
34|🗓️|Omtrent hvor lenge er babyen inni magen før den blir født?|Ni måneder|Ni dager / Ni år|Det tar rundt ni måneder. Da er babyen klar til å komme ut.
34|👶|Hva trenger en ny baby mest?|🤱 Mat, søvn og kos|🚲 Sykkel og hjelm / 🎒 Sekk og blyant|En baby kan ikke klare seg selv. Den trenger de voksne.
34|⚽|Per sier: «Jenter kan ikke spille fotball.» Hva er sant?|Alle kan spille fotball.|Bare gutter kan spille fotball. / Jenter må se på de andre.|Du velger selv hva du vil leke. Det har ingenting med kjønn å gjøre.
34|💃|Omar vil danse ballett. Hva er sant?|Alle som vil, kan danse.|Gutter får ikke lov til å danse. / Dans er bare for jenter.|Gutter og jenter kan like det samme.
34|💗|Ida liker blått. Emil liker rosa. Hva er sant?|Alle farger er for alle.|Rosa er bare for jenter. / Blått er bare for gutter.|Farger er for alle. Du velger det du liker.
34|😭|Er det lov for gutter å gråte?|Ja, alle kan gråte.|Nei, bare jenter gråter. / Nei, bare babyer gråter.|Tårer kommer når vi er lei oss. Det gjelder alle.
34|🚒|Hvem kan bli brannkonstabel?|De som vil og øver mye|Bare gutter som er sterke / Bare de som har rød bil|Jobber er for alle. Du må lære det du trenger.
45|🪞|Noen ertet Nils fordi han har mange fregner. Hva er sant?|Kroppen til Nils er fin som den er.|Nils må gjemme fregnene sine. / Det er lov å erte om kroppen.|Ingen har lov til å gjøre narr av kroppen til andre.
45|📏|Sara er lavest i klassen. Hva er sant?|Vi vokser i ulik fart.|Sara spiser feil mat. / Sara er ferdig med å vokse.|Noen vokser tidlig, og noen vokser senere. Det er helt vanlig.
45|🧑‍🦰|Hvorfor har vi ulikt hår og ulik hud?|Vi arver det fra slekta vår.|Vi får det av maten vi spiser. / Vi velger det når vi er små.|Mye av utseendet får vi fra dem vi er i slekt med.
45|👭|Tvillinger kan se helt like ut. Er de helt like inni også?|Nei, de er to ulike personer.|Ja, de tenker alltid det samme. / Ja, de liker alltid det samme.|To tvillinger kan være like utenpå, men like ulike ting.
45|🧒|Amina er blitt sju år. Klærne er blitt små. Hva har skjedd?|Kroppen har vokst.|Klærne har sovet for lenge. / Kroppen har krympet.|Barn vokser litt hele tiden. Klærne vokser ikke.
45|🩹|Leo har skrapt kneet. Etter noen dager er såret borte. Hvorfor?|Kroppen kan lage ny hud.|Plasteret ble til hud. / Såret flyttet til foten.|Kroppen kan reparere små sår selv.
45|🏥|Legen må se på magen til Mia. Hva skal legen gjøre først?|Forklare og spørre|Sende alle ut av rommet / Si at det er hemmelig|Legen forklarer hvorfor. En voksen du er trygg på, kan være med hele tiden.
45|🙋|Kim lurer på noe om kroppen. Hva er lurt?|Spørre en trygg voksen|Aldri si det til noen / Tro på det første noen sier|Det finnes ingen dumme spørsmål om kroppen.`);
tips(KRO, [[/beste kroppen|TV ser|lavest|fregner|gutteleker|Jenter kan|ballett|liker blått|gråte|brannkonstabel|kort hår|spiser mye mer|går\. Hva er sant/, "Må alle være like?"], [/Tvillinger|Alle kropper|ulikt hår/, "Tenk på folk du kjenner. Ser alle like ut?"], [/svir|lurer på noe|flaut/, "Hva hadde du sagt til en venn?"], [/lov å si dem/, "Kan vi snakke om noe som ikke har et navn?"], [/legen gjøre først/, "Hva vil du vite før noen undersøker deg?"], [/kneet\. Etter|hud\?/, "Kjenn på huden din. Hva gjør den?"], [/baby/, "Tenk på en baby du har sett, eller et bilde av deg selv."]]);
const ALLE1 = ["⚽ spille fotball", "💃 danse", "🎤 synge", "🍳 lage mat", "🧸 leke med dukker", "🚗 leke med biler", "🌸 like rosa", "🧗 klatre", "🧶 strikke", "🔨 snekre", "🧹 vaske gulvet", "🤸 turne"];
const TAVARE = ["😴 Sove nok", "🥕 Spise grønnsaker", "🏃 Løpe og leke", "🪥 Pusse tennene", "💧 Drikke vann", "🧼 Vaske hendene", "🧢 Bruke lue når det er kaldt", "🧴 Bruke solkrem"], IKKETA = ["🍬 Spise bare godteri", "🌙 Være oppe hele natta", "🛋️ Sitte stille hele dagen", "🦷 Aldri pusse tennene", "🧤 Gå uten votter når det er kaldt", "🥤 Drikke bare brus"];
ferdighet({
  id: "sf1-kropp", fag: "samfunn", trinn: 1, kap: "Meg og kroppen min", navn: "Kroppen vår", ikon: "🧍", om: "Alle kropper er ulike, og alle er bra.",
  forklar: () => [
    { t: "Kroppen har mange deler. Alle delene har et **navn**.", f: kropp({ merk: [[80, 66, "hals"], [120, 106, "albue"], [66, 172, "kne", "end"], [58, 80, "skulder", "end"]] }) },
    { t: "Noen deler er **private**. Det er de som badetøyet dekker. De har også navn: rumpe, vulva og penis. Mange sier tiss.", f: badebarn() },
    { t: "**Alle kropper er ulike.** Noen er høye, noen er lave. Noen har fregner, briller eller rullestol. Alle er bra.", f: bilder("👧🏿 👦🏻 👩‍🦽 👨‍🦰 🧒🏽", 50, true) },
    { t: "Jenter og gutter kan **like det samme**. Alle kan danse, spille fotball, gråte og lage mat.", f: bilder("⚽ 💃 🍳 🚗 🧸", 50, true) },
    { t: "Før du ble født, vokste du i **livmora**. Det er et eget rom inni magen. Der er babyen i rundt ni måneder.", f: bilder("🤰 👶 🧒", 60, true) },
    { t: "Pass på kroppen din: **sov**, **spis** og **lek**. Lurer du på noe? Spør en voksen du er trygg på.", f: bilder("😴 🥕 🏃", 60, true) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på din egen kropp.";
    if (n <= 2 && t < (n < 2 ? .65 : .3)) {
      const N = Object.keys(DELER), k = r.av(N), fig = kropp({ ring: k, hud: r.hel(0, 3), haar: r.hel(0, 3), topp: r.av(["#3b82f6", "#8b5cf6", "#1fb5a8", "#ec4899"]) }), f = r.trekk(N.filter(x => x !== k && !(k === "albue" && x === "hånd") && !(k === "hånd" && x === "albue") && !(k === "øre" && x === "hode") && !(k === "hode" && x === "øre")), n < 2 ? 2 : 3);
      return V(r, "Hva heter delen med rød ring?", k, f, { t: `Ringen er rundt **${{ hode: "hodet", øre: "øret", hals: "halsen", skulder: "skulderen", albue: "albuen", hånd: "hånda", mage: "magen", kne: "kneet", fot: "foten" }[k]}**.`, f: fig }, "Pek på samme sted på deg selv. Hva heter det?", { fig });
    }
    if (n === 1 && t < .8) { const l = r.trekk([["👁️", "se"], ["👂", "høre"], ["👃", "lukte"], ["🦷", "tygge"], ["🦵", "gå"], ["✋", "ta på ting"], ["👅", "smake"], ["🧠", "tenke"]], 3); return PA("Hva bruker vi kroppen til? Finn par.", l, { t: l.map(x => `${x[0]} er til å ${x[1]}.`).join(" "), f: bilder(l.map(x => x[0]).join(" ")) }, "Prøv det på deg selv."); }
    if (n === 2 && t < .5 || n === 3 && t < .3) return TO(r, "Hva er bra for kroppen?", ["💪 Bra", "👎 Ikke bra"], TAVARE, IKKETA, r.hel(4, 5), (a, b) => ({ t: `**${ren(a[0])}** er bra for kroppen. **${ren(b[0])}** er ikke bra.`, f: bilder("😴 🥕 🏃") }), "Hva sier de voksne at kroppen trenger?");
    if (n === 4 && t < .2) { const l = r.trekk(ALLE1, 3); return V(r, `Hvem kan ${og(l.map(ren))}?`, "Alle som vil", ["Bare gutter", "Bare jenter", "Bare voksne"], { t: "Det er ikke kroppen eller kjønnet som bestemmer hva du liker. **Alle** som vil, kan prøve.", f: bilder(l.map(x => x.split(" ")[0]).join(" ")) }, "Må du være gutt eller jente for å gjøre dette?", { fig: bilder(l.map(x => x.split(" ")[0]).join(" ")) }); }
    if (n === 5 && t < .22) { const x = r.av([[["👶 baby", "🧒 barn", "🧑 voksen", "👵 gammel"], "Kroppen forandrer seg hele livet."], [["🤰 I livmora", "👶 Født", "🧸 Lærer å gå", "🎒 Begynner på skolen"], "Først vokser babyen i livmora. Så blir den født. Rundt ettårsalderen lærer mange å gå."], [["🩸 Et sår på kneet", "🧼 Såret blir vasket", "🩹 Plaster på", "✨ Ny hud"], "Såret må være rent før plasteret kommer på. Så lager kroppen ny hud."], [["🦷 Tanna er løs", "🕳️ Tanna faller ut", "🌱 En ny tann vokser", "😁 Den nye tanna er stor"], "Melketennene faller ut. Så vokser de nye tennene fram."]]); return RE(`Sett i riktig rekkefølge. Begynn med «${ren(x[0][0])}».`, x[0], { t: x[1], f: bilder(x[0].map(q => q.split(" ")[0]).join(" "), 44) }, "Hva kommer aller først?"); }
    return SP(KRO, n, r, hint);
  }
});

/* ---------- Grenser ---------- */
const JASIGN = ["🗣️ «Ja, gjerne!»", "🤗 Strekker ut armene", "😄 Ler og sier: «Mer!»", "👍 Tommel opp og smil", "🗣️ «Ja, kom!»", "🙂 Nikker og sier ja", "🗣️ «En gang til!»"], NEISIGN = ["🗣️ «Stopp!»", "🗣️ «Jeg vil ikke»", "✋ Holder hånda foran seg", "🙅 Dytter deg bort", "🚶 Går sin vei", "🙍 Snur seg bort", "😣 Rynker ansiktet", "🗣️ «Slutt!»", "😢 Gråter", "🤐 Blir helt stille og stiv"];
const GRE = liste(`
12|🍓|Bestefar spør: «Vil du sitte på fanget?» Du vil ikke. Hva kan du si?|«Nei takk, ikke nå.»|«Ja, jeg må vel det.» / «Jeg har ikke lov til å si nei.»|Du kan være glad i bestefar og likevel si nei takk.
12|👋|Ali sier hei med high five. Sara vil heller vinke. Hva gjør de?|👋 De vinker|✋ Ali slår i hånda hennes / 😠 De blir uvenner|Sara valgte vinking. Da passer det for begge.
12|🤝|Hvordan ser et tydelig «ja» ut?|😄 Et smil og «Gjerne!»|😐 Et stivt ansikt / 🙍 En som snur seg bort|Når noen vil, kan du se det og høre det.
12|🎒|Du vil låne sekken til Kim. Hva gjør du først?|🙋 Spør Kim|🏃 Tar den og løper / 🤫 Gjemmer den|Sekken er Kims. Da bestemmer Kim.
12|💨|Noen blåser deg i øret. Du liker det ikke. Hva kan du si?|«Slutt, jeg liker det ikke!»|«Blås en gang til da!» / «Jeg må vel tåle det.»|Når du sier det tydelig, vet den andre hva du mener.
12|🛁|Du vil være alene på badet. Hva kan du si?|«Jeg vil være i fred.»|«Kom inn, alle sammen!» / «Jeg har ikke lov til å lukke døra.»|Alle kan trenge å være i fred.
12|👦|Emil vil ikke bære lillesøster på ryggen mer. Hva kan han si?|«Nå er det nok.»|«Jeg må bære deg i hele dag.» / «Nå slipper jeg deg i bakken!»|Du kan si stopp selv om leken var gøy først.
12|🤗|Du vil gi Mia en klem. Hva kan du gjøre først?|Spørre: «Kan jeg få en klem?»|Klemme henne bakfra så hun skvetter / Holde henne godt fast|Spør først. Da kan Mia si ja eller nei.
12|✋|Leo sier: «Stopp!» Hva gjør du?|Jeg stopper med en gang.|Jeg gjør det bare en gang til. / Jeg ler og fortsetter.|Stopp betyr stopp, med en gang.
12|🪶|Noor ler når du kiler henne. Så sier hun: «Slutt!» Hva gjør du?|Jeg slutter.|Jeg kiler litt til. / Jeg kiler hardere.|Selv om hun lo, betyr «slutt» at du skal slutte.
12|🧍|Hvem bestemmer over kroppen din?|Jeg|Vennene mine / Alle andre|Kroppen er din. De voksne hjelper deg å passe på den.
12|👋|Du vil ikke ha klem. Hva kan du si?|«Nei takk!»|«Jeg må vel.» / «Jeg har ikke lov til å si nei.»|Det er lov å si nei takk til en klem.
12|💇|Emil vil kjenne på håret til Amina. Hva gjør han først?|Han spør om lov.|Han drar i det fort. / Han venter til hun ser bort.|Håret er en del av kroppen til Amina. Hun bestemmer.
12|🤼|Dere leker at dere bryter. Ali sier: «Au! Stopp!» Hva gjør du?|Jeg slipper ham.|Jeg holder til han teller til ti. / Jeg holder enda hardere.|Leken er bare gøy når begge vil.
12|📸|Du vil ta et bilde av Sara. Hva gjør du først?|📣 Spør om det er greit|🤫 Tar bildet i smug / 🏃 Tar bildet og løper|Sara bestemmer om hun vil være med på bildet.
12|🚽|Omar er på do og har låst døra. Hva gjør du?|🚪 Venter utenfor|👀 Titter under døra / 👊 Banker hele tiden|Alle har rett til å være i fred på do.
23|👵|Bestemor vil ha et kyss. Ida har ikke lyst. Hva kan Ida gjøre?|Hun kan vinke i stedet.|Hun er nødt til å kysse. / Hun har ikke lov til å si noe.|Du kan være glad i noen og likevel si nei til kyss.
23|🩳|Hva er den viktigste regelen om de private delene dine?|De er bare dine.|Alle kan se på dem. / Du må vise dem fram.|Det du har under badetøyet, er privat.
23|🩺|En lege må noen ganger undersøke kroppen. Hvordan skal det være?|Legen forklarer, og en trygg voksen kan være med.|Legen sier at det er hemmelig for alle. / Barnet må være alene med legen.|Legen hjelper kroppen å bli frisk. Det skal aldri være hemmelig.
23|🧴|En baby trenger hjelp til å vaske seg. Hvem hjelper?|En trygg voksen hjemme|En ukjent på gata / Ingen, babyen klarer det|Små barn trenger hjelp av trygge voksne. Når du blir større, kan du vaske deg selv.
23|🤝|Dette kan du gjøre når noen ikke vil klemme:|👋 Vinke eller si hei|😠 Bli sur og gå / 🤗 Klemme likevel|Det finnes mange fine måter å si hei på.
23|🙈|Hanna blir helt stille og stiv når du holder rundt henne. Hva kan det bety?|At hun ikke har lyst|At du må holde hardere / At hun har sovnet|Ikke alle klarer å si nei høyt. Se på kroppen også.
23|🎽|Du skifter til gym. Hva er en god regel?|Vi lar hverandre skifte i fred.|Vi peker og ler av de andre. / Vi tar bilder av hverandre.|Alle skal være trygge når de skifter.
34|🎂|Hva er en **god** hemmelighet?|🎁 Hva mamma får til bursdagen|💔 At noen gjør deg vondt / 😨 Noe som gjør deg redd|En god hemmelighet er gøy, og alle får vite den til slutt.
34|🤢|En hemmelighet gjør vondt i magen. Hva er lov?|Å fortelle den til en trygg voksen|Bare å tie helt stille / Bare å si den til en bamse|Vonde hemmeligheter skal du aldri bære alene. Det er alltid lov å fortelle.
34|🛡️|En voksen tar på et barn på en måte som er feil. Hvem sin skyld er det?|Den voksnes|Barnets / Vennenes|Det er **aldri** barnets skyld. Barnet kan fortelle det til en annen trygg voksen eller ringe 116 111.
34|🗣️|Hvem kan et barn fortelle vonde ting til?|En voksen barnet er trygg på|Ingen, det må være hemmelig / Bare en som er yngre|Det kan være noen hjemme, en lærer eller helsesykepleieren. De skal hjelpe.
34|🎮|Du sa ja til å leke sisten, men nå vil du ikke mer. Er det lov?|Ja, jeg kan ombestemme meg.|Nei, har jeg sagt ja, må jeg. / Nei, bare den som leder, kan slutte.|Du kan alltid ombestemme deg. Et ja kan bli til et nei.
34|🧍|Noen vil løfte deg opp. Du liker det ikke. Hva kan du si?|«Sett meg ned!»|«Jeg må late som jeg liker det.» / «Jeg har ikke lov til å si noe.»|Det er din kropp. Du kan si fra med tydelig stemme.
45|☎️|Hvilket nummer har Alarmtelefonen for barn og unge?|116 111|123 456 / 10 20 30|På 116 111 svarer voksne som kan hjelpe barn. Det er gratis, og de svarer hele døgnet.
45|👂|Et barn forteller om noe vondt, men den voksne hører ikke etter. Hvem kan hjelpe?|👩‍⚕️ En annen trygg voksen|🚫 Ingen, for nå er det for sent / 👶 Bare et mindre barn|Det finnes alltid en voksen som vil høre. Det er lov å si det igjen.
45|🍿|Olav lener seg på Elle i sofaen. Elle flytter seg litt bort. Hva er lurt?|💬 Spørre: «Vil du ha mer plass?»|🛋️ Flytte etter og lene seg mer / 😠 Si at hun er teit|Når noen flytter seg bort, kan det være et stille nei.
45|🤸|Zara liker å bli kilt. Kim liker det ikke. Hva er sant?|Vi har ulike grenser.|Kim er barnslig. / Zara bestemmer for Kim også.|Det som er gøy for en, kan være vondt for en annen. Derfor spør vi.
45|🧑‍🏫|Læreren tar en gutt i armen fordi en bil kommer fort. Hvorfor er det greit?|Gutten kunne blitt skadet.|Lærere kan gjøre hva de vil. / Gutten hadde vært slem.|Noen ganger må en voksen stoppe deg for at du skal være trygg.
45|💬|Hvorfor er det lurt å spørre før du klemmer?|Da vet du at den andre vil.|Da får du flere klemmer enn alle. / Da slipper du å si hei.|Vi kan ikke gjette hva andre vil. Derfor spør vi.
45|🙌|To venner klemmer. Når er klemmen god?|Når begge vil|Når den er veldig hard / Når den ene blir holdt fast|En god klem er en klem begge vil ha.
45|🔁|I går ville Adam ha klem. I dag vil han ikke. Hva er riktig?|I dag er svaret nei.|Han sa ja i går, så det gjelder. / Han må klemme i dag også.|Vi spør hver gang. Svaret kan være nytt i dag.
45|🧥|Nils sier nei til at du låner jakka hans. Er det hans grense?|Ja, han bestemmer over tingene sine.|Nei, ting har ingen grenser. / Nei, venner må låne bort alt.|Grenser gjelder kroppen, og også tingene og rommet ditt.`);
tips(GRE, [[/nummer/, "Det er mange ettall i nummeret."], [/hemmelighet/, "Hvordan kjennes hemmeligheten i magen?"], [/fortelle vonde|forteller om noe vondt/, "Hvem pleier å hjelpe deg når noe er vanskelig?"], [/sin skyld/, "Hvem har ansvaret: barnet eller den voksne?"], [/En baby|En lege|Læreren tar/, "Hvem skal passe på at barn er trygge?"], [/Zara liker|klemmen god|spørre før|ikke vil klemme|tydelig/, "Hvordan vet du hva den andre vil?"], [/^(Leo|Noor|Dere|Hanna|Olav|Omar|Nils|I går|Ali|Emil vil kjenne|Du vil (låne|gi|ta)|Du skifter)/, "Hva vil den andre? Alle bestemmer over seg selv."]]);
ferdighet({
  id: "sf1-grenser", fag: "samfunn", trinn: 1, kap: "Meg og kroppen min", navn: "Kroppen er min", ikon: "✋", om: "Si ja, si nei og hør når andre sier stopp.",
  forklar: () => [
    { t: "Kroppen din er **din**. Du bestemmer over klemmer, kos og kiling.", f: kropp({ hud: 2, topp: "#8b5cf6" }) },
    { t: "Det er lov å si **nei**. Det er lov å si **stopp**. Du kan si det til både barn og voksne.", f: snakk([["🧒🏾", "Vil du ha en klem?"], ["👧🏻", "Nei takk. Vi kan vinke!"]]) },
    { t: "Når noen sier stopp, stopper vi **med en gang**. Også når det var en lek.", f: bilder("🪶 😄 ✋ 🛑", 54, true) },
    { t: "Ikke alle sier nei med ord. Se på kroppen: Snur de seg bort? Blir de stille? Da kan det bety **nei**. Spør!", f: bilder("🙍 🤐 🙅", 60, true) },
    { t: "Det du har under badetøyet, er **privat**. En voksen kan hjelpe deg med vask, og legen kan undersøke deg. Men det skal **aldri** være hemmelig.", f: badebarn() },
    { t: "Skjer det noe som kjennes feil, er det **aldri** din skyld. Fortell det til en voksen du er trygg på. Du kan også ringe **116 111**.", les: "Skjer det noe som kjennes feil, er det aldri din skyld. Fortell det til en voksen du er trygg på. Du kan også ringe 1 1 6, 1 1 1.", f: kort([["🧒", ""], "→", ["🧑‍🏫", ""], "→", ["☎️", "116 111"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Kroppen er din egen. Tenk på det.";
    if (t < [.45, .4, .25, .15, .1][n - 1]) return TO(r, "Hva betyr **ja**, og hva betyr **stopp**?", ["✅ Ja", "✋ Stopp"], n < 3 ? JASIGN.slice(0, 5) : JASIGN, n < 3 ? NEISIGN.slice(0, 7) : NEISIGN, r.hel(4, n < 3 ? 4 : 6), (a, b) => ({ t: `${ren(a[0])}: Det er et **ja**. ${ren(b[0])}: Det betyr **stopp**.`, f: bilder("🤗 ✋") }), "Hør på ordene, og se på kroppen.");
    if (n >= 3 && t < .4) { const s = r.av(["klemme #", "kile #", "holde # i hånda", "ta bilde av #", "løfte #", "flette håret til #"]), nv = r.av(NAVN), g = r.trekk(NEISIGN.slice(2).filter(x => !/Gråter|Slutt/.test(x)), 2), j = r.trekk(JASIGN.filter(x => /klemme|løfte|kile/.test(s) || !/armene|kom!|Mer/.test(x)), 2); return FL(r, `Du vil ${s.replace("#", nv)}. Når skal du la være?`, g, j, { t: `«${ren(g[0])}» og «${ren(g[1])}» er måter å si nei på uten ord. Da lar du være.`, f: bilder(g.map(x => x.split(" ")[0]).join(" ")) }, "Hvem ser ut til å ha lyst? Hvem gjør det ikke?"); }
    if (n === 5 && t < .5) { const x = r.av([["Hvordan spør vi om en klem? Sett i rekkefølge.", ["💬 Spør: «Vil du ha en klem?»", "👂 Vent på svaret", "✅ Hør «Ja!»", "🤗 Gi en klem"], "Først spør du. Så venter du på svaret. Klemmen kommer bare etter et ja."], ["Dere leker kilelek. Sett i rekkefølge.", ["✅ Begge vil leke", "🪶 Dere kiler hverandre", "✋ Den ene sier stopp", "🛑 Dere slutter med en gang"], "Leken begynner når begge vil, og den slutter når en sier stopp."], ["En vond hemmelighet. Sett i rekkefølge.", ["💔 Hemmeligheten gjør vondt i magen", "🧑‍🏫 Barnet finner en trygg voksen", "💬 Barnet forteller", "🤝 Den voksne hjelper"], "Når en voksen får vite det, kan den voksne hjelpe."]]); return RE(x[0], x[1], { t: x[2], f: bilder(x[1].map(q => q.split(" ")[0]).join(" "), 44) }, "Hva må skje først?"); }
    return SP(GRE, n, r, hint);
  }
});

/* ============================================================
   VENNER OG FAMILIE
   ============================================================ */
// Skolegården: noen leker sammen, og én står alene. Hodene har navn under.
const gaard = (gr, alene, plass) => {
  const alle = gr.slice(); alle.splice(plass, 0, [alene]); let x = 10, ut = "";
  alle.forEach((g, i) => { const w = g.length * 62; if (g.length > 1) ut += `<rect x="${x - 4}" y="16" width="${w + 8}" height="104" rx="22" fill="#22a559" opacity=".18"/><text x="${x + w / 2}" y="30" font-size="20" text-anchor="middle">${["⚽", "🪁", "🪀"][i % 3]}</text>`; g.forEach(([e, n], j) => { ut += A.inn(`<text x="${x + 31 + j * 62}" y="80" font-size="42" text-anchor="middle">${e}</text>` + F.tx(x + 31 + j * 62, 106, n, { s: 15 }), .1 + i * .3 + j * .1); }); x += w + (i < alle.length - 1 ? 30 : 0); });
  return F.svg(x + 10, 128, ut, { maks: 460 });
};
const GODVENN = ["🥪 Dele matpakka", "👂 Høre etter", "⏳ Vente på tur", "🙏 Si unnskyld", "😄 Le sammen", "🤝 Hjelpe til", "👋 Si hei", "💬 Si noe fint", "🖍️ Låne bort fargene", "⚽ Be noen med i leken", "💛 Trøste", "🤫 Ikke fortelle videre noe flaut"], DAARLIGVENN = ["😂 Le av noen", "🙅 Si: Du får ikke være med", "✋ Dytte", "📣 Rope stygge navn", "🙄 Himle med øynene", "🎁 Si: Gi meg noe, ellers er vi uvenner", "🤥 Lyve om en venn", "👉 Peke og hviske", "👑 Alltid bestemme alt", "🏃 Løpe bort når noen kommer"];
const VEN = liste(`
12|🧍|En jente står alene i friminuttet. Hva kan du si?|«Vil du være med?»|«Du kan ikke være med!» / «Hvorfor er du så rar?»|Et lite spørsmål kan gi deg en ny venn.
12|🥪|Leo har glemt matpakka. Hva gjør en god venn?|🥪 Deler med Leo|😋 Spiser alt fort / 😂 Ler av Leo|Når vi deler, blir ingen sultne.
12|🤕|Noor faller og slår seg. Hva gjør en god venn?|🤝 Hjelper henne|📣 Roper «Klossmajor!» / 🏃 Løper bort|En god venn hjelper når noe er vondt.
12|🎲|Det er Emil sin tur i spillet. Hva gjør du?|⏳ Venter på tur|👊 Slår i bordet / 😠 Velter brettet|Da får alle være med, og spillet blir gøy.
12|🖍️|Ida mangler en rød farge. Hva kan du gjøre?|🖍️ Låne bort min|🙈 Gjemme den røde / 😂 Le av henne|Å låne bort er en fin måte å hjelpe på.
12|👋|En ny gutt begynner i klassen. Hva er en fin start?|👋 Si hei|👉 Peke på ham / 🙄 Snu meg bort|Det er skummelt å være ny. Et «hei» hjelper mye.
12|🧱|Du veltet tårnet til Sara. Det var et uhell. Hva sier du?|«Unnskyld! Skal jeg hjelpe deg?»|«Det var et dumt tårn uansett!» / «Du skulle ikke bygd det der!»|Unnskyld og litt hjelp gjør det godt igjen.
12|🏆|Vennen din vant i løping. Hva kan du si?|«Gratulerer!»|«Du jukset!» / «Løping er for babyer!»|Vi kan glede oss når det går bra for andre.
12|🎨|Amina viser deg en tegning. Hva er fint å si?|«Så fine farger!»|«Den var stygg!» / «Jeg kan mye bedre.»|Si noe du liker. Da blir Amina glad.
23|💌|Omar har sagt hvem han er forelsket i. Hva gjør en god venn?|🤫 Holder det for seg selv|📣 Forteller det til alle / 😂 Erter Omar med det|Omar stolte på deg. Det tar du vare på.
23|🧤|Mia gråter fordi votten er borte. Hva kan du gjøre?|🔎 Lete sammen med henne|😂 Synge om votten / 🙄 Si at hun er en baby|To finner lettere enn én, og Mia er ikke alene.
23|🎂|Du skal ha bursdag og be med noen i klassen. Hva er en god regel?|Ingen skal bli holdt utenfor.|Bare de kuleste får komme. / Bare de med store gaver får komme.|Det er vondt å være den eneste som ikke blir bedt.
23|⚽|Tre barn vil være med på ball. Dere er midt i en kamp. Hva er lurt?|Finne plass til dem på lagene|Si at det er fullt for alltid / Kaste ballen over gjerdet|Vi kan nesten alltid finne plass til flere.
23|🗣️|Hvilket ord gjør mest godt?|«Takk!»|«Æsj!» / «Teit!»|«Takk» viser at du ser det andre gjør for deg.
34|👯|Må venner være like?|Nei, venner kan være ulike.|Ja, de må like alt det samme. / Ja, de må være like gamle.|Du kan ha venner som er helt annerledes enn deg.
34|🔢|Kan du ha mer enn én venn?|Ja, så mange du vil.|Nei, bare én om gangen. / Nei, da blir den første sur for alltid.|Du mister ikke en venn når du får en til.
34|🌳|Er det greit å leke alene?|Ja, når du har lyst til det.|Nei, da har du ingen venner. / Nei, det er ikke lov på skolen.|Noen ganger er det godt å være litt alene. Men ingen skal **måtte** være alene.
34|🧢|Ella sier: «Du får bare være med hvis jeg får lua di.» Er det greit?|Nei, vennskap er ikke noe vi kjøper.|Ja, alle må betale for å være med. / Ja, hvis lua er fin nok.|En god venn vil være sammen med **deg**, ikke tingene dine.
34|🕗|Mia lovte å komme, men hun kom ikke. Hva skjer kanskje med vennen hennes?|Han blir skuffet.|Han blir glad. / Han får flere leker.|Når vi lover noe, stoler andre på oss.
34|🙊|Nils sier stygge ting når han er sur. Hva skjer kanskje med vennene hans?|De blir lei seg og går.|De får lyst til å leke mer. / De merker det ikke.|Ordene våre kan gjøre vennskap sterkere eller svakere.
34|💪|Hva gjør et vennskap sterkere?|Å hjelpe hverandre|Å alltid bestemme selv / Å le når den andre gjør feil|Vennskap vokser når begge har det bra.
34|🗣️|Noen sier: «Du får ikke være med, for du snakker rart.» Hva er sant?|Det er urettferdig.|Det er en god regel. / Det er bare en lek.|Ingen skal holdes utenfor for hvordan de snakker eller ser ut.
45|😞|Noen blir ertet og stengt ute dag etter dag. Hva kaller vi det?|Mobbing|En lek / Uflaks|Mobbing er når noen blir plaget mange ganger. Det er aldri lov.
45|🏫|Hvem har ansvar for å stoppe mobbing på skolen?|De voksne på skolen|Den som blir mobbet / Den yngste i klassen|De voksne **må** gjøre noe når de får vite om mobbing.
45|👀|Du ser at noen blir mobbet. Hva er lurt?|🧑‍🏫 Hente en voksen|😂 Le sammen med de andre / 🤐 Gå bort og ikke si noe|En voksen kan stoppe det. Og du kan være grei mot den som blir plaget.
45|📢|Er det sladring å si fra om mobbing?|Nei, det er å hjelpe.|Ja, og det er ikke lov. / Ja, det må holdes hemmelig.|Når noen har det vondt, er det alltid riktig å si fra.
45|👧 👦 👧|Hanna er redd for å miste Kim, for nå leker Kim med Zara også. Hva kan hjelpe?|Å leke alle tre sammen|Å si at Zara må gå / Å slutte å snakke med Kim|Det er plass til flere i et vennskap.
45|🍌|Adam lo da Nils falt. Neste dag vil ikke Nils leke med Adam. Hvorfor?|Latteren gjorde vondt.|Nils liker ikke å leke. / Nils har glemt hvem Adam er.|Det vi gjør i dag, kan bety noe i morgen også.
45|🔁|Maja sier unnskyld, men gjør det samme hver dag. Hva mangler?|Å slutte med det|Å si det mye høyere / Å si det to ganger|Et ekte unnskyld betyr at vi prøver å gjøre det bedre.
45|🌍|Linh snakker lite norsk ennå. Hva kan dere lett leke sammen?|⚽ En lek med ball|📜 Å løse vanskelige gåter / 📻 Å høre på lange historier|I noen leker trenger vi nesten ingen ord.
45|👩‍🦽|Dere leker på klatrestativet. Tiril i rullestol vil være med. Hva er lurt?|Finne en lek på bakken|La Tiril se på fra benken / Klatre enda høyere opp|Når vi endrer leken litt, kan alle være med.
45|🌤️|To venner kranglet i går. I dag leker de. Hva har nok skjedd?|De har snakket sammen.|De har byttet navn. / De har glemt hverandre.|Det går an å bli venner igjen etter en krangel.
45|🏠|Bestevennen din flytter langt bort. Kan dere fortsatt være venner?|💌 Ja, vi kan ringe og skrive|🚫 Nei, det er ikke mulig / 🚷 Nei, bare naboer er venner|Vennskap kan vare selv om dere bor langt fra hverandre.
45|🎭|Yusuf er stille i klassen, men ler mye hjemme. Hva kan hjelpe ham på skolen?|At noen blir kjent med ham|At alle roper på ham / At ingen bryr seg|Mange er stille til de blir trygge.`);
const VENREKKE = [
  ["Hva skjedde med tårnet? Sett i rekkefølge.", ["🧱 Olav velter tårnet til Elle", "😢 Elle blir lei seg", "🙏 Olav sier unnskyld", "🤝 De bygger et nytt sammen"], "Tårnet falt først. Da ble Elle lei seg. Så sa Olav unnskyld."],
  ["Hvordan fikk Yusuf en venn? Sett i rekkefølge.", ["🚪 Yusuf er ny i klassen", "👋 Tiril sier hei til ham", "⚽ De to spiller ball", "🎂 Yusuf ber Tiril i bursdagen"], "Først er Yusuf ny. Et «hei» ble til lek, og leken ble til vennskap."],
  ["Hvordan løste de krangelen? Sett i rekkefølge.", ["⚽ To barn vil ha den samme ballen", "😠 De krangler om den", "💬 De slutter å rope og snakker", "🔁 De bytter på"], "Krangelen kom fordi begge ville ha ballen. Da de snakket, fant de en løsning."],
  ["Hva gjorde Mia? Sett i rekkefølge.", ["🧍 Ali står alene", "👀 Mia ser det", "💬 Mia spør om han vil være med", "😄 Ali og Mia leker"], "Mia måtte først se at Ali sto alene. Så spurte hun."],
  ["Hva skjedde med votten? Sett i rekkefølge.", ["🧤 Sara mister votten sin", "😢 Sara blir lei seg", "🔎 Leo hjelper henne å lete", "🎉 De finner votten i snøen"], "Først er votten borte. Så hjelper Leo, og til slutt finner de den."],
  ["Hvordan hjalp Noor? Sett i rekkefølge.", ["😞 Noen erter Emil", "👂 Noor hører det", "🧑‍🏫 Noor henter en voksen", "🛑 Den voksne stopper det"], "Noor hørte ertingen og hentet en voksen. Så ble det slutt."]];
ferdighet({
  id: "sf1-venner", fag: "samfunn", trinn: 1, kap: "Venner og familie", navn: "Å være venner", ikon: "🤝", om: "Hva gjør en god venn, og hva gjør vi når det blir vanskelig?",
  forklar: () => [
    { t: "En venn er en du har det **godt** sammen med. Dere ler, leker og hjelper hverandre.", f: bilder("👧🏽 ⚽ 👦🏻", 60, true) },
    { t: "Gode venner **deler**, **venter på tur** og **hører etter**.", f: kort([["🥪", "deler"], ["⏳", "venter"], ["👂", "lytter"]]) },
    { t: "Ser du en som er alene? Spør: «Vil du være med?» Ingen skal **måtte** være alene.", f: gaard([[["👧🏻", "Ida"], ["👦🏽", "Ali"]], [["🧒🏿", "Kim"], ["👧🏽", "Noor"]]], ["🧒🏼", "Leo"], 1) },
    { t: "Alle kan gjøre noe dumt. Da sier vi **unnskyld** og prøver å gjøre det godt igjen.", f: snakk([["👦🏻", "Unnskyld at jeg veltet tårnet."], ["👧🏾", "Takk. Vil du hjelpe meg å bygge?"]]) },
    { t: "Venner kan være **ulike**. Du kan også ha mange venner på en gang.", f: bilder("👧🏿 👦🏻 👩‍🦽 🧒🏽", 56, true) },
    { t: "Blir noen ertet eller stengt ute mange ganger, er det **mobbing**. Det er aldri lov. Si fra til en voksen!", f: bilder("😞 👀 🧑‍🏫 🛑", 54, true) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Hvordan hadde du hatt det hvis det var deg?";
    if (n <= 2 && t < (n < 2 ? .35 : .18)) { const nv = r.trekk(NAVN.filter(x => x.length < 6), 5), h = nv.reduce((a, x) => [...a, hode(r, x, a)], []), P = nv.map((x, i) => [h[i], x]), fig = gaard([[P[1], P[2]], [P[3], P[4]]], P[0], r.hel(0, 2)); return V(r, "Hvem kan trenge en å leke med?", `${P[0][0]} ${P[0][1]}`, [P[r.hel(1, 2)], P[r.hel(3, 4)]].map(q => q.join(" ")), { t: `**${P[0][1]}** står alene. De andre leker sammen to og to.`, f: fig }, "Hvem har ingen ved siden av seg?", { fig }); }
    if (t < [.6, .45, .3, .1, 0][n - 1]) return TO(r, "Hva gjør en **god venn**?", ["💛 God venn", "👎 Ikke god venn"], GODVENN, DAARLIGVENN, r.hel(4, n < 3 ? 4 : 6), (a, b) => ({ t: `**${ren(a[0])}** gjør andre glade. **${ren(b[0])}** gjør andre lei seg.`, f: bilder(`${a[0].split(" ")[0]} 💛`) }), hint);
    if (n >= 3 && t < (n === 5 ? .22 : .48)) { const x = r.av(VENREKKE); return RE(x[0], x[1], { t: x[2], f: bilder(x[1].map(q => q.split(" ")[0]).join(" "), 44) }, "Hva må ha skjedd før det andre kunne skje?"); }
    if (n >= 4 && t < (n === 5 ? .4 : .58)) { const nv = r.av(NAVN), l = r.trekk(GODVENN, 2), f = r.trekk(DAARLIGVENN, 2); return FL(r, `${nv} vil være en god venn. Hva kan ${nv} gjøre?`, l, f, { t: `**${ren(l[0])}** og **${ren(l[1])}** gjør det lett å bli venner.`, f: bilder(l.map(q => q.split(" ")[0]).join(" ")) }, "Hva får andre til å smile?"); }
    return SP(VEN, n, r, hint);
  }
});

/* ---------- Enig og uenig ---------- */
const LEK = ["bade", "sykle", "tegne", "spille ball", "bygge hytte", "lese bok", "bake kake", "ake", "leke sisten", "hoppe tau", "spille kort", "lage snømann"];
const FAKTA = ["🧊 Is er kald", "🐟 Fisker lever i vann", "☀️ Sola varmer", "🐕 Hunder har fire bein", "🐄 Kyr spiser gress", "🚲 En sykkel har to hjul", "🗓️ Uka har sju dager", "⚽ En ball kan rulle", "🥚 Høner legger egg", "🌧️ Regn er vann"], SYNES = ["🍦 Sjokoladeis er best", "🎨 Blått er finest", "🏊 Bading er gøy", "🥦 Brokkoli er ekkelt", "🐱 Katter er søtest", "🌧️ Regn er kjedelig", "📚 Lesing er morsomt", "🌶️ Sterk mat er godt", "⚽ Fotball er gøyest", "❄️ Vinteren er finest", "🎵 Høy musikk er fint"];
// Stemmer: hver hånd er én stemme. l: [["🍦", "is", 3], …]
const stemmer = l => F.svg(360, l.length * 50 + 10, l.map(([e, t, a], i) => `<text x="26" y="${40 + i * 50}" font-size="32" text-anchor="middle">${e}</text>` + F.tx(52, 38 + i * 50, t, { s: 18, a: "start" }) + Array.from({ length: a }, (_, j) => A.inn(`<text x="${152 + j * 34}" y="${40 + i * 50}" font-size="28" text-anchor="middle">✋</text>`, .2 + (i * 3 + j) * .12)).join("")).join(""), { maks: 420 });
const VALGT = [["🍦", "is"], ["🍰", "kake"], ["🎬", "film"], ["🎲", "spill"], ["🏊", "bading"], ["⚽", "fotball"], ["🎨", "maling"], ["🎵", "sang"], ["🌲", "skogtur"], ["🛷", "aking"], ["🍕", "pizza"], ["🧩", "puslespill"]];
const UEN = liste(`
12|🍦 🍎|Mia vil ha is. Leo vil ha eple. Hva kan de gjøre?|Velge hver sin|Krangle til det blir mørkt / Kaste både isen og eplet|Her kan begge få det de vil. De trenger ikke velge likt.
12|🚲|To barn vil låne den samme sykkelen. Hva er rettferdig?|🔁 Bytte på|💪 Den sterkeste får den / 🔨 Ødelegge sykkelen|Når de bytter på, får begge sykle.
12|🍰|Det er ett kakestykke og to barn. Hva er rettferdig?|🔪 Dele det i to|😋 Den raskeste tar alt / 🗑️ Kaste kaka|Når de deler likt, får begge kake.
12|🎲|Begge vil begynne i spillet. Hva er rettferdig?|🎲 Kaste terning|📣 Rope høyest / 😠 Ta spillet og gå|Terningen vet ikke hvem som kaster. Da er det likt for begge.
12|🎵|Klassen skal velge én sang. Mange vil ulike ting. Hva er lurt?|✋ Stemme|👊 Slåss om det / 👑 La én bestemme alltid|Når vi stemmer, får alle si hva de vil.
12|👂|Vennen din mener noe annet enn deg. Hva gjør du først?|👂 Lytter ferdig|🙉 Holder meg for ørene / 📣 Roper høyere|Da finner du ut hva vennen din mener, og hvorfor.
12|💬|Hvordan kan du si at du er uenig?|«Jeg tenker noe annet.»|«Du er helt dum!» / «Hold munn, jeg har rett!»|Vi kan være uenige og snakke fint likevel.
12|👫|Kan venner være uenige?|Ja, og fortsatt være venner.|Nei, da er de ikke venner mer. / Nei, venner mener alltid det samme.|Alle venner er uenige av og til.
12|🎨|Noor synes rødt er finest. Emil synes blått er finest. Hvem har feil?|Ingen av dem|Noor har feil / Emil har feil|Vi kan like ulike farger. Det finnes ikke noe feil svar.
23|🏖️ 🏔️|Mamma vil til sjøen. Noor vil til fjellet. Hva er rettferdig?|Sjøen nå og fjellet neste gang|Bare gå dit mamma vil, hver gang / Krangle hjemme hele helgen|Da får begge velge hver sin gang.
23|🏰 ⛵|Omar vil tegne slott. Ida vil tegne båt. Hva kan de tegne sammen?|Et slott ved sjøen med en båt|Bare slott, og Ida må se på / Ingenting, for de er uenige|I én tegning kan det være plass til begge ideene.
23|🟥 🟦|Emil vil ha rødt flagg i hytta. Sara vil ha blått. Hvordan får begge litt?|Et flagg med rødt og blått|Et helt svart flagg / Ikke noe flagg i det hele tatt|Med to farger på flagget får både Emil og Sara noe de liker.
23|🪑|Tre barn vil sitte ved vinduet. Det er én plass. Hva er rettferdig?|En ny får plassen hver dag|Den som dytter best, får den / Den samme sitter der alltid|Når vi bytter, får alle prøve.
23|🗣️|Hvem får si hva de mener i klassen?|Alle|Bare de som er flinke / Bare de som roper|Alle har lov til å si hva de mener. Da må vi også lytte.
34|🌶️|Zara elsker sterk mat. Nils synes det brenner i munnen. Hvorfor er de uenige?|De er vant til ulik mat.|En av dem må lyve. / Nils har ikke smakt mat før.|Det vi er vant til, betyr mye for hva vi liker.
34|🏙️ 🐄|Kim vil bo i byen. Elle vil bo på gård. Hvorfor kan de mene ulikt?|De liker ulike ting.|Bare én av dem kan ha rett. / Elle vet ikke hva en by er.|Kim liker kanskje butikker og busser. Elle liker kanskje dyr og god plass.
34|🐶|Ali vil ha hund. Søstera hans får vondt i øynene av hundehår. Hvorfor sier hun nei?|🤧 Hun er allergisk|😈 Hun vil være slem / 🐕 Hun vil ha to hunder|Det finnes ofte en god grunn. Spør: Hvorfor vil du ikke?
34|🎵 😴|Mia vil høre høy musikk om kvelden. Morfar vil ha det stille. Hvorfor?|😴 Han skal sove|👂 Han har ingen ører / 😠 Han liker ikke Mia|Mia og morfar trenger ulike ting på samme tid.
34|🧣|Pappa sier at Jonas må ha lue. Jonas vil ikke. Hvorfor sier pappa det?|Han vil at Jonas skal være varm.|Han vil at lua skal bli brukt opp. / Han liker å være streng.|Voksne bestemmer noen ting for at barn skal være trygge.
34|⚖️|Hva betyr det å møtes på midten?|Begge får litt av det de vil.|Den ene får alt. / Ingen får si noe.|Da må begge gi litt, men begge får også litt.
34|👂|Hvorfor er det lurt å lytte til en du er uenig med?|Du kan lære noe nytt.|Da slipper du å tenke selv. / Da må du alltid gi deg.|Den andre vet kanskje noe du ikke har tenkt på.
34|🔄|Er det lov å ombestemme seg?|Ja, når du har tenkt mer.|Nei, du må alltid mene det samme. / Nei, da er du en juksemaker.|Vi kan lære noe nytt og så mene noe annet.
45|🍬|Leo vil ha godteri hver dag. Hva er en god grunn til å si **nei**?|🦷 Tennene kan få hull|😋 Godteri smaker godt / 🌈 Godteri har fine farger|De to andre er grunner til å si **ja**. Hull i tennene er en grunn til å si nei.
45|🐰|Klassen vil ha kanin i klasserommet. Hva er en god grunn til å si **nei**?|🤧 Noen er allergiske|🥰 Kaniner er søte / 📚 Vi kan lære om dyr|Allergi gjør at noen blir syke. Det er en god grunn til å si nei.
45|🐰|Klassen vil ha kanin i klasserommet. Hva er en god grunn til å si **ja**?|💛 Vi lærer å passe på dyr|🤧 Noen er allergiske / 🧹 Buret må vaskes ofte|De to andre er grunner til å si nei.
45|🌧️|Det regner. Hva er en god grunn til å gå **ut** likevel?|🏃 Kroppen trenger å leke ute|💦 Klærne blir våte / 🥶 Fingrene kan fryse|De to andre er grunner til å bli inne.
45|📱|Noen vil bruke mobil i timen. Hva er en god grunn til å si **nei**?|🧠 Da lærer vi mindre|🎮 Det er gøy å spille / 📸 Da kan vi ta bilder|Når vi ser på mobilen, hører vi ikke etter.
45|⏰|Noen vil ha lengre friminutt. Hva er en god grunn til å si **ja**?|🤸 Da får vi leke mer|🌙 Da slutter skolen senere / 🥶 Det er kaldt ute om vinteren|De to andre er grunner til å si nei.
45|🌙|Barna vil være oppe lenge. Hva er en god grunn til å si **nei**?|😴 Kroppen trenger søvn|🎬 Filmen er spennende / ⭐ Vi kan se på stjernene|De to andre er grunner til å si ja.
45|🚶|Amina mener at alle bør gå til skolen. Hva er en god grunn til å si **ja**?|🌱 Lufta blir renere|🏔️ Noen bor langt unna / 🥱 Noen er trøtte|Færre biler gir renere luft. De to andre er grunner til å si nei.
45|🚌|Hvorfor kan ikke **alle** gå til skolen?|🏔️ Noen bor langt unna|💪 Det er sunt å gå / 👫 Vi møter venner på veien|Vi har det ulikt. Derfor velger vi ulikt.
5|🏕️|Klassen skal på tur. Noen vil til skogen, noen til museet. Hvordan kan alle bli fornøyde?|Skogen nå og museet senere|Bli på skolen hele dagen / La de høyeste bestemme|Når begge turene blir noe av, får alle det de ønsket. De må bare vente litt.
5|🎂|Emil og Ida har bursdag på samme dag. Begge vil ha fest med klassen. Hva er en god løsning?|🎉 Ha én fest sammen|😠 Se hvem som får flest gjester / 🤐 Ikke fortelle noen om det|Sammen kan de dele på jobben, og ingen må velge.
5|🧒|Lillesøster gråter fordi hun fikk velge sist. Hva er rettferdig neste gang?|La henne velge først|La henne velge sist igjen / Ikke la henne velge|Når vi bytter på å velge først, blir det likt til slutt.
5|⚖️|Er det alltid rettferdig at alle får **helt likt**?|Nei, vi kan trenge ulikt.|Ja, alltid. / Ja, unntatt på søndager.|En stor mann trenger større sko enn et barn. Da er det rettferdig med ulike sko.
5|🗳️|Klassen stemte. Du tapte. Hva er lurt?|Være med på det som ble valgt|Ødelegge for de andre / Si at stemmene ikke teller|Neste gang er det kanskje ditt forslag som vinner.
5|✋|Fem vil ha fotball. Én vil tegne. Det blir fotball. Hva er fint å gjøre for den ene?|La den ene velge neste gang|Si at den ene tok feil / Le av den som tapte|Når vi stemmer, skal vi også tenke på dem som ikke fikk det som de ville.
5|📅|To barn er uenige om hvor mange dager uka har. Hvordan finner de svaret?|📅 Ser i en kalender|✋ Stemmer om det / 🎲 Kaster terning|Noe er sant uansett hva vi synes. Da sjekker vi.
5|📏|To barn er uenige om hvem som er høyest. Hvordan finner de svaret?|📏 Måler seg|✋ Stemmer om det / 📣 Roper høyest|Høyde kan vi måle. Da trenger vi ikke krangle.
5|🌧️|To barn er uenige om det regner ute. Hvordan finner de svaret?|🪟 Ser ut av vinduet|🎲 Kaster terning / ✋ Stemmer om det|Vi kan sjekke det selv. Da vet vi det.
5|🍓 🍫|To barn er uenige om hvilken is som er best. Kan de finne ut hvem som har rett?|Nei, vi liker ulike ting.|Ja, de kan måle isen. / Ja, den eldste har rett.|Smak er noe vi **synes**. Der finnes det ikke ett riktig svar.
5|🥕|Kan du mene at gulrot er best, selv om alle andre mener noe annet?|Ja, jeg bestemmer hva jeg mener.|Nei, jeg må mene det samme som dem. / Nei, da må jeg slutte i klassen.|Du trenger ikke mene det samme som de andre.`);
tips(UEN, [[/grunn til å si \*\*nei/, "Hva er ikke så bra med det? Det er en grunn til å si nei."], [/god grunn til/, "Hva er bra med det?"], [/finner de svaret|har rett/, "Er det noe vi kan sjekke, eller noe vi synes?"], [/kan du si at/, "Hvordan vil du at andre skal si det til deg?"], [/mener noe annet enn deg/, "Hvordan finner du ut hva vennen din tenker?"], [/Hvorfor|mene ulikt/, "Hva liker, trenger eller vet hver av dem?"], [/betyr det/, "Tenk på en krangel der begge ble fornøyde til slutt."], [/mene|uenige\?|ombestemme|har feil/, "Er det lov å tenke ulikt?"], [/Du tapte|for den ene/, "Hva hadde du likt at de andre gjorde?"]]);
ferdighet({
  id: "sf1-uenig", fag: "samfunn", trinn: 1, kap: "Venner og familie", navn: "Enig og uenig", ikon: "⚖️", om: "Vi liker ulike ting. Finn løsninger som er rettferdige.",
  forklar: () => [
    { t: "Vil dere det **samme**, er dere **enige**.", f: snakk([["👧🏽", "Jeg vil bade!"], ["👦🏻", "Det vil jeg også!"]]) },
    { t: "Vil dere **ulike** ting, er dere **uenige**. Det er helt vanlig, også for venner.", f: snakk([["👧🏽", "Jeg vil bade!"], ["👦🏻", "Nei, jeg vil heller sykle!"]]) },
    { t: "Vi er uenige fordi vi **liker**, **trenger** og **har opplevd** ulike ting. Spør: «Hvorfor vil du det?»", f: bilder("🍓 🤔 🍫", 60, true) },
    { t: "Finn en løsning som er rettferdig: **Bytt på**, **del** eller **trekk lodd**.", f: kort([["🔁", "bytte på"], ["🔪", "dele"], ["🎲", "lodd"]]) },
    { t: "Er dere mange, kan dere **stemme**. Hver hånd er én stemme. Her ble det is.", f: stemmer([["🍦", "is", 5], ["🍰", "kake", 3]]) },
    { t: "Noe er sant uansett: Uka har sju dager. Det kan vi **sjekke**. Men «is er best» er noe vi **synes**.", f: kort([["🗓️", "sant"], ["🍦", "synes"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Får begge to noe? Da er det ofte rettferdig.";
    if (t < [.55, .3, .15, 0, 0][n - 1]) {
      const [a, b] = r.trekk(LEK, 2), k = r.hel(0, 2), H = r.trekk(HODER, 2), s2 = k === 0 ? r.av(["Det vil jeg også!", `Ja, la oss ${a}!`, "Ja, det er gøy!"]) : k === 1 ? r.av([`Nei, jeg vil ${b}!`, `Jeg vil heller ${b}.`]) : r.av(["Hva er klokka?", "Jeg har ny lue.", "Se, en fugl!", "Hvor er pappa?"]), S = ["😀 Ja, de er enige", "🙃 Nei, de er uenige", "🤷 Vi vet ikke ennå"], fig = snakk([[H[0], `Jeg vil ${a}!`], [H[1], s2]]);
      return V(r, "Er de to enige?", S[k], S.filter((_, i) => i !== k), { t: k === 0 ? `Begge vil **${a}**. Da er de enige.` : k === 1 ? `Den ene vil **${a}**, og den andre vil **${b}**. Da er de uenige.` : "Den andre svarte på noe helt annet. Da må vi spørre en gang til.", f: fig }, "Hør hva hver av dem sier. Vil de det samme?", { fig, les: `Er de to enige? Den ene sier: Jeg vil ${a}! Den andre sier: ${s2}` });
    }
    if (n >= 1 && n <= 4 && t > (n === 1 ? .8 : .72)) {
      const a = r.hel(1, 5), l = r.trekk(VALGT, n < 3 ? 2 : 3), v = r.trekk([1, 2, 3, 4, 5, 6], l.length), S = l.map((x, i) => [...x, v[i]]), m = S.slice().sort((x, y) => y[2] - x[2])[0], fig = stemmer(S);
      if (n < 3 || a < 3) return V(r, "Klassen stemte. Hva ble valgt?", `${m[0]} ${m[1]}`, S.filter(x => x !== m).map(x => `${x[0]} ${x[1]}`).concat(n < 3 ? [r.av(VALGT.filter(x => !l.includes(x)))].map(x => `${x[0]} ${x[1]}`) : []), { t: `${stor1(m[1])} fikk **${m[2]}** stemmer. Det er flest.`.replace("**1** stemmer", "**1** stemme"), f: fig }, "Tell hendene. Hvor er det flest?", { fig });
      const x = r.av(S); return { type: "tall", sp: `Hvor mange stemte på **${x[1]}**?`, svar: x[2], fig, hint: "Hver hånd er én stemme. Tell dem.", losning: { t: `Det er **${x[2]}** ${x[2] === 1 ? "hånd" : "hender"} ved ${x[1]}.`, f: fig } };
    }
    if (n >= 3 && t < (n === 3 ? .4 : .3)) return TO(r, "Er det sant uansett, eller er det noe noen synes?", ["✅ Sant uansett", "💭 Noen synes det"], FAKTA, SYNES, r.hel(4, n < 5 ? 5 : 6), (a, b) => ({ t: `«${ren(a[0])}» kan vi sjekke. «${ren(b[0])}» er noe noen synes. Andre kan synes noe annet.`, f: kort([[a[0].split(" ")[0], "sant"], [b[0].split(" ")[0], "synes"]]) }), "Kan vi sjekke det? Eller kan to barn mene ulikt?");
    return SP(UEN, n, r, hint);
  }
});

/* ---------- Familier ---------- */
const VOKSNE = [["👩 👨", "mamma og pappa"], ["👩🏻 👩🏽", "to mammaer"], ["👨🏼 👨🏾", "to pappaer"], ["👩🏽", "mamma"], ["👨🏻", "pappa"], ["👵🏼", "mormor"], ["👴🏽", "farfar"], ["👵🏽 👴🏼", "mormor og morfar"], ["👩 👵", "mamma og mormor"], ["👨🏾 👴🏾", "pappa og farfar"]];
const SMAA = [["", ""], ["👶", "en baby"], ["👧🏻", "en søster"], ["👦🏽", "en bror"], ["👧🏼 👦🏻", "en søster og en bror"]], DYR = [["", ""], ["", ""], ["🐱", "en katt"], ["🐶", "en hund"]];
const fam = r => { const a = r.av(VOKSNE), b = r.av(SMAA), c = r.av(DYR); return { e: [a[0], b[0], c[0]].filter(Boolean).join(" "), t: og([a[1], b[1], c[1]].filter(Boolean).join("|").replace(/ og /g, "|").split("|")), n: [a[0], b[0]].filter(Boolean).join(" ").split(" ").length, dyr: c[1] }; };
const TREET = { mormor: ["👵🏼", 45, 50], morfar: ["👴🏼", 115, 50], farmor: ["👵🏽", 235, 50], farfar: ["👴🏽", 305, 50], mamma: ["👩", 80, 150], pappa: ["👨", 270, 150], deg: ["🧒", 175, 250], tante: ["👩‍🦰", 10, 150], onkel: ["🧔", 340, 150] };
// Familietre: spor er den som skal finnes
const slektstre = (spor, utvid = false, skjul = false) => { const L = (x1, y1, x2, y2) => F.linje(x1, y1, x2, y2, { f: "graa", b: 3 }), T0 = utvid ? 30 : 0; let ut = L(45, 40, 115, 40) + L(235, 40, 305, 40) + L(80, 40, 80, 130) + L(270, 40, 270, 130) + L(80, 140, 270, 140) + L(175, 140, 175, 230) + (utvid ? L(10, 100, 80, 100) + L(10, 100, 10, 130) + L(270, 100, 340, 100) + L(340, 100, 340, 130) : ""); Object.entries(TREET).forEach(([k, [e, x, y]], i) => { if (!utvid && (k === "tante" || k === "onkel")) return; ut += A.inn(`<circle cx="${x}" cy="${y - 10}" r="27" fill="${k === spor ? "#ffd23f" : "var(--kort)"}" stroke="${k === spor ? "#ff5a45" : "var(--kant)"}" stroke-width="${k === spor ? 4 : 2.5}"/><text x="${x}" y="${y + 3}" font-size="34" text-anchor="middle">${e}</text>` + F.tx(x, y + 35, k === spor ? "?" : skjul && y < 60 ? "" : k, { s: 16, f: k === spor ? "rod" : "ink" }), .1 + i * .12); }); return F.svg(350 + 2 * T0, 292, `<g transform="translate(${T0} 0)">${ut}</g>`, { maks: 420 }); };
const SLEKT = linjer(`
mammaen til mamma|mormor|farmor tante oldemor
pappaen til mamma|morfar|farfar onkel oldefar
mammaen til pappa|farmor|mormor tante kusine
pappaen til pappa|farfar|morfar onkel fetter
søstera til mamma|tante|mormor kusine farmor
søstera til pappa|tante|farmor kusine mormor
broren til mamma|onkel|fetter morfar farfar
broren til pappa|onkel|farfar fetter morfar
sønnen til onkel|fetter|bror farfar onkel
dattera til tante|kusine|søster mormor tante
mammaen til mormor|oldemor|farmor tante kusine
pappaen til farfar|oldefar|morfar onkel fetter`);
const FAMI = liste(`
12|👶|Hva kaller vi en gutt som har de samme foreldrene som deg?|bror|onkel / farfar|Gutten er **broren** din. En jente ville vært søstera di.
12|👭|To søsken ble født på samme dag. Hva er de?|tvillinger|naboer / tanter|To søsken som blir født sammen, er tvillinger.
12|🏠 🏠|Omar bor en uke hos mamma og en uke hos pappa. Hvor mange hjem har Omar?|To hjem|Ingen hjem / Fem hjem|Omar har et hjem hos mamma og et hjem hos pappa.
12|👩🏻 👩🏽 👧🏽|Ida har to mammaer. Hva er riktig?|De er en familie.|Den ene må være naboen. / Det mangler en i familien.|Noen barn har to mammaer. Noen har to pappaer. Det er familier.
12|👨🏽 👦🏽|Ali bor sammen med pappaen sin. Hvor mange må til for å være en familie?|To er nok.|Det må være minst fire. / Det må være minst ti.|En familie kan være liten eller stor.
12|👵 🧒|Kim bor hos mormor. Hva er riktig?|Kim og mormor er en familie.|Mormor kan ikke ha barn hos seg. / Kim har ingen familie.|Mange barn bor sammen med besteforeldre.
23|🏡|Leo bor i et **fosterhjem**. Hva betyr det?|Andre trygge voksne tar vare på ham.|Han bor helt alene i et stort hus. / Han er på ferie og bor på hotell.|Noen foreldre kan ikke passe på barna sine. Da får barna bo hos andre voksne.
23|💛|Zara er **adoptert**. Hva er riktig?|Familien er hennes for alltid.|Hun er bare på besøk i familien. / Hun må flytte når hun begynner på skolen.|Zara ble født av en annen mor. Nå har hun en ny familie, og den er helt ekte.
23|💍|Mamma har fått en ny mann. Hva kan vi kalle ham?|bonuspappa|farfar / kusine|Noen sier **stefar**, og mange sier **bonuspappa**.
23|👫|Nils har samme mamma som Ella, men en annen pappa. Hva er de?|halvsøsken|tvillinger / naboer|Halvsøsken har én felles forelder.
23|🤗|Hva er det viktigste i en familie?|At vi tar vare på hverandre|At alle har likt hår / At vi er mange nok|Det er omsorg som gjør en familie.
23|🐕|Noor sier at hunden er med i familien. Hvorfor sier hun det?|De er glade i hunden.|Hunden går på skolen. / Hunden er onkelen hennes.|Mange synes at dyrene deres hører til i familien.
34|👧🏻|Hva er **du** for mormor?|barnebarn|søskenbarn / oldemor|Mormor er mammaen til mamma. Du er barnebarnet hennes.
34|👦🏽|Hva kaller vi barna til tante og onkel?|søskenbarn|søsken / besteforeldre|Fetter og kusine er begge **søskenbarn**.
34|🧳|Emil er hos pappa i helgen. Hva kan være fint når man har to hjem?|🧸 Å ha en favorittbamse med|🚪 Å aldri pakke sekken / 🤐 Å ikke si hva man savner|Å ha med noe kjent gjør det lettere å bytte hjem.
34|🍽️|Hos Sara tar de av seg skoene. Hos Jonas går de med sko inne. Hva er riktig?|Familier har ulike regler.|Bare Saras familie gjør det rett. / Jonas må flytte til Sara.|Når du er på besøk, følger du reglene der.
34|🗣️|Hjemme snakker Linh vietnamesisk. På skolen snakker hun norsk. Hva er riktig?|Hun kan to språk.|Hun må glemme det ene språket. / Hun kan ikke lære å lese.|Mange familier snakker flere språk. Det er fint å kunne.
34|💒|Hvem kan gifte seg i Norge?|To voksne som vil det|To barn som er venner / Bare de som er rike|To menn, to kvinner, eller en mann og en kvinne kan gifte seg.
45|👨 👩|Mia sier: «En familie må ha både mamma og pappa.» Hva er riktig?|Familier kan være på mange måter.|Mia har rett, alle familier er like. / Da er barn med én forelder uten familie.|Noen har én forelder, noen har to, og noen har flere.
45|👦🏻 👦🏽|Mammaen til Emil gifter seg med pappaen til Ali. Hva blir Emil og Ali?|stebrødre|tvillinger / fettere|Noen sier også **bonusbrødre**.
45|👵|Mormor har to barn: mamma og onkel Per. Hva er mamma for onkel Per?|søstera hans|dattera hans / kusina hans|Mamma og onkel Per har samme mor. Da er de søsken.
45|👶|Mamma og pappa får en baby til. Hva blir du?|storesøsken|søskenbarn / oldeforelder|Du er eldst. Da blir du storesøster eller storebror.
45|🖼️|Leo skal tegne familien sin. Han har mamma, pappa, bonusmamma og to søsken. Hva er lurt?|Tegne alle han vil ha med|Bare tegne tre, for det er vanlig / La være, for den er for stor|Leo bestemmer hvem som er med i tegningen av familien hans.
45|👶 👧🏻 👵|Da mormor var liten, var hun …|barnet til oldemor|barnet til mamma / søstera til mamma|Oldemor er mammaen til mormor.
45|📞|Elle bor langt fra besteforeldrene sine. Hvordan kan de holde kontakt?|📱 Ringe og snakke sammen|🙈 Late som de ikke finnes / ⏳ Vente til Elle er voksen|Vi kan være nær hverandre selv om vi bor langt unna.
45|🧒 🧒|I klassen til Hanna har alle ulike familier. Hva er en god regel?|Vi erter aldri noen for familien.|Vi spør bare dem med store familier. / Vi later som alle har det likt.|Alle familier er like mye verdt.`);
tips(FAMI, [[/Hva kaller vi|\*\*du\*\*|Hva blir|Hva er de\?|Hva er mamma|Da mormor/, "Hvem er barnet til hvem? Hvem har samme foreldre?"]]);
const OMSORG = ["🍲 Lage mat til hverandre", "🤒 Passe på den som er syk", "📖 Lese på senga", "🧹 Rydde sammen", "🤗 Trøste", "👂 Høre på hverandre", "🧣 Kle på de minste"], IKKEOMSORG = ["😂 Le av den som gråter", "🍽️ Spise opp alt alene", "🙉 Aldri høre på noen", "🚪 Smelle med dørene", "🤥 Lure de minste", "🧹 La én gjøre alt"];
ferdighet({
  id: "sf1-familier", fag: "samfunn", trinn: 1, kap: "Venner og familie", navn: "Alle slags familier", ikon: "👨‍👩‍👧", om: "Hvem er i slekt med hvem? Og hvor ulike kan familier være?",
  forklar: () => [
    { t: "Familier er **ulike**. Noen er store, og noen er små.", f: kort([["👩", "mamma"], ["👨", "pappa"], ["🧒", "Kim"]]) },
    { t: "Noen har **to mammaer** eller **to pappaer**. Noen har én forelder. Noen har **to hjem**.", f: bilder("👩🏻 👩🏽 👧🏽", 56, true) + bilder("🏠 🧒 🏠", 50, true) },
    { t: "Noen barn bor i **fosterhjem** eller er **adoptert**. Det viktigste er at noen tar vare på deg.", f: bilder("👨🏽 👧🏻 👩🏾", 60, true) },
    { t: "Ordene forteller hvem vi er: **mor-mor** er moren til mor. **Far-far** er faren til far!", f: slektstre("", false) },
    { t: "Søstera til mamma eller pappa er **tante**. Broren er **onkel**. Barna deres er **fetter** og **kusine**.", f: slektstre("", true) },
    { t: "Triks: Si ordet sakte. **Mor-far** er faren til mor. **Far-mor** er moren til far.", f: kort([["👩", "mor"], "+", ["👴🏼", "far"], "=", ["👴🏼", ["morfar", "rod"]]], { s: 20 }) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Tenk på familier du kjenner. De er ikke like.";
    if (n <= 2 && t < (n < 2 ? .72 : .4)) {
      const x = fam(r), nv = r.av(NAVN), fig = bilder(`${hode(r, nv)} ${x.e}`, 44);
      if (t < (n < 2 ? .3 : .15)) return { type: "tall", sp: `Her er ${nv} og familien. Hvor mange **mennesker** er det?`, svar: x.n + 1, fig, hint: "Tell alle hodene. Dyr er ikke mennesker.", losning: { t: `${nv} bor sammen med ${x.t}. Det blir **${x.n + 1}** mennesker.${x.dyr ? ` ${stor1(x.dyr)} er med, men er ikke et menneske.` : ""}`, f: fig } };
      const f = []; for (let i = 0; i < 40 && f.length < 2; i++) { const y = fam(r); if (y.e !== x.e && f.every(z => z.e !== y.e) && y.t !== x.t) f.push(y); }
      return { ...V(r, `${nv} bor sammen med **${x.t}**. Hvilket bilde passer?`, { f: bilder(x.e, 40) }, f.map(y => ({ f: bilder(y.e, 40) })), { t: `${nv} bor sammen med ${x.t}.`, f: bilder(x.e, 48) }, "Hør hvem som er med, og finn dem på bildet.") };
    }
    if (n === 2 && t < .55 || n === 3 && t < .4 || n === 4 && t < .2) { const u = n > 3 || n === 3 && r.sjanse(.4), k = r.av(n === 2 ? ["mormor", "morfar", "farmor", "farfar", "mamma", "pappa"] : u ? ["tante", "onkel", "mormor", "farfar", "morfar", "farmor"] : ["mormor", "morfar", "farmor", "farfar"]), fig = slektstre(k, u, n > 2); return V(r, "Hvem er det røde spørsmålstegnet?", k, r.trekk(Object.keys(TREET).filter(q => q !== k && q !== "deg" && (n > 2 || !/^(tante|onkel)$/.test(q))), 2), { t: { mormor: "Det er moren til mor: **mor-mor**.", morfar: "Det er faren til mor: **mor-far**.", farmor: "Det er moren til far: **far-mor**.", farfar: "Det er faren til far: **far-far**.", mamma: "Det er **mamma**. Over henne står mormor og morfar.", pappa: "Det er **pappa**. Over ham står farmor og farfar.", tante: "Hun er søstera til mamma. Da er hun **tante**.", onkel: "Han er broren til pappa. Da er han **onkel**." }[k], f: slektstre("", u) }, /^(mamma|pappa)$/.test(k) ? "Hvem er like over deg i treet?" : /^(tante|onkel)$/.test(k) ? "Følg streken. Hvem er søsken til mamma eller pappa?" : "Følg streken nedover. Kommer du til mamma eller pappa?", { fig }); }
    if (n >= 3 && t < (n === 5 ? .22 : .58)) { const x = r.av(n === 3 ? SLEKT.slice(0, 8) : SLEKT), f = x[2].split(" "); return V(r, r.av([`Hvem er **${x[0]}**?`, `Hva kaller vi **${x[0]}**?`]), x[1], n < 5 ? f.slice(0, 2) : f, { t: `${stor1(x[0])} kaller vi **${x[1]}**.`, f: /^(tante|onkel|mormor|morfar|farmor|farfar)$/.test(x[1]) ? slektstre(x[1], true) : undefined }, "Si det sakte. Hvem snakker vi om først?"); }
    if (n === 3 && t < .7) return TO(r, "Hvordan tar en familie vare på hverandre?", ["💛 Tar vare på", "👎 Gjør ikke det"], OMSORG, IKKEOMSORG, r.hel(4, 5), (a, b) => ({ t: `**${ren(a[0])}** er omsorg. **${ren(b[0])}** er det ikke.`, f: bilder("🤗 🏠") }), "Hva gjør noen glade og trygge hjemme hos deg?");
    if (n === 5 && t < .42) { const l = [["👶", "babyen på 1 år"], ["🧒", "barnet på 6 år"], ["🧑", "storebror på 16 år"], ["👩", "mamma på 38 år"], ["👵", "mormor på 65 år"], ["👵🏼", "oldemor på 90 år"]], v = r.trekk(l.map((_, i) => i), 4).sort((a, b) => a - b).map(i => l[i].join(" ")), snu = r.sjanse(.5); return RE(`Hvem er ${snu ? "eldst" : "yngst"}? Sett i rekkefølge. Begynn med den **${snu ? "eldste" : "yngste"}**.`, snu ? v.slice().reverse() : v, { t: `Se på tallene. ${snu ? "Det største tallet er eldst." : "Det minste tallet er yngst."}`, f: bilder(v.map(q => q.split(" ")[0]).join(" ")) }, "Se på hvor mange år de er."); }
    return SP(FAMI, n, r, hint);
  },
  rask: (r, n) => { const x = r.av(n < 3 ? SLEKT.slice(0, 8) : SLEKT); return { q: stor1(x[0]), svar: x[1], feil: x[2].split(" ") }; }
});

/* ============================================================
   TRYGG HVER DAG
   ============================================================ */
const RETT = ["🏫 Gå på skole", "🎲 Leke og hvile", "🩺 Få hjelp når du er syk", "🗣️ Si hva du mener", "📛 Ha et navn", "🏠 Ha et trygt sted å bo", "🍲 Få nok mat", "🛡️ Aldri bli slått", "💬 Snakke språket sitt", "🕊️ Velge hva du tror på", "🔒 Ha noe for deg selv"], ONSKE = ["🎮 Få et nytt spill", "🍬 Få godteri hver dag", "📱 Få ny mobil", "🐴 Ha sin egen hest", "🎢 Kjøre karusell", "👟 Ha de dyreste skoene", "🌙 Være oppe hele natta", "🎈 Få hundre ballonger", "🦄 Ha en rosa enhjørning", "🚗 Kjøre bil selv", "🍕 Få pizza til frokost"];
// Hva skjer på bildet? Hvilken rettighet er det?
const RETTPAR = [["🎒", "gå på skole"], ["⚽", "leke"], ["🩺", "få hjelp når vi er syke"], ["🙋", "si hva vi mener"], ["🏠", "bo trygt"], ["🍲", "få nok mat"], ["🛌", "hvile"], ["📛", "ha et navn"], ["🔒", "ha noe for oss selv"]];
const REG = liste(`
1|😴|Barn har rett til å hvile. Når hviler kroppen best?|🌙 Når vi sover|🏃 Når vi løper / 🎺 Når det er bråk|Kroppen trenger søvn for å vokse og lære.
1|🏠|Hva har alle barn rett til?|🏠 Et trygt hjem|🏰 Et stort slott / 🏊 Et eget basseng|Hjemmet trenger ikke være stort. Det skal være trygt.
1|👂|Alle barn har rett til å bli …|👂 hørt|😂 ledd av / 🙈 glemt|Voksne skal lytte til det barn sier.
12|🎂|Du er sju år. Er du et barn?|Ja, jeg er under 18.|Nei, jeg går på skolen. / Nei, jeg kan lese litt.|Etter loven er du barn til du fyller 18 år.
12|🌍|Et barn bor langt borte. Har det barnet rettigheter?|Ja, alle barn har det.|Nei, bare barn i Norge. / Nei, bare voksne har det.|Rettighetene gjelder i hele verden.
12|🧩|Ella er sju år og vil leke etter skolen. Er det greit?|Ja, barn har rett til å leke.|Nei, lek er bare for babyer. / Nei, da må hun betale.|Lek er viktig for alle barn.
12|💧|Hva har barn rett til å få på skolen når de er tørste?|💧 Vann|🥤 Brus / 🍦 Is|Kroppen trenger vann. Brus og is er bare noe ekstra.
12|🙋|Hvem kan hjelpe når et barn ikke får rettighetene sine?|🧑‍🏫 En trygg voksen|🐱 En katt / 🤖 En robot|De voksne har ansvaret for at barn har det bra.
12|🎒|Alle barn har rett til å gå på …|🏫 skole|🎢 karusell / 🎪 sirkus|På skolen lærer vi det vi trenger. Det har alle barn rett til.
12|🤒|Du er syk. Hva har du rett til?|🩺 Hjelp fra en lege|🎁 En stor gave / 🍭 Mye godteri|Alle barn har rett til hjelp når de er syke.
12|🧒|Hvem har rettigheter?|Alle barn|Bare barn som er snille / Bare barn som er rike|Rettighetene gjelder alle barn. Vi må ikke gjøre noe for å få dem.
12|👋|Er det lov å slå barn?|Nei, aldri.|Ja, hvis de bråker. / Ja, hvis en voksen gjør det.|I Norge er det forbudt å slå barn. Ingen har lov, heller ikke voksne hjemme.
12|⚽|Barn har rett til fri tid. Hva kan de bruke den til?|🎲 Å leke og hvile|💼 Å gå på jobb hver dag / 🧹 Å vaske hele byen|Barn trenger å leke. Derfor er lek en rettighet.
12|🍞|Hva **trenger** alle barn for å leve?|🍲 Mat og vann|🎮 Spill og mobil / 💍 Gull og ringer|Uten mat og vann blir vi syke. Det andre er bare gøy å ha.
12|🗣️|Mia vil si hva hun mener. Hva må de voksne gjøre?|👂 Høre på henne|🙉 Holde seg for ørene / 🤫 Si at barn skal tie|Barn har rett til å si hva de mener, og til å bli hørt.
12|📛|Hva får alle nye babyer rett til?|📛 Et navn|🚲 En sykkel / 📱 En mobil|Med et navn vet alle hvem du er. Det er en rettighet.
23|👶 🧒 🧑‍🎓|Hvor lenge er du **barn** etter loven?|Til du fyller 18 år|Til du begynner på skolen / Til du mister den første tanna|Alle under 18 år er barn, også ungdommer.
23|🌍|Hva heter avtalen som gir barn i hele verden rettigheter?|Barnekonvensjonen|Bursdagsavtalen / Ukeplanen|Nesten alle land i verden har sagt ja til den. Norge også.
23|⚖️|Hvem har ansvar for at barn får rettighetene sine?|De voksne|Barna selv / Ingen|De voksne har ansvaret, både hjemme, på skolen og de som styrer landet.
23|🧑🏿‍🦽|Tiril bruker rullestol. Har hun rett til å gå på samme skole som de andre?|Ja, skolen må gjøre det mulig.|Nei, for skolen har trapper. / Nei, hun må bli hjemme.|Alle barn har rett til skole. Da må skolen finne en løsning, for eksempel en rampe.
23|✈️|Omar har akkurat flyttet til Norge. Har han rettigheter?|Ja, alle barn har det.|Nei, ikke før han er voksen. / Nei, ikke før han kan norsk.|Rettighetene gjelder alle barn som er i landet.
23|📓|Ella har en dagbok. Har alle lov til å lese den?|Nei, den er hennes.|Ja, alt på skolen er for alle. / Ja, hvis de finner den først.|Barn har rett til å ha noe for seg selv.
23|🏛️|Noen passer på at barn i Norge får rettighetene sine. Hva heter det?|Barneombudet|Biblioteket / Bakeriet|Barneombudet snakker barnas sak til dem som bestemmer.
23|🤔|Hva er **ikke** noe vi trenger for å leve?|📱 Mobil|💧 Vann / 😴 Søvn|En mobil kan være fin å ha. Men vi kan leve uten den.
34|📏|En lærer sier: «Bare gutter får bruke ballen.» Hva er galt?|Reglene skal være like for alle.|Baller er farlige for gutter. / Læreren glemte å si «vær så snill».|Gutter og jenter har de samme rettighetene.
34|🧹|Kim må jobbe hele dagen og får aldri leke. Hvilken rettighet mangler?|🎲 Lek og hvile|📛 Et navn / 🍬 Godteri|Barn kan hjelpe til litt hjemme. Men de har rett til å leke og hvile.
34|🙊|Ingen spør Adam hva han mener, selv om det gjelder ham. Hvilken rettighet mangler?|🗣️ Å bli hørt|🍲 Å få mat / 🎁 Å få gaver|Når noe gjelder barn, skal de få si hva de mener.
34|🗣️|Elle snakker samisk. Noen sier: «Du må slutte med det!» Hva er sant?|Hun har rett til språket sitt.|Hun må bare snakke norsk. / Hun kan snakke det i skjul.|Barn har rett til å bruke språket familien snakker.
34|👨‍👩‍👧|Mamma og pappa bor hver for seg. Hva har barnet vanligvis rett til?|Å være sammen med begge|Å bestemme hvor alle bor / Å få dobbelt så mange gaver|Barn har rett til å være sammen med begge, når det er trygt for barnet.
34|🗳️|Mia (7) sier at hun vil bestemme alt hjemme. Hva er sant?|Hun får si sin mening.|Hun får bestemme alt. / Hun får ikke si noe.|Barn skal bli hørt. Men de voksne bestemmer mye, for de har ansvaret.
34|🏫|En **plikt** er noe du må gjøre. Hva har barn plikt til?|Å lære det de skal kunne|Å tjene penger til familien / Å bestemme over de voksne|Barn har rett til å lære. De har også plikt til det. Derfor kan du ikke bare la være.
34|🤝|Du har rett til å leke. Betyr det at du kan ødelegge leken for andre?|Nei, andre har samme rett.|Ja, min rett er viktigst. / Ja, hvis jeg er eldst.|Rettighetene gjelder alle. Derfor må vi ta hensyn til hverandre.
45|💧 🏫|En skole i et land mangler rent vann, og barna blir syke. Hvem må gjøre noe?|De voksne som styrer|Barna som er syke / De som selger leker|De voksne har ansvar for at barn får det de trenger.
45|📣|Barna i en by vil ha en lekeplass. Hva kan de gjøre?|✉️ Skrive til dem som bestemmer|😡 Ødelegge en park / 🤐 La være å si noe|Barn har rett til å si hva de mener. Da kan voksne få vite hva de trenger.
45|📚|I noen land må barn jobbe i stedet for å gå på skole. Hvorfor er det galt?|Da får de ikke lære og leke.|Da får de for mange venner. / Da blir skolen for full.|Skole og lek er rettigheter for alle barn, uansett hvor de bor.
45|🍎|Leo sier: «Jeg har rett til is hver dag.» Hva er sant?|Is er et ønske.|Is er en rettighet. / Is er forbudt for barn.|En rettighet er noe alle barn **trenger**. Is er bare godt.
45|⚖️|Klassen skal lage en regel for friminuttet. Hvilken er mest rettferdig?|Alle får være med på leken.|De eldste får alltid begynne. / Bare vennene mine får ballen.|Rettferdige regler er gode for alle, ikke bare for noen.
45|🧒 👑|Et barn er barn av en konge. Et annet er barn av en bonde. Hvem har flest rettigheter?|Begge har like mange.|Barnet til kongen / Barnet til bonden|Det betyr ingenting hvem foreldrene er. Alle barn har de samme rettighetene.
45|🔎|Læreren vil henge opp en tegning av Sara. Hva bør læreren gjøre først?|💬 Spørre Sara|📌 Bare henge den opp / 🗑️ Kaste den|Tegningen er Saras. Da skal hun få si hva hun mener.
45|📜|Hvorfor er det lurt at rettighetene er **skrevet ned**?|Da kan alle lese dem og passe på.|Da kan vi viske dem ut igjen. / Da er det bare voksne som får vite om dem.|Når de er skrevet ned, kan ingen si at de ikke visste om dem.
45|🤝|Noen i klassen har ikke råd til å være med på turen. Hva er mest rettferdig?|Finne en tur alle kan være med på|La den ene bli hjemme / Le av den som ikke har råd|Skolen skal være for alle. Derfor skal turer på skolen være gratis.`);
tips(REG, [[/Hva heter/, "Hvem handler det om? Let etter det ordet i svarene."], [/slå barn/, "Alle barn har rett til å være trygge."], [/skrevet ned/, "Hva kan vi gjøre med noe som er skrevet på papir?"], [/plikt/, "Hva må alle barn i Norge gjøre?"], [/ansvar|gjøre noe\?|Hvem kan hjelpe|passer på/, "Hvem har mest makt til å hjelpe: barn eller voksne?"], [/rettigheter\?|Har hun rett/, "Gjelder rettighetene bare noen barn?"], [/sju år\. Er du|Hvor lenge/, "Når blir vi voksne etter loven?"], [/bestemme alt|Adam|henge opp|hva hun mener|lekeplass/, "Hvordan kan barn bli hørt?"], [/galt|rettferdig|ødelegge|lese den/, "Er det greit for alle barn, eller bare for noen?"]]);
const RETTSAK = [["Ida har feber, og pappa tar henne med til legen.", "🩺 Hjelp når vi er syke"], ["Ali rekker opp hånda og sier hva han mener om turen.", "🗣️ Å si hva vi mener"], ["Det er friminutt. Alle løper ut for å leke.", "🎲 Lek og hvile"], ["Noor lærer å lese og skrive.", "🏫 Skole"], ["Emil legger dagboka si i en skuff med lås.", "🔒 Å ha noe for seg selv"], ["Den nye babyen skal hete Adam.", "📛 Et navn"], ["På skolen får alle vann og tid til å spise.", "🍲 Mat og vann"], ["En lærer stopper en som slår.", "🛡️ Å være trygg"], ["Linh får snakke vietnamesisk med bestemor.", "💬 Språket sitt"], ["Zara sover ut fordi det er lørdag.", "🎲 Lek og hvile"], ["Omar får en lærer som hjelper ham med norsk.", "🏫 Skole"], ["Sara får gips på armen på sykehuset.", "🩺 Hjelp når vi er syke"], ["Barna får være med og velge farge på klasserommet.", "🗣️ Å si hva vi mener"], ["Politiet hjelper en gutt som er redd.", "🛡️ Å være trygg"]];
ferdighet({
  id: "sf1-rettigheter", fag: "samfunn", trinn: 1, kap: "Trygg hver dag", navn: "Barn har rettigheter", ikon: "🛡️", om: "Noe har alle barn rett til. Hva er det?",
  forklar: () => [
    { t: "En **rettighet** er noe alle barn skal ha. Ingen kan ta den fra deg.", f: kort([["🏫", "skole"], ["🎲", "lek"], ["🩺", "hjelp"]]) },
    { t: "Rettighetene gjelder **alle** barn i hele verden. Alle under 18 år er barn.", f: bilder("👧🏿 👦🏻 🌍 🧒🏽 👩‍🦽", 50, true) },
    { t: "Et **ønske** er noe annet. Det er fint å få, men vi klarer oss uten.", f: kort([["🍲", ["rett", "gronn"]], ["🎮", ["ønske", "oransje"]]]) },
    { t: "Barn har rett til å **si hva de mener**. De voksne skal lytte. Men barn bestemmer ikke alt.", f: snakk([["👧🏽", "Jeg synes turen skal gå til skogen!"], ["🧑‍🏫", "Takk! Det skal vi tenke på."]]) },
    { t: "Det er **de voksne** som har ansvaret. I Norge er det forbudt å slå barn.", f: bilder("🧑‍🏫 👩‍⚕️ 👮 🛡️", 54, true) },
    { t: "Får du ikke det du har rett til? Si fra til en **voksen du er trygg på**.", f: snakk([["🧒🏿", "Jeg trenger hjelp med noe."], ["👩‍⚕️", "Så bra at du sier fra!"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Trenger alle barn dette? Da er det en rettighet.";
    if (t < [.45, .4, .25, .1, .1][n - 1]) return TO(r, "Hva har alle barn **rett** til? Hva er bare et **ønske**?", ["🛡️ Rett", "⭐ Ønske"], n < 2 ? RETT.slice(0, 7) : RETT, ONSKE, r.hel(4, n < 3 ? 4 : 6), (a, b) => ({ t: `**${ren(a[0])}** er en rettighet. **${ren(b[0])}** kan være gøy, men vi klarer oss uten.`, f: kort([[a[0].split(" ")[0], ["rett", "gronn"]], [b[0].split(" ")[0], ["ønske", "oransje"]]]) }), hint);
    if (n <= 3 && t < (n < 2 ? .65 : .6)) { const l = r.trekk(n < 2 ? RETTPAR.slice(0, 6) : RETTPAR, n < 2 ? 3 : 4); return PA("Hva har barn rett til? Finn par.", l, { t: "Alle disse er rettigheter: " + og(l.map(x => x[1])) + ".", f: bilder(l.map(x => x[0]).join(" ")) }, "Hva er på bildet? Hva gjør vi med det?"); }
    if (n >= 3 && t < (n === 3 ? .8 : .4)) { const x = r.av(RETTSAK), alle = [...new Set(RETTSAK.map(q => q[1]))]; return V(r, `${x[0]} Hvilken rettighet er det?`, x[1], r.trekk(alle.filter(q => q !== x[1] && !(x[1] === "🛡️ Å være trygg" && /syke/.test(q)) && !(/mat/i.test(x[1]) && /Skole/.test(q)) && !(/Lek/.test(x[1]) && /Skole/.test(q)) && !(/mener|Språket|trygg|syke/.test(x[1]) && /Skole/.test(q)) && !(/lærer som hjelper/.test(x[0]) && /Språket|syke|trygg/.test(q)) && !(/Språket/.test(x[1]) && /mener/.test(q)) && !(/Politiet/.test(x[0]) && /syke/.test(q)) && !(/gips|feber/.test(x[0]) && /trygg/.test(q))), 2), { t: `Dette er retten til **${ren(x[1]).toLowerCase().replace(/^å /, "å ")}**.`, f: em(x[1].split(" ")[0]) }, "Hva får barnet i denne historien?"); }
    return SP(REG, n, r, hint);
  }
});

/* ---------- Hjelp ---------- */
const NOD = { 110: ["🚒", "brannvesenet"], 112: ["🚓", "politiet"], 113: ["🚑", "ambulansen"] }, NODK = ["🚒 110 Brann", "🚓 112 Politi", "🚑 113 Ambulanse"];
const SAKER = [
  ["🔥 Et hus brenner", 0], ["🌲 Det brenner i skogen", 0], ["🗑️ En søppelkasse brenner ved skolen", 0], ["💨 Det kommer røyk fra naboen sitt vindu", 0], ["🚗 En bil har tatt fyr", 0], ["🏚️ Et skur står i flammer", 0],
  ["🪟 Noen bryter seg inn i en butikk", 1], ["🚲 En tyv stjeler sykler akkurat nå", 1], ["🌲 Du har gått deg bort i skogen", 1], ["💰 Noen stjeler fra kassa", 1], ["🔨 En mann knuser rutene på biler", 1], ["👊 To voksne slåss på gata", 1],
  ["😵 En dame ligger på gulvet og våkner ikke", 2], ["🫁 En mann får nesten ikke puste", 2], ["🩸 Noen blør veldig mye", 2], ["💔 Bestefar har plutselig veldig vondt i brystet", 2], ["🪜 En mann falt ned fra taket og ligger stille", 2], ["👵 Farmor klarer plutselig ikke å snakke eller løfte armen", 2]];
const HASTER = SAKER.map(x => x[0]).filter(x => !/bort i skogen|stjeler|knuser/.test(x)), HASTERIKKE = ["🧤 Votten er borte", "🩹 Et lite skrubbsår på kneet", "🧸 Bamsen har mistet et øye", "🍞 Du er sulten", "🥱 Du kjeder deg", "🐈 Katten vil ikke komme inn", "🦷 Tanna di er løs", "🌧️ Det regner, og du mangler støvler", "📺 Fjernkontrollen er borte", "🍪 Lillebror tok kjeksen din"];
const HJE = liste(`
5|🏔️|Du ringer 113 fra en hytte. Du vet ikke adressen. Hva kan du si?|🗺️ Hva som er i nærheten|🎵 Hvilken sang du liker / 🤐 Ingenting, og legge på|Si navnet på hytta, et vann eller en vei. De kan ofte også finne telefonen din.
5|🔋|Hvorfor er det lurt å ha strøm på mobilen når dere går på tur?|Da kan dere ringe etter hjelp.|Da blir sekken lettere. / Da blir det finere vær.|Uten strøm kan dere ikke ringe hvis noe skjer.
5|👶|Lillebror fant pillene til mormor og spiste noen. Hva må en voksen gjøre?|📞 Ringe etter hjelp med en gang|⏳ Vente til i morgen / 🧸 Gi ham en bamse|Medisin kan være farlig for små barn. Da haster det.
5|🏫|Skolen har en plan for brann. Alle vet hvor de skal møtes ute. Hvorfor?|Da ser de om noen mangler.|Da kan de leke sisten. / Da slipper de å ringe.|Når alle møtes på samme sted, kan læreren telle dem.
5|👀|Mange står og ser på en som har falt. Ingen ringer. Hva er lurt?|Si høyt: «Har noen ringt?»|Tenke at noen andre gjør det / Gå hjem og fortelle om det|Når alle tror at noen andre ringer, kan det hende at ingen gjør det.
5|🌙|Et barn er redd midt på natta. Er Alarmtelefonen for barn og unge åpen da?|Ja, hele døgnet.|Nei, bare når det er lyst. / Nei, bare i ferien.|De svarer hele døgnet, hver dag.
5|🧯|Hvorfor øver vi på brannalarm på skolen når det ikke brenner?|Da vet vi hva vi skal gjøre.|Da slipper vi å ha mattetime. / Da blir alarmen finere å høre på.|Når vi har øvd, blir vi mindre redde, og alt går fortere.
12|🚒|Hvem kommer når det brenner?|🧑‍🚒 Brannvesenet|👨‍🍳 Kokken / 🧑‍🌾 Bonden|Brannfolk slokker brann. Nummeret er 110.
12|🚓|Hvem fanger tyver?|👮 Politiet|🧑‍🚒 Brannvesenet / 🧑‍🎨 Maleren|Politiet passer på at vi følger loven. Nummeret er 112.
12|🚑|Hvem kommer når noen er veldig syke?|🚑 Ambulansen|🚒 Brannbilen / 🚜 Traktoren|Folkene i ambulansen hjelper syke og skadde. Nummeret er 113.
12|🏪|Du har mistet pappa i butikken. Hvem kan hjelpe deg?|En som jobber der|En hund utenfor butikken / Ingen i hele verden|De som jobber der, kan rope opp pappa. Bli i butikken.
12|🤕|Du slår deg på skolen. Hvem går du til?|🧑‍🏫 En lærer|🌳 Et tre / 🐦 En fugl|Lærere og andre voksne på skolen skal hjelpe deg.
12|👩‍⚕️|Hvem på skolen kan du snakke med om kropp og følelser?|Helsesykepleieren|Skapet i gangen på skolen / Katten til naboen|Helsesykepleieren er der for barna. Du kan komme med store og små ting.
12|☎️|Koster det penger å ringe 110, 112 og 113?|Nei, det er gratis.|Ja, tusen kroner. / Ja, alle ukepengene.|Alle kan ringe nødnumrene gratis, også barn.
12|😂|Kan vi ringe 112 bare for tull?|Nei, da må andre vente.|Ja, det er en morsom lek. / Ja, hvis vi kjeder oss.|Når noen tuller, kan den som trenger hjelp, måtte vente.
23|🔥|Det brenner hjemme. Hva gjør du **først**?|🚪 Går ut|🧸 Henter bamsen / 🛏️ Gjemmer meg under senga|Først kommer du deg ut. Så ringer du 110. Gå aldri inn igjen.
23|📍|Hva er det viktigste du sier når du ringer 113?|📍 Hvor du er|🍕 Hva du liker å spise / 🎂 Når du har bursdag|Uten å vite hvor du er, kan de ikke finne deg.
23|🧒|Kan et barn ringe 113?|Ja, når noen trenger hjelp fort.|Nei, det er bare for voksne. / Nei, barn må ringe skolen.|De som svarer, er vant til å hjelpe barn også.
23|☎️|Du snakker med 113. Når legger du på?|Når de sier det er greit|Med en gang noen svarer / Rett etter at du har sagt hei|Den som svarer, kan fortelle deg hva du skal gjøre. Derfor må du bli i telefonen.
23|🏠|Hvorfor er det lurt å kunne adressen sin?|Da finner hjelpen deg.|Da får du flere venner. / Da slipper du å lære å lese.|«Kom hjem til meg» er ikke nok. De må vite hvilket hus det er.
23|💬|Hvem svarer på Alarmtelefonen 116 111?|Voksne som hjelper|Barn som leker butikk / En maskin med musikk|Barn og unge kan ringe når noe er vondt. Det er gratis og alltid åpent.
23|🏥|Noen er syke, men det haster ikke så mye. Legen er stengt. Hvilket nummer passer?|116 117|110 / 112|116 117 er legevakten. Er noen i livsfare, ringer vi 113.
34|🌲|Du har gått deg bort i skogen. Hva er lurt?|🌳 Bli der du er, og rop|🏃 Løpe så langt du kan / 🙈 Gjemme deg godt|Når du står stille, er det lettere å finne deg.
34|🐶|Den lille hunden din er borte. Du vil ringe 112. Hva er lurere?|Si det til en voksen|Ringe 110 i stedet / Ringe alle tre numrene|Nødnumrene er for når noen er i fare. Her kan en voksen hjelpe.
34|🔔|Brannalarmen piper på skolen. Hva gjør du?|🚶 Går rolig ut med klassen|🎒 Pakker sekken først / 🙉 Blir sittende|Vi går ut med en gang. Sekken kan vente.
34|🚪|Det brenner, og heisen er rett ved deg. Hvor går du?|🪜 Trappa|🛗 Heisen / 🚽 Doen|Heisen kan stoppe når det brenner. Bruk trappa.
34|👵|Farmor ligger på gulvet og svarer ikke. Du er alene med henne. Hva gjør du?|📞 Ringer 113|📺 Ser på en film / 🚪 Går hjem|Når noen ikke våkner, må du ringe 113 med en gang.
34|🗣️|Et barn sa fra om noe vondt, men den voksne hadde ikke tid. Hvem kan hjelpe nå?|En annen trygg voksen|Ingen, for nå er det for sent / Bare den samme voksne, i morgen|Noen ganger må vi si det flere ganger. Du har rett til å få hjelp.
34|👮|Du ser politiet på gata. Er det lov å spørre dem om hjelp?|Ja, det er jobben deres.|Nei, bare tyver kan snakke med dem. / Nei, barn må ikke snakke med dem.|Politiet hjelper også barn som er redde eller har gått seg bort.
45|☎️|«Det brenner! Kom fort!» sier Ali og legger på. Hva glemte han?|📍 Å si hvor han er|🎵 Å synge en sang / 👋 Å si ha det|Brannbilen vet ikke hvor den skal kjøre.
45|☎️|«Jeg er i Storgata 5. Kom!» sier Mia. Hva glemte hun?|❓ Å si hva som har skjedd|🎨 Å si favorittfargen / 🐱 Å si navnet på katten|De må vite hva som har skjedd. Da vet de hvem de skal sende.
45|🚗|To biler har krasjet. Noen er skadet. Hvem trenger de mest?|🚑 Ambulansen|📮 Posten / 🚌 Bussen|Noen er skadet, så ambulansen må komme. Politiet kommer ofte også.
45|😢|Mia er redd hjemme. Hun er redd for at de voksne blir sinte hvis hun forteller det. Hvem kan hun snakke med?|En trygg voksen på skolen|Ingen, for det er hemmelig / Bare bamsen hjemme på rommet|Det er aldri barnets skyld. De voksne på skolen og på 116 111 er vant til å hjelpe.
45|🙋|Hvorfor er det lurt å vite hvem du er trygg på **før** noe skjer?|Da er det lettere å spørre om hjelp.|Da skjer det aldri noe. / Da trenger du ikke lære numrene.|Når noe er vanskelig, er det godt å ha tenkt ut hvem du kan gå til.
45|🌍|Du er på ferie i Sverige. Er nødnumrene helt like der?|Nei, der er det 112 for alt.|Ja, alle land har 110, 112 og 113. / Nei, der må man sende brev.|I mange land i Europa er det **ett** nummer: 112.`);
tips(HJE, [[/Hva glemte|viktigste du sier|adressen/, "Hva må de vite for å finne deg og hjelpe deg?"], [/Hvorfor øver|plan for brann|Brannalarmen|brenner hjemme|heisen/, "Hvordan kommer alle trygt ut?"], [/åpen da/, "Når kan barn trenge noen å snakke med?"], [/svarer på Alarm/, "Hvem kan hjelpe et barn som har det vondt?"], [/Koster|bare for tull|Kan et barn|legger du på/, "Hva er viktig når noen trenger hjelp fort?"], [/Hvem på skolen|snakke med|noe vondt|trygg på/, "Hvem kan høre på deg og hjelpe?"], [/Hvem kommer når|Hvem fanger/, "Tenk på bilene med blålys. Hvem sitter i dem?"], [/strøm på mobilen/, "Hva trenger telefonen for å virke?"], [/mistet pappa|slår deg på skolen|politiet på gata|hunden din/, "Hvem har som jobb å hjelpe, eller kjenner deg godt?"], [/Sverige/, "Har alle land de samme numrene?"]]);
const TRYGG = ["🧑‍🏫 Læreren", "👩‍⚕️ Helsesykepleieren", "👵 Besteforeldre", "👮 Politiet", "🧑‍⚕️ Legen", "☎️ Alarmtelefonen 116 111", "👨 En voksen hjemme", "⚽ Treneren på laget"], IKKEHJELP = ["🧸 Bamsen", "🐟 En gullfisk", "🌳 Et tre", "⛄ En snømann", "🤖 En lekerobot", "🪨 En stein"];
const NODREKKE = [
  ["Det brenner i et hus. Sett i rekkefølge.", ["🔥 Du ser at det brenner", "🚪 Du kommer deg ut", "📞 Du ringer 110", "🚒 Brannbilen kommer"], "Først ut, så ringe. Brannbilen kommer ikke før noen har ringt."],
  ["Kim fant ikke mamma i butikken. Sett i rekkefølge.", ["🏪 Kim mister mamma av syne", "🧑‍💼 Kim går til en som jobber der", "📣 De roper opp mamma", "🤗 Mamma kommer"], "Kim ble i butikken og spurte en som jobber der. Så ble mamma ropt opp."],
  ["Morfar våkner ikke. Sett i rekkefølge.", ["😵 Ali ser at morfar ligger på gulvet", "📞 Ali ringer 113", "📍 Ali sier hvor de er", "🚑 Ambulansen kommer"], "Ambulansen kan ikke komme før de vet hvor Ali er."],
  ["Noor har det vondt. Sett i rekkefølge.", ["😢 Noor er lei seg", "🧑‍🏫 Noor finner læreren", "💬 Noor forteller", "🤝 De finner hjelp sammen"], "Når læreren får vite det, kan de finne hjelp sammen."],
  ["Omar faller i skolegården. Sett i rekkefølge.", ["🤕 Omar faller", "🩹 Læreren ser på såret", "📞 Læreren ringer hjem", "🏠 Pappa henter Omar"], "Pappa kan ikke hente Omar før han har fått telefon."]];
ferdighet({
  id: "sf1-hjelp", fag: "samfunn", trinn: 1, kap: "Trygg hver dag", navn: "Få hjelp", ikon: "🚑", om: "Hvem kan hjelpe, og hvilket nummer er riktig?",
  forklar: () => [
    { t: "Brenner det? Ring **110**. Da kommer **brannbilen**.", les: "Brenner det? Ring 1 1 0. Da kommer brannbilen.", f: kort([["🔥", ""], "→", ["🚒", ["110", "rod"]]]) },
    { t: "Trenger du **politiet** fort? Ring **112**.", les: "Trenger du politiet fort? Ring 1 1 2.", f: kort([["🪟", ""], "→", ["🚓", ["112", "bla"]]]) },
    { t: "Er noen veldig syke eller skadet? Ring **113**. Da kommer **ambulansen**.", les: "Er noen veldig syke eller skadet? Ring 1 1 3. Da kommer ambulansen.", f: kort([["😵", ""], "→", ["🚑", ["113", "gronn"]]]) },
    { t: "Slik kan du huske: **0** er rund som en brannslange. **2** politifolk kjører sammen. **3** ligner et halvt hjerte.", f: kort([["🚒", ["110", "rod"]], ["🚓", ["112", "bla"]], ["🚑", ["113", "gronn"]]]) },
    { t: "Si **hva** som har skjedd, **hvor** du er, og **hvem** du er. Ikke legg på før de sier det.", f: snakk([["🧒🏽", "Farmor våkner ikke! Vi er i Storgata 5. Jeg heter Kim."], ["👩‍⚕️", "Så bra at du ringte. Vi kommer."]]) },
    { t: "Er noe vondt eller skummelt? Snakk med en **trygg voksen**. Barn kan også ringe **116 111**. Der hjelper de deg.", les: "Er noe vondt eller skummelt? Snakk med en trygg voksen. Barn kan også ringe 1 1 6, 1 1 1. Der hjelper de deg.", f: bilder("🧑‍🏫 👩‍⚕️ 👵 ☎️", 54, true) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Er noen i fare akkurat nå? Hva trenger de?", K = [110, 112, 113], hus = "0 er rund som en brannslange. 2 politifolk kjører sammen. 3 ligner et halvt hjerte.";
    if (n <= 2 && t < (n < 2 ? .5 : .3)) {
      const k = r.av(K), [e, navn] = NOD[k];
      if (t < (n < 2 ? .12 : .06)) return PA("Hvilket nummer hører til hvem? Finn par.", r.bland(K).map(x => [{ f: em(NOD[x][0]), t: NOD[x][1] }, String(x)]), { t: "Brannvesenet har 110, politiet har 112, og ambulansen har 113.", f: kort(K.map(x => [NOD[x][0], String(x)])) }, hus, { les: "Hvilket nummer hører til hvem? Brannvesenet, politiet og ambulansen." });
      if (t < .3) { const s = r.av(SAKER.filter(x => x[1] === K.indexOf(k))); return V(r, `${ren(s[0])}. Hvilket nummer ringer du?`, String(k), K.filter(x => x !== k).map(String), { t: `Her trenger vi **${navn}**. Nummeret er **${k}**.`, f: kort([[s[0].split(" ")[0], ""], "→", [e, String(k)]]) }, hus, { fig: em(s[0].split(" ")[0]) }); }
      return V(r, r.av([`Hvilket nummer har **${navn}**?`, `Du trenger **${navn}** fort. Hva ringer du?`]), String(k), K.filter(x => x !== k).map(String), { t: `${stor1(navn)} har nummer **${k}**.`, f: kort([[e, String(k)]]) }, hus, { fig: em(e) });
    }
    if (n >= 2 && n <= 4 && t < .45) {
      if (t < .32) { const m = n + 2, tre = [0, 1, 2].map(i => r.av(SAKER.filter(x => x[1] === i))), rest = r.trekk(SAKER.filter(x => !tre.includes(x)), Math.max(0, Math.min(3, m - 3))); return SO(r, "Hvem skal du ringe?", NODK, r.bland([...tre, ...rest]), { t: "Brann er **110**. Politi er **112**. Syke og skadde er **113**.", f: kort(K.map(x => [NOD[x][0], String(x)])) }, "Hva er i fare: et hus, en ting eller en kropp?"); }
      const s = r.av(SAKER), k = K[s[1]]; return { type: "tall", sp: `${ren(s[0])}. Hvilket nummer ringer du?`, svar: k, fig: em(s[0].split(" ")[0]), les: `${ren(s[0])}. Hvilket nummer ringer du? Skriv tallet.`, hint: hus, losning: { t: `Her trenger vi **${NOD[k][1]}**. Nummeret er **${k}**.`, f: kort([[NOD[k][0], String(k)]]) } };
    }
    if (n >= 3 && t < (n === 5 ? .16 : .62)) return TO(r, "Haster det, så vi må ringe et nødnummer?", ["🚨 Haster", "🙂 Haster ikke"], HASTER, HASTERIKKE, r.hel(4, 6), (a, b) => ({ t: `**${ren(a[0])}**: Det er fare, så vi ringer. **${ren(b[0])}**: Det kan en voksen hjelpe deg med.`, f: bilder(`${a[0].split(" ")[0]} 🚨 ${b[0].split(" ")[0]} 🙂`, 50) }), "Kan noen bli alvorlig skadet? Da haster det.");
    if (n >= 3 && t < (n === 5 ? .42 : .76)) { if (r.sjanse(.55)) { const x = r.av(NODREKKE); return RE(x[0], x[1], { t: x[2], f: bilder(x[1].map(q => q.split(" ")[0]).join(" "), 44) }, "Hva må ha skjedd før hjelpen kan komme?"); } const a = r.trekk(TRYGG, 3), b = r.trekk(IKKEHJELP, 2); return FL(r, "Et barn har det vondt. Hvem kan **hjelpe** barnet?", a, b, { t: `Dette er voksne som kan hjelpe: ${og(a.map(ren).map(q => /^Alarm/.test(q) ? q : q[0].toLowerCase() + q.slice(1)))}.`, f: bilder(a.map(q => q.split(" ")[0]).join(" ")) }, "Hvem kan høre hva du sier, og gjøre noe med det?"); }
    return SP(HJE, n, r, hint);
  },
  rask: (r, n) => {
    if (n < 3 || r.sjanse(.4)) { const k = r.av([110, 112, 113]); return r.sjanse(.5) ? { q: stor1(NOD[k][1]), svar: String(k), feil: ["110", "112", "113"].filter(x => x !== String(k)) } : { q: String(k), svar: NOD[k][1], feil: Object.values(NOD).map(x => x[1]).filter(x => x !== NOD[k][1]) }; }
    const s = r.av([["Det brenner!", "110"], ["Et innbrudd!", "112"], ["Noen puster ikke!", "113"], ["Røyk fra et hus!", "110"], ["En tyv!", "112"], ["Noen blør mye!", "113"], ["Barn som er redde", "116 111"], ["Legevakten", "116 117"]]); return { q: s[0], svar: s[1], feil: r.trekk(["110", "112", "113"].filter(x => x !== s[1]), 2) };
  }
});

/* ---------- Trafikk ---------- */
// Et lite menneske som går
const gaar = (x, y, s = 1, f = "#111") => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${f}" stroke-width="5" stroke-linecap="round" fill="none"><circle cx="0" cy="-20" r="5" fill="${f}" stroke="none"/><path d="M0 -12v13M0 1l-7 15M0 1l8 14M0 -8l-9 8M0 -8l9 7"/></g>`;
const sykkel = (x, y, s = 1, f = "#111") => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${f}" stroke-width="3" stroke-linecap="round" fill="none"><circle cx="-13" cy="6" r="9"/><circle cx="13" cy="6" r="9"/><path d="M-13 6l7-15h14l5 15M-6 -9L0 6L8 -9M8 -9l-1-5h6M-9 -12h6"/></g>`;
const TREK = i => `<path d="M46 7L87 77H5z" fill="#fff" stroke="#d8232a" stroke-width="8" stroke-linejoin="round"/>${i}`, RUND = i => `<circle cx="46" cy="42" r="35" fill="#fff" stroke="#d8232a" stroke-width="8"/>${i}`, BLAA = i => `<rect x="9" y="5" width="74" height="74" rx="7" fill="#1257b5" stroke="#fff" stroke-width="2"/>${i}`, sym = (e, y = 60, s = 36) => `<text x="46" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
const SKILT = {
  gangfelt: BLAA(`<path d="M46 13L76 68H16z" fill="#fff"/>` + gaar(46, 49, .85)),
  stopp: `<path d="M31 6h30l21 21v30l-21 21h-30L10 57V27z" fill="#d8232a" stroke="#fff" stroke-width="3"/><path d="M29.500 2h33L86 25.500v33L62.500 82h-33L6 58.500v-33z" fill="none" stroke="#d8232a" stroke-width="3"/>` + `<text x="46" y="51" font-size="25" font-weight="900" fill="#fff" text-anchor="middle">STOP</text>`,
  vike: `<path d="M46 77L87 8H5z" fill="#fff" stroke="#d8232a" stroke-width="9" stroke-linejoin="round"/>`,
  innkjoring: `<circle cx="46" cy="42" r="38" fill="#d8232a" stroke="#fff" stroke-width="2"/><rect x="18" y="34" width="56" height="16" fill="#fff"/>`,
  barn: TREK(gaar(38, 53, .85) + gaar(56, 57, .68)),
  arbeid: TREK(`<g stroke="#111" stroke-width="5" stroke-linecap="round" fill="none"><circle cx="42" cy="32" r="4.500" fill="#111" stroke="none"/><path d="M42 40l-3 14l-7 13M39 54l8 13M42 42l11 6M50 40l12 24"/></g><path d="M57 68q8-12 16 0z" fill="#111"/>`),
  tog: TREK(sym("🚂", 66, 34)), sykkelvei: BLAA(sykkel(46, 44, 1.35, "#fff")), gangvei: BLAA(gaar(46, 48, 1.25, "#fff")), buss: BLAA(`<rect x="17" y="16" width="58" height="52" fill="#fff"/>` + sym("🚌", 56, 38)), p: BLAA(`<text x="46" y="65" font-size="62" font-weight="900" fill="#fff" text-anchor="middle">P</text>`)
};
const SKILTBETYR = { gangfelt: "Her kan du gå over veien.", stopp: "Alle må stoppe helt.", vike: "Slipp fram de andre.", innkjoring: "Her er det ikke lov å kjøre inn.", barn: "Pass på, her kan det være barn.", arbeid: "Pass på, noen arbeider på veien.", tog: "Pass på, her kan det komme tog.", sykkelvei: "Her er det vei for sykler.", gangvei: "Her er det vei for dem som går.", buss: "Her stopper bussen.", p: "Her kan bilene parkere." };
const SKNAVN = { gangfelt: "gangfelt", stopp: "stopp", barn: "barn", arbeid: "veiarbeid", tog: "tog", sykkelvei: "sykkelvei", gangvei: "gangvei", buss: "bussholdeplass", p: "parkering" };
const skilt = k => F.svg(92, 86, SKILT[k] || k, { maks: 150 });
// Skilt med samme bilde og tre ulike former
const NYE = [["🚜", "traktorer"], ["🐎", "hester"], ["🐕", "hunder"], ["🚚", "lastebiler"], ["🚌", "busser"], ["🐄", "kyr"], ["🐑", "sauer"], ["⛷️", "skiløpere"], ["🛵", "mopeder"], ["🛶", "kanoer"], ["🐐", "geiter"], ["🚁", "helikoptre"], ["🛴", "sparkesykler"]];
const FORM = [[TREK, "Trekant med rød kant: **Pass på!**", x => `Pass på ${x}`], [RUND, "Rundt med rød kant: **Ikke lov!**", x => `Ikke lov med ${x}`], [BLAA, "Blått og firkantet: **Nyttig å vite.**", x => `Her er det plass til ${x}`]];
const lysfig = (k, m = false) => F.svg(m ? 74 : 74, m ? 116 : 166, `<rect x="8" y="4" width="58" height="${m ? 108 : 158}" rx="14" fill="#23212f" stroke="var(--kant)" stroke-width="2"/>` + (m ? ["rod", "gronn"] : ["rod", "gul", "gronn"]).map((f, i) => { const y = 32 + i * 50, paa = k === f, c = { rod: "#ff3b30", gul: "#ffcc00", gronn: "#34c759" }[f]; return `<circle cx="37" cy="${y}" r="21" fill="${paa ? c : "#3a3749"}"/>` + (m ? gaar(37, y + 4, .8, paa ? "#fff" : "#555166") : ""); }).join(""), { maks: 90 });
// Tre steder å gå over veien
const STED = {
  gangfelt: [1, "gangfelt", "Der er det gangfelt. Bilene må stoppe når du vil over, og de ser deg godt."], lys: [1, "trafikklys", "Der er det trafikklys. Du venter på grønn mann og ser deg for."], bro: [1, "gangbro", "Der er det en bro bare for dem som går. Da møter du ingen biler."],
  parkert: [0, "parkerte biler", "Der står det biler parkert. Da ser ikke sjåførene deg."], busk: [0, "store busker", "Der står det busker i veien. Da ser du ikke bilene."], buss: [0, "en buss", "Der står det en buss. Da ser du ikke om det kommer en bil bak den."], lastebil: [0, "en lastebil", "Der står det en stor lastebil. Sjåføren ser ikke små barn tett ved."]
};
const vei = l => F.svg(360, 210, `<rect x="0" y="0" width="360" height="210" rx="12" fill="#22a559" opacity=".22"/><rect x="0" y="44" width="360" height="122" fill="#c9c4d6"/><rect x="0" y="60" width="360" height="90" fill="#5f5b70"/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${i * 42 + 4}" y="103" width="22" height="4" fill="#fff"/>`).join("") + l.map((k, i) => {
  const x = 62 + i * 118, striper = [0, 1, 2, 3, 4].map(j => `<rect x="${x - 24}" y="${64 + j * 18}" width="48" height="10" fill="#fff"/>`).join("");
  return A.vis((k === "gangfelt" ? striper + `<g transform="translate(${x + 26} 16) scale(.42)">${SKILT.gangfelt}</g>` : k === "lys" ? striper + `<g transform="translate(${x + 27} 6) scale(.42)"><rect x="8" y="4" width="58" height="108" rx="14" fill="#23212f"/><circle cx="37" cy="32" r="21" fill="#3a3749"/><circle cx="37" cy="82" r="21" fill="#34c759"/></g>` : k === "bro" ? `<rect x="${x - 17}" y="38" width="34" height="134" fill="#d9a066" stroke="#1d1a2f" stroke-width="2.500"/>` + [0, 1, 2, 3, 4, 5, 6].map(j => `<path d="M${x - 17} ${50 + j * 18}h34" stroke="#1d1a2f" stroke-width="1.500" opacity=".5"/>`).join("") : k === "parkert" ? `<text x="${x - 22}" y="148" font-size="38" text-anchor="middle">🚗</text><text x="${x + 24}" y="148" font-size="38" text-anchor="middle">🚙</text>` : k === "busk" ? `<text x="${x - 26}" y="166" font-size="44" text-anchor="middle">🌳</text><text x="${x + 26}" y="166" font-size="44" text-anchor="middle">🌳</text>` : `<text x="${x}" y="150" font-size="60" text-anchor="middle">${k === "buss" ? "🚌" : "🚚"}</text>`), .1 + i * .3) + `<circle cx="${x}" cy="188" r="15" fill="#ffd23f" stroke="#1d1a2f" stroke-width="2.500"/>` + `<text x="${x}" y="194" font-size="18" font-weight="900" text-anchor="middle" fill="#1d1a2f">${"ABC"[i]}</text>`;
}).join(""), { maks: 520 });
const TRA = liste(`
12|🚶|Hvor går du når det finnes fortau?|På fortauet|Midt i veien / Mellom bilene|Fortauet er for dem som går. Veien er for biler.
12|👀|Hva gjør du før du går over veien?|👀 Ser til begge sider|🏃 Løper så fort jeg kan / 📱 Ser på mobilen|Stopp, se og hør. Gå når det er trygt.
12|🌑|Det er mørkt ute. Hva gjør at bilene ser deg?|✨ Refleks|🖤 Svart jakke / 🎧 Musikk på ørene|Refleksen lyser når lyset fra bilen treffer den.
12|⚽|Ballen triller ut i veien. Hva gjør du?|🛑 Stopper|🏃 Løper etter / 🙈 Lukker øynene|En ny ball kan vi kjøpe. Vent, og spør en voksen om hjelp.
12|🚗|Hvor sitter barn på 1. trinn i bilen?|I barnesetet med belte på|På fanget til en voksen / I bagasjerommet|Barn som er kortere enn 135 cm, må sitte i barnesete.
12|🚲|Hva skal du ha på hodet når du sykler?|⛑️ Hjelm|🎩 Hatt / 👑 Krone|Hjelmen passer på hodet hvis du faller.
12|🚌|Du går av bussen og skal over veien. Når går du?|Når bussen har kjørt|Rett foran bussen / Mens bussen står der|Når bussen er borte, ser du bilene, og de ser deg.
23|🚸|Du vil over i gangfeltet, og en bil kommer. Hva gjør du?|🛑 Venter til bilen stopper|🏃 Løper ut med en gang / 🙈 Går uten å se|Bilen **skal** stoppe. Men vent til du ser at den gjør det.
23|🚲|Du sykler og kommer til et gangfelt. Hva er tryggest?|🚶 Gå av og trille sykkelen|💨 Sykle så fort du kan / 🙈 Se rett ned i bakken|Når du triller, regnes du som gående. Da må bilene stoppe for deg.
23|🎧|Hvorfor bør du ta av deg musikken når du går over veien?|Da hører du bilene.|Da blir musikken finere. / Da ser bilene fortere ut.|Vi bruker både øyne og ører i trafikken.
23|📱|Hvorfor er det farlig å se på mobilen når du går over veien?|Du ser ikke bilene.|Mobilen blir kald. / Bilene liker ikke mobiler.|Øynene må følge med på trafikken.
23|🛑|Hva betyr det når mannen i lyset er **rød**?|Stå og vent|Løp fort over / Syng en sang|Rød mann betyr stopp. Grønn mann betyr at du kan gå når du har sett deg for.
23|🧒 🧑|Hvem må følge reglene i trafikken?|Alle|Bare de som kjører bil / Bare barn|Vi er trygge bare når alle følger reglene.
34|🚚|Hvorfor må du aldri stå tett inntil en stor lastebil?|Sjåføren ser deg ikke.|Lastebilen er skitten. / Sjåføren vil ha plass til å synge.|Rundt en lastebil er det steder der sjåføren ikke ser noen.
34|🌧️|Det er glatt på veien. Hva skjer med bilene?|De bruker lengre tid på å stoppe.|De stopper mye fortere. / De kan ikke tute.|På is og snø sklir hjulene. Vent til bilen står helt stille.
34|🛣️|Det finnes ikke fortau. Hvor går du?|Ytterst på venstre side|Midt i veien, for der er det god plass / Litt fram og tilbake over veien|Når du går på venstre side, ser du bilene som kommer mot deg.
34|🧥|To barn går i mørket. Det ene har refleks. Hvem ser sjåføren først?|✨ Barnet med refleks|🖤 Barnet uten refleks / 👫 Ingen av dem|Refleksen gjør at sjåføren ser barnet på mye lengre avstand.
34|⏰|Leo er sen til skolen. Hva er lurest?|Gå trygt og komme litt sent|Løpe over veien uten å se / Gå på rød mann|Det er bedre å komme sent enn å skade seg.
34|🏫|Den korteste veien har mange biler. Den andre har fortau. Hvilken er tryggest?|Den med fortau|Den korteste / Begge er like trygge|En trygg skolevei er ikke alltid den korteste.
34|🚗|Mange foreldre kjører barna helt fram til skolen. Hva skjer da utenfor skolen?|Det blir flere biler.|Det blir færre biler. / Det blir roligere.|Når flere går eller sykler, blir det tryggere ved skolen.
45|🟢|Mannen er grønn, men en bil kjører fort mot deg. Hva gjør du?|🛑 Venter|🏃 Løper, for det er grønt / 🙈 Går med øynene lukket|Noen sjåfører følger ikke med. Derfor ser vi oss for, også på grønt.
45|📋|Hvorfor har vi regler i trafikken?|Så ingen skal bli skadet|Så politiet skal ha noe å gjøre / Så det skal ta lengre tid|Når alle vet hva de andre gjør, blir det tryggere.
45|☀️|Sola skinner rett mot sjåføren. Hvorfor må du passe ekstra på?|Sjåføren kan bli blendet.|Bilen går fortere i sol. / Refleksen smelter.|Når sola skinner i øynene, er det vanskelig å se et barn.
45|🚧|Fortauet er stengt i dag. Hva er lurt?|👀 Finne en annen trygg vei|🏃 Løpe midt i veien / 🧱 Klatre over gjerdet|Når noe er nytt på skoleveien, må vi tenke på nytt. Spør en voksen om hjelp.
45|🏘️|Utenfor skolen står det et skilt med **30**. Hvorfor kjører bilene sakte der?|Mange barn går der.|Bilene er slitne. / Skolen selger bensin.|En bil som kjører sakte, stopper fortere.
45|🚸|Lillesøster vil løpe over veien. Hva gjør du?|✋ Tar henne i hånda|🏃 Løper om kapp / 📣 Roper: «Skynd deg!»|Små barn klarer ikke å se faren selv. Da hjelper vi dem.`);
tips(TRA, [[/musikken/, "Hva bruker du ørene til i trafikken?"], [/se på mobilen/, "Hvor ser øynene dine da?"], [/reglene|regler/, "Hva hadde skjedd uten regler?"], [/hodet|sitter barn/, "Hva passer på kroppen hvis noe skjer?"], [/glatt|\*\*30\*\*/, "Hvor lett er det for bilen å stoppe?"], [/foreldre kjører/, "Tenk deg at alle kommer med hver sin bil."], [/finnes fortau|har fortau/, "Hvor kjører det ingen biler?"], [/Ballen|gangfelt|grønn|\*\*rød|før du går|sen til skolen|Lillesøster|stengt/, "Stopp og tenk. Hva er tryggest?"]]);
ferdighet({
  id: "sf1-trafikk", fag: "samfunn", trinn: 1, kap: "Trygg hver dag", navn: "Skilt og skolevei", ikon: "🚸", om: "Les skiltene, og finn den tryggeste veien.",
  forklar: () => [
    { t: "Skilt snakker med **former** og **farger**. En **trekant** med rød kant sier: **Pass på!**", f: skilt("barn") },
    { t: "Et **rundt** skilt med rød kant sier: **Dette er ikke lov!** Her er det ikke lov med traktorer.", f: skilt(RUND(sym("🚜", 55))) },
    { t: "Et **blått**, firkantet skilt forteller noe som er **nyttig å vite**. Dette betyr **gangfelt**.", f: skilt("gangfelt") },
    { t: "Rødt lys: **stopp**. Gult lys: **vent**. Grønt lys: Se deg for, og **gå**.", f: kort([["🔴", "stopp"], ["🟡", "vent"], ["🟢", "gå"]]) },
    { t: "Gå over der bilene **ser deg**. Aldri mellom parkerte biler! Ved **A** er det gangfelt. Der er det tryggest.", f: vei(["gangfelt", "parkert", "busk"]) },
    { t: "Før du går over: **Stopp**. **Se** til begge sider. **Hør**. Gå når det er trygt.", f: kort([["🛑", "stopp"], ["👀", "se"], ["👂", "hør"], ["🚶", "gå"]], { s: 20 }) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Hvor ser bilene deg best?", alle = Object.keys(SKILT), form = "Trekant betyr pass på. Rund med rød kant betyr ikke lov. Blå betyr nyttig å vite.";
    if (n === 1 && t < .2) { const k = r.av(["rod", "gronn"]), m = r.sjanse(.5); return V(r, m ? "Hva gjør du nå?" : "Hva gjør bilene nå?", k === "rod" ? "🛑 Stopper og venter" : m ? "🚶 Ser meg for og går" : "🚗 Ser seg for og kjører", k === "rod" ? [m ? "🏃 Løper fort over" : "💨 Kjører fort", "🎵 Synger høyt"] : ["🛑 Stopper og venter", "🎵 Synger høyt"], { t: k === "rod" ? "Rødt lys betyr **stopp**." : "Grønt lys betyr at du kan gå eller kjøre. Men se deg alltid for.", f: lysfig(k, m) }, "Hvilken farge lyser?", { fig: lysfig(k, m) }); }
    if (n <= 3 && t < [.55, .45, .25][n - 1]) {
      const egen = "Dette skiltet har sin egen form. Hvor har du sett det?", v = n < 2 ? ["gangfelt", "stopp", "barn", "sykkelvei", "buss", "p", "arbeid", "tog"] : alle, k = r.av(v), f = r.trekk(v.filter(x => x !== k && !(k === "stopp" && x === "vike") && !(k === "vike" && x === "stopp") && !(k === "gangvei" && x === "gangfelt") && !(k === "gangfelt" && x === "gangvei")), 2);
      if (r.sjanse(.5)) return V(r, "Hva betyr skiltet?", SKILTBETYR[k], f.map(x => SKILTBETYR[x]), { t: SKILTBETYR[k], f: skilt(k) }, /stopp|vike|innkjoring/.test(k) ? egen : form, { fig: skilt(k) });
      return { ...V(r, `Finn skiltet som sier: «${SKILTBETYR[k]}»`, { f: skilt(k) }, f.map(x => ({ f: skilt(x) })), { t: `Dette skiltet sier: «${SKILTBETYR[k]}»`, f: skilt(k) }, /stopp|vike|innkjoring/.test(k) ? "Dette skiltet er ikke en vanlig trekant, og det er ikke blått." : form) };
    }
    if (n >= 2 && t < [0, .65, .6, .4, .5][n - 1] && t > [0, .45, .4, .15, .15][n - 1]) {
      const [e, navn] = r.av(NYE), i = r.hel(0, 2), fig = skilt(FORM[i][0](sym(e, i === 0 ? 65 : 55, i === 0 ? 28 : 38)));
      return V(r, "Se på **formen**. Hva sier skiltet?", FORM[i][2](navn), [0, 1, 2].filter(j => j !== i).map(j => FORM[j][2](navn)), { t: `${FORM[i][1]} Skiltet sier: ${FORM[i][2](navn)}.`, f: fig }, form, { fig });
    }
    if (n === 2 && t >= .65 && t < .75 || n === 4 && t < .15) { const l = [...r.trekk(["barn", "arbeid", "tog"], 2).map(k => [{ f: skilt(k) }, 0]), ...r.trekk(["gangfelt", "sykkelvei", "gangvei", "buss", "p"], 2).map(k => [{ f: skilt(k) }, 1])]; return { type: "sorter", sp: "Hva sier skiltene?", kurver: ["⚠️ Pass på", "ℹ️ Nyttig å vite"], ting: r.bland(l), les: "Hva sier skiltene? Pass på, eller nyttig å vite?", hint: form, losning: { t: "Trekantene sier **pass på**. De blå skiltene forteller noe som er **nyttig å vite**.", f: skilt("barn") + skilt("buss") } }; }
    if (n >= 2 && t > [1, .85, .72, .66, .7][n - 1]) {
      const god = r.av(["gangfelt", "lys", "bro"]), l = r.bland([god, ...r.trekk(["parkert", "busk", "buss", "lastebil"], 2)]), i = l.indexOf(god), fig = vei(l), snu = n >= 3 && r.sjanse(.3);
      if (snu) { const l2 = r.bland([...r.trekk(["gangfelt", "lys", "bro"], 2), r.av(["parkert", "busk", "buss", "lastebil"])]), j = l2.findIndex(k => !STED[k][0]), f2 = vei(l2); return { type: "valg", sp: "Hvor er det **farligst** å gå over?", valg: ["A", "B", "C"], svar: "ABC"[j], fig: f2, les: "Hvor er det farligst å gå over? A, B eller C?", hint: "Hvor er det vanskelig å se bilene?", losning: { t: `Ved **${"ABC"[j]}** er det farligst. ${STED[l2[j]][2]}`, f: f2 } }; }
      return { type: "valg", sp: "Hvor er det **tryggest** å gå over?", valg: ["A", "B", "C"], svar: "ABC"[i], fig, les: "Hvor er det tryggest å gå over? A, B eller C?", hint, hvis: Object.fromEntries(l.map((k, j) => ["ABC"[j], STED[k][2]]).filter((_, j) => j !== i)), losning: { t: `Ved **${"ABC"[i]}** er det tryggest. ${STED[god][2]}`, f: fig } };
    }
    if (n === 5 && t < .15) { const x = r.av([["Hvordan går du over veien? Sett i rekkefølge.", ["🛑 Stopp ved kanten", "👀 Se og hør etter biler", "✅ Det er trygt", "🚶 Gå rolig over"], "Du må stoppe før du kan se og høre godt etter. Når det er trygt, går du."], ["Du kommer med bussen. Sett i rekkefølge.", ["🚌 Bussen stopper", "🚶 Du går av bussen", "💨 Bussen kjører videre", "👀 Du ser deg for og går over"], "Vent til bussen har kjørt. Da ser du bilene."], ["Du skal sykle. Sett i rekkefølge.", ["⛑️ Ta på hjelmen", "🚲 Sett deg på sykkelen", "💨 Sykle av gårde", "🛑 Brems når du er framme"], "Hjelmen skal på før du setter deg på sykkelen. Du bremser til slutt."], ["Fra trafikklys til skole. Sett i rekkefølge.", ["🔴 Rød mann: vent", "🟢 Grønn mann kommer", "👀 Se at bilene står stille", "🚶 Gå over"], "Du venter på grønn mann. Så ser du etter bilene før du går."]]); return RE(x[0], x[1], { t: x[2], f: bilder(x[1].map(q => q.split(" ")[0]).join(" "), 44) }, "Hva må du gjøre før du kan gå eller sykle?"); }
    return SP(TRA, n, r, hint);
  },
  rask: r => { const k = r.av(Object.keys(SKNAVN)); return { q: { f: skilt(k), t: "Hva er dette?" }, svar: SKNAVN[k], feil: r.trekk(Object.keys(SKNAVN).filter(x => x !== k && !(k === "gangvei" && x === "gangfelt") && !(k === "gangfelt" && x === "gangvei")).map(x => SKNAVN[x]), 2) }; }
});

/* ---------- Skjerm ---------- */
const LURT = ["🙋 Spørre før jeg legger ut bilder", "😊 Skrive noe hyggelig", "🧑‍🏫 Si fra når noe er skummelt", "🛌 Legge bort skjermen før jeg skal sove", "👨 Spørre en voksen før jeg laster ned", "🏃 Ta pause og løpe ute", "🔑 Holde passordet hemmelig", "👂 Høre når noen sier «slett»"], IKKELURT = ["🏠 Gi adressen til en ukjent", "🔑 Gi passordet til alle", "😈 Skrive stygge ting", "📸 Legge ut et flaut bilde av en venn", "🌙 Spille hele natta", "👆 Trykke på alt som blinker", "🎭 Late som jeg er en annen for å lure noen", "💳 Kjøpe ting uten å spørre"];
const PRIVAT = ["🏠 Adressen din", "🔑 Passordet ditt", "📱 Telefonnummeret ditt", "🏫 Hvilken skole du går på", "📛 Hele navnet ditt", "🖼️ Bilde av deg i badetøy", "📍 Hvor du er akkurat nå"], IKKEPRIVAT = ["🍕 At du liker pizza", "🐼 Yndlingsdyret ditt", "🎨 Yndlingsfargen din", "⚽ At du liker ball", "🎵 En sang du liker", "🍓 Den beste isen", "☀️ At du liker sommer"];
// Meldinger: hvem skrev noe som sårer?
const MELD = [["Så fin tegning!", "Takk! 😊", 1], ["Du er dum.", "Nå ble jeg lei meg.", 0], ["Vil du leke i dag?", "Ja, gjerne!", 1], ["Ha ha, du er så stygg!", "Slutt!", 0], ["Gratulerer med dagen!", "Tusen takk!", 1], ["Ingen vil leke med deg.", "Hvorfor sier du det?", 0], ["God bedring!", "Takk, jeg er litt bedre.", 1], ["Jeg savnet deg i dag.", "Så hyggelig å høre!", 1], ["Du får ikke være med!", "Det var vondt å lese.", 0], ["Heia deg i kampen!", "Takk, jeg gleder meg!", 1], ["Alle ler av bildet ditt.", "Vil du slette det?", 0], ["Du var flink i dag!", "Du også!", 1]];
const SKJ = liste(`
12|📸|Du vil legge ut et bilde av Ida. Hva gjør du først?|🙋 Spør Ida|📤 Legger det ut / 🤫 Sier ingenting|Ida bestemmer om andre får se bildet av henne.
12|🔑|Hvem kan få vite passordet ditt?|👩 De voksne hjemme|👫 Alle i klassen / 👤 En ukjent på nettet|Passordet er som en nøkkel. Bare du og de voksne hjemme skal ha det.
12|😨|Det dukker opp noe skummelt på skjermen. Hva gjør du?|🧑‍🏫 Viser det til en voksen|🙈 Holder det hemmelig / 📤 Sender det til en venn|Det er ikke din skyld. En voksen kan hjelpe deg.
12|😴|Hva er best rett før du skal sove?|📖 En bok|🎮 Et spill med mye bråk / 📱 Mobilen under dyna|Lys og lyd fra skjermen kan gjøre det vanskelig å sovne.
12|🏠|En du ikke kjenner, spør hvor du bor. Hva gjør du?|Jeg spør en voksen.|Jeg skriver hele adressen min. / Jeg sender et bilde av huset.|Ukjente skal ikke vite hvor du bor.
12|👵|Mormor bor langt unna. Hva kan dere bruke skjermen til?|📱 Snakke og se hverandre|🍽️ Spise den samme maten / 🤗 Gi en ordentlig klem|Med video kan vi se og høre folk som er langt borte.
12|⏰|Du har spilt lenge og er stiv i kroppen. Hva er lurt?|🏃 Løpe litt ute|🎮 Spille mye mer / 📺 Se på film i stedet|Kroppen trenger å røre på seg.
12|⬇️|Du vil laste ned et nytt spill. Hva gjør du først?|👨 Spør en voksen|👆 Trykker på alt / 🤫 Gjør det i smug|Noen spill koster penger, og noen passer ikke for barn.
23|🎭|«Hei! Jeg er 7 år,» skriver en i spillet. Kan du være sikker på det?|Nei, alle kan skrive hva de vil.|Ja, alt på nettet er sant. / Ja, ingen lyver i spill.|Du ser ikke hvem som skriver. Det kan være en annen enn du tror.
23|🗑️|Sara vil at du sletter bildet av henne. Hva gjør du?|🗑️ Sletter det|📤 Deler det en gang til / 😂 Ler og beholder det|Sara har lov til å ombestemme seg.
23|💬|Hvorfor kan det være vanskelig å skjønne en melding?|Vi ser ikke ansiktet.|Meldinger er alltid på engelsk. / Alle meldinger er sinte.|Når vi snakker sammen, ser vi om noen smiler. Det gjør vi ikke i en melding.
23|🎁|«Du har vunnet! Trykk her!» står det. Hva er lurt?|👨 Vise det til en voksen|👆 Trykke med en gang / 🏠 Skrive hvor jeg bor|Slikt er ofte lureri.
23|👯|Hva skal vi tenke på når vi skriver til andre?|Hadde jeg sagt det høyt til dem?|Er alle bokstavene store nok? / Klarer jeg å skrive det aller først?|Reglene for å være grei er de samme på nettet.
23|🧒|Hvem i familien kan bestemme regler for skjerm?|De voksne, men barna blir hørt|Bare den som er aller yngst i huset / Ingen, for alle gjør som de vil|De voksne har ansvaret. Men du får si hva du synes.
34|😶|Emil skriver: «Fin lue, da.» Ali blir usikker. Hva kan han gjøre?|💬 Spørre hva Emil mente|😡 Skrive noe stygt tilbake / 👋 Slutte å snakke med Emil|Noen skriver for å erte, og noen mener det. Spør når du er i tvil.
34|🌐|Et bilde er lagt ut på nettet. Hva kan skje med det?|Andre kan lagre det og dele det.|Det blir alltid borte neste dag. / Bare du kan se det.|Det er vanskelig å få et bilde helt bort fra nettet. Tenk først!
34|👁️|Hva kan bildet røpe? Du står foran huset, og husnummeret synes.|📍 Hvor du bor|🍝 Hva du spiste / 💭 Hva du tenker på|Se etter i bakgrunnen før du deler et bilde.
34|📚|Hva kan nettbrettet være fint til på skolen?|🔎 Finne ut ting vi lurer på|😴 Sove på / 🙊 Slippe å snakke med noen|Skjermen kan hjelpe oss å lære, når vi bruker den til det.
34|👩‍👧|Mamma vil legge ut et bilde av deg. Du liker det ikke. Hva er lov?|Å si nei til det|Å bare late som ingenting / Å måtte si ja|Barn har rett til å bli hørt, også om bilder av seg selv.
34|🎮|Noen er slem mot Kim i et spill. Hva kan hjelpe Kim?|🧑‍🏫 At en voksen får vite det|🤐 At ingen sier noe / 😂 At flere blir med på det|Voksne kan hjelpe med å stoppe det. Det gjelder på nettet også.
34|💸|Spillet sier: «Kjøp en ny drakt nå!» Hvorfor sier det det?|De vil tjene penger.|De er bestevennene dine. / Du fryser uten den.|Mange spill er laget for å få oss til å kjøpe ting.
45|⚖️|To barn: Ida har skjerm i en time og er ute etterpå. Per har skjerm hele dagen. Hvem får best tid til venner og lek?|Ida|Per / Ingen av dem|Når skjermen tar hele dagen, blir det lite tid til annet.
45|🛏️|Hvorfor legger noen familier mobilene i en kurv om kvelden?|😴 For å sove bedre|🧺 For å vaske dem / 🥶 For at de skal bli kalde|Da er det ingen lyder eller lys som vekker oss.
45|👴 📱|Farfar skjønner ikke nettbrettet. Hva er fint å gjøre?|🤝 Vise ham hvordan|😂 Le av ham / 📱 Ta det fra ham|Barn kan også lære voksne noe nytt.
45|📰|«Månen er laget av ost,» står det på en side. Hva gjør du?|🔎 Sjekker et annet sted|📤 Deler det med alle / ✅ Tror på det|Ikke alt på nettet er sant. Spør en voksen, eller se i en bok.
45|📸 😢|Noen tar bilde av en som gråter. Hvorfor er det ikke greit å dele det?|Den som gråter, har det vondt.|Bildet blir for vått. / Tårer synes ikke på bilder.|Tenk på hvordan det hadde vært hvis det var deg.
45|👫 📱|Fire venner sitter sammen, men alle ser på hver sin mobil. Hva kan de miste?|💬 Tid til å snakke og le sammen|🔋 Strøm i lampa / 🧦 Sokkene sine|Skjermen kan være gøy. Men venner er også fine å se på.
45|❤️|Hva er den beste regelen for bilder av andre?|Spør først, og hør på svaret.|Del først, og spør etterpå. / Del bare de morsomme.|Regelen gjelder alle bilder, også av voksne og babyer.`);
tips(SKJ, [[/være sikker|vunnet|Månen|Kjøp/, "Kan du stole på alt som står på en skjerm?"], [/skal sove|stiv i kroppen|om kvelden|hele dagen|hver sin mobil/, "Hva trenger kroppen og vennene dine?"], [/passordet|hvor du bor|bildet røpe|skje med det/, "Hvem kan se det? Hva kan de finne ut?"], [/Mormor bor|være fint til/, "Hva kan en skjerm hjelpe oss med?"], [/laste ned|bestemme regler|skummelt/, "Hvem har ansvaret for å passe på deg?"], [/skjønne en melding|Fin lue/, "Hva ser vi når vi snakker sammen, men ikke i en melding?"]]);
ferdighet({
  id: "sf1-skjerm", fag: "samfunn", trinn: 1, kap: "Trygg hver dag", navn: "Trygg på nett", ikon: "📱", om: "Vær grei på nettet, og pass på det som er ditt.",
  forklar: () => [
    { t: "Skjermer kan være gøy og nyttige. Vi kan **lære**, **spille** og **snakke** med folk langt borte.", f: kort([["🔎", "lære"], ["🎮", "spille"], ["👵", "snakke"]]) },
    { t: "Noe er **privat**: hele navnet ditt, adressen din og passordet ditt. Det gir vi ikke til ukjente.", f: kort([["🏠", "adresse"], ["🔑", "passord"], ["🔒", ["privat", "rod"]]], { s: 19 }) },
    { t: "**Spør** før du tar eller deler bilder av andre. Hør på svaret!", f: snakk([["👦🏽", "Kan jeg vise bildet til klassen?"], ["👧🏻", "Nei, helst ikke."], ["👦🏽", "Greit, da sletter jeg det."]]) },
    { t: "I en melding ser vi ikke **ansiktet**. Da er det lett å misforstå. Skriv noe du også kunne ha sagt.", f: F.chat([["Mia", "Så fin tegning!"], ["Leo", "Takk! Nå ble jeg glad."]]) },
    { t: "Er noe skummelt eller slemt? **Vis det til en voksen.** Det er ikke din skyld.", f: bilder("📱 😨 🧑‍🏫 🙂", 54, true) },
    { t: "Husk pauser! Kroppen trenger **søvn**, **lek** og **venner** også.", f: kort([["😴", "søvn"], ["🏃", "lek"], ["👫", "venner"]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), hint = "Hadde det vært greit hvis det var deg?";
    if (t < [.35, .2, .12, .1, .08][n - 1]) return TO(r, "Hva er lurt på nettet?", ["👍 Lurt", "👎 Ikke lurt"], LURT, IKKELURT, r.hel(4, n < 3 ? 4 : 6), (a, b) => ({ t: `**${ren(a[0])}** er lurt. **${ren(b[0])}** er ikke lurt.`, f: bilder("👍 📱 👎") }), "Kan noen bli lei seg eller lurt? Da er det ikke lurt.");
    if (t < [.6, .45, .3, .16, .12][n - 1]) { const m = r.trekk(MELD, n < 2 ? 1 : 1)[0], nv = r.trekk(NAVN.filter(x => x.length < 6), 2), fig = F.chat([[nv[0], m[0]], [nv[1], m[1]]]); return V(r, `Se på meldingen fra ${nv[0]}. Hvordan er den?`, m[2] ? "😊 Hyggelig" : "😢 Den sårer", m[2] ? ["😢 Den sårer", "❓ Et spørsmål om mat"] : ["😊 Hyggelig", "❓ Et spørsmål om mat"], { t: m[2] ? `«${m[0]}» gjør folk glade.` : `«${m[0]}» gjør vondt å lese. Det ser vi på svaret fra ${nv[1]}.`, f: fig }, `Hvordan har ${nv[1]} det etterpå? Les svaret.`, { fig, les: `Se på meldingen fra ${nv[0]}. Hvordan er den? ${nv[0]} skriver: ${m[0]} ${nv[1]} svarer: ${m[1]}` }); }
    if (n >= 2 && t < [0, .72, .55, .4, .22][n - 1]) return TO(r, "En ukjent på nettet spør om dette. Hva er **privat**?", ["🔒 Privat", "🙂 Greit å si"], PRIVAT, IKKEPRIVAT, r.hel(4, 6), (a, b) => ({ t: `**${ren(a[0])}** er privat, for da kan ukjente finne deg eller lure deg. **${ren(b[0])}** røper ikke hvem du er.`, f: bilder(`${a[0].split(" ")[0]} 🔒 ${b[0].split(" ")[0]} 🙂`, 50) }), "Kan noen finne deg med dette? Da er det privat.");
    if (n >= 4 && t < .36) { const x = r.av([["Du vil dele et bilde. Sett i rekkefølge.", ["📸 Du tar bildet", "💬 Du spør den som er med", "✅ Du får ja", "📤 Du deler bildet"], "Du spør før du deler. Først når du får ja, kan du dele."], ["Noe skummelt på skjermen. Sett i rekkefølge.", ["😨 Du ser noe skummelt", "✋ Du legger bort skjermen", "🧑‍🏫 Du finner en voksen", "🤝 Dere snakker om det"], "Legg bort skjermen, og finn en voksen. Da slipper du å være alene med det."], ["En melding ble misforstått. Sett i rekkefølge.", ["💬 Leo skriver: «Du er rar!»", "😢 Ella blir lei seg", "❓ Ella spør hva Leo mente", "🙏 Leo sier: «Jeg mente morsom. Unnskyld!»"], "Ella spurte i stedet for å bli sint. Da fikk hun vite hva Leo mente."], ["Du vil ha et nytt spill. Sett i rekkefølge.", ["👀 Du ser et spill du vil ha", "🙋 Du spør en voksen", "🔎 Dere ser om det passer for barn", "🎮 Dere spiller sammen"], "Den voksne kan se om spillet passer, og om det koster noe."]]); return RE(x[0], x[1], { t: x[2], f: bilder(x[1].map(q => q.split(" ")[0]).join(" "), 44) }, "Hva må skje før det siste?"); }
    return SP(SKJ, n, r, hint);
  }
});
}
