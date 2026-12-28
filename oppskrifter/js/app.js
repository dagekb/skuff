/* ============================================================
   Barnas kokebok: sidene, kokkemodus, tidtakere og innkjøpslisten.
   Innholdet står i oppskrifter.js og varer.js, og bildene i bilder/ lages av lag/lag.js.
   Adresser: # (forsiden), #<oppskrift>, #<oppskrift>/lag/<steg> (kokkemodus), #liste
   Lagring: localStorage skuff-oppskrifter-v1 = { liste: [{ id, por }], ok: { <vare>: 1 }, egne: [{ t, ok }], fav: { <id>: 1 }, laget: { <id>: antall }, por: { <id>: antall } }
   ============================================================ */
const $ = (s, e = document) => e.querySelector(s), app = $("#app"), esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const NOKKEL = "skuff-oppskrifter-v1", OPP = Object.fromEntries(OPPSKRIFTER.map(o => [o.id, o])), VANSK = ["", "Lett", "Middels", "Krevende"], SLAG = { frokost: "Frokost", middag: "Middag", dessert: "Dessert" };
function lesS() { let s = {}; try { s = JSON.parse(localStorage.getItem(NOKKEL)) || {}; } catch (e) {} return { ...s, liste: Array.isArray(s.liste) ? s.liste.filter(q => q && OPP[q.id] && q.por > 0) : [], ok: s.ok || {}, egne: Array.isArray(s.egne) ? s.egne.filter(q => q && typeof q.t === "string") : [], fav: s.fav || {}, laget: s.laget || {}, por: s.por || {} }; }
let S = lesS(); const endre = f => { S = lesS(); f(S); try { localStorage.setItem(NOKKEL, JSON.stringify(S)); } catch (e) {} antallListe(); };
window.addEventListener("storage", e => { if (e.key === NOKKEL) { S = lesS(); antallListe(); if (!location.hash.includes("/lag/")) rute(true); } });
document.addEventListener("konto-hentet", () => { S = lesS(); antallListe(); });

