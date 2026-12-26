/* Flagg: gjett landet. Flaggene ligger i flagg/, landene i js/land.js (laget av lag/lag.js) og setningene om dem i js/fakta.js.
   Lagres i localStorage «skuff-flagg-v1»: s = stjerner per nivå, r = beste poengsum, ok/feil = antall ganger hvert flagg er tatt på første forsøk eller bommet på.
   Alle tall øker bare, så /barn/synk.js kan slå sammen to enheter. */
const NIVAAER = [
  { id: "1", navn: "Start", ikon: "🐣", om: "Norden og kjente land", maks: 1, valg: 3 },
  { id: "2", navn: "Lett", ikon: "🙂", om: "Flagg mange har sett", maks: 2, valg: 4 },
  { id: "3", navn: "Middels", ikon: "😎", om: "Fra hele verden", maks: 3, valg: 4 },
  { id: "4", navn: "Vanskelig", ikon: "🤔", om: "Og flere som ligner", maks: 4, valg: 4, lik: 2 },
  { id: "5", navn: "Ekspert", ikon: "🤯", om: "Alle land, og svar som ligner", maks: 5, valg: 5, lik: 4 },
  { id: "6", navn: "Flaggmester", ikon: "👑", om: "Alle land. Du skriver navnet selv", maks: 5, skriv: true },
  ...[["Europa", "🏰"], ["Asia", "🏯"], ["Afrika", "🦁"], ["Nord-Amerika", "🌵"], ["Sør-Amerika", "🦙"], ["Oseania", "🐨"]].map(([d, ikon]) => ({ id: d, navn: d, ikon, del: d, maks: 5, valg: 4, lik: 1 }))
];
const PER = 10, FULL = 4, HINTPOENG = 1, TVILLING = { ID: "MC", MC: "ID", RO: "TD", TD: "RO" }, KODER = Object.keys(LAND), NOKKEL = "skuff-flagg-v1", L = k => { const [navn, hovedstad, del, nivaa, merk, naboer, likner] = LAND[k]; return { navn, hovedstad, del, nivaa, merk, naboer: naboer ? naboer.split(" ") : [], likner: likner.split(" ") }; };
const pulje = n => KODER.filter(k => n.del ? LAND[k][2] === n.del : LAND[k][3] <= n.maks), bilde = k => `flagg/${k.toLowerCase()}.svg`, stor = s => s[0].toUpperCase() + s.slice(1);
let S, runde = null, bokdel = "Europa";
const lesAlt = () => { const s = les(NOKKEL, {}); S = { s: {}, r: {}, ok: {}, feil: {}, ...(s && typeof s === "object" ? s : {}) }; for (const k of ["s", "r", "ok", "feil"]) if (!S[k] || typeof S[k] !== "object" || Array.isArray(S[k])) S[k] = {}; }, lagre = () => skriv(NOKKEL, S); lesAlt();
const samlet = (l = KODER) => l.filter(k => S.ok[k] > 0).length, flaggimg = (k, alt, klasse = "") => `<img class="flagg ${klasse}${k === "NP" ? " fri" : ""}" src="${bilde(k)}" alt="${esc(alt)}" width="640" height="480">`;

