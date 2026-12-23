/* ============================================================
   Stjernereisen: modeller man kan stille på (simuleringer)

   sim(id, {...}) registrerer en modell (i tegn/*.js). F.sim(id, start) gir modellen til en forklaring, og oppgavetypen «sim» lar eleven
   stille på den til den passer med spørsmålet.

   sim("kast", {
     navn: "Skrått kast", b: 380, h: 250, bunn: "himmel",       som i bilde()
     styr: { v: ["Startfart", 5, 30, 1, "m/s"],                 glider: [navn, minst, størst, steg, enhet]
             stoff: ["Stoff", { vann: "Vann", olje: "Olje" }] },    eller et valg mellom noen få: [navn, { nøkkel: navn }]
     start: { v: 15, a: 45 },                                   verdiene når modellen åpnes
     tid: o => 3.2,                                             hvor mange sekunder den kan spilles av (utelates når ingenting beveger seg), Infinity = går rundt
     tegn: (h, o, t) => "<svg-innhold>",                        h er hjelperen fra bilde.js. t er sekunder fra start. Skal være rask: tegnes for hvert bilde
     les: (o, t) => [["Rekkevidde", "40,8 m"], …],              det som kan leses av under tegningen
     verdi: o => ({ rekkevidde: 40.8 }),                        tallene oppgavetypen kan spørre om
     dra: (o, dx, dy) => ({ ...o, vri: o.vri + dx })            valgfritt: hva som skjer når man drar i tegningen
   });
   ============================================================ */
