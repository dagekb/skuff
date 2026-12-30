/* ============================================================
   Stjernereisen: kjernen

   Register over ferdigheter, tilfeldige tall, tekst og formler.
   Alt her virker også i Node, så test.js kan prøve alle oppgavene.

   Hver fagfil (fag/*.js) kaller ferdighet({...}). Se OPPSKRIFT.md.
   ============================================================ */
const FAG = {
  lesing:   { id: "lesing",   navn: "Lesing",   farge: "#ff7a59", lys: "#ffe1d8", ikon: "📖" },
  skriving: { id: "skriving", navn: "Skriving", farge: "#1fb5a8", lys: "#d3f3ef", ikon: "✏️" },
  matte:    { id: "matte",    navn: "Matte",    farge: "#6b5cff", lys: "#e4e0ff", ikon: "🔢" },
  engelsk:  { id: "engelsk",  navn: "Engelsk",  farge: "#e0408a", lys: "#ffdcec", ikon: "💬" },
  samfunn:  { id: "samfunn",  navn: "Samfunnsfag", farge: "#e0a100", lys: "#fbefcc", ikon: "🌍" },
  natur:    { id: "natur",    navn: "Naturfag", farge: "#3fae49", lys: "#dcf3dd", ikon: "🌱" },
  krle:     { id: "krle",     navn: "KRLE",     farge: "#a5673f", lys: "#f3e4d9", ikon: "🕊️" },
  fysikk:   { id: "fysikk",   navn: "Fysikk",   farge: "#2f86d6", lys: "#d9eafb", ikon: "⚡" },
  kjemi:    { id: "kjemi",    navn: "Kjemi",    farge: "#a24bc9", lys: "#f0dff8", ikon: "⚗️" },
  biologi:  { id: "biologi",  navn: "Biologi",  farge: "#7c9a1e", lys: "#ebf2d2", ikon: "🧬" },
  mathelse: { id: "mathelse", navn: "Mat og helse", farge: "#d8344a", lys: "#fbdde1", ikon: "🥕" },
  musikk:   { id: "musikk",   navn: "Musikk",   farge: "#53639a", lys: "#e2e6f5", ikon: "🎵" },
  spansk:   { id: "spansk",   navn: "Spansk",   farge: "#0f7f9e", lys: "#d3edf4", ikon: "🗣️" },
  kunst:    { id: "kunst",    navn: "Kunst og håndverk", farge: "#b04fa6", lys: "#f5dff1", ikon: "🎨" }
};
// Noen fag heter noe annet på videregående. I en setning skrives navnet med liten forbokstav, men ikke forkortelsen KRLE
const fagNavn = (fag, t) => fag === "krle" && t > 10 ? "Religion og etikk" : fag === "samfunn" && t > 11 ? "Historie" : FAG[fag].navn;
const fagLite = (fag, t) => { const n = fagNavn(fag, t); return n === "KRLE" ? n : n.toLowerCase(); };
const SPRAAKFAG = { engelsk: "en", spansk: "es" }, VALGFAG = ["spansk"];   // språket faget lærer bort, og fagene man velger selv: de kommer ikke med i dagens økt før man har begynt på dem
const FAGLISTE = ["lesing", "skriving", "matte", "engelsk", "samfunn", "natur", "krle", "fysikk", "kjemi", "biologi", "mathelse", "musikk", "spansk", "kunst"];   // nye fag legges til SIST: rekkefølgen brukes i lagret fremgang

// Ett trinn på skolen er én planet. Fargene brukes til å tegne planeten, [hav, land, sky/ring].
const TRINN = [
  { navn: "Førskole",  planet: "Månen Mimre",  f: ["#f3e9c9", "#d9c89a", "#fff7de"], form: "krater" },
  { navn: "1. trinn",  planet: "Bokstavia",    f: ["#ffb347", "#ff7f50", "#fff0c9"], form: "flekk" },
  { navn: "2. trinn",  planet: "Grønnlyng",    f: ["#7ed957", "#2f9e44", "#e3ffd6"], form: "flekk" },
  { navn: "3. trinn",  planet: "Vannverden",   f: ["#5ab0ff", "#1c6fd1", "#dff0ff"], form: "bolge" },
  { navn: "4. trinn",  planet: "Rosenkule",    f: ["#ff9ec7", "#d6488c", "#ffe6f1"], form: "stripe" },
  { navn: "5. trinn",  planet: "Ringeria",     f: ["#ffd23f", "#e08a00", "#ff7a59"], form: "ring" },
  { navn: "6. trinn",  planet: "Isfjell",      f: ["#c9f2ff", "#6cc6e8", "#ffffff"], form: "krater" },
  { navn: "7. trinn",  planet: "Glødstein",    f: ["#ff6b4a", "#a61e2b", "#ffd23f"], form: "sprekk" },
  { navn: "8. trinn",  planet: "Lillavind",    f: ["#b18cff", "#6b3fd4", "#efe5ff"], form: "stripe" },
  { navn: "9. trinn",  planet: "Smaragd",      f: ["#2ed3a5", "#087f6b", "#c9ffef"], form: "ring" },
  { navn: "10. trinn", planet: "Kobberkrona",  f: ["#e39a5c", "#8a4b1f", "#ffe3c2"], form: "krater" },
  { navn: "VG1",       planet: "Tvillingsol",  f: ["#ffe066", "#ff922b", "#fff9db"], form: "sprekk" },
  { navn: "VG2",       planet: "Midnattsblå",  f: ["#4c5fd7", "#1b2470", "#9fb0ff"], form: "ring" },
  { navn: "VG3",       planet: "Verdens ende", f: ["#22223b", "#ff4fa3", "#7df9ff"], form: "bolge" }
];

