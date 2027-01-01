// Prøver Let i bildet i ekte nettlesere. Trenger sidene på port 8098 og playwright i NODE_PATH.
//   node spill/let/test.js [http://localhost:8098]
//   node spill/let/test.js ark <mappe>   lager ett bilde per tegning med alle tingene, alle gjemmestedene og alle feilene tegnet inn
const fs = require("fs"), path = require("path"), { chromium } = require("playwright"), arg = process.argv.slice(2), ark = arg[0] === "ark" ? arg[1] : null, U = ((!ark && arg[0]) || "http://localhost:8098") + "/spill/let/";
const PIN = /HASH = "([0-9a-f]+)"/.exec(fs.readFileSync(path.join(__dirname, "../../pinmur.js"), "utf8"))[1], BILDER = require("./js/bilder.js"), FEIL = require("./js/feil.js"), SK = [[1180, 820], [820, 1180], [390, 844], [844, 390], [360, 640], [1440, 900]];
let n = 0, feil = 0;
const ok = (v, t) => { n++; if (!v) { feil++; console.log("  FEIL: " + t); } return v; };

async function alt() {
  const br = await chromium.launch();
  const ny = async (w, h, hash) => {
    const c = await br.newContext({ viewport: { width: w, height: h }, hasTouch: true }); await c.addInitScript(p => localStorage.setItem("skuff_pin", p), PIN); await c.route(/fonts\.g/, r => r.abort());
    const p = await c.newPage(); p.on("pageerror", e => ok(false, hash + " på siden: " + e.message)); p.on("requestfailed", r => /localhost:8098/.test(r.url()) && !/ERR_ABORTED/.test(r.failure().errorText) && ok(false, "mangler " + r.url())); await p.goto(U + hash); return p;
  };
  if (ark) {
    const p = await ny(1200, 900, ""); for (const b of BILDER) {
      await p.evaluate(({ b, F }) => { document.body.innerHTML = `<div style="position:fixed;inset:0;z-index:99;background:#fff"><img src="/spill/puslespill/bilder/${b.id}.webp" style="position:absolute;width:1200px;height:900px"><svg viewBox="0 0 1200 900" style="position:absolute;inset:0;width:1200px;height:900px">${b.mus.map(([x, y], i) => `<g transform="translate(${x} ${y})">${mus(MUS[i % 5], b.vann)}</g>`).join("")}<g fill="none" stroke-width="2.5">${b.ting.map(([navn, f], i) => f.map(q => `<ellipse cx="${q[0]}" cy="${q[1]}" rx="${q[2]}" ry="${q[3]}" stroke="hsl(${i * 47} 100% 50%)"/><text x="${q[0]}" y="${q[1] - q[3] - 3}" text-anchor="middle" font-size="13" font-weight="bold" fill="#000" stroke="#fff" stroke-width="3" paint-order="stroke">${navn}</text>`).join("")).join("")}</g>${F.map(([x, y, w, h], i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#000" stroke-dasharray="4 4"/>`).join("")}</svg></div>`; return Promise.all([...document.images].map(i => i.decode())); }, { b, F: FEIL[b.id] });
      await p.screenshot({ path: path.join(ark, "ark-" + b.id + ".png") });
    } await br.close(); return;
  }
  // Tallene: alt er inne i bildet, nok å lete etter, og filene finnes
  for (const b of BILDER) {
    ok(b.ting.length >= 8 && b.ting.filter(t => t[1].length > 1 && !t[2]).length >= 1, b.id + ": for få ting"); ok(new Set(b.ting.map(t => t[0])).size === b.ting.length, b.id + ": samme navn to ganger");
    for (const [navn, felt] of b.ting) for (const [x, y, rx, ry] of felt) ok(x - rx > -40 && x + rx < 1240 && y - ry > -40 && y + ry < 940 && rx >= 12 && ry >= 10, `${b.id}: ${navn} er utenfor`);
    ok(b.mus.length >= 10 && b.mus.every(([x, y]) => x >= 15 && x <= 1185 && y >= 40 && y <= 895), b.id + ": gjemmestedene"); ok(FEIL[b.id].length >= 7, b.id + ": for få feil"); FEIL[b.id].forEach((f, i) => ok(fs.existsSync(path.join(__dirname, `feil/${b.id}-${i}.webp`)) && f[2] > 20 && f[3] > 20, `${b.id}: feil ${i}`));
  }
  const filer = fs.readdirSync(path.join(__dirname, "feil")); ok(filer.length === Object.values(FEIL).reduce((a, f) => a + f.length, 0), "filer som ikke er i bruk");

  const sted = (p, x, y, r = 0) => p.evaluate(([x, y, r]) => { const q = U.ruter[r].getBoundingClientRect(), c = U.ruter[r]; return [q.left + c.clientLeft + U.x + x * U.k, q.top + c.clientTop + U.y + y * U.k, q.left, q.top, q.right, q.bottom]; }, [x, y, r]);
  const trykk = async (p, x, y, r = 0) => { await p.evaluate(([x, y]) => { const { w, h } = maal(); if (U.k > helt() * 1.02) sett(U.k, w / 2 - x * U.k, h / 2 - y * U.k); }, [x, y]); const s = await sted(p, x, y, r); await p.mouse.click(s[0], s[1]); return s; };
  const klar = p => p.waitForFunction(() => G && U.ruter.length && [...document.images].every(i => i.complete));
  // Ingenting stikker ut, alt er stort nok, og bildet får mesteparten av skjermen
  const oppsett = async (p, navn) => { const s = await p.evaluate(() => { const R = e => e.getBoundingClientRect(), T = [...document.querySelectorAll(".ting,.sm-topp .rk")].map(R).filter(q => q.width), r = U.ruter.map(R), k = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1, t = [...document.querySelectorAll(".ting")].map(R); return { ute: [...T, ...r].filter(q => q.bottom > innerHeight + 1 || q.right > innerWidth + 1 || q.left < -1 || q.top < -1).length, liten: Math.min(...T.map(q => Math.min(q.width, q.height))), rull: document.documentElement.scrollHeight - innerHeight, midt: $("midt").scrollWidth - $("midt").parentNode.clientWidth, over: t.filter((a, i) => t.some((b, j) => j > i && k(a, b)) || r.some(q => k(a, q))).length, andel: r.reduce((a, q) => a + q.width * q.height, 0) / innerWidth / innerHeight }; }); ok(!s.ute && s.liten >= 38 && s.rull <= 1 && s.midt <= 1 && !s.over && s.andel > .45, `${navn}: ${JSON.stringify(s)}`); };

  // Alle tre måtene på alle bildene, fordelt på skjermene. Hver ting finnes med et ekte trykk.
  const jobber = BILDER.flatMap((b, i) => ["finn", "mus", "feil"].map((m, j) => ({ b, m, sk: SK[(i + j * 2) % SK.length] })));
  await Promise.all([0, 1, 2, 3, 4, 5].map(async nr => {
    for (const { b, m, sk } of jobber.filter((_, i) => i % 6 === nr)) {
      const navn = `${b.id}/${m} ${sk}`, p = await ny(...sk, `#${b.id}/${m}`); await klar(p); await oppsett(p, navn); const maal = await p.evaluate(() => G.maal); ok(maal.length === (m === "finn" ? 6 : 5), navn + ": antall");
      if (m === "feil") ok(await p.evaluate(() => { const L = [...document.querySelectorAll(".lapp")]; return L.length === 5 && L.every(i => i.naturalWidth > 20) && U.ruter.every(r => r.querySelectorAll(".lapp").length >= 2); }), navn + ": fem endringer, på begge bildene");
      const bom = await p.evaluate(() => { for (let k = 0; k < 400; k++) { const x = 60 + Math.random() * 1080, y = 60 + Math.random() * 780; if (!G.maal.some(o => o.felt.some(q => inni(x, y, q.f, 60)))) return [x, y]; } return null; }); if (bom) { await trykk(p, ...bom); ok(await p.evaluate(() => igjen().length === G.maal.length && !!document.querySelector(".bom")), navn + ": bom er ufarlig"); }
      for (let i = 0; i < maal.length; i++) for (const q of maal[i].felt) { if (await p.evaluate(i => ferdigMed(G.maal[i]), i)) break; if (m === "finn") await p.evaluate(i => { G.na = i; }, i); const r = m === "feil" ? i % 2 : 0, f0 = await p.evaluate(() => G.maal.reduce((a, o) => a + o.felt.filter(z => z.funnet).length, 0)); await trykk(p, q.f[0], q.f[1], r); if (maal[i].felt.length > 1 && maal[i].flere) { const f1 = await p.evaluate(() => G.maal.reduce((a, o) => a + o.felt.filter(z => z.funnet).length, 0)); ok(f1 === f0 + 1, `${navn}: ${maal[i].navn} på ${q.f} (${f0} -> ${f1})`); } }
      ok(await p.evaluate(() => !igjen().length), navn + ": alt ble funnet ved å trykke på det: " + await p.evaluate(() => igjen().map(o => o.navn || o.i).join(", ")));
      await p.waitForSelector(".sm-ferdig", { timeout: 6000 }); ok((await p.$$(".sm-merker .stj:not(.tom)")).length === 3, navn + ": tre stjerner uten hjelp"); ok(await p.evaluate(id => JSON.parse(localStorage["skuff-let-v1"]).s[id], b.id + "-" + m) === 3, navn + ": lagret"); await p.context().close();
    }
  }));

  // Flytte, forstørre og lyspæra
  await Promise.all([(async () => {
    const p = await ny(390, 844, "#tivoli/finn"); await klar(p); await p.waitForFunction(() => U.k > helt() * 1.3, null, { timeout: 5000 }); await p.waitForTimeout(950); ok(await p.evaluate(() => !document.querySelector(".pil.h").hidden && !document.querySelector(".pil.v").hidden), "piler når bildet er større enn ruta");
    const x0 = await p.evaluate(() => U.x), r = await p.evaluate(() => { const q = U.ruter[0].getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }); await p.mouse.move(...r); await p.mouse.down(); await p.mouse.move(r[0] - 60, r[1], { steps: 6 }); await p.mouse.up(); const x1 = await p.evaluate(() => U.x); ok(x1 < x0 - 40, "dra flytter bildet"); ok(await p.evaluate(() => !document.querySelector(".bom") && igjen().length === 6), "å dra er ikke et trykk");
    await p.evaluate(() => document.querySelector(".pil.h").click()); await p.waitForTimeout(500); ok(await p.evaluate(() => U.x) < x1 - 40, "pila flytter"); await p.evaluate(() => $("z-ut").click()); await p.waitForTimeout(400); await p.evaluate(() => $("z-ut").click()); await p.waitForTimeout(400); await p.evaluate(() => $("z-ut").click()); await p.waitForTimeout(400); ok(await p.evaluate(() => Math.abs(U.k - helt()) < .01 && $("z-ut").disabled), "hele bildet igjen"); await p.mouse.move(...r); await p.mouse.wheel(0, -500); ok(await p.evaluate(() => U.k > helt() * 1.5), "rullehjulet forstørrer");
    // To fingre
    await p.evaluate(() => { sett(helt(), 0, 0); const r = U.ruter[0], q = r.getBoundingClientRect(), E = (t, id, x, y) => r.dispatchEvent(new PointerEvent(t, { pointerId: id, clientX: q.left + x, clientY: q.top + y, bubbles: true, button: t === "pointermove" ? -1 : 0 })); E("pointerdown", 11, 150, 200); E("pointerdown", 12, 200, 200); for (let i = 1; i <= 10; i++) { E("pointermove", 11, 150 - i * 6, 200); E("pointermove", 12, 200 + i * 6, 200); } E("pointerup", 11, 90, 200); E("pointerup", 12, 260, 200); }); ok(await p.evaluate(() => U.k > helt() * 2 && !P.size && igjen().length === 6), "klyping forstørrer og er ikke et trykk");
    for (let i = 0; i < 20 && await p.evaluate(() => !!igjen().length); i++) { const q = await p.evaluate(() => { $("k-hjelp").click(); $("k-hjelp").click(); const e = document.querySelector(".hint:not(.stor) ellipse"); return e && [+e.getAttribute("cx"), +e.getAttribute("cy")]; }); if (!ok(q, "lyspæra viser stedet")) break; await p.waitForTimeout(480); const s = await sted(p, ...q); ok(s[0] > s[2] && s[0] < s[4] && s[1] > s[3] && s[1] < s[5], "stedet er synlig: " + s.map(Math.round)); const f = await p.evaluate(() => igjen().reduce((a, o) => a + o.felt.filter(z => !z.funnet).length, 0)); await p.mouse.click(s[0], s[1]); ok(await p.evaluate(() => igjen().reduce((a, o) => a + o.felt.filter(z => !z.funnet).length, 0)) < f, "lyspæra førte fram"); }
    await p.waitForSelector(".sm-ferdig"); ok((await p.$$(".sm-merker .stj:not(.tom)")).length === 1, "én stjerne med mye hjelp"); await p.evaluate(() => document.querySelector('[data-k="neste"]').click()); await p.waitForFunction(() => G && G.b.id === "bursdag" && G.maate === "finn"); ok(true, "neste bilde"); await p.context().close();
  })(), (async () => {
    const p = await ny(1180, 820, ""); await p.waitForSelector(".bilde"); ok((await p.$$(".bilde")).length === BILDER.length, "alle bildene"); await p.click(".bilde"); await p.waitForSelector(".maater"); ok((await p.$$(".maater a")).length === 3, "tre måter"); await p.click(".maater a"); await klar(p); await p.click(".ting:nth-child(4)"); ok(await p.evaluate(() => G.na) === 3 && /^Finn /.test(await p.textContent("#midt")), "velger hva man leter etter"); await p.setViewportSize({ width: 820, height: 1180 }); await p.waitForTimeout(200); await oppsett(p, "etter at iPaden er snudd"); await p.goBack(); await p.waitForSelector(".maater"); ok(await p.evaluate(() => G === null), "tilbake"); await p.context().close();
  })(), ...SK.map(async s => { const p = await ny(...s, ""); await p.waitForSelector(".bilde"); ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "velge " + s); await p.evaluate(() => { location.hash = "slott"; }); await p.waitForSelector(".maater"); ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "måter " + s); await p.context().close(); })]);
  await br.close();
}
alt().then(() => { if (!ark) console.log(`${n} prøver, ${feil} feil`); process.exit(feil ? 1 : 0); }, e => { console.error(e); process.exit(1); });