/* ---------- Kartet ----------  Bruker kartdataene fra Skolen, som hentes i bakgrunnen. Uten dem finnes ikke karthintet. */
let KART = null; window.KARTDATA = d => { KART = d.kart; if (runde && !runde.svart) tegnHint(); };
const hentKart = () => { if (KART || document.getElementById("kartdata")) return; const s = document.createElement("script"); s.id = "kartdata"; s.src = "/skolen/fag/kart.js"; s.onerror = () => s.remove(); document.body.append(s); };
function kart(k) {
  const del = LAND[k][2], navn = [{ Europa: "europa", Asia: "midtosten", Afrika: "afrika", "Nord-Amerika": "US CA".includes(k) ? "nordamerika" : "mellomamerika", "Sør-Amerika": "soramerika", Oseania: "oseania" }[del], del === "Asia" ? "asia" : "", "verden"].find(n => n && KART[n] && KART[n].egne.split(" ").includes(k) && KART[n].m[k]); if (!navn) return "";
  const K = KART[navn], egne = new Set(K.egne.split(" ")), m = K.m[k], liten = Math.max(m[3], m[4]) < K.b / 14;
  return `<svg class="kart" viewBox="0 0 ${K.b} ${K.h}" role="img" aria-label="Kart der landet er markert"><rect class="hav" width="${K.b}" height="${K.h}"/>${Object.keys(K.d).map(x => `<path d="${K.d[x]}" class="${x === k ? "her" : egne.has(x) ? "land" : "rundt"}"/>`).join("")}${liten ? `<circle cx="${m[0]}" cy="${m[1]}" r="${K.b / 28}" class="ring"/><circle cx="${m[0]}" cy="${m[1]}" r="${K.b / 130}" class="prikk"/>` : ""}</svg>`;
}

/* ---------- Tale ---------- */
const kanSnakke = "speechSynthesis" in window;
function si(t, alltid) { if (!kanSnakke || !alltid && !(window.STEMME && STEMME.paa())) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices().find(x => /^(nb|no)/i.test(x.lang)); u.lang = "nb-NO"; u.rate = .92; if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {} }

/* ---------- Forsiden ---------- */
const stjerner = n => `<span class="stj" aria-label="${n} av 3 stjerner">${[1, 2, 3].map(i => `<i class="${i <= n ? "paa" : ""}">★</i>`).join("")}</span>`;
function forside() {
  TIMER.stopp(); runde = null; const kort = n => { const p = pulje(n); return `<button class="nivaa" data-nivaa="${n.id}"><span class="e" aria-hidden="true">${n.ikon}</span><span class="t"><b>${n.navn}</b><span>${n.om ? n.om + ". " : ""}${p.length} flagg${n.valg && !n.del ? ", " + n.valg + " svar å velge i" : ""}</span>${stjerner(S.s[n.id] || 0)}</span></button>`; };
  $("nivaaer").innerHTML = NIVAAER.filter(n => !n.del).map(kort).join(""); $("deler").innerHTML = NIVAAER.filter(n => n.del).map(kort).join(""); $("bokantall").textContent = `${samlet()} av ${KODER.length} samlet`; $("bokstrek").style.width = samlet() / KODER.length * 100 + "%"; vis("s-oppsett");
}

