/* ============================================================
   Klokka: hva klokka er, tidtakere som er bilder, og verktøyene for å bli rolig.

   Tidtakerne åpner et lag over hele skjermen (#lag). De regner alltid fra klokka på
   enheten, så de går riktig selv om skjermen har vært av. Startes en fra et kort i
   Min dag, blir kortet ferdig når tiden er ute.
   ============================================================ */
const TIME_ORD = ["tolv", "ett", "to", "tre", "fire", "fem", "seks", "sju", "åtte", "ni", "ti", "elleve"];
function klokkeOrd(t, m) {
  m = Math.round(m / 5) * 5; if (m === 60) { m = 0; t++; }
  const na = TIME_ORD[t % 12], nx = TIME_ORD[(t + 1) % 12];
  return { 0: na, 5: "fem over " + na, 10: "ti over " + na, 15: "kvart over " + na, 20: "ti på halv " + nx, 25: "fem på halv " + nx, 30: "halv " + nx, 35: "fem over halv " + nx, 40: "ti over halv " + nx, 45: "kvart på " + nx, 50: "ti på " + nx, 55: "fem på " + nx }[m];
}
const klSi = kl => { const [t, m] = kl.split(":").map(Number); return klokkeOrd(t, m); };

function hvaErDetNaa() {
  const d = new Date(), t = d.getHours(), kl = String(t).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  const plan = planFor(iDag()), medTid = plan.kort.filter(k => k.kl).sort((a, b) => a.kl < b.kl ? -1 : 1);
  const siste = medTid.filter(k => k.kl <= kl).pop(), neste = medTid.find(k => k.kl > kl);
  let naa, ikon;
  if (t < 6 || t >= 22 || (siste && siste.id === "sove")) { naa = "Nå er det natt"; ikon = "sove"; }
  else if (siste && siste.del === "kveld") { naa = "Nå er det kveldsstell"; ikon = siste.ikon; }
  else if (t < 10) { naa = "Nå er det morgen"; ikon = "staaopp"; }
  else if (t < 12) { naa = "Nå er det formiddag"; ikon = "ute"; }
  else if (t < 17) { naa = "Nå er det dag"; ikon = "ute"; }
  else { naa = "Nå er det kveld"; ikon = "bok"; }
  return { naa, ikon, neste };
}
function urskive(d) {
  const I = "#1d1a2f", t = d.getHours() % 12, m = d.getMinutes(), s = d.getSeconds();
  let ut = "";
  for (let i = 0; i < 60; i++) { const v = i * 6 * Math.PI / 180, a = i % 5 ? 92 : 88; ut += `<path d="M${(110 + a * Math.sin(v)).toFixed(1)} ${(110 - a * Math.cos(v)).toFixed(1)}L${(110 + 96 * Math.sin(v)).toFixed(1)} ${(110 - 96 * Math.cos(v)).toFixed(1)}" stroke-width="${i % 5 ? 1.500 : 3.500}"/>`; }
  for (let i = 1; i <= 12; i++) { const v = i * 30 * Math.PI / 180; ut += `<text x="${(110 + 74 * Math.sin(v)).toFixed(1)}" y="${(110 - 74 * Math.cos(v) + 7.500).toFixed(1)}" text-anchor="middle" class="tallet">${i}</text>`; }
  return `<svg viewBox="0 0 220 220" class="ur" role="img" aria-label="Klokka er ${klokkeOrd(d.getHours(), m)}"><g stroke="${I}" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="110" cy="110" r="103" fill="#fff" stroke-width="6"/>${ut}
    <g transform="rotate(${t * 30 + m / 2} 110 110)"><path d="M110 118V66" stroke-width="13"/><path d="M110 118V66" stroke="#ff4f3b" stroke-width="7"/></g>
    <g transform="rotate(${m * 6} 110 110)"><path d="M110 122V32" stroke-width="10"/><path d="M110 122V32" stroke="#2f8cff" stroke-width="4.500"/></g>
    <g transform="rotate(${s * 6} 110 110)"><path d="M110 126V28" stroke="#1fb5a8" stroke-width="2.200"/></g><circle cx="110" cy="110" r="6" fill="${I}"/></g></svg>`;
}
const himmel = t => t < 6 || t >= 21 ? "natt" : t < 9 ? "morgen" : t < 17 ? "dag" : "kveld";

const VERKTOY = [
  { id: "tann", navn: "Puss tenner", under: "2 minutter", ikon: "tenner", f: "#d8f3ff" },
  { id: "kake", navn: "Hvor lenge?", under: "Kaka blir mindre", ikon: "bursdag", f: "#ffe0ee" },
  { id: "rydde", navn: "Rydde-racer", under: "5 minutter", ikon: "rydde", f: "#ffe6c9" },
  { id: "klaer", navn: "Kle på-kappløp", under: "Mot skilpadda", ikon: "klaer", f: "#e2f7d6" }
];
const RO = [
  { id: "pust", navn: "Pust med hvalen", ikon: "puste", f: "#cfeaff" },
  { id: "fem", navn: "Finn fem ting", ikon: "oye", f: "#fff3bf" },
  { id: "folelse", navn: "Hvordan har du det?", ikon: "kos", f: "#efe4ff" }
];
VIS.klokke = () => {
  const d = new Date(), h = hvaErDetNaa();
  const kort = v => `<button type="button" class="vkort" data-a="tidstart" data-id="${v.id}" style="--c:${v.f}"><span>${IKON.svg(v.ikon)}</span><b>${v.navn}</b>${v.under ? `<small>${v.under}</small>` : ""}</button>`;
  return `<section class="klokkekort ${himmel(d.getHours())}" id="klokkekort">
      <div id="ur">${urskive(d)}</div>
      <div class="kl-h"><p class="digital" id="digital">${digital(d)}</p><p class="kl-ord" id="kl-ord">${klokkeOrd(d.getHours(), d.getMinutes())}</p>
      <div class="kl-naa" id="kl-naa">${naaHtml(h)}</div></div>
    </section>
    <h2 class="linje">Ta tiden</h2><div class="vrad">${VERKTOY.map(kort).join("")}</div>
    <h2 class="linje">Bli rolig</h2><div class="vrad tre">${RO.map(kort).join("")}</div>`;
};
const digital = d => String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
const naaHtml = h => `<span class="kl-i" style="--c:${kortFarge(h.ikon)}">${IKON.svg(h.ikon)}</span><div><b>${h.naa}</b>${h.neste ? `<small>${klTekst(h.neste.kl)}: ${esc(h.neste.tekst)}</small>` : ""}</div>`;
LESE.klokke = () => { const d = new Date(), h = hvaErDetNaa(); return `Klokka er ${klokkeOrd(d.getHours(), d.getMinutes())}. ${h.naa}.${h.neste ? ` Klokka ${klSi(h.neste.kl)}: ${h.neste.tekst}.` : ""}`; };
let urTid = null, urMin = -1;
ETTER.klokke = () => {
  clearInterval(urTid); urMin = new Date().getMinutes();
  urTid = setInterval(() => {
    if (fane !== "klokke" || !$("ur")) { clearInterval(urTid); return; }
    const d = new Date();
    $("ur").innerHTML = urskive(d);
    if (d.getMinutes() !== urMin) { urMin = d.getMinutes(); $("digital").textContent = digital(d); $("kl-ord").textContent = klokkeOrd(d.getHours(), urMin); $("kl-naa").innerHTML = naaHtml(hvaErDetNaa()); $("klokkekort").className = "klokkekort " + himmel(d.getHours()); }
  }, 1000);
};
HANDLING.tidstart = k => startTid(k.dataset.id, "");

