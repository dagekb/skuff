// Isbutikken: et dyr bestiller is, og barnet lager den. Tegningene er i tegn.js, kundene er FIGUR fra Barnas side.
// Adresser: # (velg) og #<nivå>, for eksempel #n2, og #fri (lag din egen). Lagring: localStorage «skuff-is-v1» = { s: { <nivå>: stjerner }, solgt, mynt }.
const L = SMAA.lager("skuff-is-v1"), app = $("app"), { LYD, si, IKON } = SMAA, H = 530, KUNDER = 5, MAKS = 6;
const TALL = ["null", "én", "to", "tre", "fire", "fem", "seks"], stor = t => t[0].toUpperCase() + t.slice(1);
const NIVAA = [
  { id: "n1", navn: "Én kule", om: "Lag isen kunden vil ha. Trykk på riktig is, og ring med bjella.", smak: 4, viser: "kuler" },
  { id: "n2", navn: "Flere kuler", om: "Nå vil kundene ha flere kuler. Tell hvor mange det er av hver.", smak: 6, viser: "kuler" },
  { id: "n3", navn: "Tell kulene", om: "Tallet sier hvor mange kuler kunden vil ha.", smak: 6, viser: "tall" },
  { id: "n4", navn: "Bygg likt", om: "Lag isen helt lik. Se hva som er nederst og øverst, og om det er kjeks eller beger.", smak: 8, viser: "is", pynt: true },
  { id: "n5", navn: "Husk isen", om: "Se godt etter! Etter en stund er bestillingen borte, og du må huske den.", smak: 6, viser: "tall", husk: true },
  { id: "n6", navn: "Hør etter", om: "Hør hva kunden vil ha. Det er ikke noe bilde.", smak: 6, viser: "lyd" }
];
const FRI = { id: "fri", navn: "Lag din egen", om: "Lag akkurat den isen du vil ha. Så kan du spise den.", smak: 8, fri: true, pynt: true };
// Kundene: [kropp, farge, klær, hatt]
const GJESTER = [["bamse", "brun", "snekkerbukse"], ["kanin", "hvit", "stripet"], ["katt", "gra", "skjerf"], ["gris", "rosa", "ingen", "caps"], ["pingvin", "svart", "sloyfe"], ["love", "gul", "strikk"], ["ape", "brun", "fotball"], ["panda", "hvit", "hettegenser"], ["dino", "gronn", "regnjakke"], ["drage", "rod", "ingen"], ["enhjorning", "hvit", "kjole"], ["monster", "lilla", "ingen"], ["blekksprut", "turkis", "ingen", "pirat"], ["robot", "bla", "ingen"], ["rev", "oransje", "strikk"], ["katt", "oransje", "kjole", "blomster"], ["kanin", "brun", "ingen", "cowboy"], ["bamse", "hvit", "ingen", "lue"]].map(([kropp, farge, klaer, hatt = "ingen"]) => ({ kropp, farge, klaer, hatt, topp: "ingen" }));
const BARN = () => (typeof SKATT !== "undefined" && SKATT.profil().figur) || { kropp: "rev", farge: "oransje", topp: "ingen" };
const like = (a, b) => JSON.stringify(a) === JSON.stringify(b), telle = l => l.reduce((m, k) => (m[k] = (m[k] || 0) + 1, m), {});

