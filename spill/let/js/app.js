// Let i bildet: finn tingene, finn musene og finn fem feil i tegningene fra Puslespill. Hva som ligger hvor, står i bilder.js og feil.js.
// Adresser: # (velg bilde), #<bilde> (velg hva du vil gjøre) og #<bilde>/finn, /mus eller /feil. Lagring: localStorage «skuff-let-v1» = { s: { "<bilde>-<måte>": stjerner }, funnet, mynt }.
const L = SMAA.lager("skuff-let-v1"), app = $("app"), { LYD, si, IKON } = SMAA, B = 1200, H = 900, ANTALL = { finn: 6, mus: 5, feil: 5 };
const MAATER = { finn: ["Finn tingene", "Let etter tingene som er vist i de runde bildene."], mus: ["Finn musene", "Fem mus har gjemt seg i bildet. Finner du dem?"], feil: ["Finn fem feil", "De to bildene er nesten like. Finn fem ting som er ulike."] };
const stor = t => t[0].toUpperCase() + t.slice(1), fil = (id, x = "") => `/spill/puslespill/bilder/${id}${x}.webp`, TALL = ["null", "én", "to", "tre", "fire", "fem", "seks", "sju"];

// ---------- Musa ----------
const PYNT = {
  hatt: '<path d="M-13 -35Q0 -41 13 -35L11 -50Q0 -55 -11 -50Z" fill="#e5383b"/><path d="M-19 -33Q0 -43 19 -33" fill="none" stroke-width="5.500" stroke="#1d1a2f"/><path d="M-18 -33.500Q0 -42.500 18 -33.500" fill="none" stroke-width="2.500" stroke="#e5383b"/>',
  sloyfe: '<path d="M0 -37L-12 -45V-30ZM0 -37L12 -45V-30Z" fill="#ff7fb5"/><circle cx="0" cy="-37.500" r="3.600" fill="#ff4d94"/>',
  briller: '<circle cx="-7" cy="-21" r="6.500" fill="#dff4ff99"/><circle cx="7" cy="-21" r="6.500" fill="#dff4ff99"/><path d="M-1 -22H1" />',
  krone: '<path d="M-11 -35L-13 -49L-5.500 -42L0 -51L5.500 -42L13 -49L11 -35Z" fill="#ffd23f"/>',
  blomst: '<g transform="translate(11 -37)"><circle cy="-5" r="4" fill="#ff9f1c"/><circle cx="5" r="4" fill="#ff9f1c"/><circle cy="5" r="4" fill="#ff9f1c"/><circle cx="-5" r="4" fill="#ff9f1c"/><circle r="3.400" fill="#fff"/></g>'
}, MUS = Object.keys(PYNT);
// Hodet og labbene til musa, med kanten den titter over i y = 0. I vann sitter den i en boble.
function mus(pynt, vann) {
  const hode = `<g stroke="#1d1a2f" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"><circle cx="-14" cy="-33" r="9.500" fill="#b9aecb"/><circle cx="14" cy="-33" r="9.500" fill="#b9aecb"/><g stroke="none" fill="#ffb3c7"><circle cx="-14" cy="-33" r="5.300"/><circle cx="14" cy="-33" r="5.300"/></g><path d="M-17 ${vann ? 2 : 0}V-20A17 17 0 0 1 17 -20V${vann ? 2 : 0}Z" fill="#b9aecb"/><ellipse cx="0" cy="-11" rx="9" ry="6.500" fill="#efe9f7" stroke="none"/><g stroke-width="1.400"><path d="M-9 -12L-20 -14M-9 -9.500L-20 -8M9 -12L20 -14M9 -9.500L20 -8"/></g><g fill="#1d1a2f" stroke="none"><circle cx="-7" cy="-21" r="3.100"/><circle cx="7" cy="-21" r="3.100"/><g fill="#fff"><circle cx="-6" cy="-22.200" r="1.100"/><circle cx="8" cy="-22.200" r="1.100"/></g></g><ellipse cx="0" cy="-14.500" rx="3.400" ry="2.600" fill="#ff7f9e" stroke-width="1.600"/>${PYNT[pynt]}${vann ? "" : '<ellipse cx="-11" cy="-1" rx="5" ry="3.800" fill="#efe9f7"/><ellipse cx="11" cy="-1" rx="5" ry="3.800" fill="#efe9f7"/>'}</g>`;
  return vann ? `<g transform="translate(0 -8)"><g transform="translate(0 2) scale(.82)">${hode}</g><circle cy="-22" r="31" fill="#bff1ff" fill-opacity=".34" stroke="#fff" stroke-width="2.600"/><path d="M-20 -37Q-12 -48 0 -48" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="33" cy="-52" r="5" fill="#bff1ff66" stroke="#fff" stroke-width="1.800"/><circle cx="40" cy="-64" r="3" fill="#bff1ff66" stroke="#fff" stroke-width="1.600"/></g>` : hode;
}
const musIkon = (p, vann) => `<svg viewBox="-27 -56 54 60" aria-hidden="true">${mus(p, false)}</svg>`;

