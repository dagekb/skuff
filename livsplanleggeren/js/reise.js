/* ============================================================
   Reise

   Reisene finnes av seg selv: sammenhengende dager merket «borte» i
   kalenderen er en reise. Hver reise kan få navn, sted (vær på
   reisemålet fra Open-Meteo), type, og om barnet er med. Ut fra det
   lages en pakkeliste, «Før du går ut døra» og «Når du kommer hjem».

   Første dag er avreisedagen, siste dag er dagen man kommer hjem.
   Netter = dager - 1 (én dag er en dagstur).

   state.reiser      [{ id, fra, til, navn, sted, type, fly, barn, ok, utOk,
                        hjemOk, egne, utgatt }]
   state.reiseInnst  { alltid: [{ id, t, barn }], aldri: [{ k, t }],
                       ut: [{ id, t }], hjem: [{ id, t }] }
                     det som huskes fra reise til reise

   synkReiser() holder listen lik kalenderen. En reise som mister dagene
   sine, får «utgatt» og spares en måned, så navn og avkrysninger kan
   flyttes over hvis reisen bare ble flyttet.
   Værmeldingen for reisemål ligger bare i sessionStorage.
   ============================================================ */

const RE_TYPER = { jobb: { navn: "Jobb", ikon: "💼", reise: "Jobbtur" }, ferie: { navn: "Ferie", ikon: "🏖️", reise: "Ferie" }, hytte: { navn: "Hytte", ikon: "🏔️", reise: "Hyttetur" }, besok: { navn: "Besøk", ikon: "🏡", reise: "Besøk" }, annet: { navn: "Annet", ikon: "🧳", reise: "Reise" } };
const RE_VAER_NOKKEL = "livsplan_vaer_reise";

let reValgt = null;           // id på reisen som vises
let reTab = "";               // pakk | ut | hjem | om (tom = det som passer nå)
let reSkjema = null;          // ny reise som legges inn
let reTreff = null;           // treff fra stedssøket: { liste } eller { feil }
let reEgenAlltid = true;      // «ta med på alle reiser» er krysset av

/* ---------------- Data ---------------- */

const reObj = x => !!x && typeof x === "object" && !Array.isArray(x);
const reIso = s => typeof s === "string" && /^\d{4}-\d\d-\d\d$/.test(s);

function sikreReise(st) {
  if (!reObj(st)) return st;
  const for400 = iso(pluss(iDag(), -400));
  st.reiser = (Array.isArray(st.reiser) ? st.reiser : []).filter(x => reObj(x) && typeof x.id === "string" && reIso(x.fra) && reIso(x.til) && x.til >= x.fra && x.til >= for400).slice(-80);
  st.reiser.forEach(x => {
    x.navn = String(x.navn || "").slice(0, 60);
    if (!RE_TYPER[x.type]) x.type = "";
    x.fly = x.fly === true;
    if (typeof x.barn !== "boolean") x.barn = null;
    if (!reObj(x.sted) || !isFinite(x.sted.lat) || !isFinite(x.sted.lon)) x.sted = null;
    if (!reObj(x.ok)) x.ok = {};
    for (const k of ["utOk", "hjemOk"]) x[k] = (Array.isArray(x[k]) ? x[k] : []).filter(k2 => typeof k2 === "string").slice(0, 80);
    x.egne = reTing(x.egne, 60);
    if (!reIso(x.utgatt)) x.utgatt = "";
  });
  if (!reObj(st.reiseInnst)) st.reiseInnst = {};
  const i = st.reiseInnst;
  i.alltid = reTing(i.alltid, 80); i.ut = reTing(i.ut, 40); i.hjem = reTing(i.hjem, 40);
  i.aldri = (Array.isArray(i.aldri) ? i.aldri : []).filter(a => reObj(a) && typeof a.k === "string").map(a => ({ k: a.k, t: String(a.t || a.k).slice(0, 80) })).slice(-200);
  synkReiser(st);
  return st;
}
function reTing(l, maks) {
  return (Array.isArray(l) ? l : []).filter(x => reObj(x) && typeof x.id === "string" && typeof x.t === "string" && x.t).map(x => Object.assign(x, { t: x.t.slice(0, 80) })).slice(0, maks);
}
function reTom(x) { return !x.navn && !x.sted && !x.type && !x.fly && !Object.keys(x.ok).length && !x.utOk.length && !x.egne.length; }

// Gjør state.reiser lik «borte»-dagene i kalenderen. Lagrer ikke selv: det kan alltid regnes ut på nytt.
function synkReiser(st) {
  if (!Array.isArray(st.reiser)) return;
  const idag = iDag(), dIdag = iso(idag), glemt = iso(pluss(idag, -44));     // eldre dager ryddes bort i migrer()
  const dager = Object.keys(st.dager).filter(k => reIso(k) && st.dager[k] && st.dager[k].borte && k >= glemt).sort();
  const spenn = [];
  dager.forEach(k => {
    const s = spenn[spenn.length - 1];
    if (s && iso(pluss(fraIso(s.til), 1)) === k) s.til = k; else spenn.push({ fra: k, til: k });
  });
  const felles = (a, b) => {
    const f = a.fra > b.fra ? a.fra : b.fra, t = a.til < b.til ? a.til : b.til;
    return f > t ? 0 : LIVSPLAN.dagerMellom(fraIso(f), fraIso(t)) + 1;
  };
  const brukt = new Set();
  // De som overlapper mest, får hverandre først. Reiser som står i kalenderen, går foran dem som er tatt ut.
  const par = [];
  spenn.forEach(s => st.reiser.forEach(x => { const n = felles(s, x); if (n) par.push({ s, x, n: n + (x.utgatt ? 0 : 1000) }); }));
  par.sort((a, b) => b.n - a.n || a.x.fra.localeCompare(b.x.fra)).forEach(({ s, x }) => {
    if (s.x || brukt.has(x)) return;
    s.x = x; brukt.add(x);
    if (!(s.fra > x.fra && x.fra < glemt)) x.fra = s.fra;
    x.til = s.til; x.utgatt = "";
  });
  spenn.forEach(s => {
    if (s.x) return;
    let id = "r" + s.fra, n = 2;
    while (st.reiser.some(x => x.id === id)) id = "r" + s.fra + "-" + n++;
    const x = { id, fra: s.fra, til: s.til, navn: "", sted: null, type: "", fly: false, barn: null, ok: {}, utOk: [], hjemOk: [], egne: [], utgatt: "" };
    st.reiser.push(x); brukt.add(x);
  });
  const for30 = iso(pluss(idag, -30));
  st.reiser = st.reiser.filter(x => {
    if (brukt.has(x) || x.til < glemt) return true;
    if (!x.utgatt) x.utgatt = dIdag;
    return !reTom(x) && x.utgatt >= for30;
  }).sort((a, b) => a.fra.localeCompare(b.fra));
}
const migrerUtenReise = migrer;
migrer = st => sikreReise(migrerUtenReise(st));
sikreReise(state);