/* ---------- Tegn ---------- */
const HATT = kl => `<svg viewBox="0 0 24 24" class="${kl}" stroke-width="1.700" stroke-linejoin="round" aria-hidden="true"><path d="M7 20.500V14.200C3.700 14 2.400 11.600 2.800 9.500 3.200 7.300 5.200 6.200 7 6.700 7.800 4.300 9.800 3 12 3s4.200 1.300 5 3.700c1.800-.5 3.800.6 4.200 2.800.4 2.100-.9 4.500-4.200 4.700v6.300Z"/><path d="M7 17.300h10" fill="none"/></svg>`;
const hatter = n => `<span class="hatter" aria-hidden="true">${[1, 2, 3].map(i => HATT(i <= n ? "paa" : "av")).join("")}</span>`;
const IK = { klokke: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 8.500V13l3 2M9.500 2.500h5"/></svg>', hake: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7"/></svg>', kurv: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.500l2.200 11h10.600L20.500 8H6.500"/><circle cx="9" cy="19.500" r="1.600"/><circle cx="17" cy="19.500" r="1.600"/></svg>', hor: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>', hjerte: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500C5 15.500 2.500 12 2.500 8.500 2.500 5.700 4.700 4 7 4c2 0 3.800 1.100 5 3 1.200-1.900 3-3 5-3 2.300 0 4.500 1.700 4.500 4.500 0 3.500-2.500 7-9.500 12Z"/></svg>',
  voksen: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="6.500" r="3.700"/><path d="M2.500 21c0-6 2.500-9 6.500-9s6.500 3 6.500 9Z"/><circle cx="18" cy="12" r="2.600"/><path d="M14.800 21c.2-3.800 1.300-5.500 3.200-5.500s3.500 1.700 3.700 5.500Z"/></svg>' };
$(".hattmerke").innerHTML = HATT("m").replace('class="m"', 'fill="#ffd35c" stroke="#7a4a08"');
const VOKSEN = `<span class="voksen">${IK.voksen}En voksen hjelper</span>`;

/* ---------- Mengder ---------- */
const ML = { dl: 100, l: 1000, ss: 15, ts: 5 }, BROK = [[.25, "¼"], [.33, "⅓"], [.5, "½"], [.67, "⅔"], [.75, "¾"]];
function broek(x) { const h = Math.floor(x + .04), r = x - h; if (r < .13 && h) return String(h); let b = null; for (const q of BROK) if (!b || Math.abs(q[0] - r) < Math.abs(b[0] - r)) b = q; if (r > .88) return String(h + 1); return (h ? h + " " : "") + (r < .04 && h ? "" : b[1]); }
// En mengde slik man måler den: 1 ss i stedet for 3 ts, og 5 dl i stedet for 0,5 l
function mengde(x, e) {
  if (e === "dl" || e === "ss" || e === "ts" || e === "l") { let ml = x * ML[e]; if (e === "dl" && ml >= 24 || ml >= 90) return broek(ml / 100) + " dl"; if (ml >= 14 && (e !== "ts" || ml % 15 < 1 || ml > 25)) return broek(ml / 15) + " ss"; return ml < 1.1 ? "1 klype" : broek(ml / 5) + " ts"; }
  if (e === "g") return (x < 20 ? Math.round(x) : Math.round(x / 5) * 5) + " g";
  if (e === "klype") return x > 1.5 ? broek(x) + " klyper" : "1 klype"; if (e === "neve") return x > 1.5 ? broek(x) + " never" : "1 neve";
  const f = { boks: ["boks", "bokser"], pose: ["pose", "poser"], glass: ["glass", "glass"], fedd: ["fedd", "fedd"], skiver: ["skive", "skiver"] }[e]; if (f) return broek(x) + " " + f[x > 1.04 ? 1 : 0]; return broek(x);
}
const navn = (id, n = 2) => { const [en, fl] = VARER[id].n.split("|"); return n > 1.04 && fl ? fl : en; };
const vareTekst = ([id, x, e], k) => { let n = x * k; if (id === "egg") n = Math.max(1, Math.round(n)); return `<b>${mengde(n, e)}</b> ${esc(navn(id, e ? 2 : n))}`; };
const skaler = (t, k) => t.replace(/\{([\d.]+)(?:\|(\w+))?\}/g, (_, x, e) => mengde(x * k, e || ""));
const talt = t => t.replace(/<[^>]+>/g, "").replace(/(\d) ½/g, "$1 og en halv").replace(/½/g, "en halv").replace(/¼/g, "en kvart").replace(/¾/g, "tre kvart").replace(/⅓/g, "en tredels").replace(/⅔/g, "to tredels").replace(/\bdl\b/g, "desiliter").replace(/\bss\b/g, "spiseskjeer").replace(/\bts\b/g, "teskjeer").replace(/(\d+)–(\d+)/g, "$1 til $2").replace(/(\d) g\b/g, "$1 gram");
const enh = (o, n) => (o.enh ? (n === 1 ? o.enh.replace(/r$/, "") : o.enh) : n === 1 ? "person" : "personer"), hopp = o => (o.enh && o.por >= 8 ? o.por / 2 : 1), porAv = o => S.por[o.id] > 0 ? S.por[o.id] : o.por;
const tid = o => { const t = Math.floor(o.min / 60), m = o.min % 60; return (t ? `${t} ${t === 1 ? "time" : "timer"}${m ? ` ${m} min` : ""}` : `${m} min`) + (o.ekstra ? " " + o.ekstra : ""); };
const bilde = (n, alt = "", x = "") => `<img src="bilder/${n}.webp?v=1" alt="${esc(alt)}" ${x}>`;

/* ---------- Opplesing, vekking og små beskjeder ---------- */
function les(t) { if (!("speechSynthesis" in window) || !STEMME.har("nb")) { toast("Fant ingen norsk stemme på denne enheten."); return; } speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(talt(t)); STEMME.gi(u, "nb"); u.rate = .92; speechSynthesis.speak(u); }
const tie = () => { try { speechSynthesis.cancel(); } catch (e) {} };
let vaken = null; async function hold(paa) { try { if (paa && !vaken && navigator.wakeLock) { vaken = await navigator.wakeLock.request("screen"); vaken.addEventListener("release", () => { vaken = null; }); } else if (!paa && vaken) { await vaken.release(); vaken = null; } } catch (e) {} }
document.addEventListener("visibilitychange", () => { if (!document.hidden && (location.hash.includes("/lag/") || klokker.length)) hold(true); });
let toastT = 0; function toast(t) { const e = $("#toast"); e.textContent = t; e.classList.add("vis"); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove("vis"), 3200); }
function konfetti() { const k = document.createElement("div"); k.className = "konf"; k.innerHTML = Array.from({ length: 70 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${["#f2674f", "#ffd35c", "#6fae4a", "#4f9bb8", "#8f7be0", "#ee7fa6"][i % 6]};animation-duration:${2 + Math.random() * 2}s;animation-delay:${Math.random() * .8}s"></i>`).join(""); document.body.append(k); setTimeout(() => k.remove(), 5200); }

/* ---------- Tidtakere: går videre mellom stegene, og ringer mens siden er åpen ---------- */
let klokker = [], ac = null, ringT = 0; try { klokker = JSON.parse(sessionStorage.getItem("oppskrifter-klokker")) || []; } catch (e) {}
const lagreK = () => { try { sessionStorage.setItem("oppskrifter-klokker", JSON.stringify(klokker)); } catch (e) {} };
function lyd() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) {} }
function pling() { if (!ac) return; [0, .18, .36].forEach((t, i) => { const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + t; o.type = "sine"; o.frequency.value = [880, 1175, 1568][i]; g.gain.setValueAtTime(.0001, n); g.gain.exponentialRampToValueAtTime(.35, n + .015); g.gain.exponentialRampToValueAtTime(.0001, n + .5); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + .55); }); }
function startKlokke(min, tekst, nr) { lyd(); klokker = klokker.filter(k => k.nr !== nr); klokker.push({ nr, tekst, slutt: Date.now() + min * 60000 }); lagreK(); hold(true); tikk(); toast(`Klokka går: ${min} min. Den ringer så lenge siden er åpen.`); }
// Klokkene bygges bare når en kommer til, blir ferdig eller tas bort. Ellers byttes bare tallene, så et trykk på ✕ aldri går tapt.
let klokkeSett = "";
function tikk() {
  const n = Date.now(), l = klokker.map(k => ({ ...k, s: Math.max(0, Math.ceil((k.slutt - n) / 1000)) })), sett = l.map(k => k.nr + (k.s ? "" : "!")).join("|"), vis = k => (k.s ? `${Math.floor(k.s / 60)}:${String(k.s % 60).padStart(2, "0")}` : "Ferdig!"), boks = $("#klokker");
  if (sett !== klokkeSett) { klokkeSett = sett; boks.innerHTML = l.map(k => `<div class="klokke${k.s ? "" : " ferdig"}"><span><b>${vis(k)}</b><small>${esc(k.tekst)}</small></span><button type="button" data-stopp="${esc(k.nr)}" aria-label="Stopp klokka">✕</button></div>`).join(""); } else boks.querySelectorAll("b").forEach((b, i) => { const t = vis(l[i]); if (b.textContent !== t) b.textContent = t; });
  if (l.some(k => !k.s) && n - ringT > 1500) { ringT = n; pling(); if (navigator.vibrate) navigator.vibrate(200); }
}
setInterval(() => { if (klokker.length) tikk(); }, 250);
$("#klokker").onclick = e => { const b = e.target.closest("[data-stopp]"); if (!b) return; klokker = klokker.filter(k => k.nr !== b.dataset.stopp); lagreK(); tikk(); visTid(); if (!klokker.length && !location.hash.includes("/lag/")) hold(false); };