const SIM = {};
const sim = (id, s) => { if (SIM[id]) throw new Error("Modellen finnes fra før: " + id); SIM[id] = Object.assign({ bunn: "", styr: {}, start: {}, les: () => [], verdi: () => ({}) }, s, { id }); };
// Til og med 10. trinn står fart i «km/t», og på videregående i «km/h», slik som i tekstene. SIMTRINN settes der oppgaver og bøker lages
globalThis.SIMTRINN = 13; const simEnhet = s => SIMTRINN <= 10 ? s.replace(/km\/h/g, "km/t") : s;
const simVerdi = (st, v) => simEnhet(typeof st[1] === "object" ? st[1][v] : `${tall(v)}${st[4] ? (/^[°%]/.test(st[4]) && st[4] !== "%" ? "" : " ") + st[4] : ""}`);
function simTegn(id, o, t = 0) {
  const S = SIM[id], h = bildeHjelp(11); h.anim = false; let s = S.tegn(h, o, t); if (S.bunn) s = `<rect width="${S.b}" height="${S.h}" fill="${h.lin(BUNN[S.bunn])}"/>` + s;
  return `<svg viewBox="0 0 ${S.b} ${S.h}" class="fig fbilde${S.bunn ? " flate" : ""}" style="max-width:${S.maks || Math.round(S.b * 1.35)}px" role="img" aria-label="${escT(S.navn)}"><defs>${h.defs.join("")}</defs>${s}</svg>`;
}
const simLes = (id, o, t = 0) => SIM[id].les(o, t).map(([n, v]) => `<span><small>${escT(n)}</small><b>${T(simEnhet(String(v)))}</b></span>`).join("");
// valg: vis: ["v"] er gliderne som skal vises (alle ellers), avlesning: false skjuler tallene, bare: { ting: ["stein", "kork"] } tar med bare noen av knappene i et valg
F.sim = (id, start = {}, valg = {}) => { const S = SIM[id]; if (!S) throw new Error("Ukjent modell: " + id); for (const [k, l] of Object.entries(valg.bare || {})) if (!S.styr[k] || typeof S.styr[k][1] !== "object" || l.some(x => !S.styr[k][1][x]) || !l.includes({ ...S.start, ...start }[k])) throw new Error(`Modellen ${id}: bare ${k} passer ikke (startverdien må også være med)`); const o = { ...S.start, ...start }; return `<div class="simb" data-sim="${id}" data-o="${escT(JSON.stringify([start, valg]))}"><div class="sim-t">${simTegn(id, o)}</div>${valg.avlesning === false ? "" : `<div class="sim-l">${simLes(id, o)}</div>`}</div>`; };
// Gjør modellen levende. Gir { o, sett(verdier), laas() }
function simKoble(el, id, start, valg = {}, endret = () => {}) {
  const S = SIM[id], o = { ...S.start, ...start }; el.innerHTML = `<div class="sim-t"></div><div class="sim-l" aria-live="off"></div><div class="sim-s"></div>`; el.dataset.klar = 1; const te = el.querySelector(".sim-t"), le = el.querySelector(".sim-l"), se = el.querySelector(".sim-s"); let t = 0, gaar = 0, sist = 0, laast = false; le.hidden = valg.avlesning === false;
  const slutt = () => S.tid ? S.tid(o) : 0, tegn = () => { te.innerHTML = simTegn(id, o, t); if (!le.hidden) le.innerHTML = simLes(id, o, t); }, stopp = () => { cancelAnimationFrame(gaar); gaar = 0; if (sp) sp.textContent = "▶ Spill av"; };
  const steg = n => { if (!el.isConnected) return stopp(); t += Math.min(.05, (n - sist) / 1000) * (S.fart || 1); sist = n; const e = slutt(); if (t >= e) { t = e; tegn(); return stopp(); } tegn(); gaar = requestAnimationFrame(steg); };
  for (const [k, st] of Object.entries(S.styr)) { if (valg.vis && !valg.vis.includes(k)) continue; const r = document.createElement("div"); r.className = "sim-r";
    if (typeof st[1] === "object") { r.innerHTML = `<span>${escT(st[0])}</span><div class="sim-v" role="group" aria-label="${escT(st[0])}">${Object.entries(st[1]).filter(([v]) => !(valg.bare || {})[k] || valg.bare[k].includes(v)).map(([v, n]) => `<button type="button" class="brikke liten" data-v="${v}" aria-pressed="${String(o[k]) === v}">${escT(n)}</button>`).join("")}</div>`; r.addEventListener("click", e => { const b = e.target.closest("[data-v]"); if (!b || laast) return; o[k] = b.dataset.v; r.querySelectorAll("[data-v]").forEach(x => x.setAttribute("aria-pressed", x === b)); t = 0; tegn(); endret(); }); }
    else { r.innerHTML = `<label><span>${escT(st[0])}</span><output></output><input type="range" min="${st[1]}" max="${st[2]}" step="${st[3]}" value="${o[k]}"></label>`; const i = r.querySelector("input"), u = r.querySelector("output"), vis = () => { u.textContent = simVerdi(st, o[k]); i.setAttribute("aria-valuetext", u.textContent); }; vis(); i.addEventListener("input", () => { if (laast) return; o[k] = +i.value; vis(); if (S.tid && isFinite(slutt())) { stopp(); t = 0; } tegn(); endret(); }); r.sett = () => { i.value = o[k]; vis(); }; }
    se.append(r); }
  let sp = null; if (S.tid) { sp = document.createElement("button"); sp.type = "button"; sp.className = "brikke liten sim-p"; sp.textContent = "▶ Spill av"; sp.onclick = () => { if (gaar) return stopp(); if (t >= slutt()) t = 0; sist = performance.now(); sp.textContent = "⏸ Stopp"; gaar = requestAnimationFrame(steg); }; se.append(sp); }
  if (S.dra) { let p = null; te.style.touchAction = "pan-y"; te.style.cursor = "grab"; te.addEventListener("pointerdown", e => { p = [e.clientX, e.clientY]; try { te.setPointerCapture(e.pointerId); } catch (x) {} }); te.addEventListener("pointermove", e => { if (!p) return; Object.assign(o, S.dra(o, e.clientX - p[0], e.clientY - p[1])); p = [e.clientX, e.clientY]; tegn(); }); for (const n of ["pointerup", "pointercancel"]) te.addEventListener(n, () => { p = null; }); }
  tegn(); if (S.tid && valg.start !== false && !matchMedia("(prefers-reduced-motion:reduce)").matches && !valg.stille) setTimeout(() => { if (!gaar && el.isConnected && t === 0) sp.click(); }, 350);
  return { o, sett(v) { Object.assign(o, v); t = 0; se.querySelectorAll(".sim-r").forEach(r => r.sett && r.sett()); se.querySelectorAll("[data-v]").forEach(b => { const k = Object.keys(S.styr).find(k => typeof S.styr[k][1] === "object" && b.dataset.v in S.styr[k][1]); if (k) b.setAttribute("aria-pressed", String(o[k]) === b.dataset.v); }); tegn(); }, laas() { laast = true; se.querySelectorAll("input").forEach(i => { i.disabled = true; }); } };
}
if (typeof MutationObserver === "function" && typeof document !== "undefined") { const koble = () => document.querySelectorAll(".simb[data-sim]:not([data-klar])").forEach(e => { if (!SIM[e.dataset.sim]) return; const [s, v] = JSON.parse(e.dataset.o); simKoble(e, e.dataset.sim, s, v); }); const start = () => { new MutationObserver(koble).observe(document.body, { childList: true, subtree: true }); koble(); }; document.body ? start() : document.addEventListener("DOMContentLoaded", start); }
function sjekkSim(id) {
  const S = SIM[id], f = [], proev = (o, t) => { const s = simTegn(id, o, t) + simLes(id, o, t); if (/undefined|NaN|\[object|Infinity/.test(s)) f.push("«undefined», «NaN» eller lignende med " + JSON.stringify(o) + " t=" + t); if (/[$\\]/.test(simLes(id, o, t).replace(/<[^>]*>/g, ""))) f.push("avlesningen viser $ eller \\: formelen er pakket inn to ganger"); return s.length; };
  const o = { ...S.start }, ende = v => typeof v[1] === "object" ? Object.keys(v[1]) : [v[1], v[2]]; for (const k of Object.keys(S.styr)) if (o[k] === undefined) f.push("start mangler " + k); let kom = [o]; for (const [k, v] of Object.entries(S.styr)) kom = kom.flatMap(x => [x, ...ende(v).map(y => ({ ...x, [k]: y }))]).slice(0, 200);
  let storst = 0; for (const x of kom) { const e = S.tid ? S.tid(x) : 0; if (S.tid && !(e > 0)) f.push("tid er ikke over 0 med " + JSON.stringify(x)); for (const t of S.tid ? [0, isFinite(e) ? e / 2 : 1.7, isFinite(e) ? e : 9.3] : [0]) storst = Math.max(storst, proev(x, t)); if (f.length > 5) break; } if (storst > 60000) f.push(`tegningen er for tung å spille av (${storst} tegn)`); return [...new Set(f)];
}
if (typeof window === "undefined") Object.assign(globalThis, { SIM, sim, simTegn, simLes, simVerdi, sjekkSim });
