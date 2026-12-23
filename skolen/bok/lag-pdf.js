/* Setter lærebøkene som PDF: node skolen/bok/lag-pdf.js <mappe> <bok-id> [<bok-id> …] [--ferdig]
   --ferdig skriver også sidetall og størrelse i pdf.json og forsiden i forsider/ (brukes før publisering, sammen med lag-liste.js).
   Trenger Playwright (Chromium) og python3 med pypdf, pillow og helst pikepdf (som gjør filene mye mindre). Siden settes to ganger: første gang for å finne sidetallene til innholdslista. */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process"), { chromium } = require("playwright"), last = require("./last");
const ferdig = process.argv.includes("--ferdig"), [ut, ...ider] = process.argv.slice(2).filter(x => x !== "--ferdig"), ROT = path.join(__dirname, ".."), fil = p => "file://" + path.join(ROT, p);
const esc = s => String(s).replace(/\*\*/g, "").replace(/\\/g, "\\\\").replace(/"/g, '\\"');
// Toppen av hver side: boka til venstre, kapitlet til høyre. Sidetallet nederst, ytterst på arket
const sider = b => { const hode = "font:600 8.2pt 'Schibsted Bok',sans-serif;color:#66666f", tall = "font:700 9.5pt 'Schibsted Bok',sans-serif;color:#33333b", K = bokKap(b);
  const s = (navn, hoyre) => `@page ${navn}:left{@top-left{content:"${esc(b.navn)}";${hode}}@bottom-left{content:counter(page);${tall}}}@page ${navn}:right{@top-right{content:"${esc(hoyre)}";${hode}}@bottom-right{content:counter(page);${tall}}}`;
  return s("rolig", b.navn) + K.map((k, i) => s("kap" + (i + 1), `${i + 1} ${k.navn}`)).join(""); };
(async () => {
  fs.mkdirSync(ut, { recursive: true }); const nett = await chromium.launch(); let feil = 0;
  for (const id of ider) {
    const start = Date.now(), b = last(id), html = `<!doctype html><html lang="nb" data-tema="lys"><head><meta charset="utf-8"><title>${esc(b.navn)}</title><link rel="stylesheet" href="${fil("css/stil.css")}"><link rel="stylesheet" href="${fil("bok/bok.css")}"><style>${sider(b)}</style></head><body>${bokHele(b).replace('<main class="bok', `<main data-trinn="${b.trinn}" class="bok`)}</body></html>`;
    const tmp = path.join(ut, "." + id + ".html"), pdf = path.join(ut, id + ".pdf"); fs.writeFileSync(tmp, html);
    const s = await nett.newPage(); s.on("pageerror", e => { feil++; console.log("FEIL", e); }); await s.goto("file://" + tmp, { waitUntil: "load" }); await s.emulateMedia({ media: "print", reducedMotion: "reduce" }); await s.evaluate(() => document.fonts.ready);
    // Gjennomsiktige streker og flater blir ellers hvert sitt lag i PDF-en (over 25 000 i en bok for de yngste). Med gjennomsiktigheten i selve fargen blir filen mye mindre og raskere å bla i, og ser lik ut
    await s.evaluate(() => { const FORM = "path,ellipse,circle,rect,line,polyline,polygon"; document.querySelectorAll("svg g[opacity]").forEach(g => { if (g.children.length === 1 && g.firstElementChild.matches(FORM) && !g.hasAttribute("filter") && !g.hasAttribute("mask")) { const e = g.firstElementChild; e.setAttribute("opacity", (e.getAttribute("opacity") ?? 1) * g.getAttribute("opacity")); g.removeAttribute("opacity"); } });
      document.querySelectorAll(FORM.split(",").map(x => `svg ${x}[opacity]`).join(",")).forEach(e => { const o = +e.getAttribute("opacity"), c = getComputedStyle(e); if (!(o < 1) || +c.opacity !== o && Math.abs(c.opacity - o) > .001 || c.filter !== "none" || c.mask !== "none" && c.maskImage !== "none") return; const f = c.fill !== "none", k = c.stroke !== "none" && parseFloat(c.strokeWidth) > 0; if (f && k || /url/.test(f ? c.fill : c.stroke)) return;   // fargeoverganger mister gjennomsiktigheten i PDF-en og må ha eget lag
        if (k) e.style.strokeOpacity = c.strokeOpacity * o; else e.style.fillOpacity = c.fillOpacity * o; e.removeAttribute("opacity"); }); });
    const sett = () => s.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true, tagged: true, outline: false });
    await sett(); const steder = JSON.parse(execFileSync("python3", ["-I", path.join(__dirname, "pdf.py"), "steder", pdf], { maxBuffer: 1 << 26 }).toString());
    const uten = await s.evaluate(st => { const u = []; document.querySelectorAll("[data-side]").forEach(e => { const n = st[e.dataset.side]; if (n) e.textContent = n; else u.push(e.dataset.side); }); return u; }, steder); if (uten.length) { feil++; console.log("Uten sidetall:", uten.join(", ")); }
    await sett(); const merker = bokKap(b).flatMap((K, i) => [[0, `${i + 1} ${K.navn}`, `${id}-${i + 1}`], ...K.del.map((d, j) => [1, `${i + 1}${"ABCDEFGHIJKLMNOPQRSTUVWXYZ"[j]} ${d.navn}`, `${id}-${i + 1}${"ABCDEFGHIJKLMNOPQRSTUVWXYZ"[j]}`])]).concat([[0, "Fasit", id + "-fasit"], [0, "Ordliste", id + "-ord"], [0, "Kompetansemålene", id + "-maal"]]).map(([n, t, s]) => [n, t.replace(/\*\*/g, ""), s]);
    const info = execFileSync("python3", ["-I", path.join(__dirname, "pdf.py"), "ferdig", pdf], { input: JSON.stringify({ tittel: b.navn, fag: bokFagnavn(b), merker }) }).toString().trim(); if (ferdig) { await s.emulateMedia({ media: "screen" }); await s.setViewportSize({ width: 840, height: 1200 }); await s.addStyleTag({ content: ".b-cover .b-forside{width:840px!important;height:1188px!important}" }); const png = path.join(ut, "." + id + ".png"); await s.locator(".b-cover .b-forside").screenshot({ path: png }); fs.mkdirSync(path.join(__dirname, "forsider"), { recursive: true }); execFileSync("python3", ["-I", path.join(__dirname, "pdf.py"), "forside", png, path.join(__dirname, "forsider", id + ".webp")]); fs.unlinkSync(png);
      const j = path.join(__dirname, "pdf.json"), t = fs.existsSync(j) ? JSON.parse(fs.readFileSync(j, "utf8")) : {}; t[id] = { sider: parseInt(info, 10), kb: Math.round(fs.statSync(pdf).size / 1024) }; fs.writeFileSync(j, JSON.stringify(Object.fromEntries(Object.entries(t).sort()), null, 0).replace(/},/g, "},\n") + "\n"); }
    await s.close(); fs.unlinkSync(tmp);
    console.log(`${id}: ${info}, ${Math.round(fs.statSync(pdf).size / 1024)} kB, ${((Date.now() - start) / 1000).toFixed(1)} s`);
  }
  await nett.close(); process.exit(feil ? 1 : 0);
})();
