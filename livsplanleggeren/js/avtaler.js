/* ============================================================
   Avtaler og bursdager

   En avtale tar tid fra dagen, så planen legger færre oppgaver der
   (varigheten trekkes fra tiden til oppgaver). Avtaler kan gjentas
   hver uke (trening, kulturskole) og bursdager hvert år. Bursdager
   gir en påminnelse i god tid, med lenke til ønskelistene.
   Avtalene vises på «I dag», i ukeplanen og i kalenderen.
   ============================================================ */

const VARIGHET = [0, 30, 60, 90, 120, 180, 240, 480];
let avtaleSkjema = tomtAvtaleSkjema();

function tomtAvtaleSkjema() { return { id: null, type: "avtale", tittel: "", dato: iso(iDag()), tid: "", varighet: 60, gjenta: "", alder: false }; }

// Er avtalen på dag d?
function avtaleErPaa(a, d) {
  if (!a.dato) return false;
  const start = fraIso(a.dato), dIso = iso(d);
  if (a.gjenta === "aar" || a.type === "bursdag") {
    if (d.getMonth() !== start.getMonth()) return false;
    if (d.getDate() === start.getDate()) return true;
    // 29. februar feires 28. februar i vanlige år.
    const skudd = y => new Date(y, 1, 29).getMonth() === 1;
    return start.getMonth() === 1 && start.getDate() === 29 && d.getDate() === 28 && !skudd(d.getFullYear());
  }
  if (a.gjenta === "uke") return dIso >= a.dato && d.getDay() === start.getDay() && !(a.slutt && dIso > a.slutt);
  return dIso === a.dato;
}
function avtalerFor(d) {
  return state.avtaler.filter(a => avtaleErPaa(a, d)).sort((x, y) => (x.type === "bursdag" ? -1 : 0) - (y.type === "bursdag" ? -1 : 0) || (x.tid || "99").localeCompare(y.tid || "99"));
}
function avtaleMinutter(d) {
  return Math.min(600, avtalerFor(d).reduce((s, a) => s + (a.type === "bursdag" ? 0 : +a.varighet || 0), 0));
}
function kommendeAvtaler(fra, dager) {
  const ut = [];
  for (let i = 0; i <= dager; i++) { const d = pluss(fra, i); avtalerFor(d).forEach(a => ut.push({ a, d })); }
  return ut;
}
function alderTekst(a, d) {
  if (a.type !== "bursdag" || !a.alder) return "";
  const n = d.getFullYear() - fraIso(a.dato).getFullYear();
  return n > 0 && n < 130 ? ` (${n} år)` : "";
}
function avtaleLinje(a, d) {
  return a.type === "bursdag" ? `🎂 ${esc(a.tittel)}${alderTekst(a, d)}`
    : `📌 ${a.tid ? `<b>${esc(a.tid)}</b> ` : ""}${esc(a.tittel)}${a.varighet ? ` <span class="svak">${tidTekst(+a.varighet)}</span>` : ""}`;
}
// Små merker i kalenderen
function avtaleMerke(d) {
  const l = avtalerFor(d);
  return (l.some(a => a.type === "bursdag") ? "🎂" : "") + (l.some(a => a.type !== "bursdag") ? "📌" : "");
}

// Kortet på «I dag»
function avtaleKort(dg) {
  const l = avtalerFor(dg.d);
  if (!l.length) return "";
  return `<section class="kort avtaler-idag"><h2>📅 Avtaler i dag</h2><ul class="enkel">${l.map(a => `<li>${avtaleLinje(a, dg.d)}</li>`).join("")}</ul>
    ${avtaleMinutter(dg.d) ? `<p class="svak liten">Planen har satt av ${tidTekst(avtaleMinutter(dg.d))} til avtalene, og lagt færre oppgaver i dag.</p>` : ""}</section>`;
}

/* ---------------- Fane: Avtaler ---------------- */