const FERDIGHETER = [], FERD = {};
/* { id, fag, trinn (0–13), kap, navn, ikon, om, forklar: [steg] eller () => [steg], oppgave(n, r), rask } */
function ferdighet(f) {
  // Er noen av svarene negative, skal ±-knappen være med i alle oppgavene, ellers røper den fortegnet
  if (f.fag === "matte" && f.trinn < 7) f.minus = /negativ|kode$/.test(f.id);
  const kjent = FERD[f.id]; if (kjent && kjent.oppgave) throw new Error("Samme id to ganger: " + f.id);
  // På siden finnes ferdigheten alt i plan/indeks.js (navn, trinn, kapittel). Da fylles bare innholdet på.
  if (kjent) { const { fag, trinn, kap, ...rest } = f; Object.assign(kjent, rest); return; }
  omraadeHurtig = {}; f.nr = FERDIGHETER.length;
  FERDIGHETER.push(f); FERD[f.id] = f;
}
// Ferdighetene i et fag på et trinn. På videregående kan man velge kurs (1P, 1T, R1 …), se kursFor() i app.js.
let kursFor = () => "", omraadeHurtig = {};
const omraade = (fag, trinn) => { const k = kursFor(fag, trinn), n = fag + trinn + k; return omraadeHurtig[n] || (omraadeHurtig[n] = FERDIGHETER.filter(f => f.fag === fag && f.trinn === trinn && (!k || !f.kurs || f.kurs.split(" ").includes(k)))); };
function kapitler(fag, trinn) {
  const ut = [];
  omraade(fag, trinn).forEach(f => { let k = ut.find(x => x.navn === f.kap); if (!k) ut.push(k = { navn: f.kap, l: [] }); k.l.push(f); });
  return ut;
}

/* ---------- Tilfeldighet ---------- */
// Samme frø gir samme oppgave, så en feil kan gjenskapes: r = tilfeldig(123)
function tilfeldig(fro) {
  let a = (fro === undefined ? Math.floor(Math.random() * 4294967296) : fro) >>> 0;
  const neste = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const r = {
    tall: neste,
    hel: (lav, hoy) => lav + Math.floor(neste() * (hoy - lav + 1)),                    // helt tall, begge ender med
    ikke0: (lav, hoy) => { let x; do x = r.hel(lav, hoy); while (x === 0); return x; },
    des: (lav, hoy, d = 1) => Math.round((lav + neste() * (hoy - lav)) * 10 ** d) / 10 ** d,
    av: l => l[Math.floor(neste() * l.length)],
    sjanse: p => neste() < p,
    bland: l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(neste() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; },
    trekk: (l, n) => r.bland(l).slice(0, n),                                            // n forskjellige fra listen
    // Riktig svar pluss n-1 troverdige feil. «feil» er typiske feilsvar (brukes først), resten lages i nærheten.
    valgTall: (svar, n = 4, feil = [], { min = -Infinity, steg = 1, vis = x => tall(x) } = {}) => {
      const ut = [svar], rund = x => Math.round(x * 1e6) / 1e6;
      for (const x of feil) if (ut.length < n && isFinite(x) && x >= min && !ut.includes(rund(x)) && !ut.some(y => vis(y) === vis(x))) ut.push(rund(x));
      for (let k = 1, v = 0; ut.length < n && v < 400; v++) { const x = rund(svar + (neste() < .5 ? -1 : 1) * steg * r.hel(1, 2 + k)); if (x >= min && !ut.some(y => vis(y) === vis(x))) ut.push(x); if (v % 8 === 7) k++; }
      return r.bland(ut).map(vis);
    }
  };
  return r;
}

