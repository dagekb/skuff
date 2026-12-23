/* Lager plan/indeks.js: navnene på alle ferdighetene, planene, målene og en versjon for hver fagfil. Siden laster bare denne, og henter
   oppgavene for ett trinn når de trengs. Kjør etter ALLE endringer i fag/ eller plan/:
     node stjernereisen/lag-indeks.js            lager filen
     node stjernereisen/lag-indeks.js --sjekk    sier fra hvis den er for gammel */
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto"), her = f => path.join(__dirname, f), last = f => vm.runInThisContext(fs.readFileSync(her(f), "utf8"), { filename: f });
["js/kjerne.js", "js/figurer.js", "js/kart.js", "js/tegninger.js", "js/typer.js", "plan/maal.js", "js/plan.js"].forEach(last);
const filer = {}, fra = {};
for (const f of fs.readdirSync(her("fag")).filter(f => f.endsWith(".js")).sort()) { const n = f.slice(0, -3), for0 = FERDIGHETER.length; last("fag/" + f); filer[n] = crypto.createHash("sha1").update(fs.readFileSync(her("fag/" + f))).digest("hex").slice(0, 8); FERDIGHETER.slice(for0).forEach(x => { fra[x.id] = n; }); }
for (const f of fs.readdirSync(her("plan")).filter(f => f.endsWith(".js") && !["maal.js", "indeks.js"].includes(f))) last("plan/" + f);
brukPlanene(); const kap = [...new Set(FERDIGHETER.map(f => f.kap))];
const ferd = FERDIGHETER.map(f => { const mer = {}; for (const k of ["lang", "uprovd", "krever"]) if (f[k]) mer[k] = f[k]; if (f.rask) mer.rask = 1; const per = f.per || (f.antall && f.antall < 5 ? f.antall : 0); if (per) mer.per = per; return [f.id, FAGLISTE.indexOf(f.fag), f.trinn, kap.indexOf(f.kap), f.kurs || "", f.navn, f.ikon, f.om, (f.maal || []).join(" "), fra[f.id], mer]; });
const planer = {}; for (const [k, p] of Object.entries(PLAN)) { const { kort, laere, ikke, uten, sett, mot, fag, trinn, deler } = p; planer[k] = { fag, trinn, kort, laere, ikke, uten, sett, mot, deler, kap: p.kap.map(x => ({ navn: x.navn, om: x.om, kurs: x.kurs })) }; }
const ut = `/* Laget av lag-indeks.js. Ikke rediger for hånd. ${ferd.length} ferdigheter. */\nlesIndeks({\nfiler: ${JSON.stringify(filer)},\nkap: ${JSON.stringify(kap)},\nferd: [\n${ferd.map(x => JSON.stringify(x)).join(",\n")}\n],\nplaner: ${JSON.stringify(planer)},\nmaalsett: ${JSON.stringify(MAALSETT)}\n});\n`;
const mal = her("plan/indeks.js"), gammel = fs.existsSync(mal) ? fs.readFileSync(mal, "utf8") : "";
if (process.argv.includes("--sjekk")) { console.log(gammel === ut ? "Indeksen er i orden." : "Indeksen er for gammel: kjør node stjernereisen/lag-indeks.js"); process.exitCode = gammel === ut ? 0 : 1; }
else {
  fs.writeFileSync(mal, ut); const h = her("index.html"), v = crypto.createHash("sha1").update(ut).digest("hex").slice(0, 8); fs.writeFileSync(h, fs.readFileSync(h, "utf8").replace(/plan\/indeks\.js\?v=\w+/, "plan/indeks.js?v=" + v));   // ny adresse, så nettleseren ikke bruker den gamle
  console.log(`${ferd.length} ferdigheter i ${Object.keys(filer).length} filer, ${Math.round(ut.length / 1000)} kB`); }
