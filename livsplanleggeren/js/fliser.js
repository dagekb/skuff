/* ============================================================
   Flisene på dashbordet: flytt, fjern og legg til
   (eieren ba om det 27. desember 2026)

   state.innst.fliser = {
     av:    { <id>: true (fjernet) | false (lagt til) }   gjelder alle enhetene
     plass: { "1": [id …], "2": [id …], "3": { topp, kol: [[id …] …], bunn }, "4": …, "5": … }
   }
   Plasseringen lagres for hvert antall spalter (1 mobil, 2 stående iPad,
   3 liggende iPad og PC, 4 og 5 brede skjermer), for det som passer på en
   mobil, passer ikke på en PC. Brede fliser står over eller under spaltene.

   En ny flis: legg den i FLISER, i STANDARD for hvert antall spalter, og
   lag innholdet i kort{} i visDashbord() eller i EKSTRA under.
   ============================================================ */
"use strict";

// id -> [ikon, navn, når den vises (bare hvis den kan være tom)]
const FLISER = {
  vaner: ["🌿", "Dagens vaner"], uke7: ["⭕", "Uken i ringer"], dagen: ["🗓️", "Dagen"], sjekk: ["📋", "Sjekklister", "Vises når du har en liste i gang."],
  rutiner: ["🌅", "Rutiner", "Vises når du ikke har laget rutiner ennå. Ellers står de sammen med vanene."], kveld: ["🌙", "Avslutt dagen", "Vises om kvelden."], vann: ["💧", "Vann"],
  sovnvann: ["📊", "Søvn og vann i uken"], bevegelse: ["👟", "Bevegelse"], rekker: ["🏅", "Dager uten"], hode: ["🧠", "Hodet"], reise: ["🧳", "Reise", "Vises fra tre dager før du reiser."],
  husk: ["🔔", "Husk", "Vises når det er noe å huske."], uken: ["📆", "De neste sju dagene"], mal: ["🎯", "Mål"], matpenger: ["🍽️", "Mat og penger"], overlev: ["👋", "Overlevering", "Vises når barnet snart kommer eller drar."],
  topp: ["☀️", "Slik er dagen"], frem: ["📈", "Dagen i tall"], vaer: ["🌤️", "Været"], sovn: ["😴", "Søvn"], aar: ["✨", "Året i prikker"],
  klokke: ["🕐", "Stor klokke"], avtaler: ["📌", "Kommende avtaler"], maaned: ["📅", "Måneden"], notat: ["📝", "Notat"], snarvei: ["🔗", "Snarveier"]
};
const BREDE = ["vaner", "uke7", "aar"];                                       // hele bredden
const FRA_START_AV = ["klokke", "avtaler", "maaned", "notat", "snarvei"];     // legges til av den som vil
const FLAT = "vaner uke7 klokke reise husk notat dagen sjekk rutiner overlev topp frem vaer kveld avtaler vann sovn sovnvann bevegelse uken maaned hode mal matpenger rekker snarvei aar".split(" ");
const spaltene = (...l) => ({ topp: ["vaner", "uke7"], kol: l.map(s => s.split(" ")), bunn: ["aar"] });
const STANDARD = {
  1: FLAT, 2: FLAT,
  3: spaltene("notat dagen sjekk rutiner kveld vann sovnvann bevegelse rekker hode", "reise husk avtaler uken mal matpenger snarvei", "klokke overlev topp frem vaer sovn maaned"),
  4: spaltene("notat dagen sjekk rutiner kveld vann sovnvann rekker", "reise husk avtaler uken mal", "overlev topp frem sovn hode maaned", "klokke vaer matpenger bevegelse snarvei"),
  5: spaltene("notat dagen sjekk rutiner kveld vann hode", "reise husk avtaler uken rekker", "overlev topp frem bevegelse maaned", "klokke vaer matpenger", "sovn sovnvann mal snarvei")
};
const FLISBREDDER = [700, 1000, 1700, 2300].map(b => matchMedia(`(min-width: ${b}px)`));
function antallSpalter() { return 1 + FLISBREDDER.filter(m => m.matches).length; }
FLISBREDDER.forEach(m => m.addEventListener("change", () => { flisDra = null; if (document.querySelector("#app .db")) render(); }));