function reiserNaa() { synkReiser(state); return state.reiser.filter(x => !x.utgatt); }
function reiseMedId(id) { return state.reiser.find(x => x.id === id && !x.utgatt) || null; }
function reiseNetter(x) { return LIVSPLAN.dagerMellom(fraIso(x.fra), fraIso(x.til)); }
function reiseDager(x) { return Array.from({ length: reiseNetter(x) + 1 }, (_, i) => pluss(fraIso(x.fra), i)); }
function reiseSted(x) { return x.sted ? String(x.sted.navn || "").split(",")[0] : ""; }
function reiseNavn(x) { return x.navn || (x.sted ? "Turen til " + reiseSted(x) : x.type ? RE_TYPER[x.type].reise : reiseNetter(x) ? "Reise" : "Dagstur"); }
function reiseIkon(x) { return x.type ? RE_TYPER[x.type].ikon : x.fly ? "✈️" : "🧳"; }
function reiseBarnMed(x) { return x.barn != null ? x.barn : reiseDager(x).every(d => LIVSPLAN.status(d, state).barn); }
function nettTekst(n) { return n === 0 ? "dagstur" : n === 1 ? "én natt" : n + " netter"; }
function reiseNeste() { const i = iso(iDag()); return reiserNaa().find(x => x.til >= i) || null; }
function reiseTidTekst(x) {
  const i = iDag(), n = LIVSPLAN.dagerMellom(i, fraIso(x.fra)), h = LIVSPLAN.dagerMellom(i, fraIso(x.til));
  if (n > 1) return "om " + n + " dager";
  if (n === 1) return "i morgen";
  if (n === 0) return "i dag";
  if (h > 1) return "hjemme om " + h + " dager";
  if (h === 1) return "hjemme i morgen";
  if (h === 0) return "hjemme i dag";
  return "ferdig";
}
function reiseDatoer(x) {
  const a = fraIso(x.fra), b = fraIso(x.til);
  if (x.fra === x.til) return `${UKEDAG_KORT[a.getDay()]} ${kortDato(a)}`;
  return `${UKEDAG_KORT[a.getDay()]} ${kortDato(a)} – ${UKEDAG_KORT[b.getDay()]} ${kortDato(b)}`;
}

/* ---------------- Været på reisemålet ---------------- */

let reVaer = (() => { try { const v = JSON.parse(sessionStorage.getItem(RE_VAER_NOKKEL)); return reObj(v) ? v : {}; } catch (e) { return {}; } })();
const reHenter = {};
window.addEventListener("lpl-konto", () => { reVaer = {}; try { sessionStorage.removeItem(RE_VAER_NOKKEL); } catch (e) {} });

// Dagene i værmeldingen som gjelder reisen: [{ d, v }]. Tom liste når den ikke finnes (ennå).
function reiseVaer(x) {
  if (!x.sted || LIVSPLAN.dagerMellom(iDag(), fraIso(x.fra)) > 15 || x.til < iso(iDag())) return [];
  const k = stedNokkel(x.sted), c = reVaer[k];
  if (!(c && Date.now() - c.tid < 3 * 3600e3) && !(reHenter[k] && Date.now() - reHenter[k] < 10 * 60e3)) {
    reHenter[k] = Date.now();
    fetch("https://api.open-meteo.com/v1/forecast?latitude=" + x.sted.lat + "&longitude=" + x.sted.lon +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&wind_speed_unit=ms&timezone=auto&forecast_days=16")
      .then(r => r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)))
      .then(d => {
        const dl = d.daily || {}, dager = {};
        (dl.time || []).forEach((t, i) => { dager[t] = { kode: dl.weather_code[i], maks: dl.temperature_2m_max[i], min: dl.temperature_2m_min[i], nedbor: dl.precipitation_sum[i], vind: dl.wind_speed_10m_max[i] }; });
        reVaer[k] = { tid: Date.now(), dager };
        try { sessionStorage.setItem(RE_VAER_NOKKEL, JSON.stringify(reVaer)); } catch (e) {}
        if (!(document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) && !document.querySelector("dialog[open]")) render();
      }).catch(() => {});
  }
  if (!c) return [];
  return reiseDager(x).map(d => ({ d, v: c.dager[iso(d)] })).filter(y => y.v && y.v.maks != null);
}
/* Hva slags klær trengs? Fra værmeldingen når den finnes, ellers etter årstiden i Norge. */
function klaerBehov(vdager, d) {
  if (vdager.length) {
    const maks = Math.max(...vdager.map(x => x.v.maks)), min = Math.min(...vdager.map(x => x.v.min));
    return { kilde: "melding", min, maks, kaldt: Math.min(...vdager.map(x => x.v.maks)) < 8, frost: min < 1, varmt: maks >= 19,
      sno: vdager.some(x => erSno(x.v.kode) && x.v.nedbor >= 0.5), regn: vdager.some(x => !erSno(x.v.kode) && x.v.nedbor >= 1) };
  }
  const m = d.getMonth() + 1;
  return { kilde: "aarstid", kaldt: m >= 10 || m <= 4, frost: m >= 11 || m <= 3, varmt: m >= 6 && m <= 8, sno: m === 12 || m <= 2, regn: true };
}

/* ---------------- Listene ---------------- */