/* ---------------- Laget over skjermen ---------------- */
let lag = null;   // { rydd } for det som er åpent
function aapneLag(klasse, html, rydd) {
  if (lag) { const l = lag; lag = null; l.rydd(); }   // laget byttes ut: det som leses høyt nå, skal få snakke ferdig
  const el = $("lag");
  el.className = "lag " + klasse; el.innerHTML = `<button type="button" class="rund lag-x" data-a="lukklag" aria-label="Lukk">${strek("kryss", 30)}</button>${html}`;
  el.hidden = false; document.body.classList.add("laast");
  lag = { rydd: rydd || (() => {}) };
  vaaken(true);
  el.querySelector(".lag-x").focus({ preventScroll: true });
}
function lukkLag() {
  if (!lag) return;
  const l = lag; lag = null;
  l.rydd(); vaaken(false); stille();
  $("lag").hidden = true; $("lag").innerHTML = ""; document.body.classList.remove("laast");
}
HANDLING.lukklag = () => { lukkLag(); tegn(); };
addEventListener("keydown", e => { if (e.key === "Escape" && lag) HANDLING.lukklag(); });
addEventListener("hashchange", lukkLag);

// Nedtelling fra klokka på enheten. tikk(igjen i ms, andel som er gått) kalles fem ganger i sekundet.
function nedtelling(ms, tikk, slutt) {
  let ende = Date.now() + ms, pause = 0, tid = null;
  const runde = () => {
    if (pause) return;
    const igjen = Math.max(0, ende - Date.now());
    tikk(igjen, 1 - igjen / ms);
    if (!igjen) { clearInterval(tid); slutt(); }
  };
  tid = setInterval(runde, 200);
  setTimeout(runde, 0);
  return {
    stopp() { clearInterval(tid); },
    get staar() { return !!pause; },
    pause() { if (pause) { ende += Date.now() - pause; pause = 0; runde(); } else pause = Date.now(); return !!pause; },
    igjen: () => Math.max(0, ende - (pause || Date.now()))
  };
}
const mmss = ms => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const pauseKnapp = `<button type="button" class="knapp hvit" data-a="pause" aria-label="Pause eller fortsett" id="pause">${strek("pause", 28)}</button>`;
let klokkeNaa = null, sangNaa = null;
HANDLING.pause = k => {
  if (!klokkeNaa) return;
  const p = klokkeNaa.pause();
  k.innerHTML = strek(p ? "spill" : "pause", 28);
  $("lag").classList.toggle("pauset", p);
  if (sangNaa) { if (p) { sangNaa.stopp(); } else sangNaa = sang(sangNaa.sang); }
};
function spillSang(s) { sangNaa = Object.assign(sang(s), { sang: s }); }
function stoppAlt() { if (klokkeNaa) klokkeNaa.stopp(); if (sangNaa) sangNaa.stopp(); klokkeNaa = sangNaa = null; }

function startTid(id, kortId) {
  if (id === "tann") tannpuss(kortId); else if (id === "rydde") ryddeStart(kortId); else if (id === "klaer") kleStart(kortId);
  else if (id === "kake") kakeStart(); else if (id === "pust") pust(kortId); else if (id === "fem") femTing(0); else if (id === "folelse") folelser();
}
// Felles slutt: figuren jubler, og kortet i Min dag blir ferdig.
function ferdigTid(tittel, tekst, teller, kortId) {
  stoppAlt(); tell(teller); PLING.hurra(); konfetti(); si(tittel + " " + tekst);
  aapneLag("lag-slutt", `<div class="slutt"><div class="slutt-f">${FIGUR.svg(minFigur(), { uttrykk: "hurra" })}</div><h2>${tittel}</h2><p>${tekst}</p><button type="button" class="knapp" data-a="lukklag">Ferdig</button></div>`);
  if (kortId) gjorFerdig(kortId, null);
}

/* ---------------- Tannpuss ---------------- */
// Egen liten melodi: seksten takter med børstelyd på slagene.
const TANNSANG = { tempo: 116, slag: true,
  noter: [[67, 2], [71, 2], [74, 2], [71, 2], [72, 2], [69, 2], [74, 4], [67, 2], [71, 2], [74, 2], [79, 2], [78, 2], [74, 2], [71, 4], [76, 2], [76, 2], [74, 2], [71, 2], [72, 2], [72, 2], [71, 2], [67, 2], [69, 2], [71, 2], [72, 2], [69, 2], [67, 6], [0, 2],
    [74, 1], [74, 1], [74, 2], [71, 2], [67, 2], [76, 1], [76, 1], [76, 2], [74, 4], [72, 2], [76, 2], [74, 2], [71, 2], [69, 6], [0, 2], [74, 1], [74, 1], [74, 2], [71, 2], [67, 2], [76, 2], [79, 2], [74, 4], [72, 2], [71, 2], [69, 2], [66, 2], [67, 6], [0, 2]],
  bass: [43, 43, 50, 50, 43, 43, 50, 43, 48, 43, 48, 43, 50, 50, 43, 43, 43, 43, 48, 43, 48, 43, 50, 50, 43, 43, 48, 43, 50, 50, 43, 43] };