let flisRed = false, flisDra = null, flisBlink = "";

/* ---------------- Lagring ---------------- */
function sikreFliser(st) {
  const f = st.innst.fliser, ny = { av: {}, plass: {} }, liste = l => (Array.isArray(l) ? l : []).filter(id => FLISER[id]);
  if (f && typeof f === "object") {
    for (const id in FLISER) if (f.av && typeof f.av[id] === "boolean") ny.av[id] = f.av[id];
    for (const n in STANDARD) {
      const p = f.plass && f.plass[n]; if (!p) continue;
      if (n < 3) { if (Array.isArray(p)) ny.plass[n] = liste(p); }
      else if (Array.isArray(p.kol)) ny.plass[n] = { topp: liste(p.topp), kol: p.kol.slice(0, +n).map(liste), bunn: liste(p.bunn) };
    }
  }
  st.innst.fliser = ny;
  if (typeof st.notat !== "string") st.notat = "";
  st.notat = st.notat.slice(0, 4000);
  return st;
}
const migrerUtenFliser = migrer;
migrer = st => sikreFliser(migrerUtenFliser(st));
sikreFliser(state);
function flisPaa(id) { const a = state.innst.fliser.av[id]; return a === undefined ? !FRA_START_AV.includes(id) : !a; }
// Plasseringen for n spalter, der hver flis står nøyaktig én gang. Nye fliser havner der de står i standardoppsettet.
function flisPlass(n) {
  const s = STANDARD[n], p = state.innst.fliser.plass[n];
  if (!p) return n < 3 ? s.slice() : { topp: s.topp.slice(), kol: s.kol.map(k => k.slice()), bunn: s.bunn.slice() };
  const sett = new Set(), rydd = (l, ok) => l.filter(id => ok(id) && !sett.has(id) && sett.add(id));
  const inn = (liste, std) => std.forEach((id, i) => { if (sett.has(id)) return; sett.add(id); const etter = std.slice(0, i).reverse().find(x => liste.includes(x)); liste.splice(etter ? liste.indexOf(etter) + 1 : 0, 0, id); });
  if (n < 3) { const l = rydd(p, () => true); inn(l, s); return l; }
  const bred = id => BREDE.includes(id), smal = id => !bred(id);
  const ut = { topp: rydd(p.topp, bred), kol: s.kol.map((_, i) => rydd(p.kol[i] || [], smal)), bunn: rydd(p.bunn, bred) };
  inn(ut.topp, s.topp); inn(ut.bunn, s.bunn); s.kol.forEach((k, i) => inn(ut.kol[i], k));
  return ut;
}
function flisLagre(n, plass) { state.innst.fliser.plass[n] = plass; lagre(); }

