/* Prøver at hvert kapittel virker med bare de filene siden henter for det (kart, tegninger og oppgaver), slik plan/indeks.js sier:
     node skolen/last-test.js                alle trinn og fag
     node skolen/last-test.js natur-3 krle-1  bare disse
   Kjør etter lag-indeks.js. De andre testene laster alle tegningene, og finner derfor ikke en tegning som mangler på siden. */
const fs = require("fs"), path = require("path"), vm = require("vm"), les = {}, src = f => les[f] || (les[f] = new vm.Script(fs.readFileSync(path.join(__dirname, f), "utf8"), { filename: f })), KJERNE = ["js/kjerne.js", "js/figurer.js", "js/kart.js", "js/tegninger.js", "js/bilde.js", "js/sim.js", "js/typer.js", "plan/maal.js", "js/plan.js", "plan/indeks.js"];
const ny = () => { const c = vm.createContext({ console, setTimeout, clearTimeout }); KJERNE.forEach(f => src(f).runInContext(c)); return c; };
const bare = process.argv.slice(2), grupper = JSON.parse(vm.runInContext(`JSON.stringify(Object.values(FERDIGHETER.reduce((s, f) => { const l = filerFor(f), k = l.join(" "); (s[k] = s[k] || { l, n: f.fag + "-" + f.trinn, id: [] }).id.push(f.id); return s; }, {})))`, ny()));
let feil = 0, n = 0; for (const g of grupper) { if (bare.length && !bare.includes(g.n)) continue; n++; const c = ny();
  try { g.l.forEach(f => src((f.startsWith("tegn/") ? "" : "fag/") + f + ".js").runInContext(c)); } catch (e) { feil++; console.log(`✗ ${g.n}: ${g.l.join(", ")} kan ikke lastes: ${e.message}`); continue; }
  c.ID = g.id; c.meld = (id, m) => { feil++; console.log(`✗ ${id}: ${m}`); };
  vm.runInContext(`for (const id of ID) { const f = FERD[id]; try { SIMTRINN = f.trinn; if (typeof f.forklar === "function") f.forklar(); for (let g = 1; g <= 5; g++) for (let i = 0; i < 25; i++) f.oppgave(g, tilfeldig(g * 1009 + i * 31)); } catch (e) { meld(id, e.message); } }`, c); }
console.log(feil ? `${feil} feil` : `Alt i orden: ${n} kapitler lastet hver for seg.`); process.exit(feil ? 1 : 0);
