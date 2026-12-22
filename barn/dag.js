/* ============================================================
   Min dag: bildeplanen. Kort som dras eller trykkes til «Ferdig», og en rakett som
   flytter seg én stein for hvert kort.

   En plan har kort i tre deler (morgen, dag, kveld). Hvilken plan som gjelder en dato:
   det en voksen har valgt for datoen -> reisedag -> dager her -> ukedagen.
   Standardplanene står her og havner i lagringen først når noen endrer dem.
   ============================================================ */
const DELNAVN = { morgen: "Morgen", dag: "Dag", kveld: "Kveld" };
const DELER_DAG = ["morgen", "dag", "kveld"];
const TIDTAKERE = { "": "Ingen", tann: "Tannpuss (2 min)", rydde: "Rydde-racer (5 min)", klaer: "Kle på seg-kappløp", pust: "Pust med hvalen" };
// Kort: [id, ikon, tekst, klokkeslett, mynter, tidtaker]. Samme gjøremål har samme id i alle planene, så mynten
// bare gis én gang selv om planen byttes midt på dagen.
const K = (del, l) => l.map(([id, ikon, tekst, kl, mynt, tid]) => ({ id, ikon, tekst, kl: kl || "", mynt: mynt || 0, tid: tid || "", del }));
const STANDARDPLANER = {
  hverdag: { navn: "Hverdag", ikon: "skole", kort: [
    ...K("morgen", [["opp", "staaopp", "Stå opp", "07:00"], ["do-m", "do", "Gå på do"], ["paa", "klaer", "Kle på deg", "07:10", 1, "klaer"], ["frokost", "frokost", "Frokost", "07:20"], ["tenner-m", "tenner", "Puss tenner", "07:40", 1, "tann"], ["sekk", "sekk", "Pakk sekken", "07:50", 1], ["ytre", "jakke", "Jakke og sko", "08:00"]]),
    ...K("dag", [["skole", "skole", "Skole", "08:15"], ["lekser", "lekser", "Lekser", "", 1], ["ute", "ute", "Lek ute"], ["middag", "middag", "Middag", "16:30"]]),
    ...K("kveld", [["rydde", "rydde", "Rydd rommet", "18:00", 1, "rydde"], ["kveldsmat", "kveldsmat", "Kveldsmat", "18:30"], ["dusj", "dusj", "Dusj"], ["pysj", "pysj", "Ta på pysj", "19:10"], ["tenner-k", "tenner", "Puss tenner", "19:20", 1, "tann"], ["bok", "bok", "Les en bok", "19:30", 1], ["sove", "sove", "Sov godt", "20:00"]])] },
  helg: { navn: "Helg", ikon: "ute", kort: [
    ...K("morgen", [["opp", "staaopp", "Stå opp"], ["frokost", "frokost", "Frokost"], ["paa", "klaer", "Kle på deg", "", 1, "klaer"], ["tenner-m", "tenner", "Puss tenner", "", 1, "tann"], ["seng", "seng", "Re opp senga", "", 1]]),
    ...K("dag", [["ute", "ute", "Lek ute"], ["leke", "lego", "Lek inne"], ["hjelpe", "dekkbord", "Dekk bordet", "", 1], ["middag", "middag", "Middag", "17:00"]]),
    ...K("kveld", [["rydde", "rydde", "Rydd rommet", "18:30", 1, "rydde"], ["dusj", "bad", "Bad"], ["pysj", "pysj", "Ta på pysj"], ["kveldsmat", "kveldsmat", "Kveldsmat", "19:15"], ["tenner-k", "tenner", "Puss tenner", "19:45", 1, "tann"], ["bok", "bok", "Les en bok", "20:00", 1], ["sove", "sove", "Sov godt", "20:30"]])] },
  hosmeg: { navn: "Hos meg", ikon: "hus", kort: [
    ...K("morgen", [["opp", "staaopp", "Stå opp"], ["frokost", "frokost", "Frokost"], ["paa", "klaer", "Kle på deg", "", 1, "klaer"], ["tenner-m", "tenner", "Puss tenner", "", 1, "tann"]]),
    ...K("dag", [["sammen", "familie", "Noe sammen"], ["lese", "lese", "Les litt", "", 1], ["ute", "ute", "Lek ute"], ["hjelpe", "dekkbord", "Dekk bordet", "", 1], ["middag", "middag", "Middag", "16:30"]]),
    ...K("kveld", [["rydde", "rydde", "Rydd rommet", "18:00", 1, "rydde"], ["kveldsmat", "kveldsmat", "Kveldsmat", "18:30"], ["pysj", "pysj", "Ta på pysj"], ["tenner-k", "tenner", "Puss tenner", "19:20", 1, "tann"], ["bok", "bok", "Les en bok", "19:30", 1], ["sove", "sove", "Sov godt", "20:00"]])] },
  reisedag: { navn: "Reisedag", ikon: "koffert", kort: [
    ...K("morgen", [["opp", "staaopp", "Stå opp"], ["paa", "klaer", "Kle på deg", "", 1, "klaer"], ["frokost", "frokost", "Frokost"], ["tenner-m", "tenner", "Puss tenner", "", 1, "tann"]]),
    ...K("dag", [["pakke", "koffert", "Pakk sekken", "", 1], ["bamse", "kosedyr", "Finn kosedyret"], ["klem", "klem", "En stor klem"], ["reise", "bil", "Reise"], ["framme", "hus", "Framme!"], ["utpakk", "rydde", "Pakk ut", "", 1]]),
    ...K("kveld", [["kveldsmat", "kveldsmat", "Kveldsmat"], ["pysj", "pysj", "Ta på pysj"], ["tenner-k", "tenner", "Puss tenner", "", 1, "tann"], ["bok", "bok", "Les en bok", "", 1], ["sove", "sove", "Sov godt"]])] },
  ferie: { navn: "Ferie", ikon: "ferie", kort: [
    ...K("morgen", [["opp", "staaopp", "Stå opp"], ["frokost", "frokost", "Frokost"], ["paa", "klaer", "Kle på deg", "", 1, "klaer"], ["tenner-m", "tenner", "Puss tenner", "", 1, "tann"]]),
    ...K("dag", [["ute", "ute", "Lek ute"], ["sammen", "tur", "Finn på noe"], ["lese", "lese", "Les litt", "", 1], ["frukt", "frukt", "Spis frukt"], ["middag", "middag", "Middag"]]),
    ...K("kveld", [["rydde", "rydde", "Rydd litt", "", 1, "rydde"], ["dusj", "dusj", "Dusj"], ["pysj", "pysj", "Ta på pysj"], ["kveldsmat", "kveldsmat", "Kveldsmat"], ["tenner-k", "tenner", "Puss tenner", "", 1, "tann"], ["bok", "bok", "Les en bok", "", 1], ["sove", "sove", "Sov godt"]])] }
};

