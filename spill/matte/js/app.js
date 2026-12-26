/* Mattestykker: ti stykker i hver runde, alene eller i et rom. Selve regnestykkene, svarene, tipsene og tegningene lages i js/oppgaver.js.
   Lagres i localStorage «skuff-matte-v1»: s = stjerner per nivå, r = beste poengsum, ok/feil = hvor mange ganger hvert stykke i gangetabellen («7·8»)
   er tatt på første forsøk eller bommet på. Alle tall øker bare, så /barn/synk.js kan slå sammen to enheter. */
const PER = 10, FULL = 4, NOKKEL = "skuff-matte-v1", TABELL = []; for (let a = 1; a <= 10; a++) for (let b = 1; b <= 10; b++) TABELL.push([a, b]);
let S, runde = null;
const lesAlt = () => { const s = les(NOKKEL, {}); S = { s: {}, r: {}, ok: {}, feil: {}, ...(s && typeof s === "object" ? s : {}) }; for (const k of ["s", "r", "ok", "feil"]) if (!S[k] || typeof S[k] !== "object" || Array.isArray(S[k])) S[k] = {}; }, lagre = () => skriv(NOKKEL, S); lesAlt();
const samlet = () => TABELL.filter(([a, b]) => S.ok[gangenokkel(a, b)] > 0).length;

/* ---------- Tale ---------- */
const kanSnakke = "speechSynthesis" in window;
function si(t, alltid) { if (!kanSnakke || !alltid && !(window.STEMME && STEMME.paa())) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices().find(x => /^(nb|no)/i.test(x.lang)); u.lang = "nb-NO"; u.rate = .92; if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {} }

/* ---------- Stykket på tavla ---------- */
const pynt = t => esc(t).replace(/(\d+)\/(\d+)/g, `<span class="brok" role="img" aria-label="$1 over $2"><i>$1</i><i>$2</i></span>`);
const tavle = (t, vist) => { const s = vist ? medSvar(t) : t, n = String(fasit(t)); let h = pynt(s); if (vist) h = t.includes("?") ? pynt(t).replace("?", `<em>${n}</em>`) : h.replace(new RegExp(n + "$"), `<em>${n}</em>`); return `<p class="stykke${s.length > 9 ? " lang" : ""}">${h}</p>`; };
const sporsmalet = t => t.includes("x") ? "Hva er x?" : t.includes("?") ? "Hvilket tall mangler?" : "Hva blir svaret?";
// Hele utregningen. Er den bare stykket med svaret, står det alt på tavla.
const utregning = t => slikt(t) === medSvar(t) ? "" : `<p class="slik">${pynt(slikt(t))}</p>`, forklart = t => utregning(t) + tegning(t);

/* ---------- Forsiden ---------- */
const stjerner = n => `<span class="stj" aria-label="${n} av 3 stjerner">${[1, 2, 3].map(i => `<i class="${i <= n ? "paa" : ""}">★</i>`).join("")}</span>`;
function forside() {
  TIMER.stopp(); runde = null; const kort = n => `<button class="nivaa" data-nivaa="${n.id}"><span class="e" aria-hidden="true">${n.ikon}</span><span class="t"><b>${n.navn}</b><span>${n.om}</span>${stjerner(S.s[n.id] || 0)}</span></button>`;
  $("nivaaer").innerHTML = NIVAAER.filter(n => !n.tema).map(kort).join(""); $("deler").innerHTML = NIVAAER.filter(n => n.tema).map(kort).join(""); $("bokantall").textContent = `${samlet()} av 100 ruter`; $("bokstrek").style.width = samlet() + "%"; vis("s-oppsett");
}