/* ---------- En runde ---------- */
// Flagg man ikke har samlet eller har bommet på, kommer oftere
function velgFlagg(p, n) { const l = p.map(k => [Math.random() ** (1 / (1 + (S.ok[k] ? 0 : 2) + Math.max(0, (S.feil[k] || 0) - (S.ok[k] || 0)) * 1.5)), k]).sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]); return bland(l); }
// Gale svar: noen som ligner på flagget, resten fra samme verdensdel eller nivå. Aldri to flagg som er helt like.
function lagValg(k, n) {
  const p = pulje(n), ut = [k], ok = x => LAND[x] && !ut.includes(x) && !ut.some(y => TVILLING[y] === x) && (n.del ? p.includes(x) : LAND[x][3] <= n.maks), legg = (l, antall) => { for (const x of l) { if (antall <= 0 || ut.length >= n.valg) return; if (ok(x)) { ut.push(x); antall--; } } };
  if (n.lik) legg([...bland(FAMILIER.filter(f => f.split(" ").includes(k)).flatMap(f => f.split(" "))), ...bland(L(k).likner.slice(0, 6))], n.lik); if (n.id === "1") legg(bland(FAMILIER[0].split(" ")), 1); if (n.maks > 2) legg(bland(p.filter(x => LAND[x][2] === LAND[k][2])), 1); legg(bland(p), 9); return bland(ut);
}
function start(id, liste) { const n = NIVAAER.find(x => x.id === id); hentKart(); runde = { n, liste: liste || velgFlagg(pulje(n), PER), i: 0, poeng: 0, bom: [], ny: [], ov: !!liste, svart: false }; lyd(); vis("s-spill"); sporsmal(); }
function sporsmal() {
  const r = runde, k = r.liste[r.i], n = r.n; Object.assign(r, { k, svart: false, ute: 0, hint: [], feil: [], fjernet: [], verdt: FULL, valg: n.skriv ? null : lagValg(k, n) }); if (r.liste[r.i + 1]) new Image().src = bilde(r.liste[r.i + 1]);
  $("prikker").innerHTML = r.liste.map((x, i) => `<i class="${i < r.i ? (r.bom.includes(x) ? "bom" : "ok") : i === r.i ? "naa" : ""}"></i>`).join(""); $("prikker").setAttribute("aria-label", `Flagg ${r.i + 1} av ${r.liste.length}`); $("poeng").textContent = r.poeng; $("flaggboks").innerHTML = flaggimg(k, "Flagget du skal gjette", "inn"); $("svar").innerHTML = ""; $("svar").hidden = true; $("hint").hidden = false; tegnValg(); tegnHint(); scrollTo(0, 0);
  if (n.skriv && matchMedia("(pointer:fine)").matches) $("skriv").focus(); lesSporsmal(); TIMER.start(() => svar(null, "", true));
}
const lesSporsmal = alltid => { const r = runde; if (!r) return; si("Hvilket land har dette flagget?" + (r.valg ? " " + r.valg.filter(x => !r.fjernet.includes(x) && !r.feil.includes(x)).map(x => LAND[x][0]).join(", ").replace(/, ([^,]*)$/, " eller $1") + "?" : ""), alltid); };
function tegnValg() {
  const r = runde; if (r.valg) { $("valg").innerHTML = r.valg.map((x, i) => `<button class="valg${r.svart && x === r.k ? " riktig" : r.feil.includes(x) ? " feil" : ""}" data-land="${x}" ${r.svart || r.feil.includes(x) || r.fjernet.includes(x) ? "disabled" : ""}${r.fjernet.includes(x) ? " data-fjernet" : ""}><small aria-hidden="true">${i + 1}</small>${esc(LAND[x][0])}</button>`).join(""); return; }
  if (r.svart) { $("valg").innerHTML = ""; return; }
  $("valg").innerHTML = `<form id="skjema" autocomplete="off"><input class="felt" id="skriv" aria-label="Skriv navnet på landet" placeholder="Skriv navnet på landet" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="done"><button class="big" type="submit">Svar</button></form><div class="chips" id="forslag"></div>${r.feil.length ? `<p class="small">Ikke ${r.feil.map(x => esc(x)).join(" eller ")}. Prøv en gang til.</p>` : ""}`;
}
// Skrivefeil tåles når navnet fortsatt ligner mest på det riktige landet
const vask = s => s.toLowerCase().normalize("NFD").replace(/ø/g, "o").replace(/æ/g, "a").replace(/[\u0300-\u036f]/g, "").replace(/^(den|det|de) /, "").replace(/[^a-z]/g, ""), navnene = k => [LAND[k][0], ...(OGSAA[k] || [])].map(vask);
function avstand(a, b) { const d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let f = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, f + (a[i - 1] === b[j - 1] ? 0 : 1)); f = t; } } return d[b.length]; }
function tolk(t, k) { const s = vask(t); if (!s) return null; if ([k, TVILLING[k]].some(x => x && navnene(x).includes(s))) return k; const eksakt = KODER.find(x => navnene(x).includes(s)); if (eksakt) return eksakt; const naer = KODER.map(x => [Math.min(...navnene(x).map(n => avstand(s, n) / Math.max(4, n.length))), x]).sort((a, b) => a[0] - b[0]); return naer[0][0] <= .25 && (naer[1][0] > naer[0][0]) ? naer[0][1] : "?"; }

