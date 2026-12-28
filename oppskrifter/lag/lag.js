/* ============================================================
   Lager bildene til Barnas kokebok (WebP i ../bilder/). Kjøres her, aldri av siden.

     node oppskrifter/lag/lag.js                 alle bildene
     node oppskrifter/lag/lag.js pizza taco      bare disse oppskriftene
     node oppskrifter/lag/lag.js --varer         bare de små bildene av varer og redskaper
     --ark <fil.png>   ett oversiktsbilde til å se over i stedet for filene i bilder/
     --bare hoved|steg

   Trenger Playwright: NODE_PATH=$(npm root -g). Tegningene står i retter.js, scener.js og steg.js, og innholdet i ../js/oppskrifter.js.
   ============================================================ */
const fs = require("fs"), path = require("path"), http = require("http"), { chromium } = require("playwright");
const ROT = path.join(__dirname, "../.."), UT = path.join(__dirname, "../bilder"), arg = process.argv.slice(2), flagg = n => { const i = arg.indexOf("--" + n); return i < 0 ? null : arg.splice(i, 2)[1]; };
const ark = flagg("ark"), bare = flagg("bare"), kol = +(flagg("kol") || 4), nr = flagg("nr"); const varer = arg.includes("--varer"), valgt = arg.filter(a => !a.startsWith("--"));
// Innmaten i tegnefilene til Skolen gjøres tilgjengelig: MATV("skaal") og KJOV("kar") gir funksjonene som ellers er skjult i filen
const inn = (fil, navn) => { const s = fs.readFileSync(path.join(ROT, "skolen/tegn", fil), "utf8"), i = s.lastIndexOf("})();"); return s.slice(0, i) + `window.${navn} = q => eval(q);\n` + s.slice(i); };
const tj = http.createServer((q, r) => {
  const u = q.url.split("?")[0]; if (u === "/") { r.setHeader("content-type", "text/html"); return r.end("<!doctype html><meta charset=utf-8><body>"); }
  r.setHeader("content-type", "text/javascript"); if (u === "/mat.js") return r.end(inn("mat.js", "MATV")); if (u === "/kjokken.js") return r.end(inn("kjokken.js", "KJOV"));
  fs.readFile(path.join(ROT, u), (e, d) => { r.statusCode = e ? 404 : 200; r.end(d || ""); });
});
(async () => {
  await new Promise(k => tj.listen(0, k)); const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1700, height: 1200 } }), feil = [];
  p.on("pageerror", e => feil.push(e.message)); await p.goto(`http://localhost:${tj.address().port}/`);
  for (const f of ["/skolen/js/kjerne.js", "/skolen/js/figurer.js", "/skolen/js/bilde.js", "/skolen/js/sim.js", "/mat.js", "/kjokken.js", "/skolen/tegn/folk.js", "/oppskrifter/js/varer.js", "/oppskrifter/js/oppskrifter.js", "/oppskrifter/lag/scener.js", "/oppskrifter/lag/retter.js", "/oppskrifter/lag/steg.js"]) if (!f.startsWith("/oppskrifter") || fs.existsSync(path.join(ROT, f))) await p.addScriptTag({ url: f });
  const jobber = await p.evaluate(([valgt, varer, bare, nr]) => {
    window.JOBB = []; const ut = [], forside = valgt.includes("forside"), legg = (navn, b, hh, f, q) => { JOBB.push(f); ut.push({ navn, b, hh, q }); };
    valgt = valgt.filter(v => v !== "forside");
    if (forside || (!valgt.length && !varer && !bare)) legg("forside", 1600, 660, () => SCENE.forside(), .86), legg("klar", 880, 880, () => STEG.klar(), .84); if (forside && !valgt.length) return ut;
    if (!varer) for (const o of OPPSKRIFTER) { if (valgt.length && !valgt.includes(o.id)) continue; if (bare !== "steg") { legg(o.id, 1600, 1040, () => SCENE.hoved(o.bilde), .84); legg(o.id + "-l", 640, 416, () => SCENE.hoved(o.bilde), .82); } if (bare !== "hoved") o.steg.forEach((s, i) => { if (!nr || +nr === i + 1) legg(`${o.id}-${i + 1}`, 880, 660, () => STEG.lag(s.b, o.id + i, o.bilde.rom, !s.v), .82); }); }
    if (varer || (!valgt.length && !bare)) for (const [id, f] of Object.entries(STEG.varer())) legg("v/" + id, 192, 160, f, .86);
    return ut;
  }, [valgt, varer, bare, nr]);
  // SVG -> lerret -> WebP
  await p.evaluate(() => { window.LAG = async (i, b, hh, q) => { const s = JOBB[i](), u = URL.createObjectURL(new Blob([s], { type: "image/svg+xml" })), im = new Image(); await new Promise((ok, nei) => { im.onload = ok; im.onerror = () => nei(new Error("Ugyldig SVG")); im.src = u; }); const c = document.createElement("canvas"); c.width = b; c.height = hh; c.getContext("2d").drawImage(im, 0, 0, b, hh); URL.revokeObjectURL(u); return c.toDataURL("image/webp", q); }; });
  const t0 = Date.now(); let sum = 0; const bilder = [];
  for (const [i, j] of jobber.entries()) { if (ark && j.navn.endsWith("-l")) continue; let d; try { d = await p.evaluate(([i, b, hh, q]) => LAG(i, b, hh, q), [i, ark ? j.b / 2 : j.b, ark ? j.hh / 2 : j.hh, j.q]); } catch (e) { feil.push(j.navn + ": " + e.message.split("\n")[0]); continue; } if (ark) { bilder.push([j.navn, d]); continue; } const f = path.join(UT, j.navn + ".webp"); fs.mkdirSync(path.dirname(f), { recursive: true }); const bf = Buffer.from(d.split(",")[1], "base64"); fs.writeFileSync(f, bf); sum += bf.length; }
  if (ark) { await p.setContent(`<body style="margin:0;background:#888;font:700 15px sans-serif;display:grid;grid-template-columns:repeat(${kol},1fr);gap:6px;padding:6px">${bilder.map(([n, d]) => `<div style="position:relative"><img src="${d}" style="width:100%;display:block"><b style="position:absolute;left:4px;top:4px;background:#fffc;padding:0 5px">${n}</b></div>`).join("")}`); await p.waitForTimeout(300); await p.screenshot({ path: ark, fullPage: true }); }
  else console.log(`${jobber.length} bilder, ${(sum / 1e6).toFixed(2)} MB`); console.log(((Date.now() - t0) / 1000).toFixed(1) + " s"); if (feil.length) { console.log("FEIL:\n" + [...new Set(feil)].join("\n")); process.exitCode = 1; }
  await b.close(); tj.close();
})();