const FELT = ["Oppe bak", "Oppe foran", "Oppe foran", "Oppe bak", "Nede bak", "Nede foran", "Nede foran", "Nede bak"];
const TANN = (() => {   // [x, y, vinkel, bredde, høyde] for 16 tenner
  const ut = [];
  for (let i = 0; i < 8; i++) { const q = (i - 3.500) / 3.500; ut.push([320 + q * 222, 158 - q * q * 34, -q * 13, 60 - Math.abs(q) * 8, 80 - Math.abs(q) * 14]); }
  for (let i = 0; i < 8; i++) { const v = (152 - i * 17.700) * Math.PI / 180; ut.push([320 + 214 * Math.cos(v), 168 + 192 * Math.sin(v), 90 - v * 180 / Math.PI, 51, 62]); }
  return ut;
})();
function munnSvg() {
  const I = "#1d1a2f", tann = ([x, y, v, b, h], i) => {
    const nede = i > 7, k = nede ? "nede" : "oppe";
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${v.toFixed(1)})${nede ? " scale(1 -1)" : ""}" class="tann ${k}" data-felt="${Math.floor(i / 2)}">
      <path d="M${-b / 2} ${-h / 2}Q0 ${-h / 2 - 8} ${b / 2} ${-h / 2}L${b / 2 - 1} ${h / 2 - 16}Q${b / 2 - 3} ${h / 2} ${b / 4} ${h / 2}Q0 ${h / 2 - 5} ${-b / 4} ${h / 2}Q${-b / 2 + 3} ${h / 2} ${-b / 2 + 1} ${h / 2 - 16}Z" fill="#fff"/>
      <path class="skitt" d="M${-b / 2} ${-h / 2}Q0 ${-h / 2 - 8} ${b / 2} ${-h / 2}L${b / 2 - 1} ${h / 2 - 16}Q${b / 2 - 3} ${h / 2} ${b / 4} ${h / 2}Q0 ${h / 2 - 5} ${-b / 4} ${h / 2}Q${-b / 2 + 3} ${h / 2} ${-b / 2 + 1} ${h / 2 - 16}Z" fill="#ffe48a"/>
      <g ${nede ? 'transform="scale(1 -1)"' : ""}><g class="troll"><path d="M${i % 3 * 4 - 14} 2C${i % 3 * 4 - 18} -14 ${i % 3 * 4 + 6} -16 ${i % 3 * 4 + 4} 0C${i % 3 * 4 + 8} 14 ${i % 3 * 4 - 16} 14 ${i % 3 * 4 - 14} 2Z" fill="${["#8fdc6f", "#c79bff", "#ffab6b"][i % 3]}" stroke-width="2.600"/><circle cx="${i % 3 * 4 - 9}" cy="-2" r="2" fill="${I}" stroke="none"/><circle cx="${i % 3 * 4 - 1}" cy="-2" r="2" fill="${I}" stroke="none"/></g></g>
      <path class="glans" d="M0 -16L4 -4L16 0L4 4L0 16L-4 4L-16 0L-4 -4Z" fill="#fff3a8" stroke-width="2.200"/></g>`;
  };
  return `<svg viewBox="0 0 640 470" class="munn"><g stroke="${I}" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round">
    <path d="M40 92Q180 134 320 134T600 92C640 300 500 452 320 452S0 300 40 92Z" fill="#ff8f9f"/><path d="M66 118Q190 152 320 152T574 118C596 290 480 424 320 424S44 290 66 118Z" fill="#7a1f3d"/>
    <path d="M190 366C200 280 262 268 320 286C378 268 440 280 450 366Q390 420 320 420T190 366Z" fill="#ff6f86"/><path d="M320 300V372" />
    ${TANN.map(tann).join("")}
    <g id="borste" class="borste"><g class="an-borst"><rect x="-16" y="-14" width="66" height="24" rx="9" fill="#5fd6b4"/><path d="M44 -7L190 22Q204 26 200 36T186 42L44 6Z" fill="#5fd6b4"/><path d="M96 5L150 16" stroke="#fff" stroke-width="5"/><path d="M-10 -14V-32M0 -14V-32M10 -14V-32M20 -14V-32M30 -14V-32M40 -14V-32" stroke="#1d1a2f" stroke-width="10"/><path d="M-10 -16V-31M10 -16V-31M30 -16V-31" stroke="#fff" stroke-width="6"/><path d="M0 -16V-31M20 -16V-31M40 -16V-31" stroke="#5ab0ff" stroke-width="6"/><circle cx="-14" cy="-40" r="9" fill="#fff" stroke-width="2.600"/><circle cx="8" cy="-46" r="12" fill="#fff" stroke-width="2.600"/><circle cx="34" cy="-42" r="8" fill="#fff" stroke-width="2.600"/></g></g>
  </g></svg>`;
}
function tannpuss(kortId) {
  stoppAlt();
  const LENGDE = 120000, FELTTID = LENGDE / 8;
  let felt = -1, del = -1;
  aapneLag("lag-tann", `<div class="tid-topp"><p class="tid-stor" id="tid-tekst">Oppe bak</p><p class="tid-under" id="tid-under">Utsiden</p></div>${munnSvg()}
    <div class="tid-bunn"><span class="tid-kl" id="tid-kl">2:00</span><div class="prikker" id="prikker">${FELT.map(() => "<i></i>").join("")}</div>${pauseKnapp}</div>`, stoppAlt);
  const tenner = [...document.querySelectorAll("#lag .tann")], prikk = [...document.querySelectorAll("#prikker i")];
  klokkeNaa = nedtelling(LENGDE, (igjen, gaatt) => {
    if (!$("tid-kl")) return;
    const naa = Math.min(7, Math.floor(gaatt * 8)), i = Math.min(1, gaatt * 8 - naa), d = Math.min(2, Math.floor(i * 3));
    $("tid-kl").textContent = mmss(igjen);
    if (naa !== felt) {
      for (const t of tenner) { const f = +t.dataset.felt; t.classList.toggle("ren", f < naa); t.classList.toggle("naa", f === naa); }
      prikk.forEach((p, n) => p.className = n < naa ? "ok" : n === naa ? "naa" : "");
      const a = TANN[naa * 2], b = TANN[naa * 2 + 1], nede = naa > 3;
      $("borste").style.transform = `translate(${(a[0] + b[0]) / 2 - 12}px, ${(a[1] + b[1]) / 2 + (nede ? -34 : 46)}px)` + (nede ? " scaleY(-1)" : "");
      $("tid-tekst").textContent = FELT[naa];
      if (felt >= 0) { PLING.ferdig(naa); }
      si(FELT[naa]);
      felt = naa; del = -1;
    }
    if (d !== del) { del = d; $("tid-under").textContent = [["Utsiden", "Innsiden", "Oppå"], ["Utsiden", "Innsiden", "Rundt og rundt"]][[1, 2, 5, 6].includes(naa) ? 1 : 0][d]; }
    for (const t of tenner) if (+t.dataset.felt === naa) t.style.setProperty("--r", i.toFixed(2));
  }, () => ferdigTid("Så rene tenner!", "Nå skinner de.", "tann", kortId));
  spillSang(TANNSANG);
}

/* ---------------- Rydde-racer ---------------- */
const RYDDESANG = { tempo: 132, slag: true,
  noter: [[64, 1], [67, 1], [69, 2], [67, 1], [69, 1], [71, 2], [74, 2], [71, 2], [69, 2], [67, 2], [64, 1], [67, 1], [69, 2], [71, 1], [69, 1], [67, 2], [64, 4], [0, 2], [62, 2], [76, 1], [74, 1], [71, 2], [74, 1], [71, 1], [69, 2], [71, 2], [69, 2], [67, 2], [64, 2], [67, 1], [69, 1], [67, 2], [64, 2], [62, 2], [64, 6], [0, 2]],
  bass: [40, 40, 43, 43, 45, 45, 40, 40, 40, 40, 45, 45, 47, 47, 40, 40] };
function velgMin(tittel, valgene, std, videre, ekstra = "") {
  aapneLag("lag-velg", `<div class="velgmin"><h2>${tittel}</h2>${ekstra}<div class="minrad">${valgene.map(m => `<button type="button" class="minknapp" data-a="min" data-min="${m}" aria-pressed="${m === std}">${miniKake(m)}<b>${m}</b><small>${m === 1 ? "minutt" : "minutter"}</small></button>`).join("")}</div></div>`);
  velgMin.videre = videre;
}
const miniKake = m => { const v = Math.min(359.900, m / 15 * 360) * Math.PI / 180; return `<svg viewBox="0 0 48 48" width="56" height="56" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="#fff" stroke="#1d1a2f" stroke-width="3"/><path d="M24 24V6A18 18 0 ${v > Math.PI ? 1 : 0} 1 ${(24 + 18 * Math.sin(v)).toFixed(2)} ${(24 - 18 * Math.cos(v)).toFixed(2)}Z" fill="#ff4f3b" stroke="#1d1a2f" stroke-width="2.500" stroke-linejoin="round"/></svg>`; };
HANDLING.min = k => velgMin.videre(+k.dataset.min);

const LEKER = ["lego", "kosedyr", "bok", "sport", "klaer", "spill", "tegne", "sokker"];
function ryddeStart(kortId) { stoppAlt(); si("Rydde-racer! Hvor lenge skal vi rydde?"); velgMin("Rydde-racer", [3, 5, 10], 5, m => rydde(m, kortId), `<p>Hvor mange ting rekker du å rydde?</p>`); }
function rydde(min, kortId) {
  stoppAlt();
  let antall = 0, snart = false;
  const I = "#1d1a2f", vei = "M70 210C70 90 200 60 320 120S560 170 590 90";
  aapneLag("lag-rydde", `<div class="tid-topp"><p class="tid-stor">Rydd, rydd, rydd!</p></div>
    <svg viewBox="0 0 660 270" class="bane"><g stroke="${I}" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${vei}" stroke-width="62"/><path d="${vei}" stroke="#7d88a6" stroke-width="54"/><path d="${vei}" stroke="#fff" stroke-width="4" stroke-dasharray="16 18"/><path id="bane" d="${vei}" stroke="none"/>
      <g transform="translate(596 60)"><path d="M0 34V-46" stroke-width="5"/><g stroke-width="2.500">${[0, 1, 2].map(y => [0, 1, 2, 3].map(x => `<rect x="${2 + x * 13}" y="${-44 + y * 13}" width="13" height="13" fill="${(x + y) % 2 ? "#fff" : I}" stroke="none"/>`).join("")).join("")}<rect x="2" y="-44" width="52" height="39"/></g></g>
      <g id="racer" stroke-width="3.500"><g class="an-bil"><path d="M-40 12V0L-26 -4L-14 -20H12L26 -4L42 0V12Z" fill="#ff4f3b"/><path d="M-10 -4L-4 -14H8L16 -4Z" fill="#dff4ff" stroke-width="2.600"/><circle cx="-22" cy="13" r="9.500" fill="#3b3560"/><circle cx="24" cy="13" r="9.500" fill="#3b3560"/><path d="M-40 -2H-50V-14" stroke-width="5"/><path d="M-64 4H-52M-70 12H-56" stroke="#fff" stroke-width="3.500"/></g></g></g></svg>
    <div class="kassen"><button type="button" class="ryddknapp" data-a="ryddet"><span id="rydd-i">${IKON.svg(LEKER[0])}</span><b>Ryddet!</b></button><div class="kasse" id="kasse"><svg viewBox="0 0 160 110" aria-hidden="true"><g stroke="${I}" stroke-width="4" stroke-linejoin="round"><path d="M10 34H150L138 104H22Z" fill="#ff9f45"/><path d="M4 22H156V38H4Z" fill="#ffd23f"/></g></svg><b id="rydd-n">0</b></div></div>
    <div class="tid-bunn"><span class="tid-kl" id="tid-kl">${min}:00</span>${pauseKnapp}<button type="button" class="knapp hvit" data-a="ryddferdig">Alt er ryddet!</button></div>`, stoppAlt);
  const bane = $("bane"), len = bane.getTotalLength(), racer = $("racer");
  const slutt = () => ferdigTid("I mål!", antall ? `Du ryddet ${antall} ${antall === 1 ? "ting" : "ting"}.` : "Så fint det ble!", "rydde", kortId);
  HANDLING.ryddferdig = slutt;
  HANDLING.ryddet = k => {
    antall++; PLING.ferdig(antall % 10); $("rydd-n").textContent = antall;
    const fra = $("rydd-i").getBoundingClientRect(), til = $("kasse").getBoundingClientRect(), f = document.createElement("div");
    f.className = "flyr"; f.innerHTML = $("rydd-i").innerHTML; f.style.cssText = `left:${fra.left}px;top:${fra.top}px;width:${fra.width}px;height:${fra.height}px;--c:transparent`;
    if (!rolig()) { document.body.appendChild(f); f.animate([{ transform: "none" }, { transform: `translate(${(til.left - fra.left) * .6}px, -70px) rotate(120deg)`, offset: .5 }, { transform: `translate(${til.left + til.width / 2 - fra.left - fra.width / 2}px, ${til.top - fra.top + 10}px) scale(.4) rotate(280deg)` }], { duration: 520 }).onfinish = () => f.remove(); }
    $("rydd-i").innerHTML = IKON.svg(LEKER[antall % LEKER.length]);
  };
  klokkeNaa = nedtelling(min * 60000, (igjen, gaatt) => {
    if (!$("tid-kl")) return;
    $("tid-kl").textContent = mmss(igjen);
    const a = bane.getPointAtLength(len * gaatt), b = bane.getPointAtLength(Math.min(len, len * gaatt + 4)), v = gaatt > .99 ? -30 : Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    racer.setAttribute("transform", `translate(${a.x.toFixed(1)} ${(a.y - 8).toFixed(1)}) rotate(${v.toFixed(1)})${Math.abs(v) > 90 ? " scale(1 -1)" : ""} scale(.86)`);
    if (igjen < 30000 && !snart) { snart = true; $("lag").classList.add("snart"); si("Tretti sekunder igjen!"); if (sangNaa) { sangNaa.tempo(158); } }
  }, slutt);
  spillSang(RYDDESANG); si("Klar, ferdig, gå!");
}

/* ---------------- Kle på seg-kappløp ---------------- */
const INNEKLAER = ["truse", "sokker", "bukse", "genser"], UTEKLAER = ["jakke", "lue", "sko"];
function kleStart(kortId) {
  stoppAlt(); si("Kappløp mot skilpadda! Skal du være inne eller ute?");
  aapneLag("lag-velg", `<div class="velgmin"><h2>Kappløp mot skilpadda</h2><div class="minrad"><button type="button" class="minknapp" data-a="kleinne"><span class="mk-i">${IKON.svg("genser")}</span><b>Inne</b></button><button type="button" class="minknapp" data-a="kleute"><span class="mk-i">${IKON.svg("jakke")}</span><b>Ute</b></button></div></div>`);
  HANDLING.kleinne = () => kle(INNEKLAER, 4, kortId); HANDLING.kleute = () => kle([...INNEKLAER, ...UTEKLAER], 6, kortId);
}
function kle(plagg, min, kortId) {
  stoppAlt();
  const paa = new Set(); let framme = false;
  aapneLag("lag-kle", `<div class="tid-topp"><p class="tid-stor">Ta på ett og ett plagg</p></div>
    <div class="lopsbane"><div class="lop"><div class="loper" id="lop-du">${FIGUR.svg({ ...minFigur(), bakgrunn: "ingen" }, { uttrykk: "glad" })}</div></div><div class="lop"><div class="loper sk" id="lop-sk"><svg viewBox="-30 -34 66 42" aria-hidden="true">${FIGUR.dyrSvg("skilpadde")}</svg></div></div><div class="maal" aria-hidden="true"></div></div>
    <div class="plaggrad">${plagg.map(p => `<button type="button" class="plagg" data-a="plagg" data-id="${p}" aria-pressed="false" style="--c:${kortFarge(p)}">${IKON.svg(p)}<b>${{ truse: "Undertøy", lue: "Lue", jakke: "Jakke", sko: "Sko" }[p] || IKON.navn(p)}</b></button>`).join("")}</div>
    <div class="tid-bunn">${pauseKnapp}</div>`, stoppAlt);
  const du = $("lop-du"), sk = $("lop-sk");
  HANDLING.plagg = k => {
    const id = k.dataset.id;
    if (paa.has(id)) { paa.delete(id); PLING.tilbake(); } else { paa.add(id); PLING.ferdig(paa.size); si(k.textContent.trim()); }
    k.setAttribute("aria-pressed", paa.has(id));
    du.style.setProperty("--p", paa.size / plagg.length);
    if (paa.size === plagg.length) setTimeout(() => { if (lag && paa.size === plagg.length) ferdigTid(framme ? "Du er i mål!" : "Du vant!", framme ? "Skilpadda heier på deg." : "Du er klar, og skilpadda heier på deg.", "klaer", kortId); }, 900);
  };
  klokkeNaa = nedtelling(min * 60000, (igjen, gaatt) => sk.style.setProperty("--p", gaatt.toFixed(4)), () => { framme = true; si("Skilpadda er i mål. Nå venter den på deg."); if (sangNaa) sangNaa.stopp(); sangNaa = null; });
  spillSang({ ...RYDDESANG, tempo: 112 }); si("Klar, ferdig, gå!");
}

/* ---------------- Kaka som blir mindre ---------------- */
const KAKETING = [["sko", "Til vi går"], ["rydde", "Til vi rydder"], ["middag", "Til maten"], ["sove", "Til leggetid"], ["skjerm", "Til skjermen er slutt"], ["stjerne", "Til tiden er ute"]];
let kakeValg = 0;
function kakeStart() {
  stoppAlt(); si("Hvor lenge? Velg minutter.");
  velgMin("Hvor lenge?", [1, 2, 5, 10, 15], 5, m => kake(m), `<div class="kaketing">${KAKETING.map(([i, t], n) => `<button type="button" data-a="kaketing" data-n="${n}" aria-pressed="${n === kakeValg}" aria-label="${t}" data-si="${t}">${IKON.svg(i)}</button>`).join("")}</div><p id="kake-t">${KAKETING[kakeValg][1]}</p>`);
}
HANDLING.kaketing = k => { kakeValg = +k.dataset.n; document.querySelectorAll(".kaketing button").forEach((b, i) => b.setAttribute("aria-pressed", i === kakeValg)); $("kake-t").textContent = KAKETING[kakeValg][1]; };
function kake(min) {
  stoppAlt();
  const I = "#1d1a2f", [ikon, tekst] = KAKETING[kakeValg]; let sagt = false;
  const jb = Array.from({ length: 10 }, (_, i) => { const v = (i * 36 + 18) * Math.PI / 180, x = 200 + 104 * Math.sin(v), y = 200 - 104 * Math.cos(v); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="19" fill="#fff"/><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><path d="M-11 -4Q0 -11 11 -4Q10 7 0 14Q-10 7 -11 -4Z" fill="#ff4f3b"/><path d="M0 -5L-7 -10L-2 -9L0 -14L2 -9L7 -10Z" fill="#46a434" stroke-width="2.200"/><path d="M-5 1V1.500M4 0V.5M0 6V6.500" stroke="#fff3a8" stroke-width="2.600"/></g>`; }).join("");
  const strl = min <= 15 ? Array.from({ length: min }, (_, i) => { const v = i / min * 2 * Math.PI; return `<path d="M${(200 + 172 * Math.sin(v)).toFixed(1)} ${(200 - 172 * Math.cos(v)).toFixed(1)}L${(200 + 186 * Math.sin(v)).toFixed(1)} ${(200 - 186 * Math.cos(v)).toFixed(1)}"/>`; }).join("") : "";
  aapneLag("lag-kake", `<div class="tid-topp"><p class="tid-stor kaketopp"><span>${IKON.svg(ikon)}</span>${tekst}</p></div>
    <svg viewBox="0 0 400 400" class="kakesvg" role="img" aria-label="Tiden som er igjen"><defs><clipPath id="bit"><path id="bitvei" d="M0 0H400V400H0Z"/></clipPath></defs><g stroke="${I}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><circle cx="200" cy="200" r="192" fill="#eef4ff"/><circle cx="200" cy="200" r="164" fill="#fff" stroke="#c9d1e6" stroke-width="3"/>${strl}
      <g clip-path="url(#bit)"><circle cx="200" cy="200" r="150" fill="#ff8fc4"/><circle cx="200" cy="200" r="128" fill="#ffd3e8" stroke="#fff" stroke-width="7" stroke-dasharray="1 17"/><g stroke-width="3.500">${jb}</g><path d="M200 122V278M122 200H278M145 145L255 255M255 145L145 255" stroke="#fff" stroke-width="7"/><circle cx="200" cy="200" r="30" fill="#fff" stroke-width="4"/></g><path id="bitkant" d="" fill="none"/></g></svg>
    <div class="tid-bunn"><span class="tid-kl stor" id="tid-kl">${min}:00</span>${pauseKnapp}</div>`, stoppAlt);
  klokkeNaa = nedtelling(min * 60000, (igjen, gaatt) => {
    if (!$("tid-kl")) return;
    $("tid-kl").textContent = mmss(igjen);
    const v = Math.max(.0001, 1 - gaatt) * 2 * Math.PI, x = (200 - 260 * Math.sin(v)).toFixed(1), y = (200 - 260 * Math.cos(v)).toFixed(1), xk = (200 - 150 * Math.sin(v)).toFixed(1), yk = (200 - 150 * Math.cos(v)).toFixed(1), st = v > Math.PI ? 1 : 0;
    // Kaka spises med klokka: det som er igjen, ligger fra streken og fram til toppen.
    $("bitvei").setAttribute("d", gaatt < .0005 ? "M0 0H400V400H0Z" : `M200 200L${x} ${y}A260 260 0 ${st} 1 200 -60Z`);
    $("bitkant").setAttribute("d", gaatt < .0005 ? "M200 50A150 150 0 1 1 199.9 50Z" : `M200 200L${xk} ${yk}A150 150 0 ${st} 1 200 50Z`);
    if (igjen <= 60000 && min > 1 && !sagt) { sagt = true; tone(660, 0, .5, .12, "sine"); si("Ett minutt igjen."); }
  }, () => {
    stoppAlt(); PLING.klokke(); si("Nå er tiden ute.");
    const naa = { sko: "Nå går vi!", rydde: "Nå rydder vi!", middag: "Nå er det mat!", sove: "Nå er det leggetid.", skjerm: "Nå er skjermtiden slutt.", stjerne: "Tiden er ute." }[ikon];
    aapneLag("lag-slutt", `<div class="slutt"><div class="slutt-i">${IKON.svg(ikon)}</div><h2>${naa}</h2><button type="button" class="knapp" data-a="lukklag">Ok</button></div>`);
  });
}

