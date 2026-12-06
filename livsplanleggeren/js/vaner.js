/* ============================================================
   Mål og vaner

   Vaner: små ting man vil gjøre et visst antall ganger i uken (gå
   tur, lese, trene). Man krysser av på «I dag», og ser hvor mange
   uker på rad man har nådd målet.

   Mål: noe man jobber mot over tid. Et sparemål følger av seg selv
   med det Pengeplanleggeren finner under «Sparing» hver måned, og
   viser når man når målet med samme tempo. Andre mål oppdateres
   for hånd (f.eks. «Gå 300 km i år»).
   ============================================================ */

const VANE_FORSLAG = [
  ["🚶", "Gå en tur", 5], ["💪", "Trene", 3], ["📖", "Lese", 5], ["😴", "Legge meg før kl. 23", 5],
  ["🥗", "Lage middag fra bunnen", 4], ["📵", "Kveld uten skjerm", 2], ["📞", "Ringe noen jeg er glad i", 1], ["🧘", "Ti minutter for meg selv", 5]
];
const MAL_FORSLAG = [
  ["🛟", "Buffer på konto", "sparing", 30000, "kr"], ["✈️", "Sommerferie", "sparing", 20000, "kr"],
  ["🚶", "Gå 300 km i år", "manuell", 300, "km"], ["📚", "Lese 12 bøker i år", "manuell", 12, "bøker"]
];

/* ---------------- Vaner ---------------- */

function ukeDager(d) { const m = mandagFor(d); return Array.from({ length: 7 }, (_, i) => iso(pluss(m, i))); }
function vaneUke(v, d) { const u = new Set(ukeDager(d)); return v.logg.filter(x => u.has(x)).length; }
// Uker på rad med målet nådd. Denne uken teller bare når målet er nådd.
function vaneRekke(v) {
  let n = 0, d = iDag();
  if (vaneUke(v, d) >= v.maal) n++;
  for (let i = 1; i < 60; i++) { if (vaneUke(v, pluss(d, -7 * i)) >= v.maal) n++; else break; }
  return n;
}
function vaneKnapp(v) {
  const idag = iso(iDag()), gjort = v.logg.includes(idag), uke = vaneUke(v, iDag()), rekke = vaneRekke(v);
  return `<li class="vane ${gjort ? "gjort" : ""}">
    <button type="button" class="vane-knapp" data-a="vane" data-id="${v.id}" aria-pressed="${gjort}" aria-label="${esc(v.navn)}${gjort ? ", gjort i dag" : ""}">${esc(v.ikon || "⭐")}</button>
    <div class="o-tekst"><b>${esc(v.navn)}</b><small>${uke} av ${v.maal} denne uken${uke >= v.maal ? " ✓" : ""}${rekke > 1 ? ` · 🔥 ${rekke} uker på rad` : ""}</small></div>
  </li>`;
}

// Kortet på «I dag»
function vaneKort() {
  if (!state.vaner.length) return "";
  return `<section class="kort vaner"><h2>🌱 Vaner <button type="button" class="lenkeknapp hoyre-lenke" data-a="fane" data-fane="mal">Alle →</button></h2>
    <ul class="vaneliste">${state.vaner.map(vaneKnapp).join("")}</ul></section>`;
}

HANDLING.vane = b => {
  const v = state.vaner.find(x => x.id === b.dataset.id), idag = iso(iDag());
  if (!v) return;
  const n = v.logg.indexOf(idag);
  if (n >= 0) v.logg.splice(n, 1);
  else {
    v.logg.push(idag);
    v.logg = v.logg.slice(-200);
    if (vaneUke(v, iDag()) === v.maal) visToast(`${v.ikon} Ukesmålet er nådd. Bra!`);
  }
  lagre(); render();
};

/* ---------------- Mål ---------------- */