/* ---------- Hint ----------  Hvert hint koster ett poeng, men et riktig svar gir alltid minst ett. */
const HINT = {
  del: { ikon: "🌍", navn: "Verdensdel", kan: r => !r.n.del && !r.hint.includes("kart"), tekst: k => { const l = L(k); return l.merk === "?" ? k === "EG" ? "Landet ligger både i Afrika og i Asia." : "AM CY".includes(k) ? "Landet ligger i Asia, men blir ofte regnet med til Europa." : "Landet ligger både i Europa og i Asia." : `Landet ligger i ${l.del}.`; } },
  nabo: { ikon: "🤝", navn: "Naboland", kan: r => !!r.n.del, tekst: k => { const l = L(k).naboer.filter(x => LAND[x]).map(x => LAND[x][0]); return l.length ? `Landet grenser til ${bland(l).slice(0, 3).join(" og ").replace(/ og (?=.* og )/g, ", ")}.` : "Landet har ingen naboer på land. Det er en øy eller flere øyer."; } },
  kart: { ikon: "🗺️", navn: "Kart", kan: () => !!KART, tekst: k => kart(k) || "Kartet er for lite til å vise dette landet.", html: true },
  by: { ikon: "🏛️", navn: "Hovedstad", kan: r => L(r.k).merk !== "!", tekst: k => { const l = L(k), a = vask(l.hovedstad).replace(/by$/, ""), b = vask(l.navn); return a.includes(b) || b.includes(a) ? "Hovedstaden heter nesten det samme som landet." : `Hovedstaden heter ${l.hovedstad}.`; } },
  fjern: { ikon: "✂️", navn: "Fjern gale svar", kan: r => !!r.valg && r.valg.length - r.fjernet.length - r.feil.length > 2, tekst: () => "Noen av de gale svarene er borte.", gjor: r => { const g = bland(r.valg.filter(x => x !== r.k && !r.feil.includes(x) && !r.fjernet.includes(x))); r.fjernet.push(...g.slice(0, Math.max(1, g.length - (r.valg.length > 4 ? 2 : 1)))); } },
  bokstav: { ikon: "🔤", navn: "Første bokstav", kan: r => !r.valg, tekst: k => { const n = LAND[k][0].replace(/^(Den|Det|De) /, ""); return `Navnet begynner på «${stor(n)[0]}» og har ${n.replace(/[^\p{L}]/gu, "").length} bokstaver.`; } }
};
function tegnHint() {
  const r = runde; if (!r || r.svart) return; $("hintknapper").innerHTML = Object.entries(HINT).filter(([id, h]) => r.hint.includes(id) || h.kan(r)).map(([id, h]) => `<button class="chip" data-hint="${id}" ${r.hint.includes(id) ? `aria-pressed="true" disabled` : ""}>${h.ikon} ${h.navn}</button>`).join("");
  $("verdt").textContent = `Riktig svar gir ${r.verdt} poeng`; $("hinttekst").innerHTML = r.hint.map(id => { const t = r.tekst[id]; return HINT[id].html && t.startsWith("<") ? t : `<p>${HINT[id].ikon} ${esc(t)}</p>`; }).join("");
}
function brukHint(id) { const r = runde, h = HINT[id]; if (!r || r.svart || r.hint.includes(id) || !h.kan(r)) return; r.tekst = r.hint.length ? r.tekst : {}; r.tekst[id] = h.tekst(r.k); r.hint.push(id); if (h.gjor) h.gjor(r); r.verdt = Math.max(1, r.verdt - HINTPOENG); tone(520, 0, .1, .12, "triangle"); if (id === "fjern") tegnValg(); tegnHint(); if (!h.html) si(r.tekst[id]); }

