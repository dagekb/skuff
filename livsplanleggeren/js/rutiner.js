/* ============================================================
   Rutiner og humør

   Rutiner: faste sjekklister for morgen, dag og kveld (f.eks.
   «Morgenrutine»: vann, tenner, frokost). De vises på «I dag» med
   den delen av dagen man er i først, og man krysser av steg for
   steg. Hver rutine kan gjelde hver dag, hverdager, helg, eller
   bare dager med eller uten barnet. Steg merket «viktigst» er nok
   for at rutinen teller som gjort. Har man meldt lite energi, vises
   bare de viktigste stegene.

   Humør: ett trykk på «I dag» (fem fjes), med ord og et notat om
   man vil. Under Rutiner vises humøret i en månedskalender, og
   «Hva gjør deg godt?» sammenligner humøret med rutiner, vaner,
   oppgaver, dager med barnet og ukedager.

   Data: state.rutiner, state.rutineLogg (dato -> rutine-id -> steg-id-er)
   og state.humor (dato -> { h: 1–5, ord, tekst }). Begge loggene
   beholdes i 400 dager.
   ============================================================ */

const DELER = {
  morgen: { navn: "Morgen", ikon: "🌅" },
  dag: { navn: "Dagen", ikon: "☀️" },
  kveld: { navn: "Kveld", ikon: "🌙" }
};
const RUTINE_DAGER = { alle: "Hver dag", hverdag: "Hverdager", helg: "Helg", barn: "Dager med barnet", utenBarn: "Dager uten barnet", auto: "Når autopiloten sier fra" };
const HUMOR = [
  { h: 1, ikon: "😞", navn: "Tungt" }, { h: 2, ikon: "😕", navn: "Litt tungt" }, { h: 3, ikon: "😐", navn: "Sånn passe" },
  { h: 4, ikon: "🙂", navn: "Bra" }, { h: 5, ikon: "😄", navn: "Veldig bra" }
];
const HUMOR_ORD = ["Glad", "Rolig", "Takknemlig", "Motivert", "Sosial", "Sliten", "Stresset", "Bekymret", "Ensom", "Irritert", "Syk", "Sov dårlig"];
const RUTINE_IKONER = ["🌅", "☀️", "🌙", "🧘", "💪", "🧴", "🧹", "🍳", "📚", "🚶", "💤", "🎒", "💧", "🌿", "❤️", "⭐"];
const STEG_MIN = [1, 2, 3, 5, 10, 15, 20, 30, 45, 60];
const RUTINE_MALER = [
  { navn: "Morgenrutine", ikon: "🌅", del: "morgen", dager: "alle", steg: [["💧 Drikke et glass vann", 1, 1], ["🛏️ Re opp sengen", 2, 0], ["🪥 Pusse tennene", 3, 1], ["🚿 Dusje", 10, 0], ["🥣 Spise frokost", 15, 1], ["📋 Se på dagens plan", 2, 0]] },
  { navn: "Kveldsrutine", ikon: "🌙", del: "kveld", dager: "alle", steg: [["🍽️ Rydde kjøkkenet", 10, 1], ["🎒 Gjøre klart til i morgen", 5, 0], ["🪥 Pusse tennene", 3, 1], ["📵 Legge bort telefonen", 1, 0], ["📖 Lese litt", 15, 0]] },
  { navn: "Med barnet om morgenen", ikon: "🎒", del: "morgen", dager: "barn", steg: [["🥪 Smøre matpakke", 10, 1], ["👕 Finne fram klær", 5, 1], ["🎒 Sjekke sekken", 3, 0], ["🧦 Ekstra skift i barnehagen/skolen", 2, 0]] },
  { navn: "Egenpleie", ikon: "🧴", del: "kveld", dager: "alle", steg: [["🧴 Hudpleie", 5, 0], ["🧘 Puste rolig i fem minutter", 5, 1], ["📓 Skrive tre ting jeg er takknemlig for", 5, 0]] },
  { navn: "Ti minutter rydding", ikon: "🧹", del: "kveld", dager: "hverdag", steg: [["🧺 Sette på en klesvask", 3, 0], ["🧹 Rydde stua", 5, 1], ["🗑️ Ta ut søppel ved behov", 2, 0]] },
  { navn: "Bevegelse", ikon: "🚶", del: "dag", dager: "alle", steg: [["🚶 Gå en tur", 20, 1], ["🤸 Strekke ut", 5, 0], ["💧 Drikke vann", 1, 0]] },
  { navn: "Bedre søvn", ikon: "💤", del: "kveld", dager: "alle", steg: [["☕ Ingen kaffe etter kl. 15", 1, 0], ["🌡️ Lufte soverommet", 2, 0], ["📵 Ingen skjerm siste halvtimen", 1, 1], ["💤 I seng før kl. 23", 1, 1]] }
];