// Pakklista bygges hver gang av netter, type, vær og barnet. Bare avkrysningene lagres.
function pakkGrupper(x) {
  const N = reiseNetter(x), b = klaerBehov(reiseVaer(x), fraIso(x.fra)), barn = reiseBarnMed(x), jobb = x.type === "jobb";
  const utland = x.sted && x.sted.land && x.sted.land !== "NO", vask = 9;    // lengre turer: vask underveis
  const klaer = [], toalett = [], ting = [], papir = [], tur = [], ute = [], hosBarn = [];
  const l = (liste, k, t, n) => liste.push({ k, t, n: n || 1 });
  if (N) {
    l(klaer, "undertoy", "🩲 Undertøy", Math.min(N + 1, vask)); l(klaer, "sokker", "🧦 Sokker", Math.min(N + 1, vask));
    if (jobb) l(klaer, "jobbklaer", "👔 Skjorter eller topper til jobb", Math.min(Math.max(1, reiseDager(x).filter(d => d.getDay() % 6).length), vask));
    l(klaer, "tskjorter", "👕 T-skjorter", jobb ? Math.max(1, Math.ceil(N / 2)) : Math.min(N + 1, vask));
    l(klaer, "bukser", "👖 Bukser", Math.min(4, 1 + Math.floor(N / 3)));
    l(klaer, "genser", "🧶 Varm genser", N >= 5 && b.kaldt ? 2 : 1); l(klaer, "sovetoy", "🌙 Sovetøy");
    if (jobb) l(klaer, "pensko", "👞 Sko til jobb");
    l(toalett, "tannborste", "🪥 Tannbørste og tannkrem"); l(toalett, "deo", "🧴 Deodorant"); l(toalett, "saape", "🧼 Såpe og sjampo");
    l(toalett, "haar", "💈 Hårbørste og barbersaker"); if (N >= 3) l(toalett, "hud", "🫙 Hudpleie");
  }
  l(toalett, "medisin", "💊 Medisiner du bruker"); l(toalett, "plaster", "🩹 Plaster og smertestillende");
  l(ting, "lader", "🔌 Mobillader"); l(ting, "powerbank", "🔋 Powerbank"); l(ting, "hodetelefoner", "🎧 Hodetelefoner");
  if (jobb) { l(ting, "pc", "💻 PC og lader"); l(ting, "notat", "📓 Notatbok og penn"); l(ting, "adgang", "🪪 Adgangskort"); }
  l(papir, "lommebok", "💳 Lommebok og bankkort"); l(papir, "nokler", "🔑 Nøkler hjem");
  if (x.fly) { l(papir, "boarding", "🎫 Boardingkort på mobilen"); l(papir, "legit", utland ? "🛂 Pass" : "🪪 Legitimasjon"); }
  else if (utland) l(papir, "legit", "🛂 Pass");
  if (utland) { l(papir, "helsekort", "🏥 Europeisk helsetrygdkort"); l(ting, "adapter", "🔌 Overgang til stikkontakt, om det trengs"); }
  if (N >= 3 || utland) l(papir, "forsikring", "🛟 Reiseforsikring (kort eller app)");
  if (x.fly) { l(tur, "pose", "🧴 Væsker samlet i en klar pose"); l(tur, "flaske", "🍶 Tom vannflaske"); l(tur, "nakkepute", "😴 Nakkepute"); }
  if (x.type === "ferie") { l(tur, "bok", "📖 Bok eller lydbok"); if (b.varmt) l(tur, "badetoy", "🩱 Badetøy og håndkle"); l(tur, "spill", "🃏 Kortstokk eller spill"); }
  if (x.type === "hytte") {
    l(tur, "hyttenokkel", "🗝️ Nøkkelen til hytta"); l(tur, "sengetoy", "🛏️ Sengetøy og håndkle"); l(tur, "hodelykt", "🔦 Hodelykt"); l(tur, "fyrstikker", "🔥 Fyrstikker og tennvæske eller opptenning");
    l(tur, "tursekk", "🎒 Tursekk og termos"); l(tur, "hyttemat", "🍝 Mat til den første kvelden"); l(tur, "spill", "🃏 Kortstokk eller spill"); l(klaer, "tofler", "🩴 Tøfler eller raggsokker");
  }
  if (x.type === "besok") { l(tur, "gave", "🎁 Noe hyggelig til verten"); if (N) l(tur, "sengetoy", "🛏️ Sengetøy og håndkle, om de ønsker det"); }
  if (b.kaldt) l(ute, "jakke", "🧥 Varm jakke");
  else l(ute, "lettjakke", "🧥 Lett jakke");
  if (b.frost) { l(ute, "ull", "🐑 Ullundertøy"); l(ute, "lue", "🧣 Lue, votter og skjerf"); }
  if (b.sno || b.frost) l(ute, "vintersko", "🥾 Vintersko");
  if (b.regn) { l(ute, "regntoy", "🌧️ Regnjakke"); l(ute, "paraply", "☂️ Paraply"); }
  if (b.varmt) { l(ute, "shorts", "🩳 Shorts", Math.min(4, 1 + Math.floor(N / 3))); l(ute, "solkrem", "🧴 Solkrem og solbriller"); l(ute, "caps", "🧢 Caps eller solhatt"); }
  if (barn) {
    if (N) { l(hosBarn, "b-undertoy", "🩲 Undertøy", Math.min(N + 2, vask)); l(hosBarn, "b-sokker", "🧦 Sokker", Math.min(N + 2, vask)); l(hosBarn, "b-overdel", "👕 Gensere og T-skjorter", Math.min(N + 1, vask)); l(hosBarn, "b-bukser", "👖 Bukser", Math.min(5, 1 + Math.ceil(N / 2)));
      l(hosBarn, "b-sovetoy", "🌙 Sovetøy"); l(hosBarn, "b-tannborste", "🪥 Tannbørste og tannkrem"); l(hosBarn, "b-bok", "📖 Bok til leggetid"); }
    else l(hosBarn, "b-skift", "👕 Et helt skift i en pose");
    l(hosBarn, "b-kosedyr", "🧸 Kosedyret"); l(hosBarn, "b-leker", "🎲 Leker og tegnesaker til turen"); l(hosBarn, "b-snacks", "🍎 Mat, snacks og vannflaske");
    l(hosBarn, "b-skjerm", "🎧 Nettbrett, lader og hodetelefoner"); l(hosBarn, "b-medisin", "🩹 Medisiner og febernedsettende");
    if (b.regn) l(hosBarn, "b-regntoy", "☔ Regntøy og støvler");
    if (b.frost) l(hosBarn, "b-ull", "🐑 Ull, lue og votter"); if (b.varmt) l(hosBarn, "b-sol", "🧢 Solhatt, solkrem og badetøy");
    if (!x.fly) l(hosBarn, "b-bilstol", "🚗 Bilstol");
  }
  const egne = state.reiseInnst.alltid.filter(e => !e.barn || barn).map(e => ({ k: "e-" + e.id, t: e.t, n: 1, egen: true })).concat(x.egne.map(e => ({ k: "e-" + e.id, t: e.t, n: 1, egen: true })));
  const aldri = new Set(state.reiseInnst.aldri.map(a => a.k));
  const rad = r => { const har = +x.ok[r.k] || 0; return Object.assign(r, { ok: har >= r.n, mangler: har && har < r.n ? r.n - har : 0 }); };
  return [["Klær", klaer, "👕"], ["Etter været", ute, b.varmt ? "☀️" : b.frost ? "❄️" : "🌦️"], ["Toalettsaker", toalett, "🧴"], ["Til turen", tur, reiseIkon(x)], [barn ? "Til " + barnNavn() : "", hosBarn, "👧"], ["Elektronikk", ting, "🔌"], ["Papirer og nøkler", papir, "💳"], ["Dine egne ting", egne, "💜"]]
    .map(([navn, rader, ikon]) => ({ navn, ikon, rader: rader.filter(r => !aldri.has(r.k)).map(rad) })).filter(g => g.rader.length);
}
function pakkStatus(x) {
  const r = pakkGrupper(x).flatMap(g => g.rader), ok = r.filter(y => y.ok).length;
  return { ok, av: r.length, andel: r.length ? ok / r.length : 0 };
}

function utListe(x) {
  const N = reiseNetter(x), m = fraIso(x.fra).getMonth() + 1, vinter = m >= 10 || m <= 4, l = [], leggTil = (k, t) => l.push({ k: "u-" + k, t });
  leggTil("komfyr", "🍳 Komfyren er av"); leggTil("kaffe", "☕ Kaffetrakter og vannkoker er trukket ut");
  leggTil("vinduer", "🪟 Vinduene er lukket");
  if (N) { leggTil("soppel", "🗑️ Søpla er tatt ut"); leggTil("oppvask", "🍽️ Oppvaskmaskinen er tømt, eller åpen på gløtt"); }
  if (N >= 2) { leggTil("kjoleskap", "🧊 Kjøleskapet er tømt for det som går ut"); leggTil("klesvask", "🧺 Ingen våte klær i vaskemaskinen"); leggTil("lys", "💡 Lys er slukket"); }
  if (N >= 2 && vinter) leggTil("varme", "🌡️ Varmen er skrudd ned");
  if (N >= 3) { leggTil("vann", "🚰 Hovedkranen er stengt"); leggTil("planter", "🪴 Plantene er vannet"); }
  if (N >= 5) leggTil("post", "📬 Noen tar inn posten");
  if (N >= 4 && (m >= 12 || m <= 3)) leggTil("snomaaking", "❄️ Noen måker om det snør");
  leggTil("mobil", "📱 Mobil, lommebok og nøkler er i lomma"); leggTil("laas", "🔒 Døra er låst");
  return reListe(l, state.reiseInnst.ut, x.utOk, "u-");
}
function hjemListe(x) {
  const N = reiseNetter(x), m = fraIso(x.til).getMonth() + 1, l = [], leggTil = (k, t) => l.push({ k: "h-" + k, t });
  if (N >= 3) leggTil("vann", "🚰 Åpne hovedkranen");
  if (N >= 2 && (m >= 10 || m <= 4)) leggTil("varme", "🌡️ Skru opp varmen");
  if (N >= 2) leggTil("lufte", "🪟 Lufte litt");
  if (N) { leggTil("pakkut", "🧳 Pakke ut kofferten"); leggTil("vask", "🧺 Sette på en klesvask"); }
  if (N >= 2) { leggTil("kjoleskap", "🧊 Se over kjøleskapet"); leggTil("handle", "🥛 Melk, brød og noe til middag"); }
  if (N >= 3) leggTil("planter", "🪴 Vanne plantene");
  if (N >= 2) leggTil("post", "📬 Hente posten");
  leggTil("lade", "🔋 Lade det som er tomt");
  return reListe(l, state.reiseInnst.hjem, x.hjemOk, "h-");
}
function reListe(faste, egne, ok, pre) {
  const aldri = new Set(state.reiseInnst.aldri.map(a => a.k));
  return faste.filter(r => !aldri.has(r.k)).concat(egne.map(e => ({ k: pre + "e-" + e.id, t: e.t }))).map(r => Object.assign(r, { ok: ok.includes(r.k) }));
}