const gyldigKl = s => typeof s === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
function vaskKort(k) {
  return { id: String(k.id || "").slice(0, 40), ikon: IKON.finnes(k.ikon) ? k.ikon : "stjerne", tekst: String(k.tekst || "").slice(0, 30), kl: gyldigKl(k.kl) ? k.kl : "",
    mynt: klem(Math.round(+k.mynt || 0), 0, 5), tid: Object.hasOwn(TIDTAKERE, k.tid) ? k.tid : "", del: DELER_DAG.includes(k.del) ? k.del : "dag" };
}
function planer() {
  const egne = data().planer, ut = [];
  for (const id of [...Object.keys(STANDARDPLANER), ...Object.keys(egne).filter(k => !Object.hasOwn(STANDARDPLANER, k)).sort()]) {
    const p = erObj(egne[id]) ? egne[id] : STANDARDPLANER[id];
    if (!p || p.slettet) continue;
    ut.push({ id, navn: String(p.navn || "Plan").slice(0, 24), ikon: IKON.finnes(p.ikon) ? p.ikon : "stjerne", kort: (Array.isArray(p.kort) ? p.kort : []).filter(erObj).map(vaskKort).filter(k => k.id) });
  }
  return ut;
}
const finnPlan = id => planer().find(p => p.id === id);
function planFor(dato) {
  const v = data().dagsvalg[iso(dato)], uke = valg("uke"), alle = planer();
  const finn = id => alle.find(p => p.id === id);
  if (erObj(v) && !v.slettet && finn(v.plan)) return finn(v.plan);
  const her = STED.paa(dato);
  if (uke.reise && her !== null && STED.paa(pluss(dato, 1)) !== her && STED.paa(pluss(dato, 1)) !== null && finn(uke.reise)) return finn(uke.reise);
  if (uke.her && her === true && finn(uke.her)) return finn(uke.her);
  return finn((Array.isArray(uke.dager) ? uke.dager : [])[dato.getDay()]) || alle[0] || { id: "", navn: "Min dag", ikon: "stjerne", kort: [] };
}