/* ---------- Svaret ----------  Feil én gang: prøv igjen for ett poeng. Feil to ganger, eller tiden er ute: svaret vises. */
function svar(k, tekst, ute) {
  const r = runde; if (!r || r.svart) return; const ok = k === r.k, navn = LAND[r.k][0];
  if (!ok) { if (!ute) r.feil.push(tekst || k); r.verdt = 1; if (!r.bom.includes(r.k)) { r.bom.push(r.k); S.feil[r.k] = (S.feil[r.k] || 0) + 1; lagre(); } PIP.pass(); vibrer(80); if (!ute && r.feil.length < 2 && (!r.valg || r.valg.length - r.fjernet.length - r.feil.length > 1)) { tegnValg(); tegnHint(); $("flaggboks").classList.remove("rist"); void $("flaggboks").offsetWidth; $("flaggboks").classList.add("rist"); if (!r.valg && matchMedia("(pointer:fine)").matches) $("skriv").focus(); return; } }
  TIMER.stopp(); r.svart = true; r.ute = ute ? Date.now() : 0; const p = ok ? r.verdt : 0; r.poeng += p; if (ok) { PIP.riktig(); if (!r.feil.length) { if (!S.ok[r.k]) r.ny.push(r.k); S.ok[r.k] = (S.ok[r.k] || 0) + 1; lagre(); mynter(); } }
  tegnValg(); $("hint").hidden = true; $("poeng").textContent = r.poeng; const s = $("svar"), siste = r.i + 1 >= r.liste.length; s.hidden = false; s.className = "box svar " + (ok ? "ok" : "bom");
  s.innerHTML = `<div class="rad1"><p class="dom">${ok ? `Riktig! ${esc(navn)}` : `${ute ? "Tida gikk ut. " : ""}Det er ${esc(navn)}`}${p ? ` <b>+${p}</b>` : ""}</p><button class="big teal" id="neste">${siste ? "Se resultatet" : "Neste"}</button></div>${omLandet(r.k)}`; $("neste").focus({ preventScroll: true }); const b = s.getBoundingClientRect(); if (b.top + 90 > innerHeight) s.scrollIntoView({ block: "nearest", behavior: rolig() ? "auto" : "smooth" }); si(ok ? "Riktig! " + navn : (ute ? "Tida gikk ut. " : "") + "Det er " + navn);
}
const omLandet = k => { const l = L(k); return `<p class="fakta">${OM[k] ? esc(OM[k]) + " " : ""}${l.merk === "!" ? "" : `Hovedstaden heter ${esc(l.hovedstad)}. `}${esc(HINT.del.tekst(k))}</p>${KART ? kart(k) : ""}`; };
// Et trykk på et svar i det tiden går ut, skal ikke hoppe rett til neste flagg
function neste() { const r = runde; if (!r || !r.svart || Date.now() - r.ute < 700) return; r.i++; if (r.i < r.liste.length) sporsmal(); else slutt(); }
const mynter = () => { if (typeof SKATT === "undefined") return; const n = Math.floor(samlet() / 10); let sum = 0; for (let i = 1; i <= n; i++) sum += SKATT.gi(5, "flagg", "flagg-samlet-" + i * 10) || 0; if (runde) runde.mynt = (runde.mynt || 0) + sum; };
function slutt() {
  const r = runde, maks = r.liste.length * FULL, andel = r.poeng / maks, st = andel >= .9 ? 3 : andel >= .65 ? 2 : andel >= .35 ? 1 : 0, rekord = !r.ov && r.poeng > (S.r[r.n.id] || 0) && S.r[r.n.id] > 0; let m = r.mynt || 0;
  if (!r.ov) { const for0 = S.s[r.n.id] || 0; S.s[r.n.id] = Math.max(for0, st); S.r[r.n.id] = Math.max(S.r[r.n.id] || 0, r.poeng); lagre(); if (typeof SKATT !== "undefined") for (let i = for0 + 1; i <= st; i++) m += SKATT.gi(3, "flagg", `flagg-${r.n.id}-${i}`) || 0; }
  if (st === 3 || r.ov && !r.bom.length) { konfetti(); PIP.seier(); } else PIP.riktig();
  if (window.KONTO) KONTO.resultat("flagg", `Flagg, ${r.n.navn}: ${r.poeng} av ${maks} poeng${rekord ? " (rekord)" : ""}`, { nivaa: r.n.id, stjerner: r.ov ? null : st });
  $("resultat").innerHTML = `${r.ov ? "" : `<div class="stjstor">${stjerner(st)}</div>`}<h2>${r.ov ? r.bom.length ? "Bra øvd!" : "Nå kan du dem alle!" : ["Bra prøvd!", "Bra!", "Kjempebra!", "Fantastisk!"][st]}</h2><p class="stor">${r.poeng}<small> av ${maks} poeng</small></p>${rekord ? `<p class="small">Ny rekord på ${esc(r.n.navn)}!</p>` : ""}${r.ny.length ? `<p>${r.ny.length === 1 ? "Ett nytt flagg" : r.ny.length + " nye flagg"} i flaggboka: ${r.ny.map(k => esc(LAND[k][0])).join(", ")}.</p>` : ""}${m ? `<p class="small">+${m} mynter i skattkammeret</p>` : ""}`;
  $("bommet").hidden = !r.bom.length; $("bomliste").innerHTML = r.bom.map(k => `<button class="mini" data-se="${k}">${flaggimg(k, "")}<span>${esc(LAND[k][0])}</span></button>`).join(""); $("igjen").textContent = r.ov ? "Ny runde på " + r.n.navn : "Spill igjen"; const i = NIVAAER.indexOf(r.n), n = !r.ov && st >= 2 && !r.n.del ? NIVAAER[i + 1] : null; $("opp").hidden = !n || !!n.del; if (n && !n.del) $("opp").textContent = "Neste nivå: " + n.navn; vis("s-slutt");
}