/* ---------------- Pust med hvalen ---------------- */
function pust(kortId) {
  stoppAlt();
  const I = "#1d1a2f", RUNDER = 5; let runde = 0, tid = [], av = false;
  aapneLag("lag-pust", `<div class="tid-topp"><p class="tid-stor" id="pust-t">Klar?</p><p class="pust-n" id="pust-n">&nbsp;</p></div>
    <svg viewBox="0 0 640 420" class="hav"><g stroke="${I}" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round">
      <g id="hval" class="hval"><path class="sprut" d="M298 116Q298 60 250 62M298 116Q298 60 346 62M298 116V50" fill="none" stroke="#e8f8ff" stroke-width="11"/><path d="M130 250C130 160 220 112 320 124C410 134 452 190 456 232L506 180Q520 250 462 280C424 344 330 360 250 350C170 342 130 310 130 250Z" fill="#5ab0ff"/><path d="M142 290C220 320 340 324 430 296C400 344 320 356 250 350C194 344 152 324 142 290Z" fill="#dff1ff"/><path d="M200 318V342M240 324V348M280 326V350M320 324V350M360 318V342" stroke="#a9d4f5" stroke-width="3.500"/><circle cx="212" cy="232" r="9" fill="${I}" stroke="none"/><circle cx="215" cy="229" r="3" fill="#fff" stroke="none"/><path d="M160 266Q182 284 206 270" fill="none"/><ellipse cx="236" cy="258" rx="14" ry="8" fill="#ff9fbe" stroke="none"/><path d="M300 290Q318 340 352 334Q352 304 330 284Z" fill="#3f94e6"/></g>
      <path d="M-740 340Q-680 316 -620 340${Array.from({ length: 17 }, (_, i) => `T${-500 + i * 120} 340`).join("")}V1500H-740Z" fill="#2f86dc" fill-opacity=".85" class="an-bolge"/></g></svg>
    <div class="tid-bunn"><div class="prikker" id="prikker">${"<i></i>".repeat(RUNDER)}</div></div>`, () => { av = true; tid.forEach(clearTimeout); });
  const om = (ms, f) => tid.push(setTimeout(() => { if (!av && $("pust-t")) f(); }, ms));
  const tel = n => { for (let i = 0; i < n; i++) om(i * 1000, () => { $("pust-n").textContent = i + 1; }); };
  const puste = () => {
    const prikk = document.querySelectorAll("#prikker i");
    if (runde >= RUNDER) { ferdigPust(); return; }
    prikk.forEach((p, i) => p.className = i < runde ? "ok" : i === runde ? "naa" : "");
    $("pust-t").textContent = "Pust inn"; $("hval").setAttribute("class", "hval inn");
    if (runde < 2) si("Pust inn"); glid(196, 294, 4);
    tel(4);
    om(4000, () => { $("pust-t").textContent = "Pust ut"; $("hval").setAttribute("class", "hval ut"); if (runde < 2) si("Pust ut"); glid(294, 196, 6); tel(6); });
    om(10000, () => { runde++; tid = []; puste(); });
  };
  const ferdigPust = () => { tell("pust"); si("Så fint. Kjenn hvordan kroppen har det nå."); aapneLag("lag-pust slutt-rolig", `<div class="slutt"><div class="slutt-i">${IKON.svg("puste")}</div><h2>Så fint</h2><p>Kjenn hvordan kroppen har det nå.</p><div class="rad"><button type="button" class="knapp hvit" data-a="tidstart" data-id="pust">En gang til</button><button type="button" class="knapp" data-a="lukklag">Ferdig</button></div></div>`); if (kortId) gjorFerdig(kortId, null); };
  si("Pust sammen med hvalen."); om(2600, puste);
}
function glid(fra, til, s) {   // en myk tone som følger pusten
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
  o.type = "sine"; o.frequency.setValueAtTime(fra, t); o.frequency.linearRampToValueAtTime(til, t + s);
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.045, t + s * .4); g.gain.linearRampToValueAtTime(.0001, t + s);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + s + .05);
}