function visAvtaler() {
  const s = avtaleSkjema, idag = iDag();
  const radio = (navn, verdi, tekst, valgt) => `<label class="seg"><input type="radio" name="${navn}" value="${verdi}" data-c="avtaletype" ${valgt ? "checked" : ""}><span>${tekst}</span></label>`;
  const bursdag = s.type === "bursdag";
  let html = `
  <section class="kort">
    <h2>${s.id ? "Endre" : bursdag ? "Ny bursdag" : "Ny avtale"}</h2>
    <form id="avtaleskjema" autocomplete="off">
      <div class="rad">${radio("type", "avtale", "📌 Avtale", !bursdag)}${radio("type", "bursdag", "🎂 Bursdag", bursdag)}</div>
      <input class="felt" name="tittel" maxlength="80" required placeholder="${bursdag ? "Hvem har bursdag?" : "Hva? F.eks. «Tannlegen» eller «Fotballtrening»"}" value="${esc(s.tittel)}">
      <div class="rad felter">
        <label>${bursdag ? "Fødselsdag" : "Dato"} <input class="felt" type="date" name="dato" required value="${esc(s.dato)}"></label>
        ${bursdag ? "" : `<label>Klokka <input class="felt" type="time" name="tid" value="${esc(s.tid)}"></label>`}
      </div>
      ${bursdag ? `<label class="avkryss"><input type="checkbox" name="alder" ${s.alder ? "checked" : ""}> Året stemmer, vis alderen</label>` : `
      <div class="rad felter">
        <label>Tar omtrent <select class="felt" name="varighet">${VARIGHET.map(m => `<option value="${m}" ${+s.varighet === m ? "selected" : ""}>${m ? tidTekst(m) : "Ingen tid"}</option>`).join("")}</select></label>
        <label>Gjentas <select class="felt" name="gjenta"><option value="">Nei</option><option value="uke" ${s.gjenta === "uke" ? "selected" : ""}>Hver uke</option><option value="aar" ${s.gjenta === "aar" ? "selected" : ""}>Hvert år</option></select></label>
      </div>
      <p class="svak liten">Tiden avtalen tar, trekkes fra tiden til oppgaver den dagen.</p>`}
      <div class="knapper">
        <button type="submit" class="knapp primar">${s.id ? "Lagre endringen" : "➕ Legg til"}</button>
        ${s.id ? `<button type="button" class="knapp" data-a="avtaleAvbryt">Avbryt</button>` : ""}
      </div>
    </form>
  </section>`;

  // Gjentatte avtaler vises bare neste gang de er.
  const sett = new Set();
  const kommende = kommendeAvtaler(idag, 60).filter(x => x.a.type !== "bursdag" && !(x.a.gjenta && sett.has(x.a.id)) && sett.add(x.a.id));
  html += `<section class="kort"><h2>📌 Kommende avtaler</h2>`;
  html += kommende.length ? `<ul class="oppgaver">${kommende.slice(0, 30).map(({ a, d }) => `
    <li class="oppg"><div class="o-tekst"><b>${esc(a.tittel)}</b><small>${stor(dagTekst(d))}${a.tid ? " kl. " + esc(a.tid) : ""}${a.varighet ? " · " + tidTekst(+a.varighet) : ""}${a.gjenta === "uke" ? " · 🔁 hver uke" : a.gjenta === "aar" ? " · 🔁 hvert år" : ""}</small></div>
      <button type="button" class="ikon" data-a="avtaleRediger" data-id="${a.id}" aria-label="Endre">✏️</button>
      <button type="button" class="ikon" data-a="avtaleSlett" data-id="${a.id}" aria-label="Slett">🗑️</button></li>`).join("")}</ul>`
    : `<p class="svak">Ingen avtaler de neste to månedene.</p>`;
  html += `</section>`;

  const neste = a => { for (let i = 0; i < 367; i++) { const d = pluss(idag, i); if (avtaleErPaa(a, d)) return d; } return null; };
  const bursdager = state.avtaler.filter(a => a.type === "bursdag").map(a => ({ a, d: neste(a) })).filter(x => x.d).sort((x, y) => x.d - y.d);
  html += `<section class="kort"><h2>🎂 Bursdager</h2>`;
  html += bursdager.length ? `<ul class="oppgaver">${bursdager.map(({ a, d }) => {
    const n = LIVSPLAN.dagerMellom(idag, d);
    return `<li class="oppg"><div class="o-tekst"><b>${esc(a.tittel)}${alderTekst(a, d)}</b><small>${d.getDate()}. ${MAANED[d.getMonth()]} · ${n === 0 ? "i dag 🎉" : n === 1 ? "i morgen" : "om " + n + " dager"}</small></div>
      <button type="button" class="ikon" data-a="avtaleRediger" data-id="${a.id}" aria-label="Endre">✏️</button>
      <button type="button" class="ikon" data-a="avtaleSlett" data-id="${a.id}" aria-label="Slett">🗑️</button></li>`;
  }).join("")}</ul><p class="svak liten">Du får en påminnelse ${state.innst.bursdagVarsel} dager før, med lenke til <a href="https://onskeliste.skuff.no/">ønskelistene</a>.</p>`
    : `<p class="svak">Legg inn bursdagene til familie og venner, så får du beskjed i god tid før.</p>`;
  html += `</section>`;
  return html;
}