/* ---------- Forsiden ---------- */
const F = { slag: "", vansk: 0, tid: false, fav: false, sok: "" };
const treff = o => (!F.slag || o.slag === F.slag) && (!F.vansk || o.vansk === F.vansk) && (!F.tid || (o.min <= 20 && !o.ekstra)) && (!F.fav || S.fav[o.id]) && (!F.sok || (o.navn + " " + SLAG[o.slag] + " " + o.varer.map(v => VARER[v[0]].n).join(" ")).toLowerCase().includes(F.sok.toLowerCase().trim()));
const kort = o => `<li class="kort"><a href="#${o.id}"><div class="bilde">${bilde(o.id + "-l", "", 'loading="lazy" width="640" height="416"')}</div><div class="tx"><b>${esc(o.navn)}</b><div class="info"><span title="${VANSK[o.vansk]}">${hatter(o.vansk)}${VANSK[o.vansk]}</span><span>${IK.klokke}${tid({ ...o, ekstra: "" })}${o.ekstra ? " +" : ""}</span></div></div></a>${S.laget[o.id] ? `<span class="laget">✓ Laget${S.laget[o.id] > 1 ? " " + S.laget[o.id] + " ganger" : ""}</span>` : ""}<button type="button" class="hjerte" data-fav="${o.id}" aria-pressed="${!!S.fav[o.id]}" aria-label="Favoritt: ${esc(o.navn)}">${IK.hjerte}</button></li>`;
function forside() {
  document.title = "Barnas kokebok";
  app.innerHTML = `<div class="velkommen">${bilde("forside", "Tre barn med kokkehatter og en sel lager mat sammen på kjøkkenet", 'width="1600" height="660"')}</div><h1 class="velgh">Hva har du lyst til å lage?</h1>
    <div class="slag" role="group" aria-label="Velg måltid"><button type="button" class="alt" data-slag=""><span>Alt sammen</span></button>${[["frokost", "pannekaker"], ["middag", "pizza"], ["dessert", "blotkake"]].map(([s, b]) => `<button type="button" data-slag="${s}"><span>${SLAG[s]}</span>${bilde(b + "-l")}</button>`).join("")}</div>
    <div class="filtre" role="group" aria-label="Velg flere ting">${[1, 2, 3].map(n => `<button type="button" class="brikke" data-vansk="${n}">${hatter(n)}${VANSK[n]}</button>`).join("")}<button type="button" class="brikke" data-tid>${IK.klokke}Under 20 min</button><button type="button" class="brikke" data-bare-fav>♥ Favoritter</button><input class="sok" type="search" placeholder="Søk: banan, ost, taco …" aria-label="Søk etter rett eller ingrediens" value="${esc(F.sok)}" enterkeyhint="search"></div>
    <p class="antall" aria-live="polite"></p><ul class="rutenett"></ul>`;
  $(".sok").oninput = e => { F.sok = e.target.value; tegnListe(); }; tegnListe();
}
function tegnListe() {
  document.querySelectorAll("[data-slag]").forEach(b => b.setAttribute("aria-pressed", b.dataset.slag === F.slag)); document.querySelectorAll("[data-vansk]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.vansk === F.vansk)); $("[data-tid]").setAttribute("aria-pressed", F.tid); $("[data-bare-fav]").setAttribute("aria-pressed", F.fav);
  const l = OPPSKRIFTER.filter(treff); $(".antall").textContent = l.length ? `${l.length} ${l.length === 1 ? "oppskrift" : "oppskrifter"}` : ""; $(".rutenett").innerHTML = l.length ? l.map(kort).join("") : `<li class="tom" style="grid-column:1/-1">${F.fav && !Object.keys(S.fav).length ? "Du har ingen favoritter ennå. Trykk på hjertet på en rett du liker." : 'Ingen oppskrifter passer. <button type="button" class="lenke" data-nullstill>Vis alle</button>'}</li>`;
}

/* ---------- Én oppskrift ---------- */
const funnet = {}; // det som er funnet fram på benken, til siden lukkes
function porsjon(o, n, hva) { const h = hopp(o); return `<div class="porsjon"><button type="button" class="pm" data-por="${hva}" data-id="${o.id}" data-d="${-h}" aria-label="Færre"${n - h < h ? " disabled" : ""}>−</button><span class="tall">${n} ${enh(o, n)}</span><button type="button" class="pm" data-por="${hva}" data-id="${o.id}" data-d="${h}" aria-label="Flere"${n + h > o.por * 4 && n + h > 12 ? " disabled" : ""}>+</button></div>`; }
const AL = { gluten: "gluten", melk: "melk", egg: "egg", fisk: "fisk", skalldyr: "skalldyr", soya: "soya" };
function allergener(o) { const s = new Set(o.varer.flatMap(v => (VARER[v[0]].a || "").split(",").filter(Boolean))); return Object.keys(AL).filter(a => s.has(a)).map(a => AL[a]); }
function varelinjer(o, k) { const f = funnet[o.id] = funnet[o.id] || new Set(); return o.varer.map(v => `<li><button type="button" class="vare" data-funnet="${v[0]}" data-id="${o.id}" aria-pressed="${f.has(v[0])}">${bilde("v/" + v[0])}<span class="vt">${vareTekst(v, k)}${v[3] ? `<small>${esc(v[3])}</small>` : ""}</span><span class="hake">${IK.hake}</span></button></li>`).join(""); }
function enOppskrift(o) {
  document.title = o.navn + " – Barnas kokebok"; const n = porAv(o), k = n / o.por, al = allergener(o), paa = S.liste.some(q => q.id === o.id);
  app.innerHTML = `<a class="tilbakel" href="#">← Alle oppskriftene</a><article><div class="opp"><div class="stor">${bilde(o.id, o.navn, 'width="1600" height="1040"')}<button type="button" class="hjerte" data-fav="${o.id}" aria-pressed="${!!S.fav[o.id]}" aria-label="Favoritt">${IK.hjerte}</button></div><div class="tekst"><h1>${esc(o.navn)}</h1><p class="inn">${esc(o.inn)}</p><div class="fakta"><span>${hatter(o.vansk)}${VANSK[o.vansk]}</span><span>${IK.klokke}${tid(o)}</span>${S.laget[o.id] ? `<span>✓ Laget ${S.laget[o.id] === 1 ? "én gang" : S.laget[o.id] + " ganger"}</span>` : ""}</div><div class="knapper"><a class="stor-knapp" href="#${o.id}/lag/0">Start å lage</a><button type="button" class="stor-knapp lys${paa ? " ok" : ""}" data-kjop="${o.id}">${IK.kurv}${paa ? "På innkjøpslisten" : "Legg på innkjøpslisten"}</button></div></div></div>
    <div class="kolonner"><div class="varekol"><section class="boks"><h2>Dette trenger du</h2>${porsjon(o, n, "opp")}<ul class="varer">${varelinjer(o, k)}</ul>${o.vann ? `<p class="vann">I tillegg: ${skaler(esc(o.vann), k)}</p>` : ""}</section>
      <section class="boks"><h2>Finn fram</h2><ul class="utstyr">${o.utstyr.map(u => `<li>${bilde("v/r-" + u)}${esc(REDSKAP[u])}</li>`).join("")}</ul></section>
      <section class="boks"><p class="allerg"><b>Allergi:</b> ${al.length ? `Retten har ${al.length > 1 ? al.slice(0, -1).join(", ") + " og " + al[al.length - 1] : al[0]} i seg.` : "Ingen av de vanligste allergenene i selve oppskriften."} Les alltid på pakkene, for varene kan være ulike.</p></section></div>
      <section class="stegliste"><h2>Slik gjør du</h2><ol>${o.steg.map((s, i) => `<li>${bilde(`${o.id}-${i + 1}`, "", 'loading="lazy" width="880" height="660"')}<span class="nr" aria-hidden="true">${i + 1}</span>${s.v ? VOKSEN : ""}<p>${skaler(esc(s.t), k)}</p></li>`).join("")}</ol><div class="tips"><b>Kokketips</b><br>${esc(o.tips)}</div></section></div></article>`;
}

/* ---------- Kokkemodus: ett steg om gangen ---------- */
let kokkI = null;
function kokk(o, i) {
  const N = o.steg.length, n = porAv(o), k = n / o.por, forst = i === 0, sist = i > N, s = o.steg[i - 1]; kokkI = { o, i }; document.title = o.navn + " – Barnas kokebok"; document.documentElement.classList.add("lager"); hold(true);
  const f = funnet[o.id] = funnet[o.id] || new Set(), SJEKK = [["hender", "Vask hendene med såpe"], ["forkle", "Ta på forkle, og sett opp langt hår"], ["varer", "Finn fram alle ingrediensene"], ["voksen", o.steg.some(x => x.v) ? "Spør en voksen om å hjelpe med kniv, komfyr og ovn" : "Si fra til en voksen at du lager mat"]];
  const tekst = forst ? "" : sist ? "" : skaler(esc(s.t), k);
  app.innerHTML = `<div class="kokk"><div><div class="kh"><a class="rund" href="#${o.id}" aria-label="Lukk" style="text-decoration:none;font-size:22px">✕</a><h1>${esc(o.navn)}</h1>${window.STEMME && STEMME.knapp ? STEMME.knapp("ikon") : ""}</div><div class="prikker" role="img" aria-label="${forst ? "Før du begynner" : sist ? "Ferdig" : `Steg ${i} av ${N}`}">${o.steg.map((_, j) => `<i class="${j + 1 < i ? "f" : j + 1 === i ? "n" : ""}"></i>`).join("")}</div></div>
    <div class="km"><div class="kb">${forst ? bilde("klar", "Hender som vaskes under springen", 'width="880" height="880"') : sist ? bilde(o.id, o.navn, 'width="1600" height="1040"') : bilde(`${o.id}-${i}`, "", 'width="880" height="660"')}</div><div class="kt">${forst
      ? `<p class="hvilket">Før du begynner</p><ul class="sjekk">${SJEKK.map(([id, t]) => `<li><button type="button" class="vare" data-funnet="_${id}" data-id="${o.id}" aria-pressed="${f.has("_" + id)}"><span class="hake">${IK.hake}</span><span class="vt">${t}</span></button></li>`).join("")}</ul>`
      : sist ? `<p class="hvilket">Ferdig!</p><p class="stegtekst">Så flink du er! Vel bekomme.</p><div class="rad"><button type="button" class="stor-knapp" data-laget="${o.id}">${IK.hake}Jeg har laget denne!</button><button type="button" class="stor-knapp lys" data-les="Så flink du er! Vel bekomme. Husk å rydde og vaske opp etterpå.">${IK.hor}Les høyt</button></div><p>Husk å rydde og vaske opp etterpå. Sett rester i kjøleskapet.</p>`
      : `<p class="hvilket">Steg ${i} av ${N}</p>${s.v ? VOKSEN : ""}<p class="stegtekst">${tekst}</p><div class="rad"><button type="button" class="stor-knapp lys" data-les="${esc(talt(tekst))}">${IK.hor}Les høyt</button>${s.min ? `<button type="button" class="stor-knapp lys tidk" data-klokke="${s.min}"></button>` : ""}</div>`}</div></div>
    <div class="kf">${forst ? `<a class="stor-knapp lys" href="#${o.id}">Tilbake</a>` : `<button type="button" class="stor-knapp lys" data-steg="${i - 1}">Forrige</button>`}${sist ? `<a class="stor-knapp" href="#">Finn en ny rett</a>` : `<button type="button" class="stor-knapp" data-steg="${i + 1}">${forst ? "Nå begynner vi!" : i === N ? "Ferdig!" : "Neste"}</button>`}</div></div>`;
  visTid(); [i + 1, i + 2].forEach(j => { if (j <= N && j > 0) new Image().src = `bilder/${o.id}-${j}.webp?v=1`; }); if (sist) konfetti();
  if (window.STEMME && STEMME.paa()) les(forst ? "Før du begynner: " + SJEKK.map(q => q[1]).join(". ") : sist ? "Ferdig! Så flink du er! Vel bekomme." : tekst); else tie();
}
function visTid() { const b = $(".tidk"); if (!b || !kokkI) return; const nr = kokkI.o.id + kokkI.i, k = klokker.find(q => q.nr === nr); b.innerHTML = IK.klokke + (k ? "Klokka går" : `Start klokka: ${b.dataset.klokke} min`); b.classList.toggle("ok", !!k); }
document.addEventListener("keydown", e => { if (!kokkI || !location.hash.includes("/lag/") || e.target.closest("input,dialog")) return; if (e.key === "ArrowRight" && kokkI.i <= kokkI.o.steg.length) gaa(kokkI.i + 1); else if (e.key === "ArrowLeft" && kokkI.i > 0) gaa(kokkI.i - 1); else if (e.key === "Escape") location.hash = kokkI.o.id; });
const gaa = i => { history.replaceState(null, "", `#${kokkI.o.id}/lag/${i}`); kokk(kokkI.o, i); };

/* ---------- Innkjøpslisten: samme vare i flere retter legges sammen ---------- */
function handle() {
  const sum = new Map();
  for (const q of S.liste) { const o = OPP[q.id], k = q.por / o.por; for (const [id, x, e] of o.varer) { const st = !e && VARER[id].stk, type = ML[e] || st ? "ml" : e || "stk", m = sum.get(id) || { id, deler: {}, til: new Set() }; m.deler[type] = (m.deler[type] || 0) + x * k * (st || ML[e] || 1); m.til.add(o.navn); sum.set(id, m); } }
  return [...sum.values()].sort((a, b) => navn(a.id).localeCompare(navn(b.id), "nb"));
}
function kjopTekst(m) {
  const v = VARER[m.id], t = Object.entries(m.deler).map(([type, x]) => (type === "ml" ? (x >= 1000 ? (Math.ceil(x / 100 - .05) / 10).toLocaleString("nb-NO") + " l" : x >= 90 ? broek(x / 100) + " dl" : x >= 14 ? broek(Math.ceil(x / 15 * 2) / 2) + " ss" : mengde(x / 5, "ts")) : type === "g" ? (x >= 1000 ? (Math.ceil(x / 50) * 50 / 1000).toLocaleString("nb-NO") + " kg" : mengde(x, "g")) : type === "stk" ? String(Math.ceil(x - .05)) : mengde(["klype", "neve", "skiver"].includes(type) ? x : Math.ceil(x - .05), type))).join(" + ");
  const stk = m.deler.stk, n = navn(m.id, stk && Object.keys(m.deler).length === 1 ? Math.ceil(stk - .05) : 2); let pk = ""; if (v.pk) { const x = m.deler.ml || m.deler.g || m.deler.stk; if (x) { const a = Math.ceil(x / v.pk[0] - .02); pk = `omtrent ${a} ${v.pk[a > 1 ? 2 : 1]}`; } } return { t, n, pk };
}
function liste() {
  document.title = "Innkjøpsliste – Barnas kokebok"; const l = handle();
  if (!S.liste.length && !S.egne.length) { app.innerHTML = `<a class="tilbakel" href="#">← Alle oppskriftene</a><div class="lh"><h1>Innkjøpsliste</h1></div><div class="tom"><p>Listen er tom. Velg en rett, og trykk på «Legg på innkjøpslisten». Da kommer alle varene hit.</p><a class="stor-knapp" href="#">Finn en oppskrift</a></div>${egneFelt()}`; return; }
  const linje = m => { const q = kjopTekst(m); return `<li><button type="button" class="vare" role="checkbox" data-ok="${m.id}" aria-checked="${!!S.ok[m.id]}">${bilde("v/" + m.id)}<span class="vt"><b>${q.t}</b> ${esc(q.n)}${q.pk ? `<small>${q.pk}</small>` : ""}<span class="til">${esc([...m.til].join(", "))}</span></span><span class="hake">${IK.hake}</span></button></li>`; };
  const igjen = l.filter(m => !S.ok[m.id]).length + S.egne.filter(q => !q.ok).length;
  app.innerHTML = `<a class="tilbakel" href="#">← Alle oppskriftene</a><div class="lh"><h1>Innkjøpsliste</h1><div class="knapper"><button type="button" class="stor-knapp lys" data-del>Del listen</button><button type="button" class="stor-knapp lys" data-skriv>Skriv ut</button></div></div>
    <div class="listeside"><div><section class="boks"><h2>Rettene</h2>${S.liste.length ? `<ul class="valgte">${S.liste.map(q => { const o = OPP[q.id]; return `<li><a href="#${o.id}">${bilde(o.id + "-l", o.navn)}</a><div><b>${esc(o.navn)}</b>${porsjon(o, q.por, "liste")}<button type="button" class="lenke" data-vekk="${o.id}">Ta bort</button></div></li>`; }).join("")}</ul>` : "<p>Ingen retter ennå.</p>"}<button type="button" class="lenke" data-tom>Tøm hele listen</button></section></div>
    <div><p class="antall" aria-live="polite">${igjen ? `${igjen} ting igjen å finne. Trykk på varen når den er i kurven.` : "Alt er i kurven. Bra jobbet!"}</p><div class="avdelinger">${AVDELING.map(([g, t]) => { const v = l.filter(m => VARER[m.id].g === g); return v.length ? `<section class="boks avd"><h2>${t}</h2>${g === "har" ? '<p class="vann" style="margin:0 0 6px">Dette har mange hjemme fra før. Kryss av for det dere har.</p>' : ""}<ul class="varer">${v.map(linje).join("")}</ul></section>` : ""; }).join("")}</div>${egneFelt()}</div></div>`;
}
const egneFelt = () => `<section class="boks" style="margin-top:18px"><h2>Andre ting</h2><ul class="varer">${S.egne.map((q, i) => `<li><button type="button" class="vare" role="checkbox" style="grid-template-columns:1fr 30px" data-egen="${i}" aria-checked="${!!q.ok}"><span class="vt">${esc(q.t)}</span><span class="hake">${IK.hake}</span></button></li>`).join("")}</ul><form class="egne"><input name="t" maxlength="60" autocomplete="off" placeholder="For eksempel servietter" aria-label="Legg til noe annet"><button class="stor-knapp lys">Legg til</button></form></section>`;
const listeTekst = () => ["Innkjøpsliste", ...(S.liste.length ? ["Til: " + S.liste.map(q => `${OPP[q.id].navn} (${q.por} ${enh(OPP[q.id], q.por)})`).join(", ")] : []), ...AVDELING.flatMap(([g, t]) => { const v = handle().filter(m => VARER[m.id].g === g && !S.ok[m.id]); return v.length ? ["", t + ":", ...v.map(m => { const q = kjopTekst(m); return `- ${q.t} ${q.n}`; })] : []; }), ...(S.egne.some(q => !q.ok) ? ["", "Andre ting:", ...S.egne.filter(q => !q.ok).map(q => "- " + q.t)] : [])].join("\n");
function antallListe() { const n = S.liste.length + (S.egne.length ? 1 : 0), b = $(".listeknapp b"); b.hidden = !S.liste.length; b.textContent = S.liste.length; $(".listeknapp").setAttribute("aria-label", `Innkjøpsliste${n ? `, ${S.liste.length} retter` : ""}`); }

/* ---------- Trykk ---------- */
document.addEventListener("submit", e => { if (!e.target.matches(".egne")) return; e.preventDefault(); const t = e.target.t.value.trim(); if (!t) return; endre(s => { s.egne.push({ t, ok: false }); }); liste(); $(".egne input").focus(); });
document.addEventListener("click", async e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset, rett = () => { const y = scrollY; rute(true); scrollTo(0, y); };
  if (d.fav) { endre(s => { if (s.fav[d.fav]) delete s.fav[d.fav]; else s.fav[d.fav] = 1; }); b.setAttribute("aria-pressed", !!S.fav[d.fav]); if (F.fav && $(".rutenett")) tegnListe(); }
  else if (d.slag !== undefined) { F.slag = d.slag; tegnListe(); } else if (d.vansk) { F.vansk = F.vansk === +d.vansk ? 0 : +d.vansk; tegnListe(); } else if (d.tid !== undefined) { F.tid = !F.tid; tegnListe(); } else if (d.bareFav !== undefined) { F.fav = !F.fav; tegnListe(); }
  else if (d.nullstill !== undefined) { Object.assign(F, { slag: "", vansk: 0, tid: false, fav: false, sok: "" }); $(".sok").value = ""; tegnListe(); }
  else if (d.funnet) { const f = funnet[d.id]; if (f.has(d.funnet)) f.delete(d.funnet); else f.add(d.funnet); b.setAttribute("aria-pressed", f.has(d.funnet)); }
  else if (d.por) { const o = OPP[d.id]; endre(s => { if (d.por === "opp") s.por[o.id] = Math.max(1, (s.por[o.id] > 0 ? s.por[o.id] : o.por) + +d.d); else { const q = s.liste.find(x => x.id === o.id); if (q) q.por = Math.max(1, q.por + +d.d); } }); rett(); }
  else if (d.kjop) { const o = OPP[d.kjop], har = S.liste.some(q => q.id === o.id); if (har) { location.hash = "liste"; return; } endre(s => { s.liste.push({ id: o.id, por: s.por[o.id] > 0 ? s.por[o.id] : o.por }); o.varer.forEach(v => { delete s.ok[v[0]]; }); }); b.classList.add("ok"); b.innerHTML = IK.kurv + "På innkjøpslisten"; toast(`${o.varer.length} varer er lagt på innkjøpslisten.`); }
  else if (d.ok) { endre(s => { if (s.ok[d.ok]) delete s.ok[d.ok]; else s.ok[d.ok] = 1; }); rett(); } else if (d.egen) { endre(s => { const q = s.egne[+d.egen]; if (q) q.ok = !q.ok; }); rett(); }
  else if (d.vekk) { endre(s => { s.liste = s.liste.filter(q => q.id !== d.vekk); }); rett(); } else if (d.tom !== undefined) { if (confirm("Vil du tømme hele innkjøpslisten?")) { endre(s => { s.liste = []; s.ok = {}; s.egne = []; }); rett(); } }
  else if (d.del !== undefined) { const t = listeTekst(); try { if (navigator.share) await navigator.share({ title: "Innkjøpsliste", text: t }); else { await navigator.clipboard.writeText(t); toast("Listen er kopiert. Lim den inn der du vil."); } } catch (x) { if (x.name !== "AbortError") toast("Fikk ikke delt listen."); } } else if (d.skriv !== undefined) print();
  else if (d.steg !== undefined) gaa(+d.steg); else if (d.les) les(d.les); else if (d.klokke) { startKlokke(+d.klokke, kokkI.o.navn, kokkI.o.id + kokkI.i); visTid(); }
  else if (d.laget) { endre(s => { s.laget[d.laget] = (s.laget[d.laget] || 0) + 1; }); b.disabled = true; b.innerHTML = IK.hake + "Lagret i kokeboka!"; konfetti(); }
});