/* ---------------- De nye flisene ---------------- */
const SNARVEIER = [["🛒", "Handleliste", "/matplan/?fane=handleliste"], ["🍽️", "Matplan", "/matplan/"], ["🏷️", "Tilbud", "/tilbud/"], ["💰", "Penger", "/pengeplan/"], ["✅", "Oppgaver", "#oppgaver"], ["📅", "Kalender", "#kalender"], ["🎁", "Ønskeliste", "https://onskeliste.skuff.no/"], ["🏠", "skuff.no", "/"]];
const EKSTRA = {
  klokke: () => `<p class="fl-klokke" data-klokke>${klokke()}</p><p class="fl-dato">${stor(UKEDAG[iDag().getDay()])} ${iDag().getDate()}. ${MAANED[iDag().getMonth()]} · uke ${ukeNokkel(iDag()).slice(-2)}</p>`,
  avtaler: () => {
    const l = [];
    for (let i = 0; i < 60 && l.length < 8; i++) { const d = pluss(iDag(), i); avtalerFor(d).forEach(a => l.push([d, i, a])); }
    return `<h3 class="db-tittel">Kommende avtaler <button type="button" class="db-lenke" data-a="nyAvtale" data-dato="${iso(iDag())}">+ Ny</button></h3>
      ${l.length ? `<ul class="fl-avt">${l.slice(0, 8).map(([d, i, a]) => `<li><time datetime="${iso(d)}"><b>${d.getDate()}.</b><small>${MAANED[d.getMonth()].slice(0, 3)}</small></time><span>${avtaleLinje(a, d)}<small>${stor(i < 2 ? dagTekst(d) : `${UKEDAG[d.getDay()]}, om ${i} dager`)}</small></span></li>`).join("")}</ul>` : `<p class="db-liten">Ingen avtaler de neste to månedene.</p>`}`;
  },
  maaned: () => {
    const naa = iDag(), forste = new Date(naa.getFullYear(), naa.getMonth(), 1, 12), start = mandagFor(forste), antall = Math.ceil(((forste.getDay() + 6) % 7 + new Date(naa.getFullYear(), naa.getMonth() + 1, 0).getDate()) / 7) * 7;
    return `<h3 class="db-tittel">${stor(MAANED[naa.getMonth()])} <button type="button" class="db-lenke" data-a="fane" data-fane="kalender">Kalender →</button></h3>
      <div class="fl-mnd">${["M", "T", "O", "T", "F", "L", "S"].map(x => `<b aria-hidden="true">${x}</b>`).join("")}${Array.from({ length: antall }, (_, i) => {
        const d = pluss(start, i), st = LIVSPLAN.status(d, state), n = avtalerFor(d).length, om = [st.barn ? barnNavn() : "", st.borte ? "borte" : "", st.besok ? "besøk" : "", n ? `${n} ${n === 1 ? "avtale" : "avtaler"}` : ""].filter(Boolean).join(", ");
        return `<span class="${d.getMonth() !== naa.getMonth() ? "ute" : ""} ${st.borte ? "borte" : st.besok ? "besok" : st.barn ? "barn" : ""} ${iso(d) === iso(naa) ? "idag" : ""}" title="${kortDato(d)}${om ? ": " + esc(om) : ""}">${d.getDate()}${n ? "<i></i>" : ""}</span>`;
      }).join("")}</div>`;
  },
  notat: () => `<h3 class="db-tittel"><label for="fl-notat">Notat</label></h3><textarea id="fl-notat" class="fl-notat" data-c="flisNotat" maxlength="4000" rows="5" placeholder="Skriv noe du vil ha foran deg …">${esc(state.notat)}</textarea>`,
  snarvei: () => `<h3 class="db-tittel">Snarveier</h3><div class="fl-snar">${SNARVEIER.map(([ikon, navn, til]) => `<a href="${til}"><span aria-hidden="true">${ikon}</span>${navn}</a>`).join("")}</div>`
};
let notatVent = 0;
document.addEventListener("input", e => { if (e.target.id !== "fl-notat") return; state.notat = e.target.value; clearTimeout(notatVent); notatVent = setTimeout(() => { notatVent = 0; lagre(); }, 900); });
// Tegnes siden mens man skriver i notatet (endringer fra en annen enhet, skjermen snus), beholdes teksten og markøren.
let notatTegnes = false;
const renderUtenNotat = render;
render = function () {
  const a = document.activeElement, sel = a && a.id === "fl-notat" && !flisDra ? [a.selectionStart, a.selectionEnd] : null;
  if (!sel) return renderUtenNotat();
  if (a.value !== state.notat && notatVent) state.notat = a.value;
  notatTegnes = true;
  try { renderUtenNotat(); } finally { notatTegnes = false; }
  const ny = document.getElementById("fl-notat"); if (ny) { ny.focus({ preventScroll: true }); ny.setSelectionRange(...sel); }
};
ENDRING.flisNotat = el => { if (!notatTegnes) { clearTimeout(notatVent); notatVent = 0; state.notat = el.value; lagre(); } return true; };   // true: ikke tegn på nytt

