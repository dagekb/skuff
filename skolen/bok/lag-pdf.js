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
    const start = Date.now(), b = last(id), html = `<!doctype html><html lang="nb" data-tema="lys"><head><meta charset="utf-8"><title>${esc(b.navn)}</title><link rel="stylesheet" href="${fil("css/stil.css")}"><link rel="stylesheet" href="${fil("bok/bok.css")}"><style>${F.stilark || ""}</style><style>${sider(b)}</style></head><body>${bokHele(b).replace('<main class="bok', `<main data-trinn="${b.trinn}" class="bok`)}</body></html>`;
    const tmp = path.join(ut, "." + id + ".html"), pdf = path.join(ut, id + ".pdf"); fs.writeFileSync(tmp, html);
    const s = await nett.newPage(); s.on("pageerror", e => { feil++; console.log("FEIL", e); }); await s.goto("file://" + tmp, { waitUntil: "load" }); await s.emulateMedia({ media: "print", reducedMotion: "reduce" }); await s.evaluate(() => document.fonts.ready);
    // Gjennomsiktige streker og flater blir ellers hvert sitt lag i PDF-en (over 25 000 i en bok for de yngste). Med gjennomsiktigheten i selve fargen blir filen mye mindre og raskere å bla i, og ser lik ut
    await s.evaluate(() => { const FORM = "path,ellipse,circle,rect,line,polyline,polygon"; document.querySelectorAll("svg g[opacity]").forEach(g => { if (g.children.length === 1 && g.firstElementChild.matches(FORM) && !g.hasAttribute("filter") && !g.hasAttribute("mask")) { const e = g.firstElementChild; e.setAttribute("opacity", (e.getAttribute("opacity") ?? 1) * g.getAttribute("opacity")); g.removeAttribute("opacity"); } });
      document.querySelectorAll(FORM.split(",").map(x => `svg ${x}[opacity]`).join(",")).forEach(e => { const o = +e.getAttribute("opacity"), c = getComputedStyle(e); if (!(o < 1) || +c.opacity !== o && Math.abs(c.opacity - o) > .001 || c.filter !== "none" || c.mask !== "none" && c.maskImage !== "none") return; const f = c.fill !== "none", k = c.stroke !== "none" && parseFloat(c.strokeWidth) > 0; if (f && k || /url/.test(f ? c.fill : c.stroke)) return;   // fargeoverganger mister gjennomsiktigheten i PDF-en og må ha eget lag
        if (k) e.style.strokeOpacity = c.strokeOpacity * o; else e.style.fillOpacity = c.fillOpacity * o; e.removeAttribute("opacity"); }); });
    // Tegningene som beveger seg, stoppes alltid i samme øyeblikk (da motoren, gassen og bølgene vises tydelig), så PDF-en blir lik hver gang
    await s.evaluate(() => document.querySelectorAll("svg").forEach(e => { if (e.querySelector("animate,animateMotion,animateTransform")) { e.pauseAnimations(); e.setCurrentTime(2.4); } }));
    // En tabell som er litt for bred for spalten sin (målt i bredden på arket, 172 mm), settes litt mindre, ellers blir kanten kuttet
    const vindu = s.viewportSize(); await s.setViewportSize({ width: 650, height: 900 });
    await s.evaluate(() => document.querySelectorAll(".bok .ftabb").forEach(e => { const t = e.firstElementChild; for (let k = .96; k > .75 && t.offsetWidth > e.clientWidth + 1; k -= .04) t.style.fontSize = k + "em"; })); await s.setViewportSize(vindu);
    const sett = () => s.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true, tagged: true, outline: false });
    const py = (...a) => JSON.parse(execFileSync("python3", ["-I", path.join(__dirname, "pdf.py"), a[0], pdf, ...a.slice(1).map(String)], { maxBuffer: 1 << 26 }).toString());
    const antallSider = () => parseInt(/Pages:\s+(\d+)/.exec(execFileSync("pdfinfo", [pdf]).toString())[1], 10);
    await sett();
    // Av og til flytter Chrome alle oppgavene til et delkapittel til neste side, enda det er god plass. Da hjelper det å dele lista der de brede oppgavene står
    if (bokStil(b) !== "lek") for (let runde = 0, provd = new Set(); runde < 3; runde++) { const for0 = antallSider(), hopp = py("hopp"), l = Object.keys(hopp).filter(k => hopp[k] > .42 && !provd.has(k)); if (!l.length) break; l.forEach(k => provd.add(k));
      await s.evaluate(([id, l]) => l.forEach(k => { const o = document.querySelector(`[id="${id}-${k}"] .b-oppgaver>.b-spalter`); if (!o) return; const d = document.createElement("div"); d.className = "b-delt"; let n = null; [...o.children].forEach(li => { const br = li.classList.contains("bred"); if (!n || br || n.dataset.b) { n = document.createElement("ol"); n.className = "b-opgl" + (br ? "" : " b-spalter"); if (br) n.dataset.b = 1; d.append(n); } n.append(li.cloneNode(true)); }); o.replaceWith(d); d.gammel = o; }), [id, l]);
      await sett(); const etter = py("hopp"), angre = antallSider() > for0 ? l : l.filter(k => etter[k] > .42); if (angre.length) { await s.evaluate(([id, l]) => l.forEach(k => { const d = document.querySelector(`[id="${id}-${k}"] .b-delt`); if (d) d.replaceWith(d.gammel); }), [id, angre]); await sett(); } }
    // Står bare overskriften igjen på siden, settes akkurat de oppgavene litt mindre, så de får plass sammen med den
    if (bokStil(b) !== "lek") for (const grad of [.96, .92, .88]) { const hopp = py("hopp"), l = Object.keys(hopp).filter(k => hopp[k] === 1); if (!l.length) break;
      await s.evaluate(([id, l, g]) => l.forEach(k => { const o = document.querySelector(`[id="${id}-${k}"] .b-oppgaver`); if (o) o.style.zoom = g; }), [id, l, grad]); await sett(); }
    let steder = py("steder");
    // Havner bare noen få linjer av fasiten, ordlista eller målene på en egen side, settes delen litt mindre, så siden forsvinner. Hjelper det ikke, blir skriften som før. Baksiden er den siste siden
    const strammet = new Map(); for (const grad of [.965, .93, .895, .86, 0]) { const antall = antallSider(), D = ["fasit", "ord", "maal"].filter(k => steder[`${id}-${k}`]), siste = D.map((k, i) => [k, steder[`${id}-${k}`], (D[i + 1] ? steder[`${id}-${D[i + 1]}`] : antall) - 1]).filter(x => x[2] > x[1]);
      const tomt = siste.length ? py("tomt", ...siste.map(x => x[2])) : {}, stram = siste.filter(x => tomt[x[2]] > .7).map(x => x[0]).filter(k => grad === .86 ? k === "maal" : grad || strammet.has(k)); if (!stram.length) { if (grad === .86) continue; break; } stram.forEach(k => strammet.set(k, grad));
      await s.evaluate(([id, l, g]) => l.forEach(k => { document.getElementById(`${id}-${k}`).style.zoom = g || ""; }), [id, stram, grad]); await sett(); steder = py("steder"); }
    const uten = await s.evaluate(st => { const u = []; document.querySelectorAll("[data-side]").forEach(e => { const n = st[e.dataset.side]; if (n) e.textContent = n; else u.push(e.dataset.side); }); return u; }, steder); if (uten.length) { feil++; console.log("Uten sidetall:", uten.join(", ")); }
    const bredde = py("bredde"); if (bredde > 653) { feil++; console.log(`For bredt: noe er ${bredde} px bredt, og arket er 652. Da krymper Chrome hele boka ${Math.round((1 - 652 / bredde) * 1000) / 10} %`); }
    await sett(); const merker = bokKap(b).flatMap((K, i) => [[0, `${i + 1} ${K.navn}`, `${id}-${i + 1}`], ...K.del.map((d, j) => [1, `${i + 1}${"ABCDEFGHIJKLMNOPQRSTUVWXYZ"[j]} ${d.navn}`, `${id}-${i + 1}${"ABCDEFGHIJKLMNOPQRSTUVWXYZ"[j]}`])]).concat([[0, "Fasit", id + "-fasit"], [0, "Ordliste", id + "-ord"], [0, "Kompetansemålene", id + "-maal"]]).map(([n, t, s]) => [n, t.replace(/\*\*/g, ""), s]);
    const info = execFileSync("python3", ["-I", path.join(__dirname, "pdf.py"), "ferdig", pdf], { input: JSON.stringify({ tittel: b.navn, fag: bokFagnavn(b), merker }) }).toString().trim(); if (ferdig) { await s.emulateMedia({ media: "screen" }); await s.setViewportSize({ width: 840, height: 1200 }); await s.addStyleTag({ content: ".b-cover .b-forside{width:840px!important;height:1188px!important}" }); const png = path.join(ut, "." + id + ".png"); await s.locator(".b-cover .b-forside").screenshot({ path: png }); fs.mkdirSync(path.join(__dirname, "forsider"), { recursive: true }); execFileSync("python3", ["-I", path.join(__dirname, "pdf.py"), "forside", png, path.join(__dirname, "forsider", id + ".webp")]); fs.unlinkSync(png);
      const j = path.join(__dirname, "pdf.json"), t = fs.existsSync(j) ? JSON.parse(fs.readFileSync(j, "utf8")) : {}; t[id] = { sider: parseInt(info, 10), kb: Math.round(fs.statSync(pdf).size / 1024) }; fs.writeFileSync(j, JSON.stringify(Object.fromEntries(Object.entries(t).sort()), null, 0).replace(/},/g, "},\n") + "\n"); }
    await s.close(); fs.unlinkSync(tmp);
    console.log(`${id}: ${info}, ${Math.round(fs.statSync(pdf).size / 1024)} kB, ${((Date.now() - start) / 1000).toFixed(1)} s`);
  }
  await nett.close(); process.exit(feil ? 1 : 0);
})();
