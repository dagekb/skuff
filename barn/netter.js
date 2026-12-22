/* ============================================================
   Hvor mange netter? Netter å sove til noe, og en kalender som viser hvor man er.

   Dagene hentes fra Livsplanleggeren (LIVSPLAN.status) når den er brukt på enheten.
   Bare om barnet er her eller et annet sted, og aldri avtaler, navn eller annet derfra.
   Enheter uten Livsplan bruker en kopi som følger med synk.js, ellers det de voksne har
   lagt inn for hånd. Stedene er likestilt i tekst og farger, med navn de voksne velger.
   ============================================================ */
const STED = (() => {
  const harRegel = r => erObj(r) && ((r.type === "annenhver" && gyldigIso(r.start)) || (r.type === "ukedager" && Array.isArray(r.ukedager) && r.ukedager.some(Boolean)));
  const harInfo = st => !!st && (harRegel(st.innst && st.innst.barnRegel) || Object.values(erObj(st.dager) ? st.dager : {}).some(o => o && typeof o.barn === "boolean"));
  function egen() {
    const dager = {};
    for (const [k, o] of Object.entries(data().dager)) if (erObj(o) && !o.slettet && typeof o.barn === "boolean") dager[k] = { barn: o.barn };
    return { innst: { barnRegel: valg("ordning") }, dager };
  }
  function kopi() { const k = data().valg.livsplan; return erObj(k) ? { innst: { barnRegel: k.regel }, dager: erObj(k.dager) ? k.dager : {} } : null; }
  // { fra, st } eller null hvis det ikke finnes noen dager å vise.
  function kilde() {
    const v = valg("steder").kilde;
    if (v === "av") return null;
    if (v !== "egen") {
      const lp = LIVSPLAN.les(), k = kopi();
      if (harInfo(lp)) return { fra: "livsplan", st: lp };
      if (harInfo(k)) return { fra: "kopi", st: k };
    }
    const e = egen();
    return harInfo(e) ? { fra: "egen", st: e } : null;
  }
  let husk = null, huskNaar = 0;
  function paa(dato) {
    if (!husk || Date.now() - huskNaar > 300) { husk = { k: kilde() }; huskNaar = Date.now(); }   // kalenderen spør mange ganger på rad
    return husk.k ? !!LIVSPLAN.status(dato, husk.k.st).barn : null;
  }
  // Er Livsplan brukt på denne enheten, legges en kopi av dagene i det som synkes. Bare når noe er endret her,
  // ellers ville to enheter med ulike data skrevet over hverandre.
  function kopier() {
    const lp = LIVSPLAN.les();
    if (!harInfo(lp) || valg("steder").kilde !== "auto") return;
    const r = lp.innst.barnRegel || {}, fra = iso(pluss(iDag(), -7)), dager = {};
    for (const k of Object.keys(lp.dager || {}).sort()) if (gyldigIso(k) && k >= fra && lp.dager[k] && typeof lp.dager[k].barn === "boolean") dager[k] = { barn: lp.dager[k].barn };
    const ny = { regel: { type: String(r.type || "ingen"), start: gyldigIso(r.start) ? r.start : "", ukedager: (Array.isArray(r.ukedager) ? r.ukedager : []).map(Boolean) }, dager }, tekst = JSON.stringify(ny);
    let sist = null;
    try { sist = localStorage.getItem("skuff-barn-livsplan"); } catch (e) {}
    if (sist === tekst) return;
    try { localStorage.setItem("skuff-barn-livsplan", tekst); } catch (e) {}
    endre(d => { d.valg.livsplan = merk(ny); });
  }
  const navn = her => { const v = valg("steder"); return String((her ? v.her : v.der) || STANDARDVALG.steder[her ? "her" : "der"]).slice(0, 24); };
  return { paa, kilde, navn, kopier, nullstill: () => { husk = null; } };
})();