/* ---------- Flaggboka ---------- */
function bok(del = bokdel) { bokdel = del; const l = KODER.filter(k => LAND[k][2] === del).sort((a, b) => LAND[a][0].localeCompare(LAND[b][0], "nb")); hentKart(); $("bokdeler").innerHTML = NIVAAER.filter(n => n.del).map(n => `<button class="chip" data-bok="${n.del}" aria-pressed="${n.del === del}">${n.del}</button>`).join(""); $("boktekst").textContent = `${samlet(l)} av ${l.length} samlet i ${del}. Du samler et flagg når du gjetter riktig på første forsøk.`; $("bokliste").innerHTML = l.map(k => `<button class="mini${S.ok[k] ? " har" : ""}" data-se="${k}">${flaggimg(k, "")}<span>${esc(LAND[k][0])}${S.ok[k] ? ` <i aria-label="samlet">★</i>` : ""}</span></button>`).join(""); if (!$("s-bok").classList.contains("on")) vis("s-bok"); }
function seLand(k) { $("landinni").innerHTML = `${flaggimg(k, "Flagget til " + LAND[k][0])}<div class="rad1"><h2>${esc(LAND[k][0])}</h2>${kanSnakke ? `<button class="chip" data-si="${k}" aria-label="Hør navnet">🔊</button>` : ""}</div>${omLandet(k)}${L(k).naboer.length ? `<p class="fakta">Naboland: ${L(k).naboer.filter(x => LAND[x]).map(x => esc(LAND[x][0])).join(", ")}.</p>` : ""}`; aapne($("landdlg")); $("landdlg").scrollTop = 0; }

