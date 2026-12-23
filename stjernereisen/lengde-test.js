/* Kan svaret gjettes på lengden? Teller hvor ofte det riktige svaret i «valg» er klart lengst (over 12 % lengre enn det nest lengste).
     node stjernereisen/lengde-test.js                 bare ferdighetene over 45 %, i alle filene
     node stjernereisen/lengde-test.js lesing-9 9b …   alle ferdighetene i disse filene
   Rundt 20–35 % er som det skal være. Gjør gale svar lengre og mer fristende, eller det riktige kortere. Tall og formler kan stå. */
const fs = require("fs"), path = require("path"), vm = require("vm"); global.window = global;
const les = f => vm.runInThisContext(fs.readFileSync(path.join(__dirname, f), "utf8"), { filename: f }); ["js/kjerne.js", "js/figurer.js", "js/kart.js", "fag/kart.js", "js/bilde.js", "js/sim.js", "js/typer.js"].forEach(les);
for (const f of fs.readdirSync(path.join(__dirname, "tegn")).filter(f => f.endsWith(".js"))) try { les("tegn/" + f); } catch (e) { console.log(`(tegn/${f} kan ikke lastes: ${e.message})`); }   // illustrasjonene
const { FERDIGHETER, tilfeldig } = vm.runInThisContext("({FERDIGHETER,tilfeldig})"), arg = process.argv.slice(2).map(a => a.replace(/\.js$/, "")), GRENSE = .45;
const filer = fs.readdirSync(path.join(__dirname, "fag")).filter(f => f.endsWith(".js")), ren = x => String(x).replace(/\{en:|\}|\*|\$/g, "");
let over = 0;
for (const fil of filer) {
  const for0 = FERDIGHETER.length; try { les("fag/" + fil); } catch (e) { console.log(`${fil} kan ikke lastes: ${e.message}`); continue; } if (arg.length && !arg.includes(fil.slice(0, -3))) continue;
  for (const f of FERDIGHETER.slice(for0)) {
    const sett = new Map();
    for (let g = 1; g <= 5; g++) for (let i = 0; i < 120; i++) {
      const o = f.oppgave(g, tilfeldig(g * 911 + i * 7));
      for (const d of Array.isArray(o.deler) ? o.deler : [o]) {
        if (d.type !== "valg" || typeof d.svar !== "string") continue; const l = d.valg || [d.svar, ...(d.feil || [])]; if (l.length < 3 || !l.every(x => typeof x === "string")) continue;
        const s = ren(d.svar).length, andre = l.filter(x => x !== d.svar).map(x => ren(x).length); if ((s + andre.reduce((a, b) => a + b, 0)) / l.length >= 14) sett.set(d.sp + "|" + d.svar, s > Math.max(...andre) * 1.12);
      }
    }
    const n = sett.size, k = [...sett.values()].filter(Boolean).length; if (n < 12) continue; const h = k / n > GRENSE; over += h;
    if (arg.length || h) console.log(`${h ? "!!" : "  "} ${fil.slice(0, -3)} ${f.id}: ${Math.round(k / n * 100)} % (${k} av ${n})`);
  }
}
console.log(`\n${over} ferdigheter over ${GRENSE * 100} %`);