/* ---------------- Finn fem ting ---------------- */
const FEM = [[5, "Se etter 5 ting", "oye", "#d6ecff"], [4, "Kjenn på 4 ting", "haand", "#ffe6c9"], [3, "Hør etter 3 lyder", "ore", "#e2f7d6"], [2, "Lukt på 2 ting", "nese", "#ffe0ee"], [1, "Tenk på 1 du er glad i", "kos", "#efe4ff"]];
function femTing(steg) {
  stoppAlt();
  if (steg >= FEM.length) {
    tell("fem"); si("Bra! Nå er du her, og alt er i orden.");
    aapneLag("lag-slutt", `<div class="slutt"><div class="slutt-f">${FIGUR.svg(minFigur(), { uttrykk: "glad" })}</div><h2>Bra jobba!</h2><p>Kjenn at føttene står på gulvet.</p><button type="button" class="knapp" data-a="lukklag">Ferdig</button></div>`);
    return;
  }
  const [n, tekst, ikon, farge] = FEM[steg]; let gjort = 0;
  aapneLag("lag-fem", `<div class="fem" style="--c:${farge}"><div class="fem-i">${IKON.svg(ikon)}</div><h2>${tekst}</h2>${lesKnapp(tekst)}<div class="femrad">${Array.from({ length: n }, (_, i) => `<button type="button" class="femprikk" data-a="femprikk" aria-label="Fant en">${i + 1}</button>`).join("")}</div></div>`);
  si(tekst);
  HANDLING.femprikk = k => { if (k.classList.contains("ok")) return; k.classList.add("ok"); k.innerHTML = strek("hake", 34); PLING.ferdig(gjort); if (++gjort === n) setTimeout(() => { if (lag) femTing(steg + 1); }, 800); };
}

