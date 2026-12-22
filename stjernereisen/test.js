/* Prøver alle oppgavene i Stjernereisen uten nettleser.
     node stjernereisen/test.js                  alle filene i fag/
     node stjernereisen/test.js matte-0-4        bare én fil
     node stjernereisen/test.js matte-0-4 --vis m2-ganging   skriver ut eksempler på oppgaver
   For hver ferdighet lages mange oppgaver på hvert nivå (1–5), og hver av dem sjekkes med sjekkOppgave() i js/typer.js. */
const fs = require("fs"), path = require("path"), vm = require("vm");
for (const f of ["kjerne", "figurer", "tegninger", "typer"]) vm.runInThisContext(fs.readFileSync(path.join(__dirname, "js", f + ".js"), "utf8"), { filename: f + ".js" });
const arg = process.argv.slice(2), vis = arg.includes("--vis") ? arg[arg.indexOf("--vis") + 1] : null, bare = arg.find((a, i) => !a.startsWith("--") && arg[i - 1] !== "--vis"), PR = 40;
const filer = fs.readdirSync(path.join(__dirname, "fag")).filter(f => f.endsWith(".js") && (!bare || f === bare || f === bare + ".js"));
let feil = 0, antall = 0; const meld = (id, m) => { feil++; if (feil <= 80) console.log(`✗ ${id}: ${m}`); };
for (const fil of filer) {
  const for0 = FERDIGHETER.length, t0 = Date.now();
  try { vm.runInThisContext(fs.readFileSync(path.join(__dirname, "fag", fil), "utf8"), { filename: fil }); } catch (e) { meld(fil, "filen kan ikke lastes: " + (e.stack || e).split("\n").slice(0, 3).join(" ")); continue; }
  for (const f of FERDIGHETER.slice(for0)) {
    for (const k of ["id", "fag", "kap", "navn", "ikon", "om"]) if (typeof f[k] !== "string" || !f[k]) meld(f.id, k + " mangler");
    if (!FAG[f.fag]) meld(f.id, "ukjent fag " + f.fag); if (!(Number.isInteger(f.trinn) && f.trinn >= 0 && f.trinn <= 13)) meld(f.id, "trinn må være 0–13");
    try {
      const s = [].concat(typeof f.forklar === "function" ? f.forklar() : f.forklar).map(x => typeof x === "string" ? { t: x } : x); if (s.length < 2 || !s[0]) meld(f.id, "forklar må ha minst to steg");
      s.forEach((x, i) => { if (!x || typeof x.t !== "string" || !x.t.trim()) return meld(f.id, `forklar steg ${i + 1} mangler tekst`); T(x.t); tale(x.t); if (/undefined|NaN|\[object|Infinity/.test(x.t + (x.f || ""))) meld(f.id, `forklar steg ${i + 1} inneholder undefined/NaN/[object]`); });
    } catch (e) { meld(f.id, "forklar feiler: " + e.message); }
    const unike = new Set(), typer = new Set();
    for (let n = 1; n <= 5; n++) for (let i = 0; i < PR; i++) {
      const fro = n * 1000 + i; let o; antall++;
      try { o = f.oppgave(n, tilfeldig(fro)); } catch (e) { meld(f.id, `nivå ${n}, frø ${fro}: ${e.message}`); break; }
      const l = sjekkOppgave(o); for (const q of Array.isArray(o.deler) ? o.deler : [o]) if (q.type === "fri" && q.min) { const antall = (String(q.eksempel).match(/[A-Za-zÆØÅæøåÀ-ÿ0-9]+/g) || []).length; if (antall < q.min) l.push(`eksempelet har ${antall} ord, men eleven må skrive minst ${q.min}`); }
      if (l.length) { meld(f.id, `nivå ${n}, frø ${fro}: ${l.slice(0, 3).join("; ")}`); break; }
      (Array.isArray(o.deler) ? o.deler : [o]).forEach(d => typer.add(d.type)); unike.add(JSON.stringify([o.sp, o.svar, o.tekst, o.fig, o.par, o.ord, o.ting, o.riktige, o.passasje && o.passasje.tittel]));
    }
    const krav = f.faa || (f.fag === "matte" ? 25 : 12); if (unike.size < krav && antall) meld(f.id, `bare ${unike.size} ulike oppgaver (minst ${krav})`);
    if (f.rask) try { for (let i = 0; i < 60; i++) { const q = f.rask(tilfeldig(i), 1 + i % 5), l = [q.svar, ...(q.feil || [])]; if (!erTekst(q.q) || l.length < 3 || l.length > 4 || !l.every(erTekst) || !ulike(l)) { meld(f.id, `rask, frø ${i}: ${JSON.stringify(q)}`); break; } T(typeof q.q === "string" ? q.q : ""); } } catch (e) { meld(f.id, "rask feiler: " + e.message); }
    if (vis === f.id) { console.log(`\n=== ${f.id} · ${f.navn} (${[...typer].join(", ")}), ${unike.size} ulike`); for (let n = 1; n <= 5; n++) for (let i = 0; i < 2; i++) { const o = f.oppgave(n, tilfeldig(n * 77 + i)); (Array.isArray(o.deler) ? o.deler : [o]).forEach(d => { const { fig, ...r } = d; console.log(`  [${n}]`, JSON.stringify({ ...r, fig: fig ? "<figur>" : undefined }, (k, v) => typeof v === "function" ? "ƒ" : k === "f" && typeof v === "string" && v[0] === "<" ? "<figur>" : v).slice(0, 700)); }); } }
  }
  const nye = FERDIGHETER.slice(for0), per = {}; nye.forEach(f => { const k = f.fag + " " + f.trinn; per[k] = (per[k] || 0) + 1; }); console.log(`${fil}: ${nye.length} ferdigheter på ${Date.now() - t0} ms  (${Object.entries(per).map(([k, v]) => k + ": " + v).join(", ")})`);
}
console.log(feil ? `\n${feil} feil` : `\nAlt i orden: ${FERDIGHETER.length} ferdigheter, ${antall} oppgaver prøvd.`); process.exitCode = feil ? 1 : 0;
