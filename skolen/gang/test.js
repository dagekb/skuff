/* Prøver gjennomgangene (filmene og tekstene). Krever Playwright og en lokal tjener for repoet.
     node skolen/gang/test.js http://localhost:8098 [--bilder <mappe>] [id …]
   Sjekker at alle temaene i GANGFILER har en gjennomgang, at alle scenene lar seg tegne uten feil, at spørsmålene har svar, at teksten har bilder som finnes, og at navn og lapper
   er innenfor scenen. Med --bilder lages ett ark per tema, der hver scene er tatt når den er ferdig. */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
(async () => {
  const arg = process.argv.slice(2), url = arg.shift(), bi = arg.indexOf("--bilder"), mappe = bi < 0 ? "" : arg.splice(bi, 2)[1], bare = arg;
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1320, height: 900 } }), feil = [];
  p.on("pageerror", e => feil.push("side: " + e.message)); p.on("console", m => m.type() === "error" && !/Failed to load|ERR_/.test(m.text()) && feil.push("konsoll: " + m.text()));
  await p.addInitScript(() => { localStorage.setItem("skuff-stjernereisen-v1", JSON.stringify({ v: 1, start: "0,0,0", innst: { klasse: "0" } })); });
  await p.goto(url + "/skolen/ov/"); await p.waitForFunction("window.FERDIGHETER || typeof FERDIGHETER !== 'undefined'");
  const ut = await p.evaluate(async ({ bare }) => {
    const feil = [], ids = []; for (const k of Object.keys(GANGFILER)) { const [, fag, t] = /^(.+)-(\d+)$/.exec(k), l = omraade(fag, +t); await hentGang(l[0]); l.forEach(f => { if (!GANGER[f.id]) feil.push(f.id + ": mangler gjennomgang"); else ids.push(f.id); }); }
    Object.keys(GANGER).forEach(id => FERD[id] || feil.push(id + ": temaet finnes ikke"));
    const d = document.createElement("div"); d.style.cssText = "position:fixed;left:0;top:0;width:960px;height:540px;z-index:99"; document.body.append(d); let scener = 0, sek = 0;
    for (const id of ids) {
      const g = GANGER[id], sp = g.film.filter(s => s.valg).length; if (g.film.length < 5) feil.push(id + ": bare " + g.film.length + " scener"); if (sp !== 1) feil.push(id + ": " + sp + " spørsmål");
      g.film.forEach((s, i) => {
        const n = `${id} scene ${i + 1}`; scener++; sek += Math.max(s.s || 5, 1.6 + s.t.length * .062); if (!s.t || s.t.length > 150) feil.push(n + ": teksten er " + (s.t || "").length + " tegn");
        if (s.valg && !(s.valg[s.svar] && s.ja)) feil.push(n + ": svaret eller «ja» mangler");
        let h = ""; try { h = s.f(); } catch (e) { feil.push(n + ": " + e.message); return; } if (/undefined|NaN|\[object/.test(h)) feil.push(n + ": undefined eller NaN i tegningen"); if (!/aria-label="[^"]{5,}"/.test(h)) feil.push(n + ": mangler beskrivelse");
        d.className = "stille"; d.innerHTML = h; d.querySelectorAll("text").forEach(t => { if (t.closest(".a-ut,.a-bilde") || /\p{Extended_Pictographic}/u.test(t.textContent)) return; const r = t.getBoundingClientRect(); if (r.width && (r.left < -2 || r.right > 962 || r.top < -12 || r.bottom > 552)) feil.push(`${n}: «${t.textContent}» stikker utenfor`); });
      });
      const L = g.les; if (!L.inn || L.del.length < 3 || L.husk.length < 2 || L.ord.length < 3 && L.ord.length < 2 || L.gjor.length < 3) feil.push(id + ": teksten mangler deler"); L.del.forEach((x, i) => { if (typeof x[2] === "number" && !g.film[x[2]]) feil.push(`${id} del ${i + 1}: scenen finnes ikke`); if (typeof x[2] === "function") try { if (/undefined|NaN/.test(x[2]())) feil.push(`${id} del ${i + 1}: feil i bildet`); } catch (e) { feil.push(`${id} del ${i + 1}: ${e.message}`); } });
    }
    d.remove(); return { feil, ids: ids.filter(x => !bare.length || bare.includes(x)), scener, sek: Math.round(sek) };
  }, { bare });
  feil.push(...ut.feil);
  if (mappe) { fs.mkdirSync(mappe, { recursive: true }); for (const id of ut.ids) { await p.evaluate(id => { document.body.innerHTML = `<div id="ark" style="display:grid;grid-template-columns:repeat(3,420px);gap:10px;padding:10px;background:#fff;color:#000;width:1300px;position:absolute;left:0;top:0;z-index:99">${GANGER[id].film.map((s, i) => `<div><div class="stille">${s.f()}</div><p style="font:14px/1.3 sans-serif;margin:3px 0 0">${i + 1}. ${s.t}</p></div>`).join("")}</div>`; }, id); await p.waitForTimeout(250); await p.locator("#ark").screenshot({ path: path.join(mappe, id + ".png") }); } }
  await b.close(); console.log(`${ut.scener} scener, ${Math.round(ut.sek / 60)} minutter film`); feil.forEach(f => console.log("FEIL " + f)); console.log(feil.length ? feil.length + " feil" : "Alt i orden"); process.exit(feil.length ? 1 : 0);
})();
