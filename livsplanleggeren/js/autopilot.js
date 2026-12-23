/* ============================================================
   Autopilot: motoren

   Regler av typen «Når … så …» som selv lager oppgaver, sjekklister,
   påminnelser og rutiner ut fra kalenderen, været, maten og avtalene.
   Biblioteket ligger i autopilot-bank.js, og skjermen (fanen
   #autopilot) i autopilot-side.js.

   Regel (state.regler):
     { id, mal, navn, ikon, paa, fra, naar: { type, … }, vilkar: { … },
       gjor: [{ id, type: oppgave | liste | husk | rutine, … }] }

   Loggen (state.autoLogg) er det som hindrer dobbelt arbeid. Hver gang
   en regel slår til, får den en fast nøkkel (regel + det den gjelder:
   reisen, perioden, uken eller datoen), og i loggen står hva som ble
   laget:
     nøkkel -> { r: regel, d: dagen, anker: dagen det dreier seg om,
                 grunn, tid, hva: [{ a: handling, t: type, s: status, … }] }
   Finnes nøkkelen, lages det ikke igjen. Derfor kommer en oppgave man
   sletter, aldri tilbake. Endres kalenderen (reisen flyttes eller
   avlyses), følger det som ikke er rørt med, eller tas bort.

   Status på det som er laget:
     aktiv    ligger i oppgavene, sjekklistene eller påminnelsene
     trukket  tatt bort av autopiloten fordi grunnen falt bort
     angret   tatt bort av brukeren
     fantes   sto på lista fra før, så det ble ikke laget en til
     utgatt   dagen gikk, og oppgaven ga ikke mening lenger

   Oppgavene er helt vanlige oppgaver (state.oppgaver) med o.auto =
   nøkkelen. «dag» betyr at oppgaven hører til akkurat den dagen, også
   når man er på reisefot, og lagPlan() legger den der.

   Autopiloten kjører etter at siden er tegnet, men bare når noe den
   bryr seg om er endret (apSignatur), og aldri før dataene er hentet
   fra databasen. Den lagrer bare når den faktisk har gjort noe.
   ============================================================ */

const AP_TALL = ["null", "én", "to", "tre", "fire", "fem", "seks", "sju", "åtte", "ni", "ti", "elleve", "tolv"];
const apTall = n => AP_TALL[n] || String(n);
const apFlertall = (n, en, fler) => n === 1 ? "én " + en : apTall(n) + " " + fler;

/* Utløserne. «frem»: så mange dager før det skjer, legges det inn (så planen rekker å fordele det).
   «flytt»: så langt kan det som utløste regelen flytte seg og fortsatt regnes som det samme. */
const AP_UTLOSERE = {
  reise_ut: { gruppe: "Reise", ikon: "🧳", navn: "Jeg reiser bort", frem: 14, flytt: 10, rel: true, kal: true },
  reise_hjem: { gruppe: "Reise", ikon: "🏠", navn: "Jeg kommer hjem", frem: 14, flytt: 10, rel: true, kal: true },
  barn_kommer: { gruppe: "Barnet", ikon: "👋", navn: "Barnet kommer", frem: 10, flytt: 5, rel: true, kal: true },
  barn_drar: { gruppe: "Barnet", ikon: "🎒", navn: "Barnet drar", frem: 10, flytt: 5, rel: true, kal: true },
  barn_siden: { gruppe: "Barnet", ikon: "👧", navn: "Barnet har vært her en stund", frem: 5, flytt: 5, kal: true },
  barn_borte: { gruppe: "Barnet", ikon: "💛", navn: "Barnet har vært borte en stund", frem: 5, flytt: 5, kal: true },
  ukedag: { gruppe: "Tid", ikon: "📅", navn: "En fast ukedag", frem: 6, kal: true },
  datomnd: { gruppe: "Tid", ikon: "🗓️", navn: "En dato i måneden", frem: 7, kal: true },
  maaned: { gruppe: "Tid", ikon: "🍂", navn: "En måned begynner", frem: 7, kal: true },
  avtale: { gruppe: "Tid", ikon: "📌", navn: "Jeg har en avtale", frem: 10, flytt: 40, rel: true, kal: true },
  oppgsiden: { gruppe: "Tid", ikon: "⏳", navn: "Lenge siden noe ble gjort", frem: 6, kal: true },
  vaer: { gruppe: "Vær og mat", ikon: "🌦️", navn: "Været blir spesielt", frem: 1, flytt: 2, rel: true },
  matut: { gruppe: "Vær og mat", ikon: "🥕", navn: "Matvarer går ut", frem: 0 },
  ingenmatplan: { gruppe: "Vær og mat", ikon: "🍽️", navn: "Matplanen mangler", frem: 0 }
};
const AP_VAER = {
  frost: { navn: "Frost om natten", ikon: "🥶", setning: "det blir frost om natten", grunn: "Det er meldt frost" },
  sno: { navn: "Snø", ikon: "🌨️", setning: "det kommer snø", grunn: "Det er meldt snø" },
  regn: { navn: "Regn", ikon: "🌧️", setning: "det skal regne", grunn: "Det er meldt regn" },
  vind: { navn: "Sterk vind", ikon: "💨", setning: "det blåser kraftig", grunn: "Det er meldt sterk vind" },
  varmt: { navn: "Varmt", ikon: "☀️", setning: "det blir varmere enn", grunn: "Det er meldt varmt vær" },
  kaldt: { navn: "Veldig kaldt", ikon: "🧊", setning: "det blir kaldere enn", grunn: "Det er meldt kaldt vær" },
  fint: { navn: "Fint vær", ikon: "🌤️", setning: "det blir fint utevær", grunn: "Det er meldt fint vær" }
};
const AP_HVILE = { 0: "Hver gang", 3: "Høyst hver tredje dag", 7: "Høyst én gang i uken", 30: "Høyst én gang i måneden", 90: "Høyst hver tredje måned", 200: "Bare én gang per sesong" };
const AP_NAAR_GJORT = { dag: "Akkurat den dagen", innen: "Senest den dagen", uke: "I løpet av en uke", fri: "Når det passer" };
const AP_REISETYPER = { jobb: "jobb", ferie: "ferie", hytte: "hytta", besok: "besøk", fly: "fly" };
const AP_MAKS_REGLER = 120, AP_MAKS_LOGG = 400;