/* ---------------- Fremgang ---------------- */
const erGjort = (id, dag = iso(new Date())) => { const g = data().gjort[dag]; return erObj(g) && (+g[id] || 0) % 2 === 1; };
function settGjort(id, paa) {
  const dag = iso(new Date());
  if (erGjort(id, dag) === paa) return false;
  endre(d => { const g = erObj(d.gjort[dag]) ? d.gjort[dag] : d.gjort[dag] = {}; g[id] = (+g[id] || 0) + 1; });
  return true;
}
const klokkeDel = () => { const t = new Date().getHours(); return t < 11 ? "morgen" : t < 17 ? "dag" : "kveld"; };
// Kortet som står for tur: først i den delen av dagen det er nå, ellers det første senere på dagen.
function nesteKort() {
  const kort = planFor(iDag()).kort.filter(k => !erGjort(k.id)), fra = DELER_DAG.indexOf(klokkeDel());
  for (let i = fra; i < 3; i++) { const k = kort.find(x => x.del === DELER_DAG[i]); if (k) return k; }
  return null;
}

/* ---------------- Mynter fra Min dag ---------------- */
// Grensen per dag gjelder alt som er gitt i dag, også på andre enheter, så det leses fra skattkisten.
function gittIDag() {
  let g = {};
  try { g = (JSON.parse(localStorage.getItem(SKATT.NOKKEL)) || {}).gitt || {}; } catch (e) {}
  const start = "mindag:" + iso(new Date()) + ":";
  return Object.keys(g).reduce((s, k) => s + (k.startsWith(start) ? +g[k] || 0 : 0), 0);
}
function giForDagen(antall, id) {
  const igjen = Math.max(0, valg("mynter").grense - gittIDag());
  return SKATT.gi(Math.min(antall, igjen), "mindag", iso(new Date()) + ":" + id);
}

/* ---------------- Tegning ---------------- */
const PASTELL = ["#d6ecff", "#ffe6c9", "#e2f7d6", "#efe4ff", "#ffe0ee", "#fff3bf"];
const kortFarge = ikon => PASTELL[Math.max(0, IKON.LISTE.findIndex(i => i.id === ikon)) % 6];
function miniKlokke(kl, str = 30) {
  const [t, m] = kl.split(":").map(Number), v = (g, l) => `L${(12 + l * Math.sin(g * Math.PI / 180)).toFixed(1)} ${(12 - l * Math.cos(g * Math.PI / 180)).toFixed(1)}`;
  return `<svg viewBox="0 0 24 24" width="${str}" height="${str}" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#fff" stroke="#1d1a2f" stroke-width="2"/><path d="M12 12${v((t % 12) * 30 + m / 2, 4.600)}" stroke="#ff4f3b" stroke-width="2.600" stroke-linecap="round"/><path d="M12 12${v(m * 6, 7.200)}" stroke="#1d1a2f" stroke-width="1.900" stroke-linecap="round"/></svg>`;
}
const klTekst = kl => { const [t, m] = kl.split(":"); return +t + "." + m; };