/* ---------- En runde ---------- */
// Stykker fra gangetabellen man ikke har tatt eller har bommet på, kommer oftere
const vekt = t => { const k = tabellrute(t); return !k ? 1 : 1 + (S.ok[k] ? 0 : 2) + Math.max(0, (S.feil[k] || 0) - (S.ok[k] || 0)) * 1.5; };
function start(id, liste) { const n = NIVAAER.find(x => x.id === id); runde = { n, liste: liste || lagRunde(n, PER, vekt), i: 0, poeng: 0, bom: [], ny: 0, ov: !!liste, svart: false }; lyd(); vis("s-spill"); sporsmal(); }
function sporsmal() {
  const r = runde, k = r.liste[r.i], n = r.n; Object.assign(r, { k, svart: false, ute: 0, hint: [], feil: [], fjernet: [], tekst: {}, verdt: FULL, valg: n.skriv ? null : lagSvar(k, n.valg) });
  $("prikker").innerHTML = r.liste.map((x, i) => `<i class="${i < r.i ? (r.bom.includes(x) ? "bom" : "ok") : i === r.i ? "naa" : ""}"></i>`).join(""); $("prikker").setAttribute("aria-label", `Stykke ${r.i + 1} av ${r.liste.length}`); $("poeng").textContent = r.poeng; $("tavle").innerHTML = tavle(k); $("sporsmal").textContent = sporsmalet(k); $("svar").innerHTML = ""; $("svar").hidden = true; $("hint").hidden = false; tegnValg(); tegnHint(); scrollTo(0, 0);
  if (n.skriv) $("skriv").focus({ preventScroll: true }); lesSporsmal(); TIMER.start(() => svar(null, true));
}
const opplest = (t, valg) => { const s = uttale(t); return (t.includes("x") ? `Hva er x når ${s}?` : t.includes("?") ? s + "?" : `Hva er ${s.replace(/^./, c => c.toLowerCase())}?`) + (valg ? " " + valg.join(", ").replace(/, ([^,]*)$/, " eller $1") + "?" : ""); };
const lesSporsmal = alltid => { const r = runde; if (r) si(opplest(r.k, r.valg && r.valg.filter(x => !r.fjernet.includes(x) && !r.feil.includes(x))), alltid); };
function tegnValg() {
  const r = runde, rett = fasit(r.k); if (r.valg) { $("valg").innerHTML = r.valg.map((x, i) => `<button class="valg${r.svart && x === rett ? " riktig" : r.feil.includes(x) ? " feil" : ""}" data-svar="${x}" ${r.svart || r.feil.includes(x) || r.fjernet.includes(x) ? "disabled" : ""}${r.fjernet.includes(x) ? " data-fjernet" : ""}><small aria-hidden="true">${i + 1}</small>${x}</button>`).join(""); return; }
  if (r.svart) { $("valg").innerHTML = ""; return; }
  $("valg").innerHTML = `<form id="skjema" autocomplete="off"><input class="felt" id="skriv" inputmode="numeric" maxlength="7" aria-label="Skriv svaret" placeholder="Skriv svaret" enterkeyhint="done"><button class="big" type="submit">Svar</button></form>${r.feil.length ? `<p class="small">Ikke ${r.feil.join(" eller ")}. Prøv en gang til.</p>` : ""}`;
}

/* ---------- Hint ----------  Hvert hint koster ett poeng, men et riktig svar gir alltid minst ett. */
const HINT = {
  tips: { ikon: "💡", navn: "Tips", kan: () => true, tekst: tipset },
  tegning: { ikon: "🔵", navn: "Tegning", kan: r => !!tegning(r.k), tekst: tegning, html: true },
  fjern: { ikon: "✂️", navn: "Fjern gale svar", kan: r => !!r.valg && r.valg.length - r.fjernet.length - r.feil.length > 2, tekst: () => "Noen av de gale svarene er borte.", gjor: r => { const g = bland(r.valg.filter(x => x !== fasit(r.k) && !r.feil.includes(x) && !r.fjernet.includes(x))); r.fjernet.push(...g.slice(0, Math.max(1, g.length - 1))); } }
};
function tegnHint() {
  const r = runde; if (!r || r.svart) return; $("hintknapper").innerHTML = Object.entries(HINT).filter(([id, h]) => r.hint.includes(id) || h.kan(r)).map(([id, h]) => `<button class="chip" data-hint="${id}" ${r.hint.includes(id) ? `aria-pressed="true" disabled` : ""}>${h.ikon} ${h.navn}</button>`).join("");
  $("verdt").textContent = `Riktig svar gir ${r.verdt} poeng`; $("hinttekst").innerHTML = r.hint.map(id => HINT[id].html ? r.tekst[id] : `<p>${HINT[id].ikon} ${pynt(r.tekst[id])}</p>`).join("");
}
function brukHint(id) { const r = runde, h = HINT[id]; if (!r || r.svart || r.hint.includes(id) || !h.kan(r)) return; r.tekst[id] = h.tekst(r.k); r.hint.push(id); if (h.gjor) h.gjor(r); r.verdt = Math.max(1, r.verdt - 1); tone(520, 0, .1, .12, "triangle"); if (id === "fjern") tegnValg(); tegnHint(); if (!h.html) si(uttale(r.tekst[id])); }

