/* Prøver planene: dekker de målene, finnes ferdighetene, og er det nok ULIKE oppgaver på hver av de fem vanskelighetsgradene?
     node skolen/plan-test.js                 alle planene, kort oversikt
     node skolen/plan-test.js matte-5         én plan, med alt som mangler
     node skolen/plan-test.js matte-5 --mal   viser også hvilke ferdigheter som øver på hvert mål
   Oppgavene selv prøves med test.js. */
const fs = require("fs"), path = require("path"), vm = require("vm"), last = f => vm.runInThisContext(fs.readFileSync(path.join(__dirname, f), "utf8"), { filename: f });
["js/kjerne.js", "js/figurer.js", "js/kart.js", "js/tegninger.js", "js/bilde.js", "js/sim.js", "js/typer.js", "plan/maal.js", "js/plan.js"].forEach(last);
const arg = process.argv.slice(2), bare = arg.find(a => !a.startsWith("--")), PR = 200; let feil = 0; const meld = (h, m) => { feil++; if (bare || feil <= 40) console.log(`✗ ${h}: ${m}`); };
// Hvilke tegnefiler (tegn/) hver ferdighet bruker følges med på mens oppgavene lages: planen må be om akkurat dem, ellers mangler bildet på siden
const BRUKT = new Set(), bildeFra = {}, simFra = {}, typeFra = {}, folg = (o, for0, f, fra) => { for (const k of Object.keys(o)) if (!for0.has(k)) { const v = o[k]; if (fra) { fra[k] = f; Object.defineProperty(o, k, { get() { BRUKT.add(f); return v; }, enumerable: true, configurable: true }); } else if (typeof v === "function") o[k] = Object.assign((...x) => { BRUKT.add(f); return v(...x); }, v); } };
for (const k of ["kart", "flagg"]) { const v = F[k]; F[k] = Object.assign((...x) => { BRUKT.add("kart"); return v(...x); }, v); }
for (const f of fs.readdirSync(path.join(__dirname, "tegn")).filter(f => f.endsWith(".js"))) try { const n = f.slice(0, -3), S = [F, BILDER, SIM, TYPER].map(o => new Set(Object.keys(o))); last("tegn/" + f); folg(F, S[0], n); folg(BILDER, S[1], n, bildeFra); folg(SIM, S[2], n, simFra); Object.keys(TYPER).forEach(k => { if (!S[3].has(k)) typeFra[k] = n; }); } catch (e) { console.log(`(tegn/${f} kan ikke lastes: ${e.message})`); }
// Figurer som lages med en gang filen lastes (forklar som ferdig liste), hører til ferdigheten de står i
const vedLasting = {}, ferd0 = ferdighet; globalThis.ferdighet = f => { vedLasting[f.id] = [...BRUKT]; BRUKT.clear(); return ferd0(f); };
for (const f of fs.readdirSync(path.join(__dirname, "fag")).filter(f => f.endsWith(".js"))) try { last("fag/" + f); } catch (e) { meld(f, "kan ikke lastes: " + e.message); }
for (const f of fs.readdirSync(path.join(__dirname, "plan")).filter(f => f.endsWith(".js") && !["maal.js", "indeks.js"].includes(f))) try { last("plan/" + f); } catch (e) { meld(f, "kan ikke lastes: " + e.message); }
const eier = {}; for (const [k, p] of Object.entries(PLAN)) p.kap.forEach(x => Object.keys(x.ferd).forEach(id => { if (eier[id]) meld(k, `${id} står også i ${eier[id]}`); eier[id] = k; }));
if (bare && !PLAN[bare]) meld(bare, `finnes ikke: mangler plan/${bare}.js`);
brukPlanene();
// Et mål kan øves i flere fag og på flere trinn: «etter 4. trinn» dekkes av 3. og 4. trinn, og norsk av både lesing og skriving
const mal = {}; for (const p of Object.values(PLAN)) p.kap.forEach(x => Object.entries(x.ferd).forEach(([id, m]) => m.split(/\s+/).filter(Boolean).forEach(q => (mal[q] = mal[q] || []).push(id))));
const vaskSp = s => String(s || "").replace(/\{[a-z]+:([^{}]*)\}/g, "$1").replace(/\$[^$]*\$/g, "F").replace(/-?\d[\d ,.\u00a0]*/g, "0").replace(/«[^»]*»/g, "Q").replace(/[A-ZÆØÅ][a-zæøå]+/g, "N").replace(/\s+/g, " ").trim();
for (const [k, p] of Object.entries(PLAN)) {
  if (bare && k !== bare) continue; const ider = p.kap.flatMap(x => Object.keys(x.ferd));
  for (const [d, q] of p.deler ? Object.entries(p.deler) : [["", p]]) { const h = k + (d && " " + d); if (!q.kort) meld(h, "kort mangler"); if (q.laere.length < 4) meld(h, "laere må ha minst fire punkter"); if (p.trinn < 13 && q.ikke.length < 3) meld(h, "ikke må ha minst tre punkter"); }
  (p.deler ? Object.values(p.deler).flatMap(q => q.ikke) : p.ikke).forEach(x => { if (!Array.isArray(x) || !(x[1] > p.trinn && x[1] <= 13)) meld(k, "ikke: " + JSON.stringify(x) + " skal være [tekst, senere trinn]"); });
  for (const x of p.kap) for (const [id, m] of Object.entries(x.ferd)) { if (!FERD[id]) meld(k, "finner ikke ferdigheten " + id); m.split(/\s+/).filter(Boolean).forEach(q => { if (!MAAL[q]) meld(k, `${id}: ukjent mål ${q}`); }); }
  for (const s of p.sett) { const S = MAALSETT.find(x => x.id === s); if (!S) { meld(k, "ukjent målsett " + s); continue; } for (const [q, t] of S.maal) { const n = (mal[q] || []).length; if (p.uten[q]) { if (String(p.uten[q]).length < 15) meld(k, `uten.${q} trenger en grunn`); } else if (n < 2) meld(k, `målet ${q} øves bare i ${n} ferdigheter: ${t}`); if (arg.includes("--mal")) console.log(`  ${q} ${t}\n      ${p.uten[q] ? "UTEN: " + p.uten[q] : (mal[q] || []).join(" ")}`); } }
  // Nok ulike oppgaver på hver grad, og flere måter å spørre på
  let sum = 0; const brukt = {}; for (const id of ider) { const f = FERD[id]; if (!f) continue; BRUKT.clear(); (vedLasting[id] || []).forEach(x => BRUKT.add(x)); try { [].concat(typeof f.forklar === "function" ? f.forklar() : f.forklar); if (f.rask) for (let i = 0; i < 60; i++) f.rask(tilfeldig(i), 1 + i % 5); } catch (e) {} const krav = f.unike || (p.fag === "matte" && p.trinn >= 5 ? 40 : p.fag === "matte" ? 25 : 20), former = new Set(); let lite = [], tekster = false;
    for (let n = 1; n <= 5; n++) { const u = new Set(); for (let i = 0; i < PR; i++) try { const o = f.oppgave(n, tilfeldig(n * 5000 + i)); if (o.passasje) tekster = true; (Array.isArray(o.deler) ? o.deler : [o]).forEach(d => { if (d.type === "kart") BRUKT.add("kart"); if (typeFra[d.type]) BRUKT.add(typeFra[d.type]); if (d.hor) BRUKT.add("musikk"); if (d.type === "trykk" && bildeFra[d.bilde]) BRUKT.add(bildeFra[d.bilde]); if (d.type === "sim" && simFra[d.sim]) BRUKT.add(simFra[d.sim]); }); u.add(JSON.stringify([o.sp, o.svar, o.tekst, o.fig, o.par, o.ord, o.biter, o.ting, o.riktige, o.lyd, o.hor, o.passasje && o.passasje.tekst])); (Array.isArray(o.deler) ? o.deler : [o]).forEach(d => former.add(d.type + "|" + vaskSp(d.sp))); } catch (e) {} sum += u.size; if (u.size < (f.unike || (tekster ? 4 : krav))) lite.push(`grad ${n}: ${u.size}`); }
    if (p.fag === "samfunn") BRUKT.delete("kart"); brukt[id] = [...BRUKT]; const uteTegn = brukt[id].filter(x => !(f.tegn || []).includes(x)); if (uteTegn.length) meld(k, `${id} bruker ${uteTegn.join(" og ")}, men planen ber ikke om det: legg det til i tegn: [...] på kapitlet`);
    if (lite.length) meld(k, `${id} har for få ulike oppgaver (minst ${f.unike || (tekster ? "4 tekster" : krav)} per grad): ${lite.join(", ")}`); const fk = f.former || (p.fag === "matte" ? (p.trinn >= 5 ? 6 : 4) : 3); if (former.size < fk) meld(k, `${id} spør bare på ${former.size} måter (minst ${fk})`); }
  // Bare det kapitlet bruker, skal lastes ned til telefonen
  for (const x of p.kap) { const q = [...new Set(Object.keys(x.ferd).flatMap(id => brukt[id] || []))].sort(), ber = Object.keys(x.ferd).map(id => FERD[id]).find(Boolean), mye = (ber && ber.tegn || []).filter(t => !q.includes(t)); if (mye.length) meld(k, `kapitlet «${x.navn}» laster ${mye.join(", ")} uten å bruke det. Skriv tegn: ${JSON.stringify(q)} på kapitlet`); }
  console.log(`${k}: ${p.kap.length} kapitler, ${ider.length} ferdigheter × 5 grader × ${PER_OPPDRAG} = ${ider.length * 50} oppgaver for å fullføre. Minst ${sum} ulike finnes.`);
}
console.log(feil ? `\n${feil} mangler` : "\nPlanene er i orden."); process.exitCode = feil ? 1 : 0;