function paaskedag(aar) {
  const a = aar % 19, b = Math.floor(aar / 100), c = aar % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
  return new Date(aar, Math.floor(n / 31) - 1, n % 31 + 1);
}
const MERKEDAGER = [
  { id: "jul", tekst: "Julaften", ikon: "jul", dato: a => new Date(a, 11, 24) },
  { id: "nyttar", tekst: "Nyttårsaften", ikon: "nyttar", dato: a => new Date(a, 11, 31) },
  { id: "paske", tekst: "Påske", ikon: "paske", dato: paaskedag },
  { id: "mai", tekst: "17. mai", ikon: "flagg", dato: a => new Date(a, 4, 17) },
  { id: "halloween", tekst: "Halloween", ikon: "halloween", dato: a => new Date(a, 9, 31) }
];
// Alt man kan telle netter til, nærmest først.
function gledes() {
  const idag = iDag(), aar = idag.getFullYear(), m = valg("merke"), ut = [];
  const neste = f => { const d = f(aar); return d >= idag ? d : f(aar + 1); };
  for (const x of MERKEDAGER) if (m[x.id]) ut.push({ id: x.id, tekst: x.tekst, ikon: x.ikon, dato: neste(x.dato) });
  for (const h of levende(data().hendelser)) {
    if (!gyldigIso(h.dato)) continue;
    const d = fraIso(h.dato), dato = h.aarlig ? neste(a => new Date(a, d.getMonth(), d.getDate())) : d;
    if (dato >= idag) ut.push({ id: h.id, tekst: String(h.tekst || "").slice(0, 30), ikon: IKON.finnes(h.ikon) ? h.ikon : "stjerne", dato });
  }
  if (m.bytte) {
    const naa = STED.paa(idag);
    if (naa !== null) for (let i = 1; i <= 60; i++) if (STED.paa(pluss(idag, i)) !== naa) { ut.push({ id: "bytte", tekst: STED.navn(!naa), ikon: "hus", her: !naa, dato: pluss(idag, i) }); break; }
  }
  ut.forEach(x => { x.netter = netterMellom(idag, x.dato); });
  return ut.sort((a, b) => a.netter - b.netter || (a.id < b.id ? -1 : 1));
}
const netterTekst = n => n === 0 ? "I dag!" : n === 1 ? "1 natt" : n + " netter";
// Faste merkedager får liten forbokstav inne i setningen. Det de voksne har skrevet, røres ikke (det kan begynne med et navn).
const tilTekst = x => x.id === "bytte" ? x.tekst : MERKEDAGER.some(m => m.id === x.id) && x.id !== "halloween" ? "til " + x.tekst.charAt(0).toLowerCase() + x.tekst.slice(1) : "til: " + x.tekst;

const husSvg = (her, s) => `<svg viewBox="0 0 32 30" ${s ? `width="${s}" height="${s * .94}"` : ""} aria-hidden="true"><g stroke="#1d1a2f" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"><path d="M6 14V27H26V14" fill="${her ? "#8fd3ff" : "#ffd08a"}"/><path d="M2.500 15L16 3L29.500 15Z" fill="${her ? "#2f86dc" : "#ff9f45"}"/>${her ? '<path d="M13 27V20H19V27" fill="#fff"/>' : '<circle cx="16" cy="20" r="3.600" fill="#fff"/>'}</g></svg>`;
const maaneSvg = `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M26 4A16 16 0 1 0 36 25A13 13 0 1 1 26 4Z" fill="#ffe08a" stroke="#1d1a2f" stroke-width="2.600" stroke-linejoin="round"/><circle cx="14" cy="22" r="1.600" fill="#1d1a2f"/><path d="M15 28Q18 30 20 28" fill="none" stroke="#1d1a2f" stroke-width="1.800" stroke-linecap="round"/></svg>`;