// ---------- Tegningene på knappene ----------
const MERKE = {
  finn: `<svg viewBox="0 0 100 100" aria-hidden="true" stroke="#1d1a2f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M64 64L90 90" stroke-width="17"/><path d="M66 66L88 88" stroke="#ff9f1c" stroke-width="8"/><circle cx="42" cy="42" r="32" fill="#dff4ff"/><path d="M28 54V36L24 22L36 29Q42 27 48 29L60 22L56 36V54Q42 64 28 54Z" fill="#ffb347" stroke-width="4"/><g fill="#1d1a2f" stroke="none"><circle cx="36" cy="40" r="3"/><circle cx="48" cy="40" r="3"/></g><path d="M38 48Q42 52 46 48" fill="none" stroke-width="3"/></svg>`,
  mus: `<svg viewBox="-32 -58 64 64" aria-hidden="true">${mus("hatt")}<path d="M-32 1H32V8H-32Z" fill="#5cc46b" stroke="#1d1a2f" stroke-width="2.600"/></svg>`,
  feil: `<svg viewBox="0 0 100 100" aria-hidden="true" stroke="#1d1a2f" stroke-width="5" stroke-linejoin="round"><rect x="4" y="22" width="43" height="56" rx="8" fill="#bfe6ff"/><rect x="53" y="22" width="43" height="56" rx="8" fill="#bfe6ff"/><g stroke-width="4"><path d="M10 74L25 56L41 74Z" fill="#5cc46b"/><path d="M59 74L74 56L90 74Z" fill="#5cc46b"/><circle cx="26" cy="40" r="9" fill="#ffd23f"/></g><circle cx="75" cy="40" r="14" fill="none" stroke="#ff5a7a" stroke-width="5" stroke-dasharray="7 7"/></svg>`
};

// ---------- Velge ----------
function velge() {
  slutt(); app.className = ""; const s = L.les().s || {};
  app.innerHTML = SMAA.topp({ midt: "Let i bildet", tekst: "Velg et bilde du vil lete i." }) + `<div class="velge">${BILDER.map(b => `<a class="bilde" href="#${b.id}" aria-label="${b.navn}"><img src="${fil(b.id, "-liten")}" alt="" loading="lazy" width="400" height="300"><span><b>${b.navn}</b><small class="stj-rad" aria-label="${Object.keys(MAATER).filter(m => s[b.id + "-" + m]).length} av 3 er klart">${Object.keys(MAATER).map(m => `<i class="${s[b.id + "-" + m] ? "" : "tom"}">${MERKE[m]}</i>`).join("")}</small></span></a>`).join("")}</div>`; SMAA.tema();
}
function velgMaate(b) {
  slutt(); app.className = ""; const s = L.les().s || {};
  app.innerHTML = SMAA.topp({ til: "#", navn: "bildene", midt: b.navn, tekst: `${b.navn}. Hva vil du gjøre? Finn tingene, finn musene, eller finn fem feil.` }) + `<div class="maater"><img src="${fil(b.id, "-liten")}" alt="" width="800" height="600"><nav>${Object.entries(MAATER).map(([m, [navn, om]]) => `<div><a href="#${b.id}/${m}" aria-label="${navn}. ${om}">${MERKE[m]}<b>${navn}</b><small class="stj-rad">${[1, 2, 3].map(n => SMAA.stjerne((s[b.id + "-" + m] || 0) >= n)).join("")}</small></a>${SMAA.knapp("les", "Hør om " + navn, "", `data-si="${navn}. ${om}"`)}</div>`).join("")}</nav></div>`; SMAA.tema();
}

