/* Bokhylla og leseren. BOKLISTE (liste.js) har navnene på alle bøkene; selve bøkene hentes når de åpnes.
   Adresser: #  hylla, #<bok>  om boka, #<bok>-3  kapittel 3, #<bok>-3B  delkapittel, #<bok>-fasit, #<bok>-ord, #<bok>-maal */
(() => {
const H = document.getElementById("h"), LAGER = "skuff-boker-v1", husk = () => { try { return JSON.parse(localStorage.getItem(LAGER)) || {}; } catch (e) { return {}; } }, lagre = o => { try { localStorage.setItem(LAGER, JSON.stringify({ ...husk(), ...o })); } catch (e) {} };
let fagValg = husk().fag || "", sok = "", mittTrinn = null, taler = null, naa = "";
const fagNavn = b => b.fag.length > 1 ? "Norsk" : FAG[b.fag[0]].navn, fagKode = b => b.fag.length > 1 ? "norsk" : b.fag[0], pdf = b => BOKPDF + b.id + ".pdf", elevTrinn = () => { try { const s = JSON.parse(localStorage.getItem("skuff-stjernereisen-v1")) || {}; const k = parseInt((s.innst || {}).klasse, 10); return k >= 0 ? k : String(s.start || "-1").split(",").map(Number).sort((a, b) => a - b)[1] ?? -1; } catch (e) { return -1; } };
const forside = b => b.bilde ? `<img src="forsider/${b.id}.webp?v=${b.bilde}" alt="Forsiden på ${escT(b.navn)}" loading="lazy" width="420" height="594">` : bokForside(b);
const kort = b => `<a href="#${b.id}">${forside(b)}<span>${escT(b.navn)}</span><small>${escT(b.under)}</small></a>`;
const hentet = {}, hentSkript = src => hentet[src] || (hentet[src] = new Promise((ok, nei) => { const s = document.createElement("script"); s.src = src; s.async = false; s.onload = ok; s.onerror = () => { delete hentet[src]; s.remove(); nei(new Error("Får ikke hentet " + src)); }; document.head.append(s); }));
async function hentBok(B) {
  if (BOKER[B.id] && BOKER[B.id].klar) return BOKER[B.id];
  await Promise.all([hentFor(B.ferd.map(id => FERD[id]).filter(Boolean)), ...B.tegn.map(t => hentFil(t))]);   // tegningene først: bøkene henter figurer fra dem med en gang de leses
  await Promise.all(B.filer.map(([f, v]) => hentSkript(`innhold/${f}.js?v=${v}`)));
  const b = BOKER[B.id]; bokKap(b); b.klar = 1; return b;
}

function visHylle() {
  document.title = "Lærebøkene"; const fag = ["norsk", "matte", "engelsk", "samfunn", "natur", "krle", "fysikk", "kjemi", "biologi", "mathelse", "musikk"].filter(f => BOKLISTE.some(b => fagKode(b) === f)), navn = Object.fromEntries(BOKLISTE.map(b => [fagKode(b), fagNavn(b)])), l = BOKLISTE.filter(b => !fagValg || fagKode(b) === fagValg), mitt = mittTrinn ?? elevTrinn(), trinn = [...new Set(l.map(b => b.trinn))].sort((a, b) => (b === mitt) - (a === mitt) || a - b), sist = husk().sist, S = sist && BOKLISTE.find(b => sist.replace(/-\d+[A-Z]?$|-(fasit|ord|maal)$/, "") === b.id);
  H.innerHTML = `<h1>Lærebøkene</h1><p class="h-ing">Én bok for hvert fag og trinn, fra førskolen til VG3. Les her, eller last ned som PDF og skriv ut.${BOKLISTE.length < 112 ? ` ${BOKLISTE.length} bøker er klare, og flere kommer etter hvert.` : ""}</p>
<div class="hsok"><input type="search" id="hs" placeholder="Søk etter et tema, for eksempel brøk" aria-label="Søk i bøkene" value="${escT(sok)}">${S && sist !== S.id ? `<div class="hkn" style="margin:0"><a href="#${sist}">Fortsett i ${escT(S.navn)}</a></div>` : ""}</div>
<div class="hfag" role="group" aria-label="Fag"><button type="button" data-fag="" aria-pressed="${!fagValg}">Alle fag</button>${fag.map(f => `<button type="button" data-fag="${f}" aria-pressed="${f === fagValg}">${escT(navn[f])}</button>`).join("")}</div><div id="hr"></div>`;
  const vis = () => { const q = sok.trim().toLowerCase(), r = document.getElementById("hr");
    if (q.length < 2) { r.innerHTML = trinn.map(t => `<section class="hhylle"><h2>${escT(TRINN[t].navn)}</h2><div class="hbokr">${l.filter(b => b.trinn === t).map(kort).join("")}</div></section>`).join(""); return; }
    const treff = l.flatMap(b => [...(b.navn.toLowerCase().includes(q) ? [[b, "", b.navn]] : []), ...b.kap.flatMap(([n, d], i) => [...(n.toLowerCase().includes(q) ? [[b, "-" + (i + 1), n]] : []), ...d.flatMap((x, j) => x.toLowerCase().includes(q) ? [[b, `-${i + 1}${BOKST[j].toUpperCase()}`, x]] : [])])]).sort((a, b) => Math.abs(a[0].trinn - mitt) - Math.abs(b[0].trinn - mitt)).slice(0, 60);
    r.innerHTML = treff.length ? `<ul class="htreff">${treff.map(([b, a, n]) => `<li><a href="#${b.id}${a}"><span>${T(n)}</span><small>${escT(b.navn)}</small></a></li>`).join("")}</ul>` : `<p>Fant ingenting. Prøv et annet ord.</p>`; };
  vis(); document.getElementById("hs").addEventListener("input", e => { sok = e.target.value; vis(); });
}
function visBok(B) {
  document.title = B.navn; H.innerHTML = `<div style="--f:${bokFarge(B)}"><div class="hbok">${forside(B)}<div><h1>${escT(B.navn).replace("skunnskap", "s&shy;kunnskap")}</h1><p class="h-ing">${T(B.under)}</p></div><div class="om">${bokTekst(B.om)}<div class="hkn"><a class="hoved" href="#${B.id}-1">Les boka</a><a href="${pdf(B)}" download="${escT(B.navn)}.pdf">Last ned PDF${B.sider ? ` (${B.sider} sider, ${tall(Math.round(B.kb / 102.4) / 10)} MB)` : ""}</a></div></div></div>
<div class="hinnh bok ${bokStil(B)}" style="--bs:17px">${bokInnhold({ ...B, kap: B.kap.map(([navn, d]) => ({ navn, del: d.map(n => ({ navn: n })) })), ord: B.harOrd ? { x: 1 } : {} })}</div></div>`;
}
const LESER = "p,li,h4,h5,figcaption,td,th";
function lesHoyt(knapp, del) {
  const er = knapp.getAttribute("aria-pressed") === "true"; stoppTale(); if (er || !("speechSynthesis" in window)) return;
  const l = [...del.querySelectorAll(LESER)].filter(e => !e.closest(".b-oppgaver") && !e.closest("svg") && !e.querySelector(LESER) && e.textContent.trim()); knapp.setAttribute("aria-pressed", "true"); knapp.textContent = "Stopp"; const min = taler = { knapp }; let i = 0;
  const neste = () => { document.querySelectorAll(".leses").forEach(e => e.classList.remove("leses")); if (taler !== min) return; if (i >= l.length) return stoppTale(); const e = l[i++], u = new SpeechSynthesisUtterance(e.textContent.replace(/−/g, " minus ").replace(/·/g, " ganger ")), v = speechSynthesis.getVoices(), en = e.querySelector("[lang=en]") && e.querySelector("[lang=en]").textContent.length > e.textContent.length * .7; u.lang = en ? "en-GB" : "nb-NO"; const s = v.find(x => en ? /^en[-_]GB/i.test(x.lang) : /^(nb|no)/i.test(x.lang)); if (s) u.voice = s; u.rate = .92; u.onend = neste; u.onerror = () => { if (taler === min) stoppTale(); }; e.classList.add("leses"); const r = e.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight) e.scrollIntoView({ block: "center", behavior: "smooth" }); speechSynthesis.speak(u); };
  speechSynthesis.cancel(); neste();
}
function stoppTale() { if (!taler) return; const k = taler.knapp; taler = null; try { speechSynthesis.cancel(); } catch (e) {} k.setAttribute("aria-pressed", "false"); k.textContent = "🔊 Les høyt"; document.querySelectorAll(".leses").forEach(e => e.classList.remove("leses")); }

async function visKapittel(B, del) {
  const nokkel = `${B.id}-${del}`; document.title = B.navn; if (!(BOKER[B.id] && BOKER[B.id].klar)) H.innerHTML = `<p class="h-vent">Henter ${escT(B.navn)} …</p>`;
  let b; try { b = await hentBok(B); } catch (e) { console.error(e); if (naa === nokkel) H.innerHTML = `<p class="h-vent">Fikk ikke hentet boka. Sjekk nettet, og prøv igjen.<br><br><button class="svkn" type="button" onclick="location.reload()">Prøv igjen</button></p>`; return; }
  if (naa !== nokkel) return; const K = bokKap(b), m = /^(\d+)([A-Z]?)$/.exec(del), i = m ? +m[1] - 1 : -1, skall = h => { H.innerHTML = `<div class="hside bok ${bokStil(b)}" data-trinn="${b.trinn}" style="--f:${bokFarge(b)}">${h}</div>`; };
  const ledd = [...K.map((k, n) => [String(n + 1), `${n + 1} ${k.navn}`]), ["fasit", "Fasit"], ...(Object.keys(b.ord).length ? [["ord", "Ordliste"]] : []), ...(b.sett.length ? [["maal", "Kompetansemålene"]] : [])], her = ledd.findIndex(x => x[0] === (m ? m[1] : del)); if (her < 0) return void (location.hash = b.id);
  if (m) {
    const { h, svar } = bokKapittel(b, i), S = Object.fromEntries(svar.flatMap(d => d.l)); skall(h);
    H.querySelectorAll(".b-opg,.b-tenk").forEach(e => { const s = S[e.querySelector(".b-nr").textContent]; if (s) e.lastElementChild.insertAdjacentHTML("beforeend", `<div><button type="button" class="svkn" aria-expanded="false">Vis svaret</button></div><div class="svar" hidden>${s}</div>`); });
    H.querySelectorAll(".b-del").forEach((e, j) => { if ("speechSynthesis" in window) e.insertAdjacentHTML("afterbegin", `<button type="button" class="lesk" aria-pressed="false">🔊 Les høyt</button>`); const f = (K[i].del[j].ferd || []).map(id => FERD[id]).filter(Boolean); if (f.length) e.insertAdjacentHTML("beforeend", `<p class="omer">Øv mer på Skolen: ${f.map(x => `<a href="../ov/#ov/${x.id}/1">${T(x.navn)}</a>`).join(" ")}</p>`); });
  } else skall(del === "fasit" ? `<h2 class="b-h">Fasit</h2>${bokFasit(b)}` : del === "ord" ? `<h2 class="b-h">Ordliste</h2>${bokOrd(b)}` : `<h2 class="b-h">Kompetanse&shy;målene</h2><p class="b-liten">Læreplanen er laget av Utdanningsdirektoratet (LK20). Her ser du hvor i boka du øver på hvert mål.</p>${bokMaalH(b)}`);
  const f = ledd[her - 1], n = ledd[her + 1]; H.insertAdjacentHTML("beforeend", `<nav class="hbunn" aria-label="Kapitler">${f ? `<a href="#${b.id}-${f[0]}">← ${T(f[1])}</a>` : `<a href="#${b.id}">← Innhold</a>`}${n ? `<a href="#${b.id}-${n[0]}">${T(n[1])} →</a>` : ""}</nav>`);
  lagre({ sist: nokkel }); const maal = document.getElementById(nokkel); if (m && m[2] && maal) { const til = () => scrollTo(0, maal.getBoundingClientRect().top + scrollY - 70); til(); document.fonts.ready.then(til); } else scrollTo(0, 0);
}
function rute() {
  stoppTale(); const a = decodeURIComponent(location.hash.slice(1)), m = /^(.+?)-(\d+[A-Z]|\d+|fasit|ord|maal)$/.exec(a), hel = BOKLISTE.find(b => b.id === a), B = hel || (m && BOKLISTE.find(b => b.id === m[1])) || BOKLISTE.find(b => a.startsWith(b.id + "-")), til = document.getElementById("h-tilbake"), ti = document.getElementById("h-tittel"); naa = a;
  if (/^for\//.test(a)) { const [, t, f, ku] = a.split("/"), l = BOKLISTE.filter(b => b.trinn === +t && b.fag.includes(f)), x = l.filter(b => !ku || b.kurs === ku); if (x.length === 1) return void location.replace("#" + x[0].id); fagValg = BOKLISTE.some(b => b.fag.includes(f)) ? fagKode(BOKLISTE.find(b => b.fag.includes(f))) : ""; mittTrinn = +t; return visHylle(); }
  til.href = !B ? "../" : hel ? "#" : "#" + B.id; til.textContent = !B ? "← Skolen" : hel ? "← Bokhylla" : "← Innhold"; ti.textContent = B && !hel ? B.navn : ""; H.classList.toggle("lesing", !!B && !hel);
  if (!B) visHylle(); else if (hel) visBok(B); else visKapittel(B, a.slice(B.id.length + 1)); if (!B || hel) scrollTo(0, 0);
}
H.addEventListener("click", e => {
  const k = e.target.closest("button"); if (!k) return;
  if (k.dataset.fag !== undefined) { fagValg = k.dataset.fag; lagre({ fag: fagValg }); visHylle(); }
  else if (k.classList.contains("svkn") && k.closest(".b-opg,.b-tenk")) { const s = k.parentNode.nextElementSibling, vis = s.hidden; s.hidden = !vis; k.setAttribute("aria-expanded", vis); k.textContent = vis ? "Skjul svaret" : "Vis svaret"; }
  else if (k.classList.contains("lesk")) lesHoyt(k, k.closest(".b-del"));
});
addEventListener("hashchange", rute); addEventListener("pagehide", stoppTale); rute();
})();