let rutineSkjema = null;            // rutinen som endres, eller null
let humorMnd = (() => { const d = iDag(); d.setDate(1); return d; })();
let humorDetaljerAapen = false;      // «Legg til ord eller notat» åpnet
const rutineAapen = {};             // rutine-id -> true/false: åpnet eller lukket på «I dag»

/* ---------------- Data ---------------- */

function sikreRutiner(st) {
  if (!st || typeof st !== "object") return st;
  if (!Array.isArray(st.rutiner)) st.rutiner = [];
  st.rutiner = st.rutiner.filter(r => r && r.id && Array.isArray(r.steg));
  st.rutiner.forEach(r => {
    if (!DELER[r.del]) r.del = "morgen";
    if (!RUTINE_DAGER[r.dager]) r.dager = "alle";
    r.steg = r.steg.filter(s => s && s.id && typeof s.tekst === "string").slice(0, 30);
  });
  for (const k of ["rutineLogg", "humor"]) if (!st[k] || typeof st[k] !== "object" || Array.isArray(st[k])) st[k] = {};
  const grense = iso(pluss(iDag(), -400));
  for (const k of ["rutineLogg", "humor"]) for (const d in st[k]) if (d < grense) delete st[k][d];
  for (const d in st.humor) { const x = st.humor[d]; if (!x || !(x.h >= 1 && x.h <= 5)) delete st.humor[d]; }
  return st;
}
// Kalles også når data hentes fra databasen.
const migrerUtenRutiner = migrer;
migrer = st => sikreRutiner(migrerUtenRutiner(st));
sikreRutiner(state);

function delNaa() { const t = new Date().getHours(); return t >= 4 && t < 11 ? "morgen" : t >= 11 && t < 17 ? "dag" : "kveld"; }
function rutineGjelder(r, d, st) {
  st = st || LIVSPLAN.status(d, state);
  const helg = d.getDay() === 0 || d.getDay() === 6;
  return r.dager === "alle" || (r.dager === "hverdag" && !helg) || (r.dager === "helg" && helg) ||
    (r.dager === "barn" && st.barn) || (r.dager === "utenBarn" && !st.barn);
}
function rutinerFor(d, st) { return state.rutiner.filter(r => rutineGjelder(r, d, st)); }
function viktigeSteg(r) { const v = r.steg.filter(s => s.kjerne); return v.length ? v : r.steg; }
function gjortSteg(r, dIso) { return ((state.rutineLogg[dIso] || {})[r.id] || []).filter(id => r.steg.some(s => s.id === id)); }
// Rutinen teller som gjort når de viktigste stegene er gjort.
function rutineFullfort(r, dIso) { const g = gjortSteg(r, dIso); return r.steg.length > 0 && viktigeSteg(r).every(s => g.includes(s.id)); }
// Dager på rad (bare dagene rutinen gjelder). I dag bryter ikke rekken før dagen er over.
function rutineRekke(r) {
  let n = 0;
  for (let i = 0; i < 400; i++) {
    const d = pluss(iDag(), -i);
    if (!rutineGjelder(r, d)) continue;
    if (rutineFullfort(r, iso(d))) n++;
    else if (i > 0) break;
  }
  return n;
}
function rutineMinutter(steg) { return steg.reduce((s, x) => s + (+x.min || 0), 0); }

/* ---------------- På «I dag» ---------------- */