let dagDel = "", forrigeStein = null;
VIS.dag = sub => {
  const plan = planFor(iDag());
  if (DELER_DAG.includes(sub)) dagDel = sub;
  if (!dagDel) { const n = nesteKort(); dagDel = n ? n.del : klokkeDel(); }
  const kort = plan.kort.filter(k => k.del === dagDel), igjen = kort.filter(k => !erGjort(k.id)), gjort = kort.filter(k => erGjort(k.id));
  const ikon = { morgen: "staaopp", dag: "ute", kveld: "sove" };
  return `
  <div class="dagtopp"><h1>Min dag</h1><span class="planmerke">${IKON.svg(plan.ikon, 34)} ${esc(plan.navn)}</span></div>
  <div class="sti" id="sti"></div>
  <div class="deler" role="tablist">${DELER_DAG.map(d => {
    const a = plan.kort.filter(k => k.del === d), g = a.filter(k => erGjort(k.id)).length;
    return `<button type="button" role="tab" class="del del-${d}" aria-selected="${d === dagDel}" data-a="del" data-del="${d}"><span class="del-i">${IKON.svg(ikon[d])}</span><b>${DELNAVN[d]}</b><span class="del-p" aria-label="${g} av ${a.length} er gjort">${a.length && g === a.length ? strek("hake", 22) : g + "/" + a.length}</span></button>`;
  }).join("")}</div>
  <div class="kortrad" id="kortrad">${igjen.map((k, i) => kortHtml(k, i === 0)).join("") || `<div class="altgjort">${FIGUR.svg(minFigur(), { uttrykk: "hurra", storrelse: 170 })}<p>${kort.length ? `${DELNAVN[dagDel]}: alt er gjort!` : "Ingen ting her. Kos deg!"}</p>${kort.length && dagDel !== "kveld" ? `<button type="button" class="knapp gul" data-a="del" data-del="${dagDel === "morgen" ? "dag" : "kveld"}">Neste ${strek("hoyre")}</button>` : ""}</div>`}</div>
  <div class="ferdig" id="ferdig"><span class="ferdig-t">${strek("hake", 26)} Ferdig</span><div class="ferdig-k">${gjort.map(k => `<button type="button" data-a="angre" data-id="${esc(k.id)}" style="--c:${kortFarge(k.ikon)}" aria-label="${esc(k.tekst)} er gjort. Trykk for å ta det tilbake.">${IKON.svg(k.ikon)}</button>`).join("") || `<span class="ferdig-tom">Dra kortene hit, eller trykk på haken.</span>`}</div></div>`;
};
function kortHtml(k, forst) {
  return `<div class="kort ${forst ? "forst" : ""}" data-id="${esc(k.id)}" style="--c:${kortFarge(k.ikon)}">
    <div class="kort-b" data-si="${esc(k.tekst + (k.kl ? ". Klokka " + klSi(k.kl) : ""))}" role="button" tabindex="0" aria-label="${esc(k.tekst)}. Les høyt, eller dra til ferdig.">${IKON.svg(k.ikon)}${forst ? '<span class="naa">Nå</span>' : ""}${k.mynt ? `<span class="kort-m">${SKATT.MYNT}</span>` : ""}</div>
    <b>${esc(k.tekst)}</b>
    <div class="kort-k">${k.kl ? miniKlokke(k.kl) + `<span>${klTekst(k.kl)}</span>` : ""}</div>
    <div class="kort-r">${k.tid ? `<button type="button" class="kort-tid" data-a="tidkort" data-id="${esc(k.id)}" aria-label="Start tidtakeren">${strek("klokke", 28)}</button>` : ""}<button type="button" class="kort-ok" data-a="ferdig" data-id="${esc(k.id)}" aria-label="${esc(k.tekst)} er ferdig">${strek("hake", 32)}</button></div>
  </div>`;
}
LESE.dag = () => {
  const kort = planFor(iDag()).kort.filter(k => k.del === dagDel && !erGjort(k.id));
  return `${DELNAVN[dagDel]}. ${kort.length ? "Nå: " + kort.map(k => k.tekst).join(". Så: ") + "." : "Alt er gjort. Bra jobba!"}`;
};