/* ---------------- Kofferten ---------------- */

const KOF_FARGER = ["#f6a6c9", "#8fd3ff", "#ffd28a", "#9be8b4", "#c9b6ff", "#ff9f7a"];
function koffertSvg(andel, liten) {
  const a = Math.max(0, Math.min(1, andel)), lag = [];
  for (let i = 0; i < 6; i++) {
    const y = 116 - i * 11, inn = [0, 5, 2, 7, 3, 9][i];
    lag.push(`<rect x="${36 + inn}" y="${y}" width="${148 - 2 * inn}" height="12" rx="6" fill="${KOF_FARGER[i]}"/><path d="M${60 + inn} ${y + 6}h${i % 2 ? 60 : 84}" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>`);
  }
  return `<svg class="koffert ${a >= 1 ? "lukket" : ""} ${liten ? "liten" : ""}" style="--a:${a.toFixed(3)}" viewBox="0 0 220 192" role="img" aria-label="Kofferten er ${Math.round(a * 100)} % pakket">
    <ellipse class="kof-skygge" cx="110" cy="184" rx="84" ry="6"/>
    <g class="kof-aapent"><path d="M24 104V34a16 16 0 0 1 16-16h140a16 16 0 0 1 16 16v70z" class="kof-for"/><path d="M40 92V48a10 10 0 0 1 10-10h120a10 10 0 0 1 10 10v44" class="kof-som"/><path d="M52 62q58 22 116 0" class="kof-lomme"/></g>
    <svg x="20" y="40" width="180" height="70" viewBox="20 40 180 70"><g class="kof-klaer">${lag.join("")}</g></svg>
    <g class="kof-lokk"><path d="M90 58v-9a9 9 0 0 1 9-9h22a9 9 0 0 1 9 9v9" class="kof-hank"/><path d="M20 108V74a18 18 0 0 1 18-18h144a18 18 0 0 1 18 18v34z" class="kof-skall"/><path d="M58 56v52M162 56v52" class="kof-rem"/></g>
    <path d="M20 102h180v56a18 18 0 0 1-18 18H38a18 18 0 0 1-18-18z" class="kof-skall"/><path d="M58 102v74M162 102v74" class="kof-rem"/><path d="M20 104h180" class="kof-kant"/>
    <rect x="44" y="174" width="18" height="10" rx="4" class="kof-hjul"/><rect x="158" y="174" width="18" height="10" rx="4" class="kof-hjul"/>
    <g class="kof-laas"><circle cx="110" cy="112" r="15"/><path d="M103 112l5 5 9-10"/></g>
  </svg>`;
}

/* ---------------- Fanen Reise ---------------- */

function visReise() {
  const idag = iso(iDag()), alle = reiserNaa(), kommende = alle.filter(x => x.til >= idag), gamle = alle.filter(x => x.til < idag).reverse();
  if (!reiseMedId(reValgt)) reValgt = kommende.length ? kommende[0].id : null;
  const x = reiseMedId(reValgt);
  return `${reSkjema ? reiseSkjemaKort() : ""}
    <div class="re-topp">
      <p class="ingress">Dager du merker som 🧳 borte i kalenderen, blir en reise her. Pakklista lager seg selv.</p>
      ${reSkjema ? "" : `<button type="button" class="knapp ${kommende.length ? "" : "primar"}" data-a="reNy">➕ Ny reise</button>`}
    </div>
    ${kommende.length ? `<div class="re-billetter" role="list">${kommende.map(y => reiseBillett(y, y.id === reValgt)).join("")}</div>` : reSkjema ? "" : reiseTomt()}
    ${x ? reiseDetalj(x) : ""}
    ${gamle.length ? `<details class="kort re-gamle"><summary>Tidligere reiser (${gamle.length})</summary><ul class="enkel">${gamle.slice(0, 30).map(y => `<li>${reiseIkon(y)} <b>${esc(reiseNavn(y))}</b> <span class="svak">${reiseDatoer(y)} · ${nettTekst(reiseNetter(y))}</span></li>`).join("")}</ul></details>` : ""}`;
}
FANER.reise = visReise;
TITLER.reise = "Reise";

function reiseTomt() {
  return `<section class="kort re-tomt">${koffertSvg(0.45)}
    <h2>Ingen reiser foran deg</h2>
    <p class="svak">Legg inn en reise, eller merk dagene som 🧳 borte i kalenderen. Da får du pakkliste etter vær og antall netter, og en huskeliste før du går ut døra.</p>
    <div class="knapper"><button type="button" class="knapp primar" data-a="reNy">➕ Legg inn en reise</button><button type="button" class="knapp" data-a="fane" data-fane="kalender">📅 Åpne kalenderen</button></div></section>`;
}

function reiseBillett(x, valgt) {
  const N = reiseNetter(x), p = pakkStatus(x), a = fraIso(x.fra), b = fraIso(x.til), v = reiseVaer(x)[0];
  return `<div role="listitem"><button type="button" class="billett ${valgt ? "valgt" : ""}" data-a="reVelg" data-id="${esc(x.id)}" aria-pressed="${valgt}">
    <span class="bi-hoved">
      <span class="bi-topp"><i>${reiseIkon(x)}</i><b>${esc(reiseNavn(x))}</b></span>
      <span class="bi-rute"><span><small>Ut</small><b>${a.getDate()}. ${MAANED[a.getMonth()].slice(0, 3)}</b><small>${UKEDAG[a.getDay()]}</small></span>
        <span class="bi-linje" aria-hidden="true"><i>${x.fly ? "✈️" : x.type === "hytte" ? "🚗" : "🧳"}</i></span>
        <span><small>Hjem</small><b>${b.getDate()}. ${MAANED[b.getMonth()].slice(0, 3)}</b><small>${UKEDAG[b.getDay()]}</small></span></span>
      <span class="bi-meta">${nettTekst(N)}${x.sted ? " · 📍 " + esc(reiseSted(x)) : ""}${v ? ` · ${vaerIkon(v.v.kode)} ${grader(v.v.maks)}` : ""}${reiseBarnMed(x) ? " · 👧" : ""}</span>
    </span>
    <span class="bi-stubb"><b>${esc(reiseTidTekst(x).replace("om ", ""))}</b><small>${LIVSPLAN.dagerMellom(iDag(), a) > 1 ? "igjen" : ""}</small><span class="bi-ring" style="--p:${Math.round(p.andel * 100)}"><i>${p.andel >= 1 ? "✓" : "🧳"}</i></span></span>
  </button></div>`;
}