function rutineKort(dg) {
  const liste = rutinerFor(dg.d, dg.st);
  if (!state.rutiner.length) return state.innst.rutineIntro === false ? "" : `<section class="kort rutiner"><h2>🌅 Rutiner <button type="button" class="ikon hoyre-x" data-a="rutineIntroBort" aria-label="Ikke vis dette">✕</button></h2>
    <p class="svak">Faste ting du gjør hver morgen og kveld, som en sjekkliste. Du får en rekke med 🔥 for hver dag du holder dem.</p>
    <div class="forslag">${RUTINE_MALER.slice(0, 4).map((m, i) => `<button type="button" data-a="rutineMal" data-i="${i}">${m.ikon} ${esc(m.navn)}</button>`).join("")}</div>
    <p><button type="button" class="lenkeknapp" data-a="fane" data-fane="rutiner">Lag din egen →</button></p></section>`;
  if (!liste.length) return "";
  const naa = delNaa(), rekkefolge = ["morgen", "dag", "kveld"];
  const plass = d => (rekkefolge.indexOf(d) - rekkefolge.indexOf(naa) + 3) % 3;
  const lav = (state.dager[dg.iso] || {}).energi === "lav";
  const sortert = liste.slice().sort((a, b) => plass(a.del) - plass(b.del));
  return `<section class="kort rutiner"><h2>🌅 Rutiner <button type="button" class="lenkeknapp hoyre-lenke" data-a="fane" data-fane="rutiner">Alle →</button></h2>
    ${lav ? `<p class="svak liten">😴 Lite energi i dag: bare det viktigste vises.</p>` : ""}
    ${sortert.map(r => rutineBlokk(r, dg.iso, lav, r.del === naa)).join("")}</section>`;
}
function rutineBlokk(r, dIso, lav, naa) {
  const g = gjortSteg(r, dIso), viktige = viktigeSteg(r), ferdig = rutineFullfort(r, dIso);
  const alle = r.steg.every(s => g.includes(s.id));
  const vis = lav ? viktige : r.steg, skjult = r.steg.length - vis.length;
  const rekke = rutineRekke(r), andel = vis.length ? vis.filter(s => g.includes(s.id)).length / vis.length : 0;
  const aapen = rutineAapen[r.id] ?? (naa && !ferdig);
  return `<details class="rutine ${ferdig ? "ferdig" : ""}" data-rutine="${r.id}" ${aapen ? "open" : ""}>
    <summary>
      <span class="r-ikon">${esc(r.ikon || "⭐")}</span>
      <span class="r-navn"><b>${esc(r.navn)}</b><small>${DELER[r.del].navn} · ${vis.filter(s => g.includes(s.id)).length} av ${vis.length}${alle ? " · alt gjort ⭐" : ferdig ? " · det viktigste er gjort ✓" : ""}${rekke > 1 ? ` · 🔥 ${rekke} dager` : ""}</small></span>
      <span class="r-ring" style="--p:${Math.round(andel * 100)}" aria-hidden="true"></span>
    </summary>
    <ul class="r-steg">${vis.map(s => {
      const paa = g.includes(s.id);
      return `<li><button type="button" class="r-sjekk ${paa ? "paa" : ""}" data-a="rutineSteg" data-r="${r.id}" data-s="${s.id}" aria-pressed="${paa}">
        <span class="sjekk ${paa ? "paa" : ""}" aria-hidden="true">${paa ? "✓" : ""}</span>
        <span class="r-tekst">${esc(s.tekst)}${s.kjerne && !lav && viktige.length < r.steg.length ? ' <small class="r-viktig">viktigst</small>' : ""}</span>
        ${s.min ? `<small class="svak">${s.min} min</small>` : ""}</button></li>`;
    }).join("")}</ul>
    ${skjult ? `<p class="svak liten">${skjult} ${skjult === 1 ? "steg" : "steg"} til er skjult fordi du har lite energi i dag.</p>` : ""}
  </details>`;
}
document.addEventListener("toggle", e => {
  const el = e.target;
  if (el.classList && el.classList.contains("humor-detaljer")) humorDetaljerAapen = el.open;
  if (el.classList && el.classList.contains("rutine") && el.dataset.rutine) rutineAapen[el.dataset.rutine] = el.open;
}, true);