// Steinrekken: raketten står på steinen for det siste som er gjort, og flyr dit når noe blir gjort.
function tegnSti() {
  const el = $("sti"); if (!el) return;
  const kort = planFor(iDag()).kort, n = kort.length, W = Math.max(280, el.clientWidth), H = W < 600 ? 112 : 128;
  if (!n) { el.innerHTML = ""; return; }
  const gjort = kort.filter(k => erGjort(k.id)).length, x0 = 54, x1 = W - 60, y = t => H * .55 + Math.sin(t * Math.PI * (W < 600 ? 3 : 5)) * H * .16;
  const pkt = i => { const t = i / (n + 1); return [x0 + (x1 - x0) * t, y(t)]; };   // 0 = jorda, n + 1 = stjernen
  let vei = "M";
  for (let i = 0; i <= 60; i++) { const t = i / 60; vei += (i ? "L" : "") + (x0 + (x1 - x0) * t).toFixed(1) + " " + y(t).toFixed(1); }
  const q = klem((x1 - x0) / (n + 1) * .3, 5, 12), maal = gjort >= n ? n + 1 : gjort, fra = forrigeStein === null ? maal : Math.min(forrigeStein, n + 1);
  const sett = i => { const [a, b] = pkt(i); return `translate(${a.toFixed(1)}px, ${(b - 20).toFixed(1)}px)`; };
  const I = "#1d1a2f";
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="${gjort} av ${n} er gjort"><g stroke="${I}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    ${[[.12, .16], [.3, .2], [.47, .1], [.66, .2], [.84, .12], [.22, .9], [.56, .92], [.78, .88]].map(([a, b], i) => `<circle cx="${W * a}" cy="${H * b}" r="${i % 3 ? 1.800 : 2.800}" fill="#fff3a8" stroke="none" class="${i % 2 ? "an-blink" : ""}"/>`).join("")}
    <path d="${vei}" fill="none" stroke="#ffffff" stroke-opacity=".28" stroke-width="3" stroke-dasharray="2 9"/>
    <circle cx="22" cy="${y(0) + 10}" r="28" fill="#5ab0ff"/><path d="M4 ${y(0) - 6}Q16 ${y(0) - 14} 28 ${y(0) - 4}Q26 ${y(0) + 10} 14 ${y(0) + 8}Q4 ${y(0) + 6} 4 ${y(0) - 6}ZM24 ${y(0) + 20}Q36 ${y(0) + 14} 44 ${y(0) + 18}L36 ${y(0) + 32}Z" fill="#6fce5a" stroke-width="2.200"/>
    ${kort.map((k, i) => { const [a, b] = pkt(i + 1); return `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="${q.toFixed(1)}" fill="${i < gjort ? { morgen: "#ffd23f", dag: "#6fce5a", kveld: "#a98bff" }[k.del] : "#4a4380"}" stroke-width="2.600"/>`; }).join("")}
    <g class="${gjort >= n ? "an-hopp" : ""}">${stjernePath(x1 + 22, y(1), 27, "#ffd23f")}<circle cx="${x1 + 14}" cy="${y(1)}" r="2.400" fill="${I}" stroke="none"/><circle cx="${x1 + 30}" cy="${y(1)}" r="2.400" fill="${I}" stroke="none"/><path d="M${x1 + 16} ${y(1) + 7}Q${x1 + 22} ${y(1) + 13} ${x1 + 28} ${y(1) + 7}" fill="none" stroke-width="2.400"/></g>
    <g class="sti-rakett" id="sti-rakett" style="transform:${sett(fra)}"><g transform="rotate(62) scale(.92)"><path class="an-flamme" d="M-6 14Q0 34 6 14Z" fill="#ffb21f" stroke-width="2.200"/><path d="M0 -22C12 -12 12 6 8 15H-8C-12 6 -12 -12 0 -22Z" fill="#fff"/><path d="M0 -22C6 -17 9 -11 9.500 -5H-9.500C-9 -11 -6 -17 0 -22Z" fill="#ff4f3b" stroke-width="2.200"/><circle cx="0" cy="3" r="4.500" fill="#5ab0ff" stroke-width="2.200"/><path d="M-10 4L-17 17L-7 15ZM10 4L17 17L7 15Z" fill="#ff4f3b"/></g></g>
  </g></svg>`;
  if (fra !== maal) requestAnimationFrame(() => requestAnimationFrame(() => { const r = $("sti-rakett"); if (r) r.style.transform = sett(maal); }));
  forrigeStein = maal;
}
function stjernePath(x, y, R, f) { let d = ""; for (let i = 0; i < 10; i++) { const v = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? R * .52 : R; d += (i ? "L" : "M") + (x + q * Math.cos(v)).toFixed(1) + " " + (y + q * Math.sin(v)).toFixed(1); } return `<path d="${d}Z" fill="${f}"/>`; }
ETTER.dag = tegnSti;
addEventListener("resize", () => { if (fane === "dag") { forrigeStein = null; tegnSti(); } });

/* ---------------- Ferdig, og tilbake igjen ---------------- */
function gjorFerdig(id, el) {
  const plan = planFor(iDag()), k = plan.kort.find(x => x.id === id);
  if (!k || !settGjort(id, true)) return;
  const n = plan.kort.filter(x => erGjort(x.id)).length, delen = plan.kort.filter(x => x.del === k.del), helDel = delen.every(x => erGjort(x.id)), alt = n === plan.kort.length;
  if (k.mynt) giForDagen(k.mynt, k.id);
  if (alt) {
    const dag = iso(new Date());
    endre(d => { d.hele[dag] = 1; });
    giForDagen(valg("mynter").bonus, "alt");
  }
  const etter = () => {
    if (fane === "dag") tegn();
    if (alt) feirDagen();
    else if (helDel) { PLING.hurra(); konfetti(); si(`${DELNAVN[k.del]} er ferdig. Hurra!`); }
  };
  PLING.ferdig(n);
  if (el && $("ferdig") && !rolig()) {
    const a = el.getBoundingClientRect(), b = $("ferdig").getBoundingClientRect();
    gnister(a.left + a.width / 2, a.top + a.height / 2);
    const f = document.createElement("div");
    f.className = "flyr"; f.innerHTML = IKON.svg(k.ikon); f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;--c:${kortFarge(k.ikon)}`;
    document.body.appendChild(f);
    const kort = el.closest(".kort"); if (kort) kort.classList.add("borte");
    f.animate([{ transform: "none" }, { transform: `translate(${(b.left + b.width / 2 - a.left - a.width / 2) * .5}px, ${-40}px) scale(.8) rotate(-8deg)`, offset: .4 }, { transform: `translate(${b.left + Math.min(b.width - 40, 180) - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.3) rotate(10deg)` }], { duration: 480, easing: "ease-in" }).onfinish = () => { f.remove(); etter(); };
  } else etter();
}
function feirDagen() {
  PLING.hurra(); konfetti(); si("Hurra! Alt er gjort i dag. Raketten er framme!");
  boks(`<div class="feir"><div class="feir-f">${FIGUR.svg(minFigur(), { uttrykk: "hurra", storrelse: 190 })}</div><h2>Hurra!</h2><p>Raketten er framme. Alt er gjort i dag!</p><button type="button" class="knapp" data-svar="ok">Så bra!</button></div>`, null, "smal");
}
HANDLING.ferdig = k => gjorFerdig(k.dataset.id, k.closest(".kort").querySelector(".kort-b"));
HANDLING.angre = k => { if (settGjort(k.dataset.id, false)) { PLING.tilbake(); tegn(); } };
HANDLING.del = k => { dagDel = k.dataset.del; if (under) history.replaceState(null, "", "#dag"); under = ""; PLING.trykk(); tegn(); };
HANDLING.tidkort = k => { const x = planFor(iDag()).kort.find(q => q.id === k.dataset.id); if (x) startTid(x.tid, x.id); };

