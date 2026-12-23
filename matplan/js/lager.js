/* ============================================================
   Matlageret: hva som er i kjøleskapet, fryseren og skapet

   Dette er regnestykkene. Det man ser, ligger i lager-ui.js, og
   kunnskapen om hver matvare (holdbarhet, pakker) i varer.js.

   Tilstanden ligger i matplan_v1 og følger med til databasen:
     state.lager  = [{ id, ing, navn, mengde, enhet, sted, dato, aapnet, lagt, slag, rett, uke }]
     state.basis  = { ingrediens-id: minste mengde man vil ha }
     state.strekkoder = { ean: { navn, ing, mengde } }   lært av skanning
     state.svinn  = [{ d, navn, kr }]                    det som er kastet
   Per uke:  uke.kjopt = { id: { m, l: [lager-id] } }    lagt i lageret fra handlelisten
   Per dag:  dag.laget = { middag: { r, p, t, n } }      laget: rett, porsjoner, trukket fra lageret, nye rester
             dag.fra   = { middag: { id, navn, rett } }  måltidet er noe som alt ligger i lageret
             dag.pers  = tall                            eget antall personer denne dagen (gjester)

   Kjernen er simuler(): den spiller av planen dag for dag og trekker
   måltidene fra lageret. Handlelisten, «mangler bare», «brukes torsdag»
   og «ta opp av fryseren» kommer alle fra det samme regnestykket, så de
   sier aldri imot hverandre.

   Lastes før app.js. Bruker state og hjelperne der først når de kalles.
   ============================================================ */