const mndNaa = () => mndKey(iDag());
// Framgang for et mål: { har, snittMnd (for sparing), mndIgjen }
function malFramgang(m) {
  if (m.type !== "sparing") return { har: +m.framgang || 0 };
  let har = +m.framgang || 0, mnder = [];
  if (typeof PENGER !== "undefined" && PENGER.les()) {
    mnder = PENGER.mnder().filter(k => k >= m.start);
    har += mnder.reduce((s, k) => s + Math.max(0, (PENGER.mnd(k) || {}).sparing || 0), 0);
  }
  const siste = mnder.slice(-3);
  const snittMnd = siste.length ? siste.reduce((s, k) => s + Math.max(0, (PENGER.mnd(k) || {}).sparing || 0), 0) / siste.length : 0;
  return { har, snittMnd, mndIgjen: snittMnd > 0 ? Math.ceil(Math.max(0, m.belop - har) / snittMnd) : null, kobla: typeof PENGER !== "undefined" && !!PENGER.les() };
}
function tallTekst(n, enhet) { return enhet === "kr" ? kr(n) : (Math.round(n * 10) / 10).toLocaleString("nb-NO") + " " + esc(enhet || ""); }
function malLinje(m, full) {
  const f = malFramgang(m), andel = m.belop > 0 ? Math.min(1, f.har / m.belop) : 0, idag = iDag();
  let under = `${tallTekst(f.har, m.enhet)} av ${tallTekst(m.belop, m.enhet)}`;
  if (andel >= 1) under += " · 🎉 Nådd!";
  else if (m.type === "sparing" && f.mndIgjen) {
    const naar = new Date(idag.getFullYear(), idag.getMonth() + f.mndIgjen, 1);
    under += ` · med ${kr(f.snittMnd)} i måneden er du der i ${MAANED[naar.getMonth()]} ${naar.getFullYear()}`;
  }
  if (m.frist && andel < 1) {
    const dager = LIVSPLAN.dagerMellom(idag, fraIso(m.frist));
    if (dager > 0) {
      const mnd = dager / 30.4, rest = m.belop - f.har;
      under += mnd <= 1.5 ? ` · ${tallTekst(rest, m.enhet)} igjen innen ${datoTekst(fraIso(m.frist))}`
        : ` · ${tallTekst(rest / mnd, m.enhet)} i måneden for å nå det innen ${datoTekst(fraIso(m.frist))}`;
    } else under += ` · <span class="rod">fristen var ${datoTekst(fraIso(m.frist))}</span>`;
  }
  return `<li class="mal">
    <div class="mal-topp"><span class="mal-ikon">${esc(m.ikon || "🎯")}</span><b>${esc(m.tittel)}</b><span class="mal-pst">${Math.round(andel * 100)} %</span></div>
    <div class="stolpe" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(andel * 100)}"><i style="width:${(andel * 100).toFixed(1)}%"></i></div>
    <small class="svak">${under}</small>
    ${full ? `<div class="h-knapper">
      ${m.type === "manuell" ? `<form class="framgang" data-id="${m.id}"><input class="felt" name="n" inputmode="decimal" placeholder="+ legg til" aria-label="Legg til framgang"><button class="knapp liten-knapp" type="submit">Legg til</button></form>`
        : f.kobla ? `<span class="svak liten">Følger «Sparing» i Pengeplanleggeren fra ${MAANED[+m.start.slice(5) - 1]} ${m.start.slice(0, 4)}.</span>` : `<a class="liten" href="/pengeplan/">Legg inn bankfilene, så følger målet sparingen din.</a>`}
      <button type="button" class="ikon" data-a="malSlett" data-id="${m.id}" aria-label="Slett målet">🗑️</button>
    </div>` : ""}
  </li>`;
}
function malKort() {
  const aktive = state.mal.filter(m => malFramgang(m).har < m.belop);
  if (!aktive.length) return "";
  return `<section class="kort"><h2>🎯 Mål <button type="button" class="lenkeknapp hoyre-lenke" data-a="fane" data-fane="mal">Alle →</button></h2>
    <ul class="malliste">${aktive.slice(0, 3).map(m => malLinje(m, false)).join("")}</ul></section>`;
}

/* ---------------- Fane: Mål og vaner ---------------- */

