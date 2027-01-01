// Prøver «Hjelp reven hjem».
//   node spill/reven/test.js            reglene, alle banene og hjelpen (uten nettleser)
//   node spill/reven/test.js side [http://localhost:8098]    alle banene spilt på selve siden, og trykk, dra og feil (trenger playwright i NODE_PATH)
const fs = require("fs"), path = require("path"), M = require("./js/motor.js"), V = require("./js/verden.js"), B = require("./js/baner.js");
let n = 0, feil = 0;
const ok = (v, t) => { n++; if (!v) { feil++; console.log("  FEIL: " + t); } return v; }, vFor = b => V.find(v => v.id === b.id.split("-")[0]);

function regler() {
  ok(B.length === V.length * 10 && new Set(B.map(b => b.id)).size === B.length, "ti baner i hver verden");
  for (const b of B) {
    const v = vFor(b), r = M.les(b), alle = M.KORT[v.kort], L = v.direkte ? M.vei(r, alle) : M.losning(v, b), tekst = b.kart.join("");
    if (!ok(L, b.id + ": finnes ingen vei hjem")) continue;
    ok(b.kart.every(l => l.length === r.w && /^[.TSVBbLRH]+$/.test(l)) && tekst.split("R").length === 2 && tekst.split("H").length === 2, b.id + ": kartet");
    ok(r.w <= 7 && r.h <= 6, b.id + ": for stort"); ok(L.length <= b.n, b.id + ": får ikke plass"); ok(M.kjor(r, L, v.igjen).slutt === "hjem", b.id + ": løsningen går ikke");
    const u = M.vei(r, M.KORT.vanlig); if (v.id === "hopp") ok(!u || u.length > b.n, b.id + ": trenger ikke å hoppe"); if (v.id === "tall") ok(u.length > b.n, b.id + ": trenger ikke tall");
    // Hjelpen fører alltid hjem, også når det ligger noe galt der fra før
    if (!v.direkte) for (let k = 0; k < 25; k++) {
      const p = k ? Array.from({ length: Math.floor(Math.random() * (b.n + 1)) }, () => alle[Math.floor(Math.random() * alle.length)]) : [];
      for (let i = 0; i < 60; i++) { const h = M.hjelp(v, b, p); if (h.start) break; if (h.bytt != null && h.bytt < p.length) { if (h.neste) p[h.bytt] = h.neste; else p.splice(h.bytt, 1); } else if (h.neste) p.push(h.neste); else break; if (p.length > b.n) break; }
      if (!ok(M.kjor(r, p, v.igjen).slutt === "hjem" && p.length <= b.n, `${b.id}: hjelpen fører ikke hjem (${p})`)) break;
    }
  }
  const r = M.les({ kart: ["RTb", ".LV", "..H"], n: 9 }), siste = p => { const s = M.kjor(r, p).skritt; return s[s.length - 1].hva; };
  ok(siste(["h"]) === "T", "treet stopper"); ok(siste(["n", "h"]) === "L", "stokken stopper"); ok(siste(["n", "h^"]) === "V", "kan ikke hoppe ut i vannet"); ok(siste(["n2", "h2"]) === "H", "huset er stengt til bærene er plukket");
  ok(siste(["o"]) === "kant", "kanten"); ok(M.kjor(r, ["h^"]).slutt === "feil", "kan ikke hoppe over trær"); ok(M.kjor(M.les({ kart: ["R.."], n: 1 }), ["r", "r", "l"]).s.ser === "n", "svinger");
}