/* ---------- Tall på norsk ---------- */
// 12345.5 -> «12 345,5». Avrundes til høyst seks desimaler (eller d).
function tall(x, d) {
  if (typeof x !== "number") return String(x);
  let s = d === undefined ? String(Math.round(x * 1e6) / 1e6) : x.toFixed(d);
  if (/e/.test(s)) s = x.toFixed(6).replace(/0+$/, "");
  let [h, des] = s.replace("-", "").split(".");
  if (h.length > 4) h = h.replace(/\B(?=(\d{3})+$)/g, "\u00a0");
  return (x < 0 && /[1-9]/.test(s) ? "−" : "") + h + (des ? "," + des : "");
}
// «1 234,5», «−3», «1/2», «2 1/3» -> tall (NaN hvis det ikke går)
function lesTall(s) {
  s = String(s).trim().replace(/[−–]/g, "-").replace(/\u00a0/g, " ").replace(",", ".");
  let m;
  if ((m = /^(-?)(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/.exec(s))) { const v = (+(m[2] || 0)) + m[3] / m[4]; return m[1] ? -v : v; }
  s = s.replace(/\s+(?=\d{3}(\D|$))/g, "");
  return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? +s : NaN;
}
const sfd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const mfm = (a, b) => Math.abs(a * b) / sfd(a, b);
const forkort = (t, n) => { const g = sfd(t, n) || 1; if (n < 0) { t = -t; n = -n; } return [t / g, n / g]; };
const TALLORD = ["null", "en", "to", "tre", "fire", "fem", "seks", "sju", "åtte", "ni", "ti", "elleve", "tolv", "tretten", "fjorten", "femten", "seksten", "sytten", "atten", "nitten"];
function tallord(n) {
  const T = ["", "", "tjue", "tretti", "førti", "femti", "seksti", "sytti", "åtti", "nitti"];
  if (n < 0) return "minus " + tallord(-n);
  if (n < 20) return TALLORD[n];
  if (n < 100) return T[Math.floor(n / 10)] + (n % 10 ? TALLORD[n % 10] : "");
  if (n < 1000) return (n < 200 ? "ett" : TALLORD[Math.floor(n / 100)]) + " hundre" + (n % 100 ? " og " + tallord(n % 100) : "");
  if (n < 1e6) { const t = Math.floor(n / 1000), k = n % 1000; return (t === 1 ? "ett" : tallord(t)) + " tusen" + (k ? (k < 100 ? " og " : " ") + tallord(k) : ""); }
  return tall(n);
}

/* ---------- Tekst: T("**fet** {rod:ord} $\\frac{1}{2}$") -> HTML. \\* og \\$ gir vanlige tegn: T("=B2\\*1,02") ---------- */
const escT = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const FARGER = { rod: "var(--rod)", bla: "var(--bla)", gronn: "var(--gronn)", oransje: "var(--oransje)", lilla: "var(--lilla)", rosa: "var(--rosa)", turkis: "var(--turkis)", graa: "var(--svak)" };
// Tall og enhet, og korte regnestykker, skal ikke brytes over to linjer: «6 m», «10 − 8».
const holdSammen = s => s.replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0").replace(/(^|[\s«(*])-(?=[a-zæøå])/g, "$1-\u2060").replace(/(^|[\s«(*])([a-zæøåA-ZÆØÅ])-(?=[a-zæøå]{1,8}(?![a-zæøå]))/g, "$1$2-\u2060").replace(/(?:\d[\d,]*|__+)(?: [+−·:×] (?:\d[\d,]*|__+))+(?: = (?:−?\d[\d,]*|__+))?/g, m => m.length < 17 ? m.replace(/ /g, "\u00a0") : m.replace(/ ([+−·:×]) /g, " $1\u00a0")).replace(/= (?=[−\d])/g, "=\u00a0").replace(/(\d\)?) (?=(?:[smgtNJVAKCWLTΩ%]|°C|kr|mm|cm|dm|km|nm|µm|kg|mg|mL|dL|kN|kJ|MJ|kW|kWh|MW|TWh|Hz|Pa|kPa|mA|mV|kV|kΩ|eV|MeV|Bq|mol|min|m\/s|km\/t)(?![\wæøåÆØÅ]))/g, "$1\u00a0")
  .replace(/(\d) (?=(?:mm|cm|dm|m|km|mil|mg|g|hg|kg|tonn|ml|cl|dl|l|liter|kr|kroner|min|timer|%|°C?|km\/t|m\/s|W|kW|kWh|MB|GB|Mbit)(?:[²³]|(?![a-zæøåA-ZÆØÅ])))/g, "$1\u00a0");
// Regnearkformler («=B2*$C$1») skal vises som de er: * og $ er ikke tegn for kursiv og formel der.
const arkformel = s => s.replace(/=(?=\S*[A-Z]\$?\d)[A-ZÆØÅ0-9$(](?:[A-ZÆØÅ0-9$().:;,+\-/]|\\[*$]|\*(?=[A-ZÆØÅ0-9$(]))*/g, m => m.replace(/\\?([*$])/g, "\\$1"));
// «f.Kr.» sist i en setning får ikke to punktum, og et sitat i hermetegn får ikke to sett
const rettTegn = s => s.replace(/(\b[fe]\.\s?Kr|bl\.a|osv|m\.m)\.\.(?!\.)/g, "$1.").replace(/««([^«»]*)»»/g, "«$1»");
function T(s) {
  if (s === undefined || s === null) return "";
  const formler = [], t = arkformel(rettTegn(String(s))).replace(/\\\*/g, "\uE002").replace(/\\\$/g, "\uE003").replace(/\$([^$]+)\$/g, (_, f) => { formler.push(delFormel(f).map((x, i) => MT(i ? "{}" + x : x))); return "\uE000" + (formler.length - 1) + "\uE001"; });
  return holdSammen(escT(t)).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>")
    .replace(/\{(rod|bla|gronn|oransje|lilla|rosa|turkis|graa):([^{}]*)\}/g, (m, f, t) => `<span style="color:${FARGER[f]};font-weight:700">${t}</span>`)
    .replace(/\{(en|es):([^{}]*)\}/g, (m, l, t, i, h) => `<span lang="${l}" class="en${i + m.length - h.length || i ? /[«>“"]$/.test(h.slice(0, i)) ? "" : " ord" : ""}">${t}</span>`).replace(/\n/g, "<br>")
    .replace(/([(«]?)\uE000(\d+)\uE001((?:[.,:;!?)»]|-[a-zæøå]+|\u00a0[^\s<\uE000-\uE003]{1,12})*)/g, (_, foran, i, tegn) => { const l = formler[i], n = l.length - 1; return l.map((x, k) => { const a = k ? "" : foran, b = k === n ? tegn : ""; return a || b ? `<span class="fm">${a}${x}${b}</span>` : x; }).join("<wbr>"); }).replace(/\uE002/g, "*").replace(/\uE003/g, "$");
}
// Lange formler deles foran =, ⇒ og +/− på ytterste nivå, så linjen kan brytes på en smal skjerm.
function delFormel(s) { s = String(s).replace(/(\d)\{,\}(?=\d)/g, "$1,");
  if (s.length < 22 || /\\(left|right|q?quad)/.test(s)) return [s];
  const ut = []; let d = 0, naa = "", lik = 0, strek = false; // strek: inne i |…|
  const brytt = () => { ut.push(naa); naa = ""; };
  const biter = s.match(/\\[A-Za-z]+|\\.|[^\\]/g) || [];
  // Venstresiden av en likning deles ikke når den er kort nok til å stå på én linje
  let forste = -1, v = 0; { let n = 0; for (let i = 0; i < biter.length && forste < 0; i++) { if (/^[({[]$/.test(biter[i])) n++; else if (/^[)}\]]$/.test(biter[i])) n--; else if (biter[i] === "=" && n === 0) forste = i; } v = biter.slice(0, Math.max(0, forste)).join("").replace(/\\[A-Za-z]+/g, "x").replace(/[{}^_\s]/g, "").length; if (v > 15) forste = -1; }
  for (const [i, x] of biter.entries()) {
    if (d === 0 && !strek && naa.trim()) {
      if (/^\\(Rightarrow|Leftrightarrow|lor)$/.test(x)) { brytt(); lik = 0; }
      else if (x === "\\approx" || (x === "=" && (lik > 0 || (i === forste && v > 7)))) brytt();
      else if ((x === "+" || x === "-") && i > forste && naa.length > 13 && !/[=+\-^_(,]\s*$|\\(cdot|to|pm|Rightarrow|Leftrightarrow|lor|approx|leq|geq|neq)\s*$/.test(naa)) brytt();
    }
    if (x === "=" && d === 0) lik++;
    if (/^[({[]$/.test(x)) d++; else if (/^[)}\]]$/.test(x)) d--;
    if (d < 0) return [s];
    if (x === "|" && d === 0) strek = !strek && biter.indexOf("|", i + 1) > 0;
    naa += x;
    if (x === "," && d === 1 && s.length > 45 && naa.length > 12 && !(/\d/.test(biter[i - 1]) && /\d/.test(biter[i + 1]))) brytt(); // «3,14» deles aldri
  }
  ut.push(naa);
  return d === 0 ? ut : [s];
}
// Teksten slik den skal leses høyt
// 3/8 leses «3 åttedeler», 1/2 «en halv»
const DELNAVN = { 2: "halv", 3: "tredel", 4: "firedel", 5: "femdel", 6: "seksdel", 7: "sjudel", 8: "åttedel", 9: "nidel", 10: "tidel", 11: "ellevedel", 12: "tolvdel", 15: "femtendel", 16: "sekstendel", 20: "tjuedel", 25: "tjuefemdel", 50: "femtidel", 100: "hundredel", 1000: "tusendel" };
const brokTale = (t, n) => { const d = DELNAVN[n]; return !d || !/^\d{1,3}$/.test(t) ? "" : +t === 1 ? "en " + d : t + " " + (d === "halv" ? "halve" : d + "er"); };
function tale(s) {
  const retning = /[↑↓←]/.test(s) && !/\$/.test(s);
  return arkformel(String(s == null ? "" : s)).replace(/\\\*/g, " ganger ").replace(/\\\$/g, " ").replace(/\$([^$]+)\$/g, (m, t) => " " + taleFormel(t) + " ").replace(/\{[a-z]+:([^{}]*)\}/g, "$1").replace(/\*+/g, "")
    .replace(/([\d_)]) < (?=[\d_(])/g, "$1 er mindre enn ").replace(/([\d_)]) > (?=[\d_(])/g, "$1 er større enn ").replace(/<[^>]*>/g, " ").replace(/_{2,}/g, " tom plass ").replace(/−/g, " minus ")
    .replace(/(^|[^\d/,.])(\d{1,3})\/(\d{1,4})(?![\d/])/g, (m, f, t, n) => f + (brokTale(t, n) || t + " delt på " + n)).replace(/[↑↓←→]/g, p => retning ? { "↑": " opp, ", "↓": " ned, ", "←": " til venstre, ", "→": " til høyre, " }[p] : " … ").replace(/(\d|tom plass|\))\s*·\s*(?=\d|tom plass|\()/g, "$1 ganger ").replace(/(\d|tom plass|\))\s*\+\s*(?=\d|tom plass|\()/g, "$1 pluss ")
    .replace(/(\d|tom plass|\))\s+:\s+(?=\d|tom plass|\()/g, "$1 delt på ").replace(/=/g, " er lik ").replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, "").replace(/\s+/g, " ").trim();
}

// Deler teksten i norske, engelske og spanske biter, så hver bit kan leses med riktig stemme: «{es:gato} betyr katt» -> [{t: "gato", en: "es"}, {t: "betyr katt", en: false}].
// en: false, "en" (eller true) eller "es" når hele teksten er på det språket
const taleDeler = (s, en = false) => String(s == null ? "" : s).split(/(\{e[ns]:[^{}]*\})/).map(b => /^\{e[ns]:/.test(b) ? { t: b.slice(4, -1).replace(/\*+|_{2,}/g, " ").trim(), en: b.slice(1, 3) } : { t: en ? b.replace(/\{[a-z]+:([^{}]*)\}/g, "$1").replace(/\*+/g, "").replace(/_{2,}/g, en === "es" ? " … " : " blank ").trim() : tale(b), en: en === true ? "en" : en }).filter(x => /[A-Za-zÆØÅæøåÀ-ÿ0-9]/.test(x.t));

/* ---------- Formler: MT("\\frac{x^2}{3}") -> MathML ----------
   En liten del av TeX: \frac \sqrt[n]{} ^ _ \cdot \times \pm \leq \geq \neq \approx \infty greske bokstaver \int \sum \lim \to
   \vec \overline \left( \right) \binom{n}{k} \text{…} \farge{rod}{…} \vek{a\\b} \cases{a & b\\c & d} \Rightarrow \Leftrightarrow
   \in \notin \cup \cap \subset \emptyset \mathbb{R} \sin \cos \tan \ln \log \lg \quad \, \% ° og ' for derivert. */
const TEGN = { hbar: "ℏ", langle: "⟨", rangle: "⟩", cdot: "·", times: "×", div: ":", pm: "±", mp: "∓", leq: "≤", le: "≤", geq: "≥", ge: "≥", neq: "≠", ne: "≠", approx: "≈", infty: "∞", to: "→", rightarrow: "→", Rightarrow: "⇒", Leftrightarrow: "⇔",
  leftarrow: "←", Leftarrow: "⇐", langle: "⟨", rangle: "⟩", in: "∈", notin: "∉", cup: "∪", cap: "∩", subset: "⊂", emptyset: "∅", angle: "∠", perp: "⊥", parallel: "∥", ldots: "…", dots: "…", sim: "∼", prime: "′", lt: "<", gt: ">", land: "∧", lor: "∨", circ: "∘", mid: "|" };
const GRESK = { alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", theta: "θ", lambda: "λ", mu: "μ", pi: "π", rho: "ρ", sigma: "σ", tau: "τ", phi: "φ", varphi: "φ", omega: "ω", Delta: "Δ", Sigma: "Σ", Omega: "Ω", Phi: "Φ", eta: "η", varepsilon: "ε", vartheta: "ϑ", nu: "ν", kappa: "κ", chi: "χ", psi: "ψ", zeta: "ζ", xi: "ξ", Gamma: "Γ", Lambda: "Λ", Theta: "Θ", Psi: "Ψ" };
const FUNK = ["sin", "cos", "tan", "ln", "log", "lg", "lim", "max", "min", "exp", "sfd", "mfm", "arcsin", "arccos", "arctan"];
function texTokens(s) { s = s.replace(/(\d)\{,\}(?=\d)/g, "$1,");   // LaTeX-vanen 0{,}5 er bare et komma
  const ut = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === "\\") {
      const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)); i += m[0].length;
      ut.push(m[1] === "\\" ? { t: "linje" } : { t: "k", v: m[1] });
      if ((m[1] === "text" || m[1] === "mathbb" || m[1] === "farge") && s[i] === "{") { let j = i + 1, d = 1; while (j < s.length && d) { if (s[j] === "{") d++; if (s[j] === "}") d--; j++; } ut[ut.length - 1].arg = s.slice(i + 1, j - 1); i = j; }
    } else if (/\s/.test(c)) i++;
    else if (/[0-9]/.test(c)) { const m = /^\d+(?:[ \u00a0\u202f]\d{3})*(?:[,.]\d+)?/.exec(s.slice(i)); ut.push({ t: "n", v: m[0] }); i += m[0].length; }
    else if ("{}^_&[]".includes(c)) { ut.push({ t: c }); i++; }
    else { const cp = String.fromCodePoint(s.codePointAt(i)); ut.push({ t: /[a-zA-ZæøåÆØÅ]/.test(cp) ? "i" : "o", v: cp }); i += cp.length; }
  }
  return ut;
}
function texTre(s) {
  const tk = texTokens(s); let p = 0;
  function gruppe(slutt) {   // til }, ], & eller slutt
    const l = [];
    while (p < tk.length && !slutt.includes(tk[p].t)) l.push(ledd());
    return { t: "rad", l };
  }
  function arg() { if (tk[p] && tk[p].t === "{") { p++; const g = gruppe(["}"]); p++; return g; } return p < tk.length ? atom() : { t: "rad", l: [] }; }
  function tabell() { p++; const r = [[]]; while (p < tk.length && tk[p].t !== "}") { r[r.length - 1].push(gruppe(["}", "&", "linje"])); if (tk[p] && tk[p].t === "&") p++; else if (tk[p] && tk[p].t === "linje") { p++; r.push([]); } } p++; return r; }
  function atom() {
    const x = tk[p++];
    if (x.t === "{") { const g = gruppe(["}"]); p++; return g; }
    if (x.t === "[" || x.t === "]") return { t: "o", v: x.t };
    if (x.t !== "k") return x;
    switch (x.v) {
      case "frac": case "dfrac": case "tfrac": { const a = arg(); return { t: "frac", a, b: arg() }; }
      case "binom": { const a = arg(); return { t: "binom", a, b: arg() }; }
      case "sqrt": { let n = null; if (tk[p] && tk[p].t === "[") { p++; n = gruppe(["]"]); p++; } return { t: "sqrt", n, a: arg() }; }
      case "vec": return { t: "over", v: "→", a: arg() };
      case "overline": case "bar": return { t: "over", v: "¯", a: arg() };
      case "text": return { t: "tekst", v: x.arg };
      case "mathbb": return { t: "i", v: { R: "ℝ", N: "ℕ", Z: "ℤ", Q: "ℚ", L: "𝕃" }[x.arg] || x.arg };
      case "farge": return { t: "farge", f: x.arg, a: arg() };
      case "vek": return { t: "vek", r: tabell() };
      case "cases": return { t: "cases", r: tabell() };
      // Alt mellom \\left og \\right er én gruppe, så en potens etter parentesen gjelder hele, og parentesene blir like høye
      case "left": { const gj = () => { const y = tk[p++] || { v: "" }; return { t: "gj", v: y.v === "." ? "" : y.v || y.t }; }, l = [gj()]; while (p < tk.length && !(tk[p].t === "k" && tk[p].v === "right")) l.push(ledd()); if (p < tk.length) { p++; l.push(gj()); } return { t: "rad", l }; }
      case "right": { const y = tk[p++] || { v: "" }; return { t: "gj", v: y.v === "." ? "" : y.v || y.t }; }
      case "quad": return { t: "rom", v: "1em" }; case "qquad": return { t: "rom", v: "2em" };
      case ",": case ";": case " ": return { t: "rom", v: ".2em" };
      case "%": return { t: "o", v: "%" }; case "{": case "}": return { t: "o", v: x.v };
      case "int": return { t: "stor", v: "∫" }; case "sum": return { t: "stor", v: "∑" }; case "prod": return { t: "stor", v: "∏" };
    }
    if (FUNK.includes(x.v)) return { t: x.v === "lim" ? "lim" : "fn", v: x.v };
    if (GRESK[x.v]) return { t: "i", v: GRESK[x.v] };
    if (TEGN[x.v]) return { t: "o", v: TEGN[x.v] };
    throw new Error("Ukjent i formel: \\" + x.v + " i " + s);
  }
  function ledd() {
    const a = atom(); let opp = null, ned = null;
    while (tk[p] && (tk[p].t === "^" || tk[p].t === "_")) { const h = tk[p++].t; if (h === "^") opp = arg(); else ned = arg(); }
    return opp || ned ? { t: "skript", a, opp, ned } : a;
  }
  const g = gruppe([]);
  if (p < tk.length) throw new Error("Formelen går ikke opp: " + s);
  return g;
}
function MT(s, blokk) {
  const LUFT = '<mspace width=".17em"/>', erFn = q => q && (q.t === "fn" || q.t === "skript" && q.a.t === "fn");
  // Et fortegn (først, eller rett etter et annet tegn) skal stå tett inntil tallet, «:» får luft som et regnetegn, og «ln x» og «2 sin x» får litt luft.
  // Parenteser rundt en brøk eller en vektor blir like høye som det som står inni
  const hoy = q => !!q && (["frac", "binom", "vek", "cases"].includes(q.t) || q.t === "rad" && q.l.some(hoy) || ["skript", "sqrt", "farge", "over"].includes(q.t) && hoy(q.a)), par1 = { "(": ")", "[": "]", ")": "(", "]": "[" };
  const slutt = q => q && (q.t === "o" ? q.v : q.t === "skript" && q.a.t === "o" ? q.a.v : "");
  const parene = l => { const st = [], ut = {}; l.forEach((q, i) => { if (q.t === "o" && (q.v === "(" || q.v === "[")) st.push(i); else if (/^[)\]]$/.test(slutt(q) || "")) { const j = st.pop(); if (j !== undefined && par1[l[j].v] === slutt(q) && l.slice(j + 1, i).some(hoy)) { ut[j] = i; ut[i] = j; } } }); return ut; };
  const skript = (q, a) => q.opp && q.ned ? `<msubsup>${a}${m(q.ned)}${m(q.opp)}</msubsup>` : q.opp ? `<msup>${a}${m(q.opp)}</msup>` : `<msub>${a}${m(q.ned)}</msub>`;
  const rad = l => { const P = parene(l), ut = l.map((q, i) => bit(l, q, i));
    // Innerst først: slå parenteser og innhold sammen til én gruppe, så potensen etter parentesen gjelder hele gruppen
    Object.keys(P).map(Number).filter(i => P[i] > i).sort((x, y) => (P[x] - x) - (P[y] - y)).forEach(i => { const j = P[i], g = `<mrow><mo stretchy="true">${l[i].v}</mo>${ut.slice(i + 1, j).join("")}<mo stretchy="true">${slutt(l[j])}</mo></mrow>`; ut[i] = l[j].t === "skript" ? skript(l[j], g) : g; for (let k = i + 1; k <= j; k++) ut[k] = ""; });
    return ut.join(""); };
  const bit = (l, q, i) => {
    const f = l[i - 1], nest = l[i + 1];
    if (q.t === "o" && /^[-−+±]$/.test(q.v)) { const apen = f && f.v === "|" && l.slice(0, i).filter(z => z.t === "o" && z.v === "|").length % 2; if (!f || apen || f.t === "o" && !/^[)\]|!%°'′]$/.test(f.v)) return `<mo form="prefix" lspace="0" rspace="0">${q.v === "-" ? "−" : q.v}</mo>`; }
    if (q.t === "o" && q.v === "|" && f && nest && l.filter(z => z.t === "o" && z.v === "|").length === 1) return `<mo stretchy="false" lspace=".22em" rspace=".22em">|</mo>`;   // P(A|B), ikke tallverdi
    if (q.t === "o" && q.v === ":") return `<mo lspace=".22em" rspace=".22em">:</mo>`;
    if (erFn(q)) return (f && (["n", "i", "skript", "frac", "sqrt"].includes(f.t) || f.v === ")") && !erFn(f) ? LUFT : "") + m(q) + (nest && nest.t !== "o" && nest.t !== "rom" && nest.t !== "gj" ? LUFT : "");
    return m(q);
  };
  const m = x => {
    switch (x.t) {
      case "rad": return `<mrow>${rad(x.l)}</mrow>`;
      case "n": return `<mn>${escT(x.v)}</mn>`;
      case "i": return `<mi>${escT(x.v)}</mi>`;
      case "fn": case "lim": return `<mi>${x.v}</mi>`;
      case "o": { const v = { "-": "−", "*": "·", "'": "′" }[x.v] || x.v; return v === "|" ? `<mo stretchy="false" lspace="0" rspace="0">|</mo>` : /[()[\]{}]/.test(v) ? `<mo stretchy="false">${escT(v)}</mo>` : /[,;]/.test(v) ? `<mo separator="true">${v}</mo>` : `<mo>${escT(v)}</mo>`; }
      case "gj": return x.v ? `<mo stretchy="true">${escT(x.v)}</mo>` : "";
      case "frac": return `<mfrac>${m(x.a)}${m(x.b)}</mfrac>`;
      case "binom": return `<mrow><mo stretchy="true">(</mo><mfrac linethickness="0">${m(x.a)}${m(x.b)}</mfrac><mo stretchy="true">)</mo></mrow>`;
      case "sqrt": return x.n ? `<mroot>${m(x.a)}${m(x.n)}</mroot>` : `<msqrt>${m(x.a)}</msqrt>`;
      case "over": if (x.v === "¯") return `<mrow class="strek">${m(x.a)}</mrow>`; return `<mover accent="true">${m(x.a)}<mo stretchy="${x.v === "→" && x.a.l && x.a.l.length > 1 || x.v === "¯" ? "true" : "false"}">${x.v}</mo></mover>`;
      case "tekst": return `<mtext>${escT(x.v).replace(/^ | $/g, "&nbsp;")}</mtext>`;
      case "farge": return `<mrow style="color:${FARGER[x.f] || x.f}">${m(x.a)}</mrow>`;
      case "vek": return `<mrow><mo stretchy="true">[</mo><mtable>${x.r.map(r => `<mtr>${r.map(c => `<mtd>${m(c)}</mtd>`).join("")}</mtr>`).join("")}</mtable><mo stretchy="true">]</mo></mrow>`;
      case "cases": return `<mrow><mo stretchy="true">{</mo><mtable columnalign="left">${x.r.map(r => `<mtr>${r.map(c => `<mtd style="text-align:left">${m(c)}</mtd>`).join("")}</mtr>`).join("")}</mtable></mrow>`;
      case "stor": return `<mo ${x.v === "∫" ? `stretchy="true"` : `largeop="true"`}>${x.v}</mo>`;
      case "rom": return `<mspace width="${x.v}"/>`;
      case "skript": {
        const a = m(x.a), u = ["lim"].includes(x.a.t) || x.a.t === "stor" && x.a.v !== "∫";
        if (x.opp && x.ned) return u ? `<munderover>${a}${m(x.ned)}${m(x.opp)}</munderover>` : `<msubsup>${a}${m(x.ned)}${m(x.opp)}</msubsup>`;
        return x.opp ? `<${u ? "mover" : "msup"}>${a}${m(x.opp)}</${u ? "mover" : "msup"}>` : `<${u ? "munder" : "msub"}>${a}${m(x.ned)}</${u ? "munder" : "msub"}>`;
      }
    }
    return "";
  };
  // Står det bare ord på linja («karbondioksid + vann»), gir ikke nettleseren luft rundt regnetegnene av seg selv
  let h = m(texTre(s)); if (!/<m[in]>/.test(h)) h = h.replace(/<\/mtext>(<mo>[+−=→⇌<>·:][^<]*<\/mo>)(?=<mtext>)/g, '</mtext><mspace width=".26em"/>$1<mspace width=".26em"/>');
  return `<math${blokk ? ` display="block" class="stor"` : ""}>${h}</math>`;
}
function taleFormel(s) {
  const o = { "+": " pluss ", "-": " minus ", "−": " minus ", "·": " ganger ", "×": " ganger ", ":": " delt på ", "=": " er lik ", "<": " er mindre enn ", ">": " er større enn ", "≤": " er mindre enn eller lik ", "≥": " er større enn eller lik ",
    "≠": " er ikke lik ", "≈": " er omtrent ", "→": " går mot ", "⇒": " altså ", "±": " pluss minus ", "′": " derivert ", "'": " derivert ", "∞": " uendelig ", "(": " parentes ", ")": " parentes slutt ", "%": " prosent ", "°": " grader ", "∈": " er med i ", "/": " delt på " };
  const g = { "π": "pi", "α": "alfa", "β": "beta", "θ": "teta", "μ": "my", "σ": "sigma", "Δ": "delta", "λ": "lambda" };
  const w = x => {
    if (!x) return "";
    switch (x.t) {
      case "rad": return x.l.map(w).join(" "); case "n": return x.v; case "i": return g[x.v] || x.v; case "tekst": return x.v;
      case "fn": return { ln: "l n", lg: "l g", sin: "sinus", cos: "kosinus", tan: "tangens" }[x.v] || x.v; case "lim": return "grensen";
      case "o": case "gj": return o[x.v] || " "; case "frac": { const t = w(x.a).trim(), n = w(x.b).trim(); return brokTale(t, n) || t + " delt på " + n; } case "sqrt": return (x.n ? w(x.n) + ". roten av " : "roten av ") + w(x.a);
      case "binom": return w(x.a) + " over " + w(x.b); case "over": return (x.v === "→" ? "vektor " : "") + w(x.a); case "farge": return w(x.a); case "stor": return x.v === "∫" ? "integralet" : "summen";
      case "vek": case "cases": return x.r.map(r => r.map(w).join(" ")).join(", ");
      case "skript": { const e = w(x.opp).trim(); return w(x.a) + (x.ned ? " " + w(x.ned) : "") + (x.opp ? (x.a.t === "stor" ? " til " + e : e === "2" ? " i andre" : e === "3" ? " i tredje" : " opphøyd i " + e) : ""); }
    }
    return "";
  };
  try { return w(texTre(s)).replace(/\s+/g, " ").trim(); } catch (e) { return ""; }
}

