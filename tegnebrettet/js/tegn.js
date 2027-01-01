// Selve tegningen: verktøyene, fargene, det som skjer når barnet tegner, og automatisk lagring.
const VERKTOY = [
  // id, ord under ikonet, med i «Enkel»
  ["tusj", "Tusj", 1], ["stift", "Stift", 1], ["blyant", "Blyant", 1], ["maling", "Maling", 1], ["penn", "Penn", 0], ["marker", "Marker", 0], ["spray", "Spray", 0], ["neon", "Glød", 0],
  ["regnbue", "Regnbue", 1], ["glitter", "Glitter", 1], ["stempel", "Stempel", 1], ["fyll", "Fyll", 1], ["visk", "Visk", 1], ["form", "Form", 0], ["tekst", "Ord", 0], ["hent", "Hent", 0]
];
const VERKTOY_HJELP = {
  tusj: "Tusj. Den lager glatte, tette streker.", stift: "Fargestift. Du ser papiret gjennom fargen.", blyant: "Blyant. Hold pennen på skrå, så kan du skyggelegge.", maling: "Vannmaling. Mal to farger oppå hverandre, og se hva som skjer.",
  penn: "Penn. Trykk hardt for tykk strek og lett for tynn.", marker: "Marker. Du kan se gjennom den.", spray: "Spray. Hold stille, så blir det tettere.", neon: "Glød. Den lyser best på svart papir.",
  regnbue: "Regnbue. Fargen skifter mens du tegner.", glitter: "Glitter. Det glitrer og skinner.", stempel: "Stempel. Trykk på arket, eller dra for å lage mange.", fyll: "Fyll. Trykk inni noe, så får det farge.",
  visk: "Viskelær. Det tar bort det du tegner over.", form: "Former. Dra på arket for å lage en sirkel, en stjerne eller et hjerte.", tekst: "Ord. Trykk på arket og skriv.", hent: "Hent farge. Trykk på en farge i tegningen for å bruke den."
};
const PALETT = [
  ["#e8322b", "rød"], ["#ff8a1f", "oransje"], ["#ffd21f", "gul"], ["#8ed63f", "lysegrønn"], ["#2fa84f", "grønn"], ["#15663a", "mørkegrønn"],
  ["#1fb8ad", "turkis"], ["#6ec6ff", "lyseblå"], ["#2b6be8", "blå"], ["#1d2f7a", "mørkeblå"], ["#8a4fd8", "lilla"], ["#c4a5f5", "lyselilla"],
  ["#ff8fc0", "rosa"], ["#f0348c", "knallrosa"], ["#f8d3b5", "lys beige"], ["#e0a878", "beige"], ["#a86b41", "lysebrun"], ["#5f3a24", "mørkebrun"],
  ["#1b1a22", "svart"], ["#5a5a66", "mørkegrå"], ["#a5a5b0", "grå"], ["#ffffff", "hvit"], ["#d9a520", "gull"], ["#8f1d2c", "vinrød"]
];
// Navnet på en hvilken som helst farge: den nærmeste i en litt større liste. Noen navn står flere ganger,
// for eksempel «brun», fordi de dekker mange farger.
const FARGENAVN = [...PALETT, ["#7a4a24", "brun"], ["#74502a", "brun"], ["#8a5a2b", "brun"], ["#fff3a0", "lysegul"], ["#ff6b5a", "lakserød"], ["#fb7056", "lakserød"], ["#4b2a80", "mørkelilla"], ["#4e3a70", "mørkelilla"],
  ["#b9f0e6", "mintgrønn"], ["#7d8f2c", "olivengrønn"], ["#66622a", "olivengrønn"], ["#d8d8de", "lysegrå"], ["#ffc1d8", "lyserosa"], ["#f3948e", "rosa"], ["#fdb06a", "lys oransje"], ["#cfe9ff", "himmelblå"], ["#96b2f2", "lyseblå"],
  ["#93b894", "lysegrønn"], ["#a5d8a0", "lysegrønn"], ["#2b8b9b", "turkis"], ["#a87cbc", "lyselilla"], ["#b24fae", "lilla"], ["#b83a7d", "lilla"], ["#8376e0", "lilla"], ["#702f45", "vinrød"], ["#6e3a68", "mørkelilla"], ["#35503f", "mørkegrønn"], ["#354a78", "mørkeblå"], ["#6b6675", "grå"], ["#808a7c", "grå"], ["#bc5555", "rødbrun"]];
// Oklab: der er like store avstander omtrent like store for øyet
function oklab(h) {
  const [r, g, b] = PENSLER.rgb(h).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
  const l = Math.cbrt(.4122 * r + .5363 * g + .0515 * b), m = Math.cbrt(.2119 * r + .6807 * g + .1074 * b), s = Math.cbrt(.0883 * r + .2817 * g + .63 * b);
  return [.2105 * l + .7936 * m - .0041 * s, 1.978 * l - 2.4286 * m + .4506 * s, .0259 * l + .7828 * m - .8087 * s];
}
let navneliste = null;
function fargenavn(h) {
  navneliste = navneliste || FARGENAVN.map(([f, n]) => [oklab(f), n]);
  const o = oklab(h); let best = 1e9, navn = "";
  for (const [f, n] of navneliste) { const d = (o[0] - f[0]) ** 2 + 3 * ((o[1] - f[1]) ** 2 + (o[2] - f[2]) ** 2); if (d < best) { best = d; navn = n; } }
  return navn;
}

