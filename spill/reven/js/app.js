// Siden: oversikten over verdenene og selve spillet. Reglene er i motor.js, tegningene i tegn.js.
// Adresser: # (oversikten) og #<bane>, for eksempel #skog-3. Lagring: localStorage «skuff-reven-v1» = { s: { <bane>: 1 hjemme, 2 korteste vei }, sist: <bane>, mynt }.
const L = SMAA.lager("skuff-reven-v1"), app = $("app"), { LYD, si, IKON } = SMAA;
const vFor = id => VERDEN.find(v => v.id === id.split("-")[0]), nrFor = id => +id.split("-")[1], bFor = id => BANER.find(b => b.id === id);
const stj = () => { const o = L.les(); return o.s && typeof o.s === "object" ? o.s : {}; };
const EMBLEM = { tur: () => TEGN.LAND.tur.T[0](), skog: () => TEGN.gran("#3fa35c", "#2c7f45"), bekk: () => `<g transform="translate(0 -44)"><rect x="-40" y="-26" width="80" height="52" rx="16" fill="#7fd0ff"/><path d="M-26 -12q7 -7 14 0t14 0M0 14q7 -7 14 0t14 0" fill="none" stroke="#fff"/><path d="M-44 22Q0 -44 44 22L34 30Q0 -24 -34 30Z" fill="#d79a58"/></g>`, baer: () => `<g transform="translate(-16 -4) scale(1.15)">${TEGN.jordbar()}</g><g transform="translate(18 0) scale(1.15)">${TEGN.blabar()}</g>`, hopp: () => `<g transform="translate(0 2) scale(.95)"><path d="M-44 -34Q0 -104 40 -42" fill="none" stroke-dasharray="1 11" stroke-width="6"/><path d="M-40 -8Q-44 -26 -34 -28H32Q24 -18 32 -6H-34Q-38 -6 -40 -8Z" fill="#b4763f"/><ellipse cx="33" cy="-17" rx="9" ry="11" fill="#f0cf9c"/></g>`, tall: () => `<text x="0" y="-22" text-anchor="middle" font-size="66" font-weight="800" fill="#ff5a45" stroke-width="7" paint-order="stroke" stroke="#fff">23</text>`, igjen: () => `<g transform="translate(0 -44)" fill="none" stroke="#1d1a2f" stroke-width="21"><path d="M30 -10A32 32 0 1 0 31 12"/><path d="M30 -10A32 32 0 1 0 31 12" stroke="#a98bff" stroke-width="13"/><path d="M40 -32V-4H12Z" fill="#a98bff" stroke-width="4"/></g>`, natt: () => `<path d="M14 -88A42 42 0 1 0 38 -22A34 34 0 0 1 14 -88Z" fill="#ffe27a"/>` };
const emblem = id => `<svg class="em" viewBox="-50 -96 100 100" aria-hidden="true">${TEGN.S4(EMBLEM[id]())}</svg>`;