HANDLING.rutineSteg = b => {
  const r = state.rutiner.find(x => x.id === b.dataset.r);
  if (!r) return;
  const dIso = iso(iDag()), logg = state.rutineLogg[dIso] = state.rutineLogg[dIso] || {};
  const g = logg[r.id] = (logg[r.id] || []).filter(id => r.steg.some(s => s.id === id));
  const var_ = rutineFullfort(r, dIso);
  const n = g.indexOf(b.dataset.s);
  if (n >= 0) g.splice(n, 1); else g.push(b.dataset.s);
  if (!g.length) delete logg[r.id];
  if (!Object.keys(logg).length) delete state.rutineLogg[dIso];
  if (!var_ && rutineFullfort(r, dIso)) {
    const rekke = rutineRekke(r);
    visToast(`${r.ikon} ${r.navn}: gjort!${rekke > 1 ? ` 🔥 ${rekke} dager på rad.` : ""}`);
    rutineAapen[r.id] = false;
  }
  lagre(); render();
};

// Humøret i dag: fem fjes på «I dag»-kortet, ved siden av energien.
function humorValg(dg) {
  const x = state.humor[dg.iso], m = state.dager[dg.iso] || {};
  let html = `<div class="humor" role="group" aria-label="Humør i dag"><span class="svak liten">Hvordan har du det?</span>
    <span class="humor-fjes">${HUMOR.map(f => `<button type="button" data-a="humor" data-h="${f.h}" aria-pressed="${!!x && x.h === f.h}" title="${f.navn}" aria-label="${f.navn}">${f.ikon}</button>`).join("")}</span></div>`;
  if (!x) return html;
  const harMer = (x.ord && x.ord.length) || x.tekst;
  html += `<div class="humor-mer">
    <details class="humor-detaljer" ${harMer || humorDetaljerAapen ? "open" : ""}><summary>${harMer ? "Ord og notat" : "➕ Legg til ord eller notat"}</summary>
    <div class="humor-ord">${HUMOR_ORD.map(o => `<button type="button" data-a="humorOrd" data-o="${o}" aria-pressed="${(x.ord || []).includes(o)}">${o}</button>`).join("")}</div>
    <textarea class="felt" data-c="humorTekst" rows="2" maxlength="500" placeholder="Vil du skrive noe om dagen? (valgfritt)">${esc(x.tekst || "")}</textarea></details>
    ${x.h <= 2 && m.energi !== "lav" && !dg.st.borte ? `<p class="tips">Tung dag? Da kan du ta det med ro. <button type="button" class="lenkeknapp" data-a="energi" data-v="lav">😴 Sett energi til «Lite»</button>, så får du færre oppgaver og bare det viktigste i rutinene.</p>` : ""}
  </div>`;
  return html;
}
HANDLING.humor = b => {
  const dIso = iso(iDag()), h = +b.dataset.h, x = state.humor[dIso];
  if (x && x.h === h) delete state.humor[dIso];   // trykk igjen for å fjerne
  else state.humor[dIso] = Object.assign(x || {}, { h });
  lagre(); render();
};
HANDLING.humorOrd = b => {
  const x = state.humor[iso(iDag())];
  if (!x) return;
  x.ord = Array.isArray(x.ord) ? x.ord : [];
  const n = x.ord.indexOf(b.dataset.o);
  if (n >= 0) x.ord.splice(n, 1); else x.ord.push(b.dataset.o);
  lagre(); render();
};
ENDRING.humorTekst = el => {
  const x = state.humor[iso(iDag())];
  if (x) { x.tekst = el.value.trim().slice(0, 500); if (!x.tekst) delete x.tekst; lagre(); }
  return true;
};

/* ---------------- Fanen «Rutiner og humør» ---------------- */