/* ---------- Svaret ----------  Feil én gang: prøv igjen for ett poeng. Feil to ganger, eller tiden er ute: svaret vises. */
// Teller for gangetabellen. Svarer med hvor mange nye ruter det ble (7 · 8 og 8 · 7 er det samme stykket).
function tell(t, ok) { const k = tabellrute(t), for_ = samlet(); if (!k) return 0; const o = S[ok ? "ok" : "feil"]; o[k] = (o[k] || 0) + 1; lagre(); if (ok) mynter(); return samlet() - for_; }
function svar(x, ute) {
  const r = runde; if (!r || r.svart) return; const rett = fasit(r.k), ok = x === rett;
  if (!ok) { if (!ute) r.feil.push(x); r.verdt = 1; if (!r.bom.includes(r.k)) { r.bom.push(r.k); tell(r.k, false); } PIP.pass(); vibrer(80); if (!ute && r.feil.length < 2 && (!r.valg || r.valg.length - r.fjernet.length - r.feil.length > 1)) { tegnValg(); tegnHint(); const b = $("tavle"); b.classList.remove("rist"); void b.offsetWidth; b.classList.add("rist"); if (!r.valg) $("skriv").focus({ preventScroll: true }); return; } }
  TIMER.stopp(); r.svart = true; r.ute = ute ? Date.now() : 0; const p = ok ? r.verdt : 0; r.poeng += p; if (ok) { PIP.riktig(); if (!r.feil.length) r.ny += tell(r.k, true); }
  tegnValg(); $("tavle").innerHTML = tavle(r.k, true); $("hint").hidden = true; $("poeng").textContent = r.poeng; const s = $("svar"), siste = r.i + 1 >= r.liste.length; s.hidden = false; s.className = "box svar " + (ok ? "ok" : "bom");
  s.innerHTML = `<div class="rad1"><p class="dom">${ok ? "Riktig!" : `${ute ? "Tida gikk ut. " : ""}Svaret er ${rett}`}${p ? ` <b>+${p}</b>` : ""}</p><button class="big teal" id="neste">${siste ? "Se resultatet" : "Neste"}</button></div>${ok && !r.hint.length && !r.feil.length ? utregning(r.k) : forklart(r.k)}`; $("neste").focus({ preventScroll: true }); const b = s.getBoundingClientRect(); if (b.top + 90 > innerHeight) s.scrollIntoView({ block: "nearest", behavior: rolig() ? "auto" : "smooth" }); si(ok ? "Riktig!" : (ute ? "Tida gikk ut. " : "") + "Svaret er " + rett);
}
// Et trykk på et svar i det tiden går ut, skal ikke hoppe rett til neste stykke
function neste() { const r = runde; if (!r || !r.svart || Date.now() - r.ute < 700) return; r.i++; if (r.i < r.liste.length) sporsmal(); else slutt(); }
const mynter = () => { if (typeof SKATT === "undefined") return; const n = Math.floor(samlet() / 10); let sum = 0; for (let i = 1; i <= n; i++) sum += SKATT.gi(5, "matte", "matte-ruter-" + i * 10) || 0; if (runde) runde.mynt = (runde.mynt || 0) + sum; };
function slutt() {
  const r = runde, maks = r.liste.length * FULL, andel = r.poeng / maks, st = andel >= .9 ? 3 : andel >= .65 ? 2 : andel >= .35 ? 1 : 0, rekord = !r.ov && r.poeng > (S.r[r.n.id] || 0) && S.r[r.n.id] > 0; let m = r.mynt || 0;
  if (!r.ov) { const for0 = S.s[r.n.id] || 0; S.s[r.n.id] = Math.max(for0, st); S.r[r.n.id] = Math.max(S.r[r.n.id] || 0, r.poeng); lagre(); if (typeof SKATT !== "undefined") for (let i = for0 + 1; i <= st; i++) m += SKATT.gi(3, "matte", `matte-${r.n.id}-${i}`) || 0; }
  if (st === 3 || r.ov && !r.bom.length) { konfetti(); PIP.seier(); } else PIP.riktig();
  if (window.KONTO) KONTO.resultat("matte", `Mattestykker, ${r.n.navn}: ${r.poeng} av ${maks} poeng${rekord ? " (rekord)" : ""}`, { nivaa: r.n.id, stjerner: r.ov ? null : st });
  $("resultat").innerHTML = `${r.ov ? "" : `<div class="stjstor">${stjerner(st)}</div>`}<h2>${r.ov ? r.bom.length ? "Bra øvd!" : "Nå kan du dem alle!" : ["Bra prøvd!", "Bra!", "Kjempebra!", "Fantastisk!"][st]}</h2><p class="stor">${r.poeng}<small> av ${maks} poeng</small></p>${rekord ? `<p class="small">Ny rekord på ${esc(r.n.navn)}!</p>` : ""}${r.ny ? `<p>${r.ny === 1 ? "Én ny rute" : r.ny + " nye ruter"} i gangetabellen din.</p>` : ""}${m ? `<p class="small">+${m} mynter i skattkammeret</p>` : ""}`;
  $("bommet").hidden = !r.bom.length; $("bomliste").innerHTML = r.bom.map(k => `<button class="mini" data-se="${esc(k)}">${pynt(k)}</button>`).join(""); $("igjen").textContent = r.ov ? "Ny runde på " + r.n.navn : "Spill igjen"; const n = !r.ov && st >= 2 && !r.n.tema ? NIVAAER[NIVAAER.indexOf(r.n) + 1] : null; $("opp").hidden = !n || !!n.tema; if (n && !n.tema) $("opp").textContent = "Neste nivå: " + n.navn; vis("s-slutt");
}

