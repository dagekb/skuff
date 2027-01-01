/* Prøver at Skolen er åpen for alle, og at fremdriften følger med når man lager bruker:
     SQL=/sti/til.sock NODE_PATH=$(npm root -g) node skolen/aapen-test.js [mappe for skjermbilder]
   Trenger sidene på port 8098 og tjenesten på port 8099 med en testdatabase, som konto/test.js. Tar under et minutt. */
const { chromium } = require("playwright"), { execFileSync } = require("child_process"), ROT = "http://localhost:8098", BILDER = process.argv[2];
const sql = q => execFileSync("mariadb", ["--no-defaults", "-uroot", "-S", process.env.SQL, "sjakktest", "-N", "-e", q], { encoding: "utf8" }).trim(), NR = Date.now().toString(36), adr = x => x + NR + "@test.no";
let n = 0, feil = 0; const ok = (v, t, m) => { n++; if (!v) { feil++; console.log("FEIL " + t + (m === undefined ? "" : ": " + JSON.stringify(m))); } };
(async () => {
  const nett = await chromium.launch(), PC = { viewport: { width: 1280, height: 900 } }, MOB = { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true };
  const enhet = async (valg = PC, lager = {}) => { const c = await nett.newContext(valg); await c.route(/fonts\.g(oogleapis|static)\.com/, r => r.abort()); await c.addInitScript(l => { if (!localStorage.getItem("skuff-konto-lokal")) { localStorage.setItem("skuff-konto-lokal", "1"); for (const k in l) localStorage.setItem(k, l[k]); } }, lager); const p = await c.newPage(); p.setDefaultTimeout(20000); p.on("pageerror", e => ok(false, "feil på siden " + p.url(), e.message)); p.til = async s => { await p.goto(ROT + "/404.html"); await p.goto(ROT + s); await p.waitForFunction(() => window.KONTO); await p.waitForTimeout(500); }; return p; };
  const mur = p => p.locator("#pinmur").count(), boks = p => p.locator(".lagr:visible").innerText().catch(() => ""), bilde = (p, navn) => BILDER && p.screenshot({ path: `${BILDER}/${navn}.png` });
  const elev = t => ({ "skuff-stjernereisen-v1": JSON.stringify({ v: 1, start: `${t},${t},${t}`, innst: { klasse: String(t) }, p: {} }) });

  // --- uten bruker: Skolen er åpen, resten er låst
  const gjest = async () => {
    const p = await enhet(); for (const s of ["/skolen/", "/skolen/#9", "/skolen/ov/", "/skolen/ov/#planet/5/matte", "/skolen/bok/", "/skolen/bok/#matte-5"]) {
      await p.til(s); ok(!(await mur(p)), s + " er åpen"); ok(!(await p.locator('a[href*="/barn/"]').count()), s + " lenker ikke til Barnas side"); if (s !== "/skolen/ov/" && !/planet/.test(s)) ok(/bare i denne nettleseren/.test(await boks(p)), s + " sier hvor fremdriften ligger", await boks(p));
    }
    { const b = await enhet(); await b.til("/skolen/?fra=barn"); ok(await b.locator('.topp a[href="/barn/"]').innerText() === "← Barnas side", "fra Barnas side: lenke tilbake"); await b.til("/skolen/ov/"); await b.til("/skolen/"); ok(await b.locator('.topp a[href="/barn/"]').count() === 1, "lenken er der når man kommer tilbake til forsiden av Skolen"); }
    await p.til("/skolen/ov/"); ok(/bare i denne nettleseren/.test(await p.locator("#app").innerText()), "velkomstsiden sier det også"); await p.til("/skolen/#1"); ok(!(await p.locator('a[href^="/skriveboka"]').count()), "ingen lenke til låste Skriveboka");
    await p.til("/skolen/bok/#matte-5-1"); await p.waitForSelector("html.leses-bok"); ok((await boks(p)) === "", "ikke i veien når man leser");
    for (const s of ["/", "/spill/", "/barn/", "/skriveboka/", "/livsplanleggeren/", "/trading/"]) { await p.til(s); ok(await mur(p), s + " er fortsatt låst"); }
  };
  // --- lager bruker: det man alt har gjort, følger med, og eieren får ingen forespørsel
  const lager = async () => {
    const A = await enhet(); await A.til("/skolen/ov/#voksen"); const id = await A.evaluate(() => { const f = FERDIGHETER.find(x => x.fag === "matte" && x.trinn === 5).id; S.start = "5,5,5"; S.innst.klasse = "5"; S.p[f] = { o: { 1: 7 }, r: 7 }; lagre(); return f; });
    await A.til("/skolen/bok/#matte-5-1"); await A.waitForFunction(() => MERKER.lestAndel("matte-5", 1) > 0); await A.til("/skolen/#5"); await A.click('.lagr [data-bruker="ny"]'); await bilde(A, "dialog");
    ok(await A.locator(".ko-ark h2").innerText() === "Lag bruker" && /13 år/.test(await A.locator(".ko-ark").innerText()), "skjemaet for ny bruker"); await A.click('.ko-ark .ko-l:has-text("Jeg har en bruker")'); ok(await A.locator(".ko-ark h2").innerText() === "Logg inn", "og tilbake til innlogging"); await A.click('.ko-ark .ko-l:has-text("Lag bruker")');
    for (const [k, v] of Object.entries({ fornavn: "Kari", etternavn: "Test", epost: adr("kari"), fodt: "1990-02-03", passord: "passord123" })) await A.fill(`.ko-ark [name=${k}]`, v); await A.click(".ko-ark .ko-kn"); await A.waitForSelector(".lagr.inne"); ok(/Innlogget som Kari/.test(await boks(A)), "innlogget", await boks(A));
    const bid = sql(`SELECT id FROM ol_brukere WHERE epost = '${adr("kari")}'`), rad = app => sql(`SELECT data FROM sk_lager WHERE bruker_id = ${bid} AND app = '${app}'`); for (let i = 0; i < 60 && !(rad("barn").includes(id) && rad("spill").includes("boker-v1")); i++) await A.waitForTimeout(150);
    ok(rad("barn").includes(id), "øvingen er lagret på brukeren"); ok(rad("spill").includes("skuff-boker-v1"), "boka også"); ok(sql(`SELECT COUNT(*) FROM ko_tilgang WHERE bruker_id = ${bid}`) === "0", "står ikke på ventelisten");
    // en annen enhet, og feil passord først
    const B = await enhet(MOB); await B.til("/skolen/#5"); await B.click('.lagr [data-bruker="inn"]'); await B.fill(".ko-ark [name=epost]", adr("kari")); await B.fill(".ko-ark [name=passord]", "feil-passord"); await B.click(".ko-ark .ko-kn"); await B.waitForSelector(".ko-ark .ko-feil:not(:empty)"); await bilde(B, "feil-passord"); await B.fill(".ko-ark [name=passord]", "passord123"); await B.click(".ko-ark .ko-kn"); await B.waitForSelector(".lagr.inne");
    await B.waitForFunction(i => S.p[i] && MERKER.lestAndel("matte-5", 1) > 0, id).then(() => ok(true), () => ok(false, "fremdriften kom til den andre enheten")); await B.til("/skolen/ov/"); ok((await boks(B)) === "", "ingen beskjed i øvingen når man er innlogget", await boks(B));
    // resten er låst til eieren selv slipper dem inn
    await B.til("/spill/"); ok(!(await mur(B)), "barnas sider er åpne for en voksen med bruker"); await B.til("/huset/"); ok(await mur(B) && /gjelder for Barnas side/.test(await B.locator("#pinmur").innerText()), "Huset er låst"); await B.til("/"); ok(await mur(B), "forsiden av skuff.no er låst"); ok(sql(`SELECT COUNT(*) FROM ko_tilgang WHERE bruker_id = ${bid}`) === "0", "eieren blir ikke spurt"); await B.til("/skolen/"); ok(!(await mur(B)) && await B.locator(".lagr.inne").count() === 1, "Skolen er åpen");
    await B.goto(ROT + "/konto/"); await B.waitForSelector('a[href="/skolen/"]'); ok(!/Be om/.test(await B.locator("#innhold").innerText()) && await B.locator("#tilbake").innerText() === "← Barnas side", "kontosiden fører til Barnas side, ikke til skuff.no"); await bilde(B, "konto");
    // logger ut igjen
    await A.click('.lagr [data-bruker="velg"]'); await bilde(A, "bytt"); await A.click('.ko-ark .ko-l:has-text("Logg ut")'); await A.waitForSelector(".lagr.stor:not(.inne)"); ok(/bare i denne nettleseren/.test(await boks(A)), "logget ut"); ok(!(await mur(A)), "fortsatt åpen");
    // stengt ute, og under 18 med Skolen skjult: Skolen er åpen likevel
    sql(`REPLACE INTO ko_tilgang (bruker_id, status) VALUES (${bid}, 'sperret')`); await B.til("/skolen/"); await B.waitForTimeout(400); ok(!(await mur(B)), "åpen for den som er stengt ute av resten"); await B.til("/spill/"); ok(await mur(B), "men Spill er stengt");
    sql(`UPDATE ko_tilgang SET status = 'aktiv', omraader = '["spill","kino"]' WHERE bruker_id = ${bid}; UPDATE ol_brukere SET fodt = '2015-01-01' WHERE id = ${bid}; REPLACE INTO ol_meta (k, v) VALUES ('ko_18', 'voksenspill,trading,skolen')`); await B.til("/skolen/"); await B.waitForTimeout(400); ok(!(await mur(B)), "åpen for den under 18"); await B.til("/"); ok(await B.locator('main li:not([hidden]) a[href="/skolen/"]').count() === 1, "og Skolen står på forsiden"); sql("REPLACE INTO ol_meta (k, v) VALUES ('ko_18', 'voksenspill,trading')");
  };
  // --- pinkoden virker som før, og utseendet på tre trinn
  const utseende = async () => {
    const PIN = /HASH = "([0-9a-f]+)"/.exec(require("fs").readFileSync(__dirname + "/../pinmur.js", "utf8"))[1], p = await enhet(PC, { skuff_pin: PIN }); await p.til("/spill/"); ok(!(await mur(p)), "pinkoden åpner Spill"); await p.til("/skolen/#1"); ok(await p.locator('a[href^="/skriveboka"]').count() === 1, "Skriveboka vises for den som har pinkoden");
    for (const [navn, v] of [["pc", PC], ["mob", MOB]]) for (const [t, tema] of [[2, "lys"], [6, "mork"], [9, "lys"], [9, "mork"]]) { const q = await enhet(v, { tema, ...elev(t) }); for (const [s, k] of [["/skolen/", "f"], ["/skolen/ov/", "o"], ["/skolen/bok/", "b"]]) { await q.til(s); const m = await q.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.querySelectorAll(".lagr:not([hidden])").length]); ok(m[0] <= 0 && m[1] === 1, `${navn} ${t} ${s}`, m); await bilde(q, `${navn}-${t}-${tema}-${k}`); } await q.context().close(); }
  };
  await Promise.all([gjest(), lager(), utseende()].map(x => x.catch(e => ok(false, "stoppet", e.message.slice(0, 500))))); await nett.close(); console.log(`${n} prøver, ${feil} feil`); process.exit(feil ? 1 : 0);
})();
