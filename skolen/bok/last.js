/* Laster det en lærebok trenger i Node (brukes av lag-pdf.js og test.js): const b = require("./last")("matte-5") */
const fs = require("fs"), path = require("path"), vm = require("vm"), ROT = path.join(__dirname, ".."), lest = new Set();
const L = f => { if (lest.has(f)) return; lest.add(f); vm.runInThisContext(fs.readFileSync(path.join(ROT, f), "utf8"), { filename: f }); };
const FRA = {}, alt = () => new Set(vm.runInThisContext("[...Object.keys(F).map(k => 'F.' + k), ...Object.keys(BILDER).map(k => 'bilde ' + k), ...Object.keys(SIM).map(k => 'sim ' + k)]"));   // hvilken tegnefil figurene, bildene og modellene kommer fra
const filer = (mappe, re) => fs.readdirSync(path.join(ROT, mappe)).filter(f => re.test(f)).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).map(f => mappe + "/" + f);
module.exports = id => {
  ["js/kjerne.js", "js/figurer.js", "js/kart.js", "js/tegninger.js", "js/bilde.js", "js/sim.js", "js/typer.js", "js/plan.js", "plan/maal.js", "bok/papir.js", "bok/motor.js"].forEach(L); filer("tegn", /\.js$/).forEach(f => { const for0 = lest.has(f) ? null : alt(); L(f); if (for0) for (const k of alt()) if (!for0.has(k)) FRA[k] = f.slice(0, -3); }); L("fag/kart.js");
  vm.runInThisContext("if (typeof MAALSETT !== 'undefined' && !Object.keys(MAAL).length) lesMaal(MAALSETT)");
  filer("bok/innhold", new RegExp(`^${id}(b|c|d|e)?\\.js$`)).forEach(L); const b = vm.runInThisContext("BOKER")[id]; if (!b) throw new Error("Fant ikke boka " + id);
  // Boka kan bruke ferdigheter fra andre trinn: alle filene til faget lastes
  for (const f of b.fag) { filer("fag", new RegExp(`^${f}-`)).forEach(L); filer("plan", new RegExp(`^${f}-`)).forEach(L); }
  vm.runInThisContext("brukPlanene()"); return b;
};
module.exports.liste = () => filer("bok/innhold", /\.js$/).filter(f => /^bok\("/m.test(fs.readFileSync(path.join(ROT, f), "utf8"))).map(f => path.basename(f, ".js"));
// Tegnefilene en bok bruker, ut fra teksten i filene
module.exports.brukt = s => [...new Set([...[...s.matchAll(/\bF\.(\w+)/g)].map(m => FRA["F." + m[1]]), ...[...s.matchAll(/F\.bilde\(\s*"([^"]+)"/g)].map(m => FRA["bilde " + m[1]]), ...[...s.matchAll(/(?:\bsim:\s*|simTegn\(\s*|F\.sim\(\s*)"([^"]+)"/g)].map(m => FRA["sim " + m[1]]), /\bF\.(kart|flagg)\b/.test(s) ? "kart" : ""].filter(Boolean))];