function reiseSkjemaKort() {
  const s = reSkjema;
  return `<section class="kort"><h2>➕ Ny reise</h2>
    <form id="reiseskjema" autocomplete="off">
      <input class="felt" name="navn" maxlength="60" placeholder="Navn, f.eks. «Helgetur»" value="${esc(s.navn)}" aria-label="Navn på reisen">
      <div class="rad felter"><label>Reiser <input class="felt" type="date" name="fra" required value="${esc(s.fra)}"></label><label>Kommer hjem <input class="felt" type="date" name="til" required value="${esc(s.til)}"></label></div>
      <div class="rad re-typer">${Object.entries(RE_TYPER).map(([k, t]) => `<label class="seg"><input type="radio" name="type" value="${k}" ${s.type === k ? "checked" : ""}><span>${t.ikon} ${t.navn}</span></label>`).join("")}</div>
      <label class="avkryss"><input type="checkbox" name="fly" ${s.fly ? "checked" : ""}> ✈️ Jeg skal fly</label>
      <p class="svak liten">Dagene merkes som 🧳 borte i kalenderen, så ingen oppgaver eller middager havner der. Stedet velger du etterpå.</p>
      <div class="knapper"><button type="submit" class="knapp primar">Lag reisen</button><button type="button" class="knapp" data-a="reAvbryt">Avbryt</button></div>
    </form></section>`;
}
HANDLING.reNy = () => { const d = pluss(iDag(), 1); reSkjema = { navn: "", fra: iso(d), til: iso(pluss(d, 2)), type: "", fly: false }; if (aktivFane === "reise") render(); else byttFane("reise"); window.scrollTo(0, 0); };
HANDLING.reAvbryt = () => { reSkjema = null; render(); };
HANDLING.reVelg = b => { reValgt = b.dataset.id; reTab = ""; reTreff = null; render(); };
SKJEMA.reiseskjema = form => {
  const f = new FormData(form), fra = String(f.get("fra") || ""), til = String(f.get("til") || "");
  if (!reIso(fra) || !reIso(til)) { visToast("Velg både avreise og hjemkomst."); return; }
  if (til < fra) { visToast("Hjemkomsten må være etter avreisen."); return; }
  if (LIVSPLAN.dagerMellom(fraIso(fra), fraIso(til)) > 120) { visToast("En reise kan være opptil 120 dager."); return; }
  if (til < iso(iDag())) { visToast("Reisen er alt over. Velg datoer fram i tid."); return; }
  merkBorte(fra, til, true);
  synkReiser(state);
  const x = reiserNaa().find(y => y.fra <= fra && y.til >= til);
  if (x) {
    const slatt = x.fra !== fra || x.til !== til;
    x.navn = String(f.get("navn") || "").trim().slice(0, 60) || x.navn;
    if (RE_TYPER[f.get("type")]) x.type = f.get("type");
    x.fly = !!f.get("fly") || x.fly;
    reValgt = x.id; reTab = "om";
    visToast(slatt ? "Dagene henger sammen med en annen reise, så de er slått sammen." : "Reisen er lagt inn. Velg sted, så blir pakklista riktig for været.");
  }
  reSkjema = null;
  lagre(); render();
};
function merkBorte(fra, til, paa) {
  for (let d = fraIso(fra); iso(d) <= til; d = pluss(d, 1)) {
    const k = iso(d), m = state.dager[k] = state.dager[k] || {};
    if (paa) m.borte = true; else delete m.borte;
    ryddDag(k);
  }
}

/* ---------------- Én reise ---------------- */

function reiseStandardTab(x) {
  const i = iso(iDag());
  return i < x.fra ? "pakk" : i === x.fra && x.til !== i ? "ut" : i === x.til ? "hjem" : "pakk";
}
function reiseDetalj(x) {
  const tab = reTab || reiseStandardTab(x), p = pakkStatus(x), ut = utListe(x), hj = hjemListe(x), n = l => `${l.filter(r => r.ok).length}/${l.length}`;
  const kn = (k, t, m) => `<button type="button" role="tab" data-a="reTab" data-v="${k}" aria-selected="${tab === k}">${t}${m ? ` <small data-teller="${k}">${m}</small>` : ""}</button>`;
  const flyttet = state.reiser.filter(y => y.utgatt && !reTom(y) && Math.abs(LIVSPLAN.dagerMellom(fraIso(y.fra), fraIso(x.fra))) <= 60).sort((a, b) => b.utgatt.localeCompare(a.utgatt))[0];
  return `<section class="kort re-reise">
    <div class="re-hode"><div><h2>${reiseIkon(x)} ${esc(reiseNavn(x))}</h2><p class="svak">${reiseDatoer(x)} · ${nettTekst(reiseNetter(x))}</p></div><p class="re-tid">${esc(stor(reiseTidTekst(x)))}</p></div>
    ${flyttet && reTom(x) ? `<p class="tips">Flyttet du «${esc(reiseNavn(flyttet))}»? <button type="button" class="lenkeknapp" data-a="reOverta" data-id="${esc(x.id)}" data-fra="${esc(flyttet.id)}">Ta med navn, sted og avkrysninger hit</button></p>` : ""}
    ${reiseVaerStripe(x)}
    <div class="segvalg re-faner" role="tablist">${kn("pakk", "🧳 Pakk", `${p.ok}/${p.av}`)}${kn("ut", "🚪 Før du går", n(ut))}${kn("hjem", "🏠 Hjemme", n(hj))}${kn("om", "✏️ Om")}</div>
    ${tab === "pakk" ? rePakk(x, p) : tab === "ut" ? reUt(x, ut) : tab === "hjem" ? reHjem(x, hj) : reOm(x)}
  </section>`;
}
HANDLING.reTab = b => { reTab = b.dataset.v; render(); };
HANDLING.reOverta = b => {
  const til = reiseMedId(b.dataset.id), fra = state.reiser.find(y => y.id === b.dataset.fra);
  if (!til || !fra) return;
  ["navn", "sted", "type", "fly", "barn", "ok", "egne"].forEach(k => { til[k] = fra[k]; });
  state.reiser = state.reiser.filter(y => y !== fra);
  lagre(); render(); visToast("Navn, sted og pakkliste er flyttet hit.");
};

function reiseVaerStripe(x) {
  const v = reiseVaer(x);
  if (v.length) return `<div class="re-vaer" aria-label="Været på reisemålet">${v.slice(0, 10).map(({ d, v }) => `<span title="${vaerOrd(v.kode)}"><small>${UKEDAG_KORT[d.getDay()]}</small><i>${vaerIkon(v.kode)}</i><b>${grader(v.maks)}</b><small>${grader(v.min)}</small></span>`).join("")}</div>`;
  if (!x.sted) return `<p class="tips">Velg sted under <button type="button" class="lenkeknapp" data-a="reTab" data-v="om">✏️ Om</button>, så ser jeg på værmeldingen der. Nå følger pakklista årstiden i Norge.</p>`;
  const n = LIVSPLAN.dagerMellom(iDag(), fraIso(x.fra));
  return n > 15 ? `<p class="svak liten">📍 ${esc(x.sted.navn)}. Værmeldingen kommer når det er to uker igjen. Til da følger pakklista årstiden i Norge.</p>` : `<p class="svak liten">📍 ${esc(x.sted.navn)}. Værmeldingen er ikke hentet ennå.</p>`;
}

