// Prøver Isbutikken i ekte nettlesere. Trenger sidene på port 8098 og playwright i NODE_PATH.
//   node spill/isbutikken/test.js [http://localhost:8098]
const fs = require("fs"), path = require("path"), { chromium } = require("playwright"), U = (process.argv[2] || "http://localhost:8098") + "/spill/isbutikken/";
const PIN = /HASH = "([0-9a-f]+)"/.exec(fs.readFileSync(path.join(__dirname, "../../pinmur.js"), "utf8"))[1], SK = [[1180, 820], [820, 1180], [390, 844], [844, 390], [360, 640], [1440, 900]];
let n = 0, feil = 0;
const ok = (v, t) => { n++; if (!v) { feil++; console.log("  FEIL: " + t); } return v; };

async function alt() {
  const br = await chromium.launch();
  const ny = async (w, h, hash) => {
    const c = await br.newContext({ viewport: { width: w, height: h }, hasTouch: true }); await c.addInitScript(p => localStorage.setItem("skuff_pin", p), PIN); await c.route(/fonts\.g/, r => r.abort());
    const p = await c.newPage(); p.on("pageerror", e => ok(false, hash + " på siden: " + e.message)); await p.goto(U + hash); return p;
  };
  const klar = p => p.waitForFunction(() => G && G.fase === "bygg" && (G.v.fri || !document.getElementById("boble").hidden));
  const trykk = (p, s) => p.evaluate(s => { const e = document.querySelector(s); e.dispatchEvent(new MouseEvent("click", { bubbles: true })); }, s);
  // Bestillingene: lovlige, ikke for høye, og teksten passer
  const p = await ny(1180, 820, "#n2"); await klar(p);
  const galne = await p.evaluate(() => { const ut = []; for (const v of NIVAA) for (let k = 0; k < 400; k++) { const b = bestilling(v, k % 5, null), o = JSON.parse(JSON.stringify(b)), t = ord(v, b); if (!b.kuler.length || b.kuler.length > 5 || b.kuler.some(x => !Object.keys(IS.SMAK).slice(0, v.smak).includes(x)) || b.topp.length > 2 || /undefined|null/.test(t)) ut.push(v.id + JSON.stringify(b) + t); if (galt(v, b, o)) ut.push("riktig is får nei: " + galt(v, b, o)); const o2 = { ...o, kuler: [...o.kuler, o.kuler[0]] }, o3 = { ...o, kuler: o.kuler.slice(1) }; if (!galt(v, b, o2) || !galt(v, b, o3)) ut.push("gal is godtas " + v.id + JSON.stringify(b)); } return ut.slice(0, 4); });
  ok(!galne.length, galne.join(" | "));
  const tekst = await p.evaluate(() => [ord(NIVAA[1], { kuler: ["jordbaer", "jordbaer", "sjokolade"] }), ord(NIVAA[3], { i: "beger", kuler: ["vanilje", "lakris", "pistasj"], topp: ["saus", "kirsebaer"] }), galt(NIVAA[3], { i: "kjeks", kuler: ["vanilje", "lakris"], topp: [] }, { i: "kjeks", kuler: ["lakris", "vanilje"], topp: [] })]);
  ok(tekst[0] === "to jordbær og én sjokolade", tekst[0]); ok(tekst[1] === "et beger med vanilje nederst, så lakris, så pistasj øverst. Og sjokoladesaus og kirsebær på toppen", tekst[1]); ok(/Vanilje skal være nederst/.test(tekst[2]), tekst[2]); await p.context().close();

  // Hvert nivå spilt helt ut, på hver sin skjerm, med én feil og én gang lyspære
  await Promise.all(["n1", "n2", "n3", "n4", "n5", "n6"].map(async (id, i) => {
    const q = await ny(...SK[i], "#" + id);
    for (let k = 0; k < 5; k++) {
      await q.waitForFunction(k => G && G.i === k && G.fase === "bygg" && !document.getElementById("boble").hidden, k, { timeout: 15000 }); const b = await q.evaluate(() => G.b);
      if (k === 1) { await trykk(q, '[data-smak="jordbaer"]'); await q.waitForFunction(() => G.o.kuler.length === 1); await trykk(q, "#k-vekk"); ok(await q.evaluate(() => G.o.kuler.length) === 0, id + ": tar bort"); await trykk(q, "#k-ring"); await q.waitForSelector(".boble.sur"); ok((await q.textContent(".boble em")).length > 5, id + ": sier hva som mangler"); }
      if (k === 2) { for (let j = 0; j < 14; j++) { await trykk(q, "#k-hjelp"); const s = await q.evaluate(() => { const e = document.querySelector(".puls"); if (!e) return "ingen"; if (e.id === "k-ring") return "ring"; const n = G.o.kuler.length; e.dispatchEvent(new MouseEvent("click", { bubbles: true })); return n + 1; }); if (s === "ring") break; if (s === "ingen") { ok(false, id + ": lyspæra viser ingenting"); break; } await q.waitForFunction(() => !G.luft); } ok(await q.evaluate(() => !galt(G.v, G.b, G.o)), id + ": lyspæra fører til riktig is"); }
      else { if (b.i === "beger") await trykk(q, '[data-i="beger"]'); for (const s of b.kuler) { await trykk(q, `[data-smak="${s}"]`); await q.waitForTimeout(30); } await q.waitForFunction(n => G.o.kuler.length === n, b.kuler.length); for (const t of b.topp) await trykk(q, `[data-topp="${t}"]`); }
      await q.waitForTimeout(380); const s = await q.evaluate(() => { const R = e => e.getBoundingClientRect(), S = R($("scene")), B = R($("boble")), I = R($("isen")), T = [...document.querySelectorAll(".balje,.pyntk,#k-ring,#k-vekk")].map(R); return { boble: !$("boble").hidden && (B.left < S.left || B.right > S.right + 1 || B.top < S.top - 1), is: !$("boble").hidden && I.top < B.bottom - 3 && I.left < B.right, ute: T.filter(r => r.bottom > innerHeight + 1 || r.right > innerWidth + 1 || r.left < -1).length, liten: Math.min(...T.map(r => Math.min(r.width, r.height))), rull: [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight], tall: [B.bottom, I.top].map(Math.round) }; });
      ok(!s.boble && !s.is && !s.ute && s.liten >= 36 && s.rull[0] <= 0 && s.rull[1] <= 1, `${id} på ${SK[i]}, kunde ${k}: ${JSON.stringify(s)} ${JSON.stringify(b)}`);
      await trykk(q, "#k-ring"); await q.waitForFunction(() => G.fase === "mynt", null, { timeout: 8000 }); for (let m = 0; m < b.kuler.length; m++) await trykk(q, `[data-mynt="${m}"]`); ok(await q.evaluate(() => G.telt) === b.kuler.length, id + ": teller myntene");
    }
    await q.waitForSelector(".sm-ferdig", { timeout: 9000 }); ok((await q.$$(".sm-merker .stj:not(.tom)")).length === 2, id + ": to stjerner når to kunder trengte hjelp"); ok(await q.evaluate(id => JSON.parse(localStorage["skuff-is-v1"]).s[id], id) === 2, id + ": lagret"); await q.context().close();
  }));

  // Lag din egen: seks kuler, pynt, og spis
  const f = await ny(390, 844, "#fri"); await klar(f); for (const s of ["regnbue", "lakris", "jordbaer", "vanilje", "pistasj", "blabaer", "appelsin"]) { await trykk(f, `[data-smak="${s}"]`); await f.waitForTimeout(40); } await f.waitForFunction(() => !G.luft); ok(await f.evaluate(() => G.o.kuler.length) === 6, "høyst seks kuler"); await trykk(f, '[data-topp="kirsebaer"]'); await trykk(f, "#k-ring"); await f.waitForFunction(() => G.fase === "bygg" && !G.o.kuler.length, null, { timeout: 15000 }); ok(true, "spist opp");
  await trykk(f, '[data-smak="jordbaer"]'); await f.evaluate(() => { location.hash = ""; }); await f.waitForSelector(".nivaa"); await f.waitForTimeout(600); ok(await f.evaluate(() => document.querySelectorAll(".flyr").length) === 0, "ingenting henger igjen"); await br.close();
}
alt().then(() => { console.log(`${n} prøver, ${feil} feil`); process.exit(feil ? 1 : 0); }, e => { console.error(e); process.exit(1); });