/* ---------------- Hvordan har du det? ---------------- */
// Det barnet velger her, lagres ikke noe sted.
const FOLELSER = [
  { id: "glad", navn: "Glad", f: "#ffd23f", t: "Så godt! Hva gjorde deg glad?", r: [["familie", "Fortell det til noen"], ["dans", "Dans en glad dans"], ["tegne", "Tegn det", "/tegnebrettet/"]] },
  { id: "stolt", navn: "Stolt", f: "#ffb347", t: "Du klarte noe! Det er bra.", r: [["familie", "Vis det til noen"], ["klem", "Gi deg selv en klem"], ["skrive", "Skriv hva du klarte"]] },
  { id: "spent", navn: "Spent", f: "#ff8fc4", t: "Det kan kile i magen når noe skal skje.", r: [["puste", "Pust med hvalen", "pust"], ["dans", "Hopp ti ganger"], ["familie", "Si hva som skal skje"]] },
  { id: "redd", navn: "Redd", f: "#c9b6ff", t: "Det er bra å si fra når du er redd.", r: [["klem", "Gå til en voksen du er trygg på"], ["puste", "Pust med hvalen", "pust"], ["oye", "Finn fem ting", "fem"]] },
  { id: "lei", navn: "Lei meg", f: "#8fc4ff", t: "Det er lov å være lei seg. Det er lov å gråte.", r: [["klem", "Be om en klem"], ["familie", "Snakk med en voksen"], ["kosedyr", "Kos med bamsen"]] },
  { id: "savn", navn: "Savner noen", f: "#8fe0e8", t: "Når vi savner noen, er det fordi vi er glad i dem.", r: [["ringe", "Spør om dere kan ringe"], ["tegne", "Tegn et bilde til dem", "/tegnebrettet/"], ["klem", "Be om en klem"]] },
  { id: "trott", navn: "Trøtt", f: "#cfd6e6", t: "Kroppen din vil ha en pause.", r: [["drikke", "Drikk litt vann"], ["rolig", "Legg deg litt"], ["bok", "Se i en bok"]] },
  { id: "sint", navn: "Sint", f: "#ff8a7a", t: "Alle blir sinte. Det går an å være sint uten å slå.", r: [["puste", "Pust med hvalen", "pust"], ["ute", "Løp eller hopp"], ["familie", "Si hvorfor du er sint"]] },
  { id: "rolig", navn: "Rolig", f: "#a8e6b0", t: "Det er godt å ha det rolig.", r: [["bok", "Les en bok"], ["musikk", "Hør på musikk"], ["tegne", "Tegn litt", "/tegnebrettet/"]] }
];
function fjesFol(id, x, y, q) {
  const I = "#1d1a2f", oy = (a, b) => `<circle cx="${a}" cy="${b}" r="3.600" fill="${I}" stroke="none"/>`, bue = (d, s = 3.500) => `<path d="${d}" fill="none" stroke-width="${s}"/>`;
  const D = {
    glad: oy(-9, -4) + oy(9, -4) + `<path d="M-12 5H12Q10 17 0 17T-12 5Z" fill="#7a1f3d" stroke-width="3"/>`,
    stolt: bue("M-14 -4Q-9 -10 -4 -4M4 -4Q9 -10 14 -4") + bue("M-10 6Q0 16 10 6") + `<path d="M0 -32L4 -24L13 -23L6 -17L8 -8L0 -13L-8 -8L-6 -17L-13 -23L-4 -24Z" transform="translate(-23 -8) scale(.6)" fill="#fff3a8" stroke-width="3"/>`,
    spent: `<circle cx="-9" cy="-4" r="6" fill="#fff" stroke-width="2.800"/><circle cx="9" cy="-4" r="6" fill="#fff" stroke-width="2.800"/>` + `<circle cx="-9" cy="-4" r="2.500" fill="${I}" stroke="none"/><circle cx="9" cy="-4" r="2.500" fill="${I}" stroke="none"/>` + bue("M-10 9L-5 13L0 9L5 13L10 9"),
    redd: bue("M-15 -13Q-9 -18 -4 -15M4 -15Q9 -18 15 -13", 3) + `<circle cx="-9" cy="-4" r="5.500" fill="#fff" stroke-width="2.800"/><circle cx="9" cy="-4" r="5.500" fill="#fff" stroke-width="2.800"/><circle cx="-9" cy="-3" r="2" fill="${I}" stroke="none"/><circle cx="9" cy="-3" r="2" fill="${I}" stroke="none"/><ellipse cx="0" cy="12" rx="5.500" ry="6.500" fill="#7a1f3d" stroke-width="3"/>`,
    lei: oy(-9, -3) + oy(9, -3) + bue("M-15 -9Q-10 -14 -5 -13M5 -13Q10 -14 15 -9", 3) + bue("M-8 13Q0 5 8 13") + `<path d="M13 2Q18 9 13 12Q8 9 13 2Z" fill="#5ab0ff" stroke-width="2.400"/>`,
    savn: bue("M-14 -4Q-9 1 -4 -4M4 -4Q9 1 14 -4") + bue("M-7 10Q0 6 7 10") + `<path d="M0 8C-11 0 -6 -9 0 -3C6 -9 11 0 0 8Z" transform="translate(21 -21)" fill="#ff5d8f" stroke-width="2.800"/>`,
    trott: bue("M-15 -3H-4M4 -3H15") + `<ellipse cx="0" cy="10" rx="6" ry="5" fill="#7a1f3d" stroke-width="3"/><text x="16" y="-12" font-size="15" font-weight="800" fill="${I}" stroke="none">z</text>`,
    sint: bue("M-16 -13L-4 -8M16 -13L4 -8", 4) + oy(-9, -2) + oy(9, -2) + bue("M-9 13Q0 5 9 13"),
    rolig: bue("M-15 -4Q-9 2 -4 -4M4 -4Q9 2 15 -4") + bue("M-8 7Q0 14 8 7")
  };
  return `<g transform="translate(${x} ${y}) scale(${q})" stroke="${I}" stroke-linecap="round" stroke-linejoin="round"><circle r="26" fill="#fff6dc" stroke-width="3.500"/>${D[id]}</g>`;
}
function folelser(valgt) {
  stoppAlt();
  const f = FOLELSER.find(x => x.id === valgt);
  if (!f) {
    const n = FOLELSER.length, P = (v, r) => [(250 + r * Math.sin(v)).toFixed(1), (250 - r * Math.cos(v)).toFixed(1)];
    si("Hvordan har du det?");
    aapneLag("lag-fol", `<div class="tid-topp"><p class="tid-stor">Hvordan har du det?</p></div><svg viewBox="0 0 500 500" class="hjul"><g stroke="#1d1a2f" stroke-width="5" stroke-linejoin="round">${FOLELSER.map((x, i) => {
      const a = (i - .5) / n * 2 * Math.PI, b = (i + .5) / n * 2 * Math.PI, m = i / n * 2 * Math.PI, p1 = P(a, 240), p2 = P(b, 240), q1 = P(a, 66), q2 = P(b, 66), side = [2, 3, 6, 7].includes(i), fj = P(m, side ? 164 : 158), tx = side ? [fj[0], (+fj[1] + 40).toFixed(1)] : P(m, 212);
      return `<g class="hbit" data-a="fol" data-id="${x.id}" role="button" tabindex="0" aria-label="${x.navn}"><path d="M${q1}L${p1}A240 240 0 0 1 ${p2}L${q2}A66 66 0 0 0 ${q1}Z" fill="${x.f}"/>${fjesFol(x.id, fj[0], fj[1], 1.150)}<text x="${tx[0]}" y="${(+tx[1] + 6).toFixed(1)}" text-anchor="middle">${x.navn.split(" ").map((o, j, l) => l.length > 1 ? `<tspan x="${tx[0]}" dy="${j ? 18 : -8}">${o}</tspan>` : o).join("")}</text></g>`;
    }).join("")}<circle cx="250" cy="250" r="66" fill="#fff"/></g><g transform="translate(203 196) scale(.47)">${FIGUR.svg(minFigur(), { storrelse: 200, uttrykk: "glad" }).replace("<svg ", '<svg x="0" y="0" height="240" ')}</g></svg>`);
    return;
  }
  si(f.navn + ". " + f.t);
  aapneLag("lag-fol", `<div class="folkort" style="--c:${f.f}"><div class="fol-f"><svg viewBox="-34 -34 68 68" aria-hidden="true">${fjesFol(f.id, 0, 0, 1)}</svg></div><h2>${f.navn}</h2><p>${f.t} ${lesKnapp(f.t + " " + f.r.map(x => x[1]).join(". "))}</p>
    <div class="folraad">${f.r.map(([i, t, til]) => til ? til[0] === "/" ? `<a href="${til}">${IKON.svg(i)}<b>${t}</b></a>` : `<button type="button" data-a="tidstart" data-id="${til}">${IKON.svg(i)}<b>${t}</b></button>` : `<button type="button" data-si="${t}">${IKON.svg(i)}<b>${t}</b></button>`).join("")}</div>
    <div class="rad"><button type="button" class="knapp hvit" data-a="tidstart" data-id="folelse">${strek("pil")} Hjulet</button><button type="button" class="knapp" data-a="lukklag">Ferdig</button></div></div>`);
}
HANDLING.fol = k => { PLING.trykk(); folelser(k.dataset.id); };
addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList && e.target.classList.contains("hbit")) folelser(e.target.dataset.id); });