// ---------- Velge ----------
const BILDE = { n1: { i: "kjeks", kuler: ["jordbaer"], topp: [] }, n2: { i: "kjeks", kuler: ["sjokolade", "jordbaer", "jordbaer"], topp: [] }, n3: { i: "beger", kuler: ["pistasj", "pistasj", "vanilje"], topp: [] }, n4: { i: "beger", kuler: ["blabaer", "vanilje"], topp: ["stroessel", "kirsebaer"] }, n5: { i: "kjeks", kuler: ["appelsin", "sjokolade"], topp: [] }, n6: { i: "kjeks", kuler: ["vanilje", "blabaer"], topp: [] }, fri: { i: "kjeks", kuler: ["regnbue", "jordbaer", "vanilje", "sjokolade"], topp: ["saus", "vaffel", "kirsebaer"] } };
function velge() {
  G = null; vaaken(false); app.className = ""; const s = L.les().s || {}, merke = { n3: '<b class="hj">3</b>', n5: '<b class="hj">?</b>', n6: `<b class="hj">${IKON.les}</b>` };
  app.innerHTML = SMAA.topp({ midt: "Isbutikken", tekst: "Velkommen til isbutikken! Et dyr bestiller is, og du lager den. Trykk på et bilde for å åpne butikken." }) + `<div class="velge">${[...NIVAA, FRI].map(v => { const o = BILDE[v.id], h = IS.hoyde(o); return `<div class="nivaa ${v.fri ? "fri" : ""}"><a href="#${v.id}" aria-label="${v.navn}. ${v.om}"><svg viewBox="-75 ${-h} 150 ${h + IS.dybde(o)}" aria-hidden="true">${IS.is(o)}</svg>${merke[v.id] || ""}<span><b>${v.navn}</b><small class="stj-rad">${v.fri ? "" : [1, 2, 3].map(n => SMAA.stjerne((s[v.id] || 0) >= n)).join("")}</small></span></a><button type="button" class="rk" data-si="${v.navn}. ${v.om}" aria-label="Hør om ${v.navn}">${IKON.les}</button></div>`; }).join("")}</div>`; SMAA.tema();
}

// ---------- Bestillingene ----------
function bestilling(v, i, forrige) {
  const alle = Object.keys(IS.SMAK).slice(0, v.smak), T = n => 1 + Math.floor(Math.random() * n); let b;
  for (let k = 0; k < 30; k++) {
    const [x, y, z] = bland(alle); b = { i: "kjeks", kuler: [], topp: [] };
    if (v.id === "n1") b.kuler = [x];
    else if (v.id === "n2") b.kuler = i === 0 ? [x, x] : i < 3 ? bland([x, x, y]).slice(0, 1 + T(2)) : trekk([[x, x, y], [x, y, z], [x, x, x]]);
    else if (v.id === "n3") { const a = 1 + T(3), c = i ? T(Math.min(3, 5 - a) || 1) : 0; b.kuler = [...Array(a).fill(x), ...Array(a + c > 5 ? 0 : c).fill(y)]; }
    else if (v.id === "n4") { b.i = trekk(["kjeks", "beger"]); b.kuler = [x, y, trekk([x, z]), z].slice(0, i < 2 ? 2 : 1 + T(3)); b.topp = bland(Object.keys(IS.TOPP)).slice(0, i === 0 ? 0 : i < 3 ? 1 : 2); }
    else { const n = i < 2 ? 2 : 3 + (i > 3 ? 1 : 0); b.kuler = n === 2 ? trekk([[x, y], [x, x]]) : n === 3 ? trekk([[x, x, y], [x, y, z]]) : trekk([[x, x, y, y], [x, x, x, y], [x, x, y, z]]); }
    if (!forrige || !like(telle(forrige.kuler), telle(b.kuler))) break;
  }
  return b;
}
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1], navnet = k => IS.SMAK[k].navn, antall = kuler => og(Object.entries(telle(kuler)).map(([k, n]) => `${TALL[n]} ${navnet(k)}`));
function ord(v, b) {
  if (v.id === "n1") return `én kule med ${navnet(b.kuler[0])}`;
  if (v.id === "n4") return `${b.i === "beger" ? "et beger" : "en kjeks"} med ${b.kuler.map((k, i) => navnet(k) + (i === 0 ? " nederst" : i === b.kuler.length - 1 ? " øverst" : "")).join(b.kuler.length > 2 ? ", så " : " og ")}${b.topp.length ? ". Og " + og(b.topp.map(t => IS.TOPP[t].navn)) + " på toppen" : ""}`;
  return antall(b.kuler);
}
// Det første som ikke stemmer, sagt på en vennlig måte. null = alt er riktig.
function galt(v, b, o) {
  if (!o.kuler.length) return "Det er ingen is i kjeksen ennå."; const vil = telle(b.kuler), har = telle(o.kuler);
  for (const k of Object.keys(vil)) if ((har[k] || 0) < vil[k]) return `Jeg vil ha ${TALL[vil[k] - (har[k] || 0)]} ${navnet(k)} til.`; for (const k of Object.keys(har)) if (har[k] > (vil[k] || 0)) return `Det er ${TALL[har[k] - (vil[k] || 0)]} ${navnet(k)} for mye.`;
  if (v.id !== "n4") return null; if (!like(b.kuler, o.kuler)) return `Se på rekkefølgen. ${stor(navnet(b.kuler[0]))} skal være nederst.`; if (b.i !== o.i) return b.i === "beger" ? "Jeg vil ha isen i et beger." : "Jeg vil ha isen i en kjeks.";
  for (const t of b.topp) if (!o.topp.includes(t)) return `Jeg vil ha ${IS.TOPP[t].navn} på toppen.`; for (const t of o.topp) if (!b.topp.includes(t)) return `Jeg vil ikke ha ${IS.TOPP[t].navn}.`; return null;
}