/* ---------- Uttrykk eleven skriver: «2x+3», «(x+1)/x», «sqrt(2)», «3e^(2x)», «ln x» ---------- */
function lesUttrykk(s) {
  s = String(s).replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/[·×]/g, "*").replace(/:/g, "/").replace(/(\d),(\d)/g, "$1.$2").replace(/²/g, "^2").replace(/³/g, "^3").replace(/√\(/g, "sqrt(").replace(/√(\d+(?:\.\d+)?|[a-zA-Z])/g, "sqrt($1)").replace(/π/g, "pi");
  let p = 0;
  const feil = m => { throw new Error(m || "Jeg forstår ikke uttrykket."); };
  function sum_() { let a = prod(); while (s[p] === "+" || s[p] === "-") { const o = s[p++]; a = { o, a, b: prod() }; } return a; }
  function prod() {
    let a = neg();
    for (;;) {
      if (s[p] === "*" || s[p] === "/") { const o = s[p++]; a = { o, a, b: neg() }; }
      else if (p < s.length && /[a-zA-Z0-9(.]/.test(s[p])) a = { o: "*", a, b: pot(), stille: true };
      else return a;
    }
  }
  function neg() { if (s[p] === "-") { p++; return { o: "neg", a: neg() }; } if (s[p] === "+") p++; return pot(); }
  function pot() { const a = atom(); if (s[p] === "^") { p++; return { o: "^", a, b: s[p] === "-" ? neg() : pot() }; } return a; }
  function atom() {
    let m = /^\d*\.?\d+/.exec(s.slice(p));
    if (m && m[0]) { p += m[0].length; return { n: +m[0] }; }
    if (s[p] === "(") { p++; const a = sum_(); if (s[p] !== ")") feil("Det mangler en parentes."); p++; return a; }
    m = /^(arcsin|arccos|arctan|sqrt|sin|cos|tan|ln|lg|log|pi)/.exec(s.slice(p));
    if (m) { p += m[0].length; if (m[0] === "pi") return { v: "pi" }; let a, h = null;
      if (s[p] === "^" && m[0] !== "sqrt") { const e = /^\^(\d+|\((\d+)\))/.exec(s.slice(p)); if (!e) feil(`Skriv (${m[0]}(…))^n.`); h = +(e[2] || e[1]); p += e[0].length; } // sin²(x) betyr (sin(x))²
      if (s[p] === "(") { p++; a = sum_(); if (s[p] !== ")") feil("Det mangler en parentes."); p++; } else { a = pot(); if (a.n !== undefined && m[0] !== "sqrt") for (const r of [/^pi/, /^(?!pi|arc|sqrt|sin|cos|tan|ln|lg|log)[a-zA-Z]/]) if (r.test(s.slice(p))) a = { o: "*", a, b: pot(), stille: true }; } // sin2x betyr sin(2x)
      const u = { f: m[0], a }; return h === null ? u : { o: "^", a: u, b: { n: h } }; }
    if (/[a-zA-Z]/.test(s[p] || "")) return { v: s[p++] };
    feil(p >= s.length ? "Uttrykket er ikke ferdig." : undefined);
  }
  if (!s) feil("Skriv et svar.");
  const t = sum_();
  if (p < s.length) feil(s[p] === ")" ? "Det er en parentes for mye." : undefined);
  return t;
}
function regn(t, v = {}) {
  if ("n" in t) return t.n;
  if ("v" in t) return t.v === "pi" ? Math.PI : t.v in v ? v[t.v] : t.v === "e" ? Math.E : NaN;
  if (t.f) { const x = regn(t.a, v); return { sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, lg: Math.log10, log: Math.log10, arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan }[t.f](x); }
  const a = regn(t.a, v); if (t.o === "neg") return -a; const b = regn(t.b, v);
  switch (t.o) { case "+": return a + b; case "-": return a - b; case "*": return a * b; case "/": return a / b; case "^": { if (a < 0 && t.b.o === "/" && "n" in t.b.b && t.b.b.n % 2) return Math.sign(Math.pow(-1, regn(t.b.a, v))) * Math.pow(-a, b); return Math.pow(a, b); } }
}
const variabler = t => "v" in t ? (t.v === "pi" || t.v === "e" ? [] : [t.v]) : "n" in t ? [] : [...new Set([...(t.a ? variabler(t.a) : []), ...(t.b ? variabler(t.b) : [])])];
// Er to uttrykk like? Prøver med mange tall. (Kaster feil hvis det eleven skrev ikke kan leses.)
function likeUttrykk(a, b, tol = 0) {   // tol: hvor mye tallene foran x kan avvike når eleven runder av
  const x = typeof a === "string" ? lesUttrykk(a) : a, y = typeof b === "string" ? lesUttrykk(b) : b, vs = [...new Set([...variabler(x), ...variabler(y)])];
  let ok = 0, r = tilfeldig(4711);
  for (let i = 0; i < 60 && ok < 14; i++) {
    const v = {}; vs.forEach(n => { v[n] = i % 2 ? r.tall() * 4 + .13 : (r.tall() - .5) * 9; });
    const p = regn(x, v), q = regn(y, v);
    if (!isFinite(p) && !isFinite(q)) continue;
    if (!isFinite(p) || !isFinite(q)) { if (i % 2) return false; continue; }   // ulik definisjonsmengde for negative tall godtas (ln x, √x)
    if (Math.abs(p - q) > 1e-7 * Math.max(1, Math.abs(p), Math.abs(q)) + tol * Math.max(1, ...Object.values(v).map(Math.abs))) return false;
    ok++;
  }
  return ok >= (vs.length ? 4 : 1);
}
// Uttrykket som formel, til forhåndsvisning mens man skriver
function uttrykkTex(t, inni) {
  if ("n" in t) return String(t.n).replace(".", ",");
  if ("v" in t) return t.v === "pi" ? "\\pi" : t.v;
  if (t.f) return t.f === "sqrt" ? `\\sqrt{${uttrykkTex(t.a)}}` : `\\${t.f}(${uttrykkTex(t.a)})`;
  const P = x => `(${uttrykkTex(x)})`, s = x => x.o === "+" || x.o === "-" || x.o === "neg";
  if (t.o === "neg") return "-" + (s(t.a) ? P(t.a) : uttrykkTex(t.a));
  if (t.o === "/") return `\\frac{${uttrykkTex(t.a)}}{${uttrykkTex(t.b)}}`;
  if (t.o === "^") return (t.a.o || t.a.f ? P(t.a) : uttrykkTex(t.a)) + `^{${uttrykkTex(t.b)}}`;
  if (t.o === "*") { const v = s(t.a) && t.a.o !== "neg" ? P(t.a) : uttrykkTex(t.a), h = s(t.b) ? P(t.b) : uttrykkTex(t.b); return v + (t.stille && !/^\d/.test(h) ? "" : "\\cdot ") + h; }
  return uttrykkTex(t.a) + t.o + (t.o === "-" && (t.b.o === "+" || t.b.o === "-") || t.b.o === "neg" ? P(t.b) : uttrykkTex(t.b));
}

/* ---------- Kjemiske formler ----------
   kjem("2 H2 + O2 -> 2 H2O") gir «2 H₂ + O₂ → 2 H₂O». Ladning: kjem("SO4^2-") = SO₄²⁻, kjem("Na^+") = Na⁺. Likevekt: <=>. Tilstand skrives rett inn: H2O(l). */
const SENK = "₀₁₂₃₄₅₆₇₈₉", HEV = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹", "+": "⁺", "-": "⁻", "−": "⁻" };
const kjem = s => String(s).replace(/<=>/g, "⇌").replace(/->/g, "→").replace(/\^\{?(\d*[+\-−])\}?/g, (m, x) => [...x].map(c => HEV[c]).join("")).replace(/([A-Za-z)\]])(\d+)/g, (m, a, n) => a + [...n].map(c => SENK[c]).join(""));
// Atomene i en formel: atomer("Ca(OH)2") = { Ca: 1, O: 2, H: 2 }. Ladningen står i feltet «+»
function atomer(formel) {
  const s = String(formel).replace(/\((s|l|g|aq)\)$/, ""), l = /\^\{?(\d*)([+\-−])\}?$/.exec(s), t = l ? s.slice(0, l.index) : s; let i = 0;
  const les = () => { const ut = {}; while (i < t.length && t[i] !== ")" && t[i] !== "]") { let del; if (t[i] === "(" || t[i] === "[") { i++; del = les(); i++; } else { const m = /^[A-Z][a-z]?/.exec(t.slice(i)); if (!m) throw new Error("ikke en formel: " + formel); i += m[0].length; del = { [m[0]]: 1 }; } const n = /^\d+/.exec(t.slice(i)), k = n ? +n[0] : 1; if (n) i += n[0].length; for (const a in del) ut[a] = (ut[a] || 0) + del[a] * k; } return ut; };
  const ut = les(); if (l) ut["+"] = (+l[1] || 1) * (l[2] === "+" ? 1 : -1); return ut;
}
if (typeof window === "undefined") Object.assign(globalThis, { kjem, atomer, FAG, FAGLISTE, SPRAAKFAG, VALGFAG, fagNavn, fagLite, TRINN, FERDIGHETER, FERD, ferdighet, omraade, kapitler, tilfeldig, tall, lesTall, sfd, mfm, forkort, TALLORD, tallord, escT, FARGER, T, tale, taleDeler, MT, texTre, taleFormel, lesUttrykk, regn, variabler, likeUttrykk, uttrykkTex });