/* ---------------- Tegning ---------------- */
// kort: id -> ferdig html (tom når det ikke er noe å vise)
function flisTegn(kort) {
  const n = antallSpalter(), p = flisPlass(n), l = n < 3 ? p : [...p.topp, ...p.kol.flat(), ...p.bunn];
  const vis = id => flisPaa(id) ? flisRed ? flisRamme(id, kort[id], n) : kort[id] || "" : "";
  const alle = ids => ids.map(vis).join("");
  if (flisRed) {
    const sone = (navn, ids) => `<div class="flis-sone ${navn === "topp" || navn === "bunn" ? "bred" : "db-kol"}" data-sone="${navn}">${alle(ids)}</div>`;
    return { antall: n, html: flisPanel(l) + (n < 3 ? alle(p) : sone("topp", p.topp) + p.kol.map((k, i) => sone(i, k)).join("") + sone("bunn", p.bunn)) + flisLinje() };
  }
  if (n < 3) return { antall: n, html: alle(p) };
  // Tomme spalter tar ikke plass
  const kol = p.kol.map(alle).filter(Boolean);
  return { antall: Math.max(1, kol.length), html: alle(p.topp) + kol.map(k => `<div class="db-kol">${k}</div>`).join("") + alle(p.bunn) };
}
const FLISPIL = { opp: "M12 19V5M6 11l6-6 6 6", ned: "M12 5v14M6 13l6 6 6-6", venstre: "M19 12H5M11 6l-6 6 6 6", hoyre: "M5 12h14M13 6l6 6-6 6", vekk: "M6 6l12 12M18 6L6 18" };
const flisTegnet = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${FLISPIL[k]}"/></svg>`;
function flisRamme(id, html, n) {
  const [ikon, navn, naar] = FLISER[id], bred = BREDE.includes(id);
  const kn = (hva, tekst) => `<button type="button" data-a="flisFlytt" data-id="${id}" data-vei="${hva}" aria-label="Flytt ${esc(navn)} ${tekst}" title="Flytt ${tekst}">${flisTegnet(hva)}</button>`;
  return `<div class="flis ${bred ? "flis-bred" : ""} ${flisBlink === id ? "blink" : ""}" data-flis="${id}">
    <div class="flis-topp"><span class="flis-tak" aria-hidden="true">⠿</span><b>${ikon}&nbsp;${navn}</b>
      <span class="flis-kn">${kn("opp", "opp")}${kn("ned", "ned")}${n > 2 && !bred ? kn("venstre", "til venstre") + kn("hoyre", "til høyre") : ""}<button type="button" class="vekk" data-a="flisVekk" data-id="${id}" aria-label="Fjern ${esc(navn)}" title="Fjern">${flisTegnet("vekk")}</button></span></div>
    <div class="flis-inni" inert aria-hidden="true">${html || `<p class="db-liten">${naar || "Ingenting å vise akkurat nå."}</p>`}</div></div>`;
}
function flisPanel() {
  const av = Object.keys(FLISER).filter(id => !flisPaa(id));
  return `<section class="db-kort flis-panel" aria-label="Endre flisene"><h3 class="db-tittel">Endre flisene</h3>
    <p class="db-liten">Dra flisene dit du vil, eller bruk pilene. ✕ fjerner en flis. Det du fjerner eller legger til, gjelder på alle enhetene dine. Plasseringen lagres for hver skjermstørrelse, så mobilen, iPaden og PC-en kan se ulike ut.</p>
    <h4>Legg til</h4>
    ${av.length ? `<div class="flis-valg">${av.map(id => `<button type="button" data-a="flisTil" data-id="${id}"><span aria-hidden="true">＋</span> ${FLISER[id][0]} ${FLISER[id][1]}</button>`).join("")}</div>` : `<p class="db-liten">Alle flisene er på dashbordet.</p>`}</section>`;
}
function flisLinje() { return `<div class="flis-linje"><button type="button" class="db-knapp" data-a="flisStandard">Standardoppsett</button><button type="button" class="db-knapp valgt" data-a="flisFerdig">Ferdig</button></div>`; }

