/* ============================================================
   Pengeplanleggeren

   Man legger inn transaksjonene fra forrige måned (filer fra
   nettbanken, eller tekst limt inn fra en PDF eller app). Siden
   sorterer dem i kategorier, sammenligner med månedene før, finner
   faste trekk og abonnementer, og gir tips om hvor det er penger å
   spare. Man kan sette et budsjett per kategori.

   Betaling av kredittkortregningen fra brukskontoen telles ikke med
   (ellers ville kjøpene på kortet telle to ganger): den er «Mellom
   egne kontoer», det samme er innbetalingene på kortene.

   Alt lagres i nettleseren (localStorage, penger_v1) og, når man er
   logget inn, i databasen på onskeliste.skuff.no (lager.php?app=penger).
   ============================================================ */

const LS_KEY = "penger_v1";
const FANE_NOKKEL = "penger_fane";
const MAANED = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];
const STANDARD_KILDER = {
  sb1: { navn: "SpareBank 1 Sogn og Fjordane", type: "konto" },
  bn: { navn: "Bank Norwegian", type: "kort" },
  trumf: { navn: "Trumf Visa", type: "kort" }
};
// Kategorien banken selv oppgir (Bank Norwegian har en slik kolonne), brukt når reglene ikke kjenner stedet.
const BANKKATEGORI = [
  ["dagligvarer", /grocer|supermarket|dagligvare/i], ["mat_ute", /restaurant|fast ?food|eating/i], ["kafe", /bakery|caf[eé]|coffee|kiosk/i],
  ["transport", /service station|fuel|gas station|drivstoff|parking|transport|taxi|toll|automotive|car /i], ["klaer", /cloth|apparel|shoe|fashion/i],
  ["helse", /pharma|drug|medical|doctor|dentist|health|beauty|optic/i], ["reise", /travel|airline|hotel|lodging|airport/i],
  ["elektronikk", /electronic|computer/i], ["elektronikk", /^elektronikk/i], ["netthandel", /^netthandel/i], ["hjem", /hardware|home|furniture|garden|building/i], ["fritid", /entertain|recreation|sport|cinema|theat|book/i],
  ["strom", /utilit|electric/i], ["telefon", /telecom|cable|internet/i], ["forsikring", /insurance/i], ["abonnement", /digital|stream|subscription/i],
  // Undertekster i bankappene (lest fra skjermbilder)
  ["dagligvarer", /^(matvarer|dagligvarer|andre dagligvarer)$/i], ["mat_ute", /^restaurant/i], ["kafe", /^kaf[eé]/i], ["vipps", /^vennebetaling$/i],
  ["transport", /^(drivstoff|bil|parkering|kollektiv)/i], ["klaer", /^klær/i], ["helse", /^(helse|apotek)/i], ["reise", /^reise/i],
  ["hjem", /^(hus og hjem|interiør|byggevarer|verktøy)/i], ["fritid", /^(fritid|sport|underholdning)/i], ["forsikring", /^forsikring/i],
  ["abonnement", /^abonnement/i], ["gebyr", /^(gebyr|renter)$/i]
];
// «Overføring» under navnet i bankappen: penger mellom egne kontoer.
const BK_INTERN = /^(overføring|overforing|egen overføring|mellom egne kontoer)$/i;

/* ---------------- Tilstand ---------------- */

const HAND = "hand";   // kilde for det man legger inn selv
function nyTilstand() {
  return { v: 1, trans: [], regler: {}, budsjett: {}, kilder: JSON.parse(JSON.stringify(STANDARD_KILDER)) };
}
function migrer(st) {
  if (!st || typeof st !== "object") st = nyTilstand();
  if (!Array.isArray(st.trans)) st.trans = [];
  for (const k of ["regler", "budsjett", "kilder"]) if (!st[k] || typeof st[k] !== "object" || Array.isArray(st[k])) st[k] = {};
  if (!Object.keys(st.kilder).length) st.kilder = JSON.parse(JSON.stringify(STANDARD_KILDER));
  st.trans = st.trans.filter(t => t && /^\d{4}-\d\d-\d\d$/.test(t.d) && typeof t.b === "number");
  // Egen kommentar på en transaksjon (t.notat), maks 500 tegn.
  st.trans.forEach(t => { if (typeof t.notat === "string" && t.notat.trim()) t.notat = t.notat.trim().slice(0, 500); else delete t.notat; });
  if (typeof st.del !== "boolean") st.del = true;
  if (!st.plan || typeof st.plan !== "object" || !(st.plan.inntekt >= 0)) st.plan = null;
  // Inntekt lagt inn for hånd: fast hver måned, og ekstra for én måned.
  st.inntekter = (Array.isArray(st.inntekter) ? st.inntekter : []).filter(x => x && x.navn && x.belop > 0);
  st.fasteUt = (Array.isArray(st.fasteUt) ? st.fasteUt : []).filter(x => x && x.navn && x.belop > 0 && KAT[x.kat]);
  // Ekstra inntekt for én måned lå før i ekstraInn. Nå er det vanlige transaksjoner «lagt inn for hånd».
  if (Array.isArray(st.ekstraInn)) st.ekstraInn.forEach(e => {
    if (e && e.navn && e.belop > 0 && /^\d{4}-\d\d$/.test(e.m)) st.trans.push({ id: "h" + e.id, d: e.m + "-15", t: e.navn, b: e.belop, k: HAND, kat: "inntekt", svart: 1 });
  });
  delete st.ekstraInn;
  // Slettede transaksjoner huskes, så de ikke kommer tilbake når den samme filen legges inn igjen.
  st.slettet = (Array.isArray(st.slettet) ? st.slettet : []).filter(x => typeof x === "string").slice(-5000);
  st.hverForSeg = (Array.isArray(st.hverForSeg) ? st.hverForSeg : []).filter(x => typeof x === "string").slice(-500);
  st.egneKat = (Array.isArray(st.egneKat) ? st.egneKat : []).filter(k => k && /^e_[a-z0-9]+$/.test(k.id) && typeof k.navn === "string" && k.navn.trim() && EGEN_SLAG[k.slag])
    .map(k => ({ id: k.id, navn: k.navn.trim().slice(0, 40), ikon: String(k.ikon || "🏷️").slice(0, 8), slag: k.slag }));
  const ke = st.katEndring && typeof st.katEndring === "object" && !Array.isArray(st.katEndring) ? st.katEndring : {};
  st.katEndring = {};
  for (const id in ke) {
    const v = ke[id], g = GRUNNKATEGORIER.find(k => k.id === id);
    if (!g || !v || typeof v !== "object") continue;
    const ny = {};
    if (typeof v.navn === "string" && v.navn.trim() && v.navn.trim() !== g.navn) ny.navn = v.navn.trim().slice(0, 40);
    if (typeof v.ikon === "string" && v.ikon && v.ikon !== g.ikon) ny.ikon = v.ikon.slice(0, 8);
    if (v.skjult === true && !FASTE_KAT.includes(id)) ny.skjult = true;
    if (Object.keys(ny).length) st.katEndring[id] = ny;
  }
  byggKategorier(st.egneKat, st.katEndring);
  st.fasteUt = st.fasteUt.filter(x => KAT[x.kat]);
  st.v = 1;
  return st;
}
let state;
try { state = migrer(JSON.parse(localStorage.getItem(LS_KEY))); } catch (e) { state = migrer(null); }
function lagre() {
  state.sammendrag = sammendrag();
  localStorage.setItem(LS_KEY, JSON.stringify(state));
  SKY.endret();
}

// Oppsummeringen de andre sidene leser (se penger.js): forbruk per kategori for de siste tolv månedene.
function sammendrag() {
  cache.nokkel = "";
  const mnder = {}, navn = {};
  KATEGORIER.forEach(k => { navn[k.id] = k.navn; });
  mnderMedData().slice(-12).forEach(m => {
    const a = analyse(m), kat = {};
    for (const k in a.perKat) kat[k] = Math.round(a.perKat[k].sum);
    mnder[m] = { ut: Math.round(a.utgifter), inn: Math.round(a.inn), sparing: Math.round(a.sparing), kat };
  });
  return { oppdatert: new Date().toISOString().slice(0, 10), mnder, navn, usikre: sporsmal().length, bankMnder: bankMnder().slice(-12) };
}

// Det Matplan anslo at maten skulle koste en måned, ut fra ukeplanene (Matplan lagrer prisen per uke).
function matplanAnslag(m) {
  let mp = null;
  try { mp = JSON.parse(localStorage.getItem("matplan_v1")); } catch (e) {}
  if (!mp || !mp.weeks) return null;
  const [aar, mn] = m.split("-").map(Number), dagerIMnd = new Date(aar, mn, 0).getDate();
  let kr = 0, dager = 0;
  for (const key in mp.weeks) {
    const u = mp.weeks[key], t = /^(\d{4})-U(\d\d)$/.exec(key);
    if (!t || !(u.pris > 0)) continue;
    const jan4 = new Date(+t[1], 0, 4);
    const man = new Date(+t[1], 0, 4 - ((jan4.getDay() + 6) % 7) + (+t[2] - 1) * 7);
    for (let i = 0; i < 7; i++) {
      const d = new Date(man); d.setDate(d.getDate() + i);
      if (d.getFullYear() === aar && d.getMonth() + 1 === mn) { kr += u.pris / 7; dager++; }
    }
  }
  return dager >= dagerIMnd / 2 ? { kr: kr / dager * dagerIMnd, dager } : null;
}

let aktivFane = localStorage.getItem(FANE_NOKKEL) || "oversikt";
// Lenker fra Livsplanleggeren kan åpne en bestemt fane (/pengeplan/#inn).
if (["oversikt", "inn", "trans", "budsjett"].includes(location.hash.slice(1))) {
  aktivFane = location.hash.slice(1);
  history.replaceState(null, "", location.pathname + location.search);
}
window.addEventListener("hashchange", () => {
  const f = location.hash.slice(1);
  if (["oversikt", "inn", "trans", "budsjett"].includes(f)) { history.replaceState(null, "", location.pathname + location.search); byttFane(f); }
});
let visMnd = startMnd();
let utkast = [];                       // filer som er lest, men ikke lagret
let innMnd = forrigeMnd();             // måneden som legges inn
let filterKat = "", sok = "", alleFraSted = localStorage.getItem("penger_alle_sted") === "1";   // en endring i Transaksjoner gjelder bare den ene, med mindre man krysser av
let alleSporsmal = false;              // vis alle spørsmålene, ikke bare de første
let velger = false, valgte = new Set(); // velg flere transaksjoner i Transaksjoner
let stederAntall = 10;                 // hvor mange steder «Der du brukte mest» viser
let planEgne = {};                     // beløp man har skrevet inn selv i «Lag budsjett for meg»
let budsjettModus = null;              // Budsjett-fanen: null (vis), "endre" eller "lag"
let notatApen = null;                  // transaksjonen som har kommentarfeltet åpent

