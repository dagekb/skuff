/* Prøver selve siden for gjennomgangene: filmen fra start til slutt, pause, spørsmål, tekstsiden og merket i temalisten.
   NODE_PATH=$(npm root -g) node skolen/gang/spiller-test.js http://localhost:8098 */
const { chromium } = require("playwright"), V = process.argv[2] || "http://localhost:8098";
let feil = 0, ant = 0; const er = (navn, ok, x = "") => { ant++; if (!ok) { feil++; console.log("FEIL:", navn, x); } };
(async () => {
  const n = await chromium.launch();
  await Promise.all([[1280, 800], [390, 844]].map(async ([w, h]) => {
    const c = await n.newContext({ viewport: { width: w, height: h } }), p = await c.newPage(), m = `(${w}) `; p.on("pageerror", e => er(m + "skriptfeil", false, e.message)); await c.route(/fonts\.g/, r => r.abort());
    await p.clock.install(); await p.addInitScript(() => { if (!localStorage.getItem("skuff-stjernereisen-v1")) localStorage.setItem("skuff-stjernereisen-v1", JSON.stringify({ v: 1, start: "0,0,0", innst: { klasse: "0" }, p: {} })); });
    const gaa = async u => { await p.goto(V + "/skolen/ov/#" + u); await p.clock.runFor(1500); };
    const scene = () => p.evaluate(() => [...document.querySelectorAll(".f-tid button")].findIndex(b => b.classList.contains("naa")));
    await gaa("planet/0/matte"); await p.waitForSelector(".fkfilm"); er(m + "alle temaene har film", await p.locator(".fkfilm").count() === 29); er(m + "ingen er sett", await p.locator(".fkfilm.sett").count() === 0);
    await p.locator(".fkfilm").first().click(); await p.waitForSelector(".film"); er(m + "riktig adresse", p.url().endsWith("#laer/m0-telle-5"), p.url());
    er(m + "startbildet vises", await p.locator(".f-start").isVisible()); await p.clock.runFor(8000); er(m + "filmen starter ikke av seg selv", await scene() === 0);
    await p.evaluate(() => (document.querySelector(".f-start [data-med='']") || document.querySelector(".f-stor")).click()); await p.clock.runFor(9000); er(m + "går videre til neste scene", await scene() >= 1, await scene());
    await p.locator(".f-spill").click(); const s0 = await scene(); await p.clock.runFor(15000); er(m + "pause stopper", await scene() === s0); await p.locator(".f-spill").click();
    let k = 0; while (k++ < 60 && !await p.locator(".f-valg .valgk").count()) await p.clock.runFor(1000);
    const sp = await scene(); await p.clock.runFor(20000); er(m + "venter på svar", await scene() === sp && sp > 0, sp);
    const tall = await p.locator(".f-valg .valgk").allTextContents(), galt = tall.findIndex(x => x.trim() !== "3"), rett = tall.findIndex(x => x.trim() === "3");
    await p.locator(".f-valg .valgk").nth(galt).click(); await p.clock.runFor(3000); er(m + "galt svar går ikke videre", await scene() === sp);
    await p.locator(".f-valg .valgk").nth(rett).click(); await p.clock.runFor(6000); er(m + "riktig svar går videre", await scene() > sp);
    k = 0; while (k++ < 60 && !await p.locator(".f-slutt").isVisible()) await p.clock.runFor(1000);
    er(m + "sluttbildet kommer", await p.locator(".f-slutt").isVisible()); er(m + "sett lagres", await p.evaluate(() => JSON.parse(localStorage.getItem("skuff-stjernereisen-v1")).p["m0-telle-5"].g) === 1);
    er(m + "knapp til øving", await p.locator('.f-slutt a[href="#ov/m0-telle-5/1"]').count() === 1);
    await p.locator(".gvalg a").nth(1).click(); await p.waitForSelector(".gles"); er(m + "teksten har deler med bilder", await p.locator(".g-del .g-bilde svg").count() >= 2); er(m + "husk, ord og gjør sammen", await p.locator(".g-boks").count() === 3);
    er(m + "ingen vannrett rulling", await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await gaa("planet/0/matte"); await p.waitForSelector(".fkfilm.sett"); er(m + "merket som sett", await p.locator(".fkfilm.sett").count() === 1);
    await p.locator("button.fk").nth(1).click(); er(m + "boksen har film og tekst", await p.locator(".fbgang button").count() === 2); await p.locator(".fbgang button").first().click(); await p.waitForSelector(".film"); er(m + "boksen fører til filmen", p.url().endsWith("#laer/m0-se-antall"), p.url());
    await gaa("laer/finnes-ikke"); er(m + "ukjent tema fører hjem", !p.url().includes("laer"), p.url()); await c.close();
  }));
  await n.close(); console.log(`${ant} prøver, ${feil} feil`); process.exit(feil ? 1 : 0);
})();