/* ---------------- Dra kortene ---------------- */
// Bildet på kortet har touch-action: none, så fingeren drar kortet og ikke siden. Resten av kortet ruller som vanlig.
let drar = null;
document.addEventListener("pointerdown", e => {
  const b = e.target.closest(".kort-b");
  if (!b || drar || e.button > 0) return;
  drar = { b, id: b.closest(".kort").dataset.id, x: e.clientX, y: e.clientY, pid: e.pointerId, kopi: null };
});
document.addEventListener("pointermove", e => {
  if (!drar || e.pointerId !== drar.pid) return;
  const dx = e.clientX - drar.x, dy = e.clientY - drar.y;
  if (!drar.kopi) {
    if (Math.hypot(dx, dy) < 10) return;
    const a = drar.b.getBoundingClientRect(), k = document.createElement("div");
    k.className = "flyr drar"; k.innerHTML = drar.b.querySelector("svg").outerHTML;
    k.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;--c:${getComputedStyle(drar.b).getPropertyValue("--c")}`;
    document.body.appendChild(k); drar.kopi = k; drar.a = a;
    drar.b.closest(".kort").classList.add("lofta"); $("ferdig").classList.add("klar");
    PLING.plopp();
  }
  drar.kopi.style.transform = `translate(${dx}px, ${dy}px) rotate(${klem(dx / 14, -10, 10)}deg) scale(1.06)`;
  const f = $("ferdig").getBoundingClientRect(), over = overFerdig(e, f);
  $("ferdig").classList.toggle("over", over);
});
const overFerdig = (e, f) => e.clientY > f.top - 40 && e.clientY < f.bottom + 60 && e.clientX > f.left - 20 && e.clientX < f.right + 20;
function slippKort(e, avbrutt) {
  if (!drar || (e && e.pointerId !== drar.pid)) return;
  const d = drar; drar = null;
  if (!d.kopi) return;
  const ferdig = $("ferdig");
  if (ferdig) ferdig.classList.remove("klar", "over");
  // Klikket som kommer etter en dra-bevegelse, skal ikke lese kortet høyt.
  addEventListener("click", stopp, true); setTimeout(() => removeEventListener("click", stopp, true), 60);
  if (!avbrutt && ferdig && overFerdig(e, ferdig.getBoundingClientRect())) { gjorFerdig(d.id, d.kopi); d.kopi.remove(); const k = d.b.closest(".kort"); if (k) k.classList.add("borte"); if (rolig()) return; }
  else {
    const kort = d.b.closest(".kort");
    d.kopi.style.transition = "transform .25s"; d.kopi.style.transform = "none";
    setTimeout(() => { d.kopi.remove(); if (kort) kort.classList.remove("lofta"); }, 250);
  }
}
const stopp = e => { e.stopPropagation(); e.preventDefault(); };
document.addEventListener("pointerup", e => slippKort(e));
document.addEventListener("pointercancel", e => slippKort(e, true));
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("kort-b")) { e.preventDefault(); e.target.click(); } });
