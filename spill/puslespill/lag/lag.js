// Tegner bildene til puslespillet:  node spill/puslespill/lag/lag.js [id,id] [--prove <mappe>]
//   uten id: alle. Med --prove lagres bare PNG i mappen (1200 x 900), ellers bilder/<id>.webp (2000 x 1500), <id>-liten.webp (480 x 360) og liste.js.
const fs = require("fs"), path = require("path"), { chromium } = require("playwright"), { BILDER } = require("./hjelp.js");
fs.readdirSync(__dirname).filter(f => /^bilder-.*\.js$/.test(f)).sort().forEach(f => { try { require("./" + f); } catch (e) { console.log(f, e.message); process.exitCode = 1; } });
const arg = process.argv.slice(2), pi = arg.indexOf("--prove"), prove = pi >= 0 ? arg.splice(pi, 2)[1] : null, ider = (arg[0] || "").split(",").filter(Boolean), UT = path.join(__dirname, "../bilder");
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  for (const o of BILDER.filter(o => !ider.length || ider.includes(o.id))) { const inn = o.tegn(), svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="2000" height="1500">${inn}</svg>`;
    if (/NaN|undefined/.test(svg)) { console.log(o.id, "har NaN eller undefined i tegningen"); process.exitCode = 1; }
    const r = await p.evaluate(async ([svg, prove]) => { const i = new Image(); i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); try { await i.decode(); } catch (e) { return null; }
      const lag = (w, h, t, q) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(i, 0, 0, w, h); return c.toDataURL(t, q).split(",")[1]; }; return prove ? [lag(1200, 900, "image/png")] : [lag(2000, 1500, "image/webp", .86), lag(480, 360, "image/webp", .82)]; }, [svg, !!prove]);
    if (!r) { console.log(o.id, "er ikke gyldig SVG"); process.exitCode = 1; continue; }
    if (prove) { fs.mkdirSync(prove, { recursive: true }); fs.writeFileSync(path.join(prove, o.id + ".png"), Buffer.from(r[0], "base64")); console.log(o.id, Math.round(svg.length / 1024) + " kB SVG"); }
    else { r.forEach((d, k) => fs.writeFileSync(path.join(UT, o.id + (k ? "-liten" : "") + ".webp"), Buffer.from(d, "base64"))); console.log(o.id, Math.round(r[0].length * .75 / 1024) + " kB"); } }
  await b.close(); if (!prove) fs.writeFileSync(path.join(UT, "liste.js"), "// Laget av lag/lag.js\nconst BILDELISTE = " + JSON.stringify(BILDER.filter(o => fs.existsSync(path.join(UT, o.id + ".webp"))).map(o => [o.id, o.navn, o.gruppe]), null, 0).replace(/\],/g, "],\n  ") + ";\n");
})();