/* ---------------- Data ---------------- */

const apErIso = s => typeof s === "string" && /^\d{4}-\d\d-\d\d$/.test(s);
const apErObj = x => !!x && typeof x === "object" && !Array.isArray(x);

function apVaskRegel(r) {
  if (!apErObj(r) || typeof r.id !== "string" || !apErObj(r.naar) || !AP_UTLOSERE[r.naar.type] || !Array.isArray(r.gjor)) return null;
  r.navn = String(r.navn || "").slice(0, 60);
  r.ikon = String(r.ikon || "").slice(0, 8);
  r.paa = r.paa !== false;
  if (!apErIso(r.fra)) r.fra = iso(iDag());
  if (!apErObj(r.vilkar)) r.vilkar = {};
  const n = r.naar;
  if (AP_UTLOSERE[n.type].rel) n.rel = Math.max(-21, Math.min(14, Math.round(+n.rel || 0)));
  if (n.type === "vaer") { if (!AP_VAER[n.vaer]) n.vaer = "frost"; n.rel = n.rel < 0 ? -1 : 0; n.hvile = Math.max(0, +n.hvile || 0); }
  if (n.type === "maaned") n.mnd = (Array.isArray(n.mnd) ? n.mnd : []).map(Number).filter(m => m >= 1 && m <= 12);
  if (n.type === "ukedag") { n.dag = ((+n.dag || 0) % 7 + 7) % 7; n.hver = [1, 2, 4].includes(+n.hver) ? +n.hver : 1; }
  if (n.type === "ingenmatplan") n.dag = ((+n.dag || 0) % 7 + 7) % 7;
  if (n.type === "datomnd") n.dag = Math.max(1, Math.min(31, +n.dag || 1));
  if (["barn_siden", "barn_borte", "oppgsiden"].includes(n.type)) n.n = Math.max(1, Math.min(730, Math.round(+n.n || 3)));
  if (n.type === "matut") n.n = Math.max(0, Math.min(14, Math.round(+n.n || 0)));
  r.gjor = r.gjor.filter(g => apErObj(g) && ["oppgave", "liste", "husk", "rutine"].includes(g.type)).slice(0, 8);
  r.gjor.forEach((g, i) => {
    if (typeof g.id !== "string") g.id = "a" + i;
    if (g.type === "oppgave") { if (!STORRELSE[g.str]) g.str = "halv"; if (!AP_NAAR_GJORT[g.naar]) g.naar = "dag"; g.sted = g.sted === "ute" ? "ute" : "inne"; g.viktig = !!g.viktig; }
    if (g.type === "liste") { g.punkter = (Array.isArray(g.punkter) ? g.punkter : []).map(p => String(p).slice(0, 80)).filter(Boolean).slice(0, 30); g.navn = String(g.navn || "").slice(0, 60); }
    if (g.type === "liste" || g.type === "husk") g.dager = Math.max(1, Math.min(30, Math.round(+g.dager || 1)));
    if (g.type === "oppgave" || g.type === "husk") g.tekst = String(g.tekst || "").slice(0, 120);
    // Lenker kommer bare fra biblioteket og går bare til sidene våre.
    if (g.lenke && !(apErObj(g.lenke) && /^(#[a-z]+|\/[a-z/?=&#-]*)$/i.test(g.lenke.href || "") && !/^\/\//.test(g.lenke.href))) g.lenke = null;
  });
  return r.gjor.length ? r : null;
}

function sikreAutopilot(st) {
  if (!apErObj(st)) return st;
  st.regler = (Array.isArray(st.regler) ? st.regler : []).map(apVaskRegel).filter(Boolean).slice(0, AP_MAKS_REGLER);
  if (!apErObj(st.autoLogg)) st.autoLogg = {};
  // Loggen: vel tre måneder. Værregler som bare skal slå til én gang per sesong, må huske lenger.
  const g100 = iso(pluss(iDag(), -100)), g210 = iso(pluss(iDag(), -210));
  const lenge = new Set(st.regler.filter(r => r.naar.type === "vaer" && r.naar.hvile > 60).map(r => r.id));
  Object.keys(st.autoLogg).forEach(k => {
    const e = st.autoLogg[k], gammel = e && lenge.has(e.r) ? g210 : g100;
    if (!apErObj(e) || !apErIso(e.d) || !Array.isArray(e.hva) || (e.d < gammel && (e.anker || e.d) < gammel)) delete st.autoLogg[k];
  });
  const igjen = Object.keys(st.autoLogg);
  if (igjen.length > AP_MAKS_LOGG) igjen.sort((a, b) => st.autoLogg[a].d.localeCompare(st.autoLogg[b].d)).slice(0, igjen.length - AP_MAKS_LOGG).forEach(k => delete st.autoLogg[k]);
  const for30 = iso(pluss(iDag(), -30));
  st.sjekklister = (Array.isArray(st.sjekklister) ? st.sjekklister : []).filter(l => apErObj(l) && typeof l.id === "string" && Array.isArray(l.punkter) && apErIso(l.fra) && apErIso(l.til) && l.til >= for30).slice(-60);
  st.sjekklister.forEach(l => { l.navn = String(l.navn || "Sjekkliste").slice(0, 60); l.punkter = l.punkter.filter(p => apErObj(p) && typeof p.t === "string").slice(0, 30); });
  if (!apErObj(st.autoRutiner)) st.autoRutiner = {};
  const for400 = iso(pluss(iDag(), -400));
  for (const d in st.autoRutiner) if (!apErIso(d) || d < for400 || !Array.isArray(st.autoRutiner[d]) || !st.autoRutiner[d].length) delete st.autoRutiner[d];
  // Autopiloten lager mange småoppgaver: de som er gjort, ryddes bort når sesongforslagene ikke trenger dem lenger.
  const for210 = iso(pluss(iDag(), -210));
  st.oppgaver = st.oppgaver.filter(o => !(o && o.auto && o.ferdig && o.gjort && o.gjort < for210));
  st.autoPause = st.autoPause === true;
  return st;
}
const migrerUtenAutopilot = migrer;
migrer = st => sikreAutopilot(migrerUtenAutopilot(st));
sikreAutopilot(state);

/* ---------------- Perioder i kalenderen ---------------- */

// Sammenhengende dager der status er sann (borte eller barn). «aapen» betyr at vi ikke ser når den begynte eller slutter.
function apPerioder(felt, fra, til) {
  const ut = [];
  let p = null;
  for (let d = new Date(fra); d <= til; d = pluss(d, 1)) {
    if (LIVSPLAN.status(d, state)[felt]) {
      if (!p) { p = { fra: iso(d), til: iso(d), aapenStart: +d === +fra }; ut.push(p); }
      p.til = iso(d);
    } else p = null;
  }
  if (p) p.aapenSlutt = true;
  return ut;
}
function apBarnPerioder() { return apPerioder("barn", pluss(iDag(), -44), pluss(iDag(), 75)); }

/* ---------------- Når slår en regel til? ---------------- */

const apErBursdag = a => a.type === "bursdag";
function apAvtaleTreff(a, ord) {
  const o = String(ord || "").trim().toLowerCase();
  if (!o) return true;
  return a.tittel.toLowerCase().includes(o) || (apErBursdag(a) && "bursdag".includes(o));
}
function apVaerTreff(n, v) {
  if (!v || v.maks == null) return false;
  switch (n.vaer) {
    case "frost": return v.min != null && v.min < 0;
    case "sno": return erSno(v.kode) && (v.nedbor || 0) >= 1;
    case "regn": return !erSno(v.kode) && (v.nedbor || 0) >= 3;
    case "vind": return (v.vind || 0) >= 12;
    case "varmt": return v.maks >= (n.grense == null ? 20 : +n.grense);
    case "kaldt": return v.min != null && v.min <= (n.grense == null ? -10 : +n.grense);
    case "fint": return erFint(v) === true;
  }
  return false;
}
// Siste gang en oppgave med denne teksten ble gjort (dato), eller "".
function apSistGjort(tekst) {
  const k = apNorm(tekst);
  let sist = "";
  state.logg.forEach(x => { if (apNorm(x.t) === k && x.d > sist) sist = x.d; });
  state.oppgaver.forEach(o => { if (o.gjort && apNorm(o.tekst) === k && o.gjort > sist) sist = o.gjort; });
  return sist;
}
const apNorm = t => String(t || "").trim().toLowerCase().slice(0, 60);   // loggen lagrer 60 tegn
function apSpre(s) { return spre(s).toString(36); }

/* Alle gangene en regel slår til mellom fra og til (datoer), eller null når det ikke kan avgjøres nå
   (været er ikke hentet, Matplan sin fil mangler). Da skal ingenting tas bort. */
function apHendelser(r, fra, til) {
  const n = r.naar, idag = iDag(), dIdag = iso(idag), ut = [], fIso = iso(fra), tIso = iso(til);
  const rel = AP_UTLOSERE[n.type].rel ? n.rel || 0 : 0;
  // «etterslep»: var det meningen å gjøre noe før reisen, men reisen ble lagt inn sent, gjøres det i dag.
  const legg = (noekkel, anker, grunn, ctx, etterslep) => {
    let d = iso(pluss(fraIso(anker), rel));
    if (etterslep !== false && rel < 0 && d < dIdag && anker >= dIdag) d = dIdag;
    if (d < fIso || d > tIso) return;
    if (d < dIdag && d < r.fra) return;             // før regelen ble slått på
    ut.push({ noekkel: r.id + "|" + noekkel, d, anker, grunn, ctx: ctx || {} });
  };
  switch (n.type) {
    case "reise_ut": case "reise_hjem": {
      reiserNaa().forEach(x => {
        const hvor = reiseNavn(x), ut_ = n.type === "reise_ut", anker = ut_ ? x.fra : x.til;
        legg("reise-" + x.id, anker, ut_ ? `${hvor}: du reiser ${apDato(fraIso(anker))}` : `${hvor}: du kommer hjem ${apDato(fraIso(anker))}`, { reise: x });
      });
      break;
    }
    case "barn_kommer": case "barn_drar": {
      apBarnPerioder().forEach(p => {
        if (n.type === "barn_kommer") { if (!p.aapenStart) legg("kom-" + p.fra, p.fra, `${stor(barnNavn())} kommer ${apDato(fraIso(p.fra))}`); }
        else if (!p.aapenSlutt) legg("drar-" + p.til, p.til, `${stor(barnNavn())} drar ${apDato(fraIso(p.til))}`);
      });
      break;
    }
    case "barn_siden": {
      apBarnPerioder().forEach(p => {
        const d = pluss(fraIso(p.fra), n.n - 1);
        if (!p.aapenStart && iso(d) <= p.til) legg("her-" + p.fra, iso(d), `${stor(barnNavn())} har vært her i ${apFlertall(n.n, "dag", "dager")}`);
      });
      break;
    }
    case "barn_borte": {
      const per = apBarnPerioder();
      per.forEach((p, i) => {
        if (p.aapenSlutt) return;
        const d = iso(pluss(fraIso(p.til), n.n));
        if (per[i + 1] && per[i + 1].fra <= d) return;   // barnet er tilbake før det
        legg("borte-" + p.til, d, `${stor(barnNavn())} har vært borte i ${apFlertall(n.n, "dag", "dager")}`);
      });
      break;
    }
    case "ukedag": {
      const start = apErIso(n.start) ? fraIso(n.start) : fraIso(r.fra);
      const mStart = mandagFor(start);
      for (let d = new Date(fra); d <= til; d = pluss(d, 1)) {
        if (d.getDay() !== n.dag) continue;
        const uker = Math.round(LIVSPLAN.dagerMellom(mStart, mandagFor(d)) / 7);
        if (((uker % n.hver) + n.hver) % n.hver !== 0) continue;
        if (n.hver > 1 && iso(d) < iso(start)) continue;
        legg("d-" + iso(d), iso(d), `Det er ${UKEDAG[n.dag]}`);
      }
      break;
    }
    case "datomnd": {
      for (let d = new Date(fra); d <= til; d = pluss(d, 1)) {
        const siste = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
        if (d.getDate() === Math.min(n.dag, siste)) legg("d-" + iso(d), iso(d), n.dag >= 31 ? "Det er siste dag i måneden" : `Det er den ${d.getDate()}. i måneden`);
      }
      break;
    }
    case "maaned": {
      for (let i = -1; i <= 13; i++) {
        const forste = new Date(idag.getFullYear(), idag.getMonth() + i, 1);
        if (!n.mnd.includes(forste.getMonth() + 1)) continue;
        // Slås regelen på midt i måneden, gjelder den måneden vi er i.
        const fr = fraIso(r.fra), d = fr > forste && fr.getMonth() === forste.getMonth() && fr.getFullYear() === forste.getFullYear() ? r.fra : iso(forste);
        legg("m-" + mndKey(forste), d, `Det er ${MAANED[forste.getMonth()]}`);
      }
      break;
    }
    case "avtale": {
      if (typeof avtalerFor !== "function") return null;
      for (let d = new Date(fra); d <= pluss(til, 21); d = pluss(d, 1)) avtalerFor(d).forEach(a => {
        if (!apAvtaleTreff(a, n.ord)) return;
        const hva = apErBursdag(a) ? a.tittel + " har bursdag" : a.tittel;
        legg("avt-" + a.id + (a.gjenta || apErBursdag(a) ? "-" + iso(d) : ""), iso(d), `${hva} ${apDato(d)}${a.tid ? " kl. " + a.tid : ""}`, { avtale: a.tittel });
      });
      break;
    }
    case "oppgsiden": {
      const sist = apSistGjort(n.tekst), grunnlag = sist || r.fra;
      const d = pluss(fraIso(grunnlag), sist ? n.n : 0);
      // Aldri gjort: foreslås når regelen slås på. Ellers når det er gått lenge nok.
      // Har den alt slått til, står datoen fast, ellers ville fristen flyttet seg hver dag.
      const gml = state.autoLogg[r.id + "|o-" + grunnlag], nar = gml ? fraIso(gml.anker) : d < idag ? idag : d;
      legg("o-" + grunnlag, iso(nar), sist ? `Det er ${apFlertall(LIVSPLAN.dagerMellom(fraIso(sist), nar), "dag", "dager")} siden sist` : "Den er ikke gjort siden regelen ble slått på");
      break;
    }
    case "vaer": {
      if (vaer.status !== "ok") return null;
      let sist = apSisteFor(r, dIdag);
      for (let d = new Date(idag); d <= pluss(til, 1); d = pluss(d, 1)) {
        const x = iso(d), v = vaer.dager[x];
        if (!apVaerTreff(n, v)) continue;
        const nar = iso(pluss(d, rel));
        if (nar < dIdag) continue;
        if (sist && LIVSPLAN.dagerMellom(fraIso(sist), fraIso(nar)) < Math.max(1, n.hvile)) continue;
        sist = nar;
        legg("v-" + x, x, `${AP_VAER[n.vaer].grunn} ${apDato(d)}${n.vaer === "varmt" ? ` (${grader(v.maks)})` : n.vaer === "frost" || n.vaer === "kaldt" ? ` (${grader(v.min)})` : n.vaer === "vind" ? ` (${Math.round(v.vind)} m/s)` : ""}`, {}, false);
      }
      break;
    }
    case "matut": {
      const varer = apMatUtloper(iso(pluss(idag, n.n)));
      if (!varer) return null;
      const kjent = new Set();
      apLoggFor(r).forEach(([, e]) => (e.varer || []).forEach(v => kjent.add(v)));
      // Det som alt er nevnt i dag, står på sin nøkkel, så det ikke ser ut som om grunnen falt bort.
      apLoggFor(r).filter(([, e]) => e.d === dIdag).forEach(([k, e]) => ut.push({ noekkel: k, d: e.d, anker: e.anker, grunn: e.grunn, ctx: { varer: e.navn || [] } }));
      const nye = varer.filter(v => v.dato >= dIdag && !kjent.has(v.noekkel));      // det som alt er gått ut, er for sent å bruke opp
      if (nye.length) ut.push({ noekkel: r.id + "|mat-" + apSpre(nye.map(v => v.noekkel).join()), d: dIdag, anker: dIdag, grunn: nye.length === 1 ? "En matvare går snart ut" : `${nye.length} matvarer går snart ut`, ctx: { varer: nye.map(v => v.navn), varenokler: nye.map(v => v.noekkel) } });
      break;
    }
    case "ingenmatplan": {
      const mp = matplan();
      for (let d = new Date(idag); d <= til; d = pluss(d, 1)) {
        if (d.getDay() !== n.dag) continue;
        const uke = pluss(mandagFor(d), 7);
        if (mp && mp.weeks && mp.weeks[ukeNokkel(uke)]) continue;
        legg("mp-" + ukeNokkel(uke), iso(d), `Uke ${ukeNr(uke)} har ingen matplan ennå`);
      }
      break;
    }
  }
  return ut;
}
// Siste dag regelen slo til før en dato (for «høyst én gang i uken»).
function apSisteFor(r, dIso) {
  let sist = "";
  apLoggFor(r).forEach(([, e]) => { if (e.d < dIso && e.d > sist && e.hva.some(p => p.s !== "trukket")) sist = e.d; });
  return sist;
}
const apAvtaleId = k => k.split("|")[1].replace(/-\d{4}-\d\d-\d\d$/, "");       // «avt-<id>», uten datoen
const apDato = d => `${UKEDAG[d.getDay()]} ${d.getDate()}. ${MAANED[d.getMonth()]}`;   // i loggen: «i morgen» blir feil i morgen
function apMatUtloper(tilIso) {
  if (typeof LAGERDATA === "undefined" || typeof LAGERDATA.utloper !== "function") return null;
  try {
    const l = LAGERDATA.utloper(tilIso);
    return Array.isArray(l) ? l.filter(v => v && v.navn).map(v => ({ navn: String(v.navn).slice(0, 40), sted: String(v.sted || ""), dato: apErIso(v.dato) ? v.dato : "", noekkel: apSpre(v.navn + "|" + v.dato) })) : null;
  } catch (e) { return null; }
}

function apVilkarOk(r, h) {
  const v = r.vilkar || {}, d = fraIso(h.d), st = LIVSPLAN.status(d, state), helg = d.getDay() === 0 || d.getDay() === 6;
  if (v.barn === "her" && !st.barn) return false;
  if (v.barn === "ikke" && st.barn) return false;
  if (v.dager === "hverdag" && helg) return false;
  if (v.dager === "helg" && !helg) return false;
  if (v.hjemme && st.borte) return false;
  const x = h.ctx.reise;
  if (x) {
    if (v.minNetter > 0 && reiseNetter(x) < v.minNetter) return false;
    if (v.reisetype && !(v.reisetype === "fly" ? x.fly : x.type === v.reisetype)) return false;
  }
  return true;
}
// Bare hvis ikke gjort de siste N dagene. Sjekkes når noe skal lages, ikke etterpå (da er den jo gjort).
function apNyligGjort(r, h) {
  const n = +((r.vilkar || {}).ikkeSiste) || 0;
  if (!n) return false;
  const grense = iso(pluss(fraIso(h.d), -n));
  return r.gjor.some(g => g.type === "oppgave" && apSistGjort(apFyll(g.tekst, h.ctx)) > grense);
}
function apFyll(t, ctx) {
  ctx = ctx || {};
  const varer = ctx.varer && ctx.varer.length ? ctx.varer.slice(0, 5).join(", ") + (ctx.varer.length > 5 ? ` og ${ctx.varer.length - 5} til` : "") : "matvarer";
  return String(t).replace(/\{barnet\}/gi, barnNavn()).replace(/\{varer\}/gi, varer)
    .replace(/\{reise\}/gi, ctx.reise ? reiseNavn(ctx.reise) : "reisen").replace(/\{avtale\}/gi, ctx.avtale || "avtalen");
}

/* ---------------- Å gjøre noe ---------------- */

const apLoggFor = r => Object.entries(state.autoLogg).filter(([, e]) => e.r === r.id);
function apDatoer(g, d) {
  if (g.naar === "innen") return { neste: null, frist: d, dag: null };
  if (g.naar === "uke") return { neste: d, frist: iso(pluss(fraIso(d), 7)), dag: null };
  if (g.naar === "fri") return { neste: d, frist: null, dag: null };
  return { neste: d, frist: d, dag: d };
}
// Har brukeren endret oppgaven, er den «rørt», og autopiloten lar den være.
const apSpor = o => [o.tekst, o.sted, o.str, o.frist || "", o.gjenta || 0, o.viktig ? 1 : 0].join("|");
function apUroert(p) {
  const o = finnOppgave(p.id);
  return !!o && !o.ferdig && !o.gjort && apSpor(o) === p.sp;
}
// Står det samme på lista, eller ble det nettopp gjort? Da lages det ikke en til.
function apFinnesFraFor(tekst, r, d) {
  const k = apNorm(tekst), nylig = iso(pluss(fraIso(d), -4));
  return state.oppgaver.some(o => {
    if (apNorm(o.tekst) !== k) return false;
    const samme = o.auto && o.auto.split("|")[0] === r.id;
    if (!o.ferdig && !(o.gjenta > 0 && o.neste && o.neste > d)) return samme || !o.frist || o.gjenta > 0 || Math.abs(LIVSPLAN.dagerMellom(fraIso(o.frist), fraIso(d))) <= 7;
    return !samme && !!o.gjort && o.gjort >= nylig;
  });
}

// Lager det handlingen g sier, for hendelsen h. Gir punktet til loggen, eller null når det ikke er aktuelt (nå).
function apLag(r, g, h) {
  const idag = iso(iDag()), D = h.d;
  if (g.type === "oppgave") {
    const dt = apDatoer(g, D), tekst = apFyll(g.tekst, h.ctx).trim().slice(0, 120);
    const slutt = g.naar === "uke" ? dt.frist : g.naar === "fri" ? iso(pluss(fraIso(D), 7)) : D;
    if (!tekst || slutt < idag) return null;
    if (apFinnesFraFor(tekst, r, D)) return D <= idag ? { a: g.id, t: "oppgave", s: "fantes", tekst } : null;
    const o = { id: nyId(), tekst, sted: g.sted, str: g.str, frist: dt.frist, gjenta: 0, viktig: !!g.viktig, laget: Date.now(), neste: dt.neste, gjort: null, ferdig: false, auto: h.noekkel };
    if (dt.dag) o.dag = dt.dag;
    state.oppgaver.push(o);
    return { a: g.id, t: "oppgave", s: "aktiv", id: o.id, tekst, sp: apSpor(o) };
  }
  if (g.type === "liste") {
    const til = iso(pluss(fraIso(D), g.dager - 1));
    if (til < idag || !g.punkter.length) return null;
    const navn = apFyll(g.navn || "Sjekkliste", h.ctx).slice(0, 60);
    const l = { id: nyId(), navn, punkter: g.punkter.map(p => ({ t: apFyll(p, h.ctx).slice(0, 80), ok: false })), fra: D, til, barn: !!g.barn, auto: h.noekkel, ferdig: "" };
    state.sjekklister.push(l);
    return { a: g.id, t: "liste", s: "aktiv", id: l.id, tekst: navn };
  }
  if (g.type === "husk") {
    const til = iso(pluss(fraIso(D), g.dager - 1)), tekst = apFyll(g.tekst, h.ctx).trim().slice(0, 160);
    if (til < idag || !tekst) return null;
    return { a: g.id, t: "husk", s: "aktiv", tekst, ikon: g.ikon || r.ikon || "🔔", fra: D, til, lenke: g.lenke || undefined };
  }
  if (g.type === "rutine") {
    const x = state.rutiner.find(y => y.id === g.rutine);
    if (!x || D < idag) return null;
    const l = state.autoRutiner[D] = state.autoRutiner[D] || [];
    if (!l.includes(x.id)) l.push(x.id);
    return { a: g.id, t: "rutine", s: "aktiv", id: x.id, tekst: x.navn, d: D };
  }
  return null;
}
// Tar bort det ett punkt i loggen laget, om det ikke er rørt. Gir true hvis noe ble endret.
function apTaBort(p, status, ogsaaRoert) {
  if (p.s !== "aktiv") return false;
  if (p.t === "oppgave") {
    const o = finnOppgave(p.id);
    if (!o || o.ferdig || o.gjort || !(ogsaaRoert || apUroert(p))) return false;
    state.oppgaver = state.oppgaver.filter(x => x !== o);
  } else if (p.t === "liste") {
    const l = state.sjekklister.find(x => x.id === p.id);
    if (!l || l.ferdig || (!ogsaaRoert && l.punkter.some(x => x.ok))) return false;
    state.sjekklister = state.sjekklister.filter(x => x !== l);
  } else if (p.t === "rutine") {
    const l = state.autoRutiner[p.d];
    if (l) { state.autoRutiner[p.d] = l.filter(x => x !== p.id); if (!state.autoRutiner[p.d].length) delete state.autoRutiner[p.d]; }
  }
  p.s = status;
  return true;
}
// Grunnen har fått en ny dato: det som ikke er rørt, følger med.
function apFlyttEntry(r, e, h) {
  e.hva.forEach(p => {
    const g = r.gjor.find(x => x.id === p.a);
    if (!g || p.s !== "aktiv") return;
    if (p.t === "oppgave" && apUroert(p)) {
      const o = finnOppgave(p.id), dt = apDatoer(g, h.d);
      o.frist = dt.frist; o.neste = dt.neste;
      if (dt.dag) o.dag = dt.dag; else delete o.dag;
      p.sp = apSpor(o);
    } else if (p.t === "liste") {
      const l = state.sjekklister.find(x => x.id === p.id);
      if (l && !l.ferdig) { l.fra = h.d; l.til = iso(pluss(fraIso(h.d), g.dager - 1)); }
    } else if (p.t === "husk") { p.fra = h.d; p.til = iso(pluss(fraIso(h.d), g.dager - 1)); }
    else if (p.t === "rutine") { apTaBort(p, "trukket"); }
  });
  e.d = h.d; e.anker = h.anker; e.grunn = h.grunn;
  // Oppgavene må peke på nøkkelen de hører til nå.
  e.hva.forEach(p => { const o = p.t === "oppgave" && finnOppgave(p.id); if (o && o.auto) o.auto = h.noekkel; const l = p.t === "liste" && state.sjekklister.find(x => x.id === p.id); if (l) l.auto = h.noekkel; });
}

/* Hele runden. «til»: legg inn alt fram til denne datoen (Søndagsknappen tar med hele neste uke).
   Gir { endret, laget: [punkt], tattBort: n }. */
function apKjor(til) {
  const idag = iDag(), dIdag = iso(idag), res = { endret: false, laget: [], tattBort: 0, flyttet: 0 };
  if (typeof synkReiser === "function") synkReiser(state);
  if (state.autoPause) return res;
  const fra = pluss(idag, -7), langt = pluss(idag, 45);

  // Oppgaver for en bestemt dag gir ikke mening lenge etterpå. Én dag på overtid får de.
  const iGaar = iso(pluss(idag, -1));
  Object.values(state.autoLogg).forEach(e => {
    if (e.d >= iGaar || e.d < iso(pluss(idag, -60))) return;
    e.hva.forEach(p => { const o = p.t === "oppgave" && p.s === "aktiv" && finnOppgave(p.id); if (o && o.dag && o.dag < iGaar && apTaBort(p, "utgatt")) res.endret = true; });
  });

  state.regler.forEach(r => {
    if (!r.paa) return;
    const U = AP_UTLOSERE[r.naar.type], alle = apHendelser(r, fra, langt);
    if (!alle) return;                                      // vet ikke nå: la alt stå
    const gyldige = alle.filter(h => apVilkarOk(r, h));
    const paaNokkel = new Map(gyldige.map(h => [h.noekkel, h]));
    const grense = iso(pluss(idag, U.frem)), sisteDag = U.kal && til && til > grense ? til : grense;

    // Det som er laget for noe som ikke lenger stemmer. Det som ligger bak oss, er ferdig snakket om.
    // (Været som var meldt i går, er ikke lenger i værmeldingen, så der gjelder bare dagen selv.)
    const lose = apLoggFor(r).filter(([k, e]) => !paaNokkel.has(k) && (e.d >= dIdag || (r.naar.type !== "vaer" && (e.anker || "") >= dIdag)));
    if (U.flytt) gyldige.filter(h => !state.autoLogg[h.noekkel]).forEach(h => {
      const kand = lose.filter(([k]) => state.autoLogg[k]).map(x => ({ x, n: Math.abs(LIVSPLAN.dagerMellom(fraIso(x[1].anker || x[1].d), fraIso(h.anker))) }))
        .filter(c => c.n <= U.flytt && (r.naar.type !== "avtale" || apAvtaleId(c.x[0]) === apAvtaleId(h.noekkel))).sort((a, b) => a.n - b.n)[0];
      if (!kand) return;
      const [gmlNokkel, e] = kand.x;
      delete state.autoLogg[gmlNokkel];
      state.autoLogg[h.noekkel] = e;
      apFlyttEntry(r, e, h);
      // Det som ble gjort lenge før den nye datoen, må gjøres på nytt.
      const nylig = iso(pluss(fraIso(h.d), -4));
      e.hva = e.hva.filter(p => { const o = p.t === "oppgave" && p.s === "aktiv" && finnOppgave(p.id); return !(o && o.gjort && o.gjort < nylig); });
      res.endret = true; res.flyttet++;
    });
    lose.forEach(([k]) => {
      const e = state.autoLogg[k];
      if (!e) return;
      e.hva.forEach(p => { if (apTaBort(p, "trukket")) { res.endret = true; res.tattBort++; } });
    });

    gyldige.forEach(h => {
      let e = state.autoLogg[h.noekkel];
      if (e && e.anker !== h.anker) { apFlyttEntry(r, e, h); res.endret = true; res.flyttet++; }
      if (!e && (h.d > sisteDag || apNyligGjort(r, h))) return;
      if (e && h.d < dIdag) return;                         // ikke lag nye ting for noe som er over
      if (e) h = Object.assign({}, h, { d: e.d });          // dagen den fikk først, gjelder
      r.gjor.forEach(g => {
        const finnes = e && e.hva.find(p => p.a === g.id);
        if (finnes && finnes.s !== "trukket") return;       // gjort, slettet eller angret: aldri igjen
        const p = apLag(r, g, h);
        if (!p) return;
        if (!e) {
          e = state.autoLogg[h.noekkel] = { r: r.id, n: r.navn || "", i: r.ikon || AP_UTLOSERE[r.naar.type].ikon, d: h.d, anker: h.anker, grunn: h.grunn, tid: Date.now(), hva: [] };
          if (h.ctx.varenokler) { e.varer = h.ctx.varenokler; e.navn = h.ctx.varer; }
        }
        if (finnes) e.hva.splice(e.hva.indexOf(finnes), 1);
        e.hva.push(p);
        res.endret = true;
        if (p.s === "aktiv") res.laget.push(Object.assign({ d: h.d, ikon: e.i }, p));
      });
    });
  });
  return res;
}

/* ---------------- Når kjøres den? ---------------- */

// Alt autopiloten bryr seg om. Er dette likt som sist, er det ingenting å gjøre.
function apSignatur() {
  const mp = matplan(), i = iDag();
  const v = vaer.status === "ok" ? [0, 1, 2, 3].map(n => { const x = vaer.dager[iso(pluss(i, n))]; return x ? [Math.floor(x.min), Math.round(x.maks), x.kode, Math.round(x.nedbor || 0), Math.round(x.vind || 0)].join("/") : ""; }) : [];
  const mat = apMatUtloper(iso(pluss(i, 14)));
  return JSON.stringify([iso(i), state.autoPause, state.regler, Object.keys(state.dager).sort().map(k => [k, state.dager[k].barn, state.dager[k].borte]).filter(x => x[1] !== undefined || x[2]),
    state.innst.barnRegel, state.innst.barn, state.avtaler, reiserNaa().map(r => [r.id, r.fra, r.til, r.type, r.fly]), state.logg.length, state.logg.slice(-1), Object.keys(state.autoLogg).length, v,
    mp && mp.weeks ? Object.keys(mp.weeks).slice(-6) : [], mat && mat.map(x => x.noekkel)]);
}
let apSist = "", apTimer = null, apKlar = false, apKjoringer = [];
function apTryggNaa() {
  if (!apKlar || typeof SKY === "undefined") return false;
  const s = SKY.info().status;
  return s === "ok" || s === "lagrer";     // aldri før dataene er hentet fra databasen
}
// Kalles etter hver tegning (render i app.js). Venter litt, så ti trykk i kalenderen gir én runde.
function apPlanlegg(ms) {
  if (!apKlar) return;
  clearTimeout(apTimer);
  apTimer = setTimeout(apSjekk, ms || 500);
}
function apSkriver() {
  const a = document.activeElement;
  return !!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.closest("#app")) || !!document.querySelector("dialog[open]");
}
function apSjekk() {
  if (!apTryggNaa()) return;
  const sig = apSignatur();
  if (sig === apSist) return;
  if (apSkriver()) { apPlanlegg(4000); return; }          // ikke riv bort skjemaet noen skriver i
  // Sikring: skulle to ting dytte på hverandre, stopper det her og ikke i databasen.
  const naa = Date.now();
  apKjoringer = apKjoringer.filter(t => naa - t < 60e3);
  if (apKjoringer.length >= 12) { apPlanlegg(60e3); return; }
  apKjoringer.push(naa);
  const res = apKjor();
  apSist = apSignatur();      // regnes ut etterpå: det den selv gjorde, skal ikke starte en ny runde
  if (!res.endret) return;
  lagre();
  render();
  if (res.laget.length && aktivFane !== "autopilot") {
    const n = res.laget.length;
    visToast(n === 1 ? `✨ Autopiloten la til «${res.laget[0].tekst}».` : `✨ Autopiloten la til ${n} ting.`);
  }
}
// Etter noe brukeren selv gjorde (slo på en regel, angret): kjør med en gang, og tegn én gang.
function apKjorNaa() {
  const res = apKjor();
  apSist = apSignatur();
  lagre();
  render();
  return res;
}
SKY.klar(() => { apKlar = true; apPlanlegg(300); });
document.addEventListener("sky-status", () => { if (apKlar && SKY.info().status === "ok") apPlanlegg(600); });
// Tilbake til siden: databasen spørres først, så gamle data ikke gir nye oppgaver.
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") apPlanlegg(3000); });

/* ---------------- Reglene: slå på, av og endre ---------------- */

function apKopi(x) { return JSON.parse(JSON.stringify(x)); }
function apFraBank(id) {
  const m = apBankRegel(id);
  if (!m) return null;
  const r = { id: "m-" + id, mal: id, navn: m.navn, ikon: m.ikon, paa: true, fra: iso(iDag()), naar: apKopi(m.naar), vilkar: apKopi(m.vilkar), gjor: apKopi(m.gjor) };
  r.gjor.forEach((g, i) => {
    g.id = "a" + i;
    if (g.type === "rutine" && g.mal) {
      // Rutinen lages første gang regelen slås på, og kan endres under Rutiner etterpå.
      const rid = "ap-" + id;
      if (!state.rutiner.some(x => x.id === rid)) state.rutiner.push({ id: rid, navn: g.mal.navn, ikon: g.mal.ikon, del: g.mal.del, dager: "auto", steg: g.mal.steg.map(([t, min, k]) => nyttSteg(t, min, k)) });
      g.rutine = rid; delete g.mal;
    }
  });
  return apVaskRegel(r);
}
function apSlaPaa(id) {
  const gml = state.regler.find(r => r.id === "m-" + id);
  if (gml) { gml.paa = true; gml.fra = iso(iDag()); return gml; }
  if (state.regler.length >= AP_MAKS_REGLER) return null;
  const r = apFraBank(id);
  if (r) state.regler.push(r);
  return r;
}
// Regelen er slått av, slettet eller endret: det den har på vei og som ikke er rørt, tas bort.
function apTrekkRegel(r, glem) {
  const idag = iso(iDag());
  let n = 0;
  apLoggFor(r).forEach(([k, e]) => {
    if ((e.anker || e.d) < idag && e.d < idag) return;
    e.hva.forEach(p => { if (apTaBort(p, "trukket")) n++; });
    if (glem) { e.hva = e.hva.filter(p => p.s !== "trukket" && p.s !== "fantes"); if (!e.hva.length) delete state.autoLogg[k]; }
  });
  return n;
}
function apAngre(noekkel) {
  const e = state.autoLogg[noekkel];
  let n = 0;
  if (e) e.hva.forEach(p => { if (apTaBort(p, "angret", true)) n++; });
  return n;
}
function apGjorOm(noekkel) {
  const e = state.autoLogg[noekkel];
  if (e) e.hva.forEach(p => { if (p.s === "angret") p.s = "trukket"; });
}

/* ---------------- Påminnelser, rutiner og sjekklister på «I dag» ---------------- */

function apPaminnelser(dIso) {
  const ut = [];
  if (state.autoPause) return ut;
  Object.entries(state.autoLogg).forEach(([k, e]) => e.hva.forEach(p => {
    if (p.t !== "husk" || p.s !== "aktiv" || !(p.fra <= dIso && p.til >= dIso)) return;
    ut.push({ id: "auto-" + k + "-" + p.a, pri: 2, ikon: p.ikon || "🔔", tekst: stor(p.tekst), under: (e.grunn || "") + " · ✨ autopilot", lenke: p.lenke || null, fra: p.fra });
  }));
  return ut;
}
// En rutine kan gjelde en dag fordi autopiloten sier det, i tillegg til dagene den ellers har.
const rutineGjelderUtenAuto = rutineGjelder;
rutineGjelder = (r, d, st) => rutineGjelderUtenAuto(r, d, st) || (state.autoRutiner[iso(d)] || []).includes(r.id);

function aktiveLister(dIso) { return state.sjekklister.filter(l => l.fra <= dIso && l.til >= dIso && (!l.ferdig || l.ferdig === dIso)); }
// Ett kort per liste, som en rekke HTML-biter.
function sjekklisteKort() {
  return aktiveLister(iso(iDag())).map(x => {
    const n = x.punkter.filter(p => p.ok).length, alt = n === x.punkter.length;
    return `<section class="kort sl-kort ${x.barn ? "sl-barn" : ""} ${alt ? "ferdig" : ""}" data-liste="${esc(x.id)}">
      <h2>${x.barn ? "👧" : "📋"} ${esc(x.navn)} <span class="sl-teller">${n}/${x.punkter.length}</span></h2>
      ${x.barn ? `<p class="svak liten">Denne gjør dere sammen.</p>` : ""}
      <ul class="hl-liste">${x.punkter.map((p, i) => hlRad({ k: String(i), t: p.t, ok: p.ok }, "slSjekk", x.id)).join("")}</ul>
      <p class="sl-bra" ${alt ? "" : "hidden"}>${x.barn ? "🌟 Dere klarte det!" : "🎉 Alt er klart!"}</p>
    </section>`;
  });
}
/* En rad i en huskeliste. Brukes av sjekklistene, pakklista og «Før du går ut døra».
   r: { k: nøkkel, t: tekst, ok, n: antall, mangler, kanFjernes } */
function hlRad(r, handling, id, fjern) {
  const m = /^(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*\uFE0F?)\s*(.*)$/u.exec(r.t);
  const ikon = m ? m[1] : "", tekst = m ? m[2] : r.t;
  return `<li class="hl-rad ${r.ok ? "ok" : ""}">
    <button type="button" class="hl-knapp" data-a="${handling}" data-id="${esc(id)}" data-k="${esc(r.k)}" aria-pressed="${!!r.ok}">
      <span class="hl-boks" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
      ${ikon ? `<span class="hl-ikon" aria-hidden="true">${ikon}</span>` : ""}
      <span class="hl-tekst">${esc(tekst)}${r.under ? `<small>${esc(r.under)}</small>` : ""}</span>
      ${r.n > 1 ? `<span class="hl-antall">${r.mangler ? "+" + r.mangler : r.n} stk.</span>` : ""}
    </button>
    ${fjern ? `<button type="button" class="hl-x" data-a="${fjern}" data-id="${esc(id)}" data-k="${esc(r.k)}" aria-label="Fjern «${esc(tekst)}»" title="Fjern, også til neste gang">✕</button>` : ""}
  </li>`;
}
// Krysser av raden uten å tegne hele siden, så animasjonen får spille ferdig.
function hlSett(knapp, ok) {
  knapp.setAttribute("aria-pressed", String(ok));
  const rad = knapp.closest(".hl-rad");
  rad.classList.toggle("ok", ok);
  rad.classList.toggle("nettopp", ok);
}
HANDLING.slSjekk = b => {
  const l = state.sjekklister.find(x => x.id === b.dataset.id), p = l && l.punkter[+b.dataset.k];
  if (!p) return;
  p.ok = !p.ok;
  const n = l.punkter.filter(x => x.ok).length, alt = n === l.punkter.length, var_ = !!l.ferdig;
  l.ferdig = alt ? iso(iDag()) : "";
  lagre();
  hlSett(b, p.ok);
  const kort = b.closest(".sl-kort");
  kort.querySelector(".sl-teller").textContent = n + "/" + l.punkter.length;
  kort.querySelector(".sl-bra").hidden = !alt;
  kort.classList.toggle("ferdig", alt);
  if (alt && !var_) { apKonfetti(kort); visToast(l.barn ? "🌟 Dere klarte det!" : `🎉 «${l.navn}» er ferdig.`); }
};
// Litt konfetti fra et element. Holder seg borte når man har bedt om mindre bevegelse.
function apRolig() { return matchMedia("(prefers-reduced-motion: reduce)").matches; }
function apKonfetti(fra, antall) {
  if (apRolig() || !fra || !fra.animate) return;
  const r = fra.getBoundingClientRect(), farger = ["#f6a6c9", "#c9b6ff", "#ffd28a", "#9be8b4", "#8fd3ff", "#ee8a52"];
  const boks = document.createElement("div");
  boks.className = "ap-konfetti"; boks.setAttribute("aria-hidden", "true");
  document.body.appendChild(boks);
  for (let i = 0; i < (antall || 26); i++) {
    const s = document.createElement("i");
    s.style.cssText = `left:${r.left + r.width / 2}px;top:${Math.max(40, r.top + Math.min(80, r.height / 3))}px;background:${farger[i % farger.length]}`;
    boks.appendChild(s);
    const v = Math.random() * Math.PI * 2, l = 70 + Math.random() * 150, x = Math.cos(v) * l, y = Math.sin(v) * l - 80;
    s.animate([{ transform: "translate(0,0) rotate(0)", opacity: 1 }, { transform: `translate(${x}px,${y}px) rotate(${Math.random() * 400}deg)`, opacity: 1, offset: .6 },
      { transform: `translate(${x * 1.15}px,${y + 170}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }], { duration: 1100 + Math.random() * 600, easing: "cubic-bezier(.2,.7,.4,1)", fill: "forwards" });
  }
  setTimeout(() => boks.remove(), 1900);
}
