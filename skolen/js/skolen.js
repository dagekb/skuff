/* ============================================================
   Skolen: forsiden for alt skolestoffet (skuff.no/skolen/)

   Man velger trinn på linjalen og ser alle fagene på trinnet, med øving (ov/), lærebok (bok/) og PDF. Fremgangen og utseendet er de samme
   som i øvingsdelen (js/app.js). Er ikke eleven registrert ennå, følger utseendet trinnet man ser på.
   Adresse: #3 er 3. trinn. Uten adresse vises trinnet eleven går på, eller det man så på sist (localStorage «skolen-trinn»).
   ============================================================ */
(() => {
// Kommer barnet fra Barnas side (/skolen/?fra=barn), står det en lenke tilbake dit øverst, så lenge fanen er åpen. Ellers lenker ikke Skolen dit.
{
  let fra = /[?&]fra=barn\b/.test(location.search); try { if (fra) { sessionStorage.setItem("skolen-fra-barn", "1"); history.replaceState(null, "", location.pathname + location.hash); } else fra = !!sessionStorage.getItem("skolen-fra-barn"); } catch (e) {}
  if (fra) { const a = document.createElement("a"); a.className = "hjem"; a.href = "/barn/"; a.textContent = "← Barnas side"; document.querySelector(".topp").prepend(a); }
}
const BOKER_ = typeof BOKLISTE === "undefined" ? [] : BOKLISTE;
const stor = s => s.charAt(0).toUpperCase() + s.slice(1);
const lager = v => { try { if (v === undefined) return localStorage.getItem("skolen-trinn"); localStorage.setItem("skolen-trinn", v); } catch (e) {} return null; };
const kortnavn = i => i === 0 ? "Før" : i > 10 ? "VG" + (i - 10) : String(i);
let t = 0, sok = "";
const elev = () => !!S.start;
const startT = () => { const h = /^#(\d+)$/.exec(location.hash); if (h && TRINN[+h[1]]) return +h[1]; const l = lager(); if (elev()) return klasse(); return l !== null && TRINN[+l] ? +l : 1; };
function stil() { visT = t; settStil(); document.title = "Skolen"; const m = $("meta[name=theme-color]"); if (m) m.content = getComputedStyle(document.body).getPropertyValue("--sk-himmel").trim() || "#fff"; }

/* ---------- Fagene på ett trinn ----------  Norsk er ett fag her: lesing og skriving i øvingsdelen, én bok. På videregående er hvert kurs for seg */
function fagene(t) {
  const med = f => FERDIGHETER.some(x => x.fag === f && x.trinn === t), ut = [], bok = (f, k = "") => BOKER_.find(b => b.trinn === t && b.fag.includes(f) && (b.kurs || "") === k);
  if (med("lesing") || med("skriving")) ut.push({ n: "Norsk", f: "lesing", tegn: "📖", kort: [PLAN["lesing-" + t], PLAN["skriving-" + t]].filter(Boolean).map(p => setning(p.kort))[0], ov: ["lesing", "skriving"].filter(med).map(f => ["Øv " + f, f]), bok: bok("lesing") });
  for (const f of FAGLISTE.slice(2)) if (med(f)) {
    const p = PLAN[f + "-" + t] || {}, kurs = kursene(f, t).filter(k => p.deler && p.deler[k]);
    if (kurs.length) for (const k of kurs) { const d = p.deler[k]; ut.push({ n: f === "samfunn" ? k : f === "natur" ? "Naturfag" : `${FAG[f].navn} ${k}`, u: f === "natur" ? k : "", f, k, kort: setning(d.kort), ov: [["Øv", f]], bok: bok(f, k) }); }
    else ut.push({ n: fagNavn(f, t), f, kort: setning(p.kort), ov: [["Øv", f]], bok: bok(f) });
  }
  return ut;
}
// Den første setningen, eller to når de er korte
const setning = s => { const l = String(s || "").split(/(?<=[^\d][.!?])(?=\s)/), a = l[0].trim(); return l[1] && (a + l[1]).length < 130 ? a + l[1].trimEnd() : a; };
const andel = x => { let a = 0, b = 0; for (const [, f] of x.ov) { const o = medKurs(x, () => omr(f, t)); a += o.sum; b += o.alt; } return b ? a / b : 0; };
const medKurs = (x, g) => { if (!x.k) return g(); const n = kursNavn(x.f, t), v = S.innst[n]; S.innst[n] = x.k; omraadeHurtig = {}; const r = g(); if (v === undefined) delete S.innst[n]; else S.innst[n] = v; omraadeHurtig = {}; return r; };
const omslag = x => x.bok && x.bok.bilde ? `<img src="bok/forsider/${x.bok.id}.webp?v=${x.bok.bilde}" alt="" width="420" height="594" loading="lazy">` : `<span class="omslag"><b>${escT(x.k && x.f !== "matte" ? stor(FAG[x.f].navn) : x.n)}</b><i>${x.tegn || FAG[x.f].ikon}</i><small>${kortnavn(t) === "Før" ? "Førskole" : TRINN[t].navn}</small></span>`;
// Linja for øvingen eller for boka, med navn foran og prosent bak
const fremdrift = (n, p, hva) => `<span>${n}</span><span class="fagp" role="img" aria-label="${p} prosent ${hva}"><i style="width:${p && Math.max(3, p)}%"></i></span><b aria-hidden="true">${p} %</b>`;
function fagkort(x) {
  const a = andel(x), kl = `style="--f:${farge(x.f)};--l:${lysfarge(x.f)}"`, bok = x.bok;
  return `<article class="fagk" ${kl}><a class="fagb" ${bok ? `href="bok/#${bok.id}"` : `href="ov/#planet/${t}/${x.ov[0][1]}" data-kurs="${x.k || ""}" data-fag="${x.f}"`} tabindex="-1" aria-hidden="true">${omslag(x)}</a>
    <div><h3${x.n.length > 13 ? ' class="lang"' : ""}>${escT(x.n)}${x.u ? `<small>${escT(x.u)}</small>` : ""}</h3><p>${T(x.kort)}</p>${bok || a > 0 ? `<div class="fagpl">${a > 0 ? fremdrift("Øving", MERKER.prosent(a), "gjort") : ""}${bok ? fremdrift("Boka", MERKER.prosent(MERKER.lestAndel(bok.id, bok.kap.length)), "lest") : ""}</div>` : ""}
    <div class="fagkn">${x.ov.map(([n, f]) => `<a class="knapp" style="--f:${farge(f)}" href="ov/#planet/${t}/${f}" data-kurs="${x.k || ""}" data-fag="${f}" aria-label="${n === "Øv" ? "Øv på " + escT(x.n + (x.u ? ", " + x.u : "")) : n}">${n}</a>`).join("")}${bok ? `<a class="knapp lys" href="bok/#${bok.id}">Lærebok</a>${bok.sider ? `<a class="pdf" href="${BOKPDF}${bok.id}.pdf" download="${escT(bok.navn)}.pdf">PDF</a>` : ""}` : ""}</div></div></article>`;
}

/* ---------- Siden ---------- */
const linjal = () => `<div class="linjal" role="group" aria-label="Velg trinn">${TRINN.map((x, i) => `<button type="button" data-t="${i}" aria-pressed="${i === t}" aria-label="${x.navn}"><b>${kortnavn(i)}</b></button>`).join("")}</div>`;
const LINJ = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
// Bildene på de store knappene: planet og rakett, bokstabel, og en blyant på skrivelinjer
const BOKSTABEL = `<svg viewBox="0 0 120 80" aria-hidden="true"><g stroke="#1d1a2f" stroke-width="3" stroke-linejoin="round"><rect x="16" y="56" width="88" height="18" rx="3" fill="#5b4be0"/><rect x="24" y="38" width="80" height="18" rx="3" fill="#d4481f"/><rect x="14" y="20" width="78" height="18" rx="3" fill="#2a7d33"/><path d="M26 56v18M36 38v18M26 20v18" /><path d="M84 38v24l6-6 6 6V38" fill="#ffd23f"/></g></svg>`;
const SKRIVEARK = `<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="8" y="10" width="104" height="62" rx="8" fill="#fffdf5" stroke="#1d1a2f" stroke-width="3"/><path d="M18 28H102M18 58H102" stroke="#8fc4ff" stroke-width="2.500"/><path d="M18 43H102" stroke="#ffb3b3" stroke-width="2" stroke-dasharray="6 6"/><path d="M28 58c0-14 16-14 16-2v-13 15M58 28v30c0-18 16-16 16-6 0 8-16 8-16-2" fill="none" stroke="#1d5fd6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(88 52) rotate(35)" stroke="#1d1a2f" stroke-width="2.600" stroke-linejoin="round"><path d="M-6 -44H6V-6L0 8L-6 -6Z" fill="#ffd23f"/><path d="M-6 -6H6L0 8Z" fill="#ffe0b8"/><rect x="-6" y="-52" width="12" height="9" rx="2" fill="#ff8fc4"/></g></svg>`;
// Skriveboka hører ikke til Skolen, så lenken dit vises bare for dem som slipper inn der
function steder() {
  const lek = STIL === "lek", b = BOKER_.length, l = [["ov/", lek || STIL === "toff" ? "Stjernereisen" : "Øving", lek ? "Lek og lær på planetene" : STIL === "toff" ? "Oppdrag i alle fagene" : "Oppgaver på fem nivåer i alle fag", `<svg viewBox="0 0 120 80" aria-hidden="true"><svg x="4" y="4" width="72" height="72" viewBox="0 0 120 120">${planetSvg(5, { s: 100, vri: false })}</svg><svg x="66" y="0" width="50" height="70">${rakettSvg(S.rakett, { s: 70 })}</svg></svg>`, '<path d="M4 20l1-4L16 5l3 3L8 19zM13 8l3 3"/>'],
    ...(b ? [["bok/", "Lærebøkene", lek ? "Les sammen, og skriv i boka" : "Les her, eller last ned som PDF", BOKSTABEL, '<path d="M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>']] : []),
    ...(lek ? !window.PINMUR || !PINMUR.kan || PINMUR.kan("skriveboka") ? [["/skriveboka/", "Skriveboka", "Skriv bokstaver og ord for hånd", SKRIVEARK, ""]] : [] : [["ov/#fremgang", "Fremgang", "Se hva du kan, og hva du bør øve mer på", "", '<path d="M4 20V4M4 20h16M8 16l4-5 3 3 5-7"/>']])];
  return `<nav class="steder" aria-label="Deler av Skolen">${l.map(([h, n, om, bilde, ik]) => `<a href="${h}">${lek ? bilde : LINJ(ik)}<span><b>${n}</b><small>${om}</small></span></a>`).join("")}</nav>`;
}
function dagen() {
  if (!elev()) return ""; const idag = S.dager[DAG()] || 0, maal = dagsmaal(), nv = navn(), [sid, sg] = String(S.sist || "").split(","), sist = FERD[sid];
  return `<section class="dagen"><span class="ringen" style="--a:${klem(idag / maal, 0, 1)};--s:56px"><b>${idag >= maal ? "✓" : idag}</b></span><div><h2>${nv ? `Hei, ${escT(nv)}!` : "Hei!"}</h2><p>${idag >= maal ? "Dagens mål er nådd." : `${maal - idag} riktige svar igjen til dagens mål`}</p></div><span class="dagkn">${sist && !klart(sist, +sg) ? `<a class="knapp lys" href="ov/#ov/${sid}/${sg}">Fortsett</a>` : ""}<a class="knapp" href="ov/#reise">${O("dagens")}</a></span></section>`;
}
function treff() {
  const vask = x => x.toLowerCase().normalize("NFC"), ord = vask(sok).split(/\s+/).filter(Boolean), har = s => { const v = vask(s); return ord.every(o => v.includes(o)); };
  const naer = (a, b) => Math.abs(a - t) - Math.abs(b - t);
  const l = FERDIGHETER.filter(f => har([f.navn, f.om, f.kap, fagNavn(f.fag, f.trinn), TRINN[f.trinn].navn, f.kurs].join(" "))).sort((a, b) => (vask(b.navn).includes(ord[0]) - vask(a.navn).includes(ord[0])) || naer(a.trinn, b.trinn));
  const b = BOKER_.flatMap(B => B.kap.flatMap(([n, d], i) => [...(har(n + " " + B.navn) ? [[B, "-" + (i + 1), n]] : []), ...d.flatMap((x, j) => har(x + " " + B.navn) ? [[B, `-${i + 1}${"ABCDEFGHIJKLMNOPQRSTUVWXYZ"[j]}`, x]] : [])])).sort((a, b) => naer(a[0].trinn, b[0].trinn));
  const rad = (h, f, n, om) => `<li><a href="${h}" style="--f:${farge(f)}"><b>${T(n)}</b><small>${escT(om)}</small></a></li>`;
  return (l.length ? `<h2>Øv</h2><ul class="treff">${l.slice(0, 24).map(f => rad(`ov/#ov/${f.id}/1`, f.fag, f.navn, `${fagNavn(f.fag, f.trinn)}, ${TRINN[f.trinn].navn}`)).join("")}</ul>${l.length > 24 ? `<p class="sk-svak">${l.length - 24} til. Skriv mer for å finne det rette.</p>` : ""}` : "") + (b.length ? `<h2>I lærebøkene</h2><ul class="treff">${b.slice(0, 16).map(([B, a, n]) => rad(`bok/#${B.id}${a}`, B.fag[0], n, B.navn)).join("")}</ul>` : "") || `<p>Fant ingenting. Prøv et annet ord, for eksempel brøk, celle eller klima.</p>`;
}
function fagdel() {
  const l = fagene(t);
  return `<div class="trinnhode"><h2>${TRINN[t].navn}</h2><a href="ov/#om/${t}/${(l.find(x => x.ov[0][1] === "matte") || l[0]).ov[0][1]}">Hva skal jeg lære?</a></div><div class="fagl">${l.map(fagkort).join("")}</div>`;
}
let gaardLastet = null;
function gaard() {
  const e = $("#sk-gaard"); if (!e) return; const mork = getComputedStyle(document.documentElement).colorScheme.includes("dark");
  (gaardLastet || (gaardLastet = ["tegn/folk.js?v=1", "js/forside.js?v=2"].reduce((p, src) => p.then(() => new Promise((ok, nei) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = nei; document.head.append(s); })), Promise.resolve()))).then(() => { if (e.isConnected) e.innerHTML = SKOLEGAARD(mork); }).catch(() => e.remove());
}
function tegn() {
  stil(); const lek = STIL === "lek"; document.body.dataset.stil = STIL;
  const antB = BOKER_.length, tem = FERDIGHETER.length;
  app.innerHTML = `<header class="skh"><div><h1>Skolen</h1><p>${lek ? "Øv, les og skriv i alle fagene." : "Alle fagene fra førskole til VG3. " + (antB ? "Øv på nettet, les i lærebøkene, eller skriv dem ut." : "Få alt forklart steg for steg, og øv til du kan det.")}</p></div>${lek ? `<div id="sk-gaard"></div>` : ""}</header>
    <div data-lagring="stor" hidden></div>${dagen()}${steder()}
    <section class="velg"><h2 id="velg-t">${elev() ? "Fagene" : "Hvilket trinn går du på?"}</h2>${linjal()}</section>
    <label class="sksok"><span class="skjult">Søk i alle fagene</span><input id="sk-sok" type="search" autocomplete="off" placeholder="Søk i alle fag: ${lek ? "dyr, klokka, rim" : "brøk, celle, klima"} …" value="${escT(sok)}"></label>
    <div id="sk-ut"></div>
    <footer class="skf"><p>Skolen følger læreplanene fra Utdanningsdirektoratet (LK20) og har ${tall(tem)} temaer på fem vanskelighetsgrader${antB > 1 ? `, og ${antB} lærebøker` : ""}.</p><p><a href="ov/#voksen">${STIL === "ren" ? "Innstillinger" : "For voksne: innstillinger og fremgang"}</a></p>${BOKER_.length ? `<p><a href="bok/#nullstill">Start lærebøker på nytt</a></p>` : ""}</footer>`;
  BRUKER.tegn(); vis(); if (lek) gaard();
  $("#sk-sok").oninput = e => { sok = e.target.value; vis(); };
}
const vis = () => { $("#sk-ut").innerHTML = sok.trim().length > 1 ? treff() : fagdel(); $(".velg").hidden = sok.trim().length > 1; };
app.addEventListener("click", e => {
  const b = e.target.closest("[data-t]"), k = e.target.closest("[data-kurs]");
  if (b) { t = +b.dataset.t; lager(t); history.replaceState(null, "", "#" + t); PLING.trykk(); if (!elev() && stilFor(t) !== STIL && !S.innst.stil) { const y = scrollY; tegn(); scrollTo(0, y); } else { app.querySelectorAll("[data-t]").forEach(x => x.setAttribute("aria-pressed", x === b)); vis(); } const n = app.querySelector(`[data-t="${t}"]`); if (n) n.focus({ preventScroll: true }); }
  // Kurset velges i øvingsdelen når man går dit herfra
  if (k && k.dataset.kurs) { S.innst[kursNavn(k.dataset.fag, t)] = k.dataset.kurs; lagre(); }
});
// Piltaster på linjalen
app.addEventListener("keydown", e => { const b = e.target.closest("[data-t]"), d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (b && d && TRINN[+b.dataset.t + d]) { e.preventDefault(); app.querySelector(`[data-t="${+b.dataset.t + d}"]`).click(); } });
addEventListener("hashchange", () => { t = startT(); tegn(); });
new MutationObserver(() => { if (STIL === "lek") gaard(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });
window.SYNK_NYTT = n => { if (n.includes(NOKKEL)) { lesS(); tegn(); } };
// Bøkene leses på en annen side eller en annen enhet
const nyeBoker = () => { MERKER.foerTelling(BOKER_); if ($("#sk-ut")) vis(); }; document.addEventListener("konto-hentet", nyeBoker); addEventListener("pageshow", e => { if (e.persisted) nyeBoker(); });
MERKER.foerTelling(BOKER_); lesS(); t = startT(); tegn();
})();
