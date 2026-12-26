/* Lager js/navnute.js: hvilke navn i illustrasjonene som står utenfor tegningen, rett på siden. De må følge temaet, ellers er de vanskelige å lese i mørkt tema.
   Kjøres når det er laget nye bilder i tegn/:  node skolen/lag-navnute.js */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), R = __dirname, les = f => fs.readFileSync(path.join(R, f), "utf8");
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 420, height: 600 } }); await p.setContent("<!doctype html><body style='margin:0;background:transparent'><canvas></canvas>");
  // Alle filene i ett skript, så «const» i den ene er synlig i de andre
  const ov = les("ov/index.html"), js = [...ov.matchAll(/src="\.\.\/js\/([a-z]+)\.js/g)].map(m => m[1]), til = js.indexOf("sim") + 1;
  await p.addScriptTag({ content: js.slice(0, til).filter(f => f !== "navnute").map(f => les(`js/${f}.js`)).join("\n;\n") + "\n;window.BILDER=BILDER;window.F=F;window.navneplass=navneplass;window.bilde=bilde;" });
  for (const f of fs.readdirSync(R + "/tegn").filter(x => x.endsWith(".js"))) await p.addScriptTag({ content: les("tegn/" + f) });
  const ut = await p.evaluate(async () => {
    const ut = {}, c = document.querySelector("canvas"), g = c.getContext("2d", { willReadFrequently: true });
    for (const B of Object.values(BILDER)) {
      if (B.bunn || B.ute || !Object.keys(B.deler).length) continue; const d = document.createElement("div"); d.innerHTML = F.bilde(B.id, { anim: false }); const s = d.querySelector("svg"); s.setAttribute("xmlns", "http://www.w3.org/2000/svg"); s.setAttribute("viewBox", `0 0 ${B.b} ${B.h}`); s.setAttribute("width", B.b); s.setAttribute("height", B.h); s.removeAttribute("style"); s.removeAttribute("class");
      const i = new Image(); i.src = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(s)], { type: "image/svg+xml" })); await i.decode(); c.width = B.b; c.height = B.h; g.clearRect(0, 0, B.b, B.h); g.drawImage(i, 0, 0, B.b, B.h);
      const l = Object.keys(B.deler).filter(k => { const n = navneplass(B, k), x = Math.max(0, Math.floor(n.x0)), y = Math.max(0, Math.floor(n.y0)), q = g.getImageData(x, y, Math.max(1, Math.min(B.b - x, Math.ceil(n.x1 - x))), Math.max(1, Math.min(B.h - y, Math.ceil(n.y1 - y)))).data; let t = 0; for (let j = 3; j < q.length; j += 4) if (q[j] > 90) t++; return t / (q.length / 4) < .3; });
      if (l.length) ut[B.id] = l.length === Object.keys(B.deler).length ? 1 : l.join(" ");
    } return ut;
  });
  await b.close(); fs.writeFileSync(R + "/js/navnute.js", "// Laget av lag-navnute.js. Navn i illustrasjonene som står rett på siden og følger temaet (1 = alle navnene i bildet)\nconst NAVNUTE = " + JSON.stringify(ut).replace(/"([a-z_0-9]+)":/g, "$1:") + ";\n"); console.log(Object.keys(ut).length + " bilder har navn utenfor tegningen.");
})();