function visRutiner() {
  let html = "";
  if (rutineSkjema) html += rutineSkjemaKort();
  html += `<section class="kort"><h2>🌅 Rutinene dine</h2>
    ${state.rutiner.length ? `<ul class="r-liste">${state.rutiner.map(r => {
      const rekke = rutineRekke(r), pst = rutineProsent(r);
      return `<li><span class="r-ikon">${esc(r.ikon || "⭐")}</span>
        <span class="r-navn"><b>${esc(r.navn)}</b><small>${DELER[r.del].navn} · ${RUTINE_DAGER[r.dager].replace("barnet", esc(barnNavn()))} · ${r.steg.length} steg, ca. ${rutineMinutter(r.steg)} min${pst != null ? ` · gjort ${pst} % av dagene siste 30 dager` : ""}${rekke > 1 ? ` · 🔥 ${rekke}` : ""}</small></span>
        <button type="button" class="knapp liten-knapp" data-a="rutineEndre" data-id="${r.id}">Endre</button></li>`;
    }).join("")}</ul>` : `<p class="svak">Du har ingen rutiner ennå. Start med en mal under, eller lag din egen.</p>`}
    <div class="knapper"><button type="button" class="knapp primar" data-a="rutineNy">➕ Ny rutine</button></div>
    <h3 class="r-h3">Legg til fra mal</h3>
    <div class="forslag">${RUTINE_MALER.map((m, i) => state.rutiner.some(r => r.navn === m.navn) ? "" : `<button type="button" data-a="rutineMal" data-i="${i}">${m.ikon} ${esc(m.navn.replace("barnet", barnNavn()))}</button>`).join("")}</div>
    <p class="svak liten">Merk de viktigste stegene. Når de er gjort, teller rutinen som gjort, og på dager med lite energi vises bare de.</p>
  </section>`;
  html += humorKalender() + humorInnsikt();
  return html;
}
FANER.rutiner = visRutiner;
TITLER.rutiner = "Rutiner og humør";

function rutineProsent(r) {
  let gjelder = 0, gjort = 0;
  for (let i = 1; i <= 30; i++) {
    const d = pluss(iDag(), -i);
    if (!rutineGjelder(r, d)) continue;
    gjelder++;
    if (rutineFullfort(r, iso(d))) gjort++;
  }
  return gjelder >= 3 ? Math.round(gjort / gjelder * 100) : null;
}