/* ---------- Knappene ---------- */
document.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.nivaa) start(d.nivaa); else if (d.land) svar(d.land); else if (d.hint) brukHint(d.hint); else if (d.forslag) svar(tolk(LAND[d.forslag][0], runde.k), LAND[d.forslag][0]); else if (d.bok) bok(d.bok); else if (d.se) seLand(d.se); else if (d.si) si(LAND[d.si][0], true);
  else if (b.id === "neste") neste(); else if (b.id === "bokknapp") bok(); else if (b.id === "igjen") start(runde.n.id); else if (b.id === "opp") start(NIVAAER[NIVAAER.indexOf(runde.n) + 1].id); else if (b.id === "ovfeil") start(runde.n.id, bland(runde.bom)); else if (b.id === "hor") lesSporsmal(true); else if (b.hasAttribute("data-hjem")) { try { speechSynthesis.cancel(); } catch (x) {} forside(); } else if (b.hasAttribute("data-lukk")) lukk($("landdlg")); });
document.addEventListener("submit", e => { if (e.target.id !== "skjema") return; e.preventDefault(); const t = $("skriv").value.trim(), k = tolk(t, runde.k); if (!k) return $("skriv").focus(); svar(k, k === "?" ? t : LAND[k][0]); });
// Forslag når man har skrevet minst to bokstaver: man må huske landet, men ikke hvordan det skrives
document.addEventListener("input", e => { if (e.target.id !== "skriv") return; const s = vask(e.target.value), l = s.length < 2 ? [] : KODER.filter(k => navnene(k).some(n => n.startsWith(s))).slice(0, 5); $("forslag").innerHTML = l.map(k => `<button type="button" class="chip" data-forslag="${k}">${esc(LAND[k][0])}</button>`).join(""); });
document.addEventListener("keydown", e => { if (e.target.matches("input") || e.ctrlKey || e.metaKey || $("landdlg").open || !$("s-spill").classList.contains("on")) return; const r = runde, x = r && r.valg && !r.svart && r.valg[+e.key - 1]; if (x && !r.feil.includes(x) && !r.fjernet.includes(x)) svar(x); });
window.SYNK_NYTT = () => { lesAlt(); if (!runde && $("s-oppsett").classList.contains("on")) forside(); };
TIMER.oppsett({ spill: "flagg", paa: s => `${s} sekunder på hvert flagg. Går tida ut, får du se svaret.` }); forside(); setTimeout(hentKart, 800);

/* ---------- Flere spillere ----------  Rommene, poengene og tegningen er i /spill/rom.js. Der skriver man aldri navnet selv, så Flaggmester er ikke med. */
ROM.start({
  spill: "flagg", navn: "Flagg", ett: "Flagg", noe: "flagg",
  nivaaer: NIVAAER.filter(n => !n.skriv).map(n => ({ id: n.id, navn: n.navn, ikon: n.ikon, antall: pulje(n).length })),
  // Flagg som ikke har vært med i rommet før, kommer først
  lag: (id, antall, brukt) => { hentKart(); const n = NIVAAER.find(x => x.id === id), p = bland(pulje(n)); return bland(p.filter(k => !brukt.has(k)).concat(p.filter(k => brukt.has(k))).slice(0, antall)).map(k => { const v = lagValg(k, n); return [k, v, v.indexOf(k)]; }); },
  sporsmal: () => "Hvilket land er det?", bilde: s => flaggimg(s[0], "Flagget dere skal gjette", "inn"), hent: k => { new Image().src = bilde(k); hentKart(); },
  svar: k => LAND[k][0], fasit: s => "Det er " + LAND[s[0]][0], etter: s => omLandet(s[0]), rad: s => flaggimg(s[0], "") + `<span>${esc(LAND[s[0]][0])}</span>`,
  les: s => "Hvilket land har dette flagget? " + s[1].map(k => LAND[k][0]).join(", ").replace(/, ([^,]*)$/, " eller $1") + "?", si,
  tell: (k, ok) => { S[ok ? "ok" : "feil"][k] = (S[ok ? "ok" : "feil"][k] || 0) + 1; lagre(); if (ok) mynter(); },
  hjem: forside
});