async function side(U) {
  const { chromium } = require("playwright"), PIN = /HASH = "([0-9a-f]+)"/.exec(fs.readFileSync(path.join(__dirname, "../../pinmur.js"), "utf8"))[1], br = await chromium.launch(), SK = [[1180, 820], [390, 844], [820, 1180], [844, 390], [360, 640], [1440, 900]];
  const ny = async (i = 0) => {
    const c = await br.newContext({ viewport: { width: SK[i % 6][0], height: SK[i % 6][1] }, hasTouch: true }); await c.addInitScript(p => localStorage.setItem("skuff_pin", p), PIN); await c.route(/fonts\.g/, r => r.abort());
    const p = await c.newPage(); p.on("pageerror", e => ok(false, "på siden: " + e.message)); p.on("console", m => { if (m.type() === "error" && !/Failed to load|ERR_/.test(m.text())) ok(false, m.text()); }); return p;
  };
  const legg = async (p, L) => { for (const k of L) { if (k[1]) await p.click(`[data-mod="${k.slice(1)}"]`); await p.click(`.kryss [data-pil="${k[0]}"]`, { force: true }); } }, kort = p => p.$$eval(".kort", l => l.map(k => k.className.match(/f-(.)/)[1]).join(""));
  const ko = B.slice();
  await Promise.all(Array.from({ length: 8 }, async (_, i) => {
    const p = await ny(i);
    for (let b = ko.shift(); b; b = ko.shift()) {
      const v = vFor(b), L = v.direkte ? M.vei(M.les(b), M.KORT.vanlig) : M.losning(v, b);
      try {
        await p.goto(U + "/spill/reven/#" + b.id); await p.waitForFunction(id => typeof G !== "undefined" && G && G.b.id === id, b.id);
        if (v.direkte) for (const k of L) { await p.click(`[data-pil="${k}"]`, { force: true }); await p.waitForFunction(() => !G.ko.length && !G.gaar || document.querySelector(".hjemme.apen,.hjemme.vent,.sm-ferdig")); } else { await legg(p, L); await p.click("#k-start", { force: true }); }
        await p.waitForSelector(".sm-ferdig", { timeout: 25000 });
        const s = await p.evaluate(id => [stj()[id], document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight], b.id); ok(s[0] === 2, b.id + ": fikk ikke krone"); ok(s[1] <= 0 && s[2] <= 1, b.id + ": siden er for stor " + s);
      } catch (e) { ok(false, b.id + ": " + e.message.split("\n")[0]); }
    }
    await p.context().close();
  }));
  const p = await ny(0); await p.goto(U + "/spill/reven/#skog-7"); await p.waitForSelector("#program"); await legg(p, ["h", "o", "h"]); await p.click("#k-start"); await p.waitForSelector(".kort.feil", { timeout: 9000 });
  ok(/noe i veien|stein|slutt/.test(await p.textContent("#beskjed")), "sier hva som var galt"); await p.click('[data-pil="v"]'); ok(await kort(p) === "hov", "pila som var gal, byttes: " + await kort(p)); await p.click('.kort[data-i="0"]'); ok(await kort(p) === "ov", "trykk tar bort");
  const k = await p.locator('.kort[data-i="1"]').boundingBox(), a = await p.locator('.kort[data-i="0"]').boundingBox();
  await p.mouse.move(k.x + 20, k.y + 20); await p.mouse.down(); await p.mouse.move(k.x - 20, k.y + 20, { steps: 4 }); await p.mouse.move(a.x + 15, a.y + 20, { steps: 4 }); await p.mouse.up(); ok(await kort(p) === "vo", "dras til ny plass: " + await kort(p));
  await p.mouse.move(a.x + 20, a.y + 20); await p.mouse.down(); await p.mouse.move(a.x, a.y - 220, { steps: 6 }); await p.mouse.up(); ok(await kort(p) === "o", "dras ut: " + await kort(p));
  await p.click("#k-vekk"); ok(await p.isDisabled("#k-start"), "start er av når det er tomt");
  for (let i = 0; i < 20 && !(await p.$(".startknapp.puls")); i++) { await p.click("[data-hjelp]"); const q = await p.$(".kryss .puls"); if (q) await p.evaluate(() => document.querySelector(".kryss .puls").click()); }
  ok(await p.$(".startknapp.puls"), "lyspæra fører fram"); await p.evaluate(() => $("k-start").click()); await p.waitForSelector(".sm-ferdig", { timeout: 20000 }); await p.click('[data-k="neste"]'); await p.waitForFunction(() => G && G.b.id === "skog-8");
  await p.click("#k-igjen"); await p.click('a[aria-label="Tilbake til banene"]'); await p.waitForSelector(".bane.klart"); ok((await p.$$(".bane.klart")).length === 1, "merket i oversikten"); await br.close();
}
(async () => { regler(); if (process.argv[2] === "side") await side(process.argv[3] || "http://localhost:8098"); console.log(`${n} prøver, ${feil} feil`); process.exit(feil ? 1 : 0); })();