function nyttSteg(tekst, min, kjerne) { return { id: nyId(), tekst: tekst || "", min: min || 5, kjerne: !!kjerne }; }
function rutineSkjemaKort() {
  const s = rutineSkjema;
  return `<section class="kort r-skjema">
    <h2>${s.id ? "Endre rutine" : "Ny rutine"}</h2>
    <label class="blokk">Navn <input class="felt" data-c="rsNavn" maxlength="40" placeholder="F.eks. «Morgenrutine»" value="${esc(s.navn)}"></label>
    <div class="r-ikoner" role="group" aria-label="Ikon">${RUTINE_IKONER.map(i => `<button type="button" data-a="rsIkon" data-v="${i}" aria-pressed="${s.ikon === i}">${i}</button>`).join("")}</div>
    <div class="rad">${Object.keys(DELER).map(k => `<label class="seg"><input type="radio" name="rsDel" data-c="rsDel" value="${k}" ${s.del === k ? "checked" : ""}><span>${DELER[k].ikon} ${DELER[k].navn}</span></label>`).join("")}</div>
    <label class="blokk">Hvilke dager <select class="felt" data-c="rsDager">${Object.keys(RUTINE_DAGER).map(k => `<option value="${k}" ${s.dager === k ? "selected" : ""}>${RUTINE_DAGER[k].replace("barnet", esc(barnNavn()))}</option>`).join("")}</select></label>
    <h3 class="r-h3">Steg</h3>
    <ol class="rs-steg">${s.steg.map((x, i) => `<li>
      <input class="felt" data-c="rsTekst" data-i="${i}" maxlength="60" placeholder="F.eks. «🪥 Pusse tennene»" value="${esc(x.tekst)}" aria-label="Steg ${i + 1}">
      <div class="rs-valg">
        <select class="felt" data-c="rsMin" data-i="${i}" aria-label="Minutter">${STEG_MIN.concat(STEG_MIN.includes(+x.min) ? [] : [+x.min || 5]).sort((a, b) => a - b).map(m => `<option value="${m}" ${m === +x.min ? "selected" : ""}>${m} min</option>`).join("")}</select>
        <label class="avkryss"><input type="checkbox" data-c="rsKjerne" data-i="${i}" ${x.kjerne ? "checked" : ""}> Viktigst</label>
        ${i ? `<button type="button" class="ikon" data-a="rsOpp" data-i="${i}" aria-label="Flytt opp">↑</button>` : ""}
        <button type="button" class="ikon" data-a="rsFjern" data-i="${i}" aria-label="Fjern steget">✕</button>
      </div></li>`).join("")}</ol>
    <button type="button" class="knapp" data-a="rsNytt">➕ Legg til steg</button>
    <p class="svak liten">Ca. ${rutineMinutter(s.steg)} min i alt. Du kan sette et ikon først i teksten, f.eks. 🪥.</p>
    <div class="knapper">
      <button type="button" class="knapp primar" data-a="rsLagre">${s.id ? "Lagre endringen" : "➕ Lag rutinen"}</button>
      <button type="button" class="knapp" data-a="rsAvbryt">Avbryt</button>
      ${s.id ? `<button type="button" class="knapp rod-knapp" data-a="rsSlett">Slett</button>` : ""}
    </div>
  </section>`;
}
function rutineFraMal(m) {
  return { id: nyId(), navn: m.navn.replace("barnet", barnNavn()), ikon: m.ikon, del: m.del, dager: m.dager, steg: m.steg.map(([t, min, k]) => nyttSteg(t, min, k)) };
}
HANDLING.rutineMal = b => {
  const m = RUTINE_MALER[+b.dataset.i];
  if (!m) return;
  const r = rutineFraMal(m);
  state.rutiner.push(r);
  lagre(); render();
  visToast(`${r.ikon} «${r.navn}» er lagt til. Du kan endre stegene under Rutiner.`);
};
HANDLING.rutineIntroBort = () => { state.innst.rutineIntro = false; lagre(); render(); visToast("Rutiner finner du under Mer når du vil."); };
HANDLING.rutineNy = () => { rutineSkjema = { id: null, navn: "", ikon: "⭐", del: delNaa(), dager: "alle", steg: [nyttSteg(), nyttSteg()] }; render(); window.scrollTo(0, 0); };
HANDLING.rutineEndre = b => {
  const r = state.rutiner.find(x => x.id === b.dataset.id);
  if (!r) return;
  rutineSkjema = JSON.parse(JSON.stringify(r));
  render(); window.scrollTo(0, 0);
};
HANDLING.rsIkon = b => { rutineSkjema.ikon = b.dataset.v; render(); };
HANDLING.rsNytt = () => { rutineSkjema.steg.push(nyttSteg()); render(); const f = document.querySelectorAll("[data-c=rsTekst]"); if (f.length) f[f.length - 1].focus(); };
HANDLING.rsFjern = b => { rutineSkjema.steg.splice(+b.dataset.i, 1); render(); };
HANDLING.rsOpp = b => { const i = +b.dataset.i, s = rutineSkjema.steg; [s[i - 1], s[i]] = [s[i], s[i - 1]]; render(); };
HANDLING.rsAvbryt = () => { rutineSkjema = null; render(); };
HANDLING.rsSlett = () => {
  if (!confirm(`Slette «${rutineSkjema.navn || "rutinen"}»?`)) return;
  state.rutiner = state.rutiner.filter(r => r.id !== rutineSkjema.id);
  rutineSkjema = null; lagre(); render();
};
HANDLING.rsLagre = () => {
  const s = rutineSkjema;
  s.navn = s.navn.trim().slice(0, 40);
  s.steg = s.steg.map(x => Object.assign(x, { tekst: x.tekst.trim().slice(0, 60) })).filter(x => x.tekst);
  if (!s.navn) { visToast("Gi rutinen et navn."); return; }
  if (!s.steg.length) { visToast("Legg til minst ett steg."); return; }
  const n = state.rutiner.findIndex(r => r.id === s.id);
  if (n >= 0) state.rutiner[n] = s; else { s.id = nyId(); state.rutiner.push(s); }
  rutineSkjema = null; lagre(); render();
  visToast(`${s.ikon} «${s.navn}» er lagret.`);
};
ENDRING.rsNavn = el => { rutineSkjema.navn = el.value; return true; };
ENDRING.rsDel = el => { rutineSkjema.del = el.value; return true; };
ENDRING.rsDager = el => { rutineSkjema.dager = el.value; return true; };
ENDRING.rsTekst = el => { rutineSkjema.steg[+el.dataset.i].tekst = el.value; return true; };
ENDRING.rsMin = el => { rutineSkjema.steg[+el.dataset.i].min = +el.value; return true; };
ENDRING.rsKjerne = el => { rutineSkjema.steg[+el.dataset.i].kjerne = el.checked; return true; };