/* ---------------- Hjelpere ---------------- */

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function kr(n) { return Math.round(n).toLocaleString("nb-NO").replace(/ /g, " ") + " kr"; }
function krPresis(n) { return n.toLocaleString("nb-NO", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/ /g, " "); }
function mndAv(iso) { return iso.slice(0, 7); }
function mndNavn(m, kort) { const [a, n] = m.split("-"); const navn = MAANED[+n - 1]; return (kort ? navn.slice(0, 3) : navn) + (kort ? "" : " " + a); }
function mndPluss(m, n) { const [a, mm] = m.split("-").map(Number); const d = new Date(a, mm - 1 + n, 1); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); }
function denneMnd() { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); }
function forrigeMnd() { return mndPluss(denneMnd(), -1); }
function mnderMedData() { return [...new Set(state.trans.map(t => mndAv(t.d)))].sort(); }
// Måneder med filer fra banken (ikke bare ting lagt inn for hånd).
function bankMnder() { return [...new Set(state.trans.filter(t => t.k !== HAND).map(t => mndAv(t.d)))].sort(); }
function lokalDato(d) { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function startMnd() {
  const m = mnderMedData();
  if (m.includes(forrigeMnd())) return forrigeMnd();
  return m.length ? m[m.length - 1] : forrigeMnd();
}
function spre(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
function kildeType(id) { return (state.kilder[id] || {}).type || "konto"; }
function kildeNavn(id) { return id === HAND ? "Lagt inn for hånd" : (state.kilder[id] || {}).navn || "Ukjent"; }

let toastTimer = null;
function visToast(tekst) {
  const t = document.getElementById("toast");
  t.textContent = tekst;
  t.classList.add("vis");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("vis"), 3500);
}

/* ---------------- Kategorier ---------------- */

// Svar på spørsmål om penger inn lagres som «+STED», så de ikke gjelder betalinger til samme sted.
function regelForTrans(t) {
  const n = stedNokkel(t.t);
  if (n === "UKJENT") return null;
  const r = (t.b > 0 && state.regler["+" + n]) || state.regler[n];
  return r && KAT[r] ? r : null;
}
function kategori(t) {
  if (t.kat && KAT[t.kat]) return t.kat;
  const regel = regelForTrans(t);
  if (regel) return regel;
  if (t.bk && BK_INTERN.test(t.bk.trim())) return "intern";
  const auto = autoKategori(t.t, t.b, kildeType(t.k));
  if (auto === "annet" && t.bk) {
    const b = BANKKATEGORI.find(([k, re]) => KAT[k] && re.test(t.bk));
    if (b) return b[0];
  }
  return KAT[auto] ? auto : "annet";   // en skjult kategori havner i «Annet»
}

/* ---------------- Analyse ---------------- */

const cache = { nokkel: "", m: {} };
function analyse(mnd) {
  const nokkel = state.trans.length + "|" + JSON.stringify(state.regler).length + "|" + endringer + "|" + JSON.stringify(state.inntekter) + JSON.stringify(state.fasteUt) + JSON.stringify(state.egneKat);
  if (cache.nokkel !== nokkel) { cache.nokkel = nokkel; cache.m = {}; }
  if (cache.m[mnd]) return cache.m[mnd];
  const a = { mnd, utgifter: 0, inn: 0, sparing: 0, perKat: {}, perSted: {}, trans: [], antall: 0, utlegg: {} };
  const liste = state.trans.filter(t => mndAv(t.d) === mnd);
  a.fasteUt = fasteUtFor(mnd, liste);
  const virtuelle = a.fasteUt.filter(f => !f.funnet).map(f => ({ id: "fast:" + f.id, d: mnd + "-01", t: f.navn, b: -f.belop, k: HAND, kat: f.kat, fast: f.id }));
  for (const t of liste.concat(virtuelle)) {
    const kat = kategori(t), slag = (KAT[kat] || KAT.annet).slag;
    a.trans.push({ t, kat });
    if (slag === "intern") continue;
    if (slag === "utlegg") { const u = a.utlegg[kat] = a.utlegg[kat] || { ut: 0, inn: 0 }; if (t.b < 0) u.ut -= t.b; else u.inn += t.b; continue; }
    if (slag === "inntekt") { a.inn += t.b; continue; }
    if (slag === "sparing") { a.sparing -= t.b; continue; }
    const pk = a.perKat[kat] = a.perKat[kat] || { sum: 0, antall: 0, smaa: 0, smaaSum: 0, dager: new Set() };
    pk.sum -= t.b;
    if (t.b < 0) { pk.antall++; pk.dager.add(t.d); a.antall++; if (-t.b < 150) { pk.smaa++; pk.smaaSum -= t.b; } }
    a.utgifter -= t.b;
    const sted = stedFra(t.t);
    const ps = a.perSted[sted] = a.perSted[sted] || { sum: 0, antall: 0, kat };
    ps.sum -= t.b; ps.antall++;
  }
  leggTilInntekt(a);
  cache.m[mnd] = a;
  return a;
}
let endringer = 0;   // økes når en transaksjon får ny kategori, så analysen regnes på nytt

/* ---------------- Inntekt ---------------- */

// Fast inntekt telles bare når den ikke alt står i bankfilene (ellers ville lønnen telle to ganger).
// Den regnes som funnet når en inntekt i banken har et ord fra navnet («Lønn» -> LØNN), eller omtrent samme beløp.
const FYLLORD = new Set(["FRA", "TIL", "OG", "FOR", "FAST", "HVER", "MND", "MÅNED"]);
const ordFra = navn => navn.toUpperCase().split(/[^A-ZÆØÅ0-9]+/).filter(o => o.length >= 3 && !FYLLORD.has(o));
// Faste utgifter man har lagt inn selv telles bare når de ikke står i bankfilene den måneden
// (et kjøp med et ord fra navnet, eller samme kategori og omtrent samme beløp).
function fasteUtFor(mnd, liste) {
  const brukt = new Set();
  return state.fasteUt.map(f => {
    const ord = ordFra(f.navn);
    const treff = liste.find(t => !brukt.has(t) && t.b < 0 && t.k !== HAND &&
      (ord.some(o => t.t.toUpperCase().includes(o)) || (kategori(t) === f.kat && Math.abs(-t.b - f.belop) <= f.belop * 0.2)));
    if (treff) brukt.add(treff);
    return { ...f, funnet: !!treff };
  });
}
function leggTilInntekt(a) {
  a.innBank = a.inn;
  const bank = a.trans.filter(x => KAT[x.kat].slag === "inntekt" && x.t.b > 0).map(x => x.t);
  a.innUsikker = bank.filter(t => usikker(t)).reduce((s, t) => s + t.b, 0);   // gjettet, ikke bekreftet
  a.innEget = bank.filter(t => t.k === HAND).reduce((s, t) => s + t.b, 0);    // lagt inn for hånd
  const brukt = new Set();
  a.innFast = [...state.inntekter].sort((x, y) => y.belop - x.belop).map(f => {
    const ord = ordFra(f.navn);
    const treff = bank.filter(t => !brukt.has(t)).sort((x, y) => Math.abs(x.b - f.belop) - Math.abs(y.b - f.belop))
      .find(t => ord.some(o => t.t.toUpperCase().includes(o)) || Math.abs(t.b - f.belop) <= f.belop * 0.2);
    if (treff) brukt.add(treff); else { a.inn += f.belop; a.innEget += f.belop; }
    return { ...f, funnet: !!treff };
  });
}
function slettKnapp(t) {
  return t.fast ? `<button type="button" class="ikon liten" data-a="fjernFastUt" data-id="${t.fast}" aria-label="Fjern ${esc(t.t)}">✕</button>`
    : `<button type="button" class="ikon liten" data-a="slettTrans" data-id="${t.id}" aria-label="Slett ${esc(t.t)}">✕</button>`;
}
function fastInntekt() { return state.inntekter.reduce((s, f) => s + f.belop, 0); }

// Kortet med inntekten for en måned: det som står i banken, fast inntekt og det som er lagt inn for hånd.
function inntektKort(mnd) {
  const a = analyse(mnd), mn = mndNavn(mnd).split(" ")[0];
  const bank = a.trans.filter(x => KAT[x.kat].slag === "inntekt" && x.t.b > 0);
  const tom = a.inn - a.innUsikker <= 0;
  const linjer = [
    ...bank.map(x => x.t.k === HAND ? `<li><span>✍️ ${esc(x.t.t)} <small class="svak">${+x.t.d.slice(8)}.${+x.t.d.slice(5, 7)} · lagt inn av deg</small></span>
      <span class="inn-hoyre"><b>${kr(x.t.b)}</b>${slettKnapp(x.t)}</span></li>`
      : `<li><span>🏦 ${esc(stedFra(x.t.t))} <small class="svak">${+x.t.d.slice(8)}.${+x.t.d.slice(5, 7)} · fra banken${laert(x.t) ? " · 🧠 husket" : ""}</small></span><b>${kr(x.t.b)}</b></li>`),
    ...a.innFast.map(f => `<li class="${f.funnet ? "svak" : ""}"><span>🔁 ${esc(f.navn)} <small class="svak">${f.funnet ? "hver måned · står alt i bankfilene, telles ikke to ganger" : "hver måned"}</small></span>
      <span class="inn-hoyre"><b>${kr(f.belop)}</b><button type="button" class="ikon liten" data-a="fjernInn" data-type="fast" data-id="${f.id}" aria-label="Fjern ${esc(f.navn)}">✕</button></span></li>`),
  ];
  const skjema = `<form class="innform" data-m="${mnd}">
      <input class="felt" name="navn" maxlength="40" placeholder="Hva? F.eks. Lønn, barnetrygd" aria-label="Hva slags inntekt" required>
      <input class="felt" name="belop" type="number" inputmode="numeric" min="1" step="1" placeholder="Kroner etter skatt" aria-label="Beløp etter skatt" required>
      <select class="felt" name="hvor" aria-label="Hvor ofte"><option value="fast">Hver måned</option><option value="en">Bare i ${mn}</option></select>
      <button class="knapp primar" type="submit">Legg til</button>
    </form>`;
  if (tom) return `<section class="kort inntekt viktig">
    <h2>💰 Hvor mye fikk du inn i ${mn}?</h2>
    ${linjer.length ? `<ul class="liste">${linjer.join("")}</ul>` : ""}
    <p>Jeg finner ${a.innUsikker > 0 ? "ingen lønn eller annen sikker inntekt" : "ingen inntekt"} i bankfilene. Legg inn lønn og annet du får (etter skatt), så kan jeg regne ut hva du har til overs og lage et riktig budsjett.</p>
    ${skjema}
    <p class="svak liten">«Hver måned» brukes for alle månedene. Legger du inn brukskontoen senere, ser jeg lønnen der og teller den ikke to ganger.</p>
  </section>`;
  return `<details class="kort inntekt"><summary><h2>💰 Inntekt i ${mn}: ${kr(a.inn)}</h2></summary>
    <ul class="liste">${linjer.join("")}</ul>
    <p class="svak liten" style="margin-top:10px">Mangler det noe? Legg det til her:</p>
    ${skjema}
  </details>`;
}

/* ---------------- Legg inn for hånd ---------------- */

// Utgifter og inntekter som ikke står i bankfilene (kontanter, en annen konto …), én gang eller hver måned.
function manuellKort(mnd, aapen) {
  const a = analyse(mnd), mn = mndNavn(mnd).split(" ")[0];
  const [aar, m] = mnd.split("-").map(Number), siste = mnd + "-" + String(new Date(aar, m, 0).getDate()).padStart(2, "0");
  const idag = lokalDato(), dato = idag.slice(0, 7) === mnd ? idag : siste;
  const katNavn = k => `${KAT[k].ikon} ${esc(KAT[k].navn.toLowerCase())}`;
  const linjer = [
    ...a.trans.filter(x => x.t.k === HAND && !x.t.fast).map(x => `<li><span>✍️ ${esc(x.t.t)} <small class="svak">${+x.t.d.slice(8)}.${+x.t.d.slice(5, 7)} · ${katNavn(x.kat)}</small></span>
      <span class="inn-hoyre"><b class="${x.t.b > 0 ? "bra" : ""}">${krPresis(x.t.b)}</b>${slettKnapp(x.t)}</span></li>`),
    ...a.fasteUt.map(f => `<li class="${f.funnet ? "svak" : ""}"><span>🔁 ${esc(f.navn)} <small class="svak">hver måned · ${katNavn(f.kat)}${f.funnet ? " · står i bankfilene i " + mn + ", telles ikke to ganger" : ""}</small></span>
      <span class="inn-hoyre"><b>${krPresis(-f.belop)}</b>${slettKnapp({ fast: f.id, t: f.navn })}</span></li>`),
    ...a.innFast.map(f => `<li class="${f.funnet ? "svak" : ""}"><span>🔁 ${esc(f.navn)} <small class="svak">hver måned · inntekt${f.funnet ? " · står i bankfilene i " + mn : ""}</small></span>
      <span class="inn-hoyre"><b class="bra">${krPresis(f.belop)}</b><button type="button" class="ikon liten" data-a="fjernInn" data-type="fast" data-id="${f.id}" aria-label="Fjern ${esc(f.navn)}">✕</button></span></li>`)
  ];
  const utKat = KATEGORIER.filter(k => k.slag === "utgift" || k.slag === "sparing");
  return `<details class="kort manuell" id="manuell" ${aapen ? "open" : ""}><summary><h2>✍️ Legg til for hånd</h2></summary>
    <p class="svak liten">Det som ikke står i bankfilene: kontanter, regninger fra en annen konto, lønn, salg … Velg «Hver måned» for faste ting.</p>
    <form class="manform" data-m="${mnd}">
      <div class="man-type">
        <label><input type="radio" name="type" value="ut" checked><span>➖ Utgift</span></label>
        <label><input type="radio" name="type" value="inn"><span>➕ Inntekt</span></label>
      </div>
      <div class="man-rad">
        <input class="felt" name="navn" maxlength="40" placeholder="Hva? F.eks. Frisør, Lønn" aria-label="Hva" required>
        <input class="felt" name="belop" type="number" inputmode="decimal" min="1" step="any" placeholder="Kroner" aria-label="Beløp" required>
      </div>
      <div class="man-rad">
        <select class="felt kun-ut" name="kat" aria-label="Kategori"><option value="">Kategori …</option>${utKat.map(k => `<option value="${k.id}">${k.ikon} ${esc(k.navn)}</option>`).join("")}${nyKatValg()}</select>
        <select class="felt" name="hvor" aria-label="Hvor ofte"><option value="en">Én gang</option><option value="fast">Hver måned</option></select>
        <input class="felt kun-en" name="dato" type="date" value="${dato}" aria-label="Dato">
      </div>
      <button class="knapp primar" type="submit">Legg til</button>
    </form>
    ${linjer.length ? `<h3 class="man-tittel">Lagt inn av deg i ${mn}</h3><ul class="liste">${linjer.join("")}</ul>` : ""}
  </details>`;
}

/* ---------------- Lært fra tidligere svar ---------------- */

// Kategorien kommer fra en regel du har laget (et svar eller en endring), og du har ikke sett akkurat denne transaksjonen.
function laert(t) { return !t.kat && !t.svart && !t.fast && !!regelForTrans(t); }
function laertGrupper(mnd) {
  const g = {};
  analyse(mnd).trans.forEach(({ t, kat }) => {
    if (!laert(t)) return;
    const key = (t.b > 0 ? "+" : "-") + stedNokkel(t.t);
    const x = g[key] = g[key] || { key, n: stedNokkel(t.t), pluss: t.b > 0, kat, trans: [], sum: 0 };
    x.trans.push(t); x.sum += t.b;
  });
  return Object.values(g).sort((x, y) => Math.abs(y.sum) - Math.abs(x.sum));
}
function laertKort(mnd) {
  const gr = laertGrupper(mnd);
  if (!gr.length) return "";
  return `<section class="kort laert">
    <h2>🧠 Kjent igjen fra før</h2>
    <p class="svak liten">Disse har du svart på eller endret tidligere, så jeg merket dem selv. Sjekk gjerne at det stemmer.</p>
    <ul class="liste">${gr.map(x => `<li>
      <span><b>${esc(stedFra(x.trans[0].t))}</b> <small class="svak">${x.trans.map(t => `${+t.d.slice(8)}.${+t.d.slice(5, 7)}`).join(", ")}</small><br>
        <small class="l-kat">→ ${KAT[x.kat].ikon} ${esc(KAT[x.kat].navn)}</small></span>
      <span class="l-hoyre"><b class="${x.sum > 0 ? "bra" : ""}">${krPresis(x.sum)}</b>
        <span class="l-valg"><button type="button" class="lenkeknapp" data-a="laertOk" data-g="${esc(x.key)}">✓ Stemmer</button>
        <select class="felt" data-c="laertKat" data-g="${esc(x.key)}" aria-label="Velg riktig kategori"><option value="">Feil?</option>${KATEGORIER.map(k => `<option value="${k.id}">${k.ikon} ${esc(k.navn)}</option>`).join("")}${nyKatValg()}</select></span></span>
    </li>`).join("")}</ul>
    ${gr.length > 1 ? `<div class="knapper"><button type="button" class="knapp" data-a="laertOk" data-g="*">✓ Alt stemmer</button></div>` : ""}
  </section>`;
}
function laertSvar(key, kat) {
  const gr = laertGrupper(visMnd).filter(x => key === "*" || x.key === key);
  if (!gr.length) return;
  gr.forEach(x => {
    if (kat && KAT[kat]) state.regler[(x.pluss ? "+" : "") + x.n] = kat;
    x.trans.forEach(t => { t.svart = 1; });
  });
  if (kat && KAT[kat]) visToast(`Rettet. ${stedFra(gr[0].trans[0].t)} er nå ${KAT[kat].navn.toLowerCase()}, også senere.`);
  endringer++;
  lagre(); render();
}

/* ---------------- Spørsmål om usikre transaksjoner ---------------- */

// Hvorfor siden er usikker på en transaksjon, eller null hvis den er sikker nok.
function usikker(t) {
  if (t.kat || t.ok || regelForTrans(t)) return null;
  const r = regelFor(t.t, t.b);
  if (r === "vipps") return Math.abs(t.b) >= 200 ? (t.b > 0 ? "pluss" : "vipps") : null;
  if (r) return null;
  if (t.bk && BK_INTERN.test(t.bk.trim())) return null;
  if (t.b > 0) return kildeType(t.k) === "kort" ? null : "pluss";   // innbetaling på kortet er sikker nok
  if (t.bk && BANKKATEGORI.some(([, re]) => re.test(t.bk))) return null;
  return "ukjent";
}
// Usikre transaksjoner samlet per sted (og pluss/minus), nyeste måned og største beløp først.
function sporsmal() {
  const g = {};
  for (const t of state.trans) {
    const grunn = usikker(t);
    if (!grunn) continue;
    const n = stedNokkel(t.t), sted = (t.b > 0 ? "+" : "-") + n;
    // «Svar hver for seg»: hver transaksjon fra dette stedet blir et eget spørsmål.
    const delt = state.hverForSeg.includes(sted), enkelt = n === "UKJENT" || delt;
    const key = enkelt ? "#" + t.id : sted;
    const x = g[key] = g[key] || { key, n, enkelt, delt, sted, pluss: t.b > 0, grunn, trans: [], sum: 0, sist: "" };
    x.trans.push(t); x.sum += t.b;
    if (t.d > x.sist) x.sist = t.d;
  }
  return Object.values(g).sort((x, y) => y.sist.slice(0, 7).localeCompare(x.sist.slice(0, 7)) || Math.abs(y.sum) - Math.abs(x.sum));
}
const SVARVALG = {
  ukjent: ["dagligvarer", "mat_ute", "hjem", "klaer", "netthandel", "elektronikk", "fritid"],
  vipps: ["vipps", "mat_ute", "dagligvarer", "barn", "fritid", "bolig", "hjem"],
  pluss: ["inntekt", "intern", "vipps", "sparing"]
};
const SVARTEKST = {
  vipps: "💸 Gave/betaling til en person", inntekt: "💰 Inntekt (lønn, salg …)", intern: "🔁 Fra en annen konto jeg har",
  sparing: "🐷 Tatt ut av sparing"
};
function svarTekst(k, x) {
  if (k === "utelat") return "🚫 Utelat";
  if (k === "vipps" && x.pluss) return "↩️ Noen betalte meg tilbake";
  if (SVARTEKST[k] && x.grunn !== "ukjent") return SVARTEKST[k];
  return KAT[k].ikon + " " + esc(KAT[k].navn);
}
function sporsmalHtml(x) {
  const navn = x.enkelt && !x.delt ? x.trans[0].t : stedFra(x.trans[0].t), ant = x.trans.length, t0 = x.trans[0];
  const dager = x.trans.slice(0, 4).map(t => `${+t.d.slice(8)}.${+t.d.slice(5, 7)}`).join(", ") + (ant > 4 ? " …" : "");
  const spm = x.grunn === "pluss" ? `Du fikk ${kr(x.sum)}${ant > 1 ? ` (${ant} ganger)` : ""} fra «${esc(navn)}»${x.delt ? ` ${+t0.d.slice(8)}.${+t0.d.slice(5, 7)}` : ""}. Hva var det?`
    : x.grunn === "vipps" ? `Du betalte ${kr(-x.sum)}${ant > 1 ? ` (${ant} ganger)` : ""} til «${esc(navn)}»${x.delt ? ` ${+t0.d.slice(8)}.${+t0.d.slice(5, 7)}` : ""}. Hva var det for?`
    : `Jeg kjenner ikke igjen «${esc(navn)}»${ant > 1 ? ` (${ant} kjøp, ${kr(-x.sum)})` : ""}. Hva var det?`;
  // Egne kategorier som passer (pluss: inntekt og utlegg, minus: forbruk og utlegg), og «Utelat» sist.
  const egne = state.egneKat.filter(k => k.slag === "utlegg" || k.slag === (x.pluss ? "inntekt" : "utgift")).map(k => k.id);
  const valg = SVARVALG[x.grunn].concat(egne, ["utelat"]).filter(k => KAT[k]).map(k => `<button type="button" data-a="svar" data-g="${esc(x.key)}" data-kat="${k}">${svarTekst(k, x)}</button>`).join("");
  return `<div class="sp">
    <div class="sp-topp"><b>${esc(navn)}</b><span class="${x.sum > 0 ? "bra" : ""}">${krPresis(x.sum)}</span></div>
    <p class="svak liten" title="${esc(t0.t)}">${dager} · ${esc(kildeNavn(t0.k))}${x.enkelt ? "" : ` · «${esc(t0.t.slice(0, 40))}»`}</p>
    <p class="sp-q">${spm}</p>
    <div class="sp-valg">${valg}</div>
    <div class="sp-bunn">
      <select class="felt" data-c="svar" data-g="${esc(x.key)}" aria-label="Velg en annen kategori"><option value="">Noe annet …</option>${KATEGORIER.map(k => `<option value="${k.id}">${k.ikon} ${esc(k.navn)}</option>`).join("")}${nyKatValg()}</select>
      <button type="button" class="lenkeknapp" data-a="svar" data-g="${esc(x.key)}" data-kat="hopp">Vet ikke</button>
      ${ant > 1 ? `<button type="button" class="lenkeknapp" data-a="hverForSeg" data-s="${esc(x.sted)}">Svar hver for seg</button>` : ""}
      ${x.delt ? `<button type="button" class="lenkeknapp" data-a="samleIgjen" data-s="${esc(x.sted)}" title="Ett svar for alle fra «${esc(navn)}»">Slå sammen</button>` : ""}
    </div>
    ${ant > 1 ? `<details class="sp-liste"><summary>Se de ${ant}</summary><ul>${x.trans.slice().sort((a, b) => a.d.localeCompare(b.d)).map(t => `<li><span>${+t.d.slice(8)}.${+t.d.slice(5, 7)}</span><span>${esc(t.t)}</span><b class="${t.b > 0 ? "bra" : ""}">${krPresis(t.b)}</b></li>`).join("")}</ul></details>` : ""}
  </div>`;
}
function sporsmalKort() {
  const sp = sporsmal();
  if (!sp.length) return "";
  const vis = alleSporsmal ? sp : sp.slice(0, 3);
  return `<section class="kort sporsmal" id="sporsmal">
    <h2>❓ Jeg lurer på ${sp.length === 1 ? "én ting" : sp.length + " ting"}</h2>
    <p class="svak liten">Svar, så blir oversikten riktigere. Jeg husker svaret, så du får ikke samme spørsmål igjen.</p>
    ${vis.map(sporsmalHtml).join("")}
    ${sp.length > vis.length ? `<button type="button" class="knapp" data-a="alleSp">Vis ${sp.length - vis.length} til</button>` : ""}
  </section>`;
}
function svar(key, kat) {
  const x = sporsmal().find(g => g.key === key);
  if (!x || !(kat === "hopp" || KAT[kat])) return;
  const navn = x.enkelt ? "den" : `«${stedFra(x.trans[0].t)}»`;
  if (kat === "hopp") {
    x.trans.forEach(t => { t.ok = 1; });
    visToast("Greit, jeg lar den være som den er.");
  } else if (x.enkelt) {
    x.trans.forEach(t => { t.kat = kat; t.svart = 1; });
    visToast(`Lagret: ${KAT[kat].navn.toLowerCase()}.`);
  } else {
    state.regler[(x.pluss ? "+" : "") + x.n] = kat;
    x.trans.forEach(t => { t.svart = 1; });
    visToast(`Lagret. ${x.pluss ? "Penger fra" : "Kjøp fra"} ${navn} er nå ${KAT[kat].navn.toLowerCase()}, også senere.`);
  }
  endringer++;
  lagre(); render();
}

// Snittet for de (inntil) tre siste månedene med data før mnd.
function snittFor(mnd) {
  const foer = mnderMedData().filter(m => m < mnd).slice(-3);
  if (!foer.length) return null;
  const s = { utgifter: 0, inn: 0, perKat: {}, antall: foer.length };
  foer.forEach(m => {
    const a = analyse(m);
    s.utgifter += a.utgifter / foer.length;
    s.inn += a.inn / foer.length;
    for (const k in a.perKat) s.perKat[k] = (s.perKat[k] || 0) + a.perKat[k].sum / foer.length;
  });
  return s;
}

// Faste trekk: samme sted i minst to av de siste fire månedene, med omtrent samme beløp.
const IKKE_FASTE = ["dagligvarer", "mat_ute", "kafe", "vipps", "kontanter", "netthandel", "elektronikk", "annet", "klaer", "hjem"];
function fasteTrekk(mnd) {
  const mnder = mnderMedData().filter(m => m <= mnd).slice(-4);
  const grupper = {};
  for (const t of state.trans) {
    const m = mndAv(t.d);
    if (!mnder.includes(m) || t.b >= 0) continue;
    const kat = kategori(t);
    if (KAT[kat].slag !== "utgift") continue;
    const sted = stedFra(t.t);
    const g = grupper[sted] = grupper[sted] || { sted, kat, per: {} };
    (g.per[m] = g.per[m] || []).push(-t.b);
  }
  const ut = [];
  for (const g of Object.values(grupper)) {
    const m = Object.keys(g.per);
    const belop = m.flatMap(x => g.per[x]);
    const maks = Math.max(...m.map(x => g.per[x].length));
    const snitt = belop.reduce((s, b) => s + b, 0) / belop.length;
    const spredt = Math.max(...belop) - Math.min(...belop);
    const fast = m.length >= 2 && maks <= 2 && snitt >= 20 && spredt <= Math.max(15, snitt * 0.2) && !IKKE_FASTE.includes(g.kat);
    const abo = g.kat === "abonnement" && g.per[mnd];
    if (fast || abo) ut.push({ sted: g.sted, kat: g.kat, belop: g.per[mnd] ? g.per[mnd].reduce((s, b) => s + b, 0) : snitt, iMnd: !!g.per[mnd], mnder: m.length });
  }
  return ut.sort((a, b) => b.belop - a.belop);
}

/* ---------------- Tips ---------------- */

function tips(mnd) {
  const a = analyse(mnd), s = snittFor(mnd), ut = [];
  const pk = k => a.perKat[k] || { sum: 0, antall: 0, smaa: 0, smaaSum: 0, dager: new Set() };
  const aar = n => kr(n * 12);

  const ute = pk("mat_ute");
  if (ute.sum > 400) {
    const levert = a.trans.filter(x => x.kat === "mat_ute" && /FOODORA|WOLT|JUST ?EAT/i.test(x.t.t)).length;
    ut.push({ kat: "mat_ute", ikon: "🍔", tittel: `${kr(ute.sum)} på restaurant og takeaway`, spar: ute.sum / 2,
      tekst: `${ute.antall} kjøp i ${mndNavn(mnd).split(" ")[0]}. Halverer du det, sparer du ca. ${kr(ute.sum / 2)} i måneden, eller ${aar(ute.sum / 2)} i året.` +
        (levert >= 2 ? ` ${levert} av dem var levert hjem, som koster ekstra i gebyrer.` : "") +
        ` <a href="/matplan/">Matplan</a> foreslår enkle middager av det som er på tilbud.` });
  }
  const kiosk = pk("kafe");
  if (kiosk.antall >= 6) {
    ut.push({ kat: "kafe", ikon: "☕", tittel: `${kiosk.antall} kjøp på kafé og kiosk`, spar: kiosk.sum * 0.6,
      tekst: `Til sammen ${kr(kiosk.sum)}. Små kjøp merkes lite, men blir ${aar(kiosk.sum)} i året. Kaffe på termos og matpakke hjemmefra kan spare mye av det.` });
  }
  const mat = pk("dagligvarer");
  if (mat.dager.size >= 10) {
    ut.push({ kat: "dagligvarer", ikon: "🛒", tittel: `Du handlet mat ${mat.dager.size} dager`, spar: mat.sum * 0.1,
      tekst: `Hver tur i butikken gir ofte ekstra kjøp. Planlegg ukemenyen i <a href="/matplan/">Matplan</a>, og handle én eller to ganger i uken etter handlelisten. Sparer du 10 %, er det ca. ${kr(mat.sum * 0.1)} i måneden.` });
  }
  if (mat.sum > 0) {
    const ikkeTrumf = a.trans.filter(x => x.kat === "dagligvarer" && x.t.b < 0 && !TRUMF_BUTIKK.test(x.t.t.toUpperCase()))
      .reduce((sum, x) => sum - x.t.b, 0);
    if (ikkeTrumf > mat.sum * 0.4 && ikkeTrumf > 1500) {
      ut.push({ ikon: "🏷️", tittel: "Sjekk tilbudene før du handler", spar: ikkeTrumf * 0.05,
        tekst: `${kr(ikkeTrumf)} av matinnkjøpene var i butikker uten Trumf. På <a href="/tilbud/">Tilbud</a> ser du ukens tilbud i alle kjedene, så du kan velge butikk etter hva som er billigst den uken.` });
    }
  }
  const gebyr = pk("gebyr");
  if (gebyr.sum > 0) {
    ut.push({ kat: "gebyr", ikon: "🧾", tittel: `${kr(gebyr.sum)} i gebyrer og renter`, spar: gebyr.sum,
      tekst: `Dette er penger som ikke gir deg noe. Betal hele kredittkortregningen innen forfall, så slipper du renter, og bruk e-faktura og avtalegiro i stedet for papirfaktura.` });
  }
  const faste = fasteTrekk(mnd).filter(f => f.iMnd);
  const abo = faste.filter(f => f.kat === "abonnement");
  if (abo.length >= 2) {
    const sum = abo.reduce((s, f) => s + f.belop, 0);
    ut.push({ kat: "abonnement", ikon: "📺", tittel: `${abo.length} abonnementer, ${kr(sum)} i måneden`, spar: Math.min(...abo.map(f => f.belop)),
      tekst: `Det blir ${aar(sum)} i året: ${abo.map(f => esc(f.sted)).join(", ")}. Si opp det du ikke har brukt den siste måneden. Mange strømmetjenester kan du ha én om gangen og bytte når du har sett ferdig.` });
  }
  const strom = pk("strom");
  if (strom.sum > 0) ut.push({ kat: "strom", ikon: "⚡", tittel: `${kr(strom.sum)} på strøm`, spar: strom.sum * 0.1,
    tekst: `Sammenlign strømavtalen din på <a href="https://www.strompris.no/" rel="noopener">strompris.no</a> (Forbrukerrådet). Spotpris uten påslag og månedsavgift er ofte billigst.` });
  const tlf = pk("telefon");
  if (tlf.sum > 700) ut.push({ kat: "telefon", ikon: "📱", tittel: `${kr(tlf.sum)} på telefon og internett`, spar: tlf.sum * 0.25,
    tekst: `Det er mye. Sjekk om du betaler for mer data eller fart enn du bruker, og hent tilbud fra andre selskaper. Mange gir rabatt hvis du sier du vurderer å bytte.` });
  const fors = pk("forsikring");
  if (fors.sum > 0) ut.push({ kat: "forsikring", ikon: "🛡️", tittel: `${kr(fors.sum)} på forsikring`, spar: fors.sum * 0.15,
    tekst: `Hent tilbud fra to–tre andre selskaper en gang i året. Samler du forsikringene hos ett selskap, får du ofte rabatt.` });
  const nett = { sum: pk("netthandel").sum + pk("elektronikk").sum };
  if (nett.sum > 1000) ut.push({ kat: pk("netthandel").sum >= pk("elektronikk").sum ? "netthandel" : "elektronikk", ikon: "📦", tittel: `${kr(nett.sum)} på netthandel og elektronikk`, spar: nett.sum * 0.3,
    tekst: `Prøv å vente to døgn før du kjøper noe på nett som du ikke trenger med en gang. Mye av lysten går over.` });
  const kont = pk("kontanter");
  if (kont.sum > 1000) ut.push({ kat: "kontanter", ikon: "🏧", tittel: `${kr(kont.sum)} tatt ut i kontanter`, spar: 0,
    tekst: `Kontanter er vanskelige å holde oversikt over. Betaler du med kort, ser du her hva pengene gikk til.` });
  const vipps = pk("vipps");
  if (vipps.sum > 2000) ut.push({ kat: "vipps", ikon: "💸", tittel: `${kr(vipps.sum)} med Vipps til andre`, spar: 0,
    tekst: `Gå gjennom Vipps-betalingene under Transaksjoner og gi dem riktig kategori, så blir oversikten bedre.` });

  // Mer enn vanlig, og over budsjettet. Finnes det alt et tips for kategorien, legges det til der.
  function leggTil(k, tittel, tekst, spar) {
    const fra = ut.find(x => x.kat === k);
    if (fra) { fra.ekstra = (fra.ekstra || []).concat(tekst); fra.spar = Math.max(fra.spar, spar); return; }
    ut.push({ ikon: KAT[k].ikon, kat: k, tittel, spar, tekst: "", ekstra: [tekst] });
  }
  const anslag = matplanAnslag(mnd);
  if (anslag && mat.sum > anslag.kr * 1.15) {
    leggTil("dagligvarer", `${kr(mat.sum)} på dagligvarer`, `🥕 Etter ukeplanene i Matplan skulle maten kostet ca. ${kr(anslag.kr)}. Du brukte ${kr(mat.sum - anslag.kr)} mer. Handle etter handlelisten fra Matplan, så holder du deg nærmere planen.`, mat.sum - anslag.kr);
  } else if (anslag && mat.sum > 0) {
    leggTil("dagligvarer", "Maten holdt seg til planen", `🥕 Du brukte ${kr(mat.sum)} på dagligvarer, omtrent som ukeplanene i Matplan anslo (${kr(anslag.kr)}). Bra!`, 0);
  }
  if (s) for (const k in a.perKat) {
    const naa = a.perKat[k].sum, foer = s.perKat[k] || 0;
    if (KAT[k].fleks && naa - foer > 500 && naa > foer * 1.3) {
      leggTil(k, `Mer enn vanlig på ${KAT[k].navn.toLowerCase()}`, `📈 ${kr(naa - foer)} mer enn snittet for de siste månedene (${kr(foer)}).`, naa - foer);
    }
  }
  for (const k in state.budsjett) {
    const b = state.budsjett[k], naa = (a.perKat[k] || { sum: 0 }).sum;
    if (b > 0 && naa > b * 1.05 && KAT[k]) leggTil(k, `${kr(naa)} på ${KAT[k].navn.toLowerCase()}`, `⚠️ ${kr(naa - b)} over budsjettet på ${kr(b)}.`, naa - b);
  }
  if (a.inn > 0 && a.utgifter > a.inn) {
    ut.unshift({ ikon: "🔴", tittel: "Du brukte mer enn du fikk inn", spar: a.utgifter - a.inn,
      tekst: `${kr(a.utgifter)} ut og ${kr(a.inn)} inn. Start med de største postene under, og sett et budsjett.` });
  }
  return ut.sort((x, y) => (y.ikon === "🔴") - (x.ikon === "🔴") || y.spar - x.spar);
}

/* ---------------- Visning: Oversikt ---------------- */

function tipHtml(x) {
  return `<div class="tip"><span class="tip-ikon">${x.ikon}</span><div><b>${esc(x.tittel)}</b>` +
    (x.ekstra || []).map(e => `<p class="tip-merke">${e}</p>`).join("") + (x.tekst ? `<p>${x.tekst}</p>` : "") + `</div></div>`;
}

function mndVelger() {
  const m = mnderMedData();
  const forrige = m.filter(x => x < visMnd).pop(), neste = m.find(x => x > visMnd);
  return `<div class="mndvelger">
    <button type="button" class="ikon" data-a="mnd" data-m="${forrige || ""}" ${forrige ? "" : "disabled"} aria-label="Forrige måned">‹</button>
    <h2>${mndNavn(visMnd)}</h2>
    <button type="button" class="ikon" data-a="mnd" data-m="${neste || ""}" ${neste ? "" : "disabled"} aria-label="Neste måned">›</button>
  </div>`;
}

function paminnelse() {
  const fm = forrigeMnd();
  if (bankMnder().includes(fm)) return "";
  return `<div class="paminnelse"><span>📥 Tid for å legge inn ${mndNavn(fm).split(" ")[0]}</span>
    <button type="button" class="knapp primar" data-a="fane" data-fane="inn">Legg inn</button></div>`;
}

function endring(naa, foer, motsatt) {
  if (foer == null || foer === 0) return "";
  const d = naa - foer, p = Math.round(d / foer * 100);
  if (Math.abs(p) < 3) return `<small class="svak">som vanlig</small>`;
  const bra = motsatt ? d > 0 : d < 0;
  return `<small class="${bra ? "bra" : "darlig"}">${d > 0 ? "▲" : "▼"} ${kr(Math.abs(d))} ${d > 0 ? "mer" : "mindre"} enn snittet</small>`;
}

function visOversikt() {
  if (!state.trans.length) {
    return `${paminnelse()}<section class="kort velkommen">
      <h2>Velkommen til Pengeplanleggeren</h2>
      <p>Hver måned legger du inn det du har brukt måneden før. Siden sorterer kjøpene, viser hvor pengene går, finner faste trekk og gir deg tips om hvor du kan spare.</p>
      <ol>
        <li>Last ned transaksjonene for forrige måned fra nettbanken eller appen (CSV eller Excel), eller kopier dem fra en PDF.</li>
        <li>Legg dem inn under <b>Legg inn</b>.</li>
        <li>Legg inn inntekten, hvis den ikke står i bankfilene, og svar på det siden lurer på.</li>
        <li>Se oversikten og tipsene her.</li>
      </ol>
      <p class="svak liten">Transaksjonene lagres i nettleseren din, og i databasen når du er logget inn. De sendes ikke til noen andre.</p>
      <div class="knapper"><button type="button" class="knapp primar" data-a="fane" data-fane="inn">📥 Legg inn første måned</button></div>
    </section>`;
  }
  const a = analyse(visMnd), s = snittFor(visMnd);
  let html = paminnelse() + mndVelger();
  if (!a.trans.length) return html + `<section class="kort"><p class="svak">Ingen transaksjoner i ${mndNavn(visMnd)}.</p></section>`;
  const igjen = a.inn - a.utgifter;
  html += `<section class="tall3">
    <div class="tallboks"><span>Brukt</span><b>${kr(a.utgifter)}</b>${s ? endring(a.utgifter, s.utgifter) : ""}</div>
    <div class="tallboks"><span>Inn</span><b>${a.inn > 0 ? kr(a.inn) : "–"}</b>${a.inn <= 0 ? `<small><a href="#inntekt" data-a="tilInntekt">Legg inn inntekten</a></small>` : a.innEget >= 1 ? `<small class="svak">${kr(a.innEget)} lagt inn av deg</small>` : a.sparing > 0 ? `<small class="svak">${kr(a.sparing)} satt av til sparing</small>` : ""}</div>
    <div class="tallboks"><span>Til overs</span><b class="${igjen < 0 && a.inn > 0 ? "darlig" : ""}">${a.inn > 0 ? kr(igjen) : "–"}</b>${a.inn > 0 ? `<small class="svak">${igjen + a.sparing >= 0 ? Math.round((igjen + a.sparing) / a.inn * 100) + " % av inntekten spart" : "brukte mer enn du fikk inn"}</small>` : `<small class="svak">Trenger inntekten</small>`}</div>
  </section>`;
  html += `<div id="inntekt">${inntektKort(visMnd)}</div>` + sporsmalKort() + laertKort(visMnd) + manuellKort(visMnd, false);

  html += planStatus(a);
  if (!Object.keys(state.budsjett).length) html += `<section class="kort"><h2>🧮 Budsjett</h2><p>Vil du at jeg setter opp et budsjett for deg? Det bygger på det du faktisk bruker, og viser hva du må endre for å spare det du ønsker.</p>
    <div class="knapper"><button type="button" class="knapp primar" data-a="fane" data-fane="budsjett">Lag budsjett for meg</button></div></section>`;

  // Tips
  const t = tips(visMnd);
  if (t.length) {
    const sum = t.reduce((x, y) => x + (y.spar || 0), 0);
    html += `<section class="kort tips"><h2>💡 Tips for å spare</h2>
      ${sum >= 200 ? `<p class="svak liten">Følger du tipsene, kan du spare ca. ${kr(sum)} i måneden. Tallene er anslag.</p>` : ""}
      ${t.slice(0, 5).map(tipHtml).join("")}
      ${t.length > 5 ? `<details><summary>${t.length - 5} tips til</summary>${t.slice(5).map(tipHtml).join("")}</details>` : ""}
    </section>`;
  } else {
    html += `<section class="kort tips"><h2>💡 Tips</h2><p>Bra jobba! Ingen store lekkasjer denne måneden.</p></section>`;
  }

  // Kategorier
  const kats = Object.keys(a.perKat).filter(k => a.perKat[k].sum > 0.5).sort((x, y) => a.perKat[y].sum - a.perKat[x].sum);
  const maks = Math.max(1, ...kats.map(k => Math.max(a.perKat[k].sum, state.budsjett[k] || 0)));
  html += `<section class="kort"><h2>Hva pengene gikk til</h2><ul class="stolper">` + kats.map(k => {
    const p = a.perKat[k], b = state.budsjett[k] || 0, over = b > 0 && p.sum > b * 1.05;
    const foer = s ? s.perKat[k] || 0 : null;
    return `<li><button type="button" data-a="visKat" data-kat="${k}" title="${esc(KAT[k].navn)}: ${kr(p.sum)}${b ? ", budsjett " + kr(b) : ""}${foer != null ? ", snitt " + kr(foer) : ""}">
      <span class="s-navn">${KAT[k].ikon} ${esc(KAT[k].navn)}</span>
      <span class="s-sum">${kr(p.sum)}${over ? ' <span class="over">⚠️ over budsjett</span>' : ""}</span>
      <span class="s-spor"><span class="s-fyll ${over ? "over" : ""}" style="width:${(p.sum / maks * 100).toFixed(1)}%"></span>${b ? `<span class="s-mal" style="left:${(b / maks * 100).toFixed(1)}%" title="Budsjett ${kr(b)}"></span>` : ""}</span>
      ${foer != null ? `<span class="s-snitt svak">snitt ${kr(foer)}</span>` : ""}
    </button></li>`;
  }).join("") + `</ul>${Object.keys(state.budsjett).length ? `<p class="svak liten">Streken viser budsjettet.</p>` : `<p class="svak liten"><button type="button" class="lenkeknapp" data-a="fane" data-fane="budsjett">Sett et budsjett →</button></p>`}</section>`;

  html += utleggKort(a);

  // Utvikling
  const alle = mnderMedData().filter(m => m <= visMnd).slice(-6);
  if (alle.length >= 2) {
    const verdier = alle.map(m => analyse(m).utgifter), topp = Math.max(...verdier, 1);
    html += `<section class="kort"><h2>Brukt per måned</h2><div class="trend">` + alle.map((m, i) =>
      `<div class="t-kol ${m === visMnd ? "valgt" : ""}" title="${mndNavn(m)}: ${kr(verdier[i])}"><span class="t-verdi">${Math.round(verdier[i] / 1000)}k</span><span class="t-stolpe" style="height:${(verdier[i] / topp * 100).toFixed(1)}%"></span><span class="t-mnd">${mndNavn(m, true)}</span></div>`).join("") +
      `</div></section>`;
  }

  // Faste trekk
  const faste = fasteTrekk(visMnd).filter(f => f.iMnd);
  if (faste.length) {
    const sum = faste.reduce((x, f) => x + f.belop, 0);
    html += `<section class="kort"><h2>Faste trekk og abonnementer</h2>
      <p class="svak liten">${kr(sum)} i måneden, ${kr(sum * 12)} i året. Er det noe du ikke bruker?</p>
      <ul class="liste">${faste.map(f => `<li><span>${KAT[f.kat].ikon} ${esc(f.sted)}</span><b>${kr(f.belop)}</b></li>`).join("")}</ul></section>`;
  }

  // Største steder (uten bolig og lån, som uansett er store faste beløp). Topp 10, og «Vis 10 til».
  const alleSteder = Object.entries(a.perSted).filter(([, v]) => v.sum > 0 && v.kat !== "bolig").sort((x, y) => y[1].sum - x[1].sum);
  const steder = alleSteder.slice(0, stederAntall);
  if (steder.length) html += `<section class="kort"><h2>Der du brukte mest</h2><ul class="liste">${steder.map(([n, v]) =>
    `<li><span>${(KAT[v.kat] || KAT.annet).ikon} ${esc(n)} <small class="svak">${v.antall} kjøp</small></span><b>${kr(v.sum)}</b></li>`).join("")}</ul>
    ${alleSteder.length > steder.length ? `<button type="button" class="knapp liten-knapp" data-a="flereSteder">Vis ${Math.min(10, alleSteder.length - steder.length)} til</button>` : ""}</section>`;
  return html;
}

// Utlegg: hva som er lagt ut og betalt tilbake denne måneden, og hva man har til gode i alt.
function utleggKort(a) {
  const kats = KATEGORIER.filter(k => k.slag === "utlegg");
  if (!kats.length) return "";
  const alle = {};
  for (const t of state.trans) { const k = kategori(t); if (KAT[k] && KAT[k].slag === "utlegg") alle[k] = (alle[k] || 0) - t.b; }
  const rader = kats.filter(k => a.utlegg[k.id] || Math.abs(alle[k.id] || 0) >= 1);
  if (!rader.length) return "";
  return `<section class="kort"><h2>🧾 Utlegg</h2><p class="svak liten">Telles ikke som forbruk. Merk tilbakebetalingene med samme kategori, så går de til fradrag.</p>
    <ul class="liste">${rader.map(k => {
      const u = a.utlegg[k.id] || { ut: 0, inn: 0 }, gode = alle[k.id] || 0;
      return `<li><span>${k.ikon} ${esc(k.navn)}<small class="svak">${u.ut ? `lagt ut ${kr(u.ut)}` : ""}${u.ut && u.inn ? " · " : ""}${u.inn ? `fått igjen ${kr(u.inn)}` : ""}${!u.ut && !u.inn ? "ingenting denne måneden" : " i " + mndNavn(a.mnd).split(" ")[0]}</small></span>
        <b class="${gode > 0 ? "" : "bra"}">${gode >= 1 ? "til gode " + kr(gode) : gode <= -1 ? "fått " + kr(-gode) + " for mye" : "✓ oppgjort"}</b></li>`;
    }).join("")}</ul></section>`;
}

/* ---------------- Egne kategorier ---------------- */

const NY_KAT = "__ny";
const nyKatValg = () => `<option value="${NY_KAT}">➕ Ny kategori …</option>`;
const KAT_IKONER = ["💼", "🤝", "🧾", "🏷️", "🎁", "🐾", "🎨", "🎣", "⛺", "🚤", "🏍️", "🚲", "🎮", "📚", "🎓", "💇", "🧶", "🌱", "🍼", "🐶", "🐱", "🏡", "🔧", "💻", "📷", "🎵", "⚽", "🏋️", "⛽", "🚌", "💳", "📈"];
const KAT_FORSLAG = [["Utlegg for bedrift", "💼", "utlegg"], ["Utlegg for andre", "🤝", "utlegg"], ["Gaver", "🎁", "utgift"], ["Dyr", "🐾", "utgift"], ["Hobby", "🎨", "utgift"], ["Salg", "🏷️", "inntekt"]];

// Åpner skjemaet for en ny (eller endret) kategori. ferdig(id) kalles når den er lagret.
function katSkjema(ferdig, endre) {
  const g0 = endre && GRUNNKATEGORIER.find(x => x.id === endre);
  const k = !endre ? null : g0 ? { id: g0.id, navn: KAT[g0.id] ? KAT[g0.id].navn : g0.navn, ikon: KAT[g0.id] ? KAT[g0.id].ikon : g0.ikon, slag: g0.slag, grunn: true }
    : state.egneKat.find(x => x.id === endre);
  const ikoner = k && !KAT_IKONER.includes(k.ikon) ? [k.ikon].concat(KAT_IKONER) : KAT_IKONER;
  let d = document.getElementById("katdialog");
  if (d) d.remove();
  d = document.createElement("dialog");
  d.id = "katdialog";
  d.className = "katdialog";
  d.innerHTML = `<form method="dialog" class="kd-form">
    <h2>${k ? "Endre kategori" : "Ny kategori"}</h2>
    ${k ? "" : `<div class="kd-forslag">${KAT_FORSLAG.filter(f => !state.egneKat.some(x => x.navn.toLowerCase() === f[0].toLowerCase()))
      .map(f => `<button type="button" class="chip" data-f="${esc(f.join("|"))}">${f[1]} ${esc(f[0])}</button>`).join("")}</div>`}
    <label class="blokk">Navn<input class="felt" name="navn" maxlength="40" required value="${k ? esc(k.navn) : ""}" placeholder="F.eks. Utlegg for bedrift"></label>
    <fieldset class="kd-ikoner"><legend>Ikon</legend>${ikoner.map((i, n) => `<label><input type="radio" name="ikon" value="${i}" ${(k ? k.ikon === i : n === 3) ? "checked" : ""}><span>${i}</span></label>`).join("")}</fieldset>
    ${k && k.grunn ? `<p class="svak liten">${g0.navn !== k.navn ? `Opprinnelig navn: ${esc(g0.navn)}. ` : ""}Reglene som setter kategori av seg selv, gjelder fortsatt.</p>` : ""}
    <fieldset class="kd-slag" ${k && k.grunn ? "hidden" : ""}><legend>Hva slags penger?</legend>${Object.entries(EGEN_SLAG).map(([id, v]) => `<label><input type="radio" name="slag" value="${id}" ${(k ? k.slag === id : id === "utgift") ? "checked" : ""}><span><b>${v.navn}</b><small>${esc(v.tekst)}</small></span></label>`).join("")}</fieldset>
    <div class="knapper"><button type="submit" class="knapp primar" value="lagre">${k ? "Lagre" : "Lag kategori"}</button><button type="button" class="knapp" data-lukk>Avbryt</button></div>
  </form>`;
  document.body.appendChild(d);
  const f = d.querySelector("form");
  d.addEventListener("click", e => {
    if (e.target === d || e.target.closest("[data-lukk]")) { d.close(); return; }
    const c = e.target.closest("[data-f]");
    if (c) {
      const [navn, ikon, slag] = c.dataset.f.split("|");
      f.navn.value = navn;
      const ik = f.querySelector(`input[name=ikon][value="${ikon}"]`); if (ik) ik.checked = true;
      f.querySelector(`input[name=slag][value="${slag}"]`).checked = true;
    }
  });
  f.addEventListener("submit", e => {
    e.preventDefault();
    const navn = f.navn.value.trim().slice(0, 40);
    if (!navn) return;
    const ikon = (f.querySelector("input[name=ikon]:checked") || {}).value || "🏷️";
    const slag = (f.querySelector("input[name=slag]:checked") || {}).value || "utgift";
    let id;
    if (k && k.grunn) {
      const v = state.katEndring[k.id] = state.katEndring[k.id] || {};
      if (navn !== g0.navn) v.navn = navn; else delete v.navn;
      if (ikon !== g0.ikon) v.ikon = ikon; else delete v.ikon;
      if (!Object.keys(v).length) delete state.katEndring[k.id];
      id = k.id;
    } else if (k) { Object.assign(k, { navn, ikon, slag }); id = k.id; }
    else {
      const finnes = state.egneKat.find(x => x.navn.toLowerCase() === navn.toLowerCase());
      id = finnes ? finnes.id : "e_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
      if (!finnes) state.egneKat.push({ id, navn, ikon, slag });
    }
    byggKategorier(state.egneKat, state.katEndring);
    endringer++;
    d.close();
    lagre();
    if (ferdig) ferdig(id); else render();
    visToast(k ? "Kategorien er endret." : `Kategorien «${navn}» er laget.`);
  });
  d.addEventListener("close", () => setTimeout(() => d.remove(), 300));
  d.showModal();
}

function fjernKategori(id) {
  if (GRUNNKATEGORIER.some(g => g.id === id)) {
    if (FASTE_KAT.includes(id) || !KAT[id]) return;
    if (!confirm(`Fjerne «${KAT[id].navn}» fra listen? Det som havnet der, havner i «Annet» (du kan velge noe annet for dem). Du kan hente den tilbake under «Kategorier».`)) return;
    state.katEndring[id] = Object.assign(state.katEndring[id] || {}, { skjult: true });
    byggKategorier(state.egneKat, state.katEndring);
    endringer++; lagre(); render();
    return;
  }
  const k = state.egneKat.find(x => x.id === id);
  if (!k) return;
  const n = state.trans.filter(t => t.kat === id).length + Object.values(state.regler).filter(v => v === id).length;
  if (!confirm(`Fjerne kategorien «${k.navn}»?${n ? " Transaksjonene i den får sin vanlige kategori igjen." : ""}`)) return;
  state.egneKat = state.egneKat.filter(x => x.id !== id);
  state.trans.forEach(t => { if (t.kat === id) { delete t.kat; delete t.svart; } });
  for (const n in state.regler) if (state.regler[n] === id) delete state.regler[n];
  delete state.budsjett[id];
  state.fasteUt = state.fasteUt.filter(f => f.kat !== id);
  byggKategorier(state.egneKat, state.katEndring);
  endringer++; lagre(); render();
}
function visKategoriIgjen(id) {
  if (!state.katEndring[id]) return;
  delete state.katEndring[id].skjult;
  if (!Object.keys(state.katEndring[id]).length) delete state.katEndring[id];
  byggKategorier(state.egneKat, state.katEndring);
  endringer++; lagre(); render();
}

let katKortAapen = false;
function egneKatKort() {
  const skjulte = GRUNNKATEGORIER.filter(g => state.katEndring[g.id] && state.katEndring[g.id].skjult);
  const slag = k => k.egen ? EGEN_SLAG[k.slag].navn.toLowerCase() + ", egen" : k.slag === "utgift" ? "" : k.slag === "intern" ? "telles ikke" : k.slag;
  return `<details class="kort egnekat" id="kategorier" ${katKortAapen ? "open" : ""}><summary>Kategorier</summary>
    <p class="svak liten">Gi kategoriene nye navn, fjern dem du ikke bruker, eller lag nye, f.eks. «Utlegg for bedrift».</p>
    <div class="knapper"><button type="button" class="knapp" data-a="nyKat">➕ Ny kategori</button></div>
    <ul class="liste">${KATEGORIER.map(k => `<li><span>${k.ikon} ${esc(k.navn)}${slag(k) ? ` <small class="svak">${slag(k)}</small>` : ""}</span>
      <span class="ek-knapper"><button type="button" class="lenkeknapp" data-a="endreKat" data-k="${k.id}">Endre</button>${FASTE_KAT.includes(k.id) ? "" : `<button type="button" class="lenkeknapp darlig" data-a="fjernKat" data-k="${k.id}">Fjern</button>`}</span></li>`).join("")}</ul>
    ${skjulte.length ? `<p class="svak liten">Fjernet fra listen:</p><ul class="liste">${skjulte.map(g => `<li><span>${g.ikon} ${esc(g.navn)}</span><button type="button" class="lenkeknapp" data-a="visKatIgjen" data-k="${g.id}">Hent tilbake</button></li>`).join("")}</ul>` : ""}
  </details>`;
}

/* ---------------- Visning: Legg inn ---------------- */

function gjettKilde(navn, rader, lest) {
  const n = ((navn || "") + " " + (lest || "").slice(0, 3000)).toLowerCase(), hode = rader && rader[0] ? rader[0].join(" ").toLowerCase() : "";
  if (/norwegian/.test(n) || /merchantcategory|merchantarea/.test(hode)) return state.kilder.bn ? "bn" : Object.keys(state.kilder)[0];
  if (/trumf/.test(n)) return state.kilder.trumf ? "trumf" : Object.keys(state.kilder)[0];
  if (/sparebank|sb1|konto|transaksjon/.test(n) || /rentedato/.test(hode)) return state.kilder.sb1 ? "sb1" : Object.keys(state.kilder)[0];
  return localStorage.getItem("penger_sist_kilde") && state.kilder[localStorage.getItem("penger_sist_kilde")] ? localStorage.getItem("penger_sist_kilde") : Object.keys(state.kilder)[0];
}

function nyttUtkast(navn, res) {
  const u = { id: Math.random().toString(36).slice(2), navn };
  utkast.push(u);
  fyllUtkast(u, res);
  return u;
}
function fyllUtkast(u, res) {
  Object.assign(u, { rader: res.rader || null, kolonner: res.kolonner || null, trans: res.trans || [], feil: res.feil || "",
    bilde: !!res.bilde, lest: res.lest || "", venter: res.venter || "" });
  u.kilde = gjettKilde(u.navn, u.rader, u.lest);
  // De fleste transaksjonene er kjøp. Står de fleste som pluss (vanlig på kortutskrifter), snus fortegnet.
  const pluss = u.trans.filter(t => t.b > 0).length;
  u.snu = u.trans.length >= 3 && pluss / u.trans.length > 0.6;
}

function utkastTrans(u) {
  return u.trans.map(t => ({ ...t, b: u.snu ? -t.b : t.b }));
}

function visInn() {
  const mnder = [];
  for (let i = 1; i <= 13; i++) mnder.push(mndPluss(denneMnd(), -i + 1));
  let html = `
  <section class="kort">
    <h2>Legg inn en måned</h2>
    <label class="blokk">Måned
      <select class="felt" data-c="innMnd">${mnder.map(m => `<option value="${m}" ${m === innMnd ? "selected" : ""}>${mndNavn(m)}${mnderMedData().includes(m) ? " ✓" : ""}</option>`).join("")}</select></label>
    <div class="slipp" id="slipp">
      <p><b>Velg filer</b> fra nettbanken (CSV eller Excel), eller <b>skjermbilder</b> og <b>PDF</b> fra kortappen eller fakturaen. Du kan velge flere på en gang.</p>
      <div class="filknapper">
        <label class="knapp primar filknapp">📷 Skjermbilde eller PDF<input type="file" class="filvelger" multiple accept="image/*,.pdf,application/pdf"></label>
        <label class="knapp filknapp">📄 Fil fra nettbanken<input type="file" class="filvelger" multiple accept=".csv,.txt,.xlsx,.tsv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"></label>
      </div>
      <p class="svak liten">Bilder og PDF leses på telefonen din og sendes ikke noe sted.</p>
    </div>
    <details class="lim" ${utkast.length ? "" : ""}>
      <summary>Eller lim inn tekst (fra PDF eller app)</summary>
      <textarea id="limtekst" class="felt" rows="6" placeholder="Én transaksjon per linje, med dato først og beløp sist, f.eks.&#10;03.11 KIWI 123 312,40"></textarea>
      <div class="knapper"><button type="button" class="knapp" data-a="lesTekst">Les teksten</button></div>
    </details>
    <details class="hjelp">
      <summary>Hvordan får jeg ut transaksjonene?</summary>
      <ul>
        <li><b>SpareBank 1:</b> Logg inn i nettbanken på PC, åpne kontoen, velg perioden og velg å laste ned eller eksportere (CSV eller Excel).</li>
        <li><b>Bank Norwegian:</b> Logg inn på nettsiden, gå til kortet og transaksjonene, og last dem ned som Excel. Finner du det ikke, kan du kopiere listen fra siden og lime den inn.</li>
        <li><b>Trumf Visa og andre kortapper uten nedlasting:</b> Ta skjermbilder av transaksjonslisten i appen (rull og ta flere, det gjør ingenting om de overlapper) og velg dem med «📷 Skjermbilde eller PDF». Har du fakturaen som PDF (e-faktura i nettbanken eller på e-post), kan du velge den i stedet.</li>
      </ul>
      <p class="svak liten">Det gjør ingenting om filen har med dager fra andre måneder, eller om du legger inn den samme filen to ganger. Bare den valgte måneden tas med, og det som allerede er lagt inn, hoppes over.</p>
    </details>
  </section>`;

  if (utkast.length) {
    let nyeTotalt = 0;
    const plan = utkastPlan();
    html += plan.map(({ u, iMnd, nye: nyListe }) => {
      if (u.venter) return `<section class="kort utkast"><div class="u-topp"><h3>${esc(u.navn)}</h3></div>
        <p class="venter"><span class="snurr" aria-hidden="true"></span> <span data-venter="${u.id}">${esc(u.venter)}</span></p>
        <p class="svak liten">Første gang tar det litt tid, fordi leseren må lastes ned.</p></section>`;
      const alle = utkastTrans(u);
      const nye = nyListe.length;
      nyeTotalt += nye;
      const ut = iMnd.filter(t => t.b < 0).reduce((s, t) => s - t.b, 0), inn = iMnd.filter(t => t.b > 0).reduce((s, t) => s + t.b, 0);
      const andreMnd = alle.length - iMnd.length;
      return `<section class="kort utkast">
        <div class="u-topp"><h3>${esc(u.navn)}</h3><button type="button" class="ikon" data-a="fjernUtkast" data-u="${u.id}" aria-label="Fjern">✕</button></div>
        ${u.feil && !u.trans.length && !u.rader ? `<p class="darlig">${esc(u.feil)}</p>${lestTekst(u)}` : `
        <label class="blokk">Hvor er dette fra?
          <select class="felt" data-c="kilde" data-u="${u.id}">${Object.entries(state.kilder).map(([id, k]) => `<option value="${id}" ${id === u.kilde ? "selected" : ""}>${esc(k.navn)} (${k.type === "kort" ? "kredittkort" : "konto"})</option>`).join("")}</select></label>
        <p><b>${iMnd.length}</b> transaksjoner i ${mndNavn(innMnd).split(" ")[0]}: ${kr(ut)} ut, ${kr(inn)} inn.${andreMnd ? ` <span class="svak">${andreMnd} fra andre måneder hoppes over.</span>` : ""}${iMnd.length && nye < iMnd.length ? ` <span class="svak">${iMnd.length - nye} er allerede med.</span>` : ""}</p>
        ${!iMnd.length && alle.length ? `<p class="darlig">Ingen av transaksjonene er fra ${mndNavn(innMnd)}. Velg riktig måned over.</p>` : ""}
        ${u.bilde ? bildeRader(u) : iMnd.length ? `<table class="forhand"><tbody>${iMnd.slice(0, 5).map(t => `<tr><td>${t.d.slice(8)}.${t.d.slice(5, 7)}</td><td>${esc(t.t)}</td><td class="${t.b < 0 ? "" : "bra"}">${krPresis(t.b)}</td></tr>`).join("")}</tbody></table>
          ${iMnd.length > 5 ? `<p class="svak liten">… og ${iMnd.length - 5} til</p>` : ""}` : ""}
        <label class="avkryss"><input type="checkbox" data-c="snu" data-u="${u.id}" ${u.snu ? "checked" : ""}> Snu pluss og minus <span class="svak liten">(hvis kjøpene står som inntekter)</span></label>
        ${u.rader ? kolonnevalg(u) : ""}${u.bilde ? lestTekst(u) : ""}`}
      </section>`;
    }).join("");
    html += `<div class="knapper lagrerad">
      <button type="button" class="knapp primar" data-a="lagreUtkast" ${nyeTotalt && !utkast.some(u => u.venter) ? "" : "disabled"}>💾 Lagre ${nyeTotalt} nye transaksjoner</button>
      <button type="button" class="knapp" data-a="tomUtkast">Avbryt</button></div>`;
  }

  // Det som er lagt inn
  const per = {};
  state.trans.forEach(t => { const n = mndAv(t.d) + "|" + t.k; per[n] = (per[n] || 0) + 1; });
  const nokler = Object.keys(per).sort().reverse();
  if (nokler.length) {
    html += `<section class="kort"><h2>Lagt inn</h2><ul class="liste">${nokler.slice(0, 36).map(n => {
      const [m, k] = n.split("|");
      return `<li><span>${mndNavn(m)} · ${esc(kildeNavn(k))} <small class="svak">${per[n]}</small></span><button type="button" class="lenkeknapp darlig" data-a="slettMnd" data-m="${m}" data-k="${esc(k)}">Slett</button></li>`;
    }).join("")}</ul></section>`;
  }
  if (mnderMedData().includes(innMnd) && !utkast.length) html += inntektKort(innMnd);
  if (!utkast.length) html += manuellKort(innMnd, true);
  html += kildeoppsett() + egneKatKort();
  return html;
}

// Lest fra bilde eller PDF: vis alle radene, så feil kan rettes eller fjernes.
function bildeRader(u) {
  const rader = u.trans.map((t, i) => ({ t, i })).filter(x => mndAv(x.t.d) === innMnd);
  if (!rader.length) return "";
  return `<p class="svak liten">Sjekk at tekst og beløp stemmer med bildet. Trykk på en tekst eller et beløp for å rette det, og på ± for å bytte mellom pluss og minus.</p>
    <table class="forhand bilderader"><tbody>${rader.map(({ t, i }) => {
      const b = u.snu ? -t.b : t.b;
      return `<tr><td>${t.d.slice(8)}.${t.d.slice(5, 7)}</td><td><input class="tekstfelt" data-c="utkTekst" data-u="${u.id}" data-i="${i}" value="${esc(t.t)}" maxlength="140" aria-label="Tekst"></td>
        <td class="belopcelle"><button type="button" class="fortegn" data-a="utkFortegn" data-u="${u.id}" data-i="${i}" aria-label="Bytt mellom pluss og minus">±</button><input class="belopfelt ${b > 0 ? "bra" : ""}" inputmode="decimal" data-c="utkBelop" data-u="${u.id}" data-i="${i}" value="${String(b.toFixed(2)).replace(".", ",")}" aria-label="Beløp"></td>
        <td><button type="button" class="ikon liten-ikon" data-a="utkFjern" data-u="${u.id}" data-i="${i}" aria-label="Fjern denne">✕</button></td></tr>`;
    }).join("")}</tbody></table>`;
}
function lestTekst(u) {
  if (!u.lest || !u.lest.trim()) return "";
  return `<details class="lest"><summary>Se teksten som ble lest</summary><pre>${esc(u.lest.trim().slice(0, 6000))}</pre>
    <p class="svak liten">Mangler noe, kan du kopiere teksten, rette den og lime den inn i «Eller lim inn tekst».</p></details>`;
}

function kolonnevalg(u) {
  const hode = u.kolonner && u.kolonner.hodeRad >= 0 ? u.rader[u.kolonner.hodeRad] : u.rader[0].map((_, i) => "Kolonne " + (i + 1));
  const k = u.kolonner || { hodeRad: -1, dato: -1, tekst: -1, belop: -1, inn: -1, ut: -1, kat: -1 };
  const valg = (felt, tekst) => `<label>${tekst}<select class="felt" data-c="kol" data-felt="${felt}" data-u="${u.id}">
    <option value="-1">–</option>${hode.map((h, i) => `<option value="${i}" ${k[felt] === i ? "selected" : ""}>${esc(String(h || "Kolonne " + (i + 1)).slice(0, 30))}</option>`).join("")}</select></label>`;
  return `<details class="kolonner" ${u.kolonner && u.trans.length ? "" : "open"}><summary>Ser noe feil ut? Velg kolonnene selv</summary>
    <div class="kolrad">${valg("dato", "Dato")}${valg("tekst", "Tekst")}${valg("belop", "Beløp")}</div>
    <p class="svak liten">Har filen egne kolonner for inn og ut i stedet for ett beløp:</p>
    <div class="kolrad">${valg("inn", "Inn")}${valg("ut", "Ut")}</div>
    <label class="avkryss"><input type="checkbox" data-c="hoderad" data-u="${u.id}" ${k.hodeRad >= 0 ? "checked" : ""}> Første rad er overskrifter</label>
  </details>`;
}

function kildeoppsett() {
  return `<details class="kort"><summary>Kontoer og kort</summary>
    <ul class="liste">${Object.entries(state.kilder).map(([id, k]) => `<li><span>${esc(k.navn)} <small class="svak">${k.type === "kort" ? "kredittkort" : "konto"}</small></span>
      ${STANDARD_KILDER[id] ? "" : `<button type="button" class="lenkeknapp darlig" data-a="slettKilde" data-k="${esc(id)}">Fjern</button>`}</li>`).join("")}</ul>
    <form id="nykilde" class="sok-rad">
      <input class="felt" name="navn" maxlength="40" placeholder="Navn, f.eks. Sparekonto" required>
      <select class="felt" name="type"><option value="konto">Konto</option><option value="kort">Kredittkort</option></select>
      <button class="knapp" type="submit">Legg til</button>
    </form>
    <p class="svak liten">På et kredittkort regnes innbetalinger som overføring fra deg selv, ikke som inntekt.</p>
  </details>`;
}

// Samme transaksjon fra samme konto får samme id, så den ikke legges inn to ganger.
// To like kjøp samme dag (to kaffe) får nummer 0 og 1.
function lagIder(liste, kilde) {
  const teller = {};
  return liste.map(t => {
    const n = kilde + "|" + t.d + "|" + t.b.toFixed(2) + "|" + t.t.toUpperCase().replace(/\s+/g, " ").trim();
    teller[n] = (teller[n] || 0);
    return spre(n) + "-" + teller[n]++;
  });
}

// Hva i utkastene som er nytt. Fra filer kjennes en transaksjon igjen på id-en.
// Fra bilder kan teksten leses litt ulikt hver gang, og flere skjermbilder kan
// overlappe. Der telles kjøp med samme dato og beløp på samme kort: står det to
// slike i ett bilde og ett fra før, er bare ett av dem nytt.
function utkastPlan() {
  const finnes = new Set(state.trans.map(t => t.id).concat(state.slettet || [])), antall = {};
  const nokkel = (k, t) => k + "|" + t.d + "|" + t.b.toFixed(2);
  state.trans.forEach(t => { const n = nokkel(t.k, t); antall[n] = (antall[n] || 0) + 1; });
  return utkast.map(u => {
    const iMnd = u.venter ? [] : utkastTrans(u).filter(t => mndAv(t.d) === innMnd);
    const ider = lagIder(iMnd, u.kilde), nye = [];
    const foer = { ...antall }, sett = {};
    iMnd.forEach((t, i) => {
      const n = nokkel(u.kilde, t);
      sett[n] = (sett[n] || 0) + 1;
      const ny = u.bilde ? sett[n] > (foer[n] || 0) && !finnes.has(ider[i]) : !finnes.has(ider[i]);
      if (ny) { finnes.add(ider[i]); nye.push({ t, id: ider[i] }); }
      if (!u.bilde && ny) antall[n] = (antall[n] || 0) + 1;
    });
    if (u.bilde) Object.keys(sett).forEach(n => { antall[n] = Math.max(antall[n] || 0, sett[n]); });
    return { u, iMnd, nye };
  });
}

function lagreUtkast() {
  let nye = 0;
  for (const { u, nye: liste } of utkastPlan()) {
    if (u.venter) continue;
    liste.forEach(({ t, id }) => {
      const ny = { id, d: t.d, t: t.t, b: t.b, k: u.kilde };
      if (t.bk) ny.bk = t.bk.slice(0, 40);
      state.trans.push(ny);
      nye++;
    });
    localStorage.setItem("penger_sist_kilde", u.kilde);
  }
  state.trans.sort((a, b) => a.d.localeCompare(b.d));
  utkast = [];
  lagre();
  visMnd = innMnd;
  aktivFane = "oversikt";
  render();
  window.scrollTo(0, 0);
  const sp = sporsmal().length;
  visToast(`${nye} transaksjoner er lagret.${sp ? ` Jeg lurer på ${sp === 1 ? "én ting" : sp + " ting"}, se spørsmålene.` : ` Her er ${mndNavn(innMnd).split(" ")[0]}.`}`);
}

async function lesFiler(filer) {
  const aar = +innMnd.slice(0, 4);
  // Bilder og PDF tar tid: vis dem med en gang, og les dem én og én.
  const koe = filer.map((f, n) => {
    const tung = BILDE.erBilde(f) || BILDE.erPdf(f);
    const navn = tung && BILDE.erBilde(f) && /^(image|img_|photo|skjermbilde|screenshot)/i.test(f.name || "image")
      ? "Skjermbilde " + (utkast.filter(u => u.bilde || u.venter).length + 1) : f.name;
    return { f, u: tung ? nyttUtkast(navn, { venter: "Venter …" }) : null };
  });
  if (koe.some(x => x.u)) render();
  for (const { f, u } of koe) {
    const vis = tekst => { if (!u) return; u.venter = tekst; const el = document.querySelector(`[data-venter="${u.id}"]`); if (el) el.textContent = tekst; };
    vis("Leser …");
    let res;
    try { res = await LES.fil(f, aar, vis, +innMnd.slice(5, 7)); }
    catch (e) { res = { feil: "Kunne ikke lese filen: " + (e && e.message || e) }; }
    if (u) { if (utkast.includes(u)) { fyllUtkast(u, res); render(); } }
    else nyttUtkast(f.name, res);
  }
  render();
}

/* ---------------- Visning: Transaksjoner ---------------- */

function visTrans() {
  if (!state.trans.length) return `<section class="kort"><p class="svak">Ingen transaksjoner ennå.</p></section>`;
  const a = analyse(visMnd);
  const q = sok.trim().toLowerCase();
  const liste = a.trans.filter(x => (!filterKat || (filterKat === "?" ? usikker(x.t) : filterKat === "!" ? laert(x.t) : x.kat === filterKat)) && (!q || x.t.t.toLowerCase().includes(q) || (x.t.notat || "").toLowerCase().includes(q)))
    .sort((x, y) => y.t.d.localeCompare(x.t.d) || x.t.b - y.t.b);
  const katValg = (valgt) => KATEGORIER.map(k => `<option value="${k.id}" ${k.id === valgt ? "selected" : ""}>${k.ikon} ${esc(k.navn)}</option>`).join("");
  const sum = liste.reduce((s, x) => s + x.t.b, 0);
  const kanVelges = x => !x.t.fast;
  const synlige = liste.filter(kanVelges).map(x => x.t.id);
  for (const id of valgte) if (!synlige.includes(id)) valgte.delete(id);
  const alleValgt = synlige.length && synlige.every(id => valgte.has(id));
  return mndVelger() + `
  <section class="kort filtre">
    <input class="felt" type="search" data-c="sok" placeholder="Søk" value="${esc(sok)}">
    <select class="felt" data-c="filterKat"><option value="">Alle kategorier</option><option value="?" ${filterKat === "?" ? "selected" : ""}>❓ Usikre</option><option value="!" ${filterKat === "!" ? "selected" : ""}>🧠 Husket fra før</option>${katValg(filterKat)}</select>
    <label class="avkryss"><input type="checkbox" data-c="alleFraSted" ${alleFraSted ? "checked" : ""}> Ny kategori gjelder alle fra samme sted</label>
    <button type="button" class="lenkeknapp" data-a="tilKategorier">✏️ Endre kategoriene</button>
  </section>
  <div class="tr-verktoy"><p class="svak liten">${liste.length} transaksjoner · sum ${krPresis(sum)}</p>
    <button type="button" class="knapp liten-knapp" data-a="velger">${velger ? "Ferdig" : "☑️ Velg flere"}</button></div>
  ${velger ? `<p class="svak liten">Trykk på transaksjonene du vil slette eller merke. Tips: søk etter «overføring» eller et kontonavn, og trykk «Velg alle».</p>` : ""}
  <ul class="translist ${velger ? "velger" : ""}">${liste.map(({ t, kat }) => `
    <li class="${KAT[kat].slag === "intern" ? "intern" : ""} ${velger && valgte.has(t.id) ? "valgt" : ""}" ${velger && !t.fast ? `data-velg="${esc(t.id)}"` : ""}>
      <div class="tr-topp">${velger ? `<input type="checkbox" class="velgboks" tabindex="-1" aria-hidden="true" ${valgte.has(t.id) ? "checked" : ""} ${t.fast ? "disabled" : ""}>` : ""}<span class="tr-dato">${+t.d.slice(8)}.${+t.d.slice(5, 7)}</span><b>${esc(t.k === HAND ? t.t : stedFra(t.t))}${usikker(t) ? ' <span class="usikker" title="Usikker på kategorien">❓</span>' : ""}${laert(t) ? ' <span class="merke-laert" title="Merket automatisk ut fra det du har svart før">🧠 husket</span>' : ""}</b><span class="tr-belop ${t.b > 0 ? "bra" : ""}">${krPresis(t.b)}</span></div>
      <div class="tr-bunn"><small class="svak" title="${esc(t.t)}">${t.fast ? "Hver måned" : esc(t.t)} · ${esc(kildeNavn(t.k))}</small>
        ${t.fast ? `<span class="tr-fast">${KAT[kat].ikon} ${esc(KAT[kat].navn)}</span>` : `<select class="katvalg" data-c="kat" data-id="${t.id}" aria-label="Kategori">${katValg(kat)}${nyKatValg()}</select>`}
        ${!t.fast && !velger ? `<button type="button" class="ikon liten notatknapp ${t.notat ? "har" : ""}" data-a="notat" data-id="${esc(t.id)}" aria-label="${t.notat ? "Endre kommentar" : "Skriv kommentar"}">💬</button>` : ""}
        ${t.k === HAND ? slettKnapp(t) : ""}</div>
      ${notatApen === t.id && !velger ? `<div class="tr-notatfelt">
        <textarea class="felt" data-c="notat" data-id="${esc(t.id)}" maxlength="500" rows="2" placeholder="Skriv en kommentar, f.eks. «Bursdagsgave til Ola» eller «Får igjen fra jobben»">${esc(t.notat || "")}</textarea>
        <div class="tr-notatknapper"><button type="button" class="knapp" data-a="notatLagre" data-id="${esc(t.id)}">Lagre</button>
        ${t.notat ? `<button type="button" class="knapp darlig" data-a="notatFjern" data-id="${esc(t.id)}">Fjern</button>` : ""}
        <button type="button" class="lenkeknapp" data-a="notatLukk">Avbryt</button></div></div>`
      : t.notat ? (velger ? `<p class="tr-notat">💬 ${esc(t.notat)}</p>` : `<button type="button" class="tr-notat" data-a="notat" data-id="${esc(t.id)}" aria-label="Endre kommentar">💬 ${esc(t.notat)}</button>`) : ""}
    </li>`).join("")}</ul>
  ${velger ? `<div class="velgbar">
    <span><b>${valgte.size}</b> valgt</span>
    <button type="button" class="knapp" data-a="velgAlle">${alleValgt ? "Velg ingen" : "Velg alle"}</button>
    <button type="button" class="knapp" data-a="valgteIntern" ${valgte.size ? "" : "disabled"}>🔁 Mellom egne kontoer</button>
    <button type="button" class="knapp" data-a="valgteUtelat" ${valgte.size ? "" : "disabled"}>🚫 Utelat</button>
    <button type="button" class="knapp darlig" data-a="valgteSlett" ${valgte.size ? "" : "disabled"}>🗑️ Slett</button>
  </div>` : ""}`;
}

function oppdaterVelgbar() {
  const bar = document.querySelector(".velgbar");
  if (!bar) return;
  bar.querySelector("b").textContent = valgte.size;
  bar.querySelectorAll("[data-a=valgteIntern], [data-a=valgteUtelat], [data-a=valgteSlett]").forEach(k => { k.disabled = !valgte.size; });
  const ider = Array.from(document.querySelectorAll("[data-velg]")).map(el => el.dataset.velg);
  bar.querySelector("[data-a=velgAlle]").textContent = ider.length && ider.every(id => valgte.has(id)) ? "Velg ingen" : "Velg alle";
}

function settKategori(id, kat) {
  const t = state.trans.find(x => x.id === id);
  if (!t) return;
  t.svart = 1;
  if (alleFraSted && t.k !== HAND) {
    const n = stedNokkel(t.t);
    state.regler[n] = kat;
    // Egne valg på enkelttransaksjoner fra samme sted overstyres av den nye regelen.
    state.trans.forEach(x => { if (stedNokkel(x.t) === n) delete x.kat; });
    visToast(`Alle kjøp fra «${stedFra(t.t)}» er nå ${KAT[kat].navn.toLowerCase()}.`);
  } else {
    t.kat = kat;
  }
  endringer++;
  lagre(); render();
}

/* ---------------- Budsjettplan («Lag budsjett for meg») ---------------- */

// Hvor langt ned en fleksibel kategori kan kuttes (andel av det man pleier å bruke).
const MIN_ANDEL = { dagligvarer: 0.85, hjem: 0.6, fritid: 0.6, klaer: 0.5, vipps: 0.6, kontanter: 0.5, abonnement: 0.5, annet: 0.6,
  gebyr: 0.3, mat_ute: 0.35, kafe: 0.35, netthandel: 0.4, elektronikk: 0.4, alkohol: 0.4, reise: 0.4 };
// Fordeling av inntekten når det ikke er lagt inn noen måneder ennå (vanlige tommelfingerregler).
const MAL_ANDEL = { bolig: .30, dagligvarer: .12, transport: .09, strom: .04, telefon: .02, forsikring: .03, barn: .05, helse: .02,
  abonnement: .015, mat_ute: .03, kafe: .01, klaer: .03, hjem: .03, fritid: .03, annet: .025 };
let planInntekt = null, planSpar = null;   // det man har skrevet inn, før budsjettet tas i bruk
const rund100 = n => Math.round(n / 100) * 100;

// Snitt for de (inntil) tre siste månedene som er lagt inn.
function grunnlag() {
  const mnder = mnderMedData().slice(-3), snitt = {};
  let inn = 0, sparing = 0;
  mnder.forEach(m => {
    const a = analyse(m);
    inn += a.inn / mnder.length; sparing += a.sparing / mnder.length;
    for (const k in a.perKat) snitt[k] = (snitt[k] || 0) + a.perKat[k].sum / mnder.length;
  });
  return { mnder, snitt, inn, sparing };
}
function planStandard() {
  const g = grunnlag(), p = state.plan || {};
  const inntekt = planInntekt ?? p.inntekt ?? (g.mnder.length ? rund100(g.inn) : rund100(fastInntekt()));
  const spar = planSpar ?? p.sparing ?? Math.max(rund100(g.sparing), rund100(inntekt * 0.1));
  return { inntekt, spar };
}

// Faste utgifter beholdes som de er. Det som trengs for å nå sparebeløpet, tas fra de fleksible kategoriene,
// mest fra det som er lettest å kutte (restaurant, netthandel …) og lite fra dagligvarer.
function lagBudsjettPlan(inntekt, spar) {
  const g = grunnlag(), utg = KATEGORIER.filter(k => k.slag === "utgift");
  let linjer, kuttet = false;
  if (!g.mnder.length) {
    linjer = utg.filter(k => MAL_ANDEL[k.id]).map(k => ({ kat: k.id, snitt: null, belop: rund100(inntekt * MAL_ANDEL[k.id]), fast: !k.fleks }));
  } else {
    linjer = utg.filter(k => (g.snitt[k.id] || 0) >= 50).map(k => ({ kat: k.id, snitt: g.snitt[k.id], belop: g.snitt[k.id], fast: !k.fleks }));
    // Strømmen stiger mot vinteren: budsjetter med den dyreste av de siste månedene.
    const strom = linjer.find(l => l.kat === "strom");
    if (strom) strom.snitt = Math.max(strom.snitt, ...g.mnder.map(m => (analyse(m).perKat.strom || {}).sum || 0));
    const fleks = linjer.filter(l => !l.fast);
    const faste = linjer.filter(l => l.fast).reduce((x, l) => x + Math.ceil(l.snitt / 100) * 100, 0);
    const mangler = fleks.reduce((x, l) => x + l.snitt, 0) - (inntekt - spar - faste);
    if (mangler > 0) {
      kuttet = true;
      const kan = fleks.map(l => l.snitt * (1 - (MIN_ANDEL[l.kat] ?? 0.5)));
      const andel = Math.min(1, mangler / (kan.reduce((a, b) => a + b, 0) || 1));
      fleks.forEach((l, i) => { l.belop = l.snitt - kan[i] * andel; });
    }
    // Faste utgifter rundes opp. Det fleksible rundes ned når det må kuttes, ellers til nærmeste hundrelapp.
    linjer.forEach(l => { l.belop = l.fast ? Math.ceil(l.snitt / 100) * 100 : Math.max(100, (kuttet ? Math.floor : Math.round)(l.belop / 100) * 100); });
  }
  const sum = linjer.reduce((x, l) => x + l.belop, 0);
  return { linjer, sum, kuttet, rest: inntekt - spar - sum, utenData: !g.mnder.length, faste: linjer.filter(l => l.fast).reduce((x, l) => x + l.belop, 0) };
}

// Forslaget med beløpene man har skrevet inn selv (planEgne) i stedet for de utregnede.
function planMedEgne(inntekt, spar) {
  const plan = lagBudsjettPlan(inntekt, spar);
  plan.linjer.forEach(l => { l.forslag = l.belop; if (planEgne[l.kat] != null) { l.belop = planEgne[l.kat]; l.egen = true; } });
  for (const k in planEgne) if (KAT[k] && KAT[k].slag === "utgift" && !plan.linjer.some(l => l.kat === k))
    plan.linjer.push({ kat: k, snitt: null, belop: planEgne[k], forslag: 0, fast: !KAT[k].fleks, egen: true });
  plan.sum = plan.linjer.reduce((x, l) => x + l.belop, 0);
  plan.faste = plan.linjer.filter(l => l.fast).reduce((x, l) => x + l.belop, 0);
  plan.rest = inntekt - spar - plan.sum;
  return plan;
}

function planSumHtml(plan, spar, pst) {
  const kutt = plan.linjer.filter(l => l.snitt != null && l.snitt - l.belop >= 100).sort((a, b) => (b.snitt - b.belop) - (a.snitt - a.belop));
  const kuttSum = kutt.reduce((x, l) => x + l.snitt - l.belop, 0);
  let html = `<div class="plan-sum">
      <div><span>Faste utgifter</span><b>${kr(plan.faste)}</b></div>
      <div><span>Fleksibelt forbruk</span><b>${kr(plan.sum - plan.faste)}</b><small>ca. ${kr((plan.sum - plan.faste) * 12 / 52)} i uken</small></div>
      <div><span>Sparing</span><b>${kr(spar)}</b><small>${pst} % av inntekten</small></div>
      <div class="${plan.rest < 0 ? "darlig" : "bra"}"><span>${plan.rest < 0 ? "Mangler" : "Til overs"}</span><b>${kr(Math.abs(plan.rest))}</b></div>
    </div>`;
  if (plan.rest < -100) html += `<p class="advarsel">⚠️ Det går ikke opp. ${Object.keys(planEgne).length ? "Senk noen av beløpene, eller sparebeløpet." : "Senk sparebeløpet, eller se på de faste utgiftene (strøm, forsikring, abonnementer og lån kan ofte reforhandles)."}</p>`;
  else if (plan.rest > 300) html += `<p class="svak liten">💡 ${kr(plan.rest)} er ikke fordelt. La dem stå som buffer på brukskontoen, eller spar dem også.
    <button type="button" class="lenkeknapp" data-a="sparRest" data-n="${Math.floor(plan.rest / 100) * 100}">Spar ${kr(Math.floor(plan.rest / 100) * 100)} til</button></p>`;
  if ((plan.kuttet || Object.keys(planEgne).length) && kuttSum >= 100) html += `<p>Da bruker du ${kr(kuttSum)} mindre i måneden enn nå, mest på ${kutt.slice(0, 3).map(l => `${KAT[l.kat].navn.toLowerCase()} (−${kr(l.snitt - l.belop)})`).join(", ")}.</p>`;
  return html;
}
function planDiff(l) {
  const d = l.snitt != null ? l.belop - l.snitt : 0;
  return Math.abs(d) >= 100 && (!l.fast || l.egen) ? `<small class="${d < 0 ? "bra" : "darlig"}">${d < 0 ? "−" : "+"}${kr(Math.abs(d))}</small>` : "";
}

function planKort() {
  const { inntekt, spar } = planStandard();
  const plan = inntekt > 0 ? planMedEgne(inntekt, spar) : null;
  const pst = inntekt > 0 ? Math.round(spar / inntekt * 100) : 0;
  let html = `<section class="kort plan">
    <h2>🧮 Lag budsjett for meg</h2>
    <p class="svak liten">${grunnlag().mnder.length ? `Bygger på det du har brukt de siste ${grunnlag().mnder.length === 1 ? "måneden" : grunnlag().mnder.length + " månedene"}. Faste utgifter beholdes, og det som trengs for å spare, tas mest fra det som er lettest å kutte.` : "Du har ikke lagt inn noen måneder ennå, så forslaget bygger på vanlige tommelfingerregler. Det blir mer treffsikkert når du har lagt inn noen måneder."}</p>
    <div class="plan-felt">
      <label>Inntekt etter skatt per måned <input class="felt" type="number" inputmode="numeric" min="0" step="500" data-c="planInntekt" value="${inntekt || ""}" placeholder="F.eks. 35000"></label>
      <label>Spare per måned <input class="felt" type="number" inputmode="numeric" min="0" step="100" data-c="planSpar" value="${spar || 0}"></label>
    </div>
    <div class="forslag-rad">${[0, 5, 10, 15, 20].map(p => `<button type="button" data-a="planPst" data-p="${p}" aria-pressed="${inntekt > 0 && pst === p}">${p} %</button>`).join("")}</div>`;
  if (!plan) return html + `<p class="svak">Skriv inn inntekten din, så setter jeg opp budsjettet.</p></section>`;

  const rad = l => `<li>
      <span>${KAT[l.kat].ikon} ${esc(KAT[l.kat].navn)}${l.snitt != null ? `<small class="svak">snitt ${kr(l.snitt)}${l.fast ? " · fast" : ""}</small>` : ""}</span>
      <span class="plan-belop"><input class="felt b-tall ${l.egen ? "egen" : ""}" type="number" inputmode="numeric" min="0" step="100" data-c="planBelop" data-kat="${l.kat}" value="${l.belop || (l.egen ? 0 : "")}" placeholder="0" aria-label="Budsjett for ${esc(KAT[l.kat].navn)}"><span class="plan-diff" data-kat="${l.kat}">${planDiff(l)}</span></span>
    </li>`;
  const andre = KATEGORIER.filter(k => k.slag === "utgift" && !plan.linjer.some(l => l.kat === k.id));
  html += `<div id="plan-sum">${planSumHtml(plan, spar, pst)}</div>
    <p class="svak liten">Trykk på et beløp for å skrive inn ditt eget. Summene over regnes ut på nytt.${Object.keys(planEgne).length ? ` <button type="button" class="lenkeknapp" data-a="planNullstill">Tilbake til forslaget</button>` : ""}</p>
    <ul class="plan-liste">${plan.linjer.slice().sort((a, b) => (b.forslag || 0) - (a.forslag || 0)).map(rad).join("")}</ul>
    ${andre.length ? `<details class="b-andre"><summary>Andre kategorier (${andre.length})</summary><ul class="plan-liste">${andre.map(k => rad({ kat: k.id, snitt: null, belop: 0, fast: !k.fleks })).join("")}</ul></details>` : ""}
    <div class="knapper"><button type="button" class="knapp primar" data-a="brukPlan">✓ Bruk dette budsjettet</button></div>
    ${state.plan ? `<p class="svak liten">Budsjettet ble sist satt opp ${state.plan.laget ? new Date(state.plan.laget + "T12:00:00").toLocaleDateString("nb-NO", { day: "numeric", month: "long" }) : ""}. Lag det på nytt når inntekten eller utgiftene endrer seg.</p>` : ""}
  </section>`;
  return html;
}

// Status for budsjettet i oversikten
function planStatus(a) {
  const tot = Object.values(state.budsjett).reduce((s, b) => s + (b || 0), 0);
  if (!tot) return "";
  const p = state.plan, brukt = KATEGORIER.filter(k => k.slag === "utgift").reduce((s, k) => s + ((a.perKat[k.id] || {}).sum || 0), 0);
  const over = KATEGORIER.filter(k => state.budsjett[k.id] && ((a.perKat[k.id] || {}).sum || 0) > state.budsjett[k.id] * 1.05);
  const andel = Math.min(1.2, brukt / tot);
  return `<section class="kort planstatus"><h2>🧮 Budsjettet</h2>
    <p>Brukt <b>${kr(brukt)}</b> av <b>${kr(tot)}</b>${p && p.sparing ? ` · spart <b>${kr(a.sparing)}</b> av <b>${kr(p.sparing)}</b>${a.sparing >= p.sparing ? " ✓" : ""}` : ""}</p>
    <div class="b-spor"><span class="${andel > 1 ? "over" : ""}" style="width:${Math.min(100, andel * 100).toFixed(1)}%"></span></div>
    <p class="svak liten">${over.length ? `Over budsjettet: ${over.map(k => KAT[k.id].navn.toLowerCase()).join(", ")}.` : "Innenfor budsjettet i alle kategorier. Bra!"} <button type="button" class="lenkeknapp" data-a="fane" data-fane="budsjett">Se budsjettet →</button></p>
  </section>`;
}

/* ---------------- Visning: Budsjett ---------------- */

function snittKat(k) {
  const mnder = mnderMedData().filter(m => m <= visMnd).slice(-3);
  return mnder.length ? mnder.reduce((s, m) => s + ((analyse(m).perKat[k] || {}).sum || 0), 0) / mnder.length : 0;
}
function budsjettTotal() { return Object.entries(state.budsjett).reduce((s, [k, b]) => s + (KAT[k] ? b || 0 : 0), 0); }

// Budsjett-fanen har tre visninger: hvordan det går (standard), endre beløpene, og lag forslag.
// Uten budsjett vises forslaget med en gang.
function visBudsjett() {
  const total = budsjettTotal();
  const modus = budsjettModus || (total ? "vis" : "lag");
  let html = "";
  if (modus === "lag") {
    if (total) html += `<div class="b-tilbake"><button type="button" class="lenkeknapp" data-a="budsjettModus" data-m="">← Tilbake til budsjettet</button></div>`;
    else html += `<section class="kort"><h2>Sett opp et budsjett</h2><p>Et budsjett er hvor mye du vil bruke på hver ting i måneden. Fyll inn inntekten og hvor mye du vil spare, så lager jeg et forslag ut fra det du pleier å bruke. Du kan endre beløpene etterpå.</p>
      <p class="svak liten">Vil du heller skrive inn alt selv? <button type="button" class="lenkeknapp" data-a="budsjettModus" data-m="endre">Skriv inn beløpene selv</button></p></section>`;
    html += planKort();
    if (total) html += `<p class="svak liten b-merk">«Bruk dette budsjettet» erstatter budsjettet du har nå.</p>`;
  } else if (modus === "endre") html += budsjettEndre(total);
  else html += mndVelger() + budsjettStatus(total);
  return html + `
  <section class="kort koblinger">
    <h2>🔗 Kobling til de andre sidene</h2>
    <label class="avkryss"><input type="checkbox" data-c="del" ${state.del ? "checked" : ""}> Del oversikten med de andre sidene mine</label>
    <ul>
      <li><a href="/matplan/">Matplan</a> viser matbudsjettet for uken ved siden av hva ukeplanen koster${state.budsjett.dagligvarer ? ` (${kr(state.budsjett.dagligvarer * 12 / 52)} i uken)` : ", ut fra budsjettet for dagligvarer eller det du pleier å bruke"}. Her sammenlignes det du brukte med det ukeplanene anslo.</li>
      <li><a href="/livsplanleggeren/">Livsplanleggeren</a> minner deg på å legge inn forrige måned, og sparemålene dine kan følge med på det du sparer.</li>
      <li>Tipsene lenker til <a href="/tilbud/">Tilbud</a> og Matplan når det kan spare deg penger.</li>
    </ul>
    <p class="svak liten">Bare summene per måned og kategori og budsjettet deles, aldri de enkelte kjøpene. Nye sider kan kobles på senere.</p>
  </section>`;
}

// Hvordan det går denne måneden: én linje per kategori med budsjett.
function budsjettStatus(total) {
  const a = analyse(visMnd), mnd = mndNavn(visMnd).split(" ")[0];
  const brukt = k => (a.perKat[k] || {}).sum || 0;
  const med = KATEGORIER.filter(k => k.slag === "utgift" && state.budsjett[k.id]);
  const uten = KATEGORIER.filter(k => k.slag === "utgift" && !state.budsjett[k.id] && brukt(k.id) >= 1);
  const bruktMed = med.reduce((s, k) => s + brukt(k.id), 0), bruktUten = uten.reduce((s, k) => s + brukt(k.id), 0);
  const bruktAlt = bruktMed + bruktUten, igjen = total - bruktAlt;
  const andel = total ? bruktAlt / total : 0, p = state.plan;
  const rader = med.map(k => ({ k, b: state.budsjett[k.id], br: brukt(k.id) })).sort((x, y) => (y.br > y.b) - (x.br > x.b) || y.b - x.b);
  return `<section class="kort b-status">
    <h2>Budsjettet for ${mnd}</h2>
    <p class="b-stor ${igjen < 0 ? "darlig" : "bra"}">${igjen < 0 ? `${kr(-igjen)} over budsjettet` : `${kr(igjen)} igjen`}</p>
    <div class="b-spor"><span class="${andel > 1 ? "over" : ""}" style="width:${Math.min(100, andel * 100).toFixed(1)}%"></span></div>
    <p class="svak liten">Brukt ${kr(bruktAlt)} av ${kr(total)}${p && p.sparing ? ` · spart ${kr(a.sparing)} av ${kr(p.sparing)}${a.sparing >= p.sparing ? " ✓" : ""}` : ""}</p>
    <ul class="b-rader">${rader.map(({ k, b, br }) => {
      const over = br > b, d = Math.abs(b - br);
      return `<li class="${over ? "over" : ""}">
        <div class="b-linje"><span>${k.ikon} ${esc(k.navn)}</span><b class="${over ? "darlig" : ""}">${over ? `${kr(d)} over` : `${kr(d)} igjen`}</b></div>
        <div class="b-spor tynn"><span class="${over ? "over" : ""}" style="width:${Math.min(100, br / b * 100).toFixed(1)}%"></span></div>
        <small class="svak">brukt ${kr(br)} av ${kr(b)}</small>
      </li>`;
    }).join("")}</ul>
    ${uten.length ? `<div class="b-uten"><p><b>Uten budsjett</b> <span class="svak">· brukt ${kr(bruktUten)}</span></p>
      <p class="svak liten">${uten.sort((x, y) => brukt(y.id) - brukt(x.id)).map(k => `${k.ikon} ${esc(k.navn)} ${kr(brukt(k.id))}`).join(" · ")}</p></div>` : ""}
    <div class="knapper">
      <button type="button" class="knapp primar" data-a="budsjettModus" data-m="endre">✏️ Endre beløpene</button>
      <button type="button" class="knapp" data-a="budsjettModus" data-m="lag">🧮 Lag nytt forslag</button>
    </div>
  </section>`;
}

// Endre beløpene: ett felt per kategori. Snittet for de siste månedene står under navnet.
function budsjettEndre(total) {
  const kats = KATEGORIER.filter(k => k.slag === "utgift").map(k => ({ k, s: snittKat(k.id), b: state.budsjett[k.id] || 0 }));
  const brukes = kats.filter(x => x.b || x.s >= 50), andre = kats.filter(x => !x.b && x.s < 50);
  const rad = ({ k, s, b }) => `<li>
    <span class="b-navn">${k.ikon} ${esc(k.navn)}${s >= 50 ? `<small class="svak">pleier å bruke ${kr(s)}</small>` : ""}</span>
    <input class="felt b-tall" type="number" inputmode="numeric" min="0" step="100" data-c="budsjett" data-kat="${k.id}" value="${b || ""}" placeholder="0" aria-label="Budsjett for ${esc(k.navn)}"><span class="b-kr">kr</span>
  </li>`;
  return `<section class="kort">
    <div class="b-hode"><h2>Endre beløpene</h2><button type="button" class="knapp primar" data-a="budsjettModus" data-m="">✓ Ferdig</button></div>
    <p class="svak liten">Skriv hvor mye du vil bruke på hver ting i måneden. «Pleier å bruke» er snittet for de siste månedene. La feltet stå tomt for det du ikke vil ha budsjett for.</p>
    <p id="b-total">I alt: <b>${kr(total)}</b> i måneden</p>
    <ul class="budsjett">${brukes.map(rad).join("")}</ul>
    ${andre.length ? `<details class="b-andre"><summary>Andre kategorier (${andre.length})</summary><ul class="budsjett">${andre.map(rad).join("")}</ul></details>` : ""}
    <div class="knapper"><button type="button" class="knapp primar" data-a="budsjettModus" data-m="">✓ Ferdig</button>
      ${total ? `<button type="button" class="knapp darlig" data-a="tomBudsjett">Fjern budsjettet</button>` : ""}</div>
  </section>`;
}

/* ---------------- Tegning og hendelser ---------------- */

const FANER = { oversikt: visOversikt, inn: visInn, trans: visTrans, budsjett: visBudsjett };

let rendrer = false;
function render() {
  if (rendrer) return;   // et felt som mister fokus midt i en tegning, skal ikke tegne på nytt
  rendrer = true;
  try { tegn(); } finally { rendrer = false; }
}
function tegn() {
  if (!FANER[aktivFane]) aktivFane = "oversikt";
  document.querySelectorAll("#faner button").forEach(b => {
    if (b.dataset.fane === aktivFane) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
  cache.nokkel = "";   // dataene kan være byttet ut fra databasen
  const fokus = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.c : null;
  document.getElementById("app").innerHTML = `<div class="fane fane-${aktivFane}">${FANER[aktivFane]()}</div>`;
  if (fokus === "sok") { const el = document.querySelector("[data-c=sok]"); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
}
function byttFane(f) {
  aktivFane = f;
  try { localStorage.setItem(FANE_NOKKEL, f); } catch (e) {}
  render();
  window.scrollTo(0, 0);
}

document.getElementById("faner").addEventListener("click", e => {
  const b = e.target.closest("button[data-fane]");
  if (b) byttFane(b.dataset.fane);
});

document.getElementById("app").addEventListener("click", e => {
  // Velg flere: trykk på en transaksjon for å velge den (uten å tegne alt på nytt).
  const rad = velger && !e.target.closest("select, button, a") && e.target.closest("[data-velg]");
  if (rad) {
    const id = rad.dataset.velg;
    if (valgte.has(id)) valgte.delete(id); else valgte.add(id);
    rad.classList.toggle("valgt", valgte.has(id));
    const boks = rad.querySelector(".velgboks");
    if (boks) boks.checked = valgte.has(id);
    oppdaterVelgbar();
    return;
  }
  const b = e.target.closest("[data-a]");
  if (!b || b.disabled) return;
  const a = b.dataset.a;
  if (a === "fane") byttFane(b.dataset.fane);
  else if (a === "mnd" && b.dataset.m) { visMnd = b.dataset.m; stederAntall = 10; render(); }
  else if (a === "visKat") { filterKat = b.dataset.kat; byttFane("trans"); }
  else if (a === "lesTekst") {
    const txt = document.getElementById("limtekst").value;
    if (!txt.trim()) return;
    nyttUtkast("Innlimt tekst", LES.tekst(txt, +innMnd.slice(0, 4)));
    render();
  }
  else if (a === "hverForSeg") {
    if (!state.hverForSeg.includes(b.dataset.s)) state.hverForSeg.push(b.dataset.s);
    alleSporsmal = true;
    lagre(); render();
    visToast("Nå spør jeg om hver av dem for seg, også når det kommer nye.");
  }
  else if (a === "samleIgjen") {
    state.hverForSeg = state.hverForSeg.filter(x => x !== b.dataset.s);
    lagre(); render();
  }
  else if (a === "nyKat") katSkjema();
  else if (a === "endreKat") katSkjema(null, b.dataset.k);
  else if (a === "fjernKat") fjernKategori(b.dataset.k);
  else if (a === "visKatIgjen") visKategoriIgjen(b.dataset.k);
  else if (a === "tilKategorier") {
    katKortAapen = true; byttFane("inn");
    setTimeout(() => { const el = document.getElementById("kategorier"); if (el) el.scrollIntoView({ block: "start" }); }, 50);
  }
  else if (a === "velger") { velger = !velger; valgte.clear(); render(); }
  else if (a === "velgAlle") {
    const ider = Array.from(document.querySelectorAll("[data-velg]")).map(el => el.dataset.velg);
    const alle = ider.length && ider.every(id => valgte.has(id));
    ider.forEach(id => alle ? valgte.delete(id) : valgte.add(id));
    render();
  }
  else if (a === "valgteIntern" || a === "valgteUtelat") {
    const kat = a === "valgteIntern" ? "intern" : "utelat";
    let n = 0;
    state.trans.forEach(t => { if (valgte.has(t.id)) { t.kat = kat; t.svart = 1; n++; } });
    valgte.clear(); endringer++; lagre(); render();
    visToast(kat === "intern" ? `${n} transaksjoner er merket som mellom egne kontoer, og telles ikke lenger.` : `${n} transaksjoner er utelatt. De ligger der fortsatt, men telles ikke.`);
  }
  else if (a === "valgteSlett") {
    const n = state.trans.filter(t => valgte.has(t.id)).length;
    if (!n || !confirm(`Slette ${n === 1 ? "denne transaksjonen" : n + " transaksjoner"}? De kommer ikke tilbake om du legger inn den samme filen igjen.`)) return;
    state.trans.forEach(t => { if (valgte.has(t.id) && t.k !== HAND) state.slettet.push(t.id); });
    state.slettet = state.slettet.slice(-5000);
    state.trans = state.trans.filter(t => !valgte.has(t.id));
    valgte.clear(); endringer++; lagre(); render();
    visToast(`${n} transaksjoner er slettet.`);
  }
  else if (a === "utkFortegn") { const u = utkast.find(x => x.id === b.dataset.u), t = u && u.trans[+b.dataset.i]; if (t) { t.b = -t.b; render(); } }
  else if (a === "utkFjern") { const u = utkast.find(x => x.id === b.dataset.u); if (u) { u.trans.splice(+b.dataset.i, 1); render(); } }
  else if (a === "fjernUtkast") { utkast = utkast.filter(u => u.id !== b.dataset.u); render(); }
  else if (a === "tomUtkast") { utkast = []; render(); }
  else if (a === "lagreUtkast") lagreUtkast();
  else if (a === "slettMnd") {
    if (!confirm(`Slette alle transaksjoner fra ${kildeNavn(b.dataset.k)} i ${mndNavn(b.dataset.m)}?`)) return;
    state.trans = state.trans.filter(t => !(mndAv(t.d) === b.dataset.m && t.k === b.dataset.k));
    lagre(); render();
  }
  else if (a === "slettKilde") {
    if (state.trans.some(t => t.k === b.dataset.k)) { visToast("Slett transaksjonene fra denne først."); return; }
    delete state.kilder[b.dataset.k];
    lagre(); render();
  }
  else if (a === "planPst") {
    const { inntekt } = planStandard();
    planSpar = rund100(inntekt * +b.dataset.p / 100);
    render();
  }
  else if (a === "sparRest") { planSpar = planStandard().spar + +b.dataset.n; render(); }
  else if (a === "brukPlan") {
    const { inntekt, spar } = planStandard(), plan = planMedEgne(inntekt, spar);
    state.budsjett = {};
    plan.linjer.forEach(l => { if (l.belop > 0) state.budsjett[l.kat] = l.belop; });
    state.plan = { inntekt, sparing: spar, laget: new Date().toISOString().slice(0, 10) };
    planInntekt = planSpar = null; planEgne = {}; budsjettModus = null;
    lagre(); render(); window.scrollTo(0, 0);
    visToast("Budsjettet er satt opp. Trykk «✏️ Endre beløpene» hvis du vil justere noen av tallene.");
  }
  else if (a === "svar") svar(b.dataset.g, b.dataset.kat);
  else if (a === "alleSp") { alleSporsmal = true; render(); }
  else if (a === "tilInntekt") { e.preventDefault(); const k = document.querySelector("#inntekt .inntekt"); if (k) { if (k.tagName === "DETAILS") k.open = true; k.scrollIntoView({ behavior: "smooth", block: "start" }); const f = k.querySelector("input"); if (f) f.focus({ preventScroll: true }); } }
  else if (a === "fjernInn" || a === "fjernFastUt") {
    const navn = a === "fjernInn" ? "inntekter" : "fasteUt", x = state[navn].find(i => i.id === b.dataset.id);
    if (!x || !confirm(`Fjerne «${x.navn}» fra alle månedene?`)) return;
    state[navn] = state[navn].filter(i => i !== x);
    endringer++; lagre(); render();
  }
  else if (a === "planNullstill") { planEgne = {}; render(); }
  else if (a === "budsjettModus") { budsjettModus = b.dataset.m || null; render(); window.scrollTo(0, 0); }
  else if (a === "flereSteder") { stederAntall += 10; render(); }
  else if (a === "notat") {
    notatApen = notatApen === b.dataset.id ? null : b.dataset.id;
    render();
    const felt = document.querySelector(".tr-notatfelt textarea");
    if (felt) { felt.focus(); felt.setSelectionRange(felt.value.length, felt.value.length); }
  }
  else if (a === "notatLagre" || a === "notatFjern") {
    const t = state.trans.find(x => x.id === b.dataset.id);
    const felt = document.querySelector(".tr-notatfelt textarea");
    if (t) {
      const tekst = a === "notatFjern" ? "" : (felt ? felt.value : t.notat || "").trim().slice(0, 500);
      if (tekst) t.notat = tekst; else delete t.notat;
      lagre();
    }
    notatApen = null; render();
  }
  else if (a === "notatLukk") { notatApen = null; render(); }
  else if (a === "slettTrans") {
    const t = state.trans.find(x => x.id === b.dataset.id && x.k === HAND);
    if (!t || !confirm(`Slette «${t.t}»?`)) return;
    state.trans = state.trans.filter(x => x !== t);
    endringer++; lagre(); render();
  }
  else if (a === "laertOk") laertSvar(b.dataset.g, null);
  else if (a === "tomBudsjett") { if (confirm("Fjerne hele budsjettet?")) { state.budsjett = {}; state.plan = null; budsjettModus = null; lagre(); render(); } }
});

document.getElementById("app").addEventListener("change", e => {
  const el = e.target, c = el.dataset.c;
  // «➕ Ny kategori» i en nedtrekksliste: lag den, og velg den der.
  if (el.tagName === "SELECT" && el.value === NY_KAT) {
    const forrige = Array.from(el.options).find(o => o.defaultSelected);
    el.value = forrige ? forrige.value : "";
    katSkjema(id => {
      if (!el.isConnected) { render(); return; }
      const o = document.createElement("option");
      o.value = id; o.textContent = KAT[id].ikon + " " + KAT[id].navn;
      el.insertBefore(o, el.querySelector(`option[value="${NY_KAT}"]`));
      el.value = id;
      el.dispatchEvent(new Event("change", { bubbles: true }));
    });
    return;
  }
  if (el.classList.contains("filvelger")) { const f = Array.from(el.files); el.value = ""; if (f.length) lesFiler(f); return; }
  if (!c) return;
  const u = utkast.find(x => x.id === el.dataset.u);
  if (c === "innMnd") innMnd = el.value;
  else if (c === "kilde" && u) u.kilde = el.value;
  else if (c === "snu" && u) u.snu = el.checked;
  else if (c === "utkTekst" && u) { const t = u.trans[+el.dataset.i], v = el.value.trim(); if (t && v) t.t = v.slice(0, 140); return; }
  else if (c === "utkBelop" && u) {
    // Ikke tegn på nytt her: da mister feltet man trykket på etterpå, fokus.
    const t = u.trans[+el.dataset.i], v = LES.tall(el.value);
    if (t && !isNaN(v) && v !== 0) { t.b = Math.round((u.snu ? -v : v) * 100) / 100; el.classList.toggle("bra", v > 0); }
    return;
  }
  else if ((c === "kol" || c === "hoderad") && u) {
    u.kolonner = u.kolonner || { hodeRad: 0, dato: -1, tekst: -1, belop: -1, inn: -1, ut: -1, kat: -1 };
    if (c === "kol") u.kolonner[el.dataset.felt] = +el.value;
    else u.kolonner.hodeRad = el.checked ? 0 : -1;
    if (u.kolonner.dato >= 0 && (u.kolonner.belop >= 0 || u.kolonner.inn >= 0 || u.kolonner.ut >= 0)) {
      u.trans = LES.fraTabell(u.rader, u.kolonner, +innMnd.slice(0, 4));
      u.feil = "";
    }
  }
  else if (c === "filterKat") filterKat = el.value;
  else if (c === "alleFraSted") { alleFraSted = el.checked; try { localStorage.setItem("penger_alle_sted", el.checked ? "1" : "0"); } catch (e) {} }
  else if (c === "del") { state.del = el.checked; lagre(); }
  else if (c === "kat") { settKategori(el.dataset.id, el.value); return; }
  else if (c === "notat") {   // lagres med en gang, uten å tegne på nytt (så «Lagre»-knappen fortsatt kan trykkes)
    const t = state.trans.find(x => x.id === el.dataset.id), tekst = el.value.trim().slice(0, 500);
    if (t) { if (tekst) t.notat = tekst; else delete t.notat; lagre(); }
    return;
  }
  else if (c === "svar") { if (el.value) svar(el.dataset.g, el.value); return; }
  else if (c === "laertKat") { if (el.value) laertSvar(el.dataset.g, el.value); return; }
  else if (c === "planInntekt") planInntekt = Math.max(0, Math.round(+el.value || 0));
  else if (c === "planSpar") planSpar = Math.max(0, Math.round(+el.value || 0));
  else if (c === "planBelop") {
    // Eget beløp i forslaget: regn ut summene på nytt uten å tegne alt (så neste felt beholder fokus).
    planEgne[el.dataset.kat] = Math.max(0, Math.round(+el.value || 0));
    el.classList.add("egen");
    const { inntekt, spar } = planStandard(), plan = planMedEgne(inntekt, spar);
    const boks = document.getElementById("plan-sum");
    if (boks) boks.innerHTML = planSumHtml(plan, spar, inntekt > 0 ? Math.round(spar / inntekt * 100) : 0);
    const l = plan.linjer.find(x => x.kat === el.dataset.kat), d = document.querySelector(`.plan-diff[data-kat="${el.dataset.kat}"]`);
    if (l && d) d.innerHTML = planDiff(l);
    return;
  }
  else if (c === "budsjett") {
    const v = Math.max(0, Math.round(+el.value || 0));
    if (v) state.budsjett[el.dataset.kat] = v; else delete state.budsjett[el.dataset.kat];
    lagre();
    // Ikke tegn alt på nytt: neste felt skal beholde fokus.
    const p = document.getElementById("b-total");
    if (p) p.innerHTML = `I alt: <b>${kr(budsjettTotal())}</b> i måneden`;
    return;
  }
  render();
});

document.getElementById("app").addEventListener("input", e => {
  if (e.target.dataset.c === "sok") { sok = e.target.value; render(); }
});

document.getElementById("app").addEventListener("submit", e => {
  e.preventDefault();
  if (e.target.classList.contains("innform")) {
    const f = e.target, navn = f.navn.value.trim().slice(0, 40), belop = Math.round(+f.belop.value || 0);
    if (!navn || belop <= 0) return;
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    if (f.hvor.value === "fast") state.inntekter.push({ id, navn, belop });
    else { state.trans.push({ id: "h" + id, d: f.dataset.m + "-15", t: navn, b: belop, k: HAND, kat: "inntekt", svart: 1 }); state.trans.sort((x, y) => x.d.localeCompare(y.d)); }
    endringer++; lagre(); render();
    visToast(f.hvor.value === "fast" ? `${navn} er lagt til for alle månedene.` : `${navn} er lagt til i ${mndNavn(f.dataset.m).split(" ")[0]}.`);
    return;
  }
  if (e.target.classList.contains("manform")) {
    const f = e.target, el = f.elements, inn = el.type.value === "inn", fast = el.hvor.value === "fast";
    const navn = el.navn.value.trim().slice(0, 40), belop = Math.round((+String(el.belop.value).replace(",", ".") || 0) * 100) / 100;
    const kat = inn ? "inntekt" : el.kat.value;
    if (!navn || !(belop > 0)) { visToast("Skriv hva det er og beløpet."); return; }
    if (!kat) { visToast("Velg en kategori."); el.kat.focus(); return; }
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    if (fast) {
      if (inn) state.inntekter.push({ id, navn, belop: Math.round(belop) }); else state.fasteUt.push({ id, navn, belop: Math.round(belop), kat });
      visToast(`${navn} er lagt til hver måned.`);
    } else {
      const d = /^\d{4}-\d\d-\d\d$/.test(el.dato.value) ? el.dato.value : f.dataset.m + "-15";
      state.trans.push({ id: "h" + id, d, t: navn, b: inn ? belop : -belop, k: HAND, kat, svart: 1 });
      state.trans.sort((x, y) => x.d.localeCompare(y.d));
      visToast(`${navn} er lagt til ${+d.slice(8)}. ${mndNavn(mndAv(d)).split(" ")[0]}.`);
    }
    endringer++; lagre(); render();
    const ny = document.querySelector("#manuell");
    if (ny) ny.open = true;
    return;
  }
  if (e.target.id === "nykilde") {
    const navn = e.target.navn.value.trim().slice(0, 40);
    if (!navn) return;
    state.kilder["k" + Date.now().toString(36)] = { navn, type: e.target.type.value === "kort" ? "kort" : "konto" };
    lagre(); render();
  }
});

document.addEventListener("toggle", e => { if (e.target.id === "kategorier") katKortAapen = e.target.open; }, true);

// Filer kan også slippes på siden.
document.addEventListener("dragover", e => { if (aktivFane === "inn") e.preventDefault(); });
document.addEventListener("drop", e => {
  if (aktivFane !== "inn" || !e.dataTransfer || !e.dataTransfer.files.length) return;
  e.preventDefault();
  lesFiler(Array.from(e.dataTransfer.files));
});

render();
SKY.start();
SKY.klar(() => {
  if (state.trans.length && !state.sammendrag) lagre();
  visMnd = mnderMedData().includes(visMnd) ? visMnd : startMnd();
  render();
});