const TEGN = (() => {
  let T = null;                // { meta, motor }
  let sym = 0, handling = null, ko = [], spaa = [], tikk = 0, hold = null, sistLagret = 0, spiss = null, forste = null;
  const motor = () => T && T.motor;

  // ---------- Åpne og lukke ----------
  // Hvor mange lag det er plass til. iPad stopper siden hvis lerretene blir for store til sammen.
  function maksLag(b, h) { const mb = b * h * 4 / 1e6, tak = erTelefon() ? 90 : (navigator.deviceMemory && navigator.deviceMemory < 4 ? 110 : 175); return klem(Math.floor(tak / mb) - 2, 3, 8); }
  function arkMaal(slag) {
    const liggende = innerWidth > innerHeight, tlf = erTelefon();
    if (slag === "leksjon") return tlf ? [1200, 1200] : [1800, 1800];
    if (slag === "farge") return tlf ? [1600, 1200] : [2200, 1650];
    if (slag === "side") return tlf ? [1280, 960] : [1840, 1380];
    if (slag === "film") return tlf ? [880, 660] : [1200, 900];
    const [a, b] = tlf ? [1720, 1180] : [2360, 1640];
    return liggende ? [a, b] : [b, a];
  }
  async function ny(valg = {}) {
    // Et tomt ark skal ikke begynne med viskelæret
    if (/^(visk|hent|tekst)$/.test(INNST.verktoy)) { INNST.verktoy = "tusj"; lagreInnst(); }
    const slag = valg.slag || "tegning", [b, h] = arkMaal(slag), m = new Motor({ b, h, maksLag: slag === "film" ? 24 : maksLag(b, h), minne: erTelefon() ? 45e6 : 90e6 });
    m.film = slag === "film";
    m.lag.push(m.nyttLag(m.film ? "Bilde 1" : "Lag 1"));
    if (valg.papir) m.papir = valg.papir;
    const meta = Object.assign({ id: LAGER.nyId(), slag, navn: "", laget: Date.now(), endret: Date.now() }, valg.papir ? { papir0: valg.papir } : null, valg.meta);
    await vis({ meta, motor: m });
    if (valg.etter) valg.etter(m);
    return meta;
  }
  async function apne(id) {
    if (T && T.meta.id === id) { visSkjerm("s-tegn"); return true; }
    const meta = await LAGER.hentMeta(id); if (!meta || !LAGER.min(meta)) return false;
    // Ligger tegningen bare på kontoen, hentes den først
    const henter = meta.bare && (() => { const si = () => brod("Henter tegningen …", "last"); si(); return setInterval(si, 1500); })(); let r;
    try { r = await LAGER.hent(id, { maksLag: meta.slag === "film" ? 24 : maksLag(meta.b, meta.h), minne: erTelefon() ? 45e6 : 90e6 }); }
    catch (e) { console.error(e); setTimeout(() => brod(henter ? "Får ikke hentet tegningen. Sjekk nettet." : "Tegningen kan ikke åpnes her.", "galleri"), 500); return false; }
    finally { clearInterval(henter); if (henter && $("brod")) $("brod").classList.remove("vis"); }
    if (!r) return false;
    if (location.hash !== "#tegn/" + id) { r.motor.slipp(); return true; }     // barnet har gått videre mens den ble hentet
    await vis(r); return true;
  }
  // Tegnet videre på en annen enhet: bytter ut den som er åpen. Kalles bare når «urort» er sann (synk.js).
  async function byttUt(id, legg) {
    if (!T || T.meta.id !== id || !urort()) return false;
    await lukk(); const ok = await legg(); if (location.hash === "#tegn/" + id) await apne(id);
    if (ok) brod("Tegnet videre på en annen enhet", "igjen"); return ok;
  }
  const urort = () => !!T && !handling && !lagrer && !TEKST.aktiv && !T.motor.lag.some(l => l.endret) && T.motor.loggFra === Infinity && !document.querySelector("dialog[open]");
  async function vis(ny) {
    await lukk();
    T = ny; sym = T.meta.sym || 0;
    const m = T.motor;
    m.vedEndring = (steg, gjennomAngring) => { visLag(); planlegg(); knapper(); if (steg && steg.op && steg.op.t === "papir") visPapir(); if (!steg || !steg.fliser) FILM.vis(); else FILM.miniatyr(); };
    if (T.meta.ark) {
      m.strektegning = await FARGELEGG.bilde(T.meta.ark, m.pb, m.ph);
      const g = FARGELEGG.grense(m.strektegning, m.pb, m.ph); m.grense = g;
    }
    document.body.classList.add("i-tegning");
    visSkjerm("s-tegn");
    $("linjer").replaceChildren(...(m.strektegning ? [m.strektegning] : []));
    $("s-tegn").classList.toggle("film", !!m.film); $("s-tegn").classList.toggle("leksjonmodus", !!T.meta.leksjon);
    LEKSJON.vis(T.meta); FILM.vis();
    visPapir(); visLag(); tegnTopp(); tegnVerktoy(); tegnFarger(); visSpeil();
    SYN.nyttArk(m.b, m.h); requestAnimationFrame(() => SYN.nyStorrelse());
    skriv("tegnebrett-apen", T.meta.id);
    LAGER.trygg();
  }
  // Lagrer og gir minnet tilbake
  async function lukk() {
    if (!T) return;
    // Et ord som ennå ligger løst, festes, så det ikke blir borte
    SYN.slipp(); lukkKort(); TEKST.ferdig();
    await lagreNaa();
    const m = T.motor, { id } = T.meta, rort = T.motor.logg.length > 0; T = null; m.slipp(); if (rort) TSYNK.endret(id);
    $("lagene").replaceChildren(); $("linjer").replaceChildren(); $("mal").replaceChildren(); spiss = null;
    LEKSJON.lukk(); FILM.lukk(); TALE.stopp();
    document.body.classList.remove("i-tegning");
    skriv("tegnebrett-apen", null);
  }

  // ---------- Automatisk lagring ----------
  let lagrer = null, tid = 0, forsok = 0;
  function planlegg() {
    clearTimeout(tid);
    // Vent til barnet har sluttet å tegne et lite øyeblikk, men ikke mer enn 25 sekunder
    tid = setTimeout(() => { if (handling && Date.now() - sistLagret < 25000) planlegg(); else lagreNaa(); }, Date.now() - sistLagret > 25000 ? 900 : 2600);
  }
  async function lagreNaa() {
    clearTimeout(tid);
    if (lagrer) { await lagrer; }
    if (!T) return;
    const { meta, motor: m } = T;
    if (!m.lag.some(l => l.endret) && m.loggFra === Infinity) return;
    if (!m.logg.length && !meta.steg && !meta.behold) return;    // et tomt ark trenger ikke plass i galleriet
    lagrer = LAGER.lagre(meta, m).then(() => { sistLagret = Date.now(); forsok = 0; }).catch(e => {
      if (e && e.name === "QuotaExceededError") brod("Det er fullt på enheten. Slett noen tegninger.", "galleri"); else if (++forsok < 4) tid = setTimeout(lagreNaa, 4000);
    }).then(() => { lagrer = null; });
    return lagrer;
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && T) { SYN.slipp(); lagreNaa(); } });
  addEventListener("pagehide", () => { if (T) lagreNaa(); });

  // ---------- Det som vises på arket ----------
  function visPapir() {
    const m = motor(), p = $("papir"); p.style.background = m.papir.farge; p.replaceChildren();
    if (m.papir.slag !== "hvit") { const c = PENSLER.lerret(Math.round(m.pb / 2), Math.round(m.ph / 2)); PAPIR.tegn(c.getContext("2d"), m.papir, c.width, c.height, c.width / m.b); p.append(c); }
  }
  function visLag() {
    const m = motor(), H = $("lagene"); if (!m) return;
    const film = m.film;
    m.lag.forEach((l, i) => {
      if (!l.el) { l.el = document.createElement("div"); l.el.className = "lag"; }
      if (l.c.parentNode !== l.el) l.el.prepend(l.c);
      const syn = film ? (i === m.aktiv || (i === m.aktiv - 1 && FILM.skall)) : l.synlig;
      l.el.style.display = syn ? "" : "none"; l.el.style.opacity = film ? (i === m.aktiv ? 1 : .22) : l.dekk;
    });
    const el = m.lag.map(l => l.el);
    if (el.length !== H.children.length || el.some((e, i) => H.children[i] !== e)) H.replaceChildren(...el);
    const na = m.na.el;
    if (m.strekC.parentNode !== na) { na.append(m.strekC); m.strekC.className = "strek"; }
    if (!spiss) { spiss = PENSLER.lerret(640, 640); spiss.className = "spiss"; spiss.cx = spiss.getContext("2d", { desynchronized: true }); }
    if (spiss.parentNode !== na) na.append(spiss);
  }
  function visSpeil() {
    const m = motor(), el = $("speillinjer"); el.innerHTML = "";
    if (!sym || !m) return;
    const b = m.b, h = m.h, n = sym === 2 ? 1 : sym === 4 ? 2 : sym, r = Math.hypot(b, h);
    let t = "";
    for (let i = 0; i < n; i++) { const v = Math.PI / 2 + i * Math.PI / n, x = Math.cos(v) * r, y = Math.sin(v) * r; t += `<path d="M${b / 2 - x} ${h / 2 - y}L${b / 2 + x} ${h / 2 + y}"/>`; }
    el.innerHTML = `<svg viewBox="0 0 ${b} ${h}">${t}</svg>`;
  }
  function settSpeil(n) { sym = n; if (T) { T.meta.sym = n; visSpeil(); tegnTopp(); } }

  // ---------- Verktøy og farger ----------
  const pensel = id => PENSLER.P[id || INNST.verktoy];
  const str = id => { const v = id || INNST.verktoy, p = pensel(v); return INNST.str[v] || (p ? p.str[2] : v === "form" ? 20 : v === "tekst" ? 150 : 20); };
  const STRUTVALG = id => { const p = pensel(id); return p ? p.str : id === "tekst" ? [50, 500, 150] : [3, 90, 20]; };
  const fireStr = id => { const [a, b, m] = STRUTVALG(id); return [Math.sqrt(a * m) * .9, m, Math.pow(m, .55) * Math.pow(b, .45), b * .92].map(Math.round); };

  function velgVerktoy(id, stille) {
    const samme = INNST.verktoy === id;
    if (id !== "tekst") TEKST.ferdig();
    INNST.verktoy = id; lagreInnst();
    if (!samme) { LYD.trykk(); lukkKort(); }
    tegnVerktoy(); tegnFarger();
    if (id === "stempel") STEMPLER.gjorKlar(INNST.stempel, INNST.farge);
    if (stille) return;
    if (samme) { $("penselkort").hidden ? visKort() : lukkKort(); }
    else if (id === "stempel" || id === "form") visKort();
  }
  function velgFarge(f, { stille, nylig = true } = {}) {
    INNST.farge = f;
    if (nylig && !PALETT.some(p => p[0] === f)) { INNST.nylig = [f, ...INNST.nylig.filter(x => x !== f)].slice(0, 6); }
    lagreInnst();
    // Viskelæret har ingen farge: velger man en farge, vil man tegne igjen
    if (INNST.verktoy === "visk" || INNST.verktoy === "hent") velgVerktoy(INNST.forrige || "tusj", true);
    if (INNST.verktoy === "stempel") STEMPLER.gjorKlar(INNST.stempel, f);
    if (!stille) LYD.trykk();
    tegnFarger(); TEKST.oppdater(); if (!$("penselkort").hidden) VINDU.kortForhand();
  }
  function tegnVerktoy() {
    const alt = INNST.modus === "alt", v = INNST.verktoy;
    if (v !== "visk" && v !== "hent") INNST.forrige = v;
    let liste = VERKTOY.filter(x => alt || x[2]);
    if (motor() && motor().film) liste = liste.filter(x => x[0] !== "tekst" || alt);
    $("verktoy").className = alt ? "alt" : "enkel";
    $("verktoy").innerHTML = liste.map(([id, ord]) => `<button type="button" class="vk" data-v="${id}" aria-pressed="${id === v}">${IKONER.svg(id)}<span>${ord}</span></button>`).join("");
    const paa = $("verktoy").querySelector("[aria-pressed=true]");
    if (paa && $("verktoy").scrollWidth > $("verktoy").clientWidth + 4) $("verktoy").scrollLeft = paa.offsetLeft - $("verktoy").clientWidth / 2 + 30;
    $("flate").dataset.v = v;
  }
  function tegnFarger() {
    const f = INNST.farge, v = INNST.verktoy, st = str(), fire = fireStr(v);
    const naer = fire.reduce((b, x, i) => Math.abs(Math.log(x / st)) < Math.abs(Math.log(fire[b] / st)) ? i : b, 0);
    const uten = v === "fyll" || v === "hent";
    $("fargepanel").innerHTML = `<button type="button" class="na" id="na" style="--f:${f}" aria-label="Pensel: ${fargenavn(f)}"><i></i><span>${esc(fargenavn(f))}</span></button>
      <div class="str" ${uten ? 'data-av="1"' : ""} role="group" aria-label="Tykkelse">${fire.map((s, i) => `<button type="button" data-str="${s}" aria-pressed="${i === naer && !uten}" aria-label="${["Tynn", "Middels", "Tykk", "Kjempetykk"][i]}"><i style="--d:${[8, 14, 21, 29][i]}px"></i></button>`).join("")}</div>
      <div class="paler"><div class="pal">${PALETT.map(([h, n]) => `<button type="button" class="fg" data-f="${h}" style="--f:${h}" aria-pressed="${h === f}" aria-label="${n}"></button>`).join("")}</div>
      ${INNST.nylig.length ? `<div class="pal nylig" aria-label="Dine farger">${INNST.nylig.map(h => `<button type="button" class="fg" data-f="${esc(h)}" style="--f:${esc(h)}" aria-pressed="${h === f}" aria-label="${fargenavn(h)}"></button>`).join("")}</div>` : ""}</div>
      <div class="fk"><button type="button" class="vk" id="bland">${IKONER.svg("bland")}<span>Bland</span></button><button type="button" class="vk" id="flere">${IKONER.svg("flere")}<span>Flere</span></button></div>`;
    oppdaterRing();
  }
  function settStr(s) { INNST.str[INNST.verktoy] = Math.round(s); lagreInnst(); oppdaterRing(); TEKST.oppdater(); }

  function tegnTopp() {
    if (!T) return;
    const alt = INNST.modus === "alt", film = T.motor.film, leks = T.meta.leksjon;
    const k = (id, ik, ord, kl = "", pa) => `<button type="button" class="tk ${kl}" id="${id}" ${pa != null ? `aria-pressed="${pa}"` : ""}>${IKONER.svg(ik)}<span>${ord}</span></button>`;
    $("topplinje").innerHTML = k("t-hjem", T.meta.bok ? "bok" : "hjem", T.meta.bok ? "Boka" : "Hjem") + k("t-angre", "angre", "Angre") + k("t-gjenta", "gjenta", "Gjør om") +
      `<div class="tt"><b>${esc(T.meta.oppdrag || T.meta.navn || "")}</b>${T.meta.oppdrag ? `<button type="button" class="rund liten" id="t-les" aria-label="Les høyt">${IKONER.svg("les")}</button>` : ""}</div>` +
      (alt && !film ? k("t-lag", "lag", "Lag", T.meta.ark ? "smal" : "") : "") + (kanInne() ? k("t-inne", "inne", "Innenfor", "", !!INNST.inne) : "") + (!leks || alt ? k("t-speil", "speil", "Speil", T.meta.ark ? "smal" : "", sym > 0) : "") + (T.meta.ark ? "" : k("t-papir", "papir", "Papir", "smal")) + k("t-mer", "mer", "Mer") + k("t-ferdig", "ferdig", "Ferdig", "gronn");
    knapper();
  }
  function knapper() { const m = motor(); if (!m || !$("t-angre")) return; $("t-angre").disabled = !m.kan(-1); $("t-gjenta").disabled = !m.kan(1); }

  // Kortet med tykkelse og andre valg for penselen
  function visKort() { VINDU.kort(); $("penselkort").hidden = false; }
  function lukkKort() { $("penselkort").hidden = true; }

  // ---------- Angre ----------
  async function angre(vei) {
    const m = motor(); if (!m) return;
    TEKST.avbryt();
    if (m.s || handling) return;
    if (!m.kan(vei)) return;
    vei < 0 ? LYD.angre() : LYD.gjenta();
    await m.steg(vei);
  }

  // ---------- Når barnet tegner ----------
  function valg(e) {
    const visk = e && e.pointerType === "pen" && (e.buttons & 32 || e.button === 5), id = visk ? "visk" : INNST.verktoy, p = pensel(id);
    return { pensel: id, farge: INNST.farge, str: str(id), dekk: id === "visk" ? 1 : INNST.dekk[id] || 1, stab: INNST.stab[id] == null ? p.stab : INNST.stab[id], sym, myk: INNST.viskMyk, inne: null, trykk: !!e && e.pointerType === "pen", stempel: id === "stempel" ? INNST.stempel : null };
  }
  // Er «Innenfor» på i et fargeleggingsbilde, holdes streken i feltet den begynner i
  const kanInne = () => !!(T && T.meta.ark && motor().strektegning), innenfor = h => (INNST.inne && kanInne() ? [Math.round(h.x), Math.round(h.y)] : null);
  function byttInne() { INNST.inne = !INNST.inne; lagreInnst(); LYD.trykk(); tegnTopp(); brod(INNST.inne ? "Nå holder fargen seg innenfor linjene" : "Nå kan du tegne over linjene", "inne"); }
  function kanTegne() {
    const l = motor().na;
    if (l.laas) { LYD.nei(); brod("Laget er låst", "laas"); return false; }
    if (!l.synlig && !motor().film) { LYD.nei(); brod("Laget er skjult", "oyeav"); return false; }
    return true;
  }
  function begynn(h, e) {
    LYD.klar(); lukkKort();
    const m = motor(); if (!m || m.opptatt) { handling = null; return; }
    if (TEKST.aktiv) { TEKST.ferdig(); handling = { slag: "ingen" }; return; }
    if (AVSPILL.gaar) AVSPILL.stopp();
    const v = INNST.verktoy; forste = h;
    if (v === "hent") { handling = { slag: "hent" }; hent(h); return; }
    if (!kanTegne()) { handling = { slag: "ingen" }; return; }
    if (v === "fyll" || v === "tekst") { handling = { slag: v }; return; }
    if (v === "form") { handling = { slag: "form", o: { t: "form", form: INNST.form, fyll: INNST.formFyll, farge: INNST.farge, str: str(), dekk: INNST.dekk.form || 1, sym, inne: innenfor(h), x0: h.x, y0: h.y, x1: h.x, y1: h.y } }; return; }
    const g = valg(e); g.inne = innenfor(h);
    if (g.stempel && !STEMPLER.bilde(g.stempel, g.farge)) {
      // Stempelet er ikke tegnet ferdig ennå (tar noen millisekunder). Ta vare på trykket og bruk det straks det er klart.
      const w = handling = { slag: "venter", ko: [], ferdig: null };
      STEMPLER.gjorKlar(g.stempel, g.farge).then(c => {
        if (handling !== w) return; handling = null; if (!c) return;
        begynn(h, e); if (w.ko.length) flytt(w.ko, []); if (w.ferdig) slutt(w.ferdig.h);
      });
      return;
    }
    const s = m.begynn(g), bl = m.blanding(g);
    m.strekC.style.opacity = bl.alfa; m.strekC.style.mixBlendMode = bl.modus === "source-over" ? "" : bl.modus;
    m.strekC.style.visibility = s.pensel.visk ? "hidden" : "";
    s.legg(h.x, h.y, h.p, h.t, 0); s.vis();
    if (s.pensel.stempel) LYD.stempel();
    handling = { slag: "strek", s, g, lengde: 0, x: h.cx, y: h.cy, ro: performance.now() };
    // Hold inne uten å bevege deg: hent fargen under fingeren
    clearTimeout(hold);
    if (!s.pensel.holder && !s.pensel.stempel && !s.pensel.visk) hold = setTimeout(() => {
      if (handling && handling.slag === "strek" && handling.lengde < 6) { m.avbryt(); rydd(); handling = { slag: "hent", etterHold: true }; hent(forste); }
    }, 620);
    if (!tikk) tikk = requestAnimationFrame(tegnNeste);
  }
  function flytt(p, forutsett) {
    if (!handling) return;
    const h = p[p.length - 1];
    if (handling.slag === "strek" || handling.slag === "perfekt") { ko.push(...p); spaa = forutsett; if (!tikk) tikk = requestAnimationFrame(tegnNeste); return; }
    if (handling.slag === "venter") { handling.ko.push(...p); return; }
    if (handling.slag === "hent") { hent(h); return; }
    if (handling.slag === "form") {
      const o = handling.o; o.x1 = h.x; o.y1 = h.y;
      // Nesten like bred som høy: gjør den helt jevn. Nesten vannrett eller loddrett strek: rett den.
      const dx = o.x1 - o.x0, dy = o.y1 - o.y0;
      if (o.form === "linje") { if (Math.abs(dy) < Math.abs(dx) * .06) o.y1 = o.y0; if (Math.abs(dx) < Math.abs(dy) * .06) o.x1 = o.x0; }
      else if (Math.abs(Math.abs(dx) - Math.abs(dy)) < Math.max(Math.abs(dx), Math.abs(dy)) * .13) o.y1 = o.y0 + Math.sign(dy) * Math.abs(dx);
      // For en form er det feltet under midten som gjelder
      if (o.inne && o.form !== "linje") o.inne = [Math.round((o.x0 + o.x1) / 2), Math.round((o.y0 + o.y1) / 2)];
      const m = motor(); m.strekC.style.opacity = o.dekk; m.strekC.style.mixBlendMode = ""; m.strekC.style.visibility = "";
      m.tegnForm(o);
    }
  }
  function tegnNeste(naa) {
    tikk = 0;
    const m = motor(); if (!m || !handling) { ko = []; return; }
    if (handling.slag === "perfekt") { const h = ko.pop(); ko = []; if (h) dra(h); return; }
    if (handling.slag !== "strek") { ko = []; return; }
    const s = handling.s, a = handling;
    for (const h of ko) {
      const d = Math.hypot(h.cx - a.x, h.cy - a.y);
      if (d > 4) { a.x = h.cx; a.y = h.cy; a.lengde += d; a.ro = naa; a.sus = d / Math.max(4, h.dt); }
      s.legg(h.x, h.y, h.p, h.t, h.dt);
    }
    if (!ko.length && s.pensel.holder && s.sist && naa - (a.sprut || 0) > 30) { a.sprut = naa; s.legg(s.sist.x, s.sist.y, s.sist.p, s.sist.t, 30); }
    ko = []; s.vis(); tegnSpiss(s, spaa); spaa = [];
    if (s.pensel.id === "blyant" || s.pensel.id === "stift") LYD.sus(naa - a.ro < 60 ? Math.min(.05, .008 + (a.sus || 0) * .02) : 0, s.pensel.id === "stift" ? 1500 : 3200);
    // Hold stille på slutten av streken, så blir den en pen form
    if (INNST.holdForm && a.lengde > 90 && naa - a.ro > 620 && !a.provd && !s.pensel.holder && !s.pensel.stempel && !s.pensel.visk) { a.provd = true; perfekt(); return; }
    if (a.provd && naa - a.ro < 60) a.provd = false;
    tikk = requestAnimationFrame(tegnNeste);
  }
  // Den siste lille biten, fra der glattingen har kommet og frem til pennespissen. Tegnes på et lite lerret som tømmes hver gang.
  function tegnSpiss(s, spaadd) {
    if (!spiss) return;
    const id = s.pensel.id;
    if (!["tusj", "penn", "blyant", "stift", "regnbue", "neon"].includes(id) || s.sym || !s.sist || s.dekk < 1) { spiss.hidden = true; return; }
    const cx = spiss.cx, x = Math.round(s.ute.x - 320), y = Math.round(s.ute.y - 320), k = SYN.ENHET;
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, 640, 640); cx.translate(-x, -y);
    cx.lineCap = cx.lineJoin = "round"; cx.lineWidth = id === "neon" ? s.w * .5 : s.w;
    cx.strokeStyle = id === "blyant" || id === "stift" ? PENSLER.korn(cx, s.farge, id, 1) : id === "regnbue" ? `hsl(${(s.fra * .32 + s.fro % 360) % 360} 92% 58%)` : id === "neon" ? PENSLER.bland(s.farge, "#ffffff", .7) : s.farge;
    cx.beginPath(); cx.moveTo(s.ute.x, s.ute.y); cx.lineTo(s.pos.x, s.pos.y); cx.lineTo(s.sist.x, s.sist.y);
    for (const p of spaadd) cx.lineTo(p.x, p.y);
    cx.stroke();
    // Heller ikke spissen skal vises utenfor feltet
    const u = motor().utenfor; if (u) { cx.globalCompositeOperation = "destination-out"; cx.drawImage(u, 0, 0, u.width * 2, u.height * 2); cx.globalCompositeOperation = "source-over"; }
    spiss.hidden = false; spiss.style.transform = `translate(${x / k}px,${y / k}px)`;
  }
  function rydd() { ko = []; spaa = []; clearTimeout(hold); if (spiss) { spiss.hidden = true; } LYD.sus(0, 2000); const m = motor(); if (m) { m.strekC.style.visibility = ""; } }

  function slutt(h) {
    const a = handling, m = motor(); clearTimeout(hold);
    if (!a || !m) { handling = null; rydd(); return; }
    if (a.slag === "venter") { a.ferdig = { h }; return; }
    if (a.slag === "strek") {
      for (const q of ko) a.s.legg(q.x, q.y, q.p, q.t, q.dt);
      if (h && Math.hypot(h.x - a.s.sist.x, h.y - a.s.sist.y) > 1) a.s.legg(h.x, h.y, a.s.sist.p, a.s.sist.t, h.dt);
      handling = null; rydd(); m.avslutt(); m.strekC.style.opacity = 1; m.strekC.style.mixBlendMode = ""; ettStrek();
    } else if (a.slag === "perfekt") { handling = null; rydd(); m.avslutt(); m.strekC.style.opacity = 1; m.strekC.style.mixBlendMode = ""; }
    else if (a.slag === "form") { handling = null; if (Math.hypot(a.o.x1 - a.o.x0, a.o.y1 - a.o.y0) > 12) { m.fest(a.o); LYD.plopp(); ettStrek(); } else m.glemForm(); m.strekC.style.opacity = 1; }
    else {
      handling = null; $("lupe").hidden = true;
      const naer = h && Math.hypot(h.cx - forste.cx, h.cy - forste.cy) < 16;
      if (a.slag === "fyll" && naer) fyll(forste);
      if (a.slag === "tekst" && naer) TEKST.ny(forste);
      if (a.slag === "hent" && a.farge) { velgFarge(a.farge); brod(fargenavn(a.farge), "hent"); if (INNST.verktoy === "hent") velgVerktoy(INNST.forrige || "tusj", true); }
    }
    rydd();
  }
  function avbryt() { const m = motor(); if (handling && (handling.slag === "strek" || handling.slag === "perfekt")) m.avbryt(); if (handling && handling.slag === "form") m.glemForm(); handling = null; $("lupe").hidden = true; rydd(); if (m) { m.strekC.style.opacity = 1; m.strekC.style.mixBlendMode = ""; } }
  function ettStrek() { LEKSJON.tegnet(); }

  function fyll(h) {
    const m = motor(); if (h.x < 0 || h.y < 0 || h.x >= m.b || h.y >= m.h) return;
    let funnet = false;
    for (const M of PENSLER.speil(sym, m.b / 2, m.h / 2)) { // speilvendt fylling også
      const op = m.fyll(M[0] * h.x + M[2] * h.y + M[4], M[1] * h.x + M[3] * h.y + M[5], { farge: INNST.farge, dekk: INNST.dekk.fyll || 1, tol: INNST.tol, tett: INNST.tett });
      funnet = funnet || !!op;
    }
    if (!funnet) { LYD.nei(); return; }
    LYD.plopp(); plask(h); ettStrek();
  }
  function plask(h) { // en liten ring der fargen landet
    if (rolig()) return;
    const [x, y] = SYN.fra(h.x, h.y), e = document.createElement("div"); e.className = "plask"; e.style.cssText = `left:${x}px;top:${y}px;--f:${INNST.farge}`; $("flate").append(e); setTimeout(() => e.remove(), 520);
  }
  function hent(h) {
    const f = motor().farge(h.x, h.y); if (!f) return;
    handling.farge = f; const l = $("lupe"), x = h.cx - SYN.rute.left, y = h.cy - SYN.rute.top;
    l.hidden = false; l.style.cssText = `left:${klem(x, 70, SYN.rute.width - 70)}px;top:${y < 150 ? y + 110 : y - 90}px;--f:${f}`; l.innerHTML = `<i></i><span>${esc(fargenavn(f))}</span>`;
  }

  // ---------- Hold stille: pen form ----------
  // Punktene langs en ferdig form, som penselen tegner på nytt
  function formPunkter(f) {
    const u = [];
    if (f.slag === "linje") { for (let i = 0; i <= 40; i++) u.push([f.a[0] + (f.b[0] - f.a[0]) * i / 40, f.a[1] + (f.b[1] - f.a[1]) * i / 40]); return u; }
    if (f.slag === "ellipse") { for (let i = 0; i <= 92; i++) { const v = i / 90 * Math.PI * 2 - Math.PI / 2, x = Math.cos(v) * f.rx * f.k, y = Math.sin(v) * f.ry * f.k; u.push([f.cx + x * Math.cos(f.v) - y * Math.sin(f.v), f.cy + x * Math.sin(f.v) + y * Math.cos(f.v)]); } return u; }
    const h = f.hjorner.map(([x, y]) => [f.cx + (x - f.cx) * f.k, f.cy + (y - f.cy) * f.k]);
    h.push(h[0]);
    for (let i = 0; i < h.length - 1; i++) for (let j = 0; j <= 24; j++) { const t = j / 24; u.push([h[i][0] + (h[i + 1][0] - h[i][0]) * t, h[i][1] + (h[i + 1][1] - h[i][1]) * t]); if (j === 24) u.push(u[u.length - 1], u[u.length - 1]); }
    return u;
  }
  function kjenn(p) {
    let l = 0; for (let i = 1; i < p.length; i++) l += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    const a = p[0], b = p[p.length - 1], korde = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (l < 80) return null;
    if (korde > l * .9) { // strek
      let maks = 0; for (const q of p) maks = Math.max(maks, Math.abs((b[0] - a[0]) * (a[1] - q[1]) - (a[0] - q[0]) * (b[1] - a[1])) / korde);
      if (maks > korde * .09) return null;
      const v = Math.atan2(b[1] - a[1], b[0] - a[0]), n = Math.round(v / (Math.PI / 4)) * Math.PI / 4;
      return { slag: "linje", a, b: Math.abs(v - n) < .08 ? [a[0] + Math.cos(n) * korde, a[1] + Math.sin(n) * korde] : b };
    }
    if (korde > l * .22) return null;
    // Jevnt fordelte punkter rundt formen
    const n = 72, r = []; let i = 1, gjort = 0, rest = 0; const q = [...p, a]; let L = l + korde;
    for (let k = 0; k < n; k++) { const maal = k / n * L; while (i < q.length) { const d = Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]); if (gjort + d >= maal) { const t = d ? (maal - gjort) / d : 0; r.push([q[i - 1][0] + (q[i][0] - q[i - 1][0]) * t, q[i - 1][1] + (q[i][1] - q[i - 1][1]) * t]); break; } gjort += d; i++; } }
    if (r.length < 60) return null;
    const cx = r.reduce((s, x) => s + x[0], 0) / r.length, cy = r.reduce((s, x) => s + x[1], 0) / r.length;
    // Hjørner: der retningen snur mest
    const N = r.length, vend = r.map((x, k) => { const f = r[(k + N - 5) % N], g = r[(k + 5) % N]; let v = Math.atan2(g[1] - x[1], g[0] - x[0]) - Math.atan2(x[1] - f[1], x[0] - f[0]); while (v > Math.PI) v -= 2 * Math.PI; while (v < -Math.PI) v += 2 * Math.PI; return Math.abs(v); });
    const hj = []; const orden = vend.map((v, k) => [v, k]).sort((x, y) => y[0] - x[0]);
    for (const [v, k] of orden) { if (v < .72) break; if (hj.every(z => Math.min(Math.abs(z - k), N - Math.abs(z - k)) > 7)) hj.push(k); }
    hj.sort((x, y) => x - y);
    // Ellipse fra spredningen rundt midten
    let xx = 0, yy = 0, xy = 0; for (const [x, y] of r) { xx += (x - cx) ** 2; yy += (y - cy) ** 2; xy += (x - cx) * (y - cy); } xx /= N; yy /= N; xy /= N;
    const vinkel = Math.abs(xy) < .06 * (xx + yy) ? 0 : .5 * Math.atan2(2 * xy, xx - yy), c = Math.cos(vinkel), d = Math.sin(vinkel);
    let A = 0, B = 0; for (const [x, y] of r) { A += ((x - cx) * c + (y - cy) * d) ** 2; B += (-(x - cx) * d + (y - cy) * c) ** 2; }
    let rx = Math.sqrt(2 * A / N), ry = Math.sqrt(2 * B / N); if (Math.abs(rx - ry) < Math.max(rx, ry) * .16) rx = ry = (rx + ry) / 2;
    let feil = 0; for (const [x, y] of r) { const X = ((x - cx) * c + (y - cy) * d) / rx, Y = (-(x - cx) * d + (y - cy) * c) / ry; feil += Math.abs(Math.hypot(X, Y) - 1); } feil /= N;
    const pkt = hj.map(k => r[k]);
    const kantfeil = h => { let s = 0; for (const [x, y] of r) { let m = 1e9; for (let k = 0; k < h.length; k++) { const [x0, y0] = h[k], [x1, y1] = h[(k + 1) % h.length], w = (x1 - x0) ** 2 + (y1 - y0) ** 2, t = klem(((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / w, 0, 1); m = Math.min(m, Math.hypot(x - x0 - t * (x1 - x0), y - y0 - t * (y1 - y0))); } s += m; } return s / N / Math.max(rx, ry); };
    if ((hj.length === 3 || hj.length === 4) && kantfeil(pkt) < Math.min(feil, .1)) {
      let h = pkt;
      if (hj.length === 4) { // nesten rett: gjør det til et ordentlig rektangel
        const v = Math.atan2(h[1][1] - h[0][1], h[1][0] - h[0][0]), m = Math.round(v / (Math.PI / 2)) * Math.PI / 2;
        if (Math.abs(v - m) < .3) { const X = h.map(q => q[0]).sort((a, b) => a - b), Y = h.map(q => q[1]).sort((a, b) => a - b); let x0 = (X[0] + X[1]) / 2, x1 = (X[2] + X[3]) / 2, y0 = (Y[0] + Y[1]) / 2, y1 = (Y[2] + Y[3]) / 2; if (Math.abs((x1 - x0) - (y1 - y0)) < .12 * (x1 - x0)) { const s = ((x1 - x0) + (y1 - y0)) / 4, mx = (x0 + x1) / 2, my = (y0 + y1) / 2; x0 = mx - s; x1 = mx + s; y0 = my - s; y1 = my + s; } h = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
      }
      return { slag: "kant", navn: hj.length === 3 ? "trekant" : "firkant", hjorner: h, cx: h.reduce((s, q) => s + q[0], 0) / h.length, cy: h.reduce((s, q) => s + q[1], 0) / h.length, k: 1 };
    }
    if (feil < .13) return { slag: "ellipse", navn: rx === ry ? "sirkel" : "oval", cx, cy, rx, ry, v: vinkel, k: 1 };
    return null;
  }
  function perfekt() {
    const a = handling, m = motor(), raa = a.s.raa, p = [];
    for (let i = 0; i < raa.length; i += 5) p.push([raa[i] / 8, raa[i + 1] / 8]);
    const f = kjenn(p);
    if (!f) { tikk = requestAnimationFrame(tegnNeste); return; }
    let sum = 0, n = 0; for (let i = 2; i < raa.length; i += 5) { sum += raa[i]; n++; }
    const g = Object.assign({}, a.g, { fro: a.s.fro, stab: 0, trykk: true }), pp = klem(sum / n / 1000, .3, .8);
    handling = { slag: "perfekt", f, g, p: pp, r0: null };
    tegnPerfekt(); LYD.fin(); brod("Fin " + (f.slag === "linje" ? "strek" : f.navn) + "!", "stjerne");
  }
  function tegnPerfekt() {
    const m = motor(), a = handling; spiss.hidden = true;
    m.avbryt(); const s = m.begynn(a.g);
    for (const [x, y] of formPunkter(a.f)) s.legg(x, y, a.p, 0, 8);
    s.vis();
  }
  function dra(h) { // fortsetter å dra: formen følger med
    const a = handling, f = a.f;
    if (!a.fra) { a.fra = h; return; }
    if (!a.drar && Math.hypot(h.cx - a.fra.cx, h.cy - a.fra.cy) < 14) return;
    a.drar = true;
    if (f.slag === "linje") f.b = [h.x, h.y];
    else { const d = Math.hypot(h.x - f.cx, h.y - f.cy); if (!a.r0) a.r0 = d || 1; f.k = klem(d / a.r0, .15, 6); }
    tegnPerfekt();
  }

  // ---------- Ringen som viser hvor tykk penselen er (mus og penn som svever) ----------
  function svev(x, y) {
    const r = $("ring"), p = pensel();
    if (x == null || !p) { r.hidden = true; return; }
    r.hidden = false; r.style.transform = `translate(${x}px,${y}px)`;
  }
  function oppdaterRing() {
    const r = $("ring"), p = pensel(); if (!r) return;
    const d = Math.max(6, str() * SYN.v.s / SYN.ENHET); r.style.setProperty("--d", d + "px");
  }

  const tilPensel = () => { if (INNST.verktoy === "fyll" || INNST.verktoy === "visk") INNST.verktoy = "tusj"; };
  return {
    ny, apne, lukk, vis, lagreNaa, planlegg, angre, begynn, flytt, slutt, avbryt, velgVerktoy, byttInne, tilPensel, velgFarge, tegnVerktoy, tegnFarger, tegnTopp, visLag, visPapir, visSpeil, settSpeil, settStr, str, STRUTVALG, pensel, visKort, lukkKort, svev, oppdaterRing, kjenn, kanTegne,
    get T() { return T; }, get m() { return motor(); }, get sym() { return sym; }, get tegner() { return !!handling; }, get urort() { return urort(); }, byttUt, maksLag
  };
})();