/* ---------------- Humøret over tid ---------------- */

function humorKalender() {
  const start = new Date(humorMnd), aar = start.getFullYear(), mnd = start.getMonth();
  const dagerIMnd = new Date(aar, mnd + 1, 0).getDate(), forskyv = (start.getDay() + 6) % 7;
  const verdier = [];
  let celler = "";
  for (let i = 0; i < forskyv; i++) celler += `<span class="hk-tom"></span>`;
  for (let n = 1; n <= dagerIMnd; n++) {
    const d = new Date(aar, mnd, n), dIso = iso(d), x = state.humor[dIso], f = x && HUMOR[x.h - 1];
    if (x) verdier.push(x.h);
    celler += `<span class="hk-dag ${x ? "h" + x.h : ""} ${dIso === iso(iDag()) ? "idag" : ""}" title="${n}. ${MAANED[mnd]}${f ? ": " + f.navn + (x.ord && x.ord.length ? " (" + x.ord.join(", ") + ")" : "") : ""}">
      <small>${n}</small>${f ? `<b>${f.ikon}</b>` : ""}</span>`;
  }
  const snitt = verdier.length ? verdier.reduce((a, b) => a + b, 0) / verdier.length : 0;
  const neste = new Date(aar, mnd + 1, 1) <= iDag();
  return `<section class="kort humorkal"><h2>Humøret</h2>
    <div class="hk-topp"><button type="button" class="ikon" data-a="humorMnd" data-n="-1" aria-label="Forrige måned">‹</button>
      <b>${stor(MAANED[mnd])} ${aar}</b>
      <button type="button" class="ikon" data-a="humorMnd" data-n="1" aria-label="Neste måned" ${neste ? "" : "disabled"}>›</button></div>
    <div class="hk-uke">${["man", "tir", "ons", "tor", "fre", "lør", "søn"].map(u => `<span>${u}</span>`).join("")}</div>
    <div class="hk-grid">${celler}</div>
    <p class="svak liten">${verdier.length ? `${verdier.length} ${verdier.length === 1 ? "dag" : "dager"} registrert, i snitt ${HUMOR[Math.round(snitt) - 1].ikon} ${desimal(snitt)} av 5.` : "Trykk på et fjes under «I dag» hver dag, så fylles kalenderen."}</p>
  </section>`;
}
HANDLING.humorMnd = b => { humorMnd = new Date(humorMnd.getFullYear(), humorMnd.getMonth() + +b.dataset.n, 1); render(); };

