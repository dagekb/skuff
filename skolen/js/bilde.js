/* ============================================================
   Stjernereisen: illustrasjoner med deler

   bilde(id, {...}) registrerer en tegning (i tegn/*.js), og F.bilde(id, valg) gir den ferdig tegnet.
   Hver del av tegningen har en nøkkel. Da kan den samme tegningen vise navn, spørre om en del, fremheve noe,
   la eleven trykke på delene for å lære om dem (utforsk), og brukes i oppgavetypen «trykk».

   bilde("oye", {
     navn: "Øyet", b: 380, h: 280,             størrelsen tegningen er laget i (bredden bør være 340–400, så navnene kan leses på mobil)
     bunn: "himmel",                           bakgrunnen: "" (ingen), "himmel", "gress", "hav", "natt", "varm", "kropp", "lab"
     deler: { linse: ["linsen", [142, 140], [96, 40], "Bøyer lyset så bildet blir skarpt."] },
                                               nøkkel: [navn, punktet på delen, der navnet skal stå (tredje tall: "start", "end" eller "middle"), forklaring, der tallmerket skal stå (bare når det dekker noe på punktet)]
     tegn: (h, o) => h.d("linse", `<ellipse …>`)   hele tegningen som SVG. Alt som hører til en del, ligger i h.d(nøkkel, …)
   });
   h (hjelperen) har fargeoverganger med egne id-er, så samme bilde kan stå flere ganger på siden:
     h.lin([farge, farge, …], vinkel)          loddrett (90) er standard. En farge kan være ["#fff", 0.3] (sted fra 0 til 1) eller ["#fff", 0.3, 0.5] (gjennomsiktig)
     h.rad([…], { x: .35, y: .3, r: .8 })      lys øverst til venstre
     h.klipp(svg, innhold)                     viser innholdet bare inne i figuren
     h.pynt(svg)                               alt som ikke hører til en del, så det dempes når en del fremheves
     h.d(nøkkel, svg), h.mork(farge, .2), h.lys(farge, .2), h.r (tilfeldighet med fast frø, for strå, prikker og blader), h.anim (sant når noe skal bevege seg)
   ============================================================ */