// ---------- Oversikten ----------
function neste() { const s = stj(), sist = L.les().sist, fra = Math.max(0, BANER.findIndex(b => b.id === sist)); return (BANER.slice(fra).find(b => !s[b.id]) || BANER.find(b => !s[b.id]) || BANER[0]).id; }
function oversikt() {
  const s = stj(), n = neste(), startet = Object.keys(s).length; app.className = ""; document.documentElement.style.removeProperty("--land");
  app.innerHTML = SMAA.topp({ midt: "Hjelp reven hjem", tekst: "Hjelp reven hjem! Trykk på en bane. Legg piler, så går reven den veien du har bestemt." }) + `<div class="forside"><div class="velkommen"><div class="art"><svg viewBox="-170 -128 340 142" aria-hidden="true">${TEGN.S4(`<g transform="translate(96 -2) scale(1.06)">${TEGN.hus()}</g>`)}<g fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 20" opacity=".9"><path d="M-56 -6Q-10 14 38 -6"/></g><g transform="translate(-100 0) scale(1.15)" id="forrev">${TEGN.rev("h")}</g></svg></div>
    <button type="button" class="storknapp" id="fortsett">${IKON.start}<span>${startet ? "Fortsett" : "Start"}</span></button></div>
    <div class="verdener">${VERDEN.map(v => { const l = TEGN.LAND[v.id]; return `<section class="verden ${l.natt ? "natt" : ""}" style="--v-a:${l.a}"><div class="v-topp">${emblem(v.id)}<h2>${v.navn}</h2><button type="button" class="rk" data-si="${v.navn}. ${v.ny}" aria-label="Hør om ${v.navn}">${IKON.les}</button></div>
      <div class="baner">${BANER.filter(b => vFor(b.id) === v).map(b => `<a class="bane ${s[b.id] ? "klart" : ""} ${b.id === n ? "neste" : ""}" href="#${b.id}" aria-label="${v.navn}, bane ${nrFor(b.id)}${s[b.id] ? ", klart" : ""}">${nrFor(b.id)}${s[b.id] ? `<span class="m">${SMAA.stjerne()}${s[b.id] > 1 ? SMAA.krone() : ""}</span>` : ""}</a>`).join("")}</div></section>`; }).join("")}</div></div>`;
  $("fortsett").onclick = () => { LYD.trykk(); location.hash = n; }; SMAA.tema();
  const q = app.querySelector(".bane.neste"); if (startet && q && fraSpill) q.closest(".verden").scrollIntoView({ block: "center" }); fraSpill = false;
}
let fraSpill = false;

// ---------- Spillet ----------
let G = null; // { b, v, r, prog, s (stilling), gaar, feil (kortet som var galt), mod (hopp eller tall), t (nummer, så gamle bevegelser stopper) }
const VEKK = SMAA.knapp("vekk", "Ta bort den siste pila", "liten", 'id="k-vekk"');
const fjern = () => { if (G) G.t++; G = null; SMAA.lukkFerdig(); SMAA.stille(); vaaken(false); };
function spill(id) {
  const b = bFor(id), v = vFor(id), r = MOTOR.les(b), l = TEGN.LAND[v.id], A = ["o", "v", "n", "h"], K = { o: "Opp", v: "Venstre", n: "Ned", h: "Høyre", f: "Fram", l: "Sving mot venstre", r: "Sving mot høyre" };
  fjern(); G = { b, v, r, prog: [], s: MOTOR.start(r), t: 0, mod: v.kort === "tall" ? "1" : "", gaar: false, feil: -1, ko: [], trykk: 0, min: (v.direkte ? MOTOR.vei(r, MOTOR.KORT.vanlig) : MOTOR.losning(v, b)).length }; L.endre(o => { o.sist = id; }); vaaken(true);
  app.className = "spiller"; document.documentElement.style.setProperty("--land", l.bg); const pil = k => `<button type="button" class="pil p-${k} f-${k}" data-pil="${k}" aria-label="${K[k]}">${TEGN.kort(k)}</button>`;
  app.innerHTML = SMAA.topp({ til: "#", navn: "banene", spill: true, tekst: () => G ? G.sagt : "", midt: `<span class="nr">${emblem(v.id)}<span>${nrFor(id)}</span></span>${r.baer.length ? `<span class="baerteller">${r.baer.map(() => `<svg viewBox="-20 -56 40 54">${TEGN.S4(TEGN.jordbar())}</svg>`).join("")}</span>` : ""}`, ekstra: SMAA.knapp("igjen", "Begynn på nytt", "", 'id="k-igjen"') })
    + `<div class="spill"><div class="brettet">${TEGN.brett(r, v.id, id)}</div><div class="styring"><p class="beskjed" id="beskjed"></p>${v.direkte ? "" : `<div class="program ${v.igjen ? "igjen" : ""}" id="program"></div>`}
      <div class="knapper ${v.kort === "hopp" || v.kort === "tall" ? "med-valg" : ""}"><div class="venstre">${v.kort === "hopp" ? `<div class="velg" role="group" aria-label="Gå eller hopp"><button type="button" data-mod="" aria-label="Gå">${TEGN.kort("h")}</button><button type="button" data-mod="^" aria-label="Hopp">${TEGN.kort("h^")}</button></div>` : v.kort === "tall" ? `<div class="velg" role="group" aria-label="Hvor mange skritt">${[1, 2, 3].map(n => `<button type="button" data-mod="${n}">${n}</button>`).join("")}</div>` : SMAA.knapp("hjelp", "Hjelp meg", "liten", "data-hjelp") + (v.direkte ? "" : VEKK)}</div>
      <div class="kryss ${v.kort === "sving" ? "sving" : ""}">${(v.kort === "sving" ? ["l", "f", "r"] : A).map(pil).join("")}</div>
      <div class="hoyre">${v.direkte ? "" : `<button type="button" class="startknapp" id="k-start" aria-label="Start">${IKON.start}</button>`}${v.kort === "hopp" || v.kort === "tall" ? VEKK + SMAA.knapp("hjelp", "Hjelp meg", "liten", "data-hjelp") : ""}</div></div></div></div>`;
  $("reven").innerHTML = `<ellipse class="rs" rx="27" ry="8" fill="#1d1a2f" opacity=".2"/><g id="lyskjegle"></g><g id="r-inni"></g>`; settRev(G.s); tegnProgram(); modus();
  siFra(nrFor(id) === 1 ? v.ny : r.baer.length ? "Plukk bærene, og gå hjem." : "Finn veien hjem."); if (nrFor(id) === 1 || v.direkte && nrFor(id) < 4) setTimeout(() => G && G.b === b && pek(), 500);
}
const SIER = { T: "Oi! Der er det noe i veien.", S: "Oi! Der ligger det en stein.", V: "Plask! Der er det vann.", L: "Stokken ligger i veien. Du må hoppe over den.", kant: "Der er det slutt. Prøv en annen vei.", H: "Du mangler bær. Plukk alle først." };
function siFra(t, oi) { G.sagt = t; $("beskjed").textContent = t; $("sier").textContent = t; si(t); }