function rePakk(x, p) {
  const b = klaerBehov(reiseVaer(x), fraIso(x.fra)), N = reiseNetter(x), g = pakkGrupper(x), aldri = state.reiseInnst.aldri.filter(a => !/^[uh]-/.test(a.k));
  return `<div class="re-koffert" data-reise="${esc(x.id)}">
      ${koffertSvg(p.andel)}
      <div><p class="re-stort"><span data-pst>${Math.round(p.andel * 100)}</span> %</p>
        <p class="svak liten" data-pakket>${rePakketTekst(p)}</p>
        <p class="svak liten">Laget for ${nettTekst(N)}${b.kilde === "melding" ? `, ${grader(b.min)} til ${grader(b.maks)}${b.sno ? " og snø" : b.regn ? " og regn" : ""}` : " og årstiden"}.${N > 8 ? " Klær til ni dager, så vasker du underveis." : ""}</p></div>
    </div>
    <div class="re-grupper">${g.map(y => `<div class="re-gruppe"><h3>${y.ikon} ${esc(y.navn)}</h3><ul class="hl-liste">${y.rader.map(r => hlRad(r, "rePakket", x.id, "reFjern")).join("")}</ul></div>`).join("")}</div>
    <form id="reegen" class="sok-rad re-egen"><input class="felt" name="t" maxlength="80" placeholder="F.eks. «☕ Kaffekopp»" aria-label="Egen ting"><button type="submit" class="knapp">➕ Legg til</button></form>
    <div class="re-egenvalg"><label class="avkryss"><input type="checkbox" data-c="reAlltid" ${reEgenAlltid ? "checked" : ""}> Husk til alle reiser</label>
      ${p.ok ? `<button type="button" class="lenkeknapp" data-a="reNullstill" data-id="${esc(x.id)}">↺ Begynn på nytt</button>` : ""}</div>
    ${aldri.length ? `<details class="re-aldri"><summary>Ting du har fjernet (${aldri.length})</summary><div class="forslag">${aldri.map(a => `<button type="button" data-a="reHent" data-k="${esc(a.k)}">↩ ${esc(a.t)}</button>`).join("")}</div></details>` : ""}`;
}
function rePakketTekst(p) { return p.andel >= 1 ? "Alt er pakket. God tur! 💜" : p.ok ? `${p.ok} av ${p.av} ting er i kofferten.` : `${p.av} ting skal med. Trykk når du legger noe oppi.`; }

function reUt(x, l) {
  const d0 = iso(iDag()), mat = typeof apMatUtloper === "function" ? apMatUtloper(x.til) : null;
  const ut = (mat || []).filter(m => m.dato);
  return `<p class="svak liten">Gå gjennom huset rett før du drar. Lista passer til ${nettTekst(reiseNetter(x))}.</p>
    ${ut.length ? `<div class="re-mat"><h3>🥕 Dette går ut før du er hjemme</h3><ul class="enkel">${ut.slice(0, 12).map(m => `<li><b>${esc(m.navn)}</b> <span class="svak">${m.dato < d0 ? "gikk ut" : "går ut"} ${dagTekst(fraIso(m.dato))}</span></li>`).join("")}</ul>
      <div class="knapper"><button type="button" class="knapp" data-a="reMatOppg" data-id="${esc(x.id)}">➕ Oppgave: bruk opp eller frys</button><a class="knapp" href="/matplan/">🍽️ Matplan</a></div></div>` : ""}
    <ul class="hl-liste re-lang">${l.map(r => hlRad(r, "reUtOk", x.id, "reFjern")).join("")}</ul>
    <p class="sl-bra" ${l.length && l.every(r => r.ok) ? "" : "hidden"}>🚪 Alt er klart. Lukk døra med god samvittighet!</p>
    ${reNyRad("ut", "F.eks. «🐟 Mat til fiskene»")}${reFjernede(/^u-/)}`;
}
function reHjem(x, l) {
  let fryst = null;
  try { fryst = typeof LAGERDATA !== "undefined" && LAGERDATA.frysemiddager ? LAGERDATA.frysemiddager() : null; } catch (e) {}
  fryst = Array.isArray(fryst) ? fryst.filter(m => m && m.navn) : [];
  return `<p class="svak liten">En myk landing: det viktigste først når du er hjemme igjen.</p>
    ${fryst.length ? `<p class="tips">❄️ Middag i fryseren: ${fryst.slice(0, 5).map(m => esc(m.navn)).join(", ")}. Kanskje en av dem den kvelden du kommer hjem?</p>` : ""}
    <ul class="hl-liste re-lang">${l.map(r => hlRad(r, "reHjemOk", x.id, "reFjern")).join("")}</ul>
    <p class="sl-bra" ${l.length && l.every(r => r.ok) ? "" : "hidden"}>🏠 Velkommen hjem. Nå kan du senke skuldrene.</p>
    ${reNyRad("hjem", "F.eks. «🐈 Hente katten»")}${reFjernede(/^h-/)}`;
}
function reNyRad(hvor, eks) { return `<form id="reegen${hvor}" class="sok-rad re-egen"><input class="felt" name="t" maxlength="80" placeholder="${eks}" aria-label="Legg til på lista"><button type="submit" class="knapp">➕ Legg til</button></form><p class="svak liten">Det du legger til, kommer med på alle reiser.</p>`; }
function reFjernede(re) {
  const l = state.reiseInnst.aldri.filter(a => re.test(a.k));
  return l.length ? `<details class="re-aldri"><summary>Ting du har fjernet (${l.length})</summary><div class="forslag">${l.map(a => `<button type="button" data-a="reHent" data-k="${esc(a.k)}">↩ ${esc(a.t)}</button>`).join("")}</div></details>` : "";
}

function reOm(x) {
  const N = reiseNetter(x), kalBarn = reiseDager(x).filter(d => LIVSPLAN.status(d, state).barn).length, med = reiseBarnMed(x);
  return `<label class="blokk">Navn <input class="felt" data-c="reNavn" data-id="${esc(x.id)}" maxlength="60" placeholder="${esc(reiseNavn(x))}" value="${esc(x.navn)}"></label>
    <form id="reisedatoer" data-id="${esc(x.id)}"><div class="rad felter"><label>Reiser <input class="felt" type="date" name="fra" value="${x.fra}"></label><label>Kommer hjem <input class="felt" type="date" name="til" value="${x.til}"></label></div>
      <div class="knapper"><button type="submit" class="knapp">Flytt reisen</button></div></form>
    <h3 class="r-h3">Hva slags tur?</h3>
    <div class="rad re-typer">${Object.entries(RE_TYPER).map(([k, t]) => `<button type="button" class="ap-valg" data-a="reType" data-id="${esc(x.id)}" data-v="${k}" aria-pressed="${x.type === k}">${t.ikon} ${t.navn}</button>`).join("")}</div>
    <div class="rad"><button type="button" class="ap-valg" data-a="reFly" data-id="${esc(x.id)}" aria-pressed="${x.fly}">✈️ Jeg skal fly</button>
      <button type="button" class="ap-valg" data-a="reBarn" data-id="${esc(x.id)}" aria-pressed="${med}">👧 ${esc(stor(barnNavn()))} er med</button></div>
    ${kalBarn && !med ? `<p class="tips">Kalenderen sier at du har ${esc(barnNavn())} ${kalBarn === 1 ? "én av dagene" : `${kalBarn} av dagene`}. Er ${esc(barnNavn())} med på turen, eller må kalenderen rettes?</p>` : ""}
    <h3 class="r-h3">Hvor?</h3>
    ${x.sted ? `<p>📍 <b>${esc(x.sted.navn)}</b> <button type="button" class="lenkeknapp" data-a="reStedBort" data-id="${esc(x.id)}">Fjern</button></p>` : ""}
    <form id="reisestedsok" class="sok-rad" data-id="${esc(x.id)}"><input class="felt" name="q" placeholder="Søk etter sted" maxlength="60" autocomplete="off" aria-label="Søk etter reisemål"><button type="submit" class="knapp">Søk</button></form>
    ${reTreff ? reTreff.feil ? `<p class="svak liten">Fikk ikke søkt akkurat nå. Prøv igjen om litt.</p>` : reTreff.liste.length ? `<div class="treff">${reTreff.liste.map((t, n) => `<button type="button" class="knapp" data-a="reSted" data-id="${esc(x.id)}" data-n="${n}">📍 ${esc(t.navn)}</button>`).join("")}</div>` : `<p class="svak liten">Fant ikke noe sted med det navnet.</p>` : ""}
    <p class="svak liten">Stedet brukes bare til å hente værmeldingen, avrundet til nærmeste kilometer.</p>
    <div class="knapper"><button type="button" class="knapp rod-knapp" data-a="reSlett" data-id="${esc(x.id)}">Avlys reisen</button></div>`;
}