const LAGER = (() => {
  const STEDER = { kjol: "Kjøleskap", frys: "Fryser", skap: "Skap" };
  const STEDIKON = { kjol: "🧊", frys: "❄️", skap: "🗄️" };
  const ISO = /^\d{4}-\d\d-\d\d$/;
  const REST_DAGER = 3, FRYS_DAGER = 90;     // rester og ferdig mat: kjøleskap og fryser
  const SNART = 3;                           // «går ut snart»: innen så mange dager

  /* ---------- Datoer ---------- */

  function iDag() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function iso(d) { return datoNokkel(d); }
  function fraIso(s) { return new Date(s + "T00:00:00"); }
  function pluss(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function isoPluss(n) { return iso(pluss(iDag(), n)); }
  function dagerTil(s, fra) { return Math.round((fraIso(s) - (fra || iDag())) / 864e5); }

  /* ---------- Tilstand ---------- */

  function nyId() { return "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function rund(q) { return Math.round(q * 1000) / 1000; }
  // Så lite at det regnes som ingenting (avrunding).
  function null0(q, enhet) { return q <= (enhet === "g" ? 1 : 0.02); }

  function vask(v) {
    if (!v || typeof v !== "object" || !(Number(v.mengde) > 0)) return null;
    const ing = v.ing && INGREDIENSER[v.ing] ? v.ing : null;
    const ut = {
      id: String(v.id || nyId()).replace(/[^a-zA-Z0-9_-]/g, ""), ing,
      navn: String(v.navn || (ing ? VARER.rent(ing) : "Uten navn")).slice(0, 80),
      mengde: rund(Number(v.mengde)), enhet: ing && v.slag !== "porsjon" && v.slag !== "rest" ? INGREDIENSER[ing].enhet : String(v.enhet || "stk").slice(0, 12),
      sted: STEDER[v.sted] ? v.sted : "kjol", dato: ISO.test(v.dato || "") ? v.dato : null,
      aapnet: ISO.test(v.aapnet || "") ? v.aapnet : v.aapnet ? iso(iDag()) : false,
      lagt: ISO.test(v.lagt || "") ? v.lagt : iso(iDag()),
      slag: v.slag === "rest" || v.slag === "porsjon" ? v.slag : "vare",
      rett: typeof v.rett === "string" ? v.rett : null
    };
    if (/^\d{4}-U\d\d$/.test(v.uke || "")) ut.uke = v.uke;
    return ut;
  }

  function migrer(st) {
    st.lager = (Array.isArray(st.lager) ? st.lager : []).map(vask).filter(Boolean).slice(0, 600);
    const b = st.basis && typeof st.basis === "object" && !Array.isArray(st.basis) ? st.basis : {};
    st.basis = {};
    for (const id in b) if (INGREDIENSER[id] && Number(b[id]) > 0) st.basis[id] = Number(b[id]);
    if (!st.strekkoder || typeof st.strekkoder !== "object" || Array.isArray(st.strekkoder)) st.strekkoder = {};
    if (!Array.isArray(st.svinn)) st.svinn = [];
    const grense = iso(pluss(iDag(), -400));
    st.svinn = st.svinn.filter(x => x && ISO.test(x.d || "") && x.d >= grense);
    // Det som trengs for å angre «Laget», er bare nyttig de første ukene.
    const gammel = ukeKey(pluss(mandag(iDag()), -14));
    for (const key in st.weeks || {}) {
      if (key >= gammel) continue;
      (st.weeks[key].days || []).forEach(d => { if (d && d.laget) for (const s in d.laget) if (d.laget[s]) { delete d.laget[s].t; delete d.laget[s].n; } });
    }
  }

  // Valgene. Alt er på fra starten, bortsett fra å regne måltider som spist uten å spørre.
  function innst(felt) {
    const s = state.settings, std = { lagerInn: true, lagerPakker: true, lagerTrekk: true, lagerForst: true, lagerAuto: false };
    return s[felt] === undefined ? std[felt] : s[felt];
  }
  function iBruk() { return state.lager.length > 0; }
  function finn(id) { return state.lager.find(v => v.id === id) || null; }
  function navnPa(v) { return v.navn; }

  /* ---------- Inn og ut ---------- */

  // Forslag til holdbarhet: et anslag, ikke en fasit.
  function forslagDato(ing, sted, slag) {
    if (slag === "rest" || slag === "porsjon") return isoPluss(sted === "frys" ? FRYS_DAGER : REST_DAGER);
    const v = VARER.for(ing);
    const n = sted === "frys" ? (v.frys || FRYS_DAGER) : v.sted === "skap" && sted === "skap" ? v.dager : v.dager || (ing ? 0 : 7);
    return n ? isoPluss(n) : null;
  }
  function forslagSted(ing) { return VARER.for(ing).sted; }

  // Ny vare. Like varer (samme sted og dato) slås sammen, unntatt når sammen: false.
  function leggInn(v, valg) {
    valg = valg || {};
    const ny = vask(Object.assign({ id: nyId(), lagt: iso(iDag()), slag: "vare" }, v));
    if (!ny) return null;
    if (valg.sammen !== false && !ny.aapnet) {
      const lik = state.lager.find(x => x.sted === ny.sted && x.dato === ny.dato && x.slag === ny.slag && !x.aapnet && !x.uke && !ny.uke &&
        x.enhet === ny.enhet && x.rett === ny.rett && (ny.ing ? x.ing === ny.ing && x.navn === ny.navn : !x.ing && x.navn.toLowerCase() === ny.navn.toLowerCase()));
      if (lik) { lik.mengde = rund(lik.mengde + ny.mengde); return lik; }
    }
    state.lager.push(ny);
    return ny;
  }
  function fjern(id) { state.lager = state.lager.filter(v => v.id !== id); }

  // Det som bør brukes først: åpnet, så korteste dato. Fryst mat sist, og det som er kjøpt til en senere uke aller sist.
  function rekkefolge(uke) {
    const p = v => (v.uke && uke && v.uke > uke ? "3" : v.sted === "frys" ? "2" : "1") + (v.aapnet ? "0" : "1") + (v.dato || "9999");
    return (a, b) => p(a).localeCompare(p(b));
  }

  // Trekker en mengde av en matvare fra lageret. Gir det som ble trukket, slik at det kan legges tilbake.
  function trekk(ing, mengde, uke) {
    const logg = [];
    let igjen = mengde;
    state.lager.filter(v => v.ing === ing && v.slag === "vare").sort(rekkefolge(uke)).forEach(v => {
      if (igjen <= 1e-9) return;
      const q = Math.min(v.mengde, igjen);
      logg.push({ q: rund(q), v: Object.assign({}, v) });
      v.mengde = rund(v.mengde - q);
      igjen -= q;
    });
    state.lager = state.lager.filter(v => !null0(v.mengde, v.enhet));
    return logg;
  }
  function leggTilbake(logg) {
    (logg || []).forEach(({ q, v }) => {
      const n = finn(v.id);
      if (n) n.mengde = rund(n.mengde + q);
      else { const ny = vask(Object.assign({}, v, { mengde: q })); if (ny) state.lager.push(ny); }
    });
  }

  /* ---------- Angre det siste ---------- */

  // Hele det som kan ha endret seg, slik at «Angre» alltid gir nøyaktig det man hadde.
  let kopi = null;
  function ta() { kopi = JSON.stringify({ lager: state.lager, basis: state.basis, weeks: state.weeks, svinn: state.svinn }); }
  function angre() {
    if (!kopi) return;
    Object.assign(state, JSON.parse(kopi));
    kopi = null;
    lagre(); render();
    visToast("Angret.");
  }
  function ferdig(tekst) { lagre(); render(); visToast(tekst, "Angre", angre); }

  /* ---------- Måltider ---------- */

  // Ligger måltidet alt i lageret (rester eller porsjoner)? Gjelder ikke hvis retten er byttet et annet sted.
  function fraLager(dag, slot) {
    const f = dag && dag.fra && dag.fra[slot];
    return f && (f.rett || null) === (dag[slot] || null) ? f : null;
  }
  function erLaget(dag, slot) {
    const l = dag && dag.laget && dag.laget[slot];
    return l && (l.r || null) === (dag[slot] || null) ? l : null;
  }

  /* ---------- Planen spilt av mot lageret ---------- */

  function aktivDag(uke, i, mon) { return dagTellesMed(uke, i, mon); }

  /* Spiller av planen fra i dag til og med uken som starter mon.
     fraDag: første dag i den uken som teller med (0 = mandag).
     Gir hva hvert måltid har og mangler, hva hver vare i lageret brukes til, og det som blir igjen. */
  function simuler(mon, fraDag) {
    const naaMon = mandag(iDag()), idagIso = iso(iDag()), maalKey = ukeKey(mon);
    const lager = state.lager.filter(v => v.ing && v.slag === "vare").map(v => Object.assign({}, v));
    const per = {};
    lager.forEach(v => (per[v.ing] = per[v.ing] || []).push(v));
    const ut = { maaltid: {}, bruk: {}, har: {}, behov: {}, lager };

    // Vises en uke som er over, brukes ikke lageret.
    const forbi = iso(pluss(mon, 6)) < idagIso;
    for (let m = new Date(Math.min(naaMon, mon)); m <= mon; m = pluss(m, 7)) {
      const key = ukeKey(m), uke = state.weeks[key], maal = key === maalKey;
      if (!uke || !Array.isArray(uke.days)) continue;
      const forste = maal ? fraDag || 0 : iso(m) === iso(naaMon) ? (iDag().getDay() + 6) % 7 : 0;
      const start = iso(m) > idagIso ? iso(m) : idagIso;
      const brukbar = v => v.uke === key || v.sted === "frys" || !v.dato || v.dato >= start;
      const sort = rekkefolge(key);
      const hent = (id, q, info) => {
        let igjen = q;
        const av = [];
        if (!forbi) (per[id] || []).slice().sort(sort).forEach(v => {
          if (igjen <= 1e-9 || v.mengde <= 1e-9 || !brukbar(v)) return;
          const t = Math.min(v.mengde, igjen);
          v.mengde -= t; igjen -= t;
          av.push({ v: v.id, q: t, sted: v.sted });
          if (info) (ut.bruk[v.id] = ut.bruk[v.id] || []).push({ dato: info.dato, slot: info.slot, rett: info.rett, q: t });
        });
        if (maal) { ut.behov[id] = (ut.behov[id] || 0) + q; ut.har[id] = (ut.har[id] || 0) + (q - igjen); }
        return { id, q, mangler: igjen, av };
      };
      const ekstra = STORKOK.ekstra(uke);
      for (let i = forste; i < 7; i++) {
        if (!aktivDag(uke, i, m)) continue;
        const dag = uke.days[i], p = PERS(i, m), dato = iso(pluss(m, i));
        for (const slot of SLOTS) {
          if (erLaget(dag, slot) || fraLager(dag, slot)) continue;
          const r = oppskrift(dag[slot]);
          if (!r) continue;
          ut.maaltid[dato + "|" + slot] = ingFor(r).map(([id, q]) => hent(id, q * p, { dato, slot, rett: r.id }));
        }
        if (!(dag.laget && dag.laget._drikke)) {
          for (const id in state.settings.drikke || {}) hent(id, state.settings.drikke[id] * p, { dato, slot: "drikke", rett: null });
        }
      }
      // Ekstra porsjoner som skal i fryseren (storkok) tar av det måltidene ikke trenger.
      ekstra.forEach(x => ingFor(oppskrift(x.rett)).forEach(([id, q]) => hent(id, q * x.pers, { dato: start, slot: "storkok", rett: x.rett })));
    }
    return ut;
  }

  // Samme regnestykke brukes av mange biter av siden i samme tegning.
  let cache = {};
  function tomCache() { cache = {}; }
  function sim(mon, fraDag) {
    const n = iso(mon) + "|" + (fraDag || 0);
    return cache[n] || (cache[n] = simuler(mon, fraDag));
  }
  // Planen fra i dag og så langt det finnes planlagte uker (denne og neste).
  function simFram() {
    const neste = pluss(mandag(iDag()), 7);
    return sim(neste, 0);
  }

  /* ---------- Handlelisten ---------- */

  function erNaaUke(mon) { return iso(mon) === iso(mandag(iDag())); }
  function erForbi(mon) { return iso(pluss(mon, 6)) < iso(iDag()); }
  // Midt i uken er det bare dagene som er igjen man skal handle til. Uten lager: hele uken, som før.
  function handleFra(mon) {
    if (!erNaaUke(mon)) return "uke";
    const v = state.settings.handleFra;
    return v === "uke" || v === "idag" ? v : iBruk() ? "idag" : "uke";
  }

  /* { rader: { id: { behov, har, kjop, krysset, kjopt, basis } }, hele: behovet for hele uken } */
  function handleliste(uke, mon) {
    const hele = ukeBehov(uke, mon);
    const fraDag = handleFra(mon) === "idag" ? (iDag().getDay() + 6) % 7 : 0;
    const trekkFra = innst("lagerTrekk") && !erForbi(mon);
    const behov = ukeBehov(uke, mon, { fraDag, bareIgjen: true });
    const s = trekkFra ? sim(mon, fraDag) : null;
    const rader = {}, checked = uke.checked || {}, kjopt = uke.kjopt || {};
    const ny = id => rader[id] || (rader[id] = { id, behov: 0, har: 0, kjop: 0, krysset: false, kjopt: null, basis: 0 });
    for (const id in behov) {
      const r = ny(id);
      r.behov = behov[id];
      r.har = s ? Math.min(behov[id], s.har[id] || 0) : 0;
      r.kjop = r.behov - r.har;
      // Er alt i lageret? Fjern avrundingsrester.
      if (null0(r.kjop, INGREDIENSER[id] && INGREDIENSER[id].enhet)) { r.kjop = 0; r.har = r.behov; }
    }
    // Basisvarer: det som skal være igjen når ukens måltider er laget.
    if (trekkFra) for (const id in state.basis) {
      const start = iso(mon) > iso(iDag()) ? iso(mon) : iso(iDag());
      const igjen = s.lager.filter(v => v.ing === id && (v.sted === "frys" || !v.dato || v.dato >= start || v.uke === ukeKey(mon))).reduce((sum, v) => sum + v.mengde, 0);
      const mangler = state.basis[id] - igjen;
      if (null0(mangler, INGREDIENSER[id].enhet)) continue;
      const r = ny(id);
      r.basis = mangler;
      r.kjop += mangler;
    }
    for (const id in checked) {
      if (!checked[id] || !INGREDIENSER[id]) continue;
      const r = rader[id] || (kjopt[id] ? ny(id) : null);
      if (!r) continue;
      r.kjopt = kjopt[id] || null;
      // Krysset av, men brukt opp eller planen har vokst: da må det kjøpes mer.
      r.krysset = !r.kjopt || !trekkFra || r.kjop <= 0;
    }
    return { rader, hele, fraDag, trekkFra };
  }

  // Så mye som legges inn når varen krysses av: hele pakker, med mindre det er slått av.
  function kjopMengde(id, q) {
    const v = VARER.for(id);
    if (!innst("lagerPakker")) return rund(q);
    const enhet = INGREDIENSER[id].enhet;
    // Stykkvarer i løsvekt kjøpes akkurat så mange man trenger.
    if (enhet === "stk" && /^(Frukt & grønt)$/.test(INGREDIENSER[id].kat) && v.pakke > 1) return Math.ceil(q - 0.02);
    return rund(Math.ceil((q - 1e-6) / v.pakke) * v.pakke);
  }

  function kryss(id, uke, mon, mengde) {
    uke.checked = uke.checked || {};
    uke.kjopt = uke.kjopt || {};
    const rad = handleliste(uke, mon).rader[id];
    const paa = rad ? rad.krysset : !!uke.checked[id];
    if (paa) {
      const k = uke.kjopt[id];
      if (k) (k.l || []).forEach(fjern);
      delete uke.kjopt[id];
      uke.checked[id] = false;
      return null;
    }
    uke.checked[id] = true;
    if (!innst("lagerInn") || erForbi(mon) || !rad) return null;
    const q = mengde || kjopMengde(id, rad.kjop || rad.behov);
    const sted = forslagSted(id);
    const v = leggInn({ ing: id, navn: VARER.rent(id), mengde: q, sted, dato: forslagDato(id, sted), uke: ukeKey(mon) }, { sammen: false });
    if (!v) return null;
    const k = uke.kjopt[id] || (uke.kjopt[id] = { m: 0, l: [] });
    k.m = rund(k.m + q);
    k.l.push(v.id);
    return v;
  }

  // Det som må kjøpes av en mengde i planen (brukes av «Hvor lønner det seg å handle?»).
  function maaKjopes(uke, mon) {
    const l = handleliste(uke, mon), ut = {};
    for (const id in l.rader) ut[id] = l.rader[id].krysset ? l.rader[id].behov : l.rader[id].kjop;
    return ut;
  }

  /* ---------- Laget og spist ---------- */

  function stedDato(sted) { return forslagDato(null, sted, "rest"); }

  /* Trekker ingrediensene til en rett fra lageret og legger inn rester.
     o = { mon, i, slot, rett, lag: porsjoner laget, rest: porsjoner til overs, sted } */
  function laget(o) {
    const r = oppskrift(o.rett);
    const uke = o.i === undefined ? null : state.weeks[ukeKey(o.mon)], dag = uke && uke.days[o.i];
    const t = [], n = [];
    const f = dag && fraLager(dag, o.slot);
    if (f) {
      const v = finn(f.id);
      if (v) {
        const q = Math.min(v.mengde, o.lag);
        t.push({ q, v: Object.assign({}, v) });
        v.mengde = rund(v.mengde - q);
        if (null0(v.mengde, v.enhet)) fjern(v.id);
      }
    } else if (r) {
      ingFor(r).forEach(([id, q]) => t.push(...trekk(id, q * o.lag, uke ? ukeKey(o.mon) : "")));
      if (o.rest > 0) {
        const v = leggInn({ navn: r.navn, mengde: o.rest, enhet: "porsjon", slag: o.sted === "frys" ? "porsjon" : "rest", rett: r.id, sted: o.sted || "kjol", dato: stedDato(o.sted || "kjol") }, { sammen: false });
        if (v) n.push(v.id);
      }
    }
    if (dag) {
      dag.laget = dag.laget || {};
      dag.laget[o.slot] = { r: dag[o.slot] || null, p: o.lag, t, n };
      // Det man drikker hver dag, trekkes sammen med dagens første måltid.
      if (!dag.laget._drikke && Object.keys(state.settings.drikke || {}).length) {
        const d = [];
        for (const id in state.settings.drikke) d.push(...trekk(id, state.settings.drikke[id] * PERS(o.i, o.mon), ukeKey(o.mon)));
        dag.laget._drikke = { t: d };
      }
    }
    tomCache();
  }
  function angreLaget(mon, i, slot) {
    const uke = state.weeks[ukeKey(mon)], dag = uke && uke.days[i], l = dag && dag.laget && dag.laget[slot];
    if (!l) return;
    (l.n || []).forEach(fjern);
    leggTilbake(l.t);
    delete dag.laget[slot];
    // Ingen måltider igjen som er laget: da er ikke drikken trukket heller.
    if (dag.laget._drikke && !SLOTS.some(s => dag.laget[s])) { leggTilbake(dag.laget._drikke.t); delete dag.laget._drikke; }
    tomCache();
  }

  /* Dager som er over, der ingen har sagt om maten ble laget. Bare når lageret er i bruk. */
  function uavklart() {
    if (!iBruk()) return [];
    const ut = [];
    for (let k = 1; k <= 4; k++) {
      const d = pluss(iDag(), -k), mon = mandag(d), i = (d.getDay() + 6) % 7;
      const uke = state.weeks[ukeKey(mon)], dag = uke && uke.days && uke.days[i];
      if (!dag || dag.avklart || !aktivDag(uke, i, mon)) continue;
      const slots = SLOTS.filter(s => (oppskrift(dag[s]) || fraLager(dag, s)) && !erLaget(dag, s));
      if (slots.length) ut.push({ mon, i, dato: d, slots });
    }
    return ut.reverse();
  }
  function avklar(mon, i, spist) {
    const uke = state.weeks[ukeKey(mon)], dag = uke && uke.days[i];
    if (!dag) return;
    if (spist) SLOTS.forEach(slot => {
      if ((oppskrift(dag[slot]) || fraLager(dag, slot)) && !erLaget(dag, slot)) laget({ mon, i, slot, rett: dag[slot], lag: PERS(i, mon), rest: 0 });
    });
    dag.avklart = true;
  }

  /* ---------- Bruk opp først ---------- */

  // Krydder og litt mel er noe de fleste har. De regnes ikke som noe som mangler.
  function erKrydder(id) { return INGREDIENSER[id] && INGREDIENSER[id].kat === "Krydder & basis"; }

  /* Hvor godt en rett passer til det som er i lageret på en dag.
     per: { ingrediens: [varer] } der hast er dager igjen den dagen (null = ingen hast), og fri er det planen ikke bruker. */
  function vurder(r, pers, per) {
    let tot = 0, har = 0, hast = 0;
    const mangler = [], redder = [];
    for (const [id, q] of ingFor(r)) {
      const ing = INGREDIENSER[id];
      if (!ing || erKrydder(id)) continue;
      const n = q * pers, liste = per[id] || [];
      let igjen = n;
      for (const v of liste) {
        if (igjen <= 1e-9) break;
        const t = Math.min(v.mengde, igjen);
        igjen -= t;
        if (v.hast !== null && v.fri > 0) {
          const fri = Math.min(t, v.fri);
          const vekt = v.hast <= 1 ? 3 : v.hast <= 3 ? 2 : 1;
          hast += vekt * fri / v.hel * (6 + Math.min(24, ing.pris * v.hel));
          if (fri / v.hel >= 0.15 && !redder.includes(id)) redder.push(id);
        }
      }
      tot += ing.pris * n;
      har += ing.pris * (n - Math.max(0, igjen));
      if (!null0(igjen, ing.enhet)) mangler.push({ id, q: igjen });
    }
    const andel = tot ? har / tot : 0;
    return { r, hast, andel, mangler, redder, poeng: hast + 35 * andel - 3 * mangler.length };
  }

  // Lageret gruppert per matvare, slik vurder() vil ha det. dag: datoen retten skal lages.
  function perVare(lager, dag, fri) {
    const per = {};
    lager.forEach(v => {
      if (!v.ing || v.slag !== "vare" || v.mengde <= 0) return;
      const n = v.dato && v.sted !== "frys" ? dagerTil(v.dato, dag) : null;
      if (n !== null && n < 0) return;                       // gått ut før den dagen
      (per[v.ing] = per[v.ing] || []).push({ mengde: v.mengde, hel: v.hel || v.mengde, fri: fri ? fri(v) : v.mengde, hast: n !== null && n <= 7 ? n : null, o: v });
    });
    for (const id in per) per[id].sort((a, b) => (a.hast === null) - (b.hast === null) || a.hast - b.hast);
    return per;
  }

  function lovlig(r) { return !state.settings.blocked.includes(r.id) && (!harMisliktIngrediens(r) || erHvitelistet(r.id)); }

  /* De beste rettene for det som er i lageret nå. slag: middag, frokost, lunsj, kvelds, dessert eller smoothie. */
  function ranger(slag, maks, pers) {
    if (!iBruk()) return [];
    const s = simFram(), rest = {};
    s.lager.forEach(v => { rest[v.id] = v.mengde; });
    const per = perVare(state.lager, iDag(), v => rest[v.id] === undefined ? v.mengde : rest[v.id]);
    const p = pers || PERS((iDag().getDay() + 6) % 7, mandag(iDag()));
    const passer = r => slag === "smoothie" ? r.type === "smoothie" : slag === "dessert" ? r.type === "dessert"
      : r.type !== "smoothie" && r.type !== "dessert" && r.slots.includes(slag) && (slag !== "middag" || r.type === "vanlig");
    const alle = alleOppskrifter().filter(r => passer(r) && lovlig(r)).map(r => vurder(r, p, per)).filter(x => x.andel > 0.05 || x.hast > 0);
    alle.sort((a, b) => b.poeng - a.poeng);
    // Ikke fem varianter av samme rett: høyst to som redder akkurat det samme.
    const sett = {}, ut = [];
    for (const x of alle) {
      const n = x.redder.slice().sort().join() || "-" + (x.mangler.map(m => m.id).join());
      sett[n] = (sett[n] || 0) + 1;
      if (sett[n] <= 2) ut.push(x);
      if (ut.length >= (maks || 12)) break;
    }
    return ut;
  }

  /* Brukes når en uke lages: retter som bruker det som går ut de nærmeste dagene, eller null når det ikke er noe å redde.
     Da velger planleggeren akkurat som uten lager (tilbud, pris og næring). */
  function utvalg(pool, used, dagIndex, slot) {
    if (!innst("lagerForst") || !iBruk() || dagIndex === undefined) return null;
    const dag = dagDato(visMandag, dagIndex);
    if (dag < iDag()) return null;
    const isoDag = iso(dag), sist = iso(pluss(dag, 5));
    const haster = state.lager.some(v => v.ing && v.slag === "vare" && v.sted !== "frys" && v.dato && v.dato >= isoDag && v.dato <= sist);
    if (!haster) return null;
    // Trekk fra det rettene som alt er valgt i uken, bruker.
    const kopi = state.lager.filter(v => v.ing && v.slag === "vare").map(v => Object.assign({ hel: v.mengde }, v)).sort(rekkefolge(ukeKey(visMandag)));
    const p = PERS(dagIndex);
    used.forEach(id => {
      const r = oppskrift(id);
      if (r) for (const [iid, q] of ingFor(r)) {
        let n = q * p;
        for (const v of kopi) if (v.ing === iid && n > 0) { const t = Math.min(v.mengde, n); v.mengde -= t; n -= t; }
      }
    });
    const per = perVare(kopi.filter(v => !null0(v.mengde, v.enhet)), dag);
    // Bare det som faktisk haster (innen fem dager) skal styre valget.
    for (const id in per) per[id].forEach(v => { if (v.hast !== null && v.hast > 5) v.hast = null; });
    const krav = slot === "middag" ? 8 : 5;
    let l = pool.filter(r => !used.has(r.id)).map(r => vurder(r, p, per)).filter(x => x.hast >= krav);
    if (!l.length) return null;
    // Er resten av retten på tilbud, er det en fordel.
    l.forEach(x => { if (slot === "middag" && TILBUD.paa() && x.mangler.some(m => TILBUD.forVare(m.id).length)) x.poeng += 5; });
    l.sort((a, b) => b.poeng - a.poeng);
    const best = l[0].poeng;
    return l.filter(x => x.poeng >= best * 0.6).slice(0, 8).map(x => x.r);
  }

  /* ---------- Hva som skjer med varene ---------- */

  // Hvor en vare brukes i planen: { dato, slot, rett } for første gang, og hvor mye som ikke brukes.
  function planFor(v) {
    const s = simFram(), b = (s.bruk[v.id] || []).filter(x => x.rett);
    const igjen = s.lager.find(x => x.id === v.id);
    return { bruk: b, rest: igjen ? igjen.mengde : v.mengde };
  }
  // Varer (ikke i fryseren) som går ut innen n dager eller nettopp har gått ut.
  function snart(n) {
    const til = isoPluss(n === undefined ? SNART : n);
    return state.lager.filter(v => v.sted !== "frys" && v.dato && v.dato <= til).sort((a, b) => a.dato.localeCompare(b.dato));
  }
  // Frosne varer og ferdigmat som trengs til måltidene i dag og i morgen.
  function tining() {
    const ut = [], s = simFram();
    [0, 1].forEach(k => {
      const d = pluss(iDag(), k), mon = mandag(d), i = (d.getDay() + 6) % 7, uke = state.weeks[ukeKey(mon)], dag = uke && uke.days && uke.days[i];
      if (!dag || !aktivDag(uke, i, mon)) return;
      for (const slot of SLOTS) {
        if (erLaget(dag, slot)) continue;
        const f = fraLager(dag, slot), fv = f && finn(f.id);
        if (fv && fv.sted === "frys") ut.push({ v: fv, q: Math.min(fv.mengde, PERS(i, mon)), k, slot, rett: fv.navn });
        (s.maaltid[iso(d) + "|" + slot] || []).forEach(m => m.av.forEach(a => {
          const v = finn(a.v);
          // Frosne bær, erter og is brukes rett fra fryseren.
          if (v && v.sted === "frys" && !(v.ing && (VARER.for(v.ing).sted === "frys" && v.ing !== "scampi"))) {
            const r = oppskrift(dag[slot]);
            const alt = ut.find(x => x.v.id === v.id && x.k === k);
            if (alt) alt.q += a.q; else ut.push({ v, q: a.q, k, slot, rett: r ? r.navn : "" });
          }
        }));
      }
    });
    return ut;
  }
  function flytt(id, sted, q) {
    let v = finn(id);
    if (!v) return null;
    // Bare noe av varen: del den i to.
    if (q && q < v.mengde && !null0(v.mengde - q, v.enhet)) {
      v.mengde = rund(v.mengde - q);
      const del = Object.assign({}, v, { id: nyId(), mengde: rund(q) });
      state.lager.push(del);
      v = del;
    }
    const fra = v.sted;
    v.sted = sted;
    if (sted === "frys") v.dato = forslagDato(v.ing, "frys", v.slag);
    else if (fra === "frys") v.dato = isoPluss(v.slag === "vare" ? 1 : 2);   // tint mat brukes med en gang
    if (sted === "frys") v.aapnet = false;
    return v;
  }
  function kast(id) {
    const v = finn(id);
    if (!v) return;
    const kr = v.ing && v.slag === "vare" ? INGREDIENSER[v.ing].pris * v.mengde : v.rett && oppskrift(v.rett) ? prisFor(oppskrift(v.rett), v.mengde) : 0;
    state.svinn.push({ d: iso(iDag()), navn: v.navn, kr: Math.round(kr) });
    fjern(id);
  }
  function svinn(dager) {
    const fra = isoPluss(-(dager || 30)), l = state.svinn.filter(x => x.d >= fra);
    return { antall: l.length, kr: l.reduce((s, x) => s + (x.kr || 0), 0) };
  }

  /* ---------- Rester på planen ---------- */

  function ferdigmat() { return state.lager.filter(v => v.slag !== "vare" && v.mengde > 0).sort((a, b) => (a.dato || "9999").localeCompare(b.dato || "9999")); }
  function settFra(mon, i, slot, v) {
    const uke = state.weeks[ukeKey(mon)], dag = uke && uke.days[i];
    if (!dag || !v) return false;
    delete dag.slettet;
    const r = v.rett && oppskrift(v.rett) ? v.rett : null;
    dag[slot] = r;
    dag.fra = dag.fra || {};
    dag.fra[slot] = { id: v.id, navn: v.navn, rett: r };
    if (dag.laget) delete dag.laget[slot];
    tomCache();
    return true;
  }

  // Ved ny generering av en dag beholdes det som er laget, det som er rester, og antallet personer.
  function behold(gammel, ny) {
    if (!gammel || !ny) return ny;
    ["likevel", "pers", "avklart"].forEach(f => { if (gammel[f]) ny[f] = gammel[f]; });
    for (const slot of SLOTS) {
      const l = erLaget(gammel, slot), f = fraLager(gammel, slot);
      if (!l && !f) continue;
      ny[slot] = gammel[slot] || null;
      if (l) { ny.laget = ny.laget || {}; ny.laget[slot] = l; }
      if (f) { ny.fra = ny.fra || {}; ny.fra[slot] = f; }
    }
    if (gammel.laget && gammel.laget._drikke) { ny.laget = ny.laget || {}; ny.laget._drikke = gammel.laget._drikke; }
    return ny;
  }

  return {
    STEDER, STEDIKON, SNART, REST_DAGER, FRYS_DAGER,
    migrer, innst, iBruk, finn, navnPa, leggInn, fjern, trekk, leggTilbake, forslagDato, forslagSted, vask,
    ta, angre, ferdig, fraLager, erLaget, simuler, sim, simFram, tomCache,
    erNaaUke, erForbi, handleFra, handleliste, kjopMengde, kryss, maaKjopes,
    laget, angreLaget, uavklart, avklar, vurder, perVare, ranger, utvalg, lovlig, erKrydder,
    planFor, snart, tining, flytt, kast, svinn, ferdigmat, settFra, behold,
    iDag, iso, fraIso, pluss, isoPluss, dagerTil, null0, rund
  };
})();