// Reven: hvor han står, hvor høyt han hopper og hvilken vei han ser
function settRev(s, h = 0, skala = 1) { const X = s.x * 100 + 50, Y = s.y * 100 + 84; $("reven").setAttribute("transform", `translate(${X} ${Y}) scale(${skala})`); $("r-inni").setAttribute("transform", `translate(0 ${-h})`); if ($("reven").dataset.ser !== s.ser) { $("reven").dataset.ser = s.ser; $("r-inni").innerHTML = TEGN.rev(s.ser); if (G.v.kort === "sving") { const [dx, dy] = MOTOR.RET[s.ser]; $("lyskjegle").innerHTML = `<g transform="translate(0 -34) rotate(${Math.atan2(dy, dx) * 180 / Math.PI})"><path d="M14 0L112 -44Q128 0 112 44Z" fill="#ffe98a" opacity=".55"/></g>`; } } }
const beveg = (ms, f) => new Promise(ja => { const t0 = performance.now(), t = G && G.t, steg = n => { if (!G || G.t !== t) return ja(false); const u = Math.min(1, Math.max(0, (n - t0) / ms)); f(u); u < 1 ? requestAnimationFrame(steg) : ja(true); }; requestAnimationFrame(steg); });
const myk = u => u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2;
function spor(s) { const g = $("spor"); if (!g) return; g.insertAdjacentHTML("beforeend", `<g transform="translate(${s.x * 100 + 50} ${s.y * 100 + 70})" fill="${TEGN.LAND[G.v.id].k}" opacity=".95"><ellipse rx="9" ry="7.500" cy="3"/><circle cx="-10" cy="-6" r="4"/><circle cx="-3.500" cy="-10.500" r="4"/><circle cx="4" cy="-10.500" r="4"/><circle cx="10.500" cy="-6" r="4"/></g>`); }
// Viser ett skritt. Gir false hvis banen er byttet imens.
async function skritt(q, fra) {
  const R = $("reven"); if (!R) return false;
  if (q.t === "snu") { LYD.snu(); settRev(q); return beveg(330, u => settRev(q, Math.sin(u * Math.PI) * 9)); }
  if (q.t === "feil") {
    const dx = q.hx - fra.x, dy = q.hy - fra.y, l = Math.hypot(dx, dy) || 1, ned = q.hva === "V" ? .72 : .36, hopp = l > 1.5; R.classList.add("gaar"); settRev({ ...fra, ser: q.ser });
    if (!await beveg(hopp ? 330 : 250, u => settRev({ x: fra.x + dx / l * ned * (hopp ? 1.5 : 1) * myk(u), y: fra.y + dy / l * ned * (hopp ? 1.5 : 1) * myk(u), ser: q.ser }, hopp ? Math.sin(u * Math.PI) * 40 : 0))) return false;
    R.classList.remove("gaar"); const px = (fra.x + dx / l * .6) * 100 + 50, py = (fra.y + dy / l * .6) * 100 + 60;
    if (q.hva === "V") { LYD.plask(); $("over").innerHTML = Array.from({ length: 11 }, (_, i) => `<circle class="drape" cx="${px}" cy="${py}" r="${5 + i % 3 * 3}" fill="#7fd0ff" stroke="#3f9be0" stroke-width="3" style="--dx:${(i - 5) * 13}px;--dy:${-50 - (i * 37) % 60}px"/>`).join(""); } else { LYD.dunk(); $("over").innerHTML = TEGN.S4([[-22, -8], [0, -24], [22, -8]].map(([a, c], i) => `<path class="drape" style="--dx:${a}px;--dy:-26px" transform="translate(${px + a} ${py + c - 20})" d="M0 -9L2.600 -3L9 -2.600L4 1.500L5.600 8L0 4.500L-5.600 8L-4 1.500L-9 -2.600L-2.600 -3Z" fill="#ffd23f" stroke-width="2"/>`).join("")); if (q.hva === "H") { const h = app.querySelector(".hjemme"); h.classList.remove("vent"); void h.getBoundingClientRect(); h.classList.add("vent"); } }
    if (!await beveg(260, u => settRev({ x: fra.x + dx / l * ned * (hopp ? 1.5 : 1) * (1 - u), y: fra.y + dy / l * ned * (hopp ? 1.5 : 1) * (1 - u), ser: q.ser }, Math.sin(u * Math.PI) * 16))) return false; setTimeout(() => { if ($("over")) $("over").innerHTML = ""; }, 700); return true;
  }
  spor(fra); R.classList.toggle("gaar", q.t === "gaa"); q.t === "hopp" ? LYD.hopp() : LYD.steg(G.trykk++); const ms = q.t === "hopp" ? 560 : G.v.direkte ? 300 : 390;
  if (!await beveg(ms, u => { const w = myk(u); settRev({ x: fra.x + (q.x - fra.x) * w, y: fra.y + (q.y - fra.y) * w, ser: q.ser }, q.t === "hopp" ? Math.sin(u * Math.PI) * 74 : Math.abs(Math.sin(u * Math.PI * 2)) * 6); })) return false;
  R.classList.remove("gaar"); if (q.plukk) { LYD.baer(); const e = app.querySelector(`[data-b="${q.x},${q.y}"]`); if (e) e.style.display = "none"; const n = [...q.mask.toString(2)].filter(t => t === "1").length; app.querySelectorAll(".baerteller svg").forEach((t, i) => t.classList.toggle("har", i < n)); }
  return true;
}
function tilStart() { G.s = MOTOR.start(G.r); settRev(G.s); $("spor").innerHTML = ""; $("over").innerHTML = ""; app.querySelectorAll("[data-b]").forEach(e => { e.style.display = ""; }); app.querySelectorAll(".baerteller svg").forEach(t => t.classList.remove("har")); }

