/* Lager plan/indeks.js: navnene på alle ferdighetene, planene, målene og en versjon for hver fagfil. Siden laster bare denne, og henter
   oppgavene for ett trinn når de trengs. Kjør etter ALLE endringer i fag/ eller plan/:
     node skolen/lag-indeks.js            lager filen
     node skolen/lag-indeks.js --sjekk    sier fra hvis den er for gammel
   Lenkene til lærebøkene kommer fra bok/liste.js, så kjør bok/lag-liste.js først. --uten-bok lager indeksen uten dem.
   --uten "natur-10 krle-13" holder fag som ikke er ferdig kontrollert, utenfor (brukes når resten skal publiseres). */
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto"), her = f => path.join(__dirname, f), last = f => vm.runInThisContext(fs.readFileSync(her(f), "utf8"), { filename: f });
["js/kjerne.js", "js/figurer.js", "js/kart.js", "js/tegninger.js", "js/bilde.js", "js/sim.js", "js/typer.js", "plan/maal.js", "js/plan.js"].forEach(last);
const utenfor = process.argv.includes("--uten") ? process.argv[process.argv.indexOf("--uten") + 1].split(/[ ,]+/) : [], ute = f => utenfor.some(u => new RegExp(`^${u}[b-e]?\\.js$`).test(f));
const filer = {}, tegn = {}, fra = {}, hash = f => crypto.createHash("sha1").update(fs.readFileSync(her(f))).digest("hex").slice(0, 8);
// En fagfil kan bruke tegninger med en gang den lastes. Da må de tegnefilene hentes sammen med alle ferdighetene i filen, også når planen bare nevner dem for et annet kapittel
const BRUKT = new Set(), vedLasting = {}, folg = (o, for0, f) => { for (const k of Object.keys(o)) if (!for0.has(k)) { const v = o[k]; if (typeof v === "function") o[k] = Object.assign((...x) => { BRUKT.add(f); return v(...x); }, v); else Object.defineProperty(o, k, { get() { BRUKT.add(f); return v; }, enumerable: true, configurable: true }); } };
for (const f of fs.readdirSync(her("tegn")).filter(f => f.endsWith(".js")).sort()) try { const S = [F, BILDER, SIM].map(o => new Set(Object.keys(o))); last("tegn/" + f); [F, BILDER, SIM].forEach((o, i) => folg(o, S[i], f.slice(0, -3))); tegn["tegn/" + f.slice(0, -3)] = hash("tegn/" + f); } catch (e) { console.log(`(tegn/${f} kan ikke lastes: ${e.message})`); }
for (const f of fs.readdirSync(her("fag")).filter(f => f.endsWith(".js") && !ute(f)).sort()) { const n = f.slice(0, -3), for0 = FERDIGHETER.length; BRUKT.clear(); last("fag/" + f); vedLasting[n] = [...BRUKT]; filer[n] = hash("fag/" + f); FERDIGHETER.slice(for0).forEach(x => { fra[x.id] = n; }); }
for (const f of fs.readdirSync(her("plan")).filter(f => f.endsWith(".js") && !["maal.js", "indeks.js"].includes(f) && !ute(f))) last("plan/" + f);
brukPlanene(); for (const f of FERDIGHETER) { const l = vedLasting[fra[f.id]]; if (l.length) f.tegn = [...new Set([...(f.tegn || []), ...l])]; } for (const f of FERDIGHETER) for (const t of f.tegn || []) if (t !== "kart") { if (!tegn["tegn/" + t]) throw new Error(`${f.id}: tegn/${t}.js finnes ikke eller kan ikke lastes`); filer["tegn/" + t] = tegn["tegn/" + t]; }
const kap = [...new Set(FERDIGHETER.map(f => f.kap))];
const ferd = FERDIGHETER.map(f => { const mer = {}; for (const k of ["lang", "uprovd", "krever", "tegn"]) if (f[k]) mer[k] = f[k]; if (f.rask) mer.rask = 1; const per = f.per || (f.antall && f.antall < 5 ? f.antall : 0); if (per) mer.per = per; return [f.id, FAGLISTE.indexOf(f.fag), f.trinn, kap.indexOf(f.kap), f.kurs || "", f.navn, f.ikon, f.om, (f.maal || []).join(" "), fra[f.id], mer]; });
const planer = {}; for (const [k, p] of Object.entries(PLAN)) { const { kort, laere, ikke, uten, sett, mot, fag, trinn, deler } = p; planer[k] = { fag, trinn, kort, laere, ikke, uten, sett, mot, deler, kap: p.kap.map(x => ({ navn: x.navn, om: x.om, kurs: x.kurs })) }; }
const bokfil = her("bok/liste.js"), bok = process.argv.includes("--uten-bok") || !fs.existsSync(bokfil) ? [] : vm.runInNewContext(fs.readFileSync(bokfil, "utf8") + "\nBOKLISTE.flatMap(b => b.fag.map(f => b.trinn + '/' + f + '/' + (b.kurs || '')))");
const ut = `/* Laget av lag-indeks.js. Ikke rediger for hånd. ${ferd.length} ferdigheter. */\nlesIndeks({\nfiler: ${JSON.stringify(filer)},\nkap: ${JSON.stringify(kap)},\nferd: [\n${ferd.map(x => JSON.stringify(x)).join(",\n")}\n],\nplaner: ${JSON.stringify(planer)},\nmaalsett: ${JSON.stringify(MAALSETT)},\nbok: ${JSON.stringify(bok)}\n});\n`;
const mal = her("plan/indeks.js"), gammel = fs.existsSync(mal) ? fs.readFileSync(mal, "utf8") : "";
if (process.argv.includes("--sjekk")) { console.log(gammel === ut ? "Indeksen er i orden." : "Indeksen er for gammel: kjør node skolen/lag-indeks.js"); process.exitCode = gammel === ut ? 0 : 1; }
else {
  fs.writeFileSync(mal, ut); const v = crypto.createHash("sha1").update(ut).digest("hex").slice(0, 8); for (const h of ["index.html", "ov/index.html", "bok/index.html"].map(her)) fs.writeFileSync(h, fs.readFileSync(h, "utf8").replace(/plan\/indeks\.js\?v=\w+/, "plan/indeks.js?v=" + v));   // ny adresse, så nettleseren ikke bruker den gamle
  console.log(`${ferd.length} ferdigheter i ${Object.keys(filer).length} filer, ${Math.round(ut.length / 1000)} kB`); }