/* ---------------- Handlinger ---------------- */
HANDLING.flisRed = () => { flisRed = true; if (aktivFane !== "idag") { byttFane("idag"); return; } render(); const p = document.querySelector(".flis-panel"); if (p) p.scrollIntoView({ block: "start", behavior: "smooth" }); };
HANDLING.flisFerdig = () => { flisRed = false; render(); window.scrollTo(0, 0); };
HANDLING.flisStandard = () => {
  if (!confirm("Sette flisene tilbake slik de var fra starten, på alle enhetene dine?")) return;
  state.innst.fliser = { av: {}, plass: {} }; lagre(); render(); visToast("Flisene er satt tilbake.");
};
HANDLING.flisVekk = b => {
  const id = b.dataset.id, neste = b.closest(".flis").nextElementSibling;
  state.innst.fliser.av[id] = true; lagre(); render(); visToast(`${FLISER[id][1]} er fjernet. Du finner den under «Legg til».`);
  const f = neste && neste.dataset.flis && document.querySelector(`[data-flis="${neste.dataset.flis}"] .vekk`); if (f) f.focus({ preventScroll: true });
};
HANDLING.flisTil = b => {
  const id = b.dataset.id;
  state.innst.fliser.av[id] = false; flisBlink = id; lagre(); render(); flisBlink = "";
  const el = document.querySelector(`[data-flis="${id}"]`); if (el) el.scrollIntoView({ block: "center", behavior: "smooth" });
};
HANDLING.flisFlytt = b => {
  const { id, vei } = b.dataset, n = antallSpalter(), p = flisPlass(n), synlig = l => l.filter(flisPaa);
  const bytt = (l, d) => { const s = synlig(l), nabo = s[s.indexOf(id) + d]; if (!nabo) return false; l.splice(l.indexOf(id), 1); l.splice(l.indexOf(nabo) + (d > 0 ? 1 : 0), 0, id); return true; };
  const d = vei === "opp" ? -1 : 1;
  if (n < 3) { if (!bytt(p, d)) return; }
  else if (BREDE.includes(id)) {
    const fra = p.topp.includes(id) ? "topp" : "bunn";
    if (!bytt(p[fra], d)) { if ((fra === "topp") !== (d > 0)) return; p[fra].splice(p[fra].indexOf(id), 1); if (fra === "topp") p.bunn.unshift(id); else p.topp.push(id); }
  } else {
    const i = p.kol.findIndex(k => k.includes(id));
    if (vei === "opp" || vei === "ned") { if (!bytt(p.kol[i], d)) return; }
    else {
      const j = i + (vei === "hoyre" ? 1 : -1); if (!p.kol[j]) return;
      const nr = synlig(p.kol[i]).indexOf(id), foran = synlig(p.kol[j])[nr];
      p.kol[i].splice(p.kol[i].indexOf(id), 1); p.kol[j].splice(foran ? p.kol[j].indexOf(foran) : p.kol[j].length, 0, id);
    }
  }
  flisLagre(n, p); render();
  const el = document.querySelector(`[data-flis="${id}"]`); if (!el) return;
  el.querySelector(`[data-vei="${vei}"]`).focus({ preventScroll: true }); el.scrollIntoView({ block: "nearest" });
};
window.addEventListener("hashchange", () => { if ((location.hash || "#idag") !== "#idag") flisRed = false; }, true);
document.addEventListener("keydown", e => { if (e.key !== "Escape" || !flisRed) return; if (flisDra) flisSlipp(true); else HANDLING.flisFerdig(); });

/* ---------------- Dra og slipp ----------------
   Musen kan dra hele flisen. Fingeren og pennen drar i linjen øverst, så siden fortsatt kan rulles. */