/* ---------- Gangetabellen ---------- */
function bok() {
  $("boktekst").textContent = `${samlet()} av 100 ruter. Du får en rute når du klarer gangestykket på første forsøk. 7 · 8 og 8 · 7 er det samme, så da får du begge.`; const tall = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  $("tabell").innerHTML = `<tr><th scope="col">·</th>${tall.map(b => `<th scope="col">${b}</th>`).join("")}</tr>` + tall.map(a => `<tr><th scope="row">${a}</th>${tall.map(b => { const har = S.ok[gangenokkel(a, b)] > 0; return `<td><button class="${har ? "har" : ""}" data-se="${a} · ${b}" aria-label="${a} ganger ${b}${har ? ", tatt" : ""}">${har ? a * b : ""}</button></td>`; }).join("")}</tr>`).join(""); vis("s-bok");
}
function seStykke(t) { $("stykkeinni").innerHTML = `${tavle(t, true)}${forklart(t)}${kanSnakke ? `<button class="chip" data-si="${esc(t)}" aria-label="Hør stykket">🔊 Hør</button>` : ""}`; aapne($("stykkedlg")); $("stykkedlg").scrollTop = 0; }

/* ---------- Knappene ---------- */
document.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.nivaa) start(d.nivaa); else if (d.svar) svar(+d.svar); else if (d.hint) brukHint(d.hint); else if (d.se) seStykke(d.se); else if (d.si) si(uttale(medSvar(d.si)), true);
  else if (b.id === "neste") neste(); else if (b.id === "bokknapp") bok(); else if (b.id === "igjen") start(runde.n.id); else if (b.id === "opp") start(NIVAAER[NIVAAER.indexOf(runde.n) + 1].id); else if (b.id === "ovfeil") start(runde.n.id, bland(runde.bom)); else if (b.id === "hor") lesSporsmal(true); else if (b.hasAttribute("data-hjem")) { try { speechSynthesis.cancel(); } catch (x) {} forside(); } else if (b.hasAttribute("data-lukk")) lukk($("stykkedlg")); });
document.addEventListener("submit", e => { if (e.target.id !== "skjema") return; e.preventDefault(); const t = $("skriv").value.replace(/\s/g, ""); if (!/^\d+$/.test(t)) { $("skriv").value = ""; return $("skriv").focus(); } svar(+t); });
document.addEventListener("keydown", e => { if (e.target.matches("input") || e.ctrlKey || e.metaKey || $("stykkedlg").open || !$("s-spill").classList.contains("on")) return; const r = runde, x = r && r.valg && !r.svart ? r.valg[+e.key - 1] : undefined; if (x !== undefined && !r.feil.includes(x) && !r.fjernet.includes(x)) svar(x); });
window.SYNK_NYTT = () => { lesAlt(); if (!runde && $("s-oppsett").classList.contains("on")) forside(); };
TIMER.oppsett({ spill: "matte", paa: s => `${s} sekunder på hvert stykke. Går tida ut, får du se svaret.` }); forside();

/* ---------- Flere spillere ----------  Rommene, poengene og tegningen er i /spill/rom.js. Der velger man alltid mellom fire svar, også på Mattemester. */
ROM.start({
  spill: "matte", navn: "Mattestykker", ett: "Stykke", noe: "stykker",
  nivaaer: NIVAAER.map(n => ({ id: n.id, navn: n.navn, ikon: n.ikon })),
  lag: (id, antall, brukt) => { const n = NIVAAER.find(x => x.id === id); return lagRunde(n, antall, () => 1, brukt).map(t => { const v = lagSvar(t, n.valg); return [t, v.map(String), v.indexOf(fasit(t))]; }); },
  sporsmal: s => sporsmalet(s[0]), bilde: (s, vist) => tavle(s[0], vist), svar: v => v, fasit: s => "Svaret er " + s[1][s[2]], etter: s => forklart(s[0]), rad: s => `<span>${pynt(medSvar(s[0]))}</span>`,
  les: s => opplest(s[0], s[1]), si, tell, hjem: forside
});