// ---------- Programmet ----------
function tegnProgram(ny = -1) {
  const P = $("program"); if (!P) return; const gml = new Set([...P.querySelectorAll(".kort")].map((_, i) => i));
  P.innerHTML = Array.from({ length: Math.max(G.b.n, G.prog.length) }, (_, i) => G.prog[i] ? `<button type="button" class="kort f-${G.prog[i][0]} ${i === G.feil ? "feil" : ""}" data-i="${i}" aria-label="Kort ${i + 1}. Trykk for å ta det bort" ${i !== ny ? 'style="animation-duration:' + (i === G.feil ? ".5s" : "0s") + '"' : ""}>${TEGN.kort(G.prog[i])}</button>` : `<span class="plass"></span>`).join("");
  $("k-vekk").disabled = !G.prog.length; $("k-start").disabled = !G.prog.length;
}
function modus() { app.querySelectorAll("[data-mod]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mod === G.mod)); const A = app.querySelectorAll(".kryss [data-pil]"); if (G.v.kort === "hopp" || G.v.kort === "tall") A.forEach(b => { b.innerHTML = TEGN.kort(b.dataset.pil + (G.mod === "1" ? "" : G.mod)); }); }
const sluttPek = () => app.querySelectorAll(".puls").forEach(e => e.classList.remove("puls"));
function leggTil(k) {
  sluttPek(); if (G.v.direkte) return gaaDirekte(k); if (G.gaar) return; const mod = G.mod === "1" ? "" : G.mod, kort = k + mod; let i;
  if (G.feil >= 0 && G.feil < G.prog.length) { i = G.feil; G.prog[i] = kort; G.feil = -1; }            // bytter kortet som var galt
  else if (G.prog.length >= G.b.n) { LYD.oi(); siFra("Det er fullt. Trykk på et kort for å ta det bort."); return; } else i = G.prog.push(kort) - 1;
  LYD.plopp(); tegnProgram(i); if (G.v.kort === "tall" || G.v.kort === "hopp") { G.mod = G.v.kort === "tall" ? "1" : ""; modus(); } if (nrFor(G.b.id) === 1) pek();
}
function taBort(i) { if (G.gaar || !G.prog.length) return; sluttPek(); LYD.vekk(); G.prog.splice(i, 1); G.feil = -1; tegnProgram(); }
async function kjor() {
  if (G.gaar) { G.t++; G.gaar = false; startknapp(); tilStart(); merk(-1); return; } if (!G.prog.length) return;
  sluttPek(); G.gaar = true; G.feil = -1; tegnProgram(); startknapp(); tilStart(); LYD.trykk(); const q = MOTOR.kjor(G.r, G.prog, G.v.igjen), t = G.t; let fra = G.s;
  for (const s of q.skritt) { merk(s.kort); if (!await skritt(s, fra) || !G || G.t !== t) return; fra = s; if (G.v.igjen && s.kort === G.prog.length - 1) await SMAA.vent(60); }
  if (!G || G.t !== t) return; merk(-1); if (q.slutt === "hjem") return hjemme(q.brukt);
  const siste = q.skritt[q.skritt.length - 1]; LYD.oi(); if (q.slutt === "feil") { G.feil = siste.kort; siFra(SIER[siste.hva]); } else siFra(G.v.igjen ? "Reven kom ikke hjem. Prøv å bytte en pil." : G.prog.length < G.b.n ? "Reven er ikke hjemme ennå. Legg på en pil til." : "Reven kom ikke hjem. Prøv å bytte en pil.");
  await SMAA.vent(1050); if (!G || G.t !== t) return; G.gaar = false; startknapp(); tilStart(); tegnProgram();
}
const merk = i => app.querySelectorAll(".kort").forEach(k => k.classList.toggle("naa", +k.dataset.i === i));
function startknapp() { const b = $("k-start"); if (!b) return; b.innerHTML = IKON[G.gaar ? "stopp" : "start"]; b.setAttribute("aria-label", G.gaar ? "Stopp" : "Start"); b.classList.toggle("gaar", G.gaar); app.querySelectorAll(".kryss button,.velg button").forEach(k => { k.disabled = G.gaar; }); }
// «Gå tur»: reven går med en gang. Trykker barnet fort, venter høyst to trykk i kø.
async function gaaDirekte(k) {
  if (G.ko.length < 2) G.ko.push(k); if (G.gaar) return; G.gaar = true; const t = G.t;
  while (G && G.t === t && G.ko.length) { const q = MOTOR.kort(G.r, G.s, G.ko.shift()); for (const s of q.skritt) { if (!await skritt(s, G.s) || !G || G.t !== t) return; if (s.t === "feil") { LYD.oi(); siFra(SIER[s.hva]); G.ko = []; G.s = { ...G.s, ser: s.ser }; } } if (!q.feil) { G.s = q.s; G.prog.push("x"); } if (q.hjem) return hjemme(G.prog.length); }
  if (G && G.t === t) { G.gaar = false; if (nrFor(G.b.id) === 1) pek(); }
}
async function hjemme(brukt) {
  const t = G.t, { b, r } = G, kort = brukt <= G.min, H = app.querySelector(".hjemme"), X = r.hx * 100 + 50, Y = r.hy * 100 + 84; H.classList.add("apen"); LYD.riktig(); await SMAA.vent(260); if (!G || G.t !== t) return;
  await beveg(420, u => { $("reven").setAttribute("transform", `translate(${X - 7 * u} ${Y - 6 * u}) scale(${1 - u * .62})`); $("reven").style.opacity = u < .6 ? 1 : 1 - (u - .6) / .4; }); if (!G || G.t !== t) return; $("reven").style.opacity = 0; H.classList.remove("apen"); H.classList.add("vent"); LYD.hurra();
  $("over").innerHTML = TEGN.S4([0, 1, 2, 3, 4].map(i => `<g transform="translate(${X + (i - 2) * 16} ${Y - 70})"><path class="hjerte" style="--dx:${(i - 2) * 24}px;animation-delay:${i * .13}s" d="M0 12C-20 -2 -12 -18 0 -7C12 -18 20 -2 0 12Z" fill="#ff5a7a" stroke-width="2.600"/></g>`).join("")); konfetti();
  const for0 = stj()[b.id] || 0, faar = kort ? 2 : 1; L.endre(o => { o.s = { ...o.s, [b.id]: Math.max(for0, faar) }; }); let m = 0; if (!for0) m += SMAA.mynt(2, "reven", b.id, L); if (for0 < 2 && faar === 2) m += SMAA.mynt(1, "reven", b.id + "-kort", L);
  const i = BANER.indexOf(b), n = BANER[i + 1]; if (!for0 && window.KONTO && nrFor(b.id) === 10) KONTO.resultat("reven", `Hjelp reven hjem: siste bane i «${G.v.navn}» er klart`, {}, "reven-" + b.id);
  await SMAA.vent(1150); if (!G || G.t !== t) return;
  SMAA.ferdig({ tittel: "Reven er hjemme!", tekst: kort ? "Det var den korteste veien!" : "", merker: SMAA.stjerne() + SMAA.krone(kort), mynter: m, knapper: [{ id: "igjen", ikon: "igjen", navn: "En gang til", gjor: () => spill(b.id) }, n ? { id: "neste", ikon: "fram", navn: "Neste", stor: true, gjor: () => { location.hash = n.id; } } : { id: "alle", ikon: "hjem", navn: "Alle banene", stor: true, gjor: () => { location.hash = ""; } }, { id: "hjem", ikon: "hjem", navn: "Alle banene", gjor: () => { location.hash = ""; } }].slice(0, n ? 3 : 2) });
}

// Lyspæra: knappen eller kortet som er det neste, blinker
function pek(bedt) {
  if (!G || G.gaar) return; sluttPek(); const A = k => app.querySelector(`.kryss [data-pil="${k[0]}"]`);
  if (G.v.direkte) { const v = MOTOR.vei(G.r, MOTOR.KORT.vanlig, G.s); if (v) A(v[0]).classList.add("puls"); return; }
  const h = MOTOR.hjelp(G.v, G.b, G.prog); if (h.start) { $("k-start").classList.add("puls"); return bedt && siFra("Nå kan du trykke på start."); }
  if (h.bytt != null && h.bytt < G.prog.length) { G.feil = h.neste ? h.bytt : -1; if (h.neste) { tegnProgram(); if (bedt) siFra("Bytt pila som blinker."); } else { app.querySelector(`.kort[data-i="${h.bytt}"]`).classList.add("puls"); return bedt && siFra("Ta bort pila som blinker."); } }
  if (h.neste) { const mod = h.neste.slice(1), m = mod || (G.v.kort === "tall" ? "1" : ""); if (m !== G.mod) { const b = app.querySelector(`[data-mod="${m}"]`); if (b) b.classList.add("puls"); } A(h.neste).classList.add("puls"); }
}

// ---------- Trykk, dra og taster ----------
app.addEventListener("click", e => {
  if (!G) return; const p = e.target.closest("[data-pil]"), m = e.target.closest("[data-mod]");
  if (p && !p.disabled) leggTil(p.dataset.pil); if (m && !m.disabled) { LYD.trykk(); G.mod = m.dataset.mod; const puls = [...app.querySelectorAll(".kryss .puls")]; sluttPek(); puls.forEach(x => x.classList.add("puls")); modus(); }
  if (e.target.closest("#k-start")) kjor(); if (e.target.closest("#k-vekk")) taBort(G.prog.length - 1); if (e.target.closest("[data-hjelp]")) { LYD.boble(); pek(true); } if (e.target.closest("#k-igjen")) { LYD.vekk(); spill(G.b.id); }
});
let D = null; // kortet som dras
app.addEventListener("pointerdown", e => { const k = e.target.closest(".kort"); if (!k || !G || G.gaar) return; D = { i: +k.dataset.i, x: e.clientX, y: e.clientY, el: k, kopi: null, id: e.pointerId }; });
addEventListener("pointermove", e => {
  if (!D || e.pointerId !== D.id) return; if (!D.kopi) { if (Math.hypot(e.clientX - D.x, e.clientY - D.y) < 9) return; const r = D.el.getBoundingClientRect(); D.kopi = D.el.cloneNode(true); D.kopi.className += " drakopi"; D.kopi.style.cssText = `width:${r.width}px;height:${r.height}px;--k:${r.width}px`; document.body.append(D.kopi); D.b = r.width / 2; D.el.classList.add("dras"); sluttPek(); }
  D.kopi.style.left = e.clientX - D.b + "px"; D.kopi.style.top = e.clientY - D.b - 8 + "px";
});
const slipp = e => {
  if (!D || e.pointerId !== D.id) return; const d = D; D = null; if (!G || G.gaar) { d.kopi && d.kopi.remove(); return; } if (!d.kopi) { if (e.type === "pointerup") taBort(d.i); return; } d.kopi.remove(); if (e.type !== "pointerup") return tegnProgram();
  const P = $("program").getBoundingClientRect(), inne = e.clientX > P.left - 30 && e.clientX < P.right + 30 && e.clientY > P.top - 40 && e.clientY < P.bottom + 40; if (!inne) return taBort(d.i);
  const til = [...app.querySelectorAll(".kort")].map(k => { const r = k.getBoundingClientRect(); return Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); }), j = til.indexOf(Math.min(...til)), [k] = G.prog.splice(d.i, 1); G.prog.splice(j, 0, k); G.feil = -1; LYD.plopp(); tegnProgram();
};
addEventListener("pointerup", slipp); addEventListener("pointercancel", slipp);
addEventListener("keydown", e => { if (!G || document.querySelector(".sm-ferdig") || e.ctrlKey || e.metaKey || e.altKey) return; const sv = G.v.kort === "sving", k = { ArrowUp: sv ? "f" : "o", ArrowDown: sv ? "" : "n", ArrowLeft: sv ? "l" : "v", ArrowRight: sv ? "r" : "h" }[e.key]; if (k) { e.preventDefault(); if (!G.gaar || G.v.direkte) leggTil(k); } else if (e.key === "Backspace" && $("k-vekk")) { e.preventDefault(); taBort(G.prog.length - 1); } else if (e.key === "Enter" && e.target === document.body && $("k-start")) kjor(); else if (/^[123]$/.test(e.key) && G.v.kort === "tall") { G.mod = e.key; modus(); } });

function rute() { const id = location.hash.slice(1); if (bFor(id)) return spill(id); if (G) fraSpill = true; fjern(); oversikt(); }
addEventListener("hashchange", rute); window.SYNK_NYTT = () => { if (!G) oversikt(); }; rute();