let malType = "sparing";
function visMal() {
  const idag = iDag(), dager = Array.from({ length: 14 }, (_, i) => pluss(idag, i - 13));
  const brukte = new Set(state.vaner.map(v => v.navn.toLowerCase()));
  let html = `<section class="kort"><h2>🌱 Vaner</h2>`;
  if (state.vaner.length) {
    html += `<ul class="vaneliste">${state.vaner.map(v => `
      ${vaneKnapp(v)}
      <li class="vane-hist"><div class="prikker" aria-label="De siste 14 dagene">${dager.map(d => `<i class="${v.logg.includes(iso(d)) ? "paa" : ""} ${d.getDay() === 1 ? "mandag" : ""}" title="${UKEDAG_KORT[d.getDay()]} ${kortDato(d)}"></i>`).join("")}</div>
        <button type="button" class="ikon" data-a="vaneSlett" data-id="${v.id}" aria-label="Slett vanen">🗑️</button></li>`).join("")}</ul>`;
  } else html += `<p class="svak">Små ting du vil gjøre jevnlig. Kryss av på «I dag», så ser du hvor mange uker på rad du klarer det.</p>`;
  html += `<form id="vaneskjema" class="vaneskjema" autocomplete="off">
      <input class="felt ikonfelt" name="ikon" maxlength="4" value="⭐" aria-label="Ikon">
      <input class="felt" name="navn" maxlength="50" required placeholder="Ny vane, f.eks. «Gå en tur»">
      <select class="felt" name="maal" aria-label="Ganger per uke">${[1, 2, 3, 4, 5, 6, 7].map(n => `<option value="${n}" ${n === 3 ? "selected" : ""}>${n === 7 ? "Hver dag" : n + " i uken"}</option>`).join("")}</select>
      <button type="submit" class="knapp primar">Legg til</button>
    </form>
    <div class="forslag">${VANE_FORSLAG.filter(([, n]) => !brukte.has(n.toLowerCase())).slice(0, 6).map(([i, n, m]) =>
      `<button type="button" data-a="vaneForslag" data-ikon="${i}" data-navn="${esc(n)}" data-maal="${m}">+ ${i} ${esc(n)}</button>`).join("")}</div>
  </section>`;

  html += `<section class="kort"><h2>🎯 Mål</h2>`;
  html += state.mal.length ? `<ul class="malliste">${state.mal.map(m => malLinje(m, true)).join("")}</ul>`
    : `<p class="svak">Noe du jobber mot over tid. Et sparemål følger sparingen du har i Pengeplanleggeren av seg selv.</p>`;
  const sparing = malType === "sparing";
  html += `<form id="malskjema" autocomplete="off">
      <h3>Nytt mål</h3>
      <div class="rad">
        <label class="seg"><input type="radio" name="type" value="sparing" data-c="maltype" ${sparing ? "checked" : ""}><span>💰 Sparemål</span></label>
        <label class="seg"><input type="radio" name="type" value="manuell" data-c="maltype" ${sparing ? "" : "checked"}><span>🎯 Annet mål</span></label>
      </div>
      <div class="rad"><input class="felt ikonfelt" name="ikon" maxlength="4" value="${sparing ? "💰" : "🎯"}" aria-label="Ikon">
        <input class="felt" name="tittel" maxlength="60" required placeholder="${sparing ? "Hva sparer du til?" : "Hva vil du få til?"}"></div>
      <div class="rad felter">
        <label>${sparing ? "Beløp (kr)" : "Mål"} <input class="felt" name="belop" inputmode="decimal" required placeholder="${sparing ? "20000" : "100"}"></label>
        ${sparing ? `<label>Har spart allerede <input class="felt" name="framgang" inputmode="decimal" placeholder="0"></label>` : `<label>Enhet <input class="felt" name="enhet" maxlength="12" placeholder="km, bøker …"></label>`}
      </div>
      <label class="blokk">Innen (valgfritt) <input class="felt" type="date" name="frist"></label>
      <div class="knapper"><button type="submit" class="knapp primar">➕ Legg til mål</button></div>
    </form>
    <div class="forslag">${MAL_FORSLAG.filter(([, t]) => !state.mal.some(m => m.tittel === t)).map(([i, t, ty, b, e]) =>
      `<button type="button" data-a="malForslag" data-ikon="${i}" data-tittel="${esc(t)}" data-type="${ty}" data-belop="${b}" data-enhet="${e}">+ ${i} ${esc(t)}</button>`).join("")}</div>
  </section>`;
  return html;
}
FANER.mal = visMal;
TITLER.mal = "Mål og vaner";