// Sammenligner humøret på dager med og uten noe (rutine, vane, oppgave …).
function sammenlign(navn, med, uten) {
  if (med.length < 3 || uten.length < 3) return null;
  const s = a => a.reduce((x, y) => x + y, 0) / a.length, a = s(med), b = s(uten);
  return Math.abs(a - b) >= 0.3 ? { navn, a, b, diff: a - b } : null;
}
function humorInnsikt() {
  const datoer = Object.keys(state.humor).filter(d => d >= iso(pluss(iDag(), -120))).sort();
  if (datoer.length < 7) return `<section class="kort"><h2>💡 Hva gjør deg godt?</h2>
    <p class="svak">Når du har registrert humøret i minst en uke (${datoer.length} av 7 dager nå), viser jeg her hva som henger sammen med de gode dagene: rutiner, vaner, oppgaver og dager med ${esc(barnNavn())}.</p></section>`;
  const h = d => state.humor[d].h, funn = [];
  state.rutiner.forEach(r => {
    const dg = datoer.filter(d => rutineGjelder(r, fraIso(d)));
    const f = sammenlign(`${r.ikon} ${r.navn}`, dg.filter(d => rutineFullfort(r, d)).map(h), dg.filter(d => !rutineFullfort(r, d)).map(h));
    if (f) funn.push(Object.assign(f, { tekst: f.diff > 0 ? `Dager du gjør <b>${esc(f.navn)}</b>, har du det bedre` : `Dager du gjør <b>${esc(f.navn)}</b>, har du det litt tyngre` }));
  });
  state.vaner.forEach(v => {
    const f = sammenlign(`${v.ikon} ${v.navn}`, datoer.filter(d => v.logg.includes(d)).map(h), datoer.filter(d => !v.logg.includes(d)).map(h));
    if (f) funn.push(Object.assign(f, { tekst: f.diff > 0 ? `Dager du har gjort <b>${esc(f.navn)}</b>, har du det bedre` : `Dager med <b>${esc(f.navn)}</b> er litt tyngre` }));
  });
  const oppgDager = new Set(state.logg.map(x => x.d));
  const fo = sammenlign("oppgaver", datoer.filter(d => oppgDager.has(d)).map(h), datoer.filter(d => !oppgDager.has(d)).map(h));
  if (fo) funn.push(Object.assign(fo, { tekst: fo.diff > 0 ? "Dager du får gjort minst én oppgave, har du det bedre" : "Dager uten oppgaver er bedre dager. Kanskje du trenger flere fridager?" }));
  const barn = datoer.filter(d => LIVSPLAN.status(fraIso(d), state).barn);
  const fb = sammenlign("barn", barn.map(h), datoer.filter(d => !barn.includes(d)).map(h));
  if (fb) funn.push(Object.assign(fb, { tekst: fb.diff > 0 ? `Dager med ${esc(barnNavn())} er bedre dager` : `Dager med ${esc(barnNavn())} er tyngre. Hold planen lett da (det gjør planen allerede).` }));
  // Ukedagene
  const perDag = {};
  datoer.forEach(d => { const u = fraIso(d).getDay(); (perDag[u] = perDag[u] || []).push(h(d)); });
  const ukedager = Object.keys(perDag).filter(u => perDag[u].length >= 2).map(u => ({ u: +u, s: perDag[u].reduce((a, b) => a + b, 0) / perDag[u].length }));
  ukedager.sort((a, b) => b.s - a.s);
  // Ordene på de tunge dagene
  const tunge = datoer.filter(d => h(d) <= 2), ordTeller = {};
  tunge.forEach(d => (state.humor[d].ord || []).forEach(o => { ordTeller[o] = (ordTeller[o] || 0) + 1; }));
  const ofte = Object.entries(ordTeller).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([o]) => o.toLowerCase());
  funn.sort((a, b) => Math.abs(b.diff) - Math.abs(a.diff));
  const linjer = funn.slice(0, 5).map(f => `<li>${f.diff > 0 ? "⬆️" : "⬇️"} ${f.tekst} <small class="svak">(${desimal(f.a)} mot ${desimal(f.b)})</small>.</li>`);
  if (ukedager.length >= 4 && ukedager[0].s - ukedager[ukedager.length - 1].s >= 0.5)
    linjer.push(`<li>📅 Best har du det på <b>${UKEDAG[ukedager[0].u]}er</b>, tyngst på <b>${UKEDAG[ukedager[ukedager.length - 1].u]}er</b>.</li>`);
  if (ofte.length) linjer.push(`<li>🌧️ På de tunge dagene skriver du oftest «${ofte.join("» og «")}».${ofte.includes("sov dårlig") || ofte.includes("sliten") ? ` Prøv malen «Bedre søvn».` : ""}</li>`);
  return `<section class="kort"><h2>💡 Hva gjør deg godt?</h2>
    ${linjer.length ? `<ul class="enkel innsikt">${linjer.join("")}</ul>` : `<p class="svak">Ingen tydelige mønstre ennå. Fortsett å registrere, så dukker de opp.</p>`}
    <p class="svak liten">Bygger på humøret de siste fire månedene (${datoer.length} dager). Tallene er snitt fra 1 (tungt) til 5 (veldig bra). En sammenheng betyr ikke alltid at det ene fører til det andre.</p>
  </section>`;
}