// ---------- Butikken ----------
let G = null;
function aapneButikk(id) {
  const v = [...NIVAA, FRI].find(x => x.id === id); SMAA.lukkFerdig(); const smaker = Object.keys(IS.SMAK).slice(0, v.smak);
  G = { v, kunder: v.fri ? [BARN()] : bland(GJESTER).slice(0, KUNDER), i: 0, o: null, b: null, feil: 0, hjelp: 0, stjerner: 0, riktig: [], kasse: 0, fase: "", smaker, t: 0 }; vaaken(true); app.className = "spiller";
  app.innerHTML = SMAA.topp({ til: "#", navn: "valgene", spill: true, midt: `<div class="koen" id="koen"></div>`, tekst: () => !G ? "" : v.fri ? v.om : G.fase === "mynt" ? "Trykk på myntene, og tell dem." : v.viser === "lyd" || !G.skjult ? "Jeg vil ha " + ord(v, G.b) + "." : "Hva var det jeg ville ha? Trykk på snakkebobla hvis du har glemt det.", ekstra: v.fri ? "" : SMAA.knapp("hjelp", "Hjelp meg", "", 'id="k-hjelp"') })
    + `<div class="butikk ${v.pynt ? "med-pynt" : ""} ${v.smak > 6 ? "aatte" : v.smak < 6 ? "fire" : ""}"><div class="scene" id="scene"><svg id="rommet" aria-hidden="true"></svg><button type="button" class="boble" id="boble" hidden></button><div class="telling" id="telling" aria-live="polite"></div></div>
      <div class="panel"><div class="baljer">${smaker.map(k => `<button type="button" class="balje" data-smak="${k}" aria-label="${stor(navnet(k))}">${IS.balje(k)}<span>${stor(navnet(k))}</span></button>`).join("")}</div>
      <div class="under">${v.pynt ? `<div class="pynter"><button type="button" class="pyntk" data-i="kjeks" aria-label="Kjeks"><svg viewBox="-42 -20 84 118">${IS.S(IS.kjeks())}</svg></button><button type="button" class="pyntk" data-i="beger" aria-label="Beger"><svg viewBox="-46 -24 92 100">${IS.S(IS.beger())}</svg></button>${Object.entries(IS.TOPP).map(([k, t]) => `<button type="button" class="pyntk" data-topp="${k}" aria-label="${stor(t.navn)}">${IS.pynt(k)}</button>`).join("")}</div>` : ""}
      <div class="gjor">${SMAA.knapp("vekk", "Ta bort det siste", "", 'id="k-vekk"')}<button type="button" class="ring" id="k-ring" aria-label="${v.fri ? "Spis isen" : "Ring med bjella og gi isen til kunden"}">${v.fri ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" aria-hidden="true"><path d="M3 11Q12 22 21 11Z" fill="#fff"/><path d="M7 6V7M17 6V7"/></svg><span>Spis!</span>` : IS.bjelle + "<span>Ferdig</span>"}</button></div></div></div></div>`;
  tegnRom(); v.fri ? friStart() : nesteKunde();
}
// Rommet tegnes i høyden 530, og bredden følger plassen det har
function maal() { const S = $("scene"), s = { width: S.clientWidth, height: S.clientHeight }, b = Math.max(430, H * s.width / Math.max(1, s.height)), k = s.width / b; return { b, k, over: Math.max(0, s.height / k - H), kx: Math.max(132, b * .27), ix: b - Math.max(104, b * .25) }; }
function tegnRom() {
  const m = G.m = maal(); $("rommet").setAttribute("viewBox", `0 ${-m.over} ${m.b} ${H + m.over}`);
  $("rommet").innerHTML = IS.butikk(m.b, m.over) + `<g id="kunde"></g><g transform="translate(0 ${-m.over * .7})">${IS.markise(m.b)}</g><rect x="-10" y="${-m.over - 5}" width="${m.b + 20}" height="${m.over * .3}" fill="#ff5a7a"/>` + IS.disk(m.b) + `<g transform="translate(${m.ix} 372)"><g id="stativ">${IS.stativ()}</g></g><g id="isen" class="isen" transform="translate(${m.ix} 372)"></g><g id="myntene"></g>`; plasser();
}
function plasser() {
  const m = G.m, b = $("boble"), x = (m.kx + 88) * m.k, w = Math.min((m.b - 14) * m.k - x, 380), y = (70 - m.over * .5) * m.k, sky = $("scene").clientHeight - H * m.k; b.style.cssText = `left:${x}px;width:${w}px;top:${sky + y}px;--b:${Math.min(1.25, w / 190)};max-height:${150 * m.k}px`; $("telling").style.cssText = `left:${m.b / 2 * m.k}px;top:${sky + 250 * m.k}px`;
}
function tegnKunde(uttrykk) { const f = G.v.fri ? G.kunder[0] : G.kunder[G.i], m = G.m, b = 296; $("kunde").innerHTML = `<g class="inn ${G.ny ? "kommer" : ""}"><g transform="translate(${m.kx - b / 2} ${500 - b * 1.2})">${FIGUR.svg(f, { uttrykk, storrelse: b, ro: false })}</g></g>`; G.ny = false; }
function isSkala() { const n = G.v.fri ? Math.max(4, G.o.kuler.length) : Math.max(G.b.kuler.length, G.o.kuler.length, 2), h = 92 + 51 + (n - 1) * 37 + (G.v.pynt ? 30 : 0), fri = G.v.fri ? 370 : 452 - (G.bunn || 200); return Math.min(1.12, fri / h); }
// Hvor langt ned snakkebobla går. Isen gjøres litt mindre, så den aldri dekker bestillingen.
function bobleBunn() { const B = $("boble"), g = G; if (B.hidden) return; const y = (B.offsetTop + B.offsetHeight) / g.m.k - g.m.over; if (y > (g.bunn || 200)) { g.bunn = y; tegnIs(); } }
function tegnIs(ny = -1) { const s = isSkala(); $("isen").setAttribute("transform", `translate(${G.m.ix} ${462 - 90 * s}) scale(${s})`); $("isen").innerHTML = IS.is(G.o, ny); $("stativ").style.display = G.o.i === "beger" ? "none" : ""; if (G.o.i === "beger") $("isen").setAttribute("transform", `translate(${G.m.ix} ${466 - 61 * s}) scale(${s})`); $("stativ").setAttribute("transform", `translate(0 ${90 - 90 * s}) scale(${s})`); app.querySelectorAll("[data-i]").forEach(b => b.setAttribute("aria-pressed", b.dataset.i === G.o.i)); app.querySelectorAll("[data-topp]").forEach(b => b.setAttribute("aria-pressed", G.o.topp.includes(b.dataset.topp))); $("k-vekk").disabled = !G.o.kuler.length; $("k-ring").classList.toggle("klar", !!G.o.kuler.length); }
function koen() { $("koen").innerHTML = G.v.fri ? G.v.navn : G.kunder.map((f, i) => `<span class="${i === G.i ? "na" : ""} ${i < G.i ? "ferdig" : ""}">${FIGUR.svg(f, { utsnitt: "hode", ro: true, storrelse: 44 })}${i < G.i ? SMAA.stjerne(G.riktig[i]) : ""}</span>`).join("") + `<b class="kasse"><svg viewBox="-24 -26 48 50">${IS.mynt()}</svg>${G.kasse}</b>`; }

async function nesteKunde() {
  const g = G; g.b = bestilling(g.v, g.i, g.b); g.o = { i: "kjeks", kuler: [], topp: [] }; g.feil = g.hjelp = g.bunn = 0; g.fase = "bygg"; g.skjult = false; g.ny = true; const t = ++g.t; koen(); tegnKunde("glad"); tegnIs(); $("boble").hidden = true; LYD.bjelle(); await SMAA.vent(rolig() ? 50 : 650); if (G !== g || g.t !== t) return; boble(); si("Jeg vil ha " + ord(g.v, g.b) + ".");
}
function boble(mer) {
  const g = G, v = g.v, b = g.b, B = $("boble"), kule = k => `<svg viewBox="-36 -36 72 54">${IS.S(IS.kule(k))}</svg>`; clearTimeout(g.huskT); B.hidden = false; B.classList.remove("ny", "sur", "gaar"); void B.offsetWidth; B.classList.add("ny"); g.skjult = false; let h;
  const lyd = v.viser === "lyd", stemme = window.STEMME && STEMME.har("nb");
  if (lyd) h = `<span class="lytt">${IKON.les}</span>` + (stemme ? "" : `<small>${stor(ord(v, b))}</small>`);
  else if (v.viser === "is") { const q = IS.hoyde(b); h = `<svg class="likt" viewBox="-46 ${-q} 92 ${q + IS.dybde(b)}">${IS.is(b)}</svg>`; }
  else h = `<span class="kuler">${v.viser === "tall" ? Object.entries(telle(b.kuler)).map(([k, n]) => `<span><b>${n}</b>${kule(k)}</span>`).join("") : b.kuler.map(kule).join("")}</span><small>${stor(ord(v, b))}</small>`;
  B.innerHTML = (mer ? `<em>${mer}</em>` : "") + h; B.setAttribute("aria-label", lyd ? "Hør hva kunden vil ha" : "Kunden vil ha " + ord(v, b)); if (mer) B.classList.add("sur"); bobleBunn();
  if (v.husk) { const ms = 2600 + b.kuler.length * 900 + (mer ? 1500 : 0); B.style.setProperty("--ms", ms + "ms"); B.insertAdjacentHTML("beforeend", "<i></i>"); B.classList.add("gaar"); g.huskT = setTimeout(() => { if (G !== g || g.fase !== "bygg") return; g.skjult = true; B.classList.remove("gaar", "sur"); B.innerHTML = '<span class="lytt">?</span>'; B.setAttribute("aria-label", "Se bestillingen igjen"); LYD.boble(); }, ms); }
}
app.addEventListener("click", e => {
  if (!G || !G.o) return; const q = s => e.target.closest(s), a = q("[data-smak]"), i = q("[data-i]"), t = q("[data-topp]"), m = q("[data-mynt]");
  if (m) return taMynt(m); if (G.fase !== "bygg") return;
  if (a) leggPaa(a.dataset.smak, a); else if (i) { G.o.i = i.dataset.i; LYD.plopp(); tegnIs(); si(G.o.i); } else if (t) pynte(t.dataset.topp); else if (q("#k-vekk")) taVekk(); else if (q("#isen")) { if (G.o.kuler.length) taVekk(); } else if (q("#k-ring") || q("#kunde")) ring(); else if (q("#k-hjelp")) hjelp();
  else if (q("#boble")) { LYD.trykk(); if (G.skjult) { G.hjelp++; boble(); } si("Jeg vil ha " + ord(G.v, G.b) + ".", true); }
});
function leggPaa(k, knapp) {
  sluttPuls(); if (G.o.kuler.length + (G.luft || 0) >= MAKS) { LYD.oi(); return si("Nå er isen så høy at den nesten velter!"); } const g = G, t = g.t, til = $("isen").getBoundingClientRect(), fra = knapp.getBoundingClientRect(), s = isSkala() * g.m.k, B = 72 * s; LYD.skje(); si(navnet(k));
  const plass = () => { g.luft = Math.max(0, (g.luft || 1) - 1); if (G !== g || g.t !== t || g.fase !== "bygg") return; g.o.kuler.push(k); LYD.plopp(); tegnIs(g.o.kuler.length - 1); }; if (rolig() || !document.body.animate) { g.luft = 1; return plass(); }
  g.luft = (g.luft || 0) + 1; const d = document.createElement("div"); d.className = "flyr"; d.innerHTML = `<svg viewBox="-36 -36 72 54">${IS.S(IS.kule(k))}</svg>`; d.style.width = B + "px"; document.body.append(d); const x0 = fra.left + fra.width / 2 - B / 2, y0 = fra.top + fra.height * .2, x1 = til.left + til.width / 2 - B / 2, y1 = til.top - B * .55;
  d.animate([{ transform: `translate(${x0}px,${y0}px) scale(.7)` }, { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 50}px) scale(1.1)`, offset: .55 }, { transform: `translate(${x1}px,${y1}px) scale(1)` }], { duration: 340, easing: "ease-in-out", fill: "forwards" }).onfinish = () => { d.remove(); plass(); };
}
function pynte(t) { sluttPuls(); const o = G.o; if (!o.kuler.length) { LYD.oi(); return si("Legg på en kule først."); } const i = o.topp.indexOf(t); if (i >= 0) { o.topp.splice(i, 1); LYD.vekk(); } else { o.topp.push(t); LYD.baer(); si(IS.TOPP[t].navn); } tegnIs(); }
function taVekk() { sluttPuls(); const o = G.o; if (o.topp.length) o.topp.pop(); else o.kuler.pop(); LYD.vekk(); tegnIs(); }
const sluttPuls = () => app.querySelectorAll(".puls").forEach(e => e.classList.remove("puls"));
// Lyspæra: viser det neste som skal på, eller at noe må bort
function hjelp() {
  const { v, b, o } = G; sluttPuls(); G.hjelp++; LYD.boble(); const P = s => { const e = app.querySelector(s); if (e) e.classList.add("puls"); }, vil = telle(b.kuler), har = telle(o.kuler); if (G.skjult) boble();
  if (v.id === "n4") { const n = o.kuler.findIndex((k, i) => k !== b.kuler[i]); if (n >= 0) return P("#k-vekk"); if (b.i !== o.i) return P(`[data-i="${b.i}"]`); if (o.kuler.length < b.kuler.length) return P(`[data-smak="${b.kuler[o.kuler.length]}"]`); const t = b.topp.find(t => !o.topp.includes(t)) || o.topp.find(t => !b.topp.includes(t)); return P(t ? `[data-topp="${t}"]` : "#k-ring"); }
  if (Object.keys(har).some(k => har[k] > (vil[k] || 0))) return P("#k-vekk"); const k = b.kuler.find(k => (har[k] || 0) < vil[k]); P(k ? `[data-smak="${k}"]` : "#k-ring");
}
async function ring() {
  const g = G; if (!g.o.kuler.length && g.v.fri) { LYD.oi(); return si("Lag en is først."); } if (g.v.fri) return spis(); LYD.bjelle(); const f = galt(g.v, g.b, g.o); sluttPuls();
  if (f) { g.feil++; await SMAA.vent(260); if (G !== g) return; LYD.oi(); tegnKunde("tenker"); boble(f); si(f); setTimeout(() => G === g && g.fase === "bygg" && tegnKunde("glad"), 2600); return; }
  g.fase = "gi"; clearTimeout(g.huskT); $("boble").hidden = true; const t = ++g.t, ren = !g.feil && !g.hjelp; g.riktig[g.i] = ren; if (ren) g.stjerner++; L.endre(o => { o.solgt = (o.solgt || 0) + 1; }); tegnKunde("hurra"); LYD.riktig(); si("Tusen takk!"); const m = g.m, I = $("isen"), s = isSkala();
  I.style.transition = "transform .6s cubic-bezier(.3,1.2,.5,1)"; I.style.transform = `translate(${m.kx + 96}px,300px) scale(${s * .8})`; await SMAA.vent(1250); if (G !== g || g.t !== t) return; $("kunde").firstChild.classList.add("gaar"); I.style.transition = "transform .7s ease-in, opacity .3s .5s"; I.style.transform = `translate(${-140}px,300px) scale(${s * .8})`; await SMAA.vent(560); if (G !== g || g.t !== t) return;
  I.style.cssText = ""; I.innerHTML = ""; $("kunde").innerHTML = ""; betal(g.b.kuler.length);
}
// Kunden legger igjen én krone per kule. Barnet trykker på dem og teller.
function betal(n) { const g = G, m = g.m, av = Math.min(92, (m.b - 90) / n), x0 = m.b / 2 - (n - 1) * av / 2; g.fase = "mynt"; g.telt = 0; $("stativ").style.display = "none"; $("myntene").innerHTML = Array.from({ length: n }, (_, i) => `<g data-mynt="${i}" class="mynten" style="animation-delay:${i * .09}s" transform="translate(${x0 + i * av} 424)"><g class="hopp"><circle r="44" fill="transparent"/><g transform="scale(1.75)">${IS.mynt()}</g></g></g>`).join(""); LYD.mynt(); }
async function taMynt(e) {
  const g = G; if (e.dataset.tatt || g.fase !== "mynt") return; e.dataset.tatt = 1; g.telt++; g.kasse++; LYD.mynt(); e.classList.add("tatt"); const T = $("telling"); T.textContent = g.telt; T.classList.remove("vis"); void T.offsetWidth; T.classList.add("vis"); si(TALL[g.telt]); koen(); if (g.telt < g.b.kuler.length) return;
  const t = ++g.t; g.fase = "gi"; await SMAA.vent(850); if (G !== g || g.t !== t) return; $("myntene").innerHTML = ""; g.i++; if (g.i < g.kunder.length) return nesteKunde(); stengt();
}
async function stengt() {
  const g = G, faar = g.stjerner >= 5 ? 3 : g.stjerner >= 3 ? 2 : 1, for0 = (L.les().s || {})[g.v.id] || 0; koen(); LYD.fanfare(); konfetti(); L.endre(o => { o.s = { ...o.s, [g.v.id]: Math.max(for0, faar) }; }); let m = 0; if (!for0) m += SMAA.mynt(3, "isbutikk", g.v.id, L); if (for0 < 3 && faar === 3) m += SMAA.mynt(2, "isbutikk", g.v.id + "-3", L); if (for0) m += SMAA.mynt(1, "isbutikk", g.v.id + "-" + new Date().toLocaleDateString("sv-SE"), L);
  if (window.KONTO) KONTO.resultat("isbutikken", `Isbutikken, ${g.v.navn}: ${g.stjerner} av ${g.kunder.length} kunder fikk riktig is på første forsøk`, {}); const n = NIVAA[NIVAA.indexOf(g.v) + 1];
  await SMAA.vent(500); if (G !== g) return; SMAA.ferdig({ tittel: "Alle fikk is!", bilde: `<div class="slutt-folk">${g.kunder.map(f => FIGUR.svg(f, { uttrykk: "hurra", storrelse: 84, ro: true })).join("")}</div>`, merker: [1, 2, 3].map(n => SMAA.stjerne(n <= faar)).join(""), tekst: `Du tjente ${g.kasse} kroner i butikken.`, mynter: m, knapper: [{ id: "igjen", ikon: "igjen", navn: "En gang til", gjor: () => aapneButikk(g.v.id) }, n ? { id: "neste", ikon: "fram", navn: "Neste", stor: true, gjor: () => { location.hash = n.id; } } : { id: "fri", ikon: "pluss", navn: "Lag din egen", stor: true, gjor: () => { location.hash = "fri"; } }, { id: "velg", ikon: "hjem", navn: "Velg på nytt", gjor: () => { location.hash = ""; } }] });
}