FANER.avtaler = visAvtaler;
TITLER.avtaler = "Avtaler og bursdager";

SKJEMA.avtaleskjema = form => {
  const f = new FormData(form), type = f.get("type") === "bursdag" ? "bursdag" : "avtale";
  const tittel = String(f.get("tittel") || "").trim().slice(0, 80), dato = String(f.get("dato") || "");
  if (!tittel || !/^\d{4}-\d\d-\d\d$/.test(dato)) return;
  const data = type === "bursdag"
    ? { type, tittel, dato, tid: "", varighet: 0, gjenta: "aar", alder: !!f.get("alder") }
    : { type, tittel, dato, tid: /^\d\d:\d\d$/.test(f.get("tid") || "") ? f.get("tid") : "",
        varighet: VARIGHET.includes(+f.get("varighet")) ? +f.get("varighet") : 0,
        gjenta: ["uke", "aar"].includes(f.get("gjenta")) ? f.get("gjenta") : "", alder: false };
  const gml = avtaleSkjema.id && state.avtaler.find(a => a.id === avtaleSkjema.id);
  if (gml) Object.assign(gml, data); else state.avtaler.push(Object.assign({ id: nyId() }, data));
  visToast(gml ? "Endret." : type === "bursdag" ? "Bursdagen er lagt inn." : "Avtalen er lagt inn, og planen tar hensyn til den.");
  avtaleSkjema = tomtAvtaleSkjema();
  lagre(); render();
};
ENDRING.avtaletype = el => {
  const form = document.getElementById("avtaleskjema");
  avtaleSkjema.type = el.value;
  avtaleSkjema.tittel = form.tittel.value;
  avtaleSkjema.dato = form.dato.value;
  render();
  return true;
};
HANDLING.avtaleRediger = b => {
  const a = state.avtaler.find(x => x.id === b.dataset.id);
  if (!a) return;
  avtaleSkjema = Object.assign(tomtAvtaleSkjema(), a);
  render(); window.scrollTo(0, 0);
};
HANDLING.avtaleAvbryt = () => { avtaleSkjema = tomtAvtaleSkjema(); render(); };
HANDLING.avtaleSlett = b => {
  const a = state.avtaler.find(x => x.id === b.dataset.id);
  if (!a || !confirm("Slette «" + a.tittel + "»?")) return;
  state.avtaler = state.avtaler.filter(x => x.id !== a.id);
  if (avtaleSkjema.id === a.id) avtaleSkjema = tomtAvtaleSkjema();
  lagre(); render();
};
// Fra kalenderen: ny avtale på en bestemt dag
HANDLING.nyAvtale = b => {
  avtaleSkjema = tomtAvtaleSkjema();
  if (b.dataset.dato) avtaleSkjema.dato = b.dataset.dato;
  if (b.dataset.type) avtaleSkjema.type = b.dataset.type;
  byttFane("avtaler");
};
