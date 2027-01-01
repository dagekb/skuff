// Prøver Vendespill i ekte nettlesere. Trenger sidene på port 8098 og playwright i NODE_PATH.
//   node spill/vendespill/test.js [http://localhost:8098]
const fs = require("fs"), path = require("path"), { chromium } = require("playwright"), ROT = process.argv[2] || "http://localhost:8098", U = ROT + "/spill/vendespill/";
const PIN = /HASH = "([0-9a-f]+)"/.exec(fs.readFileSync(path.join(__dirname, "../../pinmur.js"), "utf8"))[1];
let n = 0, feil = 0;
const ok = (v, t) => { n++; if (!v) { feil++; console.log("  FEIL: " + t); } return v; };

async function alt() {
  const br = await chromium.launch();
  const ny = async (w, h, valg) => {
    const c = await br.newContext({ viewport: { width: w, height: h }, hasTouch: true });
    await c.addInitScript(([p, v]) => { localStorage.setItem("skuff_pin", p); if (v && !localStorage.getItem("skuff-vende-v1")) localStorage.setItem("skuff-vende-v1", JSON.stringify({ valg: v })); }, [PIN, valg]);
    await c.route(/fonts\.g/, r => r.abort());
    const p = await c.newPage(); p.on("pageerror", e => ok(false, "på siden: " + e.message)); await p.goto(U); await p.waitForSelector("#start"); return p;
  };
  const klar = p => p.waitForFunction(() => document.querySelector(".sm-ferdig") || G.kort.every(k => k.tatt) || (!G.laas && !G.folk[G.tur].robot), null, { timeout: 30000 });
  const spillUt = async p => {
    for (let i = 0; i < 40; i++) {
      await klar(p);
      const a = await p.evaluate(() => { const a = G.kort.find(k => !k.tatt); if (!a || document.querySelector(".sm-ferdig")) return null; const b = G.kort.find(k => k !== a && k.p === a.p); el(a).click(); el(b).click(); return a.i; });
      if (a === null) break;
      await p.waitForFunction(i => G.kort[i].tatt, a);
    }
    await p.waitForSelector(".sm-ferdig", { timeout: 8000 });
  };

  const p = await ny(1180, 820);
  const temaer = await p.evaluate(() => MOTIV.TEMA.map(t => { const q = t.par(), navn = q.flatMap(([a, b]) => a === b ? [a.navn] : [a.navn, b.navn]); return [t.id, q.length, q.every(x => x.every(k => k.navn && k.bilde.includes("svg") && !/undefined|NaN/.test(k.bilde))), new Set(q.map(x => x[0].bilde)).size === q.length, new Set(navn).size === navn.length || t.id === "skygge"]; }));
  for (const t of temaer) ok(t[1] >= 10 && t[2] && t[3] && t[4], "tema " + t.join(" "));

  // Alle størrelser på alle skjermer: ingen kort overlapper eller stikker utenfor
  await Promise.all([[1180, 820], [820, 1180], [390, 844], [844, 390], [320, 568], [1920, 1080]].map(async ([w, h]) => {
    const q = await ny(w, h);
    for (const par of [3, 4, 6, 8, 10, 12, 15, 18]) for (const hvem of par === 18 ? ["1", "4"] : ["1"]) {
      await q.evaluate(([a, b]) => { V.par = a; V.hvem = b; V.tema = "dyr"; location.hash = "#spill"; begynn(); }, [par, hvem]);
      const s = await q.evaluate(() => {
        const B = $("bordet").getBoundingClientRect(), r = [...document.querySelectorAll(".vk")].map(e => e.getBoundingClientRect());
        return { ute: r.filter(x => x.left < -1 || x.top < B.top - 1 || x.right > innerWidth + 1 || x.bottom > innerHeight + 1).length, over: r.filter((x, i) => r.some((y, j) => j > i && x.left < y.right - 1 && y.left < x.right - 1 && x.top < y.bottom - 1 && y.top < x.bottom - 1)).length, b: r[0].width, rull: document.documentElement.scrollWidth - innerWidth, topp: [...document.querySelectorAll(".sm-topp>*")].some(e => e.getBoundingClientRect().right > innerWidth + 1) };
      });
      ok(!s.ute && !s.over && s.rull <= 0 && !s.topp, `${w} x ${h}, ${par * 2} kort, ${hvem} spillere: ${JSON.stringify(s)}`); ok(s.b >= 38, `${w} x ${h}, ${par * 2} kort: bare ${Math.round(s.b)} punkter brede`);
    }
    await q.context().close();
  }));

  // Et helt spill alene gir tre stjerner, mynter én gang, og neste størrelse
  await p.click('[data-par="3"]'); await p.click("#start"); await p.waitForSelector(".vk"); await spillUt(p);
  ok((await p.$$(".sm-merker .stj:not(.tom)")).length === 3, "tre stjerner"); ok(await p.$(".sm-mynt"), "mynter");
  const s = await p.evaluate(() => JSON.parse(localStorage["skuff-vende-v1"])); ok(s.s["dyr-3"] === 3 && s.r["dyr-3"] === -3, "lagret " + JSON.stringify(s));
  await p.click('[data-k="flere"]'); ok(await p.evaluate(() => G.kort.length) === 8, "flere kort");
  const to = await p.evaluate(() => { const a = G.kort[0], b = G.kort.find(k => k.p !== a.p); el(a).click(); el(b).click(); el(G.kort.find(k => k !== a && k !== b)).click(); return G.kort.filter(k => k.opp).length; });
  ok(to === 2, "bare to kort om gangen: " + to); await p.waitForFunction(() => !G.laas); ok(await p.evaluate(() => G.kort.every(k => !k.opp)), "snus tilbake");
  await p.click("#k-hint"); ok((await p.$$(".vk.hint")).length === 2, "lyspæra viser to"); await p.click('a[aria-label="Tilbake til valgene"]'); await p.waitForSelector("#start");

  // To spillere bytter på tur, og roboten spiller selv
  const toSpillere = async () => {
    const q = await ny(390, 844, "tall|4|2|0|2"); await q.click("#start"); await q.waitForSelector(".vk");
    await q.evaluate(() => { const a = G.kort[0], b = G.kort.find(k => k.p !== a.p); el(a).click(); el(b).click(); }); await q.waitForFunction(() => !G.laas); ok(await q.evaluate(() => G.tur) === 1, "turen går videre etter bom");
    await spillUt(q); ok(/fant flest/.test(await q.textContent(".sm-kort h2")), "vinneren");
  };
  const mot = async r => {
    const q = await ny(820, 1180, `natur|6|r|1|${r}`); await q.click("#start"); await q.waitForSelector(".vk"); await q.waitForFunction(() => !G.laas, null, { timeout: 15000 });
    for (let i = 0; i < 2; i++) { await klar(q); if (await q.evaluate(() => G.kort.every(k => k.tatt))) break; await q.evaluate(() => { const l = G.kort.filter(k => !k.tatt), a = l[0], b = l.find(k => k.p !== a.p) || l[1]; el(a).click(); el(b).click(); }); await q.waitForTimeout(700); }
    await spillUt(q); ok(await q.evaluate(() => G.folk[0].n + G.folk[1].n) === 6, "alle parene er tatt mot robot " + r);
  };
  await Promise.all([toSpillere(), mot(1), mot(2), mot(3)]);

  // Barnets egne tegninger fra Tegnebrettet
  const t = await ny(1180, 820);
  await t.goto(ROT + "/tegnebrettet/"); await t.waitForFunction(() => typeof LAGER !== "undefined");
  await t.evaluate(async () => { for (let k = 0; k < 4; k++) { const m = new Motor({ b: 400, h: 300 }); m.lag.push(m.nyttLag("Lag 1")); m.lag[0].cx.fillStyle = `hsl(${k * 80} 80% 50%)`; m.lag[0].cx.fillRect(20, 20, 300, 200); await LAGER.lagre({ id: LAGER.nyId(), slag: "tegning", navn: "T" + k, laget: 1 }, m); } });
  await t.goto(U); await t.waitForSelector('[data-tema="mine"]', { timeout: 8000 }); await t.click('[data-tema="mine"]'); await t.click('[data-par="4"]'); await t.click("#start"); await t.waitForSelector(".vk");
  ok(await t.evaluate(() => G.kort.length) === 8, "egne tegninger"); await spillUt(t); ok((await t.$$(".vk .for img")).length === 8, "vises som bilder");
  await br.close();
}
alt().then(() => { console.log(`${n} prøver, ${feil} feil`); process.exit(feil ? 1 : 0); }, e => { console.error(e); process.exit(1); });
