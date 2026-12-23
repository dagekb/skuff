// Prøver regnestykkene i js/oppgaver.js: at svaret stemmer med en egen utregning, at tipset ikke røper svaret, og at rommene godtar dem.
//   node spill/matte/test.js [antall per nivå]
const fs = require("fs"), path = require("path"), M = require("./js/oppgaver.js"), N = +process.argv[2] || 3000, feil = [], brukt = {};
const php = fs.readFileSync(path.join(__dirname, "../../webhotell/onskeliste/spillrom.php"), "utf8"), del = php.slice(php.indexOf("'matte' =>")), regel = n => { const m = new RegExp("'" + n + "' => '/(.*?)/Du'").exec(del); return new RegExp(m[1].replace(/\\\\/g, "\\"), "u"); };
const OPPGAVE = regel("oppgave"), SVAR = regel("svar"), nivaaer = /'nivaaer' => \[(.*?)\]/.exec(del)[1].match(/[\wæøå]+/g);
// Egen utregning: gjør teksten om til vanlig regning
const js = t => t.replace(/−/g, "-").replace(/·/g, "*").replace(/:/g, "/").replace(/%/, "/100").replace(/ av /, " * ").replace(/²/, "**2").replace(/³/, "**3").replace(/√(\d+)/, "Math.sqrt($1)").replace(/^Det dobbelte \* /, "2 * ").replace(/^Halvparten \* /, "0.5 * ");
function sann(t, x) { if (t.includes("=")) { const [v, h] = js(t).split("="); return Math.abs(eval(v.replace("?", x).replace(/(\d+)x/, `$1 * ${x}`)) - eval(h)) < 1e-9; } return Math.abs(eval(js(t)) - x) < 1e-9; }
const tall = s => (s.match(/\d+/g) || []).map(Number), si = (t, hva) => { const f = `${t}: ${hva}`; if (feil.length < 40 && !feil.includes(f)) feil.push(f); };
for (const n of M.NIVAAER) {
  if (!nivaaer.includes(n.id)) si(n.id, "nivået mangler i spillrom.php");
  for (let i = 0; i < N; i++) {
    const t = n.lag(), x = M.fasit(t), v = M.lagSvar(t, n.valg), id = M.tolk(t).id; (brukt[n.id] ||= {})[id] = (brukt[n.id][id] || 0) + 1;
    if (!Number.isInteger(x) || x < 0 || !sann(t, x)) si(t, "feil svar " + x);
    if (v.length !== n.valg || new Set(v).size !== v.length || !v.includes(x) || v.some(y => !SVAR.test(String(y)))) si(t, "gale svaralternativer " + v);
    if (!OPPGAVE.test(t)) si(t, "godtas ikke av rommene");
    const tips = M.tipset(t), slik = M.slikt(t); if (/undefined|NaN|\d\.\d/.test(tips + " " + slik + " " + M.medSvar(t) + M.tegning(t).replace(/<[^>]*>/g, ""))) si(t, "rar tekst: " + tips + " | " + slik);
    if (!["minus", "foran", "venn"].includes(id) && tall(tips.replace(/\d+ %/g, "")).includes(x) && !tall(t).includes(x)) si(t, "tipset kan røpe svaret " + x + ": " + tips);
    if (!tall(slik).includes(x)) si(t, "utregningen mangler svaret: " + slik);
    // Alle leddene i en utregning («8 + 4 = 8 + 2 + 2 = 12») skal være like store
    for (const del of (tips + ". " + slik).split(/[.,?]| og | så |: (?=\d+ [+−·:] )/)) { const l = del.split(" = ").map(x => (/√?(?:\d+ [+−·:] )*\d+/.exec(x) || [""])[0]).filter(Boolean); if (del.includes(" = ") && !/x|hva/.test(del) && l.some(y => Math.abs(eval(js(y)) - eval(js(l[0]))) > 1e-9)) si(t, "feil utregning: " + del); }
    if (/[+−·:=?%²³√()]/.test(M.uttale(t))) si(t, "kan ikke leses høyt: " + M.uttale(t));
  }
  for (const a of [5, 10, 15, 20]) { const r = M.lagRunde(n, a); if (r.length !== a || new Set(r).size !== a) si(n.id, `bare ${r.length} ulike stykker av ${a}`); }
}
console.log(Object.entries(brukt).map(([k, v]) => k + ": " + Object.keys(v).join(", ")).join("\n")); console.log(feil.length ? feil.join("\n") : `Alt stemmer (${N} stykker på hvert av ${M.NIVAAER.length} nivåer).`); process.exit(feil.length ? 1 : 0);