// ---------- Bildet man kan flytte og forstørre ----------
// Alle rutene i samme spill deler utsnittet, så de to bildene i «finn fem feil» alltid viser det samme stedet.
const U = { k: 1, x: 0, y: 0, ruter: [] }; let P = new Map(), klyp = null, flytt = 0, startet = 0, flere = false;
const maal = () => { const r = U.ruter[0]; return { w: r.clientWidth, h: r.clientHeight }; };
const helt = () => { const { w, h } = maal(); return Math.min(w / B, h / H); }, fylt = () => { const { w, h } = maal(); return Math.max(w / B, h / H); }, storst = () => Math.max(2.2, helt() * 3.5);
function sett(k, x, y) {
  const { w, h } = maal(), a = U.k = Math.min(storst(), Math.max(helt(), k)), lim = (v, rom, str) => str <= rom ? (rom - str) / 2 : Math.min(0, Math.max(rom - str, v)); U.x = lim(x, w, B * a); U.y = lim(y, h, H * a);
  for (const r of U.ruter) { r.firstElementChild.style.transform = `translate(${U.x}px,${U.y}px) scale(${a})`; r.style.setProperty("--s", 1 / a); }
  const vis = (e, paa) => app.querySelectorAll(e).forEach(b => { b.hidden = !paa; }); vis(".pil.v", U.x < -12); vis(".pil.h", U.x + B * a > w + 12); vis(".pil.o", U.y < -12); vis(".pil.n", U.y + H * a > h + 12); const ut = app.querySelector("#z-ut"), inn = app.querySelector("#z-inn"); if (ut) { ut.disabled = a <= helt() * 1.01; inn.disabled = a >= storst() * .99; }
}
const zoom = (f, px, py) => { const { w, h } = maal(), x = px ?? w / 2, y = py ?? h / 2, k = Math.min(storst(), Math.max(helt(), U.k * f)), q = k / U.k; sett(k, x - (x - U.x) * q, y - (y - U.y) * q); };
function glid(k, x, y, ms = 420) { // rolig flytting til et nytt utsnitt
  const fra = { ...U }, t0 = performance.now(), nr = U.nr = (U.nr || 0) + 1; if (rolig()) return sett(k, x, y);
  const gaa = t => { if (U.nr !== nr || !U.ruter.length || !U.ruter[0].isConnected) return; const a = Math.min(1, Math.max(0, (t - t0) / ms)), e = a < .5 ? 2 * a * a : 1 - (2 - 2 * a) ** 2 / 2; sett(fra.k + (k - fra.k) * e, fra.x + (x - fra.x) * e, fra.y + (y - fra.y) * e); if (a < 1) requestAnimationFrame(gaa); }; requestAnimationFrame(gaa);
}
// Sørger for at et sted er godt synlig
function visSted(x, y, r = 60) { const { w, h } = maal(), k = U.k, X = U.x + x * k, Y = U.y + y * k, m = Math.min(r * k + 20, w / 2, h / 2); if (X > m && X < w - m && Y > m && Y < h - m) return; glid(k, w / 2 - x * k, h / 2 - y * k); }
function ruta(r) {
  const sted = e => { const q = r.getBoundingClientRect(); return [e.clientX - q.left, e.clientY - q.top]; };
  r.addEventListener("pointerdown", e => { if (e.button) return; try { r.setPointerCapture(e.pointerId); } catch (x) {} U.nr = (U.nr || 0) + 1; if (!P.size) { flytt = 0; flere = false; startet = performance.now(); } P.set(e.pointerId, sted(e)); if (P.size > 1) { flere = true; const [a, b] = [...P.values()]; klyp = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, k: U.k }; } });
  r.addEventListener("pointermove", e => { const f = P.get(e.pointerId); if (!f) return; const n = sted(e), dx = n[0] - f[0], dy = n[1] - f[1];
    if (P.size === 1) { flytt += Math.hypot(dx, dy); if (flytt > 10) sett(U.k, U.x + dx, U.y + dy); P.set(e.pointerId, n); }
    else { const [a0, b0] = [...P.values()], mx = (a0[0] + b0[0]) / 2, my = (a0[1] + b0[1]) / 2; P.set(e.pointerId, n); const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); sett(U.k, U.x + (a[0] + b[0]) / 2 - mx, U.y + (a[1] + b[1]) / 2 - my); zoom(klyp.k * d / klyp.d / U.k, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } });
  const opp = e => { const f = P.get(e.pointerId); if (!f) return; P.delete(e.pointerId); if (P.size === 1) klyp = null; if (e.type === "pointerup" && !P.size && !flere && flytt <= 10 && performance.now() - startet < 1200) trykket((f[0] - U.x) / U.k, (f[1] - U.y) / U.k, r); };
  r.addEventListener("pointerup", opp); r.addEventListener("pointercancel", opp); r.addEventListener("wheel", e => { e.preventDefault(); U.nr = (U.nr || 0) + 1; zoom(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0016)), ...sted(e)); }, { passive: false });
}
const rute = (b, inni = "") => `<div class="rute"><div class="ark"><img src="${fil(b.id)}" alt="" width="${B}" height="${H}" draggable="false">${inni}<svg class="over" viewBox="0 0 ${B} ${H}" aria-hidden="true"></svg></div></div>`;