/* ---------------- Handlinger ---------------- */

ENDRING.reNavn = el => { const x = reiseMedId(el.dataset.id); if (x) x.navn = el.value.trim().slice(0, 60); return !x; };
ENDRING.reAlltid = el => { reEgenAlltid = el.checked; return true; };
HANDLING.reType = b => { const x = reiseMedId(b.dataset.id); if (!x) return; x.type = x.type === b.dataset.v ? "" : b.dataset.v; lagre(); render(); };
HANDLING.reFly = b => { const x = reiseMedId(b.dataset.id); if (!x) return; x.fly = !x.fly; lagre(); render(); };
HANDLING.reBarn = b => { const x = reiseMedId(b.dataset.id); if (!x) return; x.barn = !reiseBarnMed(x); lagre(); render(); };
HANDLING.reStedBort = b => { const x = reiseMedId(b.dataset.id); if (!x) return; x.sted = null; lagre(); render(); };
HANDLING.reSted = b => {
  const x = reiseMedId(b.dataset.id), t = reTreff && reTreff.liste && reTreff.liste[+b.dataset.n];
  if (!x || !t) return;
  x.sted = { navn: t.navn.slice(0, 80), lat: t.lat, lon: t.lon, land: t.land };
  reTreff = null;
  lagre(); render(); visToast("Stedet er valgt. Pakklista følger været der.");
};
SKJEMA.reisestedsok = async form => {
  const q = form.q.value.trim();
  if (!q) return;
  try {
    const r = await fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(q) + "&count=6&language=no&format=json"), d = await r.json();
    reTreff = { liste: (d.results || []).map(t => ({
      navn: [t.name, t.admin1 && t.admin1 !== t.name ? t.admin1 : null, t.country_code !== "NO" ? t.country : null].filter(Boolean).join(", "),
      lat: Math.round(t.latitude * 100) / 100, lon: Math.round(t.longitude * 100) / 100, land: String(t.country_code || "").slice(0, 2) })) };
  } catch (e) { reTreff = { feil: true }; }
  render();
};
SKJEMA.reisedatoer = form => {
  const x = reiseMedId(form.dataset.id), fra = form.fra.value, til = form.til.value;
  if (!x || !reIso(fra) || !reIso(til)) return;
  if (til < fra) { visToast("Hjemkomsten må være etter avreisen."); return; }
  if (LIVSPLAN.dagerMellom(fraIso(fra), fraIso(til)) > 120) { visToast("En reise kan være opptil 120 dager."); return; }
  if (fra === x.fra && til === x.til) { visToast("Datoene er de samme som før."); return; }
  merkBorte(x.fra, x.til, false);
  merkBorte(fra, til, true);
  x.fra = fra; x.til = til;            // samme reise på nye dager: avkrysninger og oppgaver følger med
  synkReiser(state);
  lagre(); render(); visToast("Reisen er flyttet. Det autopiloten har laget, følger med.");
};
HANDLING.reSlett = b => {
  const x = reiseMedId(b.dataset.id);
  if (!x || !confirm(`Avlyse «${reiseNavn(x)}»? Dagene merkes som hjemme igjen, og det autopiloten har laget til turen, tas bort.`)) return;
  merkBorte(x.fra, x.til, false);
  state.reiser = state.reiser.filter(y => y !== x);
  reValgt = null;
  lagre(); render(); visToast("Reisen er avlyst.");
};
HANDLING.reNullstill = b => { const x = reiseMedId(b.dataset.id); if (!x || !confirm("Ta alt ut av kofferten og begynne på nytt?")) return; x.ok = {}; lagre(); render(); };
SKJEMA.reegen = form => {
  const t = form.t.value.trim().slice(0, 80), x = reiseMedId(reValgt);
  if (!t || !x) return;
  const alltid = reEgenAlltid;
  (alltid ? state.reiseInnst.alltid : x.egne).push({ id: nyId(), t });
  lagre(); render(); visToast(alltid ? `«${t}» er med på alle reiser fra nå av.` : `«${t}» er lagt til på denne reisen.`);
  const f = document.querySelector("#reegen input"); if (f) f.focus();
};
["ut", "hjem"].forEach(h => { SKJEMA["reegen" + h] = form => {
  const t = form.t.value.trim().slice(0, 80);
  if (!t) return;
  state.reiseInnst[h].push({ id: nyId(), t });
  lagre(); render(); visToast(`«${t}» er med på lista fra nå av.`);
}; });
// ✕: egne ting slettes, faste ting skjules på alle reiser til de hentes tilbake.
HANDLING.reFjern = b => {
  const x = reiseMedId(b.dataset.id), k = b.dataset.k, I = state.reiseInnst, m = /^(?:([uh])-)?e-(.+)$/.exec(k);
  if (!x) return;
  const t = (k.startsWith("u-") ? utListe(x) : k.startsWith("h-") ? hjemListe(x) : pakkGrupper(x).flatMap(g => g.rader)).find(r => r.k === k);
  if (!t) return;
  if (m) {
    const uten = l => l.filter(e => e.id !== m[2]);
    if (m[1] === "u") I.ut = uten(I.ut); else if (m[1] === "h") I.hjem = uten(I.hjem); else { I.alltid = uten(I.alltid); x.egne = uten(x.egne); }
  } else I.aldri.push({ k, t: t.t });
  lagre(); render(); visToast(m ? "Fjernet." : "Fjernet, også til neste gang. Du finner den nederst på lista om du angrer.");
};
HANDLING.reHent = b => { state.reiseInnst.aldri = state.reiseInnst.aldri.filter(a => a.k !== b.dataset.k); lagre(); render(); };