/* ---------- Ruten ---------- */
function rute(stille) {
  const [id, del, i] = decodeURIComponent(location.hash.slice(1)).split("/"), o = OPP[id]; tie(); if (!(o && del === "lag")) { document.documentElement.classList.remove("lager"); kokkI = null; if (!klokker.length) hold(false); }
  if (o && del === "lag") kokk(o, Math.max(0, Math.min(o.steg.length + 1, parseInt(i, 10) || 0))); else if (o) enOppskrift(o); else if (id === "liste") liste(); else forside();
  if (!stille) { scrollTo(0, 0); app.focus({ preventScroll: true }); }
}
let sistY = 0; window.addEventListener("scroll", () => { if (!location.hash.slice(1)) sistY = scrollY; }, { passive: true });
window.addEventListener("hashchange", () => { const y = sistY, hjem = !location.hash.slice(1); rute(); if (hjem) scrollTo(0, y); });
// Kommer barnet fra Barnas side, går lenken øverst tilbake dit så lenge fanen er åpen
{ let fra = /[?&]fra=barn\b/.test(location.search); try { if (fra) { sessionStorage.setItem("oppskrifter-fra-barn", "1"); history.replaceState(null, "", location.pathname + location.hash); } else fra = !!sessionStorage.getItem("oppskrifter-fra-barn"); } catch (e) {} if (fra) { const a = $(".hjem"); a.href = "/barn/"; a.textContent = "← Barnas side"; } }
antallListe(); rute(true); tikk();