let nettValg = "", dagValgt = "";
function valgtGlede(alle) { return alle.find(x => x.id === nettValg) || alle.find(x => x.id !== "bytte" && x.netter > 0) || alle[0] || null; }
VIS.netter = () => {
  STED.nullstill();
  const alle = gledes(), x = valgtGlede(alle), idag = iDag(), harSted = STED.paa(idag) !== null;
  let hero;
  if (!x) hero = `<section class="natthimmel"><p class="natt-n">God natt!</p><p class="natt-t">En voksen kan legge inn noe å glede seg til.</p></section>`;
  else {
    const n = x.netter, fig = `<span class="natt-fig">${FIGUR.svg({ ...minFigur(), bakgrunn: "ingen", dyr: "ingen" }, { uttrykk: n ? "sover" : "hurra", utsnitt: n ? "hode" : undefined })}</span>`, maal = `<span class="natt-maal">${x.id === "bytte" ? husSvg(x.her) : IKON.svg(x.ikon)}</span>`;
    // Få netter: en måne per natt. Mange: en måne per uke. Svært mange: bare tallet.
    const maaner = n === 0 ? "" : n <= 21 ? Array.from({ length: n }, (_, i) => `<i style="animation-delay:${Math.min(i * .06, 1.200)}s">${maaneSvg}</i>`).join("")
      : n <= 126 ? Array.from({ length: Math.ceil(n / 7) }, (_, i) => `<i class="uke" style="animation-delay:${i * .06}s">${maaneSvg}<b>${Math.min(7, n - i * 7)}</b></i>`).join("") : "";
    hero = `<section class="natthimmel ${n === 0 ? "idag" : ""}"><button type="button" class="natt-tall" data-si="${esc(nettSi(x))}"><span class="natt-n">${netterTekst(n)}</span><span class="natt-t">${esc(n === 0 ? x.tekst : tilTekst(x))}</span></button>
      <div class="maaner ${n > 21 ? "uker" : n > 10 ? "mange" : ""}">${fig}${maaner}${maal}</div></section>`;
  }
  return `<h1>Hvor mange netter?</h1>${hero}
    <div class="gledeliste">${alle.map(g => `<button type="button" class="glede" data-a="glede" data-id="${esc(g.id)}" aria-pressed="${!!x && g.id === x.id}"><span>${g.id === "bytte" ? husSvg(g.her) : IKON.svg(g.ikon)}</span><b>${esc(g.tekst)}</b><em>${g.netter}</em></button>`).join("")}</div>
    <section class="kal"><div class="kal-hode">${["ma", "ti", "on", "to", "fr", "lø", "sø"].map(d => `<span>${d}</span>`).join("")}</div><div class="kal-rute">${kalender(alle, harSted)}</div>
      <p class="kal-si" id="kal-si" aria-live="polite">${dagValgt ? esc(dagSi(fraIso(dagValgt), alle)) : "Trykk på en dag."}</p>
      ${harSted ? `<div class="kal-forklar">${[true, false].map(h => `<button type="button" data-si="${esc(STED.navn(h))}">${husSvg(h, 34)} ${esc(STED.navn(h))}</button>`).join("")}</div>` : ""}</section>`;
};
function kalender(alle, harSted) {
  const idag = iDag(), start = pluss(idag, -((idag.getDay() + 6) % 7));
  let ut = "";
  for (let i = 0; i < 35; i++) {
    const d = pluss(start, i), n = netterMellom(idag, d), her = harSted ? STED.paa(d) : null, g = alle.filter(x => x.netter === n && x.id !== "bytte");
    ut += `<button type="button" class="kd ${n < 0 ? "forbi" : ""} ${n === 0 ? "idag" : ""} ${her === null ? "" : her ? "her" : "der"} ${iso(d) === dagValgt ? "valgt" : ""}" data-a="kaldag" data-dato="${iso(d)}" aria-label="${esc(dagSi(d, alle))}"><span>${d.getDate()}</span>${g.length ? `<i class="stort">${IKON.svg(g[0].ikon)}</i>` : her === null ? "" : `<i>${husSvg(her)}</i>`}${n === 0 ? "<em>I dag</em>" : ""}</button>`;
  }
  return ut;
}
function dagSi(d, alle) {
  const n = netterMellom(iDag(), d), g = alle.filter(x => x.netter === n && x.id !== "bytte"), her = STED.paa(d);
  return `${n === 0 ? "I dag, " : n === 1 ? "I morgen, " : ""}${n === 0 || n === 1 ? UKEDAG[d.getDay()] : stor(UKEDAG[d.getDay()])} ${datoTekst(d)}.${g.length ? " " + g.map(x => x.tekst).join(" og ") + "!" : ""}${her === null ? "" : " " + STED.navn(her) + "."}${n > 1 ? ` Om ${n} netter.` : ""}`;
}
const nettSi = x => x.netter === 0 ? `I dag er det ${x.tekst}!` : `${netterTekst(x.netter)} ${x.id === "bytte" ? "til: " + x.tekst : tilTekst(x)}.`;
LESE.netter = () => { const x = valgtGlede(gledes()), naa = STED.paa(iDag()); return `${naa === null ? "" : "I dag: " + STED.navn(naa) + ". "}${x ? nettSi(x) : ""}`; };
HANDLING.glede = k => { nettValg = k.dataset.id; PLING.trykk(); tegn(); const x = valgtGlede(gledes()); if (x) { si(nettSi(x)); if (x.netter === 0) { konfetti(); PLING.hurra(); } } };
HANDLING.kaldag = k => {
  dagValgt = k.dataset.dato; const t = dagSi(fraIso(dagValgt), gledes());
  document.querySelectorAll(".kd.valgt").forEach(x => x.classList.remove("valgt")); k.classList.add("valgt");
  $("kal-si").textContent = t; PLING.trykk(); si(t);
};
ETTER.netter = () => { const x = valgtGlede(gledes()); if (x && x.netter === 0 && !ETTER.feiret) { ETTER.feiret = iso(iDag()); konfetti(); } };