HANDLING.rePakket = b => {
  const x = reiseMedId(b.dataset.id), r = x && pakkGrupper(x).flatMap(g => g.rader).find(y => y.k === b.dataset.k);
  if (!r) return;
  const foer = pakkStatus(x);
  if (r.ok) delete x.ok[r.k]; else x.ok[r.k] = r.n;
  lagre();
  hlSett(b, !r.ok);
  const ant = b.querySelector(".hl-antall"); if (ant) ant.textContent = r.n + " stk.";
  const p = pakkStatus(x);
  document.querySelectorAll(".koffert").forEach(k => { if (!k.closest(".billett")) { k.style.setProperty("--a", p.andel.toFixed(3)); k.classList.toggle("lukket", p.andel >= 1); } });
  const sett = (s, t) => document.querySelectorAll(s).forEach(e => { e.textContent = t; });
  sett(".re-koffert [data-pst]", Math.round(p.andel * 100)); sett(".re-koffert [data-pakket]", rePakketTekst(p)); sett('[data-teller="pakk"]', p.ok + "/" + p.av);
  document.querySelectorAll(".billett.valgt .bi-ring").forEach(e => { e.style.setProperty("--p", Math.round(p.andel * 100)); e.firstElementChild.textContent = p.andel >= 1 ? "✓" : "🧳"; });
  if (!r.ok) reFlyTil(b, document.querySelector(".re-koffert .koffert"));
  if (p.andel >= 1 && foer.andel < 1) setTimeout(() => { apKonfetti(document.querySelector(".re-koffert .koffert")); visToast("🧳 Kofferten er pakket. God tur!"); }, 550);
};
// Tingen hopper opp i kofferten i en bue.
function reFlyTil(fra, til) {
  if (apRolig() || !til || !fra.animate) return;
  const i = fra.querySelector(".hl-ikon") || fra.querySelector(".hl-boks"), a = i.getBoundingClientRect(), b = til.getBoundingClientRect();
  const s = document.createElement("span");
  s.className = "re-fly"; s.setAttribute("aria-hidden", "true"); s.textContent = i.classList.contains("hl-ikon") ? i.textContent : "👜";
  s.style.left = a.left + "px"; s.style.top = a.top + "px";
  document.body.appendChild(s);
  const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height * .45 - a.top;
  const anim = s.animate([{ transform: "translate(0,0) scale(1)", opacity: 1 }, { transform: `translate(${x * .5}px,${Math.min(y, 0) * .6 - 60}px) scale(1.5) rotate(-12deg)`, opacity: 1, offset: .45 }, { transform: `translate(${x}px,${y}px) scale(.5) rotate(20deg)`, opacity: .3 }], { duration: 620, easing: "cubic-bezier(.35,.1,.4,1)" });
  anim.onfinish = () => { s.remove(); til.classList.add("dytt"); setTimeout(() => til.classList.remove("dytt"), 350); };
  anim.oncancel = () => s.remove();
}
function reVippListe(b, felt, bygg, tab, ferdig) {
  const x = reiseMedId(b.dataset.id), k = b.dataset.k;
  if (!x) return;
  const paa = !x[felt].includes(k);
  x[felt] = paa ? x[felt].concat(k) : x[felt].filter(y => y !== k);
  lagre(); hlSett(b, paa);
  const l = bygg(x), alt = l.every(r => r.ok), boks = b.closest(".kort, .db-kort");
  boks.querySelectorAll(`[data-teller="${tab}"]`).forEach(e => { e.textContent = l.filter(r => r.ok).length + "/" + l.length; });
  const bra = boks.querySelector(".sl-bra"); if (bra) bra.hidden = !alt;
  if (alt && paa) { apKonfetti(boks); visToast(ferdig); }
}
HANDLING.reUtOk = b => reVippListe(b, "utOk", utListe, "ut", "🚪 Alt er klart. God tur!");
HANDLING.reHjemOk = b => reVippListe(b, "hjemOk", hjemListe, "hjem", "🏠 Velkommen hjem!");
HANDLING.reMatOppg = b => {
  const x = reiseMedId(b.dataset.id), l = x && (apMatUtloper(x.til) || []).filter(m => m.dato);
  if (!l || !l.length) return;
  const idag = iso(iDag()), dag = iso(pluss(fraIso(x.fra), -1)), d = dag < idag ? idag : dag, tekst = ("Bruke opp eller fryse: " + l.map(m => m.navn).join(", ")).slice(0, 120);
  if (state.oppgaver.some(o => !o.ferdig && o.tekst === tekst)) { visToast("Den oppgaven står alt på lista."); return; }
  state.oppgaver.push({ id: nyId(), tekst, sted: "inne", str: "halv", frist: d, gjenta: 0, viktig: true, laget: Date.now(), neste: d, dag: d, gjort: null, ferdig: false });
  lagre(); render(); visToast("Oppgaven er lagt til " + dagTekst(fraIso(d)) + ".");
};

/* ---------------- Reisen på «I dag» ---------------- */

// Fra tre dager før til man er hjemme. Kortet viser det som trengs akkurat da.
function reiseKort() {
  const idag = iso(iDag()), x = reiserNaa().find(y => y.til >= idag && LIVSPLAN.dagerMellom(iDag(), fraIso(y.fra)) <= 3);
  if (!x) return "";
  const p = pakkStatus(x), v = reiseVaer(x), hjemDag = idag === x.til, reiseDag = idag === x.fra, underveis = idag > x.fra && !hjemDag;
  const mappe = (tab, t) => `<button type="button" class="knapp liten-knapp" data-a="reApne" data-id="${esc(x.id)}" data-v="${tab}">${t}</button>`;
  const topp = `<div class="rk-topp"><div class="rk-kof">${koffertSvg(p.andel, true)}</div><div>
      <p class="rk-tid">${esc(stor(reiseTidTekst(x)))}</p><h2>${reiseIkon(x)} ${esc(reiseNavn(x))}</h2>
      <p class="svak liten">${reiseDatoer(x)} · ${nettTekst(reiseNetter(x))}${v.length ? ` · ${vaerIkon((v.find(y => iso(y.d) >= idag) || v[0]).v.kode)} ${grader((v.find(y => iso(y.d) >= idag) || v[0]).v.maks)}` : ""}</p></div></div>`;
  if (hjemDag && !reiseDag) {
    const l = hjemListe(x), igjen = l.filter(r => !r.ok).length;
    return `<section class="kort rk">${topp}<h3 class="r-h3">🏠 Når du kommer hjem <small class="svak" data-teller="hjem">${l.length - igjen}/${l.length}</small></h3><ul class="hl-liste">${l.map(r => hlRad(r, "reHjemOk", x.id)).join("")}</ul><p class="sl-bra" ${igjen ? "hidden" : ""}>🏠 Velkommen hjem. Nå kan du senke skuldrene.</p></section>`;
  }
  if (reiseDag) {
    const l = utListe(x), igjen = l.filter(r => !r.ok).length;
    return `<section class="kort rk">${topp}${p.andel < 1 ? `<div class="knapper">${mappe("pakk", `🧳 ${p.av - p.ok} ting igjen å pakke`)}</div>` : ""}
      <h3 class="r-h3">🚪 Før du går ut døra <small class="svak" data-teller="ut">${l.length - igjen}/${l.length}</small></h3><ul class="hl-liste">${l.map(r => hlRad(r, "reUtOk", x.id)).join("")}</ul><p class="sl-bra" ${igjen ? "hidden" : ""}>🚪 Alt er klart. Lukk døra med god samvittighet!</p></section>`;
  }
  if (underveis) return `<section class="kort rk">${topp}<p>God tur! ${reiseVaerStripe(x) && v.length ? "Slik blir været:" : ""}</p>${v.length ? reiseVaerStripe(x) : ""}<div class="knapper">${mappe("hjem", "🏠 Når du kommer hjem")}</div></section>`;
  const mat = typeof apMatUtloper === "function" ? (apMatUtloper(x.til) || []).filter(m => m.dato) : [];
  return `<section class="kort rk">${topp}
    <div class="stolpe" aria-hidden="true"><i style="width:${Math.round(p.andel * 100)}%"></i></div>
    <p class="svak liten">${rePakketTekst(p)}${mat.length ? ` ${mat.length === 1 ? "Én matvare går" : mat.length + " matvarer går"} ut før du er hjemme.` : ""}</p>
    <div class="knapper"><button type="button" class="knapp liten-knapp primar" data-a="reApne" data-id="${esc(x.id)}" data-v="pakk">🧳 ${p.andel >= 1 ? "Se pakklista" : p.ok ? "Pakk videre" : "Begynn å pakke"}</button>${mappe("ut", "🚪 Før du går")}</div></section>`;
}
HANDLING.reApne = b => { reValgt = b.dataset.id; reTab = b.dataset.v || ""; byttFane("reise"); };