// ---------- Lag din egen is, og spis den ----------
function friStart() { G.o = { i: "kjeks", kuler: [], topp: [] }; G.b = null; G.fase = "bygg"; G.ny = true; koen(); tegnKunde("vink"); tegnIs(); si(G.v.om); }
async function spis() {
  const g = G; g.fase = "spis"; const t = ++g.t, I = $("isen"), s = isSkala(), flytt = () => `translate(${g.m.kx + 92}px,${330 + Math.max(0, g.o.kuler.length - 2) * 14}px) scale(${s * .86})`; I.style.transition = "transform .5s cubic-bezier(.3,1.2,.5,1)"; I.style.transform = flytt(); tegnKunde("hurra"); si("Nam, nam!"); await SMAA.vent(650);
  while (G === g && g.t === t && (g.o.topp.length || g.o.kuler.length)) { g.o.topp.length ? g.o.topp = [] : g.o.kuler.pop(); LYD.nam(); I.innerHTML = g.o.kuler.length || g.o.i === "beger" ? IS.is(g.o) : IS.S(IS.kjeks()); I.style.transform = flytt(); await SMAA.vent(620); }
  if (G !== g || g.t !== t) return; if (g.o.i === "kjeks") { LYD.nam(); I.innerHTML = ""; await SMAA.vent(450); if (G !== g || g.t !== t) return; } LYD.hurra(); konfetti(); await SMAA.vent(1300); if (G !== g || g.t !== t) return; I.style.cssText = ""; friStart();
}

addEventListener("resize", () => { if (!G || !$("rommet")) return; const u = G.fase; if (u === "bygg") { G.bunn = 0; tegnRom(); tegnKunde("glad"); tegnIs(); bobleBunn(); } else { G.m = maal(); $("rommet").setAttribute("viewBox", `0 ${-G.m.over} ${G.m.b} ${H + G.m.over}`); } });
addEventListener("keydown", e => { if (!G || G.fase !== "bygg" || document.querySelector(".sm-ferdig") || e.ctrlKey || e.metaKey) return; if (/^[1-8]$/.test(e.key) && G.smaker[e.key - 1]) leggPaa(G.smaker[e.key - 1], app.querySelector(`[data-smak="${G.smaker[e.key - 1]}"]`)); if (e.key === "Backspace" && G.o.kuler.length) taVekk(); });
function rute() { const id = location.hash.slice(1); if (G) { clearTimeout(G.huskT); G.t++; } SMAA.lukkFerdig(); SMAA.stille(); [...NIVAA, FRI].some(v => v.id === id) ? aapneButikk(id) : velge(); }
addEventListener("hashchange", rute); window.SYNK_NYTT = () => { if (!G) velge(); }; rute();