const BILDER = {}; let bildeNr = 0;
const bilde = (id, b) => { if (BILDER[id]) throw new Error("Bildet finnes fra før: " + id); BILDER[id] = Object.assign({ bunn: "", deler: {}, fil: bilde.fil || "" }, b, { id }); };
const hexTall = f => { const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(f); if (!m) throw new Error("Ikke en farge: " + f); const s = m[1].length === 3 ? [...m[1]].map(c => c + c).join("") : m[1]; return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16)); };
const bland2 = (a, b, k) => { const x = hexTall(a), y = hexTall(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, "0")).join(""); };
const mork = (f, k = .25) => bland2(f, "#1a1030", k), lysere = (f, k = .25) => bland2(f, "#ffffff", k);
function bildeHjelp(fro) {
  const p = "b" + (++bildeNr).toString(36) + "-"; let n = 0; const defs = [], stopp = l => l.map((f, i) => { const [c, s, a] = Array.isArray(f) ? f : [f]; return `<stop offset="${rd(s === undefined ? i / Math.max(1, l.length - 1) : s)}" stop-color="${c}"${a === undefined ? "" : ` stop-opacity="${a}"`}/>`; }).join("");
  const h = {
    defs, mork, lys: lysere, bland: bland2, r: tilfeldig(fro), anim: true,
    id: () => p + n++,
    lin(l, v = 90) { const id = h.id(), a = v * Math.PI / 180, x = Math.cos(a) / 2, y = Math.sin(a) / 2; defs.push(`<linearGradient id="${id}" x1="${rd(.5 - x)}" y1="${rd(.5 - y)}" x2="${rd(.5 + x)}" y2="${rd(.5 + y)}">${stopp(l)}</linearGradient>`); return `url(#${id})`; },
    rad(l, { x = .35, y = .3, r = .8 } = {}) { const id = h.id(); defs.push(`<radialGradient id="${id}" cx="${x}" cy="${y}" r="${r}">${stopp(l)}</radialGradient>`); return `url(#${id})`; },
    klipp(form, inni) { const id = h.id(); defs.push(`<clipPath id="${id}">${form}</clipPath>`); return `<g clip-path="url(#${id})">${inni}</g>`; },
    // Mønster som gjentas (mur, blader, celler): h.monster(bredde, høyde, svg)
    monster(b, hh, s, v = 0) { const id = h.id(); defs.push(`<pattern id="${id}" width="${b}" height="${hh}" patternUnits="userSpaceOnUse"${v ? ` patternTransform="rotate(${v})"` : ""}>${s}</pattern>`); return `url(#${id})`; },
    // En bane noe kan følge: h.folg("M…", svg tegnet rundt 0 0, { v: sekunder, d: start, snu: true }). Uten bevegelse står den i starten av banen.
    folg(bane, s, { v = 4, d = 0, snu = false } = {}) { return h.anim ? `<g>${s}<animateMotion dur="${v}s" begin="${-d}s" repeatCount="indefinite" path="${bane}"${snu ? ` rotate="auto"` : ""}/></g>` : (() => { const m = /M\s*([-\d.]+)[ ,]+([-\d.]+)/.exec(bane); return `<g transform="translate(${m[1]} ${m[2]})">${s}</g>`; })(); },
    // Bølger fram og tilbake mellom to verdier: h.vugg("transform:rotate", …) er for tungt; bruk klassene b-puls, b-vugg, b-flyt og b-blink (stil.css) med --v (sekunder), --a (utslag) og transform-origin
    d: (k, s) => `<g data-d="${k}">${s}</g>`,
    // Alt som ikke er en del (skygge, bakgrunn, pynt). Dempes sammen med resten når én del er fremhevet
    pynt: s => `<g class="b-pynt">${s}</g>`
  };
  return h;
}
const BUNN = { himmel: ["#dff1ff", "#f7fcff"], gress: ["#e6f6d8", "#fbfef4"], hav: ["#c9ecf7", "#eefafd"], natt: ["#161a3e", "#2b2560"], varm: ["#ffe9cc", "#fffaf1"], kropp: ["#ffe6df", "#fff8f5"], lab: ["#e8ecf7", "#fafbff"] };
const navnBredde = (t, s = 14) => [...t].reduce((n, c) => n + (/[ijlt.,!'|]/i.test(c) ? .32 : /[mwæ]/i.test(c) ? .9 : c === " " ? .28 : /[A-ZÆØÅ]/.test(c) ? .7 : .57), 0) * s;
// Der navnet står: [x, y, anker], med plass til hver linje. Navnet kan ha flere linjer (\n)
function navneplass(B, k) { const [navn, , m] = B.deler[k]; const l = navn.split("\n"), b = Math.max(...l.map(x => navnBredde(x))), a = m[2] || "middle", x0 = a === "start" ? m[0] : a === "end" ? m[0] - b : m[0] - b / 2; return { l, a, x: m[0], y: m[1], x0, x1: x0 + b, y0: m[1] - 12, y1: m[1] + (l.length - 1) * 16 + 5 }; }
/* valg:
     navn: true eller ["linse", …]     skriver navnene med strek til delen
     tall: ["linse", …]                runde merker 1, 2, 3 … på delene (rekkefølgen er tallene)
     spor: "linse"                     et spørsmålstegn på delen
     lys: ["linse", …]                 fremhever delene og demper resten
     utforsk: true                     eleven kan trykke på delene og lese hva de er
     utforsk: { linse: "kort tekst", iris: ["navn", "kort tekst"] }   bare disse delene, med egne tekster (når de vanlige er for vanskelige for trinnet)
     anim: false                       ingen bevegelse      utsnitt: [x, y, b, h]      maks: bredde i piksler      alt: tekst for skjermlesere
     Alt annet sendes videre til tegningen (o). */
F.bilde = (id, o = {}) => {
  const B = BILDER[id]; if (!B) throw new Error("Ukjent bilde: " + id); const alle = Object.keys(B.deler), ukjent = [].concat(o.navn === true ? [] : o.navn || [], o.tall || [], o.spor || [], o.lys || [], o.utforsk && o.utforsk !== true ? Object.keys(o.utforsk) : []).filter(k => !B.deler[k]); if (ukjent.length) throw new Error(`Bildet ${id} har ikke delen ${ukjent}`);
  o = { ...(o.tall ? { nr: false } : {}), ...o }; for (const k of ["navn", "tall", "lys"]) if (typeof o[k] === "string") o[k] = [o[k]];
  const h = bildeHjelp(id.length * 7 + id.charCodeAt(0)); h.anim = o.anim !== false && !(typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion:reduce)").matches);
  let s = B.tegn(h, o); const [vx, vy, vb, vh] = o.utsnitt || [0, 0, B.b, B.h], natt = B.bunn === "natt", f = natt ? "#fff" : "#1d1a2f", halo = natt ? "#1b1c48" : "#ffffff";
  const nu = typeof NAVNUTE === "undefined" ? 0 : NAVNUTE[id], fri = k => nu && (nu === 1 || nu.split(" ").includes(k)); // navn rett på siden følger temaet (js/navnute.js)
  if (B.bunn) s = `<rect width="${B.b}" height="${B.h}" fill="${h.lin(BUNN[B.bunn])}"/>` + s;
  const lys = o.lys || (o.spor && o.demp ? [o.spor] : null); if (lys) s = s.replace(/<g data-d="([^"]+)">/g, (t, k) => lys.includes(k) || lys.some(l => (B.deler[l][4] || []).includes(k)) ? `<g data-d="${k}" class="pa">` : t);
  const strek = (k, f1 = f, h1 = halo) => { if (B.ute) return ""; if (f1 === f && fri(k)) return strek(k, "var(--ink,#1d1a2f)", "var(--kort,#fff)"); const [, p] = B.deler[k], n = navneplass(B, k), x = klem(p[0], n.x0 - 4, n.x1 + 4), y = klem(p[1], n.y0, n.y1); return Math.hypot(x - p[0], y - p[1]) < 8 ? "" : `<path d="M${rd(x)} ${rd(y)}L${rd(p[0])} ${rd(p[1])}" stroke="${h1}" stroke-width="4" opacity=".7"/><path d="M${rd(x)} ${rd(y)}L${rd(p[0])} ${rd(p[1])}" stroke="${f1}" stroke-width="1.6"/><circle cx="${rd(p[0])}" cy="${rd(p[1])}" r="3" fill="${f1}" stroke="${h1}" stroke-width="1.2"/>`; };
  const skriv = k => { const n = navneplass(B, k); return `<text x="${n.x}" y="${n.y}" text-anchor="${n.a}" font-size="14" font-weight="700" ${B.ute ? `style="fill:var(--ink,#1d1a2f)"` : fri(k) ? `fill="var(--ink,#1d1a2f)" stroke="var(--kort,#fff)" stroke-width="3.4" stroke-linejoin="round" paint-order="stroke"` : `fill="${f}" stroke="${halo}" stroke-width="3.4" stroke-linejoin="round" paint-order="stroke"`}>${n.l.map((t, i) => `<tspan x="${n.x}"${i ? ` dy="16"` : ""}>${escT(t)}</tspan>`).join("")}</text>`; };
  const navn = o.navn === true ? alle : o.navn || []; if (navn.length) s += `<g class="b-navn">${navn.map(k => strek(k)).join("")}${navn.map(k => skriv(k)).join("")}</g>`;
  const merkested = k => { const e = B.deler[k][4]; return e && typeof e[0] === "number" ? e : B.deler[k][1]; };
  const merke = (k, t, farge, sted) => { const p = sted || merkested(k); return `<g class="${t === "?" ? "b-spor" : ""}" style="transform-origin:${p[0]}px ${p[1]}px"><circle cx="${p[0]}" cy="${p[1]}" r="13" fill="${farge}" stroke="#1d1a2f" stroke-width="2.4"/><text x="${p[0]}" y="${p[1] + 5.6}" text-anchor="middle" font-size="16" font-weight="800" fill="#1d1a2f">${t}</text></g>`; };
  // Tall som ville ligget oppå hverandre, flyttes ut dit navnet på delen skulle stått, med en strek inn til delen
  const tett = (alle.length > 40 ? [] : o.tall || []).filter((k, i, l) => l.some((q, j) => j !== i && Math.hypot(merkested(k)[0] - merkested(q)[0], merkested(k)[1] - merkested(q)[1]) < 25)), ute = k => { const n = navneplass(B, k); return [klem((n.x0 + n.x1) / 2, vx + 16, vx + vb - 16), klem((n.y0 + n.y1) / 2, vy + 16, vy + vh - 16)]; };
  tett.forEach(k => { const [x, y] = ute(k), p = B.deler[k][1]; s += `<path d="M${rd(x)} ${rd(y)}L${rd(p[0])} ${rd(p[1])}" stroke="${halo}" stroke-width="4.4" opacity=".8"/><path d="M${rd(x)} ${rd(y)}L${rd(p[0])} ${rd(p[1])}" stroke="${f}" stroke-width="2"/><circle cx="${rd(p[0])}" cy="${rd(p[1])}" r="3.4" fill="${f}" stroke="${halo}" stroke-width="1.2"/>`; });
  (o.tall || []).forEach((k, i) => { s += merke(k, i + 1, "#fff", tett.includes(k) && ute(k)); }); if (o.spor) s += merke(o.spor, "?", "#ffd23f");
  const svg = `<svg viewBox="${rd(vx)} ${rd(vy)} ${rd(vb)} ${rd(vh)}" class="fig fbilde${o.utsnitt ? " utsnitt" : ""}${B.bunn ? " flate" : ""}${lys ? " dempet" : ""}" style="max-width:${o.maks || Math.round(vb * 1.35)}px" role="img" aria-label="${escT(o.alt || (o.spor ? "Tegning med et spørsmålstegn på én del" : B.navn))}"><defs>${h.defs.join("")}</defs>${s}</svg>`;
  return o.utforsk ? `<div class="utf" data-bilde="${id}"${o.utforsk === true ? "" : ` data-tekst="${escT(JSON.stringify(o.utforsk))}"`}>${svg}<p class="utf-t" aria-live="polite">Trykk på delene for å se hva de er.</p></div>` : svg;
};
// Delen under fingeren, ellers den nærmeste innen en fingerbredde. blant: nøklene som kan velges
function finnDel(svg, x, y, blant, naer = true) {
  const med = e => { for (let g = e && e.closest && e.closest("[data-d]"); g; g = g.parentElement && g.parentElement.closest("[data-d]")) { if (!svg.contains(g)) return null; if (blant.includes(g.dataset.d)) return g.dataset.d; } return null; };
  const ved = (a, b) => { for (const e of document.elementsFromPoint(a, b)) { if (!svg.contains(e)) continue; const k = med(e); if (k) return k; } return null; };
  let k = ved(x, y); if (!naer) return k;
  // En liten del oppå en stor er vanskelig å treffe med fingeren: et trykk like ved den gjelder den lille
  if (k) { const rute = d => { let a = null; svg.querySelectorAll(`[data-d="${d}"]`).forEach(g => { const r = g.getBoundingClientRect(); if (r.width + r.height) a = a ? { l: Math.min(a.l, r.left), o: Math.min(a.o, r.top), h: Math.max(a.h, r.right), n: Math.max(a.n, r.bottom) } : { l: r.left, o: r.top, h: r.right, n: r.bottom }; }); return a && { ...a, a: (a.h - a.l) * (a.n - a.o) }; }, stor = rute(k); let best = stor && stor.a > 3000 ? 9 : 0; for (const d of blant) { if (d === k) continue; const q = rute(d); if (!q || q.a > 700 || q.a * 6 > stor.a) continue; const u = Math.hypot(Math.max(q.l - x, 0, x - q.h), Math.max(q.o - y, 0, y - q.n)); if (u < best) { best = u; k = d; } } return k; }
  for (const r of [7, 14, 21]) for (let i = 0; i < 8; i++) if ((k = ved(x + Math.cos(i * Math.PI / 4) * r, y + Math.sin(i * Math.PI / 4) * r))) return k; return null;
}
if (typeof document !== "undefined") document.addEventListener("click", e => {
  const u = e.target.closest && e.target.closest(".utf"); if (!u) return; if (e.target.closest(".utf-l")) { if (typeof SI === "function") SI(u.querySelector(".utf-t").dataset.si); return; } const B = BILDER[u.dataset.bilde], svg = u.querySelector("svg"), t = u.querySelector(".utf-t"); if (!B || !svg.contains(e.target)) return;
  // Med egne tekster: et trykk midt på en del uten tekst skal ikke gi naboen
  const egne = u.dataset.tekst ? JSON.parse(u.dataset.tekst) : null, alle = Object.keys(B.deler), kan = egne ? Object.keys(egne) : alle, k = finnDel(svg, e.clientX, e.clientY, kan, !egne || !finnDel(svg, e.clientX, e.clientY, alle, false)); svg.classList.toggle("dempet", !!k); svg.querySelectorAll("[data-d]").forEach(g => g.classList.toggle("pa", g.dataset.d === k || !!k && (B.deler[k][4] || []).includes(g.dataset.d)));
  if (!k) { t.textContent = "Trykk på delene for å se hva de er."; return; } const x = egne && egne[k], navn = Array.isArray(x) ? x[0] : B.deler[k][0], om = Array.isArray(x) ? x[1] : x || B.deler[k][3]; const nv = navn.replace(/-?\n/g, m => m[0] === "-" ? "" : " "), es = B.sprak && !Array.isArray(x); t.innerHTML = `<b${es ? ` lang="${B.sprak}"` : ""}>${escT(nv)}</b>${om ? ": " + (/\{es:/.test(om) ? T(om) : escT(om)) : ""}`; t.dataset.si = es ? `{${B.sprak}:${nv}}. ${om || ""}` : /\{es:/.test(om) ? `${nv}: ${om}` : t.textContent; if (typeof SI === "function" && "speechSynthesis" in window) t.insertAdjacentHTML("beforeend", ` <button type="button" class="utf-l" aria-label="Les høyt">🔊</button>`); if (typeof PLING !== "undefined") PLING.trykk(); if (window.STEMME && STEMME.paa() && typeof SI === "function") SI(t.dataset.si);
});
// Feil i et bilde (brukes av tegn-test.js): deler som ikke er tegnet, navn utenfor bildet og navn oppå hverandre
function sjekkBilde(id) {
  const B = BILDER[id], f = [], l = Object.keys(B.deler), s = F.bilde(id, {}); if (/undefined|NaN|\[object/.test(s)) f.push("«undefined» eller «NaN» i tegningen"); for (const k of l) { const d = B.deler[k]; if (!s.includes(`data-d="${k}"`) && !(d[4] || []).length) f.push("delen er ikke tegnet: " + k); if (!d[3]) f.push("mangler forklaring: " + k); if (d[1][0] < 0 || d[1][1] < 0 || d[1][0] > B.b || d[1][1] > B.h) f.push("punktet er utenfor: " + k); }
  const p = l.map(k => ({ k, ...navneplass(B, k) })); p.forEach((a, i) => { if (a.x0 < 2 || a.x1 > B.b - 2 || a.y0 < 1 || a.y1 > B.h - 1) f.push(`navnet går utenfor: ${a.k} (${Math.round(a.x0)}–${Math.round(a.x1)}, ${Math.round(a.y0)}–${Math.round(a.y1)})`); p.forEach((b, j) => { if (j > i && a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 - 2 && b.y0 < a.y1 - 2) f.push(`navnene ligger oppå hverandre: ${a.k} og ${b.k}`); }); });
  const doble = [...s.matchAll(/ id="([^"]+)"/g)].map(m => m[1]); if (new Set(doble).size !== doble.length) f.push("samme id to ganger"); return f;
}
if (typeof klem === "undefined") globalThis.klem = (x, a, b) => Math.max(a, Math.min(b, x));
if (typeof window === "undefined") Object.assign(globalThis, { BILDER, bilde, sjekkBilde, finnDel, mork, lysere, bland2, navnBredde });
