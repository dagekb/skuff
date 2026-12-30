/* Bokhylla og siden om hver bok. BOKLISTE (liste.js) har navnene på alle bøkene; selve bøkene hentes når de åpnes, og leses i leser.js.
   Adresser: #  hylla, #<bok>  om boka, #<bok>-videre  der man var, #<bok>-innhold  forsiden og innholdet, #<bok>-3  kapittel 3, #<bok>-3B  delkapittel,
   #<bok>-fasit, #<bok>-ord, #<bok>-maal */
(() => {
const H = document.getElementById("h"), husk = MERKER.felles, lagre = MERKER.settFelles;
let fagValg = husk().fag || "", sok = "", mittTrinn = null, naa = "", forste = true;
const fagNavn = b => b.fag.length > 1 ? "Norsk" : FAG[b.fag[0]].navn, fagKode = b => b.fag.length > 1 ? "norsk" : b.fag[0], pdf = b => BOKPDF + b.id + ".pdf", elevTrinn = () => { try { const s = JSON.parse(localStorage.getItem("skuff-stjernereisen-v1")) || {}; const k = parseInt((s.innst || {}).klasse, 10); return k >= 0 ? k : String(s.start || "-1").split(",").map(Number).sort((a, b) => a - b)[1] ?? -1; } catch (e) { return -1; } };
const forside = b => b.bilde ? `<img src="forsider/${b.id}.webp?v=${b.bilde}" alt="Forsiden på ${escT(b.navn)}" loading="lazy" width="420" height="594">` : bokForside(b);
const kort = b => `<a href="#${b.id}" style="--f:${bokFarge(b)}">${forside(b)}<span>${escT(b.navn)}</span><small>${escT(b.under)}</small>${lestH(b)}</a>`;
const hentet = {}, hentSkript = src => hentet[src] || (hentet[src] = new Promise((ok, nei) => { const s = document.createElement("script"); s.src = src; s.async = false; s.onload = ok; s.onerror = () => { delete hentet[src]; s.remove(); nei(new Error("Får ikke hentet " + src)); }; document.head.append(s); }));
async function hentBok(B) {
  if (BOKER[B.id] && BOKER[B.id].klar) return BOKER[B.id];
  await Promise.all([hentFor(B.ferd.map(id => FERD[id]).filter(Boolean)), ...B.tegn.map(t => hentFil(t))]);   // tegningene først: bøkene henter figurer fra dem med en gang de leses
  await Promise.all(B.filer.map(([f, v]) => hentSkript(`innhold/${f}.js?v=${v}`)));
  const b = BOKER[B.id]; bokKap(b); b.klar = 1; return b;
}

function visHylle() {
  document.title = "Lærebøkene"; const fag = ["norsk", "matte", "engelsk", "samfunn", "natur", "krle", "fysikk", "kjemi", "biologi", "mathelse", "kunst", "musikk", "spansk"].filter(f => BOKLISTE.some(b => fagKode(b) === f)), navn = Object.fromEntries(BOKLISTE.map(b => [fagKode(b), fagNavn(b)])), l = BOKLISTE.filter(b => !fagValg || fagKode(b) === fagValg), mitt = mittTrinn ?? elevTrinn(), trinn = [...new Set(l.map(b => b.trinn))].sort((a, b) => (b === mitt) - (a === mitt) || a - b), leses = begynt().slice(0, 4);
  H.innerHTML = `<h1>Lærebøkene</h1><p class="h-ing">Én bok for hvert fag og trinn, fra førskolen til VG3. Les her, eller last ned som PDF og skriv ut.${BOKLISTE.length < 112 ? ` ${BOKLISTE.length} bøker er klare, og flere kommer etter hvert.` : ""}</p>
<div class="hsok"><input type="search" id="hs" placeholder="Søk etter et tema, for eksempel brøk" aria-label="Søk i bøkene" value="${escT(sok)}"></div>
${leses.length ? `<section class="hleses"><h2>Fortsett å lese</h2><div>${leses.map(({ B, s }) => `<a href="#${B.id}-videre" style="--f:${bokFarge(B)}">${forside(B)}<span><b>${escT(B.navn)}</b><small>${T(delNavn(B, s.k))}</small>${lestH(B)}</span></a>`).join("")}</div></section>` : ""}
${startet().length ? `<p class="hnull"><button type="button" data-null="">Start bøker på nytt</button></p>` : ""}<div class="hfag" role="group" aria-label="Fag"><button type="button" data-fag="" aria-pressed="${!fagValg}">Alle fag</button>${fag.map(f => `<button type="button" data-fag="${f}" aria-pressed="${f === fagValg}">${escT(navn[f])}</button>`).join("")}</div><div id="hr"></div>`;
  const vis = () => { const q = sok.trim().toLowerCase(), r = document.getElementById("hr");
    if (q.length < 2) { r.innerHTML = trinn.map(t => `<section class="hhylle"><h2>${escT(TRINN[t].navn)}</h2><div class="hbokr">${l.filter(b => b.trinn === t).map(kort).join("")}</div></section>`).join(""); return; }
    const treff = l.flatMap(b => [...(b.navn.toLowerCase().includes(q) ? [[b, "", b.navn]] : []), ...b.kap.flatMap(([n, d], i) => [...(n.toLowerCase().includes(q) ? [[b, "-" + (i + 1), n]] : []), ...d.flatMap((x, j) => x.toLowerCase().includes(q) ? [[b, `-${i + 1}${BOKST[j].toUpperCase()}`, x]] : [])])]).sort((a, b) => Math.abs(a[0].trinn - mitt) - Math.abs(b[0].trinn - mitt)).slice(0, 60);
    r.innerHTML = treff.length ? `<ul class="htreff">${treff.map(([b, a, n]) => `<li><a href="#${b.id}${a}"><span>${T(n)}</span><small>${escT(b.navn)}</small></a></li>`).join("")}</ul>` : `<p>Fant ingenting. Prøv et annet ord.</p>`; };
  vis(); document.getElementById("hs").addEventListener("input", e => { sok = e.target.value; vis(); });
}
function visBok(B) {
  const sted = MERKER.steder()[B.id]; document.title = B.navn; H.innerHTML = `<div style="--f:${bokFarge(B)}"><div class="hbok">${forside(B)}<div><h1>${escT(B.navn).replace("skunnskap", "s&shy;kunnskap")}</h1><p class="h-ing">${T(B.under)}</p></div><div class="om"><div class="hsted">${sted ? `<p>Du var på <b>${T(delNavn(B, sted.k))}</b></p>` : ""}${lestH(B)}</div><div class="hkn"><a class="hoved" href="#${B.id}-videre">${sted ? "Les videre" : "Les boka"}</a>${sted ? `<a href="#${B.id}-innhold">Til forsiden</a>` : ""}<a href="${pdf(B)}" download="${escT(B.navn)}.pdf">Last ned PDF${B.sider ? ` (${B.sider} sider, ${tall(Math.round(B.kb / 102.4) / 10)} MB)` : ""}</a>${harNoe(B) ? `<button type="button" data-null="${B.id}">Start på nytt</button>` : ""}</div>${bokTekst(B.om)}</div></div>
<div class="hinnh bok ${bokStil(B)}" style="--bs:17px">${bokInnhold({ ...B, kap: B.kap.map(([navn, d]) => ({ navn, del: d.map(n => ({ navn: n })) })), ord: B.harOrd ? { x: 1 } : {} })}</div></div>`;
  MERKER.lestKap(B.id, B.kap.length).forEach((p, i) => { const e = H.querySelectorAll(".hinnh .b-il")[i]; if (e) e.querySelector("span").insertAdjacentHTML("beforeend", lestKapH(p)); });
}
// Navnet på delen man var i, ut fra lista (selve boka er ikke hentet ennå)
function delNavn(B, k) { const m = /^(\d+)([A-Z]?)/.exec(k), K = m && B.kap[m[1] - 1]; if (!K) return { innhold: "Innhold", fasit: "Fasit", ord: "Ordliste", maal: "Kompetansemålene" }[k] || ""; const d = m[2] && K[1][m[2].charCodeAt(0) - 65]; return d ? `${m[1]}${m[2]} ${d}` : `${m[1]} ${K[0]}`; }
// Bøkene man har begynt på, den siste først
const begynt = () => { const s = MERKER.steder(); return Object.keys(s).map(id => ({ B: BOKLISTE.find(b => b.id === id), s: s[id] })).filter(x => x.B && x.s && x.s.k).sort((a, b) => b.s.t - a.s.t); };
// Linja som viser hvor mye av boka som er lest
const lestP = B => MERKER.prosent(MERKER.lestAndel(B.id, B.kap.length)), lestH = B => { const p = lestP(B); return `<span class="lestl${p === 100 ? " ferdig" : ""}"><i class="lest" style="--p:${p / 100}"></i><em>${p === 100 ? "✓ Lest" : p ? p + " % lest" : "Ikke begynt"}</em></span>`; };
const harNoe = (B, s = MERKER.steder()) => !!s[B.id] || lestP(B) > 0, startet = () => { const s = MERKER.steder(); return BOKLISTE.filter(B => harNoe(B, s)).sort((a, b) => ((s[b.id] || {}).t || 0) - ((s[a.id] || {}).t || 0)); };

/* ---------- Start på nytt ----------  Én bok (fra siden om boka), eller flere på en gang (fra hylla) */
function startPaaNytt(id) {
  const l = id ? BOKLISTE.filter(b => b.id === id) : startet(); if (!l.length) return; const D = document.createElement("dialog"); D.className = "hnytt"; D.setAttribute("aria-labelledby", "hn-t");
  D.innerHTML = `<form method="dialog"><h2 id="hn-t">${id ? `Starte ${escT(l[0].navn)} på nytt?` : "Hvilke bøker vil du starte på nytt?"}</h2><p>Fremdriften blir 0 %, og boka åpner på første side.</p>${id ? "" : `<div class="hn-l"><label class="alle"><input type="checkbox" data-alle><span>Alle</span></label>${l.map(b => `<label><input type="checkbox" value="${b.id}"><span>${escT(b.navn)}</span><small>${lestP(b)} %</small></label>`).join("")}</div>`}
<label class="ogsaa"><input type="checkbox" data-og><span>Slett også notater, farger, tegninger og bokmerker</span></label><div class="hkn"><button value="nei">Avbryt</button><button value="ja" class="hoved">Start på nytt</button></div></form>`;
  const b = [...D.querySelectorAll("input[value]")], alle = D.querySelector("[data-alle]"), ja = D.querySelector("[value=ja]"), valgt = () => id ? [id] : b.filter(x => x.checked).map(x => x.value), sjekk = () => { ja.disabled = !valgt().length; if (alle) { alle.checked = b.every(x => x.checked); alle.indeterminate = !alle.checked && b.some(x => x.checked); } };
  D.addEventListener("change", e => { if (e.target === alle) b.forEach(x => { x.checked = alle.checked; }); sjekk(); }); sjekk();
  D.onclose = () => { const v = valgt(), og = D.querySelector("[data-og]").checked; D.remove(); if (D.returnValue !== "ja" || !v.length) return; const angre = MERKER.nullstill(v, og), y = scrollY; rute(); scrollTo(0, y); beskjed(v.length === 1 ? `${BOKLISTE.find(x => x.id === v[0]).navn} er startet på nytt.` : `${v.length} bøker er startet på nytt.`, () => { angre(); const y = scrollY; rute(); scrollTo(0, y); }); };
  document.body.append(D); D.showModal();
}
let beskTid = 0; function beskjed(t, angre) { document.querySelectorAll(".hbesk").forEach(e => e.remove()); clearTimeout(beskTid); const e = document.createElement("div"); e.className = "hbesk"; e.setAttribute("role", "status"); e.innerHTML = `<span>${escT(t)}</span><button type="button">Angre</button>`; e.lastChild.onclick = () => { e.remove(); angre(); }; document.body.append(e); beskTid = setTimeout(() => e.remove(), 9000); }

// Noen ganger svarer nettstedet ikke på én av filene. Da lastes siden på nytt én gang av seg selv, og først etter det får man knappen
function proevIgjen() { try { const t = +sessionStorage.getItem("bok-igjen") || 0; if (Date.now() - t < 30000 || navigator.onLine === false) return false; sessionStorage.setItem("bok-igjen", Date.now()); } catch (e) { return false; } setTimeout(() => location.reload(), 900); return true; }
async function visKapittel(B, del) {
  const nokkel = `${B.id}-${del}`, f = forste; document.title = B.navn; if (!(BOKER[B.id] && BOKER[B.id].klar)) { LESER.lukk(); H.innerHTML = `<p class="h-vent">Henter ${escT(B.navn)} …</p>`; }
  let b; try { b = await hentBok(B); } catch (e) { console.error(e); if (naa !== nokkel) return; if (proevIgjen()) return; H.innerHTML = `<p class="h-vent">Fikk ikke hentet boka. Sjekk nettet, og prøv igjen.<br><br><button class="svkn" type="button" onclick="location.reload()">Prøv igjen</button></p>`; return; }
  if (naa === nokkel && !LESER.aapne(B, b, del, f, forside)) location.replace("#" + B.id);
}
function rute() {
  const a = decodeURIComponent(location.hash.slice(1)), m = /^(.+?)-(\d+[A-Z]|\d+|videre|innhold|fasit|ord|maal)$/.exec(a), hel = BOKLISTE.find(b => b.id === a), B = hel || (m && BOKLISTE.find(b => b.id === m[1])) || BOKLISTE.find(b => a.startsWith(b.id + "-")), til = document.getElementById("h-tilbake"), ti = document.getElementById("h-tittel"); naa = a;
  if (a === "nullstill") { history.replaceState(null, "", "#"); naa = ""; rute(); return startPaaNytt(); }
  if (/^for\//.test(a)) { const [, t, f, ku] = a.split("/"), l = BOKLISTE.filter(b => b.trinn === +t && b.fag.includes(f)), x = l.filter(b => !ku || b.kurs === ku); if (x.length === 1) return void location.replace("#" + x[0].id); fagValg = BOKLISTE.some(b => b.fag.includes(f)) ? fagKode(BOKLISTE.find(b => b.fag.includes(f))) : ""; mittTrinn = +t; return visHylle(); }
  til.href = !B ? "../" : hel ? "#" : "#" + B.id; til.textContent = !B ? "← Skolen" : hel ? "← Bokhylla" : "← Innhold"; ti.textContent = B && !hel ? B.navn : ""; H.classList.toggle("lesing", !!B && !hel);
  if (!B || hel) LESER.lukk(); if (!B) visHylle(); else if (hel) visBok(B); else visKapittel(B, a.slice(B.id.length + 1)); if (!B || hel) scrollTo(0, 0); forste = false;
}
H.addEventListener("click", e => {
  const k = e.target.closest("button"); if (!k) return;
  if (k.dataset.null !== undefined) return startPaaNytt(k.dataset.null);
  if (k.dataset.fag !== undefined) { fagValg = k.dataset.fag; lagre({ fag: fagValg }); visHylle(); }
});
addEventListener("hashchange", rute); MERKER.foerTelling(BOKLISTE); rute();
// Stedet kan være flyttet på en annen enhet mens hylla lå åpen
document.addEventListener("konto-hentet", () => { MERKER.foerTelling(BOKLISTE); if (!LESER.S && !sok) rute(); }); addEventListener("pageshow", e => { if (e.persisted && !LESER.S) rute(); });
})();