// ---------- Skrive ord på arket ----------
// Ordet ligger løst oppå arket til man trykker «Fest»: det kan dras, gjøres større og dreies.
const SKRIFTER = { baloo: ["Rund", "'Baloo 2', sans-serif", 800], vanlig: ["Vanlig", "'Helvetica Neue', Arial, sans-serif", 700], bok: ["Bok", "Georgia, 'Times New Roman', serif", 700], hand: ["Hånd", "'Bradley Hand', 'Segoe Print', 'Comic Sans MS', cursive", 700], maskin: ["Maskin", "'Courier New', monospace", 700] };
const TEKST = (() => {
  let o = null, maal = [0, 0];
  const el = () => $("tekstramme");
  function sporr(tekst, ferdig) {
    const d = dialog("Skriv", `<form><textarea class="felt stor" rows="2" maxlength="120" autocapitalize="sentences" placeholder="Skriv et ord" aria-label="Skriv">${esc(tekst)}</textarea>
      <div class="brikker" role="group" aria-label="Skrift">${Object.entries(SKRIFTER).map(([id, s]) => `<button type="button" class="brikke" data-skrift="${id}" aria-pressed="${INNST.skrift === id}" style="font-family:${s[1].replace(/"/g, "'")}">${s[0]}</button>`).join("")}</div>
      <div class="rad"><button type="button" class="knapp alt" id="si">${IKONER.svg("les")}<span>Hør ordet</span></button><button class="knapp gronn">Sett på arket</button></div></form>`, { les: "Skriv et ord. Du kan skrive med tastaturet, eller med pennen i ruta.", lukket: v => ferdig(v || null) });
    const f = d.querySelector("textarea");
    d.addEventListener("click", e => { const b = e.target.closest("[data-skrift]"); if (b) { INNST.skrift = b.dataset.skrift; lagreInnst(); d.querySelectorAll("[data-skrift]").forEach(x => x.setAttribute("aria-pressed", x === b)); } if (e.target.closest("#si")) TALE.si(f.value); });
    d.querySelector("form").addEventListener("submit", e => { e.preventDefault(); d.lukk(f.value.trim()); });
    setTimeout(() => f.focus(), 60);
  }
  function ny(h) { sporr("", t => { if (!t || !TEGN.m) return; o = { t: "tekst", tekst: t, x: h.x, y: h.y, vinkel: 0, str: TEGN.str("tekst"), farge: INNST.farge, dekk: INNST.dekk.tekst || 1, skrift: SKRIFTER[INNST.skrift][1], vekt: SKRIFTER[INNST.skrift][2] }; tegn(); ramme(); }); }
  function tegn() { const m = TEGN.m; m.strekC.style.opacity = o.dekk; m.strekC.style.mixBlendMode = ""; maal = m.tegnTekst(o); }
  function ramme() {
    const e = el(); e.hidden = false;
    if (!e.firstChild) e.innerHTML = `<div class="tr-boks"><button type="button" class="tr-kn slett" aria-label="Fjern">${IKONER.svg("lukk")}</button><button type="button" class="tr-kn endre" aria-label="Skriv på nytt">${IKONER.svg("navn")}</button><button type="button" class="tr-kn ok" aria-label="Fest ordet">${IKONER.svg("ferdig")}</button><button type="button" class="tr-kn drei" aria-label="Dra for å gjøre større eller dreie">${IKONER.svg("igjen")}</button></div>`;
    plasser();
  }
  function plasser() {
    if (!o) return; const e = el(), v = SYN.v, [x, y] = SYN.fra(o.x, o.y), k = v.s / SYN.ENHET;
    e.style.transform = `translate(${x}px,${y}px) rotate(${v.a + o.vinkel}rad)`; const b = e.firstChild; b.style.width = Math.max(110, maal[0] * k + 26) + "px"; b.style.height = Math.max(64, maal[1] * k + 12) + "px";
  }
  function oppdater() { if (!o) return; o.farge = INNST.farge; o.str = o.str; tegn(); plasser(); }
  function ferdig() { if (!o) return; const m = TEGN.m; tegn(); const op = o; o = null; el().hidden = true; m.fest(op); m.strekC.style.opacity = 1; LYD.stempel(); }
  function avbryt() { if (!o) return; o = null; el().hidden = true; if (TEGN.m) TEGN.m.glemForm(); }
  function start() {
    const e = el(); let d = null;
    e.addEventListener("pointerdown", h => {
      if (!o) return; const kn = h.target.closest("button"); if (kn && !kn.classList.contains("drei")) return;
      h.preventDefault(); try { e.setPointerCapture(h.pointerId); } catch (x) {}
      const [x, y] = SYN.til(h.clientX, h.clientY); d = { x, y, ox: o.x, oy: o.y, drei: !!kn, r: Math.hypot(x - o.x, y - o.y) || 1, v: Math.atan2(y - o.y, x - o.x), str: o.str, vinkel: o.vinkel };
    });
    e.addEventListener("pointermove", h => {
      if (!d || !o) return; const [x, y] = SYN.til(h.clientX, h.clientY);
      if (d.drei) { o.str = klem(d.str * Math.hypot(x - o.x, y - o.y) / d.r, 30, 900); let v = d.vinkel + Math.atan2(y - o.y, x - o.x) - d.v; if (Math.abs(v) < .08) v = 0; o.vinkel = v; } else { o.x = d.ox + x - d.x; o.y = d.oy + y - d.y; }
      tegn(); plasser();
    });
    const slipp = () => { d = null; }; e.addEventListener("pointerup", slipp); e.addEventListener("pointercancel", slipp);
    e.addEventListener("touchmove", h => h.cancelable && h.preventDefault(), { passive: false });
    e.addEventListener("click", h => {
      const b = h.target.closest("button"); if (!b) return;
      if (b.classList.contains("ok")) ferdig(); if (b.classList.contains("slett")) avbryt();
      if (b.classList.contains("endre")) { sporr(o.tekst, t => { if (t && o) { o.tekst = t; o.skrift = SKRIFTER[INNST.skrift][1]; o.vekt = SKRIFTER[INNST.skrift][2]; tegn(); plasser(); } }); }
    });
  }
  return { ny, ferdig, avbryt, oppdater, plasser, start, get aktiv() { return !!o; } };
})();