// ---------- Spillet ----------
let G = null;
const slutt = () => { G = null; U.ruter = []; P.clear(); vaaken(false); SMAA.lukkFerdig(); SMAA.stille(); };
const areal = f => f[2] * f[3], inni = (x, y, f, m) => ((x - f[0]) / (f[2] + m)) ** 2 + ((y - f[1]) / (f[3] + m)) ** 2 <= 1;
function oppgaver(b, maate) { // lager mål: { navn, flere, felt: [{ f: [x, y, rx, ry], funnet }], … }
  if (maate === "finn") { const alle = bland(b.ting.filter(t => t[1].length > 1 && !t[2])).slice(0, 2), en = bland(b.ting.filter(t => t[1].length === 1 || t[2])).slice(0, ANTALL.finn - alle.length); return [...en.slice(0, 2), ...bland([...en.slice(2), ...alle])].map(([navn, felt, slag]) => ({ navn, flere: felt.length > 1 && !slag, felt: felt.map(f => ({ f })) })); }
  if (maate === "mus") { const ut = []; for (const m of bland(b.mus)) if (ut.length < 5 && ut.every(u => Math.hypot(u[0] - m[0], u[1] - m[1]) > 105)) ut.push(m); const p = bland(MUS); return ut.map(([x, y], i) => ({ navn: "musa", x, y, pynt: p[i], felt: [{ f: [x, y - (b.vann ? 30 : 24), b.vann ? 31 : 24, b.vann ? 31 : 27] }] })); }
  const ut = []; for (const i of bland(FEIL[b.id].map((_, i) => i))) { const [x, y, w, h] = FEIL[b.id][i]; if (ut.length < 5 && ut.every(u => { const [a, c, d, e] = FEIL[b.id][u.i]; return x > a + d || a > x + w || y > c + e || c > y + h; })) ut.push({ i, side: ut.length % 2, felt: [{ f: [x + w / 2, y + h / 2, w / 2, h / 2] }] }); } return ut;
}
function spill(b, maate) {
  slutt(); const maal = oppgaver(b, maate); G = { b, maate, maal, na: 0, hint: 0, t: 0, brukt: 0 }; vaaken(true); app.className = "spiller"; const m = MAATER[maate];
  const lapp = side => maal.filter(o => o.side === side).map(o => { const [x, y, w, h] = FEIL[b.id][o.i]; return `<img class="lapp" src="feil/${b.id}-${o.i}.webp" alt="" draggable="false" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">`; }).join("");
  const musene = maate === "mus" ? `<svg class="over" viewBox="0 0 ${B} ${H}" aria-hidden="true">${maal.map((o, i) => `<g class="mus" id="mus${i}" transform="translate(${o.x} ${o.y})">${mus(o.pynt, b.vann)}</g>`).join("")}</svg>` : "";
  app.innerHTML = SMAA.topp({ til: "#" + b.id, navn: "valgene", spill: true, midt: `<div id="midt"></div>`, tekst: () => !G ? "" : maate === "finn" && G.maal[G.na] ? finnTekst(G.maal[G.na]) + "!" : m[0] + ". " + m[1], ekstra: SMAA.knapp("pluss", "Større", "zoom", 'id="z-inn"') + SMAA.knapp("pluss", "Mindre", "zoom minus", 'id="z-ut"') + SMAA.knapp("hjelp", "Hjelp meg", "", 'id="k-hjelp"') })
    + `<div class="lete ${maate}"><div class="ruter">${maate === "feil" ? rute(b, lapp(0)) + rute(b, lapp(1)) : rute(b, musene)}<button type="button" class="pil v" aria-label="Mot venstre" data-flytt="1,0" hidden>${IKON.tilbake}</button><button type="button" class="pil h" aria-label="Mot høyre" data-flytt="-1,0" hidden>${IKON.fram}</button><button type="button" class="pil o" aria-label="Opp" data-flytt="0,1" hidden>${IKON.tilbake}</button><button type="button" class="pil n" aria-label="Ned" data-flytt="0,-1" hidden>${IKON.fram}</button></div>${maate === "finn" ? `<div class="liste">${maal.map((o, i) => `<button type="button" class="ting" data-nr="${i}" aria-label="${stor(o.navn)}"><i style="${utsnitt(b, o)}"></i><span></span></button>`).join("")}</div>` : ""}</div>`;
  U.ruter = [...app.querySelectorAll(".rute")]; U.ruter.forEach(ruta); start(); merk(); si(maate === "finn" ? finnTekst(maal[0]) + "!" : m[0] + "! " + m[1]);
}
// Hele bildet vises først. På en liten skjerm glir det så nærmere, så tingene blir store nok til å se.
function start() { sett(helt(), 0, 0); const k = Math.min(fylt(), helt() * 2.4); if (k * .999 > helt() && helt() < .5 && G.maate !== "feil") { const g = G, { w, h } = maal(); setTimeout(() => { if (G === g && !P.size && U.k <= helt() * 1.01) glid(k, (w - B * k) / 2, (h - H * k) / 2, 900); }, rolig() ? 0 : 900); } }
const utsnitt = (b, o) => { const f = o.flere ? o.felt.map(q => q.f).sort((a, c) => areal(c) - areal(a))[0] : o.felt.length > 1 ? (() => { const q = o.felt.map(z => z.f), x0 = Math.min(...q.map(z => z[0] - z[2])), x1 = Math.max(...q.map(z => z[0] + z[2])), y0 = Math.min(...q.map(z => z[1] - z[3])), y1 = Math.max(...q.map(z => z[1] + z[3])); return [(x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2]; })() : o.felt[0].f, s = Math.min(H, Math.max(44, Math.max(f[2], f[3]) * 2.12)), x = Math.min(B - s, Math.max(0, f[0] - s / 2)), y = Math.min(H - s, Math.max(0, f[1] - s / 2)); return `background-image:url(${fil(b.id)});background-size:${B / s * 100}% ${H / s * 100}%;background-position:${x / (B - s) * 100}% ${s === H ? 0 : y / (H - s) * 100}%`; };
const finnTekst = o => o.flere ? `Finn alle ${o.navn.startsWith("de ") ? o.navn.slice(3) : o.navn}` : `Finn ${o.navn}`, ferdigMed = o => o.felt.every(q => q.funnet), igjen = () => G.maal.filter(o => !ferdigMed(o));
function merk() {
  const g = G, M = $("midt"); if (g.maate === "finn") {
    const o = g.maal[g.na], n = o && o.flere ? `<small>${o.felt.filter(q => q.funnet).length} av ${o.felt.length}</small>` : ""; M.className = "ord"; M.innerHTML = o ? `<span>${finnTekst(o)}</span>${n}` : "";
    app.querySelectorAll(".ting").forEach((k, i) => { const q = g.maal[i], f = ferdigMed(q); k.classList.toggle("na", i === g.na && !f); k.classList.toggle("funnet", f); k.lastElementChild.innerHTML = f ? SMAA.stjerne() : q.flere ? `${q.felt.filter(z => z.funnet).length}/${q.felt.length}` : ""; k.lastElementChild.hidden = !f && !q.flere; k.setAttribute("aria-label", `${stor(q.navn)}${f ? ", funnet" : ""}`); });
  } else { M.className = "rad"; M.innerHTML = g.maal.map(o => `<span class="${ferdigMed(o) ? "funnet" : ""}">${g.maate === "mus" ? musIkon(o.pynt) : SMAA.stjerne(ferdigMed(o))}</span>`).join(""); M.setAttribute("aria-label", `${5 - igjen().length} av 5`); }
}
const over = () => U.ruter.map(r => r.querySelector(".ark>svg:last-child"));
function ring(f, kl, ms) { over().forEach(s => { const e = document.createElementNS("http://www.w3.org/2000/svg", "g"); e.setAttribute("class", kl); const rx = Math.max(f[2] + 6, 20), ry = Math.max(f[3] + 6, 20); e.innerHTML = `<ellipse cx="${f[0]}" cy="${f[1]}" rx="${rx}" ry="${ry}"/>` + (kl === "fant" ? `<ellipse class="i" cx="${f[0]}" cy="${f[1]}" rx="${rx}" ry="${ry}"/>` : ""); s.append(e); if (ms) setTimeout(() => e.remove(), ms); }); }
const vekkHint = () => app.querySelectorAll(".hint").forEach(e => e.remove());
function trykket(x, y) {
  const g = G; if (!g || g.ferdig || x < 0 || y < 0 || x > B || y > H) return; const m = Math.min(40, 20 / U.k); let best = null; // det man leter etter nå, går foran (apen holder bananen), så det minste
  for (const o of g.maal) for (const q of o.felt) if (!q.funnet && !(o.felt.length > 1 && !o.flere && ferdigMed(o))) for (const mm of [0, m]) if (inni(x, y, q.f, mm)) { const p = (mm ? 1e7 : 0) + areal(q.f) - (o === g.maal[g.na] ? 1e6 : 0); if (!best || p < best.p) best = { o, q, p }; break; }
  // Et sted som alt er funnet, er ikke feil
  if (!best) { if (g.maal.some(o => o.felt.some(q => q.funnet && inni(x, y, q.f, m)))) return; LYD.boble(); return ring([x, y, 8, 8], "bom", 600); }
  fant(best.o, best.q);
}
function fant(o, q) {
  const g = G; g.hint = 0; vekkHint(); if (o.flere) q.funnet = true; else o.felt.forEach(z => { z.funnet = true; }); ring(q.f, "fant"); gnister(q.f); const helt = ferdigMed(o), nr = g.maal.indexOf(o); L.endre(s => { s.funnet = (s.funnet || 0) + 1; });
  if (g.maate === "mus") { const e = $("mus" + nr); e.classList.add("funnet"); } helt ? LYD.riktig() : LYD.baer();
  const rest = igjen(); if (helt && rest.length && (nr === g.na || ferdigMed(g.maal[g.na]))) g.na = g.maal.findIndex((z, i) => i > g.na && !ferdigMed(z)); if (g.na < 0) g.na = g.maal.findIndex(z => !ferdigMed(z)); if (!helt) g.na = nr; merk();
  if (!rest.length) { g.ferdig = true; setTimeout(() => G === g && vunnet(), rolig() ? 200 : 1100); return; }
  if (g.maate === "finn") { if (helt) si(`Der ${o.flere ? "er alle" : "er"} ${o.flere && o.navn.startsWith("de ") ? o.navn.slice(3) : o.navn}! ${finnTekst(g.maal[g.na])}.`); else { const n = o.felt.filter(z => z.funnet).length; si(stor(TALL[n])); } } else si(`${stor(TALL[5 - rest.length])}!`);
}
function gnister(f) { if (rolig()) return; over().forEach(s => { const e = document.createElementNS("http://www.w3.org/2000/svg", "g"); e.setAttribute("class", "gnist"); e.setAttribute("transform", `translate(${f[0]} ${f[1]})`); const r = Math.max(f[2], f[3]) + 14; e.innerHTML = [...Array(8)].map((_, i) => { const a = i * 45; return `<path transform="rotate(${a}) translate(0 ${-r})" d="M0 -9L2.600 -2.600L9 0L2.600 2.600L0 9L-2.600 2.600L-9 0L-2.600 -2.600Z"/>`; }).join(""); s.append(e); setTimeout(() => e.remove(), 900); }); }
// Lyspæra: først et stort felt tingen er i, så akkurat stedet
function hjelp() {
  const g = G; if (!g || g.ferdig) return; const o = g.maate === "finn" ? g.maal[g.na] : igjen()[0], q = o.felt.find(z => !z.funnet).f; LYD.boble(); vekkHint(); if (!g.hint) g.brukt++; g.hint++;
  if (g.hint === 1) { const R = Math.max(150, Math.max(q[2], q[3]) * 1.5), a = Math.random() * 7, d = R * .45, x = Math.min(B - R * .6, Math.max(R * .6, q[0] + Math.cos(a) * d)), y = Math.min(H - R * .6, Math.max(R * .6, q[1] + Math.sin(a) * d)); ring([x, y, R, R], "hint stor"); visSted(x, y, R); si(g.maate === "finn" ? "Let inne i ringen." : g.maate === "mus" ? "Det er ei mus inne i ringen." : "Det er en feil inne i ringen."); }
  else { ring(q, "hint"); visSted(q[0], q[1]); si("Der! Trykk på den."); }
}
function vunnet() {
  const { b, maate, brukt } = G, n = brukt === 0 ? 3 : brukt <= 2 ? 2 : 1, id = b.id + "-" + maate; L.endre(s => { s.s = s.s || {}; s.s[id] = Math.max(s.s[id] || 0, n); }); const fikk = SMAA.mynt(2, "let", id, L) + (n === 3 ? SMAA.mynt(1, "let", id + "-3", L) : 0);
  LYD.hurra(); if (!rolig()) konfetti(); const neste = BILDER[(BILDER.indexOf(b) + 1) % BILDER.length];
  SMAA.ferdig({ tittel: maate === "mus" ? "Du fant alle musene!" : maate === "feil" ? "Du fant alle fem!" : "Du fant alt!", merker: [1, 2, 3].map(i => SMAA.stjerne(i <= n)).join(""), mynter: fikk, bilde: maate === "mus" ? `<div class="musene">${G.maal.map(o => musIkon(o.pynt)).join("")}</div>` : SMAA.figur("hurra", 150), knapper: [{ id: "hjem", ikon: "hjem", navn: "Velg et annet bilde", gjor: () => { location.hash = ""; } }, { id: "igjen", ikon: "igjen", navn: "En gang til", gjor: () => spill(b, maate) }, { id: "neste", ikon: "fram", navn: "Neste", stor: true, gjor: () => { location.hash = neste.id + "/" + maate; } }] });
}
app.addEventListener("click", e => {
  if (!G) return; const q = s => e.target.closest(s), t = q("[data-nr]"), f = q("[data-flytt]");
  if (t) { const o = G.maal[+t.dataset.nr]; LYD.trykk(); if (ferdigMed(o)) return si(stor(o.navn) + ".", true); if (G.na !== +t.dataset.nr) { G.na = +t.dataset.nr; G.hint = 0; vekkHint(); } merk(); return si(finnTekst(o) + "!", true); }
  if (f) { const [dx, dy] = f.dataset.flytt.split(",").map(Number), { w, h } = maal(); LYD.trykk(); return glid(U.k, U.x + dx * w * .7, U.y + dy * h * .7, 350); }
  if (q("#z-inn")) { const k = U.k * 1.5, { w, h } = maal(); return glid(k, w / 2 - (w / 2 - U.x) * 1.5, h / 2 - (h / 2 - U.y) * 1.5, 250); } if (q("#z-ut")) { const k = Math.max(helt(), U.k / 1.5), r = k / U.k, { w, h } = maal(); return glid(k, w / 2 - (w / 2 - U.x) * r, h / 2 - (h / 2 - U.y) * r, 250); } if (q("#k-hjelp")) hjelp();
});
addEventListener("resize", () => { if (!G || !U.ruter.length) return; const { w, h } = maal(), mx = (U.bw / 2 - U.x) / U.k, my = (U.bh / 2 - U.y) / U.k; if (!w || !h) return; if (Number.isFinite(mx)) sett(U.k, w / 2 - mx * U.k, h / 2 - my * U.k); else sett(U.k, U.x, U.y); U.bw = w; U.bh = h; });

// ---------- Adressene ----------
function ruteTil() { const [id, maate] = location.hash.slice(1).split("/"), b = BILDER.find(x => x.id === id); if (!b) velge(); else if (!MAATER[maate]) velgMaate(b); else { spill(b, maate); const m = maal(); U.bw = m.w; U.bh = m.h; } scrollTo(0, 0); }
addEventListener("hashchange", ruteTil); new MutationObserver(SMAA.tema).observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] }); ruteTil();