function leggTilVane(ikon, navn, maal) {
  navn = String(navn || "").trim().slice(0, 50);
  if (!navn) return;
  state.vaner.push({ id: nyId(), navn, ikon: String(ikon || "⭐").trim().slice(0, 4) || "⭐", maal: Math.min(7, Math.max(1, +maal || 3)), logg: [] });
  lagre(); render();
  visToast("Vanen er lagt til. Kryss av på «I dag».");
}
SKJEMA.vaneskjema = form => leggTilVane(form.ikon.value, form.navn.value, form.maal.value);
HANDLING.vaneForslag = b => leggTilVane(b.dataset.ikon, b.dataset.navn, b.dataset.maal);
HANDLING.vaneSlett = b => {
  const v = state.vaner.find(x => x.id === b.dataset.id);
  if (!v || !confirm("Slette vanen «" + v.navn + "»?")) return;
  state.vaner = state.vaner.filter(x => x !== v);
  lagre(); render();
};

const tallFra = s => { const n = parseFloat(String(s || "").replace(/\s/g, "").replace(",", ".")); return isFinite(n) ? n : 0; };
function leggTilMal(d) {
  if (!d.tittel || !(d.belop > 0)) { visToast("Skriv inn hva målet er, og et tall."); return; }
  state.mal.push(Object.assign({ id: nyId(), start: mndNaa(), framgang: 0, frist: "" }, d));
  lagre(); render();
  visToast(d.type === "sparing" ? "Sparemålet er lagt til." : "Målet er lagt til.");
}
SKJEMA.malskjema = form => {
  const f = new FormData(form), type = f.get("type") === "manuell" ? "manuell" : "sparing";
  leggTilMal({ type, tittel: String(f.get("tittel") || "").trim().slice(0, 60), ikon: String(f.get("ikon") || "").trim().slice(0, 4) || "🎯",
    belop: tallFra(f.get("belop")), framgang: tallFra(f.get("framgang")), enhet: type === "sparing" ? "kr" : String(f.get("enhet") || "").trim().slice(0, 12),
    frist: /^\d{4}-\d\d-\d\d$/.test(f.get("frist") || "") ? f.get("frist") : "" });
};
HANDLING.malForslag = b => leggTilMal({ type: b.dataset.type, tittel: b.dataset.tittel, ikon: b.dataset.ikon, belop: +b.dataset.belop, enhet: b.dataset.enhet,
  frist: b.dataset.type === "manuell" ? iDag().getFullYear() + "-12-31" : "" });
HANDLING.malSlett = b => {
  const m = state.mal.find(x => x.id === b.dataset.id);
  if (!m || !confirm("Slette målet «" + m.tittel + "»?")) return;
  state.mal = state.mal.filter(x => x !== m);
  lagre(); render();
};
ENDRING.maltype = el => { malType = el.value; render(); return true; };
// Framgang på et mål («+ 5 km»). Skjemaene har ikke id, så de fanges her.
document.getElementById("app").addEventListener("submit", e => {
  const f = e.target.closest("form.framgang");
  if (!f) return;
  const m = state.mal.find(x => x.id === f.dataset.id), n = tallFra(f.n.value);
  if (!m || !n) return;
  m.framgang = Math.round(((+m.framgang || 0) + n) * 100) / 100;
  lagre(); render();
  visToast(malFramgang(m).har >= m.belop ? "🎉 Målet er nådd!" : "Lagt til.");
});