document.addEventListener("pointerdown", e => {
  if (!flisRed || flisDra || e.button) return;
  const flis = e.target.closest(".flis"); if (!flis || e.target.closest("button") || (e.pointerType !== "mouse" && !e.target.closest(".flis-topp"))) return;
  e.preventDefault();
  const r = flis.getBoundingClientRect(), kopi = flis.cloneNode(true);
  kopi.classList.add("flis-kopi"); kopi.removeAttribute("data-flis"); kopi.setAttribute("aria-hidden", "true"); Object.assign(kopi.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px" });
  document.querySelector("#app .db").appendChild(kopi); flis.classList.add("dras");
  flisDra = { flis, kopi, peker: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, bred: flis.classList.contains("flis-bred"), n: antallSpalter() };
  try { flis.closest(".db").setPointerCapture(e.pointerId); } catch (x) {}   // ikke på flisen: den flyttes i siden mens den dras
  requestAnimationFrame(flisSteg);
});
document.addEventListener("pointermove", e => { if (flisDra && e.pointerId === flisDra.peker) { flisDra.x = e.clientX; flisDra.y = e.clientY; } });
document.addEventListener("pointerup", e => { if (flisDra && e.pointerId === flisDra.peker) { flisDra.x = e.clientX; flisDra.y = e.clientY; flisLegg(); flisSlipp(false); } });
document.addEventListener("pointercancel", e => { if (flisDra && e.pointerId === flisDra.peker) flisSlipp(true); });
function flisSteg() {
  const d = flisDra; if (!d) return;
  d.kopi.style.transform = `translate(${d.x - d.x0}px, ${d.y - d.y0}px) rotate(.6deg)`;
  // Nær kanten ruller siden av seg selv
  const kant = 90, ned = innerHeight - 130, fart = d.y < kant ? (d.y - kant) / 6 : d.y > ned ? (d.y - ned) / 7 : 0;
  if (fart) window.scrollBy(0, Math.max(-16, Math.min(16, fart)));
  flisLegg(); requestAnimationFrame(flisSteg);
}
function flisLegg() {
  const { flis, x, y, bred, n } = flisDra, inn = (sone, foer) => { if (flis.parentNode !== sone || (flis.nextElementSibling !== foer && foer !== flis)) sone.insertBefore(flis, foer); };
  const under = sone => [...sone.children].filter(k => k.dataset.flis && k !== flis);
  const foerst = sone => under(sone).find(k => { const r = k.getBoundingClientRect(); return y < r.top + r.height / 2; }) || null;
  if (n > 2) {
    const soner = [...document.querySelectorAll(bred ? ".flis-sone.bred" : ".flis-sone.db-kol")], avstand = s => { const r = s.getBoundingClientRect(); return bred ? Math.abs(y - Math.max(r.top, Math.min(r.bottom, y))) : Math.abs(x - (r.left + r.width / 2)); };
    const sone = soner.reduce((a, b) => avstand(b) < avstand(a) ? b : a);
    return inn(sone, foerst(sone));
  }
  const sone = flis.parentNode, slutt = sone.querySelector(".flis-linje");
  if (n === 1) return inn(sone, foerst(sone) || slutt);
  // To spalter: flisen man er over, avgjør
  const over = under(sone).find(k => { const r = k.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }); if (!over) return;
  const r = over.getBoundingClientRect(), hel = r.width > innerWidth * .6;
  inn(sone, (hel ? y < r.top + r.height / 2 : x < r.left + r.width / 2) ? over : over.nextElementSibling);
}
function flisSlipp(avbryt) {
  const { flis, n } = flisDra, id = flis.dataset.flis;
  flisDra = null;
  if (!avbryt) {
    const p = flisPlass(n), ids = s => [...s.children].map(k => k.dataset.flis).filter(Boolean);
    // De fjernede flisene er ikke på skjermen, men beholder plassen etter naboen sin
    const flett = (gammel, ny, fri) => { const ut = ny.slice(); gammel.forEach((g, i) => { if (flisPaa(g) || (fri && !fri(g))) return; const etter = gammel.slice(0, i).reverse().find(q => ut.includes(q)); ut.splice(etter ? ut.indexOf(etter) + 1 : 0, 0, g); }); return ut; };
    if (n < 3) flisLagre(n, flett(p, ids(flis.parentNode)));
    else { const s = k => ids(document.querySelector(`.flis-sone[data-sone="${k}"]`)); flisLagre(n, { topp: flett(p.topp, s("topp")), kol: p.kol.map((k, i) => flett(k, s(i))), bunn: flett(p.bunn, s("bunn")) }); }
    flisBlink = id;
  }
  render(); flisBlink = "";
}
