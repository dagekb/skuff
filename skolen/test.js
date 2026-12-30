/* Prøver alle oppgavene i Stjernereisen uten nettleser.
     node skolen/test.js                  alle filene i fag/
     node skolen/test.js matte-5 matte-5b  bare disse filene
     node skolen/test.js matte-5 --antall 500   500 oppgaver per grad i stedet for 40 (finner det som sjelden trekkes)
     node skolen/test.js matte-2 --vis m2-hopp   skriver ut eksempler på oppgaver
   For hver ferdighet lages mange oppgaver på hvert nivå (1–5), og hver av dem sjekkes med sjekkOppgave() i js/typer.js. */
const fs = require("fs"), path = require("path"), vm = require("vm");
for (const f of ["kjerne", "figurer", "kart", "tegninger", "bilde", "sim", "typer"]) vm.runInThisContext(fs.readFileSync(path.join(__dirname, "js", f + ".js"), "utf8"), { filename: f + ".js" });
const arg = process.argv.slice(2), vis = arg.includes("--vis") ? arg[arg.indexOf("--vis") + 1] : null, bare = arg.filter((a, i) => !a.startsWith("--") && !["--vis", "--antall"].includes(arg[i - 1])).map(a => a.replace(/\.js$/, "")), PR = arg.includes("--antall") ? +arg[arg.indexOf("--antall") + 1] : 40;
for (const f of fs.readdirSync(path.join(__dirname, "tegn")).filter(f => f.endsWith(".js"))) try { vm.runInThisContext(fs.readFileSync(path.join(__dirname, "tegn", f), "utf8"), { filename: f }); } catch (e) { console.log(`(tegn/${f} kan ikke lastes: ${e.message})`); }   // illustrasjonene
const filer = fs.readdirSync(path.join(__dirname, "fag")).filter(f => f.endsWith(".js") && f !== "kart.js" && (!bare.length || bare.includes(f.slice(0, -3))));
vm.runInThisContext(fs.readFileSync(path.join(__dirname, "fag/kart.js"), "utf8"), { filename: "kart.js" });   // kartdataene til samfunnsfag
if (!filer.length) { console.log("Fant ingen fil i fag/ med det navnet: " + bare.join(", ")); process.exit(1); }
// T() gjør om < til tegn, så HTML-koder i vanlige tekstfelt blir stående synlig på siden
const TAGG = /<\/?(p|b|i|u|em|strong|span|div|br|h[1-6]|ul|ol|li|table|tr|td|sup|sub|small|svg)\b[^<>]*>/i, TEKSTFELT = ["sp", "tekst", "hint", "les", "lydtekst", "hortekst", "forklaring", "svar", "riktig", "tittel", "enhet"];
const raaHtml = o => { for (const q of [o, o.passasje, ...(Array.isArray(o.deler) ? o.deler : []), ...[].concat(o.losning || []).map(x => typeof x === "string" ? { tekst: x } : x && { tekst: x.t })]) if (q) for (const k of TEKSTFELT) for (const t of [].concat(q[k] || [])) if (typeof t === "string" && t[0] !== "<" && TAGG.test(t)) return `HTML-kode i «${k}» vises som tekst: ${t.match(TAGG)[0]}`; return ""; };
let feil = 0, antall = 0; const meld = (id, m) => { feil++; if (feil <= 80) console.log(`✗ ${id}: ${m}`); };
// Vanlig tekst inne i en formel (F.steg eller $…$) blir uleselig: bruk \\text{…}. Fargevariabler må finnes i stilfilene, ellers blir feltet svart
const formler = new Map(), mt0 = MT; globalThis.MT = (q, b) => { const r = String(q).replace(/\\(text|farge|mathbb)\s*\{[^{}]*\}/g, " ").replace(/\\[a-zA-Z]+/g, " "), o = r.match(/[a-zæøå]{4,}/i); if (o && !/^[A-ZÆØÅ]+$/.test(o[0]) && !(o[0].length < 5 && /[A-Z]/.test(o[0]))) formler.set(q, o[0]); return mt0(q, b); };
const css = ["stil", "alder"].map(f => fs.readFileSync(path.join(__dirname, "css", f + ".css"), "utf8")).join(""), motor = ["figurer", "kart", "typer", "tegninger", "app"].map(f => fs.readFileSync(path.join(__dirname, "js", f + ".js"), "utf8")).join("");
// F.tx(…, { f: "svak" }) blir svart når fargen ikke finnes i FARGE
const ukjentFarge = g => { for (const m of String(g || "").matchAll(/\b(?:fill|stroke)="([a-zA-ZæøåÆØÅ]+)"/g)) if (!/^(none|transparent|currentColor|white|black|inherit|gold|red|blue|green|gray|grey|orange|brown|pink|purple|yellow)$/.test(m[1])) return m[1]; return ""; };
for (const fil of filer) {
  const for0 = FERDIGHETER.length, t0 = Date.now();
  formler.clear(); for (const v of new Set([...fs.readFileSync(path.join(__dirname, "fag", fil), "utf8").matchAll(/var\((--[a-z0-9-]*[a-z0-9])[,)]/g)].map(m => m[1]))) if (!css.includes(v + ":") && !motor.includes(v + ":") && !/^--(d|v|c|f)$/.test(v)) meld(fil, `fargen ${v} finnes ikke (bruk --ink, --kort, --felt, --kant, --svak eller FARGE)`);
  try { vm.runInThisContext(fs.readFileSync(path.join(__dirname, "fag", fil), "utf8"), { filename: fil }); } catch (e) { meld(fil, "filen kan ikke lastes: " + (e.stack || e).split("\n").slice(0, 3).join(" ")); continue; }
  for (const f of FERDIGHETER.slice(for0)) {
    for (const k of ["id", "fag", "kap", "navn", "ikon", "om"]) if (typeof f[k] !== "string" || !f[k]) meld(f.id, k + " mangler");
    if (!FAG[f.fag]) meld(f.id, "ukjent fag " + f.fag); if (!(Number.isInteger(f.trinn) && f.trinn >= 0 && f.trinn <= 13)) meld(f.id, "trinn må være 0–13");
    try {
      const s = [].concat(typeof f.forklar === "function" ? f.forklar() : f.forklar).map(x => typeof x === "string" ? { t: x } : x); if (s.length < 2 || !s[0]) meld(f.id, "forklar må ha minst to steg");
      s.forEach((x, i) => { if (!x || typeof x.t !== "string" || !x.t.trim()) return meld(f.id, `forklar steg ${i + 1} mangler tekst`); T(x.t); tale(x.t); if (/undefined|NaN(?!O)|\[object|Infinity/.test(x.t + (x.f || ""))) meld(f.id, `forklar steg ${i + 1} inneholder undefined/NaN/[object]`); });
    } catch (e) { meld(f.id, "forklar feiler: " + e.message); }
    try { [].concat(typeof f.forklar === "function" ? f.forklar() : f.forklar).forEach((x, i) => { const g = ukjentFarge(x && x.f); if (g) meld(f.id, `forklar steg ${i + 1}: fargen «${g}» finnes ikke`); }); } catch (e) {}
    const unike = new Set(), typer = new Set();
    for (let n = 1; n <= 5; n++) for (let i = 0; i < PR; i++) {
      const fro = n * 1000 + i; let o; antall++;
      try { o = f.oppgave(n, tilfeldig(fro)); } catch (e) { meld(f.id, `nivå ${n}, frø ${fro}: ${e.message}`); break; }
      const l = sjekkOppgave(o); for (const q of [o, ...(Array.isArray(o.deler) ? o.deler : [])]) { if (q.fig !== undefined && q.fig !== null && q.fig !== false && typeof q.fig !== "string") l.push("fig er ikke en ferdig figur"); const g = ukjentFarge(q.fig) || [].concat(q.losning || []).map(x => ukjentFarge(x && x.f)).find(Boolean); if (g) l.push(`fargen «${g}» finnes ikke`); if ([q.fig, ...[].concat(q.losning || []).map(x => x && x.f)].some(x => typeof x === "string" && /#[0-9a-f]{6}\b/i.test(x.replace(/<[^>]*>/g, " ")))) l.push("en fargekode (#rrggbb) står som tekst i figuren"); if ([q.sp, q.hint, q.svar, ...[].concat(q.feil || [], q.valg || []), ...[].concat(q.losning || []).map(x => x && x.t ? x.t : x)].some(x => typeof x === "string" && /<\/?(br|b|i|p|span|u|sub|sup)\b[^>]*>/.test(x))) l.push("HTML i en tekst vises som vanlige tegn: bruk \\n, ** og *"); } for (const q of Array.isArray(o.deler) ? o.deler : [o]) if (q.type === "fri" && q.min) { const antall = (String(q.eksempel).match(/[A-Za-zÆØÅæøåÀ-ÿ0-9]+/g) || []).length; if (antall < q.min) l.push(`eksempelet har ${antall} ord, men eleven må skrive minst ${q.min}`); }
      { const h = raaHtml(o); if (h) l.push(h); }
      for (const q of Array.isArray(o.deler) ? o.deler : [o]) { const m = [q.sp, q.hint, ...[].concat(q.losning || []).map(x => x && x.t ? x.t : x)].map(x => typeof x === "string" && /(?:^|[^\\^_}\]a-zA-Z])\{[a-zA-Z]\w{0,11}(?:\.\w+)?\}/.exec(x.replace(/\$[^$]*\$/g, " "))).find(Boolean); if (m) l.push(`«${m[0].trim()}» står bokstavelig i teksten (glemt $ foran?)`); }
      if (l.length) { meld(f.id, `nivå ${n}, frø ${fro}: ${l.slice(0, 3).join("; ")}`); break; }
      (Array.isArray(o.deler) ? o.deler : [o]).forEach(d => typer.add(d.type)); unike.add(JSON.stringify([o.sp, o.svar, o.tekst, o.fig, o.par, o.ord, o.biter, o.ting, o.riktige, o.hor, o.passasje && (typeof o.passasje.tekst === "string" ? o.passasje.tekst : o.passasje.tittel)]));
    }
    const krav = f.faa || (f.fag === "matte" ? 25 : 12); if (unike.size < krav && antall) meld(f.id, `bare ${unike.size} ulike oppgaver (minst ${krav})`);
    if (f.rask) try { for (let i = 0; i < 60; i++) { const q = f.rask(tilfeldig(i), 1 + i % 5), l = [q.svar, ...(q.feil || [])]; if (!erTekst(q.q) || l.length < 3 || l.length > 4 || !l.every(erTekst) || !ulike(l)) { meld(f.id, `rask, frø ${i}: ${JSON.stringify(q)}`); break; } T(typeof q.q === "string" ? q.q : ""); } } catch (e) { meld(f.id, "rask feiler: " + e.message); }
    if (vis === f.id) { console.log(`\n=== ${f.id} · ${f.navn} (${[...typer].join(", ")}), ${unike.size} ulike`); for (let n = 1; n <= 5; n++) for (let i = 0; i < 2; i++) { const o = f.oppgave(n, tilfeldig(n * 77 + i)); (Array.isArray(o.deler) ? o.deler : [o]).forEach(d => { const { fig, ...r } = d; console.log(`  [${n}]`, JSON.stringify({ ...r, fig: fig ? "<figur>" : undefined }, (k, v) => typeof v === "function" ? "ƒ" : k === "f" && typeof v === "string" && v[0] === "<" ? "<figur>" : v).slice(0, 700)); }); } }
  }
  [...formler].slice(0, 5).forEach(([q, o]) => meld(fil, `vanlig tekst i en formel: «${o}» i ${q.slice(0, 70)}. Bruk \\text{…}`));
  const nye = FERDIGHETER.slice(for0), per = {}; nye.forEach(f => { const k = f.fag + " " + f.trinn; per[k] = (per[k] || 0) + 1; }); console.log(`${fil}: ${nye.length} ferdigheter på ${Date.now() - t0} ms  (${Object.entries(per).map(([k, v]) => k + ": " + v).join(", ")})`);
}
console.log(feil ? `\n${feil} feil` : `\nAlt i orden: ${FERDIGHETER.length} ferdigheter, ${antall} oppgaver prøvd.`); process.exitCode = feil ? 1 : 0;
